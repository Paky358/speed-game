/* =========================================================
   🚀 L'ASTA · BLOCCATI SU MARTE · il mondo e le frasi del racconto (25 dic 2026, il Cervello per il proprietario; bozze di un'altra chat).
   IN PROVA: lo vede solo IL PAPPONE (TEMI_IN_PROVA in js/games/asta.js). Lo stesso motore e lo stesso disegno dello zombie: qui il MONDO
   (SG_ASTA_MONDI.marte) e le FRASI (SG_ASTA_MARTE). Le carte: data/asta-marte.js.
   LA STORIA: naufraghi su Marte, da commedia. 👩‍🚀 il compagno (ossigeno = la cura, marziani), 🥫 le provviste (tempesta, notte gelida), 🛠️ l'attrezzo
   (l'atterraggio, sempre per primo, e il rover), 📡 il piano per tornare (silenzio radio, il giorno buono). Nessuno muore: chi esce aspetta la prossima
   missione. Chi vince lo deve al suo piano («finale»). Le sorgenti e la guida: D:/SG-asta-prove/marte (montaggio/unisci.js rifà questi due file).
   ========================================================= */
window.SG_ASTA_MARTE = {
 "ogg": {
  "Cassetta degli Attrezzi": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone non si apre: {A} prende il martello dalla cassetta e lo convince al terzo colpo. ¦ Toc toc.",
     "Il razzo è storto e la tavola dondola: {A} ficca la cassetta sotto la gamba corta e finalmente si cena."
    ],
    "perde": [
     "Il buco nello scafo è enorme: {A} ci avvita sopra la cassetta intera. Ora è un pezzo del razzo."
    ],
    "ferito": [
     "Il portellone cede di colpo, la cassetta cade sull'alluce di {A}: da oggi cammina da pinguino."
    ]
   },
   "rover": {
    "ok": [
     "La ruota del rover si allenta nel deserto: {A} trova la chiave giusta nella cassetta e si riparte.",
     "Il motore del rover tace: {A} trova nella cassetta un fusibile di ricambio e rientra alla base cantando."
    ],
    "perde": [
     "Il rover è insabbiato: {A} infila la cassetta sotto la ruota. Il rover esce, la cassetta resta sotto."
    ],
    "ferito": [
     "Sdraiarsi sotto il rover con la cassetta aperta: a {A} cade un bullone sul naso, che diventa rosso fisso."
    ],
    "male": [
     "Con la cassetta {A} ripara il rover, poi rimette in ordine ogni bullone: il razzo non sta lì ad aspettare."
    ]
   }
  },
  "Trapano Spaziale": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "Il portellone è incastrato: {A} svita le cerniere col trapano e la porta si sdraia a terra.",
     "Il razzo pende da un lato: {A} buca la roccia col trapano, pianta due pali e lo tiene fermo. Ora è dritto."
    ],
    "perde": [
     "Il trapano scivola nel buco dello scafo e la sabbia se lo mangia: a {A} resta in mano la prolunga."
    ],
    "ferito": [
     "{A} libera il portellone col trapano e vibra tutto il giorno: adesso ha la voce tremolante."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è andata: {A} fissa col trapano un coperchio di pentola al mozzo e il rover torna a casa.",
     "La sabbia tiene il rover: col trapano {A} scava un canale davanti alle ruote e si riparte dritti."
    ],
    "perde": [
     "{A} trapana un sasso sotto il rover. Il sasso vince: la punta si spezza e il trapano finisce tra i rottami."
    ],
    "ferito": [
     "Il trapano parte da solo mentre si ripara il rover: a {A} resta un ciuffo arrotolato a cavatappi."
    ],
    "male": [
     "Scavando sotto il rover col trapano, {A} trova l'acqua e apre le terme marziane: la Terra può aspettare."
    ]
   }
  },
  "Stampante 3D": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone non ha più la maniglia: la stampante ne sforna una d'oro finto e {A} esce con stile.",
     "Le valigie sono sparse ovunque: {A} stampa un carrellino a ruote e le raccoglie in un giro solo."
    ],
    "perde": [
     "Per tappare il buco nello scafo, la stampante 3D fa un pezzo enorme e poi fuma. {A} le dice grazie e addio."
    ],
    "ferito": [
     "La stampante 3D parte mentre {A} ci guarda dentro per sistemare la porta: ora ha un bottone sul naso."
    ]
   },
   "rover": {
    "ok": [
     "Nel deserto salta una vite del rover: la stampante 3D ne fa dodici e {A} riparte con le scorte.",
     "La ruota è a pezzi: {A} stampa una ruota nuova, un po' quadrata, e il rover torna saltellando. ¦ Tum, tum."
    ],
    "perde": [
     "{A} chiede alla stampante 3D una gomma per il rover: lavora tutto il giorno, fa «puf» e non si accende più."
    ],
    "ferito": [
     "{A} siede sul sedile del rover appena stampato, ancora tiepido: ora ha la schiena a righe."
    ],
    "male": [
     "La ruota del rover è rotta e la stampante avverte «pronta tra otto mesi»: {A} aspetta, il razzo no."
    ]
   }
  },
  "Pannello Solare": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La base è al buio dopo l'atterraggio storto: {A} apre il pannello e si accendono luci e caffè.",
     "Il portellone elettrico è bloccato: collegato al pannello, si apre piano piano e {A} fa un inchino."
    ],
    "perde": [
     "Il buco nello scafo fischia: {A} ci incolla sopra il pannello. Tiene benissimo, ma non fa più corrente."
    ],
    "ferito": [
     "{A} stende il pannello al sole e ci si specchia un'ora: ora vede macchie bianche ovunque."
    ]
   },
   "rover": {
    "ok": [
     "Il rover ha la batteria vuota: {A} apre il pannello, fa un sonnellino e si sveglia col motore carico.",
     "Il motore tace nel deserto: {A} gli dà il sole del pannello e il rover si sveglia sbadigliando."
    ],
    "perde": [
     "Una ventata si porta via il pannello come un aquilone: {A} lo saluta e torna a piedi fischiettando."
    ],
    "ferito": [
     "{A} regge il pannello sopra la testa per caricare il rover: ora ha le braccia che non si abbassano."
    ],
    "male": [
     "Il pannello ricarica il rover così piano che {A} arriva alla base quando il razzo è già un puntino."
    ]
   }
  },
  "Cavo d'Acciaio": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo pende pericolosamente: {A} lo lega a una roccia col cavo d'acciaio e la sera si gioca a carte.",
     "Le valigie sono finite giù nel cratere: {A} le ripesca col cavo, una alla volta, come trote."
    ],
    "perde": [
     "{A} lega il cavo al portellone e a un masso: la porta si apre, ma il nodo non si scioglie mai più."
    ],
    "ferito": [
     "Il cavo si tende e fa da fionda: {A} vola tre metri e adesso ha il singhiozzo."
    ]
   },
   "rover": {
    "ok": [
     "Ruota nella sabbia: {A} lega il cavo a un masso, tira, e il rover esce con un bel rutto di polvere.",
     "Se il motore non canta più, basta il cavo: {A} trascina il rover giù dalla duna fino alla base, in folle."
    ],
    "perde": [
     "{A} lega il rover a un masso col cavo per non farlo scivolare: il masso rotola via e si porta il cavo."
    ],
    "ferito": [
     "{A} tira il cavo senza guanti per disincagliare il rover: ora ha due mani calde come due stufe."
    ],
    "male": [
     "{A} porta il cavo fino a un sasso lontano per trainare il rover, trova un villaggio marziano e ci resta."
    ]
   }
  },
  "Tuta di Scorta": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La tuta si è strappata sul portellone storto: {A} infila quella di scorta ed esce in gran forma.",
     "Il buco nello scafo lascia entrare sabbia: {A} ci infila le maniche della tuta di scorta. Chiuso!"
    ],
    "perde": [
     "Il buco è grande: {A} lo tappa con la tuta di scorta. Adesso la tuta fa parte del razzo, a vita."
    ],
    "ferito": [
     "{A} si cambia nel razzo storto, rotola con un piede nella manica e si fa un bernoccolo."
    ]
   },
   "rover": {
    "ok": [
     "La ruota sprofonda: {A} stende la tuta di scorta sotto, come un tappeto, e il rover scivola fuori.",
     "Il rover è fermo e fa freddo: {A} infila la tuta di scorta sopra l'altra e rientra a passo da orso."
    ],
    "perde": [
     "Il tubo del rover perde: {A} ci arrotola intorno la tuta di scorta. Ora il rover la indossa."
    ],
    "ferito": [
     "Con due tute addosso per spingere il rover, {A} ha una sauna privata: la faccia è un pomodoro."
    ],
    "male": [
     "La tuta di scorta è comodissima: {A} si addormenta sul rover e al risveglio il razzo è partito."
    ]
   }
  },
  "Paracadute": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Le valigie sono sparse ovunque: {A} le impacchetta nel paracadute e le trascina tutte in un colpo.",
     "Il razzo è storto e la porta è finita altissima: {A} scende col paracadute, salutando il pubblico."
    ],
    "perde": [
     "{A} usa il paracadute come toppa sullo scafo: tiene il buco, ma a forma di coperta. Mai più paracadute."
    ],
    "ferito": [
     "{A} apre il paracadute dentro il razzo per gioco: un colpo di stoffa in faccia e naso a patata."
    ]
   },
   "rover": {
    "ok": [
     "Il motore è muto: {A} lega il paracadute al tetto, soffia un vento marziano e il rover va a vela.",
     "Il rover scivola sulla duna: {A} apre il paracadute dietro e frena proprio davanti alla base."
    ],
    "perde": [
     "Il paracadute di {A} usato a vela si stacca dal tetto e prosegue il viaggio da solo."
    ],
    "ferito": [
     "Il paracadute a vela tira di colpo: {A} si aggrappa e ora ha le braccia lunghe lunghe."
    ],
    "male": [
     "Il paracadute fa da vela e il rover non si ferma più: {A} manda cartoline da ogni angolo di Marte."
    ]
   }
  },
  "Bombola d'Ossigeno": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è incastrato e l'aria è calda: {A} lo sfonda con la bombola a mo' di ariete.",
     "Si esce dal razzo storto e c'è tanto da fare: con la bombola di riserva {A} mette a posto senza fretta."
    ],
    "perde": [
     "Dal buco nello scafo scappa l'aria: {A} rimpiazza quella persa con la bombola, che resta vuota."
    ],
    "ferito": [
     "La bombola cade dal razzo inclinato e sfiata: a {A} viene la voce da paperella per un'ora."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è fermo lontano da casa: con la bombola di riserva {A} torna a piedi senza affanni.",
     "La gomma è a terra: {A} la gonfia con la bombola, un po' troppo, e il rover rimbalza fino a casa."
    ],
    "perde": [
     "{A} usa la bombola come razzetto per spingere il rover. Il rover va, la bombola va molto più in là."
    ],
    "ferito": [
     "Un soffio dalla bombola mentre si gonfia la gomma: a {A} resta il ciuffo dritto in piedi."
    ],
    "male": [
     "Col rover in panne {A} ha tanta aria nella bombola che si ferma a contare le stelle: il razzo non aspetta."
    ]
   }
  },
  "Martello Pneumatico": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "Il portellone è incollato: {A} ci appoggia il martello pneumatico e la porta si arrende in tre secondi.",
     "La roccia blocca l'uscita: {A} la sbriciola col martello pneumatico e fa un vialetto di ghiaia."
    ],
    "perde": [
     "Col martello pneumatico {A} scava sotto il razzo per raddrizzarlo: l'arnese sprofonda e addio."
    ],
    "ferito": [
     "Dopo il portellone, {A} continua a tremare: ora dice «bu-bu-buongiorno» a tutta la base."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è fermo contro un sasso gigante: {A} lo frantuma col martello e la strada è libera.",
     "La ruota è incastrata nella roccia: con due colpi di martello pneumatico {A} la libera e riparte."
    ],
    "perde": [
     "{A} molla un attimo il martello pneumatico: lui se ne va saltellando nel deserto e non torna."
    ],
    "ferito": [
     "{A} spacca col martello pneumatico il sasso che blocca il rover: ora ha la pancia sottosopra."
    ],
    "male": [
     "Per liberare il rover {A} scava col martello pneumatico, trova una grotta con vista e ci mette su casa."
    ]
   }
  },
  "Drone Esploratore": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è bloccato da fuori: il drone ci gira intorno e mostra a {A} il sasso da spingere.",
     "Le valigie sono sparse nel deserto: il drone le trova tutte e fa strada a {A} come un cane da tartufi."
    ],
    "perde": [
     "{A} manda il drone a controllare il buco nello scafo: ci entra e ora abita nell'intercapedine."
    ],
    "ferito": [
     "Il drone torna di corsa a mostrare le valigie e centra {A} in fronte: bernoccolo di bentornato."
    ]
   },
   "rover": {
    "ok": [
     "Il rover si è perso tra le dune: il drone si alza, vede la base e {A} torna seguendolo.",
     "Il motore è muto: il drone vola a chiamare i vicini e {A} arriva a casa su un rimorchio."
    ],
    "perde": [
     "{A} manda il drone a cercare aiuto per il rover: i marziani lo trovano carino e se lo tengono."
    ],
    "ferito": [
     "{A} corre dietro al drone per le dune e si prende un raffreddore da sabbia: starnuta a raffica."
    ],
    "male": [
     "Il drone guida {A} a un posto bellissimo, dalla parte opposta: il razzo parte con un sedile vuoto."
    ]
   }
  },
  "Computer Portatile": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone ha il codice dimenticato: {A} lo ritrova sul portatile e la porta fa bip.",
     "Il razzo è storto: {A} calcola sul computer portatile da che parte scavare, e in un pomeriggio è dritto."
    ],
    "perde": [
     "{A} incastra il computer portatile nel buco dello scafo: tiene benissimo, ma ormai è un tappo."
    ],
    "ferito": [
     "{A} legge tre ore di istruzioni sul computer nel razzo storto: ha il collo a banana."
    ]
   },
   "rover": {
    "ok": [
     "Il rover non parte: {A} lo riaccende col portatile, «hai provato a spegnere?», e funziona.",
     "Nel deserto non si sa dove andare: {A} apre il portatile, vede la mappa e rientra senza girare in tondo."
    ],
    "perde": [
     "Nel deserto {A} attacca il portatile al rover: entra la sabbia, lo schermo scrive «ciao» e si spegne."
    ],
    "ferito": [
     "Il portatile scotta sulle ginocchia mentre si ripara il rover: {A} cammina a gambe larghe."
    ],
    "male": [
     "{A} riavvia il rover col portatile, che parte con un aggiornamento infinito: il razzo non lo aspetta."
    ]
   }
  },
  "Compressore": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "Il portellone è bloccato: {A} infila il tubo del compressore nella fessura, soffia e la porta salta.",
     "Sabbia dappertutto nel razzo: {A} la soffia fuori col compressore e la casa è come nuova."
    ],
    "perde": [
     "{A} prova a raddrizzare il razzo gonfiando un sacco col compressore: scoppia tutto, compressore compreso."
    ],
    "ferito": [
     "Il compressore sfugge di mano e soffia in faccia a {A}: ha le guance che svolazzano ancora."
    ]
   },
   "rover": {
    "ok": [
     "Gomma a terra in mezzo al deserto: il compressore la rigonfia e {A} riparte fischiettando.",
     "La ruota è nella sabbia: {A} soffia via ogni granello col compressore e il rover salta fuori."
    ],
    "perde": [
     "La gomma è a posto, ma il compressore di {A} si fonde per lo sforzo e diventa un sasso."
    ],
    "ferito": [
     "{A} gonfia la gomma e anche il casco per sbaglio: per un po' parla da dentro una boccia."
    ],
    "male": [
     "{A} gonfia troppo la gomma e il rover rimbalza via, duna dopo duna: l'ultimo avvistamento è al polo."
    ]
   }
  },
  "Casco Digitale": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il casco digitale indica dov'è la leva del portellone nel buio del razzo storto: {A} esce al primo colpo.",
     "Le valigie sono sparse nella sabbia: il casco le segna in rosso una a una e {A} non perde un calzino."
    ],
    "perde": [
     "{A} usa il casco digitale come tappo per il buco nello scafo: aderisce perfettamente, e ci resta."
    ],
    "ferito": [
     "Il casco mostra le mappe al contrario e {A} esce sbattendo sul portellone: ora ha il naso rosso."
    ]
   },
   "rover": {
    "ok": [
     "Il casco segnala «fusibile saltato»: {A} lo cambia e il rover torna in vita con un brontolio.",
     "Persi tra le dune: il casco disegna una freccia davanti al naso e {A} rientra senza sbagliare."
    ],
    "perde": [
     "Mentre si cerca il guasto del rover, il casco digitale si spegne e non si riaccende: {A} usa gli occhi."
    ],
    "ferito": [
     "Il casco lampeggia a tutto spiano mentre si ripara il rover: {A} vede puntini verdi fino a cena."
    ],
    "male": [
     "Il casco propone un video e {A} lo guarda fino in fondo, fermo nel deserto, mentre il razzo parte."
    ]
   }
  },
  "Zaino a Razzo": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "Il portellone è piantato nella sabbia: {A} esce dal buco in cima, volando con lo zaino a razzo.",
     "Le valigie sono finite in cima a una roccia: {A} decolla con lo zaino e torna carico come un mulo."
    ],
    "perde": [
     "Lo zaino si accende mentre {A} aggiusta lo scafo, parte da solo e buca il cielo. Addio zaino."
    ],
    "ferito": [
     "{A} prova lo zaino dentro il razzo storto: soffitto, pavimento, soffitto. Cammina a onde."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è insabbiato: {A} si lega al paraurti, accende lo zaino e tira il rover fuori in volo.",
     "Il motore del rover è muto: {A} accende lo zaino e rientra alla base a razzo, con la sabbia tra i denti."
    ],
    "perde": [
     "{A} lega lo zaino al rover per spingerlo: il rover resta, lo zaino se ne va verso Giove."
    ],
    "ferito": [
     "Lo zaino fa due giri in tondo sopra il rover: {A} ha la testa che gira ancora e saluta i sassi."
    ],
    "male": [
     "Lo zaino a razzo porta {A} su un picco senza scale: il razzo per la Terra lo si vede partire da lì."
    ]
   }
  },
  "Navigatore Satellitare": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Le valigie di {A} sono volate ovunque: il navigatore le trova tutte e propone pure il giro corto.",
     "Il portellone è bloccato: il navigatore dice «uscire dal retro». C'era un retro. {A} esce."
    ],
    "perde": [
     "{A} appiccica il navigatore sul buco nello scafo: regge bene, ma ormai il navigatore dice solo «buco»."
    ],
    "ferito": [
     "Il navigatore ordina «gira a destra» dentro il razzo storto: {A} gira e sbatte il naso."
    ]
   },
   "rover": {
    "ok": [
     "Il rover si ferma nel deserto: il navigatore trova una discesa e {A} rientra spingendo due metri.",
     "La strada è persa tra le dune: il navigatore dice «ricalcolo» e {A} si ritrova davanti alla base."
    ],
    "perde": [
     "Il navigatore insiste per una scorciatoia nel cratere: {A} lo stacca e lo lascia laggiù."
    ],
    "ferito": [
     "Il navigatore porta {A} dal rover dritto in un cespuglio di sassi a punta: ora cammina a saltelli."
    ],
    "male": [
     "Col rover rotto, il navigatore porta {A} a piedi al «ristorante più vicino»: il razzo non aspetta la cena."
    ]
   }
  },
  "Ventosa Gigante": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone non ha più la maniglia: {A} ci attacca la ventosa gigante, tira e lo apre. Plop!",
     "Il buco nello scafo fischia: {A} ci piazza la ventosa e il fischio si zittisce con un bacio."
    ],
    "perde": [
     "{A} tappa il buco nello scafo con la ventosa: non si stacca più, ora è un oblò di gomma."
    ],
    "ferito": [
     "La ventosa si attacca alla fronte di {A} mentre si lavora: resta un cerchio viola tondo tondo."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è nella sabbia: {A} pianta la ventosa su un sasso liscio e si tira fuori come da un pozzo.",
     "Il coperchio del motore è finito in una buca: {A} lo ripesca con la ventosa, lo richiude e riparte."
    ],
    "perde": [
     "{A} attacca la ventosa a una roccia per tirare fuori il rover: esce il rover, la ventosa resta lì."
    ],
    "ferito": [
     "La ventosa fa plop sul ginocchio: {A} cammina con un cerchio rosso e un passo da fenicottero."
    ],
    "male": [
     "{A} siede per sbaglio sulla ventosa mentre aggiusta il rover: si stacca quando il razzo è già decollato."
    ]
   }
  },
  "Visore Notturno": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo è buio pesto e storto: con il visore {A} trova la leva del portellone tra mille valigie.",
     "Si fa notte mentre si cerca la roba: {A} vede tutto in verde e recupera anche lo spazzolino."
    ],
    "perde": [
     "{A} si sporge nel buco dello scafo e il visore scivola giù, nel buio dove non ci si vede."
    ],
    "ferito": [
     "Per aggiustare il razzo storto {A} tiene il visore anche di giorno: ora strizza gli occhi come una talpa."
    ]
   },
   "rover": {
    "ok": [
     "Il rover si ferma di notte: col visore {A} trova il cavo staccato, lo riattacca e via.",
     "Buio totale tra le dune: con il visore {A} torna a piedi, evita ogni buco e arriva per cena."
    ],
    "perde": [
     "{A} si piega sul motore del rover e il visore cade giù in un crepaccio, buio anche per lui."
    ],
    "ferito": [
     "Di notte {A} ripara il rover col visore e lo tiene fino a cena: ora vede verde e ha il mal di mare."
    ],
    "male": [
     "Col visore {A} scopre che di notte Marte brilla: resta a guardare finché il razzo non parte."
    ]
   }
  },
  "Ombrello": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il buco nello scafo è in alto: {A} ci apre sotto l'ombrello e la sabbia non piove più sul letto.",
     "Il portellone è socchiuso: {A} ci infila il manico dell'ombrello, fa leva ed esce sventolandolo."
    ],
    "perde": [
     "{A} fa leva sul portellone con l'ombrello: la porta si apre, l'ombrello si apre in due per sempre."
    ],
    "ferito": [
     "L'ombrello si apre di scatto dentro il razzo storto e schiaccia il naso di {A}: ora è un pomodoro."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è fermo sotto il sole: {A} apre l'ombrello, aspetta che il motore si raffreddi e riparte.",
     "Il tergicristallo si è staccato: {A} guida con la punta dell'ombrello che spazza la sabbia dal vetro."
    ],
    "perde": [
     "Una raffica si porta via l'ombrello nel deserto: {A} lo guarda diventare un puntino nero."
    ],
    "ferito": [
     "Con l'ombrello aperto sul tetto del rover, {A} prende un colpo di vento e resta col ciuffo a tettoia."
    ],
    "male": [
     "Col rover fermo {A} apre l'ombrello e schiaccia un riposino: al risveglio il razzo è già partito."
    ]
   }
  },
  "Aspirapolvere": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "Sabbia dappertutto nel razzo: {A} passa l'aspirapolvere e ritrova valigie, chiavi e una ciabatta.",
     "Il portellone è bloccato dalla sabbia: {A} aspira la fessura e la porta si spalanca."
    ],
    "perde": [
     "{A} punta l'aspirapolvere sul buco nello scafo: il buco lo risucchia tutto intero, fino all'ultimo filo."
    ],
    "ferito": [
     "{A} si aspira la faccia per sbaglio mentre pulisce: ha le labbra a canotto."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è affondata: {A} aspira la sabbia intorno e il rover si libera, fiero come un gatto.",
     "Il filtro del motore è intasato di sabbia: {A} lo succhia pulito e il rover fa le fusa."
    ],
    "perde": [
     "{A} aspira la duna che blocca il rover: l'aspirapolvere ne ingoia mezza, scoppia e finisce la carriera."
    ],
    "ferito": [
     "Il sacchetto dell'aspirapolvere scoppia mentre {A} libera il rover: ora starnutisce sabbia senza sosta."
    ],
    "male": [
     "{A} si mette a pulire il deserto, una duna alla volta. Ha finito la prima: ne mancano due miliardi."
    ]
   }
  },
  "Materassino Gonfiabile": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo è storto e si scivola: {A} mette il materassino sotto il portellone ed esce come su uno scivolo.",
     "Le valigie cadono dall'alto: {A} le fa atterrare sul materassino, neanche un graffio."
    ],
    "perde": [
     "{A} infila il materassino nel buco dello scafo: tiene benissimo, ma da lì non esce più."
    ],
    "ferito": [
     "Il materassino rimbalza mentre {A} scende dal razzo: atterra di faccia e ha il naso a patata."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è nella sabbia: {A} ci infila sotto il materassino sgonfio, lo gonfia e il rover si alza.",
     "Il motore del rover è muto: {A} alza il materassino come una vela e il vento lo spinge fino a casa."
    ],
    "perde": [
     "Un sasso buca il materassino di {A} mentre regge il rover: pfff, e toppe non ce ne sono."
    ],
    "ferito": [
     "{A} gonfia col pedale il materassino sotto il rover, pompa e pompa: ora ha un crampo da fenicottero."
    ],
    "male": [
     "Il rover è fermo e il materassino è comodissimo: {A} rimanda il ritorno di cinque minuti, da tre mesi."
    ]
   }
  },
  "Specchio": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo storto ha il buio dentro: con lo specchio {A} ci butta il sole e trova la leva del portellone.",
     "Le valigie sono sotto il razzo: {A} guarda con lo specchio e le tira fuori senza sdraiarsi."
    ],
    "perde": [
     "{A} usa lo specchio come toppa sul buco nello scafo: aderisce e riflette, ma non si stacca più."
    ],
    "ferito": [
     "Il sole rimbalza sullo specchio dritto negli occhi di {A}: sbatte le palpebre come un semaforo."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è fermo: con lo specchio {A} lancia lampi alla base e arriva subito un passaggio.",
     "Sotto il motore c'è qualcosa: {A} guarda con lo specchio, trova il tubo staccato e lo riattacca."
    ],
    "perde": [
     "Lo specchio cade dal sedile e fa sette pezzi: {A} dice che porta bene, intanto è finito."
    ],
    "ferito": [
     "Lo specchio concentra il sole sul naso di {A} durante la riparazione: ora è un bel lampone."
    ],
    "male": [
     "{A} si guarda nello specchio, trova il casco bellissimo e si ammira finché il razzo non è partito."
    ]
   }
  },
  "Walkie-Talkie": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è bloccato dall'esterno: {A} chiama i vicini col walkie-talkie e arrivano con una leva.",
     "Valigie sparse per il deserto: col walkie-talkie {A} chiede ai vicini e gliene riportano quattro."
    ],
    "perde": [
     "{A} usa il walkie-talkie come tappo del buco nello scafo: ora il buco dice «passo e chiudo»."
    ],
    "ferito": [
     "{A} urla nel walkie-talkie per chiedere aiuto col portellone: adesso ha un filo di voce."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è muto: col walkie-talkie {A} chiama la base e un meccanico spiega quale filo toccare.",
     "Persi tra le dune: la voce nel walkie-talkie dice «a sinistra del sasso grosso» e {A} torna."
    ],
    "perde": [
     "Le pile del walkie-talkie finiscono a metà di un «pronto»: {A} lo lascia sul cruscotto per bellezza."
    ],
    "ferito": [
     "{A} avvicina troppo il walkie-talkie all'orecchio e riceve un fischio: ora chiede «eh?» a tutti."
    ],
    "male": [
     "Il rover è fermo e {A} chiede aiuto col walkie-talkie: il marziano chiacchiera fino a razzo partito."
    ]
   }
  },
  "Carrello della Spesa": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "Le valigie sono sparse: {A} le carica sul carrello e le porta al riparo cantando come al supermercato.",
     "Il portellone è bloccato: {A} prende la rincorsa col carrello e lo sfonda con un gran fracasso."
    ],
    "perde": [
     "{A} manda il carrello contro il portellone: la porta si apre, il carrello diventa un'opera moderna."
    ],
    "ferito": [
     "{A} sale sul carrello per uscire dal razzo storto, il carrello scappa: ora cammina a paperella."
    ]
   },
   "rover": {
    "ok": [
     "Il rover resta a secco: {A} svuota il carrello del carico, ci si siede sopra e scende la duna.",
     "La ruota si stacca: {A} mette una ruotina del carrello al suo posto e il rover torna zoppicando."
    ],
    "perde": [
     "{A} carica il rover rotto sul carrello, che perde le ruote giù per la discesa e resta nel deserto."
    ],
    "ferito": [
     "Spingendo il carrello nella sabbia, {A} si incastra un dito nel manico: dito gonfio come una salsiccia."
    ],
    "male": [
     "Il carrello scende la duna con {A} dentro e si ferma dall'altra parte di Marte: comincia una vita nuova."
    ]
   }
  },
  "Rastrello": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo è mezzo sepolto: {A} rastrella la sabbia dal portellone e scava l'uscita con un bel disegno.",
     "Le valigie sono sotto la sabbia: {A} le tira fuori col rastrello come fossero patate."
    ],
    "perde": [
     "{A} fa leva sul portellone col rastrello: la porta si apre, i denti restano tutti nella fessura."
    ],
    "ferito": [
     "{A} calpesta il rastrello tra la sabbia e il manico schizza su: naso a peperone."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è insabbiata: {A} rastrella una strada davanti e il rover esce in passerella.",
     "Il rover si è perso: {A} segue le righe lasciate dal rastrello nella sabbia e torna a casa."
    ],
    "perde": [
     "{A} mette il rastrello sotto la ruota: il rover parte, il rastrello resta lì a fare il giardino."
    ],
    "ferito": [
     "{A} rastrella per ore attorno al rover e adesso ha le spalle a forma di gruccia."
    ],
    "male": [
     "{A} si innamora dei disegni col rastrello, fa un giardino zen marziano e rinuncia al razzo."
    ]
   }
  },
  "Pentola a Pressione": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è incrostato di ghiaccio: {A} gli punta contro il vapore della pentola e la porta si apre.",
     "Il buco nello scafo è tondo: {A} ci avvita il coperchio della pentola a pressione e lo chiude ermetico."
    ],
    "perde": [
     "{A} usa la pentola a pressione come tappo dello scafo: tiene benissimo e non si stacca più."
    ],
    "ferito": [
     "{A} apre la pentola per spingere il portellone col vapore: ora ha la faccia rossa da sauna."
    ]
   },
   "rover": {
    "ok": [
     "Il motore è gelato: {A} ci soffia sopra il vapore della pentola e il rover si risveglia.",
     "La ruota scivola nella sabbia: {A} ci incastra sotto il coperchio della pentola e il rover esce."
    ],
    "perde": [
     "Mentre {A} scalda il motore del rover, la pentola a pressione salta come un razzo e sparisce oltre la duna."
    ],
    "ferito": [
     "Il fischio della pentola spacca le orecchie a {A} dentro il rover: sente ancora il treno."
    ],
    "male": [
     "Col rover fermo, {A} mette su lo spezzatino nella pentola: quando è cotto, il razzo è già a metà strada."
    ]
   }
  },
  "Secchio": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo è pieno di sabbia: {A} la porta fuori a secchiate e il pavimento ricompare.",
     "Valigie ovunque: {A} mette le cose piccole nel secchio, chiavi comprese, e non perde niente."
    ],
    "perde": [
     "Il buco nello scafo è grande come un secchio: {A} ce lo infila e il secchio non esce più."
    ],
    "ferito": [
     "{A} si mette il secchio in testa per ripararsi dalla sabbia e resta incastrato con le orecchie rosse."
    ]
   },
   "rover": {
    "ok": [
     "La ruota affonda: {A} scava col secchio, fa una rampa di sabbia compatta e il rover esce.",
     "Il rover non parte per la sabbia nel tubo: {A} smonta, svuota nel secchio, rimonta e via."
    ],
    "perde": [
     "Scavando intorno al rover, {A} posa il secchio pieno sulla duna: rotola via e nessuno lo insegue."
    ],
    "ferito": [
     "Dopo cento secchiate di sabbia, {A} ha i bicipiti gonfi e non riesce a grattarsi il naso."
    ],
    "male": [
     "{A} costruisce col secchio un castello di sabbia con quattro torri: ormai ha pure la cassetta della posta."
    ]
   }
  },
  "Metro da Sarta": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo è storto: {A} misura col metro da sarta quanta sabbia togliere sotto, e torna dritto.",
     "Il portellone sbatte contro un sasso: {A} misura col metro, trova il lato giusto e lo apre di un soffio."
    ],
    "perde": [
     "Per legare la toppa sul buco dello scafo, {A} usa il metro da sarta: resta lì, a fare da cintura."
    ],
    "ferito": [
     "Il metro si riavvolge di scatto mentre si misura lo scafo: a {A} resta un dito rosso."
    ]
   },
   "rover": {
    "ok": [
     "La cinghia del motore del rover si è rotta: {A} la sostituisce col metro da sarta, fa un nodo e riparte.",
     "La strada è persa: {A} misura le impronte delle ruote, trova le proprie e le segue fino a casa."
    ],
    "perde": [
     "{A} lega col metro da sarta il paraurti ciondolante del rover: il metro si strappa in due e saluti."
    ],
    "ferito": [
     "{A} si attorciglia nel metro mentre ripara il rover e cammina come un salame fino a sera."
    ],
    "male": [
     "{A} si mette a misurare Marte, metro per metro: è arrivato a sei quando il razzo decolla."
    ]
   }
  },
  "Lenzuola Annodate": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone si apre in alto: {A} si cala con le lenzuola annodate, come in un film.",
     "Il buco nello scafo è enorme: {A} ci tende le lenzuola annodate e finalmente la sabbia resta fuori."
    ],
    "perde": [
     "{A} lega le lenzuola annodate al portellone per tirarlo: si apre, ma il vento se le porta via."
    ],
    "ferito": [
     "Calandosi dal razzo storto, le lenzuola si sciolgono: {A} atterra di botto e cammina a passettini."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è insabbiata: {A} passa le lenzuola annodate sotto e tira come una barca, fuori dalla sabbia.",
     "Il rover sprofonda in una buca: {A} lega le lenzuola a un masso e si arrampica fino a casa."
    ],
    "perde": [
     "{A} usa le lenzuola per trainare il rover: il nodo si impiglia in un cratere e le lenzuola restano giù."
    ],
    "ferito": [
     "{A} si arrotola nelle lenzuola per la notte fredda del guasto e si sveglia a involtino."
    ],
    "male": [
     "{A} annoda le lenzuola tra il rover e una roccia: è un'amaca. Alla Terra ci si pensa un altro anno."
    ]
   }
  },
  "Calcolatrice": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo è storto di ventidue gradi: {A} fa i conti e capisce da che parte scavare per raddrizzarlo.",
     "Le valigie sono dappertutto: {A} le conta con la calcolatrice, ne manca una, e la ritrova sul tetto."
    ],
    "perde": [
     "{A} mette la calcolatrice a tenere aperto il portellone: la porta si chiude e la schiaccia piatta."
    ],
    "ferito": [
     "{A} calcola il buco nello scafo per tre ore chinato: ora ha il collo a gru."
    ]
   },
   "rover": {
    "ok": [
     "Il rover consuma troppo: {A} fa i conti, toglie un sasso dal bagagliaio e arriva a casa giusto giusto.",
     "Col rover rotto, {A} calcola quanti passi mancano alla base e a che angolo girare: e ci arriva."
    ],
    "perde": [
     "{A} fa i conti sul cofano rovente e la calcolatrice si scioglie: restano solo i tasti."
    ],
    "ferito": [
     "A furia di calcolare la ruota, {A} ha i numeri in testa: risponde «sette» a tutto."
    ],
    "male": [
     "La calcolatrice dice che col rover rotto si arriva al razzo tra nove anni: {A} rifà il conto, e resta."
    ]
   }
  },
  "Elastico Gigante": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è incastrato: {A} lega l'elastico alla maniglia, molla e la porta vola.",
     "Il razzo pende: {A} tende l'elastico gigante tra lo scafo e un sasso, e almeno non rotola più."
    ],
    "perde": [
     "L'elastico gigante di {A} si spezza mentre tiene il portellone: restano due pezzi inutili."
    ],
    "ferito": [
     "L'elastico scappa di mano mentre si apre il portellone e colpisce {A} sul naso: ora è a patata."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è bloccato: {A} tende l'elastico tra il paraurti e un masso, molla, e il rover schizza fuori.",
     "Il rover perde un cofano: {A} lo tiene chiuso con l'elastico gigante e si torna senza rumori."
    ],
    "perde": [
     "{A} tira troppo l'elastico: il rover resta fermo e l'elastico parte verso un'altra galassia."
    ],
    "ferito": [
     "L'elastico che doveva lanciare il rover lancia invece {A}: atterra sul morbido col singhiozzo."
    ],
    "male": [
     "L'elastico lancia il rover, con {A} sopra, fino al lato opposto di Marte: il razzo è di qua."
    ]
   }
  },
  "Cerniera Lampo": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il buco nello scafo è lungo e stretto: {A} ci cuce la cerniera e lo chiude con uno zip.",
     "Le valigie si sono sventrate: {A} rimette la cerniera alla più grossa e non perde più nulla."
    ],
    "perde": [
     "{A} cuce la cerniera sullo scafo e ci resta: ormai il razzo ha la patta."
    ],
    "ferito": [
     "La cerniera si chiude sul guanto di {A} mentre tappa il buco: ha un dito rosso come un lampone."
    ]
   },
   "rover": {
    "ok": [
     "Il telo del rover si è strappato: {A} lo richiude con la cerniera e il motore resta al riparo.",
     "Il sacco degli attrezzi del rover si era aperto: con la cerniera {A} lo chiude e ritrova la vite persa."
    ],
    "perde": [
     "La cerniera si inceppa per la sabbia: {A} tira forte e resta con il cursore in mano."
    ],
    "ferito": [
     "{A} si chiude il mento nella cerniera per la fretta: ora ha il mento a pallina rossa."
    ],
    "male": [
     "La cerniera del telo del rover non si apre più: {A} resta dentro a bussare e il razzo parte."
    ]
   }
  },
  "Remo": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è bloccato: {A} ci infila il remo, rema un colpo solo e la porta salta.",
     "La sabbia blocca l'uscita: {A} la spala via col remo, come una barca in un mare rosso."
    ],
    "perde": [
     "{A} usa il remo per puntellare il razzo storto: il razzo lo preme dentro la sabbia e sparisce."
    ],
    "ferito": [
     "{A} gira il remo nel razzo storto e si dà un colpo sul mento: parla a bocca storta."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è nella sabbia: {A} rema nel mucchio dietro la ruota e il rover galleggia fuori.",
     "Il motore è muto: {A} usa il remo come una pagaia, spinge il rover giù dalla duna e arriva alla base."
    ],
    "perde": [
     "{A} spinge il rover col remo e lo spezza in due: ora ha un cucchiaio di legno senza futuro."
    ],
    "ferito": [
     "{A} rema per un'ora per muovere il rover e adesso ha il braccio sinistro più grosso del destro."
    ],
    "male": [
     "{A} rema nella sabbia per spingere il rover e fa solo cerchi: visti dall'alto sono bellissimi, ma si resta."
    ]
   }
  },
  "Catene da Neve": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo scivola sulla sabbia: {A} lo lega con le catene a un masso e finalmente non si muove.",
     "Il portellone è incastrato: {A} ci avvolge le catene, tira e la porta si apre tintinnando."
    ],
    "perde": [
     "{A} lega le catene attorno al razzo storto: tengono, ma restano lì avvitate e non si tolgono."
    ],
    "ferito": [
     "{A} si incastra il piede nelle catene davanti al portellone e saltella fino al divano."
    ]
   },
   "rover": {
    "ok": [
     "La ruota gira a vuoto nella sabbia: {A} monta le catene da neve, che mordono e il rover riparte.",
     "La salita è troppo ripida: con le catene da neve il rover sale la duna e {A} torna a casa."
    ],
    "perde": [
     "Una catena salta nel deserto e {A} resta con l'altra: una sola catena non serve a nessuno."
    ],
    "ferito": [
     "Montando le catene al rover, {A} si pizzica attraverso il guanto: ha un dito come un peperoncino."
    ],
    "male": [
     "Con le catene il rover scala una montagna e non scende più: {A} vede il razzo partire da lassù."
    ]
   }
  },
  "Cuscino": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il buco nello scafo è morbido da tappare: {A} ci infila il cuscino e si dorme senza spifferi.",
     "Il portellone si apre in alto: {A} butta il cuscino sotto, salta e atterra come sul divano."
    ],
    "perde": [
     "{A} ficca il cuscino nel buco dello scafo: la tenuta è perfetta, ma il cuscino non torna più."
    ],
    "ferito": [
     "{A} si addormenta sul cuscino nel razzo storto, con la testa all'ingiù: torcicollo serio."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è insabbiata: {A} mette il cuscino sotto, il rover ci sale sopra e riparte.",
     "Il rover salta sulle pietre: {A} ci si siede sopra col cuscino e arriva a casa senza bozzi."
    ],
    "perde": [
     "{A} usa il cuscino per tenere fermo il tubo del motore: il tubo scotta e il cuscino fa puff."
    ],
    "ferito": [
     "{A} fa un pisolino sul cuscino sotto il sole, nel rover fermo: si sveglia con la faccia a righe."
    ],
    "male": [
     "{A} appoggia la testa sul cuscino in attesa del rover: al risveglio c'è una duna sopra, e niente razzo."
    ]
   }
  },
  "Telecomando della Tv": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La maniglia del portellone si è rotta: {A} preme la linguetta col telecomando e la porta si apre.",
     "Il razzo è al buio: {A} toglie le pile al telecomando, le mette nella torcia e trova la leva."
    ],
    "perde": [
     "{A} incastra il telecomando nel portellone per tenerlo aperto: la porta lo schiaccia. Fine dei canali."
    ],
    "ferito": [
     "Nel razzo storto {A} cerca il telecomando sotto il letto e si rialza troppo in fretta: bel bernoccolo."
    ]
   },
   "rover": {
    "ok": [
     "La leva del rover non resta giù: {A} ci incastra sotto il telecomando e si torna a casa in prima.",
     "Il faro del rover è spento: {A} ci mette le pile del telecomando e ritrova la strada di casa."
    ],
    "perde": [
     "{A} lancia il telecomando per spaventare un masso che rotola: il masso vince, addio telecomando."
    ],
    "ferito": [
     "{A} usa il telecomando per tenere giù la leva del rover, ci preme per ore e ora ha il pollice a palla."
    ],
    "male": [
     "{A} cerca il telecomando sotto il sedile del rover per tre giorni e il razzo parte senza guardare."
    ]
   }
  },
  "Grattugia": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è arrugginito: {A} lo raschia con la grattugia finché la porta finalmente cede.",
     "La toppa del buco è troppo grossa: {A} la grattugia di misura e la incastra al primo colpo."
    ],
    "perde": [
     "{A} inchioda la grattugia sul buco dello scafo: il buco ora è pieno di buchetti e la grattugia resta lì."
    ],
    "ferito": [
     "{A} si gratta il naso mentre raschia il portellone e si arrossa tutto: naso da clown."
    ]
   },
   "rover": {
    "ok": [
     "Il contatto del motore è incrostato: {A} lo pulisce con la grattugia e il rover si sveglia.",
     "La ruota scivola sul ghiaccio marziano: con la grattugia {A} fa dei trucioli ruvidi e si riparte."
    ],
    "perde": [
     "{A} mette la grattugia sotto la ruota: diventa una frittata di metallo e non gratta più."
    ],
    "ferito": [
     "{A} si graffia i polpastrelli grattando il contatto: per scrivere usa solo i mignoli."
    ],
    "male": [
     "{A} scopre che la sabbia grattugiata sembra parmigiano, apre una mensa e il razzo parte."
    ]
   }
  },
  "Papillon": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è bloccato: {A} si mette il papillon e chiede gentilmente; un marziano arriva e apre.",
     "La cinghia delle valigie si è rotta: {A} le lega col papillon e le porta al riparo con classe."
    ],
    "perde": [
     "{A} usa il papillon per tappare un buchetto dello scafo: ci sta bene, ma al collo non torna."
    ],
    "ferito": [
     "{A} stringe troppo il papillon per farsi coraggio davanti al portellone: ha la voce a flauto."
    ]
   },
   "rover": {
    "ok": [
     "Il rover ha il tubo rotto: {A} lo stringe col papillon e si torna a casa in abito da sera.",
     "Con il papillon che sventola dall'antenna del rover, {A} attira il passaggio di un marziano elegante."
    ],
    "perde": [
     "Il papillon finisce nella ruota che gira: {A} rientra a casa, ma il papillon no."
    ],
    "ferito": [
     "{A} spinge il rover in papillon sotto il sole: ha un collo rosso a forma di farfalla."
    ],
    "male": [
     "Un marziano vede il papillon e affida a {A} il suo ristorante. Contratto di dieci anni."
    ]
   }
  },
  "Limetta per Unghie": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il perno del portellone è bloccato: con la limetta {A} lo assottiglia piano piano e la porta gira.",
     "Un bordo dello scafo punge: {A} lo lima per bene e tutti escono senza strapparsi la tuta."
    ],
    "perde": [
     "{A} fa leva sul portellone con la limetta: la porta resta chiusa e la limetta si spezza in due."
    ],
    "ferito": [
     "{A} lima il portellone per ore e il braccio non si ferma più: ora saluta a ritmo di lima."
    ]
   },
   "rover": {
    "ok": [
     "Una pietruzza blocca la ruota: {A} la lima via un pochino alla volta e il rover riparte.",
     "Il contatto del rover è ossidato: {A} lo lucida con la limetta e il motore tossisce felice."
    ],
    "perde": [
     "{A} usa la limetta come leva sulla ruota: la limetta si piega a banana e non lima più nulla."
    ],
    "ferito": [
     "Nell'attesa del motore, {A} si lima le unghie troppo: ora ha i polpastrelli lisci e rossi."
    ],
    "male": [
     "Il rover è fermo e {A} apre un salone di unghie: i marziani ne hanno sessanta a testa. Lavoro per anni."
    ]
   }
  },
  "Ciabatta Spaiata": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il buco nello scafo è proprio a forma di ciabatta: {A} ce la infila e non fischia più.",
     "Il portellone sbatte al vento: {A} ci infila sotto la ciabatta e finalmente la porta sta ferma."
    ],
    "perde": [
     "{A} perde la ciabatta tra le valigie nella sabbia: non riemergerà mai, addio compagna."
    ],
    "ferito": [
     "{A} scende dal razzo storto con una sola ciabatta e inciampa: ora zoppica come un pinguino."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è nel buco: {A} infila sotto la ciabatta di gomma, fa presa e il rover salta fuori.",
     "Il cofano del motore sbatte: {A} lo blocca con la ciabatta infilata e si torna senza rumori."
    ],
    "perde": [
     "La ciabatta resta sotto la ruota mentre il rover parte: {A} torna con un solo piede al caldo."
    ],
    "ferito": [
     "{A} spinge il rover con una sola ciabatta: l'altro piede è diventato un pezzo di ghiaccio."
    ],
    "male": [
     "{A} parte a cercare la seconda ciabatta per tutto il deserto e torna dopo il razzo."
    ]
   }
  },
  "Elastico per Capelli": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il cassetto delle viti si apre nel razzo storto: {A} lo chiude con l'elastico e nulla rotola più.",
     "La leva del portellone è lenta: {A} la tiene tirata con l'elastico e intanto esce con comodo."
    ],
    "perde": [
     "L'elastico si spezza mentre tiene la maniglia del portellone: {A} rientra con i capelli in faccia."
    ],
    "ferito": [
     "{A} si lega i capelli troppo stretti per spingere il portellone e ha le sopracciglia a punto esclamativo."
    ]
   },
   "rover": {
    "ok": [
     "La molla del pedale si è staccata: {A} la sostituisce con l'elastico per capelli e riparte.",
     "Il tubicino della benzina si è sfilato: {A} lo rimette e lo stringe con l'elastico. Riparte!"
    ],
    "perde": [
     "{A} stringe il tubo del rover con l'elastico: cede e finisce in mille filini neri."
    ],
    "ferito": [
     "L'elastico scatta sul polso di {A} mentre lega il tubo: resta un bel braccialetto rosso."
    ],
    "male": [
     "{A} cerca l'elastico caduto nella sabbia per tre giorni: il razzo parte coi capelli al vento."
    ]
   }
  },
  "Bolle di Sapone": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il buco nello scafo è introvabile: {A} soffia le bolle nel razzo e le vede infilarsi proprio lì.",
     "Il portellone cigola e si blocca: {A} ci versa il sapone delle bolle e scivola aperto come burro."
    ],
    "perde": [
     "{A} usa tutto il sapone per sbloccare il portellone: ora si apre, ma di bolle non ne resta una."
    ],
    "ferito": [
     "Le bolle scoppiano negli occhi di {A} nel razzo storto: lacrima a fontanella."
    ]
   },
   "rover": {
    "ok": [
     "La gomma del rover perde aria: {A} ci mette il sapone, vede dove bolle e ci incolla una toppa.",
     "La ruota stride nella sabbia: {A} la insapona con le bolle e il rover scivola fuori."
    ],
    "perde": [
     "Il barattolo si rovescia sul sedile del rover: {A} fa schiuma fino al casco e finisce il sapone."
    ],
    "ferito": [
     "{A} scivola sulla schiuma accanto al rover e fa una capriola: ora si tiene la schiena."
    ],
    "male": [
     "Il rover è fermo e {A} fa le bolle: i cuccioli marziani ne vogliono ancora. E ancora. Per anni."
    ]
   }
  },
  "Forchettina da Dolce": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La serratura del portellone è piccina: {A} ci infila la forchettina e sente clic. Aperto!",
     "Una valigia si è chiusa storta: {A} apre la zip con la forchettina e salva i calzini puliti."
    ],
    "perde": [
     "{A} usa la forchettina come leva sul portellone: la porta resta lì, la forchettina diventa un uncino."
    ],
    "ferito": [
     "La forchettina scivola mentre si scassina il portellone: {A} si punge e succhia il dito."
    ]
   },
   "rover": {
    "ok": [
     "Un sassolino si è infilato nel cingolo: {A} lo sfila con la forchettina e il rover riparte.",
     "Un filo del motore del rover è finito in fondo: {A} lo pesca con la forchettina, lo riattacca e si va."
    ],
    "perde": [
     "{A} pesca un sassolino nel tubo del rover con la forchettina: va giù fino in fondo e lì resta."
    ],
    "ferito": [
     "La forchettina tocca il filo del rover e fa scintilla: {A} ha i capelli a fontana."
    ],
    "male": [
     "{A} libera il rover con la forchettina, un granello alla volta: fine dei lavori prevista tra vent'anni."
    ]
   }
  },
  "Fermacarte": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il vento entra dal buco e sventola tutto: {A} ferma il telo col fermacarte e torna la calma.",
     "Il portellone sbatte avanti e indietro: {A} ci mette il fermacarte davanti e resta aperto."
    ],
    "perde": [
     "{A} lancia il fermacarte sul portellone per sbloccarlo: la porta si apre, il fermacarte vola nel cratere."
    ],
    "ferito": [
     "Il razzo è storto, il fermacarte rotola e atterra sul piede di {A}: cammina come un'anatra."
    ]
   },
   "rover": {
    "ok": [
     "Il pedale del rover non resta giù: {A} ci posa sopra il fermacarte e si va a casa senza fatica.",
     "Il rover scivola indietro sulla duna: {A} mette il fermacarte dietro la ruota e lo tiene fermo."
    ],
    "perde": [
     "{A} usa il fermacarte per tenere la ruota: rotola giù dalla duna e non torna più su."
    ],
    "ferito": [
     "{A} lascia il fermacarte sul sedile e ci si siede sopra: salta su e si massaggia a lungo."
    ],
    "male": [
     "Cercando il guasto del rover, {A} sposta il fermacarte dalla mappa: il vento la porta via, addio razzo."
    ]
   }
  },
  "Portachiavi": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La maniglia del portellone è sparita: {A} gira il perno con la chiave del portachiavi e apre.",
     "Le etichette delle valigie sono saltate: {A} riconosce la propria dal portachiavi che luccica."
    ],
    "perde": [
     "Il portachiavi di {A} cade nel buco dello scafo: tintinna laggiù e non si recupera."
    ],
    "ferito": [
     "{A} fa roteare il portachiavi per festeggiare il portellone aperto: se lo dà sul naso."
    ]
   },
   "rover": {
    "ok": [
     "Il rover si è spento: tra le chiavi del portachiavi {A} trova quella giusta e il motore parte.",
     "La strada è persa: il portachiavi con la bussolina indica la base e {A} ci torna."
    ],
    "perde": [
     "{A} usa il portachiavi come perno della ruota: tiene, e il portachiavi è tutt'uno col rover."
    ],
    "ferito": [
     "{A} infila il dito nel cerchio del portachiavi e non lo toglie più: il dito diventa una prugna."
    ],
    "male": [
     "{A} prova le chiavi in tutte le porte marziane finché una si apre: bilocale con vista. E ci resta."
    ]
   }
  },
  "Trombetta da Stadio": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "Il portellone non si muove: {A} suona la trombetta dalla fessura e i vicini accorrono a tirare.",
     "Valigie perse tra le rocce: {A} suona la trombetta nel razzo e tutti i vicini escono a cercarle."
    ],
    "perde": [
     "{A} usa la trombetta come tappo del buco nello scafo: ci sta, ma suona ogni spiffero e va buttata."
    ],
    "ferito": [
     "La trombetta di {A} rimbomba nel razzo chiuso: fischio alle orecchie tutta la giornata."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è fermo tra le dune: {A} suona dalla cabina e la base risponde con un passaggio.",
     "Il motore è intasato di sabbia: {A} ci spara dentro l'aria della trombetta, la sabbia schizza e si parte."
    ],
    "perde": [
     "{A} suona la trombetta per un'ora: si sfiata per sempre e ora fa solo «pf»."
    ],
    "ferito": [
     "{A} soffia troppo forte nella trombetta nel rover: guance gonfie e voce da fischietto."
    ],
    "male": [
     "La trombetta sveglia tutto il condominio marziano: {A} si scusa finché il razzo è già partito."
    ]
   }
  },
  "Righello Rotto": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La fessura del portellone è stretta: {A} infila il righello rotto, tira il gancio e apre.",
     "La toppa dello scafo va raschiata: {A} spiana la colla col righello rotto e la toppa tiene."
    ],
    "perde": [
     "{A} spinge il portellone col righello rotto: si rompe ancora e ora sono due righelli da niente."
    ],
    "ferito": [
     "Il righello rotto schizza mentre si fa leva: una bacchettata sul naso di {A}."
    ]
   },
   "rover": {
    "ok": [
     "Il coperchio del motore è duro: {A} fa leva col righello rotto e il coperchio salta.",
     "Il livello dell'olio si controlla col righello: {A} capisce che manca poco, lo rabbocca e parte."
    ],
    "perde": [
     "Il righello cade nel motore che gira: esce a coriandoli e {A} torna senza."
    ],
    "ferito": [
     "{A} misura col righello rotto il motore bollente e si scotta un dito: lo sventola per tutta la sera."
    ],
    "male": [
     "Col righello rotto {A} misura male sulla mappa e gira col rover nel verso sbagliato: il razzo non aspetta."
    ]
   }
  },
  "Piumino per la Polvere": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo è pieno di sabbia: {A} la spolvera col piumino e sotto ricompaiono le valigie.",
     "La serratura del portellone è piena di polvere: {A} la libera col piumino, con un solletico."
    ],
    "perde": [
     "{A} infila il piumino nel buco dello scafo come tappo: ci resta, e fa bella figura."
    ],
    "ferito": [
     "{A} spolvera dentro il razzo storto e starnutisce a raffica per il resto della giornata."
    ]
   },
   "rover": {
    "ok": [
     "Il pannello del rover è coperto di polvere: {A} ci passa il piumino e la batteria si rianima.",
     "Il tubo dell'aria è intasato: {A} ci passa il piumino avanti e indietro e il rover respira."
    ],
    "perde": [
     "Il piumino di {A} finisce nella ruota che gira: parte il rover, volano via tutte le piume."
    ],
    "ferito": [
     "{A} si spolvera il casco col piumino e le piume si incollano: cammina come una gallina."
    ],
    "male": [
     "{A} spolvera il rover, poi le rocce, poi il deserto: qui la polvere non finisce mai, e nemmeno il lavoro."
    ]
   }
  },
  "Dentiera di Scorta": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La cinghia delle valigie è incastrata: {A} la fa mordere dalla dentiera e si sblocca subito.",
     "Il portellone è socchiuso: {A} incastra la dentiera nel bordo e la porta non si richiude più."
    ],
    "perde": [
     "{A} mette la dentiera nella fessura dello scafo come tappo: resta lì a sorridere ai marziani."
    ],
    "ferito": [
     "La dentiera scappa di mano e morde il naso di {A}: un bel segno a ferro di cavallo."
    ]
   },
   "rover": {
    "ok": [
     "Il tubo del rover scappa: la dentiera lo stringe come una pinza e {A} torna a casa sorridendo.",
     "La ruota è impigliata in una cinghia: {A} la fa rosicchiare alla dentiera e si riparte."
    ],
    "perde": [
     "{A} fa mordere un sasso alla dentiera: perde tre denti e ora serve solo per spaventare i marziani."
    ],
    "ferito": [
     "{A} si siede sulla dentiera nel rover: salta su e si massaggia tutta la sera."
    ],
    "male": [
     "I marziani vedono la dentiera e vogliono un corso di sorriso: {A} resta a insegnare."
    ]
   }
  },
  "Matita Colorata": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La serratura del portellone è secca: {A} ci passa la punta della matita e la chiave gira.",
     "Il buco nello scafo è piccolo: {A} ci pianta la matita dentro e il fischio si ferma."
    ],
    "perde": [
     "{A} usa la matita come chiodo sul portellone: la punta si spezza e la matita diventa mozzicone."
    ],
    "ferito": [
     "{A} mette la matita nel casco per disegnare lo scafo, sbatte sul portellone e ora ha un punto in fronte."
    ]
   },
   "rover": {
    "ok": [
     "La strada del ritorno è confusa: {A} disegna la mappa con la matita e rientra dritto.",
     "Il contatto del rover è saltato: {A} fa ponte con la punta della matita e il motore si sveglia."
    ],
    "perde": [
     "{A} usa la matita per scalzare la ruota: la matita si sbriciola nella sabbia."
    ],
    "ferito": [
     "{A} disegna sulla mappa leccando la punta: ha la lingua viola fino a domani."
    ],
    "male": [
     "{A} disegna il tramonto mentre aspetta che il rover si raffreddi: lo ritocca tanto che il razzo va via."
    ]
   }
  },
  "Maschera di Carnevale": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La sabbia entra dal buco: {A} si mette la maschera di carnevale e lavora senza granelli in faccia.",
     "Il portellone è bloccato: {A} indossa la maschera, un marziano si ferma a ridere e dà una mano."
    ],
    "perde": [
     "{A} infila la maschera nel buco dello scafo: la sabbia resta fuori, il carnevale pure."
    ],
    "ferito": [
     "La maschera stringe troppo e resta il segno: {A} ha un bel contorno rosso sugli occhi."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è fermo: con la maschera {A} fa segno di lontano e arriva un passaggio incuriosito.",
     "La sabbia vola sul motore: {A} ci tira sopra la maschera come un parasabbia e si riparte."
    ],
    "perde": [
     "Il vento ruba la maschera dalla cabina e la porta in gita: {A} la vede salutare da lontano."
    ],
    "ferito": [
     "{A} porta la maschera sotto il casco mentre ripara: l'elastico lascia il naso schiacciato a patata."
    ],
    "male": [
     "I marziani fanno il carnevale e {A} apre la sfilata con la maschera: il razzo parte nel frattempo."
    ]
   }
  },
  "Candelina": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone cigola e non gira: {A} strofina la cera della candelina sul cardine e scorre.",
     "Il razzo storto è al buio: {A} accende la candelina e trova la leva del portellone."
    ],
    "perde": [
     "{A} usa la cera della candelina per sigillare il buco nello scafo: tiene, e la candelina è finita."
    ],
    "ferito": [
     "La cera calda cola sul guanto di {A} mentre sigilla il buco: le dita restano appiccicate tutto il giorno."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è fermo per il gelo: nella cabina {A} accende la candelina, scalda la leva e parte.",
     "Il cofano non si apre: {A} passa la cera della candelina sulla cerniera e ci arriva al motore."
    ],
    "perde": [
     "La candelina di {A} si scioglie sul sedile caldo del rover: resta una macchia con lo stoppino."
    ],
    "ferito": [
     "{A} accende la candelina vicino al ciuffo dentro la cabina: ora è un ciuffo arricciato."
    ],
    "male": [
     "{A} soffia sulla candelina nel rover fermo e desidera «un po' di pace»: silenzio, deserto, nessun ritorno."
    ]
   }
  },
  "Saldatrice": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il buco nello scafo fischia: {A} lo richiude con la saldatrice e torna un silenzio da biblioteca.",
     "La maniglia del portellone è saltata: {A} ne salda una nuova, con il cucchiaio, e apre."
    ],
    "perde": [
     "{A} salda il buco nello scafo con tanto entusiasmo che la saldatrice si fonde e resta attaccata lì."
    ],
    "ferito": [
     "Saldando il portellone {A} si siede sulla lamiera ancora calda: ora cammina a saltelli."
    ]
   },
   "rover": {
    "ok": [
     "La marmitta del rover cade nel deserto: {A} la risalda in due minuti e si torna a casa.",
     "Il braccio della ruota si è spezzato: con la saldatrice {A} lo ricuce e il rover riparte."
    ],
    "perde": [
     "{A} salda il cofano del rover finché la saldatrice finisce il gas: resta un tubo freddo."
    ],
    "ferito": [
     "Una scintilla della saldatrice accarezza il naso di {A}: ora fa luce come un faro."
    ],
    "male": [
     "{A} salda il rover così bene che salda anche lo sportello: non si esce più, e il razzo parte."
    ]
   }
  },
  "Nastro Adesivo Extraforte": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il buco nello scafo fischia: {A} lo copre di nastro a croce, a stella e a quadretti, e non passa più niente.",
     "Le valigie sono esplose: {A} le richiude con il nastro e adesso sembrano tre salami blindati."
    ],
    "perde": [
     "Per fissare il razzo storto a un masso, {A} usa tutto il nastro: resta solo il rotolo di cartone."
    ],
    "ferito": [
     "Il nastro extraforte si incolla al guanto e al casco di {A}: ora la mano saluta da sola."
    ]
   },
   "rover": {
    "ok": [
     "La gomma è bucata: {A} la avvolge di nastro, fa dieci giri, e il rover torna a casa.",
     "Il tubo dell'aria del motore si è staccato: un giro di nastro e {A} riparte come niente."
    ],
    "perde": [
     "{A} fascia il paraurti, la ruota e un sasso: il nastro finisce nel bel mezzo della riparazione."
    ],
    "ferito": [
     "Il nastro si arrotola intorno alle gambe di {A}: rientra a saltelli da canguro."
    ],
    "male": [
     "{A} si incolla al sedile con il nastro e si stacca quando il razzo è ormai un puntino."
    ]
   }
  },
  "Kit Ripara-Tute": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La tuta si strappa sul portellone: {A} ci cuce una toppa del kit, e la moda ringrazia.",
     "Il buco nello scafo è piccolo: {A} ci incolla la toppa gigante del kit e il fischio finisce."
    ],
    "perde": [
     "{A} usa tutte le toppe del kit sullo scafo: il razzo è a pois, il kit è vuoto."
    ],
    "ferito": [
     "La colla del kit finisce sulle dita di {A}: per ora ha una mano a paletta."
    ]
   },
   "rover": {
    "ok": [
     "La gomma del rover ha un buco: una toppa del kit e {A} riparte come se niente fosse.",
     "Il telo del rover è strappato: {A} lo ricuce col kit, con un bel punto a croce."
    ],
    "perde": [
     "{A} incolla toppe ovunque sul rover e il vento si porta via l'astuccio vuoto del kit."
    ],
    "ferito": [
     "{A} si punge con l'ago del kit mentre cuce il telo: ora ha un dito a pallina."
    ],
    "male": [
     "{A} ricama col kit il telo del rover: i marziani ordinano duecento tovaglie. La Terra può aspettare."
    ]
   }
  },
  "Generatore": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "Il portellone elettrico non va: {A} attacca il generatore, la porta si apre e torna la luce.",
     "È tutto buio nel razzo storto: {A} accende il generatore e le valigie si vedono una per una."
    ],
    "perde": [
     "Il generatore si rovescia nel razzo inclinato e fa un botto di fumo: {A} lo mette a riposo."
    ],
    "ferito": [
     "{A} tocca il filo del generatore sul portellone: ora ha i capelli in piedi come un riccio."
    ]
   },
   "rover": {
    "ok": [
     "Il rover ha la batteria vuota: {A} attacca il generatore e riparte ronzando come un'ape.",
     "Il motore è muto: {A} attacca il generatore, una scossa e il rover salta su pronto a partire."
    ],
    "perde": [
     "Il generatore lavora troppo e si scioglie in mezzo al deserto: {A} torna con un rottame."
    ],
    "ferito": [
     "Il rumore del generatore spacca le orecchie di {A}: ora parla urlando «che c'è?»."
    ],
    "male": [
     "Il generatore fa così rumore che {A} non sente la partenza del razzo. ¦ Era pure in orario."
    ]
   }
  },
  "Chiave Inglese": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il bullone del portellone è duro: {A} lo gira con la chiave inglese e la porta esce dai cardini.",
     "Il razzo pende di lato: {A} stringe le zampe del razzo una a una e lo rimette quasi dritto."
    ],
    "perde": [
     "{A} fa leva sul portellone con la chiave inglese: scivola nel buco dello scafo e addio."
    ],
    "ferito": [
     "La chiave inglese scappa di mano sul bullone e picchietta il pollice di {A}: rosso fuoco."
    ]
   },
   "rover": {
    "ok": [
     "La ruota si è allentata: {A} le dà due giri di chiave inglese e si torna a casa d'un fiato.",
     "Il tappo dell'olio perde: {A} lo stringe con la chiave e il rover smette di piangere."
    ],
    "perde": [
     "La chiave inglese cade nel motore in moto: il rover la mastica e {A} non la rivede più."
    ],
    "ferito": [
     "{A} stringe la ruota con tanta forza che il polso fa crac: ora saluta solo con la sinistra."
    ],
    "male": [
     "{A} smonta tutto il rover con la chiave inglese, per curiosità: quando lo rimonta, il razzo è sparito."
    ]
   }
  },
  "Braccio Robotico": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è bloccato: il braccio robotico lo stacca intero e {A} esce ringraziando.",
     "Le valigie sono sparpagliate: il braccio le raccoglie e {A} le riceve impilate e in ordine."
    ],
    "perde": [
     "Il braccio cerca di chiudere il buco nello scafo, si incastra dentro e {A} lo lascia lì."
    ],
    "ferito": [
     "Il braccio aiuta {A} a uscire e stringe un filo troppo: ora cammina a passi di robot."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è insabbiata: il braccio solleva il rover come una tazzina e {A} riparte.",
     "Il motore è muto: il braccio trova il filo staccato e lo rimette, mentre {A} fa il tifo."
    ],
    "perde": [
     "{A} chiede al braccio di spingere: il braccio si stacca e resta conficcato nella duna."
    ],
    "ferito": [
     "Il braccio pensa che {A} sia una valigia e lo lancia sul sedile: un po' di mal di schiena."
    ],
    "male": [
     "{A} sgrida il braccio robotico, che si offende e non molla la presa: un abbraccio lungo un inverno."
    ]
   }
  },
  "Cric Idraulico": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo è piantato di sbieco: {A} mette il cric sotto, pompa e lo rimette in piedi.",
     "Il portellone è schiacciato contro un masso: il cric solleva il razzo e {A} esce comodo."
    ],
    "perde": [
     "{A} raddrizza il razzo col cric: il razzo sta dritto, ma il cric resta sotto a vita."
    ],
    "ferito": [
     "{A} pompa il cric per un'ora sul portellone: braccio gonfio come un pallone."
    ]
   },
   "rover": {
    "ok": [
     "Gomma a terra: {A} alza il rover col cric, cambia la ruota e torna a casa prima di cena.",
     "La ruota è nella sabbia: {A} alza il rover col cric, ci mette un sasso sotto e riparte."
    ],
    "perde": [
     "Il cric affonda nella sabbia con tutta la sua pompa: {A} lo saluta mentre scompare."
    ],
    "ferito": [
     "La leva del cric scatta e colpisce il mento di {A}: ora mastica solo da un lato."
    ],
    "male": [
     "{A} pompa il cric sotto il rover senza fermarsi, ci sale in cima e da lassù saluta il razzo che parte."
    ]
   }
  },
  "Torcia da Esploratore": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo è buio e storto: {A} accende la torcia, vede la leva del portellone e la tira.",
     "Le valigie sono finite in una grotta: con la torcia {A} le ripesca senza inciampare."
    ],
    "perde": [
     "La torcia scivola nel buco dello scafo, resta accesa laggiù e {A} la guarda brillare."
    ],
    "ferito": [
     "{A} si punta la torcia in faccia per controllare se funziona: vede macchie per un'ora."
    ]
   },
   "rover": {
    "ok": [
     "Il rover muto nel buio: {A} illumina il motore, trova il filo staccato e riparte.",
     "Si fa notte lontano da casa: con la torcia {A} segue le impronte e torna alla base."
    ],
    "perde": [
     "Le pile della torcia finiscono proprio sul motore: {A} la lascia sul cruscotto come reliquia."
    ],
    "ferito": [
     "{A} tiene la torcia tra i denti mentre ripara: ora ha la mascella a molla."
    ],
    "male": [
     "{A} segue col rover un riflesso della torcia credendo sia la base: si allontana tanto che addio razzo."
    ]
   }
  },
  "Batteria Nucleare": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone elettrico è senza corrente: {A} collega la batteria nucleare e la porta si apre da sola.",
     "La base è al buio dopo l'atterraggio: la batteria accende tutto e {A} si fa pure un caffè."
    ],
    "perde": [
     "La batteria scivola via dal razzo storto e rotola nel cratere: {A} non va a ripescarla."
    ],
    "ferito": [
     "La batteria scalda così tanto che {A} si abbronza il naso solo passandole vicino."
    ]
   },
   "rover": {
    "ok": [
     "Il rover ha la batteria scarica: {A} attacca quella nucleare e in un soffio arriva alla base.",
     "Il motore è muto: la batteria lo risveglia con un ruggito e {A} si tiene al volante."
    ],
    "perde": [
     "La batteria fonde il cavo del rover e si spegne per sempre: {A} rientra spingendo."
    ],
    "ferito": [
     "La scossa della batteria lascia {A} con i capelli a fontana che brillano al buio."
    ],
    "male": [
     "La batteria nucleare manda il rover così forte che {A} fa due giri di Marte e salta la partenza."
    ]
   }
  },
  "Scala Telescopica": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è in alto, il razzo è storto: {A} allunga la scala e scende come un pompiere.",
     "Il buco nello scafo è lassù: con la scala {A} ci arriva e lo tappa con una toppa."
    ],
    "perde": [
     "La scala si chiude a fisarmonica sul portellone storto e non si riapre più: {A} la butta."
    ],
    "ferito": [
     "La scala si accorcia di colpo mentre {A} scende: ora si tiene la caviglia e zoppica."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è in una buca: {A} stende la scala come un ponte e il rover ci passa sopra.",
     "Persi tra le dune: {A} sale sulla scala, vede la base laggiù e il rover torna dritto."
    ],
    "perde": [
     "{A} mette la scala sotto la ruota: il rover esce, la scala si piega come uno spaghetto."
    ],
    "ferito": [
     "{A} si arrampica per vedere la base e la scala ondeggia: ora ha il mal di mare."
    ],
    "male": [
     "{A} sale tanto in alto per vedere la base che resta lassù: il razzo passa sotto e va."
    ]
   }
  },
  "Rilevatore di Metalli": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Le viti del portellone sono sparse nella sabbia: il rilevatore le trova tutte e {A} rimonta.",
     "Le chiavi delle valigie sono sotto la sabbia: il rilevatore fa bip e {A} le tira su."
    ],
    "perde": [
     "Il rilevatore vede lo scafo di metallo e impazzisce a suonare: {A} lo butta nel cratere."
    ],
    "ferito": [
     "Il rilevatore suona sulla fibbia di {A} per un'ora: si ritrova col mal di testa da bip."
    ]
   },
   "rover": {
    "ok": [
     "Un bullone del rover è caduto nella sabbia: bip bip, {A} lo trova e lo rimette.",
     "La strada di casa è persa: il rilevatore segue le tracce di metallo e {A} rientra."
    ],
    "perde": [
     "Il rilevatore di {A} fa bip verso il centro di Marte e si mette a scavare: non lo ferma nessuno."
    ],
    "ferito": [
     "{A} segue il bip a testa bassa e sbatte contro il rover: ora ha il naso rosso."
    ],
    "male": [
     "Il rilevatore suona sotto il rover: {A} trova una moneta marziana e resta a cercare tutte le altre."
    ]
   }
  },
  "Verricello": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è piegato e incastrato: {A} aggancia il verricello, tira piano e si apre.",
     "Il razzo pende di lato: {A} lo aggancia a un masso col verricello e lo raddrizza."
    ],
    "perde": [
     "{A} lascia il verricello a tenere il razzo dritto: tiene benissimo, ma non si smonta più."
    ],
    "ferito": [
     "Il verricello gira troppo forte e avvolge il guanto di {A}: la mano è diventata un gomitolo."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è nella sabbia fino al tetto: il verricello lo tira fuori e {A} dà una pacca al motore.",
     "Il rover scivola nel cratere: {A} aggancia il verricello a una roccia e lo riporta su."
    ],
    "perde": [
     "Il cavo del verricello si spezza mentre {A} tira il rover: resta un rocchetto vuoto che gira a vuoto."
    ],
    "ferito": [
     "{A} si impiglia al verricello e fa tre giri come una trottola: adesso vede doppio."
    ],
    "male": [
     "Il verricello tira il rover nella direzione opposta: quando {A} si ferma, il razzo è via."
    ]
   }
  },
  "Coltellino Multiuso": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La fibbia della cintura di sicurezza si è chiusa: {A} la taglia col coltellino e si alza.",
     "Il portellone è bloccato da una vite storta: con la lama cacciavite {A} la toglie e apre."
    ],
    "perde": [
     "{A} fa leva sul portellone con il coltellino: scatta, vola via e finisce sotto il razzo."
    ],
    "ferito": [
     "{A} apre il coltellino dalla parte sbagliata: un taglietto e un cerottone sul dito."
    ]
   },
   "rover": {
    "ok": [
     "La ruota ha un sasso nel battistrada: col punteruolo del coltellino {A} lo estrae e riparte.",
     "Il filo del motore è spellato: col coltellino {A} lo sistema e il rover torna in vita."
    ],
    "perde": [
     "Il coltellino cade nel serbatoio del rover: {A} lo sente tintinnare a ogni curva."
    ],
    "ferito": [
     "{A} si pizzica con le forbicine del coltellino riparando il rover: dito a lampadina."
    ],
    "male": [
     "Col cavatappi del coltellino {A} apre una bottiglia di succo per il rover fermo: brinda, e il razzo parte."
    ]
   }
  },
  "Colla Spaziale": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il buco nello scafo è grande: {A} incolla una pentola di traverso e la base torna stagna.",
     "La maniglia del portellone è caduta: {A} la incolla e la porta si apre al primo strattone."
    ],
    "perde": [
     "{A} usa tutta la colla per il portellone: ora si chiude benissimo, ma il tubetto è vuoto."
    ],
    "ferito": [
     "Un goccio di colla finisce sul guanto e sul casco: {A} ha la mano incollata al casco."
    ]
   },
   "rover": {
    "ok": [
     "La ruota si è spaccata: {A} la riattacca con la colla spaziale e il rover torna come nuovo.",
     "Lo specchietto del rover vola via: {A} lo rincolla e si parte guardando dietro."
    ],
    "perde": [
     "{A} incolla il cofano, il parafango e per sbaglio il tubetto: ora tubetto e rover sono uno."
    ],
    "ferito": [
     "La colla schizza sul ciuffo di {A}: resta una cresta dura che non si piega più."
    ],
    "male": [
     "{A} si siede sulla colla nel rover: ci resta finché il razzo non è diventato un puntino."
    ]
   }
  },
  "Kit dell'Elettricista": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone elettrico non va: {A} rifà due fili col kit e la porta si apre cantando.",
     "È saltata la luce: {A} ricuce i cavi col kit dell'elettricista e la base si illumina."
    ],
    "perde": [
     "Il kit cade nel buco dello scafo con tutte le pinzette: {A} sente tintinnare e basta."
    ],
    "ferito": [
     "{A} tocca i fili senza guanti: scossa innocente, capelli dritti e un sorriso fisso."
    ]
   },
   "rover": {
    "ok": [
     "Il motore è muto: {A} trova il filo bruciato, lo cambia col kit e il rover parte.",
     "Le luci del rover sono andate: {A} rimette un fusibile del kit e torna guidando nel buio."
    ],
    "perde": [
     "Un cortocircuito brucia il kit intero: {A} rientra con un portafusibili annerito."
    ],
    "ferito": [
     "{A} si prende una scossetta dal motore: per tutto il viaggio dice «ohi ohi»."
    ],
    "male": [
     "{A} collega il rosso col blu: il rover va in retromarcia fin dietro le colline e il razzo saluta."
    ]
   }
  },
  "Coperta Termica": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il buco nello scafo butta aria fredda: {A} ci stende la coperta e torna il calduccio.",
     "Il razzo storto è gelato: {A} si avvolge nella coperta termica e apre il portellone ridendo del freddo."
    ],
    "perde": [
     "La coperta si impiglia nel portellone e si strappa a strisce: {A} ne fa coriandoli."
    ],
    "ferito": [
     "{A} si addormenta nella coperta termica dentro il razzo: si sveglia col naso rosso dal caldo."
    ]
   },
   "rover": {
    "ok": [
     "Il motore è gelato: {A} lo copre con la coperta termica, aspetta un po' e riparte.",
     "La ruota è nella sabbia: {A} infila la coperta sotto, il rover ci sale e esce."
    ],
    "perde": [
     "Il vento ruba la coperta che copriva il motore: {A} la vede brillare sulla duna."
    ],
    "ferito": [
     "Sotto la coperta a riparare il motore, {A} suda tanto da avere il ciuffo appiccicato."
    ],
    "male": [
     "Rover fermo, freddo fuori, coperta termica dentro: {A} va in letargo e si sveglia a primavera marziana."
    ]
   }
  },
  "Scotch da Pacchi": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il buco nello scafo fischia: {A} ci tira sopra tre strisce di scotch da pacchi e torna il silenzio.",
     "Le valigie si sono aperte tutte: {A} le sigilla con lo scotch come pacchi da spedire."
    ],
    "perde": [
     "{A} mette lo scotch sul portellone che sbatte: la porta sta ferma, il rotolo finisce."
    ],
    "ferito": [
     "{A} stacca lo scotch con i denti davanti al portellone: ora ha il labbro appiccicoso."
    ]
   },
   "rover": {
    "ok": [
     "La ruota ha uno strappo: {A} la fascia con lo scotch e torna a casa a passo lento.",
     "Lo sportello del rover non resta chiuso: un giro di scotch e {A} parte senza spifferi."
    ],
    "perde": [
     "{A} usa lo scotch su paraurti, fanale e antenna: resta il tubo di cartone."
    ],
    "ferito": [
     "Lo scotch si incolla al sopracciglio di {A} mentre ripara il rover: strap, ahi."
    ],
    "male": [
     "{A} avvolge il rover per proteggerlo e ci finisce dentro: il pacco viene consegnato all'altro polo."
    ]
   }
  },
  "Bicicletta": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Le valigie sono finite lontano dal razzo: {A} le carica in bici e fa dieci viaggi fischiettando.",
     "Il portellone è bloccato: {A} prende la rincorsa in bici e il portellone si arrende."
    ],
    "perde": [
     "{A} usa la bici come puntello per il razzo storto: regge, ma la bici resta sotto."
    ],
    "ferito": [
     "{A} pedala tra le valigie sparse e vola sul manubrio: ora ha il naso a fragola."
    ]
   },
   "rover": {
    "ok": [
     "Il rover si ferma: {A} scarica la bici dal bagagliaio e pedala fino a casa, senza una piega.",
     "Il motore è muto: {A} attacca la catena della bici al rover e lo rimette in moto pedalando."
    ],
    "perde": [
     "{A} prova a far girare il motore del rover con la catena della bici, che ci resta dentro per sempre."
    ],
    "ferito": [
     "{A} pedala dieci chilometri nel deserto: ora cammina a gambe larghe come chi scende da un cavallo."
    ],
    "male": [
     "Col rover rotto {A} va in bici, trova una discesa bellissima e non frena: risale tra qualche mese."
    ]
   }
  },
  "Monopattino": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Le valigie sono volate lontano: {A} le raccoglie in monopattino con un colpo di tacco.",
     "Il razzo è storto e il pavimento scende: {A} usa il monopattino come scivolo fino all'uscita."
    ],
    "perde": [
     "Il monopattino di {A} rotola giù dal razzo storto, esce dal portellone e se ne va da solo."
    ],
    "ferito": [
     "{A} sale sul monopattino nel razzo inclinato: scivola, sbatte e ha il ginocchio gonfio."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è fermo: {A} tira fuori il monopattino e rientra con la tuta che sventola.",
     "La ruota si è persa: {A} incastra il monopattino al posto e il rover torna zoppo."
    ],
    "perde": [
     "Il monopattino si piega in due sotto il rover: {A} lo lascia lì come un origami."
    ],
    "ferito": [
     "Col rover fermo {A} spinge il monopattino per un'ora: ora una gamba non risponde più e cammina storto."
    ],
    "male": [
     "Il monopattino di {A} si ferma a metà strada: a piedi ci vuole un mese, il razzo parte."
    ]
   }
  },
  "Fischietto": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "Il portellone è bloccato: {A} fischia dentro il razzo e i vicini corrono con le leve.",
     "Le valigie sono in giro: {A} fischia alla finestrella e due vicini arrivano a raccoglierle."
    ],
    "perde": [
     "{A} infila il fischietto in un buchetto dello scafo: il buco ora fischia a note e nessuno lo sfila più."
    ],
    "ferito": [
     "{A} fischia troppo forte nel razzo chiuso: ha le orecchie a campanello tutta la giornata."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è fermo: {A} fischia nella radio del cruscotto e la base capisce subito dove cercare.",
     "Il rover è perso tra le dune: {A} fischia a ritmo, i vicini riconoscono il motivetto e arrivano."
    ],
    "perde": [
     "Il fischietto finisce nel tubo del rover: ora fischia il motore, non {A}."
    ],
    "ferito": [
     "{A} fischia per tutto il viaggio per farsi compagnia: le labbra a forma di O."
    ],
    "male": [
     "Il fischietto richiama una squadra di arbitri marziani: {A} resta a fare il campionato."
    ]
   }
  },
  "Lampada da Campeggio": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo storto è al buio: {A} appende la lampada da campeggio e vede la maniglia del portellone.",
     "Le valigie sono nel buio sotto il razzo: con la lampada {A} le recupera una a una."
    ],
    "perde": [
     "La lampada cade dal razzo inclinato e si spacca: {A} resta con il gancetto."
    ],
    "ferito": [
     "{A} tocca il vetro della lampada per spostarla: dito rosso come una ciliegia."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è fermo al tramonto: {A} accende la lampada, trova il cavo e lo riattacca.",
     "{A} appende la lampada all'antenna e la base vede il rover da lontano: arriva un passaggio."
    ],
    "perde": [
     "La lampada da campeggio resta sul tetto del rover e vola alla prima curva: {A} la saluta."
    ],
    "ferito": [
     "{A} si siede sulla lampada calda al buio del rover: salta su e cammina a gambe larghe."
    ],
    "male": [
     "{A} accende la lampada, fa campeggio nel deserto e al mattino il razzo è già partito."
    ]
   }
  },
  "Skateboard": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo pende: {A} monta lo skate, scivola sul pavimento storto e spinge il portellone.",
     "Le valigie sono sparse: {A} le mette sullo skateboard e le porta al riparo in un viaggio."
    ],
    "perde": [
     "Lo skateboard finisce nel buco dello scafo con un ultimo salto e {A} non lo rivede."
    ],
    "ferito": [
     "{A} fa un numero sullo skate nel razzo storto e atterra di ginocchio: ora zoppica."
    ]
   },
   "rover": {
    "ok": [
     "La ruota si è staccata: {A} infila lo skate sotto il rover, fa da ruota e si torna.",
     "Il motore è muto: {A} molla il rover e scende la duna in skate fino alla base."
    ],
    "perde": [
     "Lo skate si spezza in due sotto il rover: {A} torna con due mezze tavole inutili."
    ],
    "ferito": [
     "{A} scende la duna in skate e finisce a pancia sotto: ha la tuta piena di sabbia e prurito."
    ],
    "male": [
     "In skate {A} infila una discesa infinita e arriva al polo di Marte. Per tornare è tutta salita."
    ]
   }
  },
  "Phon": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "La cerniera del portellone è piena di sabbia: {A} ci soffia il phon e gira liscia.",
     "Le valigie bagnate dal serbatoio sono un lago: {A} le asciuga col phon, profumate."
    ],
    "perde": [
     "{A} attacca il phon a un filo spellato del razzo storto: fa puff e diventa un tizzone nero."
    ],
    "ferito": [
     "{A} si punta il phon in faccia per gioco: guance rosse e sopracciglia a ventaglio."
    ]
   },
   "rover": {
    "ok": [
     "La serratura del cofano è ghiacciata: {A} la scalda col phon, apre e ripara il motore.",
     "Il motore è pieno di sabbia: {A} gli spara il phon dentro, il rover tossisce e parte."
    ],
    "perde": [
     "Il phon si accende sulla batteria del rover e si brucia: {A} ha in mano un manico."
    ],
    "ferito": [
     "{A} si asciuga il sudore col phon acceso al massimo: la faccia ha il colore di un gamberetto."
    ],
    "male": [
     "{A} si fa la piega nel rover fermo e i marziani fanno la fila: nasce il primo parrucchiere di Marte."
    ]
   }
  },
  "Telo da Mare": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La sabbia entra dal buco: {A} ci appende il telo da mare e la base diventa una cabina.",
     "Le valigie sono sparse: {A} le mette nel telo, fa un fagotto e le porta a spalla."
    ],
    "perde": [
     "{A} usa il telo da mare per tappare sotto il razzo storto: il razzo ci si appoggia e non lo molla più."
    ],
    "ferito": [
     "{A} si stende sul telo mare in tuta ad aspettare che il portellone si apra: si alza con la schiena dura."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è insabbiata: {A} stende il telo sotto, ci fa presa e il rover esce al volo.",
     "Il motore è muto: {A} lega il telo al tetto e il vento spinge il rover come una barca."
    ],
    "perde": [
     "Il telo si sfila dal rover, si apre al vento e se ne va in vacanza senza {A}."
    ],
    "ferito": [
     "{A} si avvolge nel telo come un panino per ripararsi dal sole: cammina a passettini."
    ],
    "male": [
     "Col rover rotto {A} stende il telo, si sdraia a guardare il cielo e il razzo decolla senza salutare."
    ]
   }
  },
  "Rete da Pesca": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Le valigie sono finite nel cratere: {A} cala la rete e le tira su tutte insieme.",
     "Il buco nello scafo è enorme: {A} ci tende la rete, ci impiglia un telo e tiene."
    ],
    "perde": [
     "La rete si impiglia al portellone e si riempie di buchi: {A} ha solo un colabrodo."
    ],
    "ferito": [
     "{A} inciampa nella rete tra le valigie e ci si avvolge come un salmone: il naso diventa rosso."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è nella sabbia: {A} ci stende sotto la rete, fa presa e il rover esce.",
     "Il rover perde pezzi: {A} avvolge il cofano con la rete e li riporta a casa uno per uno."
    ],
    "perde": [
     "La rete si arrotola nella ruota e il rover la fa a fettine: {A} non pesca più."
    ],
    "ferito": [
     "{A} si impiglia nella propria rete davanti al rover: ci vuole un'ora, e il collo duole."
    ],
    "male": [
     "{A} cala la rete per liberare il rover, trova una pozza di pesci marziani e del razzo non si ricorda."
    ]
   }
  },
  "Chitarra": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "Il portellone è bloccato: {A} suona nel razzo e un marziano, di cuore, apre da fuori.",
     "Le valigie sono in giro: {A} suona un ritornello e i vicini le raccolgono ballando."
    ],
    "perde": [
     "{A} usa la chitarra come leva sul portellone: la porta si apre, la chitarra fa crac."
    ],
    "ferito": [
     "Una corda salta mentre {A} suona nel razzo stretto: segno rosso sul naso."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è fermo: {A} strimpella sul tetto e un marziano col carro viene a dare uno strappo.",
     "La cinghia del motore è rotta: {A} la sostituisce con una corda grossa e il rover canta."
    ],
    "perde": [
     "{A} mette la cassa della chitarra sotto la ruota: il rover esce, la musica resta sepolta."
    ],
    "ferito": [
     "{A} suona al sole mentre aspetta il motore: ha le dita a polpetta."
    ],
    "male": [
     "I marziani adorano la canzone di {A} e chiedono il bis: al decimo bis il razzo è partito."
    ]
   }
  },
  "Slitta": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo è storto: {A} carica le valigie sulla slitta e scende il pendio di sabbia in un colpo.",
     "Il portellone è alto: {A} mette la slitta sotto e scende come in settimana bianca."
    ],
    "perde": [
     "{A} usa la slitta per puntellare il razzo: il razzo è contento, la slitta è una sogliola."
    ],
    "ferito": [
     "{A} scende dal razzo sulla slitta troppo forte: atterra di schiena e ora cammina da stoccafisso."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è muto: {A} si mette sulla slitta, spinge forte e scivola fino alla base.",
     "La ruota è andata: {A} mette la slitta al suo posto e il rover pattina fino a casa."
    ],
    "perde": [
     "La slitta scappa giù per la duna da sola: {A} la saluta con il braccio."
    ],
    "ferito": [
     "La slitta scende troppo veloce e frena contro un sasso: {A} ha il singhiozzo."
    ],
    "male": [
     "In slitta {A} scende una duna che non finisce mai: dalla base si sente ancora un «uiii» lontano."
    ]
   }
  },
  "Sturalavandini": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La maniglia del portellone è saltata: {A} ci appiccica lo sturalavandini, tira e apre.",
     "Il buco nello scafo è tondo: {A} ci piazza lo sturalavandini, che aderisce benissimo."
    ],
    "perde": [
     "{A} usa lo sturalavandini sul buco dello scafo: ora il razzo ha un manico che sporge."
    ],
    "ferito": [
     "Lo sturalavandini si attacca alla fronte di {A} e fa plop: un cerchio tondo per tutto il giorno."
    ]
   },
   "rover": {
    "ok": [
     "Il tubo del motore è intasato: {A} ci dà tre colpi di sturalavandini e il rover rutta.",
     "La ruota è incastrata: {A} la libera con un colpo di sturalavandini, pluf, e si riparte."
    ],
    "perde": [
     "{A} usa lo sturalavandini nel tubo del rover: si incastra, e torna a casa solo il manico."
    ],
    "ferito": [
     "{A} tira lo sturalavandini troppo forte e finisce a sedere nella sabbia: ora zoppica."
    ],
    "male": [
     "{A} libera la ruota con lo sturalavandini, ma era il tappo di casa di un marziano: e ci resta a cena."
    ]
   }
  },
  "Racchetta da Tennis": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La sabbia entra dal buco: {A} la setaccia con la racchetta e raccoglie le viti.",
     "Il portellone è incastrato: {A} infila il manico nella fessura e fa leva, gioco, partita."
    ],
    "perde": [
     "Il portellone resiste, {A} lo colpisce con un dritto e la racchetta diventa un ovale spezzato."
    ],
    "ferito": [
     "{A} fa un rovescio nel razzo stretto e si colpisce il naso con le corde: ora è a quadretti."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è nella sabbia: {A} mette sotto la racchetta come un tappetino e il rover esce.",
     "Un sasso gira nel motore: {A} lo toglie con un colpo preciso di racchetta. Punto."
    ],
    "perde": [
     "{A} colpisce con la racchetta la ruota dura: la ruota vince e la racchetta si sfonda."
    ],
    "ferito": [
     "{A} gioca a muro col rover in attesa dell'aiuto: ha il braccio a gelatina."
    ],
    "male": [
     "Un marziano sfida {A} a tennis e il torneo dura un mese: il razzo parte al primo set."
    ]
   }
  },
  "Cacciavite": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone ha una vite storta: {A} la gira col cacciavite e la porta si apre.",
     "Il portellone del bagagliaio è chiuso a vite: col cacciavite {A} lo apre e le valigie escono."
    ],
    "perde": [
     "{A} fa leva sul portellone col cacciavite: la punta vola nella sabbia e non si trova."
    ],
    "ferito": [
     "Il cacciavite scivola e colpisce il pollice di {A}: gonfio come un fungo."
    ]
   },
   "rover": {
    "ok": [
     "Il cofano del rover è chiuso a vite: {A} lo svita, rimette il filo e parte.",
     "La batteria del rover si è allentata: {A} la stringe col cacciavite e si riparte."
    ],
    "perde": [
     "Il cacciavite cade nel motore acceso e diventa una girandola: {A} non lo recupera più."
    ],
    "ferito": [
     "{A} avvita il cofano per un'ora: ora ha il polso che gira da solo."
    ],
    "male": [
     "{A} smonta il cruscotto vite per vite e, quando lo rimonta, il razzo è partito."
    ]
   }
  },
  "Spugna": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il serbatoio perde nel razzo storto: {A} assorbe l'acqua con la spugna e salva i calzini.",
     "La sabbia blocca il portellone: {A} la lava via con la spugna e la porta torna a scorrere."
    ],
    "perde": [
     "{A} usa la spugna come tappo nello scafo: ci si gonfia dentro e non esce più."
    ],
    "ferito": [
     "{A} strizza la spugna in faccia per sbaglio: occhi rossi come due pomodorini."
    ]
   },
   "rover": {
    "ok": [
     "Il radiatore del rover bolle: {A} ci posa sopra la spugna fresca, aspetta un po' e riparte.",
     "I vetri sono coperti di sabbia: {A} li pulisce con la spugna e torna vedendo la strada."
    ],
    "perde": [
     "La spugna si secca al sole del motore e diventa una mattonella: {A} la butta."
    ],
    "ferito": [
     "{A} si passa sulla fronte la spugna piena d'olio del motore: ora ha due baffi neri."
    ],
    "male": [
     "{A} lava il rover fermo con la spugna fino a specchiarcisi dentro: intanto il razzo è partito."
    ]
   }
  },
  "Sci": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo è piantato di sbieco: {A} mette gli sci e scende il pendio di sabbia fino alle valigie.",
     "Il portellone è bloccato: {A} infila uno sci nella fessura, fa leva e si apre."
    ],
    "perde": [
     "{A} usa gli sci per puntellare il razzo storto: tengono, ma sono diventati due stuzzicadenti."
    ],
    "ferito": [
     "{A} prova gli sci nel razzo storto e finisce a zampe all'aria: ora zoppica un po'."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è andata: {A} attacca uno sci e il rover torna scivolando sulla sabbia.",
     "Il motore è muto: {A} si infila gli sci e torna a casa con lo slalom tra i sassi."
    ],
    "perde": [
     "{A} mette gli sci sotto la ruota per farla uscire: il rover parte, gli sci restano là."
    ],
    "ferito": [
     "{A} scende con gli sci e si attorciglia: ha le gambe a nodo, ma si cammina."
    ],
    "male": [
     "{A} trova una duna perfetta e apre una scuola di sci marziana: tutto prenotato per dieci stagioni."
    ]
   }
  },
  "Orologio a Cucù": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La leva del portellone è dura: {A} ci appende il peso dell'orologio a cucù e la leva scende cantando.",
     "Le valigie sono sparse: {A} fa suonare il cucù e i vicini vengono ad aiutare incuriositi."
    ],
    "perde": [
     "{A} usa il cucù come puntello del portellone: la porta lo schiaccia e l'uccellino va in pensione."
    ],
    "ferito": [
     "Il cucù scatta in faccia a {A} mentre lo si usa da zeppa: un becco sul naso."
    ]
   },
   "rover": {
    "ok": [
     "Il rover si è fermato: {A} usa la molla del cucù per il pedale e si torna puntuali.",
     "Persi nel deserto: il cucù suona le ore, la base risponde col gong e {A} segue il suono."
    ],
    "perde": [
     "L'uccellino del cucù salta fuori per una buca del rover e rotola via: a {A} resta la scatola muta."
    ],
    "ferito": [
     "{A} mette l'orecchio sul cucù per sentirlo: DONG, orecchio rosso per un'ora."
    ],
    "male": [
     "Il cucù di {A} è indietro di un giorno intero: quando suona l'ora, il razzo è già partito."
    ]
   }
  },
  "Spazzolino": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La sabbia blocca la serratura del portellone: {A} la spazzola con lo spazzolino e apre.",
     "Le viti del portellone sono piene di polvere: {A} le pulisce una a una e tornano a girare."
    ],
    "perde": [
     "{A} usa lo spazzolino come leva sul portellone: si spezza e restano solo le setole."
    ],
    "ferito": [
     "{A} si lava i denti nel razzo storto, scivola sul pavimento e ci rimedia un bernoccolo sul naso."
    ]
   },
   "rover": {
    "ok": [
     "I contatti del rover sono incrostati: {A} li strofina con lo spazzolino e il motore parte.",
     "La sabbia è entrata nel carburatore: {A} lo pulisce con lo spazzolino, pazienza, e via."
    ],
    "perde": [
     "Lo spazzolino cade nel serbatoio e galleggia lì: {A} si laverà i denti col dito."
    ],
    "ferito": [
     "{A} si strofina il dito invece del contatto: il dito diventa lucido e rosso."
    ],
    "male": [
     "{A} spazzola il rover intero con lo spazzolino, ruota per ruota: finisce quando il razzo è già partito."
    ]
   }
  },
  "Cavatappi": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La maniglia del portellone è saltata: {A} avvita il cavatappi nel perno e tira. Pop!",
     "Un tappo di sabbia blocca l'uscita: {A} lo estrae col cavatappi come un sughero."
    ],
    "perde": [
     "{A} avvita il cavatappi nel buco dello scafo per chiuderlo: non si toglie più."
    ],
    "ferito": [
     "Il cavatappi scappa e disegna una spirale sul guanto di {A}: dito indolenzito."
    ]
   },
   "rover": {
    "ok": [
     "Un chiodo è piantato nella ruota: {A} lo tira fuori col cavatappi e mette un tappo di gomma.",
     "Il tubo dell'acqua è tappato di sabbia: {A} gira il cavatappi e l'acqua torna a scorrere."
    ],
    "perde": [
     "Il cavatappi resta nella gomma, fermo come una bandierina: {A} rientra senza."
    ],
    "ferito": [
     "{A} si gira il cavatappi nel dito del guanto e per un'ora fa il gesto della vite."
    ],
    "male": [
     "Col cavatappi {A} stappa una sorgente di limonata marziana: apre un chiosco e del ritorno non parla più."
    ]
   }
  },
  "Cucchiaino": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La sabbia copre il portellone: {A} la toglie col cucchiaino, un granello alla volta, e finalmente esce.",
     "La vite del portellone è piatta: il cucchiaino fa da cacciavite e {A} la svita."
    ],
    "perde": [
     "{A} usa il cucchiaino come chiave sul portellone: si piega in due, non si mangia più la crema."
    ],
    "ferito": [
     "Il cucchiaino rimbalza contro il portellone e finisce sul naso di {A}: un tondo rosso."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è affondata: {A} scava col cucchiaino, ci vuole una sera, ma il rover esce.",
     "Il tappo dell'olio è duro: {A} fa leva col manico del cucchiaino e il tappo salta."
    ],
    "perde": [
     "Il cucchiaino cade nel motore: tintinna per tutto il viaggio e poi {A} non lo sente più."
    ],
    "ferito": [
     "{A} scava tanto col cucchiaino che ora ha il braccio a molla e non lo ferma."
    ],
    "male": [
     "{A} scava col cucchiaino sotto il rover e ci prende gusto: adesso è a metà strada dal centro di Marte."
    ]
   }
  },
  "Penna Scarica": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La molla del portellone è scattata: {A} ci infila la penna scarica, fa leva e si apre.",
     "Le viti del razzo sono finite in una fessura: con la penna {A} le spinge fuori una a una."
    ],
    "perde": [
     "{A} usa la penna come perno del portellone: la porta gira, la penna resta dentro."
    ],
    "ferito": [
     "{A} soffia nella penna scarica per farla scrivere: esce inchiostro secco sul naso."
    ]
   },
   "rover": {
    "ok": [
     "Il tasto di avvio è incastrato: {A} lo sblocca con la punta della penna e il rover parte.",
     "La penna non scrive, ma punge: {A} stacca il sasso dal cingolo e il rover va."
    ],
    "perde": [
     "La penna scarica vola via dal rover in corsa: {A} non la vede più e la piange il minimo."
    ],
    "ferito": [
     "{A} si mette la penna dietro l'orecchio sotto il casco: resta un solco rosso."
    ],
    "male": [
     "{A} disegna la strada per il rover con la penna scarica: il foglio resta bianco e il razzo non aspetta."
    ]
   }
  },
  "Nano da Giardino": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone continua a chiudersi: {A} ci piazza il nano da giardino e resta aperto.",
     "La sabbia entra dal buco dello scafo: il nano ci sta dentro a misura e {A} saluta la sua barbetta."
    ],
    "perde": [
     "{A} mette il nano sotto il razzo per raddrizzarlo: il razzo è dritto, il nano è tutto piatto."
    ],
    "ferito": [
     "Il nano cade dallo scaffale storto e il suo cappello a punta atterra sul piede di {A}."
    ]
   },
   "rover": {
    "ok": [
     "{A} piazza il nano sul tetto del rover, il rosso si vede da lontano: la base manda un passaggio.",
     "La ruota slitta: {A} mette il nano dietro la gomma, che fa da zeppa, e il rover riparte."
    ],
    "perde": [
     "Un marziano vede il nano, lo scambia per un cugino e se lo porta via: {A} rientra senza."
    ],
    "ferito": [
     "Col rover rotto {A} porta il nano in braccio fino alla base: ora ha le braccia che non si piegano."
    ],
    "male": [
     "Il rover è fermo, {A} e il nano guardano il tramonto. Su Marte ce n'è uno ogni sera: non se ne perdono uno."
    ]
   }
  },
  "Scopino del Bagno": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La serratura è piena di sabbia: {A} la pulisce con lo scopino, con cautela, e gira.",
     "Il portellone è in alto: {A} allunga lo scopino, aggancia la maniglia e tira."
    ],
    "perde": [
     "{A} infila lo scopino nel buco dello scafo e sospira: ormai è il tappo ufficiale del razzo."
    ],
    "ferito": [
     "Lo scopino rimbalza sul viso di {A} mentre si apre il portellone: ora si lava tre volte."
    ]
   },
   "rover": {
    "ok": [
     "Il filtro del rover è tappato: {A} lo pulisce con lo scopino e il motore respira.",
     "La sabbia copre il parabrezza: {A} lo spazza con lo scopino e si torna a vista."
    ],
    "perde": [
     "Lo scopino si incastra nel cingolo e resta lì: {A} non ha il coraggio di recuperarlo."
    ],
    "ferito": [
     "{A} usa lo scopino per grattarsi la schiena sotto la tuta: per un'ora ha il prurito."
    ],
    "male": [
     "{A} lucida il rover con lo scopino e i marziani restano a bocca aperta: imprese di pulizie, contratto a vita."
    ]
   }
  },
  "Paletta da Spiaggia": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è sepolto: {A} scava con la paletta da spiaggia e fa pure un castello di lato.",
     "Le valigie sono sotto la sabbia: {A} le trova a colpi di paletta, una per volta."
    ],
    "perde": [
     "{A} fa leva sul portellone con la paletta: il manico va, la pala resta incastrata nella porta."
    ],
    "ferito": [
     "{A} scava al sole per ore con la paletta: ha il naso arrostito."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è affondata: {A} la libera scavando con la paletta e il rover salta fuori.",
     "Una duna blocca la strada: con la paletta {A} apre un passaggio e passa per un soffio."
    ],
    "perde": [
     "Scavando attorno al rover {A} posa la paletta un attimo: il vento la porta via rotolando."
    ],
    "ferito": [
     "{A} scava troppo e si prende la sabbia in faccia: strizza gli occhi per tutta la sera."
    ],
    "male": [
     "{A} fa castelli di sabbia con la paletta: i marziani li comprano tutti e ne ordinano altri cento."
    ]
   }
  },
  "Yo-Yo": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La leva del portellone è lontana: {A} lancia lo yo-yo, aggancia la leva e la tira.",
     "Le chiavi sono cadute in una fessura: {A} le aggancia al filo dello yo-yo e le tira su."
    ],
    "perde": [
     "Lo yo-yo si incastra nel buco dello scafo: {A} tira, il filo si rompe e resta un anellino."
    ],
    "ferito": [
     "{A} fa il giro del mondo nel razzo stretto: lo yo-yo torna sul naso."
    ]
   },
   "rover": {
    "ok": [
     "La cinghia è rotta: il filo dello yo-yo la sostituisce e {A} riparte a giri.",
     "Il filo del motore è staccato: con il filo dello yo-yo {A} lo lega al suo posto e va."
    ],
    "perde": [
     "Il filo dello yo-yo si avvolge nel cingolo: il rover se lo mangia e {A} ha solo il disco."
    ],
    "ferito": [
     "{A} gioca con lo yo-yo mentre il motore si raffredda e si aggroviglia un dito: ora è tutto blu."
    ],
    "male": [
     "{A} finalmente riesce a fare il passo del cane con lo yo-yo e, felice, non sente il razzo."
    ]
   }
  },
  "Calzino Bucato": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La maniglia del portellone è gelata: {A} infila il calzino bucato come guanto e tira.",
     "Il buco dello scafo è piccolino: {A} ci stipa il calzino, buco contro buco, e tiene."
    ],
    "perde": [
     "{A} usa il calzino bucato per asciugare il serbatoio che perde: si sfilaccia tutto e non ne resta niente."
    ],
    "ferito": [
     "{A} cammina col calzino bucato sul portellone gelato: l'alluce è rimasto di ghiaccio."
    ]
   },
   "rover": {
    "ok": [
     "Il tubo del rover perde: {A} lo fascia col calzino, stretto, e si torna a casa.",
     "Il rover si è perso: {A} appende il calzino all'antenna e la base lo riconosce subito."
    ],
    "perde": [
     "Il calzino entra nel motore acceso e il rover se lo tiene: {A} gli augura buon viaggio."
    ],
    "ferito": [
     "{A} spinge il rover col piede col calzino bucato: ha un alluce a lampadina."
    ],
    "male": [
     "{A} cerca il calzino gemello per mezzo deserto e torna a razzo partito."
    ]
   }
  },
  "Istruzioni Senza Figure": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone non si apre: {A} legge a pagina 40 «spingere, poi tirare» e funziona.",
     "Il razzo storto è un mistero: {A} segue le istruzioni e scopre che basta spostare la valigia rossa."
    ],
    "perde": [
     "{A} infila il libretto nel buco dello scafo: il vento sfoglia tutte le pagine e le porta via."
    ],
    "ferito": [
     "{A} legge le istruzioni senza figure per tre ore nel razzo storto: mal di testa da manuale."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è muto: a pagina 12 c'è scritto «girare la chiave». {A} la gira: parte.",
     "Pagina 77: «se il rover si ferma, controllare il cavo». {A} controlla, riattacca e riparte."
    ],
    "perde": [
     "Il vento marziano porta via le istruzioni una pagina alla volta: {A} resta con la copertina."
    ],
    "ferito": [
     "{A} legge al sole le istruzioni per riparare il rover: naso paonazzo e occhi stanchi."
    ],
    "male": [
     "{A} legge il capitolo sul rover fino all'indice e, alla fine, il razzo è partito."
    ]
   }
  },
  "Maracas": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "La serratura è bloccata dalla sabbia: {A} scuote le maracas lì accanto e il granello si stacca.",
     "Le valigie sono in giro: {A} fa una serenata con le maracas e i vicini vengono ad aiutare."
    ],
    "perde": [
     "{A} batte una maraca sul portellone: si apre, ma i semini volano dappertutto."
    ],
    "ferito": [
     "{A} agita le maracas nel razzo stretto e si colpisce la fronte: bernoccolo a tempo."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è muto: {A} agita le maracas sul tetto e un marziano col carro arriva curioso.",
     "Il rover non parte e {A} usa il manico di una maraca per spingere il contatto: clic, si va."
    ],
    "perde": [
     "Una maraca cade dal tetto del rover e si apre: {A} raccoglie semini fino a notte."
    ],
    "ferito": [
     "{A} agita le maracas per un'ora aspettando aiuto: ha le braccia che ballano da sole."
    ],
    "male": [
     "I marziani scoprono le maracas, fanno il carnevale e {A} suona fino a razzo partito."
    ]
   }
  },
  "Ventaglio": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è bloccato dalla sabbia fine: {A} la sventola via dalla fessura col ventaglio e apre.",
     "La sabbia copre il tasto del portellone: {A} la soffia via col ventaglio, preme e apre."
    ],
    "perde": [
     "{A} infila il ventaglio nel buco dello scafo come toppa: tiene il vento, ma è fisso lì."
    ],
    "ferito": [
     "{A} si fa aria così forte nel razzo storto che il ventaglio colpisce il naso: rosso."
    ]
   },
   "rover": {
    "ok": [
     "Il motore si surriscalda: {A} lo sventola con il ventaglio e il rover riparte fresco.",
     "La sabbia copre il pannello del rover: {A} la spazza via a colpi di ventaglio e la batteria si riprende."
    ],
    "perde": [
     "Il ventaglio di {A} finisce nella ventola del rover e ne esce in coriandoli: festa breve, addio ventaglio."
    ],
    "ferito": [
     "{A} sventola il motore bollente per un'ora: ora il polso si muove da solo anche a tavola."
    ],
    "male": [
     "{A} sventola il ventaglio sul motore fumante e i marziani lo vogliono uguale: ora ne produce mille al mese."
    ]
   }
  },
  "Cannuccia": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La serratura è piena di sabbia: {A} ci soffia con la cannuccia, nella cabina, e scatta.",
     "La vite del portellone è finita in una fessura piena di sabbia: {A} soffia nella cannuccia e la scopre."
    ],
    "perde": [
     "Il tubo dello scafo perde: {A} ci infila la cannuccia per rattopparlo e la cannuccia resta là dentro."
    ],
    "ferito": [
     "{A} soffia nella cannuccia per liberare la serratura, per ore: ora ha le guance a palla."
    ]
   },
   "rover": {
    "ok": [
     "Il tubicino della benzina è tappato: {A} ci infila la cannuccia e lo libera. Si va.",
     "La valvola della gomma è intasata: {A} la libera grattando con la cannuccia e il rover riparte."
    ],
    "perde": [
     "La cannuccia si scioglie appoggiata al motore: {A} ha in mano un filo di plastica."
    ],
    "ferito": [
     "{A} aspira la benzina per errore con la cannuccia: per un'ora ha il sapore di meccanico."
    ],
    "male": [
     "{A} trova una sorgente di aranciata marziana, ci mette la cannuccia e decide che si sta bene qui."
    ]
   }
  },
  "Calamita del Frigo": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La vite del portellone è caduta nel buco: {A} la ripesca con la calamita e la rimonta.",
     "La chiusura del portellone è di metallo: {A} la sposta da fuori con la calamita e si apre."
    ],
    "perde": [
     "La calamita si attacca allo scafo di metallo e non si stacca: {A} le lascia il posto d'onore."
    ],
    "ferito": [
     "La calamita scatta verso la fibbia di {A} e le dita restano in mezzo: un pizzicotto rosso."
    ]
   },
   "rover": {
    "ok": [
     "Il bullone della ruota si è perso nella sabbia: {A} lo trova con la calamita e riparte.",
     "La strada è persa: la calamita fa da bussola e {A} segue la punta fino a casa."
    ],
    "perde": [
     "La calamita si attacca sotto il rover e resta lì, souvenir di viaggio: {A} la saluta."
    ],
    "ferito": [
     "{A} porta la calamita in tasca e si appiccica al razzo per la fibbia: per staccarsi si strappa un guanto."
    ],
    "male": [
     "La calamita segue una roccia di ferro invece della base: {A} la segue finché il razzo parte."
    ]
   }
  },
  "Cuffie Senza Cavo": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è bloccato e il rumore confonde: con le cuffie {A} si concentra e trova la leva.",
     "La leva del portellone è lontana: {A} la aggancia con l'archetto delle cuffie e la tira."
    ],
    "perde": [
     "{A} usa le cuffie per fare presa sul portellone: l'archetto si spezza in due."
    ],
    "ferito": [
     "{A} apre il portellone con l'archetto delle cuffie, che scatta e finisce sul suo naso: rosso."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è fermo al buio: {A} sventola le cuffie dal tetto e il riflesso richiama i vicini.",
     "Il motore fa un rumore strano: {A} poggia un padiglione delle cuffie sul cofano, trova il guasto e riparte."
    ],
    "perde": [
     "Le cuffie volano dal rover in corsa: {A} le vede rimbalzare verso il cratere."
    ],
    "ferito": [
     "{A} mette le cuffie sotto il casco per non sentire il rover che stride: orecchie a sandwich."
    ],
    "male": [
     "{A} infila le cuffie in ascolto del nulla, con gli occhi chiusi, e non sente il razzo che parte."
    ]
   }
  },
  "Cubo Rompicapo": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone ha la maniglia saltata: {A} incastra il cubo sul perno, lo gira come un pomello e apre.",
     "Il portellone sbatte al vento: {A} lo ferma incastrando il cubo rompicapo sotto, e finalmente sta aperto."
    ],
    "perde": [
     "{A} usa il cubo come zeppa del portellone: si smonta in ventisette pezzi colorati."
    ],
    "ferito": [
     "{A} gira il cubo con foga nel razzo storto: il pollice si gonfia a ciliegia."
    ]
   },
   "rover": {
    "ok": [
     "Il rover ha un bullone perso: {A} lo sostituisce con un pezzo del cubo e riparte.",
     "Il pedale del rover si è rotto: {A} ci incastra il cubo, che fa da rialzo perfetto, e riparte."
    ],
    "perde": [
     "Il cubo cade sotto il rover in corsa: resta un mucchio di quadratini e {A} non li rimette."
    ],
    "ferito": [
     "{A} si concentra sul cubo col motore acceso e il sole in testa: vede tutto a quadretti."
    ],
    "male": [
     "{A} è a un quadratino dalla soluzione del cubo e non si muove: il razzo, invece, sì."
    ]
   }
  },
  "Comandante di Dieci Missioni": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si ferma: la comandante dice quale valvola girare, {A} la gira e il fischio torna.",
     "La macchina dell'aria si spegne: la comandante la sgrida come un cadetto, le dà una botta e {A} si riprende."
    ],
    "scappa": [
     "La comandante aggiusta l'aria, poi riceve l'ordine per un'altra missione: saluta {A} sull'attenti e va."
    ],
    "ferito": [
     "La comandante ordina di risparmiare aria: {A} trattiene il fiato tanto da restare col singhiozzo."
    ],
    "male": [
     "Per il guasto all'aria la comandante rimanda il rientro alla prossima missione: {A} disfa la valigia."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano i marziani e la comandante li accoglie sull'attenti: restano così colpiti che portano a {A} una torta.",
     "I marziani vengono a protestare per il rumore. La comandante mostra il regolamento e {A} fa la pace con tutti."
    ],
    "scappa": [
     "I marziani in visita non hanno chi comandi il loro condominio. La comandante accetta e saluta {A}."
    ],
    "ferito": [
     "I marziani suonano, la comandante urla «Sull'attenti!» e {A} scatta così in fretta da sbattere la testa."
    ],
    "male": [
     "La comandante, per ospitalità, regala ai marziani il posto sul razzo di {A}, che così resta su Marte."
    ]
   }
  },
  "Medico di Bordo": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Manca l'aria: il medico attacca la bombola da visita e {A} respira così bene che passa pure il mal di testa.",
     "{A} ha la testa che gira per l'aria cattiva. Il medico fa soffiare dentro il filtro e la macchina riparte."
    ],
    "scappa": [
     "Il medico ridà aria e corre a curare un marziano raffreddato. Non torna: {A} gli spedisce le ciabatte."
    ],
    "ferito": [
     "Il medico cura il fiato corto di {A} con uno sciroppo balsamico: ora ha il singhiozzo al mentolo."
    ],
    "male": [
     "L'aria va e viene. Il medico prescrive a {A} riposo assoluto su Marte fino alla prossima missione."
    ]
   },
   "marziani": {
    "ok": [
     "Alla porta un marziano col naso tappato: il medico lo cura e {A} riceve marmellata verde.",
     "I marziani vengono a chiedere se qui c'è un dottore. Il medico visita tutti e {A} finisce ospite d'onore."
    ],
    "scappa": [
     "I marziani alla porta non hanno un dottore: il medico fa le valigie, e {A} fa ciao dalla finestra."
    ],
    "ferito": [
     "Bussano i marziani e il medico mostra come si mettono i cerotti usando {A}: sembra una mummia."
    ],
    "male": [
     "Il medico spiega ai marziani che {A} ha il raffreddore e non può volare: il razzo va via senza."
    ]
   }
  },
  "Robot Tuttofare": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si blocca: il robot la smonta, la spolvera, la rimonta. {A} respira a pieni polmoni.",
     "La macchina dell'aria si spegne: il robot ci attacca la sua ventola e {A} si gode il vento in faccia."
    ],
    "scappa": [
     "Il robot ripara l'aria e scopre che qui nessuno gli dice grazie. Parte per la base vicina, addio a {A}."
    ],
    "ferito": [
     "Il robot gonfia troppo la tuta di {A} per dare aria: rimbalzo sul soffitto e gran bernoccolo."
    ],
    "male": [
     "Il robot attacca la batteria del razzo alla macchina dell'aria: va che è una meraviglia, ma {A} non parte."
    ]
   },
   "marziani": {
    "ok": [
     "Suonano i marziani e il robot serve il tè su un vassoio. I vicini tornano a casa entusiasti di {A}.",
     "I marziani vengono a lamentarsi per le valigie in corridoio: il robot le riordina e {A} fa un figurone."
    ],
    "scappa": [
     "I marziani chiedono un maggiordomo. Il robot prende il grembiule, saluta {A} con un bip e se ne va."
    ],
    "ferito": [
     "I marziani bussano e il robot scambia {A} per un appendiabiti: finisce appeso per la tuta. ¦ Due ore."
    ],
    "male": [
     "Il robot si fa assumere dai marziani e porta il razzo in regalo: a {A} restano la base e un bip."
    ]
   }
  },
  "Esperto di Motori a Razzo": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si ferma: l'esperto la riavvia a strappo come un tosaerba e {A} si riprende.",
     "La macchina dell'aria tossisce: l'esperto di motori le pulisce le candele e {A} applaude."
    ],
    "scappa": [
     "L'esperto sistema l'aria, sente il rombo di un motore marziano e gli corre dietro: {A} non lo rivede."
    ],
    "ferito": [
     "L'esperto spinge l'aria con un motorino a tutto gas: {A} respira, ma con le sopracciglia bruciacchiate."
    ],
    "male": [
     "Per riparare l'aria l'esperto smonta il motore del razzo e gli avanzano venti pezzi: {A} resta lì."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano: il loro razzo fa rumori strani. L'esperto lo aggiusta e {A} riceve biscotti verdi.",
     "Bussano i marziani per il baccano: l'esperto spegne il motore di prova e {A} fa un inchino educatissimo."
    ],
    "scappa": [
     "I marziani hanno un garage pieno di motori vecchi: l'esperto ci si trasferisce e lascia {A}."
    ],
    "ferito": [
     "L'esperto accende un razzetto per salutare i marziani: {A} ha il ciuffo arrostito a punta."
    ],
    "male": [
     "L'esperto regala ai marziani il motore del razzo per buona educazione: {A} si mette le pantofole."
    ]
   }
  },
  "Geologa di Pianeti": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si ferma: la geologa trova una sacca d'aria sotto la roccia e {A} ringrazia.",
     "La geologa riconosce il sassolino che ha intasato la macchina dell'aria, lo toglie e {A} si riprende il fiato."
    ],
    "scappa": [
     "Sistemata l'aria, la geologa sente borbottare un vulcano lì vicino: corre a vederlo e dice addio a {A}."
    ],
    "ferito": [
     "La geologa sfiata un sasso gassoso per fare aria: {A} respira elio e per ore parla da paperella."
    ],
    "male": [
     "La geologa ripara l'aria e riempie il razzo di sassi da studiare: troppo peso, {A} non decolla."
    ]
   },
   "marziani": {
    "ok": [
     "Alla porta i marziani con un sasso da mostrare. La geologa li incanta per ore e {A} si gode il tè.",
     "I marziani protestano per un sasso sparito dal loro cratere: la geologa lo restituisce e {A} fa pace."
    ],
    "scappa": [
     "I marziani mostrano la loro grotta di cristalli. La geologa ci entra e {A} sente solo un «Ciao!»."
    ],
    "ferito": [
     "La geologa mostra ai marziani un sasso raro e lo fa cadere sul piede di {A}: ora zoppica con stile."
    ],
    "male": [
     "La geologa promette ai marziani di studiare ogni loro sasso: sono milioni, e {A} salta il rientro."
    ]
   }
  },
  "Elettricista della Stazione Orbitante": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria si spegne: l'elettricista cambia un fusibile al buio e la ventola riparte. {A} respira di gusto.",
     "La macchina dell'aria è in blackout. L'elettricista pedala su una dinamo e {A} respira, con musichetta."
    ],
    "scappa": [
     "Ridata la corrente all'aria, l'elettricista vede una presa marziana da aggiustare e non torna da {A}."
    ],
    "ferito": [
     "L'elettricista attacca la corrente per far ripartire l'aria: {A} si ritrova coi capelli a istrice."
    ],
    "male": [
     "L'elettricista ripara l'aria coi fili del razzo e non ricorda più dove andavano: {A} resta su Marte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano: da loro è saltata la luce. L'elettricista la riaccende, {A} si prende i grazie.",
     "Vengono i marziani e l'elettricista mette lucine colorate alla porta: {A} li accoglie come a Natale."
    ],
    "scappa": [
     "I marziani hanno una centrale senza nessuno che ci capisca. L'elettricista ci trasloca e saluta {A}."
    ],
    "ferito": [
     "L'elettricista stringe la mano al marziano e prende la scossa: {A}, che era in mezzo, ha il ciuffo dritto."
    ],
    "male": [
     "L'elettricista attacca le luci dei marziani alla batteria del razzo: loro brillano, {A} non parte più."
    ]
   }
  },
  "Meccanico di Rover": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria fa i capricci: il meccanico usa il compressore delle gomme e {A} si rimette in forma in un attimo.",
     "Il meccanico si sdraia sotto la macchina dell'aria, stringe un bullone e {A} torna di un bel colorito."
    ],
    "scappa": [
     "Il meccanico ridà l'aria, prende il rover e va a cercare un'officina marziana. {A} saluta la polvere."
    ],
    "ferito": [
     "Il meccanico aggiusta l'aria con la mano piena di grasso e dà una pacca a {A}: ha l'impronta in faccia."
    ],
    "male": [
     "Per riparare l'aria il meccanico usa i pezzi del motore di decollo: {A} ora ha aria, ma niente razzo."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani vengono con la macchina guasta. Il meccanico la fa ripartire e {A} ottiene un giro gratis.",
     "Toc toc, i marziani: il rover ha parcheggiato storto. Il meccanico lo sposta e {A} fa un figurone."
    ],
    "scappa": [
     "I marziani hanno un garage enorme e nessun meccanico: il nostro ci si sistema e lascia {A}."
    ],
    "ferito": [
     "Il meccanico accoglie i marziani con la marmitta accesa: {A} respira lo scarico e tossisce a trombetta."
    ],
    "male": [
     "Il meccanico vende ai marziani il motore di decollo per un autoradio nuovo. {A} resta sul pianeta."
    ]
   }
  },
  "Esperta di Comunicazioni": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria cala: l'esperta chiama l'assistenza, scopre che era la spina, la infila e {A} ringrazia.",
     "Senza aria, l'esperta chiama il vicino via interfono: arriva una bombola e {A} si riprende. ¦ Grazie."
    ],
    "scappa": [
     "L'esperta riporta l'aria e subito dopo prende la linea con un marziano carino. Ciao ciao, {A}."
    ],
    "ferito": [
     "L'esperta urla nel microfono «Aria!» vicino all'orecchio di {A}: ora sente un fischio tutto il giorno."
    ],
    "male": [
     "Per il guasto l'esperta apre una pratica: finché non la chiudono nessuno parte. {A} mette le pantofole."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta parlano solo marziano: l'esperta risponde a tono e rimedia una cena per {A}.",
     "Bussano i marziani: l'esperta traduce le lamentele in complimenti e {A} sorride senza capire niente."
    ],
    "scappa": [
     "I marziani chiedono un'addetta stampa. L'esperta accetta lo stipendio in biscotti e lascia {A}."
    ],
    "ferito": [
     "L'esperta dice ai marziani che {A} adora i baci: si ritrova la faccia coperta di ventose verdi."
    ],
    "male": [
     "L'esperta capisce male: i marziani pensano che {A} voglia restare. Festa di benvenuto e addio razzo."
    ]
   }
  },
  "Architetta di Basi Spaziali": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si blocca: l'architetta apre il ripostiglio pieno d'aria buona e {A} si riprende.",
     "L'architetta raddrizza il tubo dell'aria pieno di curve e il fiato arriva dritto fino a {A}."
    ],
    "scappa": [
     "L'architetta ripara l'aria e va a progettare il centro commerciale dei marziani. Arrivederci {A}."
    ],
    "ferito": [
     "Per far girare l'aria l'architetta sposta un muro, e {A} ci sbatte contro il mignolo del piede."
    ],
    "male": [
     "L'architetta usa il razzo come tubo per l'aria nuova. Funziona benissimo, {A} però non parte più."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani suonano per il permesso di ampliamento: l'architetta lo ha in tasca e {A} fa un figurone.",
     "Vengono i marziani per un caffè e l'architetta fa visitare la base: applaudono il bagno e anche {A}."
    ],
    "scappa": [
     "Sul cratere dei marziani non c'è una casa: l'architetta ci vede un quartiere e lascia {A} per sempre."
    ],
    "ferito": [
     "L'architetta mostra ai marziani il progetto e lo srotola in faccia a {A}: naso rosso come un semaforo."
    ],
    "male": [
     "L'architetta promette ai marziani un condominio con {A} in portineria: contratto di vent'anni, niente razzo."
    ]
   }
  },
  "Infermiera di Pronto Soccorso": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Senza aria l'infermiera mette la mascherina a {A} e conta fino a dieci: passa tutto, anche la paura.",
     "Fiato corto? L'infermiera apre la bombola d'emergenza e dà un cioccolatino: {A} si riprende subito."
    ],
    "scappa": [
     "L'aria torna e il cratere accanto chiama l'infermiera: prende la borsa, ci si trasferisce e saluta {A}."
    ],
    "ferito": [
     "L'infermiera fa a {A} la puntura anti-capogiro: l'aria torna, ma per un po' cammina di lato."
    ],
    "male": [
     "L'infermiera dimette {A} solo dopo la visita di controllo sul fiato: è fissata tra due anni, su Marte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani portano il figlio col ginocchio sbucciato. L'infermiera ci mette un cerotto e {A} è di casa.",
     "Bussano i marziani e l'infermiera fa il giro visite a tutta la loro famiglia: {A} incassa dei dolcetti."
    ],
    "scappa": [
     "I marziani hanno mille bambini e nessuna infermiera. Lei prende la borsa e lascia un biglietto a {A}."
    ],
    "ferito": [
     "Prima di salutare i marziani l'infermiera disinfetta la mano di {A}: brucia tanto che balla in ciabatte."
    ],
    "male": [
     "L'infermiera scrive sul registro dei marziani che {A} è fragile: niente viaggi fino al prossimo decennio."
    ]
   }
  },
  "Guida Alpina": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria si fa rada e la guida insegna a {A} il respiro da alta quota: due soffi e torna il colorito.",
     "La guida alpina scala la macchina dell'aria, libera la presa in cima e {A} respira come in vetta."
    ],
    "scappa": [
     "La guida sistema l'aria, poi vede il monte più alto del sistema solare: prende la corda e saluta {A}."
    ],
    "ferito": [
     "La guida porta {A} in cordata a cercare aria, su e giù per la base: arriva un gran mal di gambe."
    ],
    "male": [
     "La guida porta {A} a prendere aria buona su un monte lontanissimo: al ritorno il razzo è già partito."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano per chiedere la strada per il monte. La guida li porta su e {A} incassa gli applausi.",
     "Alla porta i marziani con le scarpe infangate: la guida fa pulire e {A} offre un tè da rifugio."
    ],
    "scappa": [
     "I marziani cercano chi li porti a sciare. La guida dice subito di sì e di {A} non si ricorda più."
    ],
    "ferito": [
     "La guida fa il nodo di benvenuto ai marziani e ci infila dentro il piede di {A}: finisce a testa in giù."
    ],
    "male": [
     "La guida parte coi marziani per una scalata e si porta il carburante per il fornello: {A} resta su Marte."
    ]
   }
  },
  "Astronoma": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria cala: l'astronoma nota dal telescopio che il pannello è in ombra, lo gira e a {A} torna il buonumore.",
     "Senza aria l'astronoma racconta le stelle a bassa voce: {A} si calma, respira piano e sta benissimo."
    ],
    "scappa": [
     "L'astronoma riaccende l'aria, avvista una stella nuova e va a vederla da vicino. Saluti a {A}."
    ],
    "ferito": [
     "L'astronoma cerca il guasto dell'aria col telescopio, si gira di colpo e {A} rimedia un occhio viola."
    ],
    "male": [
     "L'astronoma vuole riempire le bombole con la coda di una cometa del 2090: {A} l'aspetta con lei."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani suonano: cercano la loro luna. L'astronoma la indica e {A} si gode gli applausi.",
     "Arrivano i marziani e l'astronoma organizza una serata sotto le stelle: {A} tiene la coperta."
    ],
    "scappa": [
     "I marziani hanno un telescopio grande come un campo da calcio. L'astronoma resta lì, e ciao {A}."
    ],
    "ferito": [
     "L'astronoma punta il telescopio sui marziani in visita e {A} fa da treppiede: schiena a S."
    ],
    "male": [
     "L'astronoma spiega ai marziani che il giorno buono per partire è tra sei anni: {A} disfa lo zaino."
    ]
   }
  },
  "Fisica Nucleare": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria manca e la fisica scinde due molecole nel pentolino: {A} respira un ossigeno di prima qualità.",
     "La macchina dell'aria sbaglia le dosi: la fisica corregge un segno e a {A} si schiariscono le idee."
    ],
    "scappa": [
     "La fisica rimette l'aria e scopre un atomo marziano mai visto: lo insegue e saluta {A} dal corridoio."
    ],
    "ferito": [
     "L'esperimento per fare aria fa puff: {A} respira benissimo, con la faccia nera da spazzacamino."
    ],
    "male": [
     "La fisica trasforma il reattore del razzo in una fabbrica d'aria: {A} ne avrà per anni, tutti su Marte."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano i marziani con un dubbio di scienza: la fisica lo risolve e {A} riceve un invito a cena.",
     "I marziani si lamentano perché la base brilla di notte: la fisica copre l'esperimento e {A} fa pace."
    ],
    "scappa": [
     "I marziani offrono alla fisica un laboratorio con la macchinetta del caffè: accetta e lascia {A}."
    ],
    "ferito": [
     "La fisica dimostra ai marziani l'elettricità statica su {A}: capelli ritti a porcospino."
    ],
    "male": [
     "La fisica mostra ai marziani un esperimento col carburante e lo finisce tutto: {A} non parte più."
    ]
   }
  },
  "Matematica Geniale": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria finisce e la matematica calcola quanti respiri restano: basta per aggiustare il tubo, {A} sta bene.",
     "La macchina dell'aria fa i capricci: la matematica conta i colpi di tosse, trova il guasto e {A} sospira."
    ],
    "scappa": [
     "La matematica risolve il guasto dell'aria e va a cercare l'ultima cifra del pi greco: {A} non la vede più."
    ],
    "ferito": [
     "La matematica fa contare a {A} i respiri fino a mille per risparmiare aria: e arriva il singhiozzo."
    ],
    "male": [
     "La matematica calcola che per rifare l'aria serve il carburante del ritorno: {A} annuisce e resta."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani portano la bolletta del condominio: la matematica trova un errore e {A} ottiene lo sconto.",
     "Bussano i marziani per una sfida a tabelline: la matematica vince e {A} porta a casa la coppa."
    ],
    "scappa": [
     "I marziani affidano alla matematica i loro conti, un disastro: lei si trasferisce lì e lascia {A}."
    ],
    "ferito": [
     "La matematica conta le antenne dei marziani con la mano di {A}: un dito resta incastrato nell'ultima."
    ],
    "male": [
     "La matematica rifà i conti coi marziani: {A} deve 3.000 giorni di affitto e resta su Marte a pagarli."
    ]
   }
  },
  "Capo Cantiere": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si ferma: il capo cantiere dà due martellate nel punto giusto e {A} si riprende.",
     "Il capo cantiere monta un tubo dell'aria nuovo in dieci minuti, panino compreso: {A} torna in forma."
    ],
    "scappa": [
     "Sistemata l'aria, il capo cantiere riceve un appalto su Venere e sparisce: {A} agita il casco."
    ],
    "ferito": [
     "Il capo cantiere urla «Aria!» con il megafono: {A} sente doppio e risponde sempre due volte."
    ],
    "male": [
     "Il capo cantiere mette «lavori in corso» su aria e razzo, fine prevista tra tre anni: {A} resta lì."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani protestano per i lavori: il capo cantiere cambia orario e {A} fa bella figura.",
     "Bussano i marziani: il capo cantiere dà loro i caschetti e li fa visitare. {A} riceve i complimenti."
    ],
    "scappa": [
     "I marziani hanno un ponte che crolla ogni venerdì. Il capo cantiere corre da loro e saluta {A}."
    ],
    "ferito": [
     "Il capo cantiere sposta una trave per far entrare i marziani: {A} ci sbatte la fronte."
    ],
    "male": [
     "Il capo cantiere concorda coi marziani di finire prima la base e poi partire: finirà tra anni, {A} attende."
    ]
   }
  },
  "Inventrice": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Guasto all'aria: l'inventrice collega un phon al tubo del bagno e {A} si riprende, tra un baccano tremendo.",
     "L'inventrice tira fuori un fabbricaossigeno a manovella: {A} gira e respira, gira e respira."
    ],
    "scappa": [
     "L'invenzione per l'aria funziona così bene che l'inventrice la brevetta su Giove. Parte senza {A}."
    ],
    "ferito": [
     "Il prototipo per fare aria risucchia il naso di {A}: l'aria torna, il naso resta rosso come un pomodoro."
    ],
    "male": [
     "L'inventrice smonta il razzo per fare un respiratore gigante. Funziona, ma {A} non decolla più."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani suonano e l'inventrice offre loro il campanello che canta: ne vogliono dieci, {A} fa affari.",
     "I marziani protestano per il puzzo di bruciato. L'inventrice accende il profumatore nuovo: pace per {A}."
    ],
    "scappa": [
     "I marziani le danno un'officina piena di rottami. Lei fa un gridolino e non si ricorda più di {A}."
    ],
    "ferito": [
     "Per salutare i marziani l'inventrice aziona il braccio stretta-mani: stringe {A} per un'ora."
    ],
    "male": [
     "L'inventrice trasforma il razzo in una gelatiera per i marziani: ottimo gelato, ma {A} non parte più."
    ]
   }
  },
  "Cuoca Spaziale": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La ventola sputa puzza di bruciato: la cuoca trova una frittella incastrata e la stacca. {A} torna in forma.",
     "Il filtro è pieno di farina: la cuoca lo scuote nel setaccio e a {A} torna il fresco."
    ],
    "scappa": [
     "La cuoca libera la ventola da una lasagna, i marziani sentono il profumo e la assumono. {A} resta a dieta."
    ],
    "ferito": [
     "La macchina dell'aria si ferma e la cuoca sventola la padella: {A} si prende un colpo sul naso."
    ],
    "male": [
     "La cuoca usa il carburante del razzo per far ripartire l'aria: funziona, ma {A} non ha più come partire."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano i marziani all'ora di cena: la cuoca apparecchia per otto e {A} conquista il quartiere.",
     "I marziani portano una lamentela e la cuoca risponde con le polpette: se ne vanno salutando {A}."
    ],
    "scappa": [
     "I marziani assaggiano il sugo della cuoca e la portano nella loro trattoria. {A} si arrangia col pane."
    ],
    "ferito": [
     "La cuoca fa assaggiare a {A} il peperoncino scelto per i marziani: lingua di fuoco fino a domani."
    ],
    "male": [
     "Ai marziani piace tanto la cuoca che paga {A} per lavarle i piatti lassù, e il razzo parte senza."
    ]
   }
  },
  "Hostess": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si spegne: la hostess mostra dove sono le mascherine e {A} la indossa col sorriso.",
     "La hostess spiega «prima a voi stessi», chiude la valvola giusta e {A} respira con calma da crociera."
    ],
    "scappa": [
     "Rimessa l'aria, la hostess sente l'annuncio di un volo per Saturno. Trolley alla mano e via, {A} saluta."
    ],
    "ferito": [
     "La hostess mima la mascherina e tira troppo l'elastico: {A} ha il segno rosso sulle guance."
    ],
    "male": [
     "Per l'aria la hostess imbarca {A} nella fila d'attesa. Il prossimo volo è tra sette anni."
    ]
   },
   "marziani": {
    "ok": [
     "Alla porta i marziani: la hostess chiede «carne o pesce?», loro sono felici e {A} fa bella figura.",
     "Lamentele dei marziani: la hostess sorride, offre noccioline e loro invitano {A} alla festa."
    ],
    "scappa": [
     "I marziani hanno un'astronave senza personale di bordo. La hostess sale e saluta {A} con le due dita."
    ],
    "ferito": [
     "La hostess spinge il carrello verso i marziani e passa sul piede di {A}: ora cammina a saltelli."
    ],
    "male": [
     "La hostess dà ai marziani il posto sul razzo di {A}: «overbooking». Resta solo il buono pasto."
    ]
   }
  },
  "Tassista": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria si ferma: il tassista apre il taxi pieno di aria buona e {A} si gode il sedile dietro.",
     "Il tassista conosce una scorciatoia al deposito dell'aria: torna con una bombola e {A} si riprende."
    ],
    "scappa": [
     "Ripristinata l'aria, il tassista accende il tassametro e va a prendere clienti su Fobos. Senza {A}."
    ],
    "ferito": [
     "Il tassista corre sulle dune in cerca di aria buona: {A} ne trova, e pure un gran mal di taxi."
    ],
    "male": [
     "Il tassista cerca aria di ricambio e lascia {A} al capolinea sbagliato: il razzo parte da un'altra parte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani chiedono un passaggio: il tassista li porta a casa e loro lasciano a {A} una cesta di frutta.",
     "I marziani protestano per il taxi in doppia fila: il tassista lo sposta e loro offrono il tè a {A}."
    ],
    "scappa": [
     "I marziani chiedono quanto costa una corsa. Il tassista parte col tassametro e {A} non lo rivede più."
    ],
    "ferito": [
     "Il tassista apre la portiera per far salire i marziani e la sbatte sul ginocchio di {A}: zoppica."
    ],
    "male": [
     "Il tassista scommette il razzo con i marziani a briscola e perde. {A} mette su le pantofole."
    ]
   }
  },
  "Professoressa di Scienze": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Fiato corto in tutta la base: la prof porta le piante della lezione accanto a {A} e torna l'aria buona.",
     "La macchina dell'aria tossisce: la prof la smonta a lezione, trova un gessetto e {A} prende dieci."
    ],
    "scappa": [
     "La prof risolve l'aria e va a insegnare alle elementari dei marziani: lascia i compiti a {A} e via."
    ],
    "ferito": [
     "La prof dimostra l'ossigeno con una candela troppo vicina: {A} ha il sopracciglio fumante."
    ],
    "male": [
     "La prof dice che prima di partire {A} deve superare l'esame sull'aria. Prossima sessione tra anni."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani portano il figlio con l'insufficienza in scienze: la prof lo aiuta e {A} riceve un regalo.",
     "Alla porta i marziani: la prof li mette in fila e fa l'appello, loro adorano la disciplina. {A} fa colpo."
    ],
    "scappa": [
     "I marziani le offrono la cattedra di tutto il pianeta. La prof saluta {A} e suona la campanella."
    ],
    "ferito": [
     "La prof interroga i marziani, poi per sbaglio {A}: per la figuraccia le orecchie restano rosse per giorni."
    ],
    "male": [
     "I marziani iscrivono la prof e la sua classe: {A} ripete l'anno con loro e il razzo parte senza."
    ]
   }
  },
  "Giardiniere": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La base sa di chiuso: il giardiniere la riempie di felci e {A} si gode una giungla fresca.",
     "Il giardiniere pota il tubo dell'aria pieno di radici di basilico: {A} respira aria al pesto."
    ],
    "scappa": [
     "Il giardiniere stura il tubo dell'aria, ci trova un seme marziano e va a piantarlo lontano. Addio {A}."
    ],
    "ferito": [
     "Per avere più aria il giardiniere porta una pianta carnivora: {A} si ritrova il dito a salsiccia."
    ],
    "male": [
     "L'aria buona arriverà quando cresce la quercia del giardiniere: {A} annaffia e salta il razzo."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta chiedono un consiglio sui crisantemi. Il giardiniere li accontenta, {A} fa amicizia.",
     "Bussano i marziani e il giardiniere regala un mazzo di ravanelli: che gesto, {A} è di famiglia."
    ],
    "scappa": [
     "I marziani hanno un deserto da trasformare in orto: il giardiniere prende la zappa e lascia {A}."
    ],
    "ferito": [
     "Il giardiniere accende il tagliaerba per salutare i marziani e sfiora {A}: ciuffo rasato a metà."
    ],
    "male": [
     "Il giardiniere usa il razzo come serra per i marziani: fiorisce tutto, ma {A} non parte."
    ]
   }
  },
  "Personal Trainer": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La testa gira: il trainer insegna a {A} il respiro da campione, quattro dentro e sei fuori. Passa tutto.",
     "Il personal trainer fa da pompa umana sulla macchina dell'aria a colpi di squat: {A} fa un sospirone."
    ],
    "scappa": [
     "Il trainer ridà aria, poi scopre marziani senza addominali e va da loro. {A} fa ciao dal tappetino."
    ],
    "ferito": [
     "Il trainer dice che senza aria ci si allena meglio: dopo cento flessioni {A} ha le braccia di gelatina."
    ],
    "male": [
     "Il trainer farà ripartire l'aria solo dopo mille flessioni. {A} ne fa sei e il razzo non aspetta."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano, il trainer li fa saltellare: se ne vanno sudati, felici, e invitano {A} a pranzo.",
     "I marziani si lamentano del rumore della corda: il trainer li fa provare, ora saltano con {A}."
    ],
    "scappa": [
     "I marziani vogliono la pancia piatta: il trainer fa loro da maestro e si trasferisce. Ciao, {A}."
    ],
    "ferito": [
     "Il trainer mostra ai marziani come si solleva un peso usando {A}: schiena a ponte per giorni."
    ],
    "male": [
     "Il trainer promette ai marziani un corso di tre anni con {A} per assistente. Niente disdetta, niente razzo."
    ]
   }
  },
  "Muratore": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "L'aria scappa da una crepa: il muratore ci stende la malta con la cazzuola e per {A} l'aria torna buona.",
     "La testa è leggera: il muratore apre un varco verso la serra e {A} si gode il profumo di pomodoro."
    ],
    "scappa": [
     "Il muratore tappa la perdita e va a finire la villetta di un marziano. {A} resta col secchio in mano."
    ],
    "ferito": [
     "Il muratore rattoppa la perdita d'aria e stucca anche il casco di {A}: non si toglie più."
    ],
    "male": [
     "Per chiudere lo spiffero il muratore mura anche la porta del razzo: ottimo lavoro, {A} non parte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani vengono per la crepa che dà sul loro giardino: il muratore la sistema e {A} fa colpo.",
     "Il muratore offre panini ai marziani in visita: li conquista e le lamentele su {A} spariscono."
    ],
    "scappa": [
     "I marziani hanno un muro storto da secoli: il muratore si emoziona e lascia {A} senza voltarsi."
    ],
    "ferito": [
     "Il muratore accoglie i marziani con una porta nuova che pesa: cade sul piede di {A}."
    ],
    "male": [
     "Il muratore rifà il bagno ai marziani e usa il carburante come solvente: {A} aspetta il prossimo razzo."
    ]
   }
  },
  "Vigile Urbano": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "L'aria si blocca: il vigile fischia, fa circolare le molecole e {A} respira in perfetto ordine.",
     "Il vigile multa la macchina dell'aria per sosta vietata: lei si offende, riparte e {A} respira."
    ],
    "scappa": [
     "Sistemata l'aria, il vigile sente che su Giove ci sono ingorghi. Fischietto in bocca, saluta {A}."
    ],
    "ferito": [
     "Il vigile fischia per dirigere l'aria proprio nell'orecchio di {A}: ora fischia anche lui. ¦ In stereo."
    ],
    "male": [
     "Il vigile cerca aria nei serbatoi e trova il razzo senza bollino: sequestrato. {A} torna alla base."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano, astronavi in doppia fila: il vigile le sistema e a {A} arrivano mille grazie.",
     "Il vigile chiude un occhio sulla marziana in divieto di sosta e lei invita {A} a cena."
    ],
    "scappa": [
     "I marziani offrono al vigile il comando di tutti gli incroci: accetta subito e lascia {A} col verbale."
    ],
    "ferito": [
     "Il vigile ferma i marziani con la paletta e la sbatte sul naso di {A}: rosso come il semaforo."
    ],
    "male": [
     "Il vigile multa i marziani, che si vendicano bloccando il razzo con le ganasce: {A} resta lì."
    ]
   }
  },
  "Antennista": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria gracchia come una vecchia tv: l'antennista le dà un colpetto e {A} si riprende.",
     "La spina dell'aria era finita nella presa della tv: l'antennista le scambia e il fresco torna da {A}."
    ],
    "scappa": [
     "L'antennista ridà l'aria a {A}, poi vede il segnale dei marziani e corre a sistemare le loro parabole."
    ],
    "ferito": [
     "L'antennista ripara la ventola con un cavo scoperto: {A} lo tocca e ha i capelli dritti a parabola."
    ],
    "male": [
     "L'antennista dice che per l'aria serve un pezzo dalla Terra, arriva tra quattro anni. {A} aspetta."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani non prendono il canale della partita: l'antennista lo sistema, {A} guarda la finale con loro.",
     "Bussano i marziani per le interferenze: l'antennista aggiusta tutto e {A} riceve un piatto di dolci."
    ],
    "scappa": [
     "I marziani hanno centomila antenne storte. L'antennista si arrampica sulla prima e saluta {A} dall'alto."
    ],
    "ferito": [
     "L'antennista monta l'antenna per i marziani e {A} la regge per ore: torcicollo a parabola."
    ],
    "male": [
     "L'antennista monta ai marziani una tv con un pezzo del razzo: partita bellissima, {A} non parte più."
    ]
   }
  },
  "Barista": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La testa gira: il barista soffia col vapore nel tubo dell'aria, lo stura e offre a {A} un cappuccino.",
     "Il barista usa il frullatore come ventola d'emergenza: {A} respira e ottiene anche un frappè."
    ],
    "scappa": [
     "Il barista stura l'aria con la cannuccia, i marziani lo notano e gli danno un bar. {A} resta senza caffè."
    ],
    "ferito": [
     "Per svegliare {A} dalla testa leggera il barista dà un caffè triplo: occhi a palla tutto il giorno."
    ],
    "male": [
     "Il barista alimenta la macchina dell'aria col carburante del razzo: si respira, ma {A} non parte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani entrano brontolando. Il barista offre il cornetto, loro sorridono e {A} conquista il quartiere.",
     "I marziani bussano all'ora dell'aperitivo: il barista shakera succhi di frutta e {A} fa amicizia."
    ],
    "scappa": [
     "I marziani assaggiano il caffè del barista e non lo lasciano più. Lui ci sta, e ciao {A}."
    ],
    "ferito": [
     "Il barista serve ai marziani il caffè bollente e lo rovescia sul piede di {A}. ¦ Con il piattino."
    ],
    "male": [
     "Il barista offre ai marziani il giro, e paga col biglietto di ritorno di {A}. Alla prossima missione!"
    ]
   }
  },
  "Postina": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Fiato corto: la postina ritrova nel sacco una bombola mai consegnata e {A} firma la ricevuta felice.",
     "La postina infila la mano nella fessura dell'aria, tira fuori una busta che la tappava e {A} respira."
    ],
    "scappa": [
     "La postina libera il tubo dell'aria da una cartolina per Saturno e va a consegnarla. {A} la saluta."
    ],
    "ferito": [
     "La postina ha la testa leggera e timbra la fronte di {A} con un francobollo: va via solo col sapone."
    ],
    "male": [
     "La postina imbuca per sbaglio il biglietto di ritorno di {A} nel tubo dell'aria: ciao razzo."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani suonano due volte: la postina consegna un pacco smarrito e {A} si prende gli abbracci.",
     "I marziani si lamentano di una bolletta mai arrivata: la postina la trova e loro invitano {A} a pranzo."
    ],
    "scappa": [
     "I marziani non hanno postino da mille anni. La postina accetta subito e lascia {A} con un francobollo."
    ],
    "ferito": [
     "La postina lancia il pacco verso i marziani e colpisce {A} sul naso: naso a patata."
    ],
    "male": [
     "La postina spedisce ai marziani il razzo per posta ordinaria: tempi di consegna, anni. {A} aspetta."
    ]
   }
  },
  "Capo Scout": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria va e viene: il capo scout dà il ritmo del respiro con una canzoncina e a {A} passa la paura.",
     "Il capo scout chiude il tubo bucato dell'aria con un nodo vero e {A} canta pure il ritornello."
    ],
    "scappa": [
     "Il capo scout annoda il tubo dell'aria, poi parte in gita coi marziani. A {A} lascia il fazzoletto."
    ],
    "ferito": [
     "Il capo scout sventola la macchina dell'aria col cappello, che vola in faccia a {A}: occhio rosso."
    ],
    "male": [
     "Il capo scout decide che {A} deve guadagnarsi il distintivo dell'aria prima del ritorno: ci vorranno anni."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano e il capo scout distribuisce fazzoletti e biscotti: tutti in cerchio con {A}.",
     "Lamentele dei marziani: il capo scout organizza un turno di pulizie, {A} fa pace con un sorriso."
    ],
    "scappa": [
     "I marziani piccoli vogliono fare campeggio. Il capo scout prende tenda e fischietto, e via da {A}."
    ],
    "ferito": [
     "Il capo scout saluta i marziani con un nodo dimostrativo sul polso di {A}: ci resta due giorni."
    ],
    "male": [
     "I marziani fanno un campo scout di dieci anni: il capo ci iscrive anche {A}, e il razzo parte."
    ]
   }
  },
  "Fabbro": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Un buco fischia e l'aria scappa: il fabbro forgia un tappo su misura e {A} torna in forma.",
     "Il fabbro dà due colpi sulla macchina dell'aria bloccata, sembra un gong: lei riparte e {A} respira."
    ],
    "scappa": [
     "Riparata l'aria, il fabbro scopre il ferro rosso di Marte. Si fa una bottega al cratere, addio {A}."
    ],
    "ferito": [
     "Il fabbro salda il tubo dell'aria a un palmo da {A}, che si ritrova il naso rosso peperone."
    ],
    "male": [
     "Il fabbro usa il portellone del razzo per rifare il tubo dell'aria: senza portello, {A} non parte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano chiusi fuori casa: il fabbro apre la serratura e {A} si prende un grazie speciale.",
     "Alla porta i marziani: il fabbro regala loro un campanello in ferro battuto, {A} fa bella figura."
    ],
    "scappa": [
     "I marziani hanno porte senza maniglie. Il fabbro ne ha mille da fare: si trasferisce, lasciando {A}."
    ],
    "ferito": [
     "Il fabbro toglie il chiavistello mentre {A} apre ai marziani: la porta sbatte sul suo alluce."
    ],
    "male": [
     "Il fabbro cambia la serratura del razzo per far piacere ai marziani e perde la chiave: {A} attende."
    ]
   }
  },
  "Detective Privato": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La testa di {A} gira: il detective segue un fischio fino al tubo annodato e scioglie il mistero.",
     "Il detective esamina la macchina dell'aria con la lente, scopre un calzino nel filtro e {A} respira."
    ],
    "scappa": [
     "Caso dell'aria risolto, il detective riceve l'incarico di ritrovare una luna smarrita. Addio {A}."
    ],
    "ferito": [
     "Il detective interroga {A} sull'aria con la lampada in faccia: resta abbagliato mezzo pomeriggio."
    ],
    "male": [
     "Il detective indaga così a lungo sull'aria che il razzo se ne va prima: {A} aspetta la prossima missione."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani dicono che qualcuno ha rubato la loro tazza. Il detective la trova e {A} riceve il premio.",
     "Bussano i marziani: il detective capisce dalle impronte che cercano solo zucchero, e {A} glielo dà."
    ],
    "scappa": [
     "I marziani non sanno chi ha mangiato l'ultima merendina: il detective indaga là e saluta {A}."
    ],
    "ferito": [
     "Il detective cerca impronte sulla porta e la spalanca in faccia a {A}: naso gonfio davanti ai marziani."
    ],
    "male": [
     "Per il detective il rumore che disturba i marziani è il russare di {A}: niente razzo per punizione."
    ]
   }
  },
  "Commercialista": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria è agli sgoccioli: il commercialista scova un rimborso, ci compra una bombola e salva {A}.",
     "Il commercialista rivede le bollette dell'aria, trova l'errore e riaccende tutto: {A} si fa una bella boccata."
    ],
    "scappa": [
     "Sistemati i conti dell'aria, il commercialista passa a quelli dei marziani: mai più visto da {A}."
    ],
    "ferito": [
     "Il commercialista mostra la bolletta dell'aria e a {A} viene la pelle d'oca fissa."
    ],
    "male": [
     "Il commercialista taglia le spese: per primo il rientro. L'aria c'è, {A} resta a contare le briciole."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta hanno le tasse arretrate: il commercialista gliele rateizza e {A} fa un figurone.",
     "Bussano i marziani e il commercialista li convince che la base è un'associazione senza scopo: {A} a posto."
    ],
    "scappa": [
     "I marziani piangono sul 730: il commercialista si trasferisce da loro. Ricevuta a {A} e via."
    ],
    "ferito": [
     "Il commercialista firma coi marziani e usa il dito di {A} come timbro: resta blu."
    ],
    "male": [
     "Il commercialista calcola che {A} deve ai marziani l'affitto del cratere: lo paga restando."
    ]
   }
  },
  "Mago": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Sbuffo, tosse, silenzio: il mago tira fuori dal cilindro una bombola d'aria e {A} fa l'inchino.",
     "Il mago fa abracadabra sul tubo dell'aria e toglie la carta che lo intasava: {A} respira, incantato."
    ],
    "scappa": [
     "Il mago aggiusta l'aria, poi si fa sparire e non ricompare: a {A} resta il coniglio."
    ],
    "ferito": [
     "Per dare aria a {A} il mago fa uscire cento coriandoli dalla manica: starnuti fino a domani."
    ],
    "male": [
     "Il mago fa sparire il razzo per liberare spazio all'aria e non ricorda il trucco inverso: {A} aspetta."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani brontolano alla porta: il mago gli sfila un mazzo di fiori dall'orecchio e {A} li fa entrare.",
     "Il mago fa un gioco di carte ai marziani: se ne vanno a bocca aperta e {A} incassa i biglietti."
    ],
    "scappa": [
     "I marziani non hanno mai visto un trucco. Il mago riempie il teatro del cratere e saluta {A}."
    ],
    "ferito": [
     "Il mago sega un cuscino per stupire i marziani, ma dentro c'è la manica di {A}: resta col braccio nudo."
    ],
    "male": [
     "Il mago trasforma il biglietto di ritorno di {A} in un asso di picche e scorda il contrario. Si resta."
    ]
   }
  },
  "Gatto di Bordo": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria si ferma: il gatto tira via il pelo dal filtro e {A} lo ringrazia con una grattatina.",
     "{A} ha il fiato corto, il gatto si sdraia sul pulsante rosso e la ventola parte. ¦ Lo sapeva."
    ],
    "scappa": [
     "Il gatto riaccende l'aria con una zampata e va dalla gatta del modulo vicino. Di {A} si scorda."
    ],
    "ferito": [
     "Il gatto cerca aria e sale sulla testa di {A}: graffi a pettine in mezzo alla fronte."
    ],
    "male": [
     "Il gatto ripara l'aria, poi rosicchia il cavo del razzo: {A} aspetta il prossimo, coccolandolo."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta vedono il gatto e si sciolgono: carezze, biscottini e complimenti a {A}.",
     "Lamentele dei marziani: il gatto salta in braccio al capo e fa le fusa. Pace fatta con {A}."
    ],
    "scappa": [
     "I marziani hanno la poltrona più morbida del pianeta: il gatto ci si accomoda e non guarda più {A}."
    ],
    "ferito": [
     "Il gatto si spaventa per i marziani e scappa usando la faccia di {A} come trampolino: graffio sul naso."
    ],
    "male": [
     "Il gatto si addormenta in casa dei marziani: lo restituiscono solo se {A} resta a servirgli i pasti."
    ]
   }
  },
  "Parrucchiera": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Manca l'aria: la parrucchiera soffia via i capelli dal filtro col phon e a {A} torna il colorito.",
     "La parrucchiera stacca il casco asciugacapelli dal tubo dell'aria e {A} torna in forma."
    ],
    "scappa": [
     "Aria a posto, la parrucchiera sente di marziane con i tentacoli da pettinare. Forbici e via, ciao {A}."
    ],
    "ferito": [
     "Per dare aria, la parrucchiera punta il phon caldo in faccia a {A}: viso arrossato per due giorni."
    ],
    "male": [
     "La parrucchiera baratta il razzo con una poltrona per la piega: {A} aspetta il prossimo passaggio."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano con le antenne spettinate. La parrucchiera le sistema a tutti e {A} fa colpo.",
     "La parrucchiera fa la messa in piega alla marziana del cratere: lei è raggiante e {A} riceve dei dolci."
    ],
    "scappa": [
     "La marziana del cratere vuole la parrucchiera tutte le mattine: ci si trasferisce, addio {A}."
    ],
    "ferito": [
     "La parrucchiera prova la tinta verde dei marziani su {A}: ora sembra un cespuglio."
    ],
    "male": [
     "La parrucchiera promette ai marziani messe in piega fino al 2040, con {A} a lavare le teste."
    ]
   }
  },
  "Il Cugino che Sa Tutto": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si spegne: il cugino dice di spegnere e riaccendere, ha ragione e {A} festeggia.",
     "Il cugino spiega l'ossigeno gesticolando e con una manata sblocca la ventola: {A} torna in forma."
    ],
    "scappa": [
     "Il cugino dice che per l'aria ci pensa lui, va a chiedere ai marziani e non torna più da {A}."
    ],
    "ferito": [
     "Il cugino soffia nel tubo «come si fa» e il risucchio tira il labbro di {A}: ora è gonfio."
    ],
    "male": [
     "Il cugino smonta l'aria, la rimonta, avanzano pezzi: quelli del razzo. {A} aspetta la prossima."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta hanno un quesito difficile: il cugino lo sa davvero e {A} evita la figuraccia.",
     "Il cugino corregge i marziani sul nome del loro cratere, hanno torto loro: rispetto per {A}."
    ],
    "scappa": [
     "I marziani lo ascoltano senza interromperlo: il cugino è felice come mai e resta lì. Ciao, {A}."
    ],
    "ferito": [
     "Il cugino insegna ai marziani come si bussa usando la testa di {A}: bernoccolo da manuale."
    ],
    "male": [
     "Il cugino giura ai marziani che {A} adora fare da custode: ci credono, e addio razzo."
    ]
   }
  },
  "Lo Stagista": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria tossisce: lo stagista preme per sbaglio il tasto giusto e salva {A}.",
     "Lo stagista porta un caffè, inciampa sul tubo dell'aria staccato e lo riattacca: {A} gli firma lo stage."
    ],
    "scappa": [
     "Lo stagista riattacca l'aria e riceve un contratto vero sulla base accanto. Saluta {A} con lacrime."
    ],
    "ferito": [
     "Lo stagista porta l'aria con il ventilatore d'ufficio e pizzica il dito di {A} nelle pale."
    ],
    "male": [
     "Riparando l'aria, lo stagista butta il biglietto di ritorno di {A} e conserva la fotocopia."
    ]
   },
   "marziani": {
    "ok": [
     "Arrivano i marziani e lo stagista serve i caffè senza sbagliare: {A} fa la figura di chi ha uno staff.",
     "Lo stagista prende appunti sulle lamentele dei marziani: commossi, se ne vanno salutando {A}."
    ],
    "scappa": [
     "I marziani offrono allo stagista una scrivania e un rimborso spese. Accetta, e lascia {A}."
    ],
    "ferito": [
     "Lo stagista apre la porta ai marziani di scatto e {A}, che origliava, la prende in faccia."
    ],
    "male": [
     "Lo stagista invia per sbaglio ai marziani il contratto di affitto a vita di {A}: firmato."
    ]
   }
  },
  "L'Influencer": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Poca aria: l'influencer chiede aiuto in diretta, i follower dicono «il filtro!» e {A} respira.",
     "L'influencer fa una sfida del respiro lento per i follower: {A} la segue, si calma e sta benone."
    ],
    "scappa": [
     "L'influencer riaccende l'aria, fa il selfie con un marziano e parte per la tournée. Addio {A}."
    ],
    "ferito": [
     "L'influencer vuole la foto a fiato sospeso: {A} lo trattiene troppo e si ritrova col singhiozzo."
    ],
    "male": [
     "L'influencer baratta il razzo per un anello luminoso. L'aria c'è, {A} resta senza passaggio."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta chiedono un autografo: l'influencer fa la foto con tutti e {A} fa da fotografo.",
     "L'influencer mette un like al giardino dei marziani: felici, tornano con un cestino per {A}."
    ],
    "scappa": [
     "I marziani hanno sei milioni di abitanti senza un influencer. Occasione d'oro: ciao, {A}."
    ],
    "ferito": [
     "L'influencer punta il faretto per filmare i marziani e {A} vede pallini viola fino a domani."
    ],
    "male": [
     "L'influencer filma {A} che sbuffa per i marziani: offesi, sequestrano il razzo. Niente rientro."
    ]
   }
  },
  "Il Vicino di Casa": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La testa gira: il vicino presta la sua bombola, da restituire piena, e {A} si riprende.",
     "Il vicino bussa: «La vostra ventola fa schifo». La aggiusta lui e {A} deve pure ringraziare."
    ],
    "scappa": [
     "Il vicino aggiusta l'aria, poi riparte col suo motorino spaziale e saluta {A} con due colpi di clacson."
    ],
    "ferito": [
     "Il vicino passa il suo tubo dell'aria, pieno di polvere: {A} starnutisce a raffica dentro il casco."
    ],
    "male": [
     "Il vicino ripara l'aria e come pagamento si tiene il biglietto di ritorno di {A}: resta tutto in pegno."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta: il vicino li conosce tutti, li calma con due parole e {A} è a posto.",
     "Il vicino presta ai marziani lo zucchero in cambio di un barattolo di miele: {A} assaggia e ringrazia."
    ],
    "scappa": [
     "Il vicino fa amicizia coi marziani e si trasferisce nel loro pianerottolo, lasciando {A}."
    ],
    "ferito": [
     "Il vicino fa entrare i marziani senza avvisare e {A} esce dal bagno di corsa, battendo il mignolo."
    ],
    "male": [
     "Il vicino racconta ai marziani che {A} adora le riunioni di condominio: rappresentante a vita."
    ]
   }
  },
  "Il Nonno che Cercava il Bagno": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Fiato corto: il nonno cerca il bagno, apre per sbaglio la bombola di riserva e {A} torna in forma.",
     "Il nonno entra nel vano macchine credendolo il bagno, tira lo sciacquone sbagliato: l'aria riparte per {A}."
    ],
    "scappa": [
     "Ridata l'aria, il nonno trova un bagno marziano con la musica: ci si barrica e saluta {A} da dentro."
    ],
    "ferito": [
     "Il nonno apre l'aria pensando sia lo scarico e il getto spettina {A} fino alle orecchie."
    ],
    "male": [
     "Il nonno scambia il razzo per il bagno, si chiude dentro e parte da solo. {A} resta a terra."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano e il nonno chiede «dov'è il bagno?»: glielo mostrano e invitano {A} per il tè.",
     "Il nonno racconta ai marziani di quando il bagno era in cortile: ascoltano rapiti, {A} fa pace."
    ],
    "scappa": [
     "I marziani hanno il bagno in ogni stanza. Il nonno non ci crede e resta lì. Ciao {A}."
    ],
    "ferito": [
     "Il nonno apre ai marziani col bastone alzato e tocca {A} sul naso: gonfio e lucido."
    ],
    "male": [
     "Il nonno scambia il biglietto di ritorno di {A} per carta igienica: si aspetta la prossima."
    ]
   }
  },
  "Il Robot Aspirapolvere": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria è intasata: il robot aspirapolvere risucchia la sabbia dal filtro e {A} respira.",
     "La ventola è ferma: l'aspirapolvere sbatte sul suo interruttore, lei parte e {A} torna in forma."
    ],
    "scappa": [
     "L'aspirapolvere pulisce il tubo dell'aria, infila la porta e va a spazzare il deserto. Addio {A}."
    ],
    "ferito": [
     "L'aspirapolvere risucchia la sabbia dal filtro e anche il calzino di {A}, col dito dentro: dito gonfio."
    ],
    "male": [
     "L'aspirapolvere mangia il cavo del razzo mentre ripara l'aria. {A} aspetta il ricambio per anni."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani portano sabbia in casa: l'aspirapolvere pulisce subito e loro regalano a {A} dei biscotti.",
     "Il robot aspirapolvere gira in tondo davanti ai marziani in visita: ridono e invitano {A}."
    ],
    "scappa": [
     "I marziani hanno tappeti pieni di briciole. L'aspirapolvere segue la scia e non torna da {A}."
    ],
    "ferito": [
     "L'aspirapolvere corre a salutare i marziani fra i piedi di {A}: capriola e ginocchio viola."
    ],
    "male": [
     "L'aspirapolvere risucchia il marziano amministratore: il condominio sequestra il razzo di {A}."
    ]
   }
  },
  "Il Poeta": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La testa è leggera: il poeta recita versi lentissimi, {A} respira piano e resiste fino alla riparazione.",
     "Il poeta cerca ispirazione nel condotto dell'aria, ci trova il foglio che lo tappa e {A} rivive."
    ],
    "scappa": [
     "Riparata l'aria, il poeta trova il tramonto blu di Marte, si siede sul cratere e scorda {A}."
    ],
    "ferito": [
     "Il poeta recita «l'aria, l'aria» così vicino all'orecchio di {A} che quello fischia per ore."
    ],
    "male": [
     "Il poeta brucia il carburante del razzo in una lampada «per respirare l'atmosfera»: {A} resta."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta protestano, il poeta risponde in rima: si commuovono e portano torta a {A}.",
     "Il poeta dedica alla marziana del cratere due versi sulle antenne: lei arrossisce e regala doni a {A}."
    ],
    "scappa": [
     "La marziana del cratere si innamora delle rime: il poeta parte con lei e saluta {A} in versi."
    ],
    "ferito": [
     "Il poeta declama ai marziani col braccio teso e colpisce {A} in pieno naso."
    ],
    "male": [
     "Il poeta promette ai marziani un poema di mille pagine, con {A} a ricopiarlo. Si resta."
    ]
   }
  },
  "La Zia con le Polpette": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Fiato corto? La zia dice che è fame e accende il forno: parte pure la ventola, e {A} mangia di gusto.",
     "La zia apre la pentola del sugo sotto il filtro: il profumo sveglia {A}, che trova il tappo e lo toglie."
    ],
    "scappa": [
     "La zia sistema l'aria e va a sfamare la tribù dei marziani che deperisce. Mai più vista da {A}."
    ],
    "ferito": [
     "Manca l'aria e la zia infila una polpetta in bocca a {A} «per respirare meglio»: segue il singhiozzo."
    ],
    "male": [
     "Senza aria la zia accende il fornello col carburante del razzo: polpette ottime, ma {A} non parte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta: la zia li fa sedere, «mangiate, siete magri», e tornano con regali per {A}.",
     "I marziani brontolano e la zia offre una polpetta a testa: silenzio e sorrisi, {A} è a posto."
    ],
    "scappa": [
     "I marziani hanno fame da secoli: la zia li adotta tutti e si trasferisce. Un tupperware per {A}."
    ],
    "ferito": [
     "La zia serve ai marziani polpette bollenti e una vola sul naso di {A}: rosso come il sugo."
    ],
    "male": [
     "La zia promette ai marziani pranzo tutte le domeniche per dieci anni: {A} resta ad apparecchiare."
    ]
   }
  },
  "Il Manichino": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Manca aria per tutti? Il manichino non ne consuma: {A} si prende anche la sua parte e sta benone.",
     "{A} usa il braccio del manichino per arrivare alla valvola dell'aria in alto: clic, e si respira."
    ],
    "scappa": [
     "Sistemata l'aria, il manichino viene portato via dai marziani per la loro vetrina. {A} saluta."
    ],
    "ferito": [
     "Per tappare la perdita d'aria {A} incolla la mano del manichino, e ci finisce incollata pure la sua."
    ],
    "male": [
     "Per risparmiare aria {A} sta immobile come il manichino: al momento di partire nessuno se ne accorge."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano: il manichino, immobile alla porta, li fa sentire ascoltati. {A} fa un figurone.",
     "I marziani vengono in visita, {A} mostra il manichino come «il padrone di casa»: se ne vanno soddisfatti."
    ],
    "scappa": [
     "I marziani lo eleggono capo condominio perché non parla mai: il manichino si trasferisce e {A} lo saluta."
    ],
    "ferito": [
     "Il manichino casca addosso ai marziani in visita, e {A} lo riprende con la schiena: ahi."
    ],
    "male": [
     "I marziani in visita scambiano {A} per il manichino: finisce in vetrina per tre anni."
    ]
   }
  },
  "Il Passeggero Addormentato": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria è guasta, ma il passeggero dorme e consuma pochissimo: ne resta tanta a {A}.",
     "Il passeggero si gira nel sonno, schiaccia il tasto della ventola e {A} torna a respirare."
    ],
    "scappa": [
     "Riaccesa l'aria, il passeggero si sveglia, chiede «siamo arrivati?», scende e non torna da {A}."
    ],
    "ferito": [
     "Il passeggero russa nel tubo dell'aria: {A} ha un fischio nell'orecchio tutta la sera."
    ],
    "male": [
     "Spostato per cercare aria, il passeggero addormentato preme il tasto di partenza: il razzo va, {A} resta."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta: il passeggero russa a tempo e loro, per educazione, se ne vanno piano. {A} sta a posto.",
     "I marziani portano un cuscino in dono al passeggero: apprezzano il sonno, {A} ne riceve uno pure."
    ],
    "scappa": [
     "I marziani hanno letti a baldacchino: il passeggero ne prova uno e ci rimane. {A} spegne la luce."
    ],
    "ferito": [
     "I marziani svegliano il passeggero, che scalcia nel sonno e prende {A} sullo stinco: zoppica."
    ],
    "male": [
     "Il passeggero russa così bene che i marziani restano a dormire: {A} si appisola pure e il razzo parte."
    ]
   }
  },
  "L'Orsetto di Peluche": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria scarseggia: {A} stringe l'orsetto, si calma, respira piano e arriva fino alla riparazione.",
     "L'orsetto, infilato nel tubo dell'aria come tappo, ferma la perdita: {A} respira e lo ringrazia."
    ],
    "scappa": [
     "Riparata l'aria, i marziani piccoli portano via l'orsetto per la loro cameretta. {A} saluta."
    ],
    "ferito": [
     "Senza aria {A} affonda la faccia nell'orsetto: un ciuffo nel naso, e giù starnuti."
    ],
    "male": [
     "Per risparmiare aria {A} cede all'orsetto il sedile del razzo: decolla solo il peluche."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta vedono l'orsetto e si sciolgono: tutti vogliono bene a {A}.",
     "I marziani hanno il bambino che piange: {A} presta l'orsetto, lui ride e diventano amici."
    ],
    "scappa": [
     "I marziani chiedono l'orsetto in dono per la festa di quartiere: {A} non resiste e lo regala."
    ],
    "ferito": [
     "{A} apre ai marziani abbracciando l'orsetto, non vede lo scalino e si sbuccia il naso."
    ],
    "male": [
     "I marziani eleggono l'orsetto ambasciatore e {A} deve restare su Marte a spazzolargli il pelo."
    ]
   }
  },
  "Il Venditore di Materassi": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "C'è una perdita d'aria: il venditore ci preme sopra un materasso, sigilla tutto e {A} si distende.",
     "Il venditore sfiata un materasso gonfiabile pieno di aria di campionario: {A} respira e prova la molla."
    ],
    "scappa": [
     "Ripresa l'aria, il venditore fa il giro dei crateri coi materassi in offerta: di {A} non si ricorda."
    ],
    "ferito": [
     "Per muovere l'aria il venditore fa rimbalzare {A} sul materasso: testata sul soffitto."
    ],
    "male": [
     "Il venditore baratta il razzo per un materasso a molle gigante. Respira bene, ma {A} non decolla."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno il mal di schiena: il venditore fa provare il memory e {A} diventa popolare.",
     "Lamentele dei marziani per il rumore: il venditore regala cuscini e tappi, {A} è a posto."
    ],
    "scappa": [
     "I marziani dormono su sassi: il venditore vede il suo paradiso e saluta {A} dal camioncino."
    ],
    "ferito": [
     "Il venditore apre ai marziani col materasso in spalla e, girandosi, stende {A}: collo storto."
    ],
    "male": [
     "Il venditore firma coi marziani una rata da trent'anni a nome di {A}: non si può partire."
    ]
   }
  },
  "Il Sasso con gli Occhi": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Fiato corto: {A} fissa il sasso con gli occhi, si calma e consuma meno aria fino alla riparazione.",
     "{A} appoggia il sasso sul tasto duro della macchina dell'aria: resta premuto e la ventola gira."
    ],
    "scappa": [
     "Riparata l'aria, il sasso rotola fuori dalla porta verso il deserto dei suoi simili. {A} saluta."
    ],
    "ferito": [
     "{A} scuote il sasso per farsi dare aria e se lo lascia cadere sul piede: alluce a lampadina."
    ],
    "male": [
     "{A} tappa la perdita di aria col sasso, che rotola nel motore del razzo e lo blocca. Si resta."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani vedono il sasso con gli occhi e lo salutano con rispetto: era un loro parente. Applausi per {A}.",
     "Alla porta i marziani: {A} presenta il sasso come padrone di casa e loro si scusano in silenzio."
    ],
    "scappa": [
     "I marziani riconoscono il sasso come re perduto e se lo portano via in carrozza. {A} lo saluta."
    ],
    "ferito": [
     "Bussano i marziani, {A} corre ad aprire col sasso in mano e se lo lascia cadere sul piede: ahi."
    ],
    "male": [
     "I marziani dicono che il sasso è loro e vogliono un custode. Tocca a {A}, che resta."
    ]
   }
  },
  "Quello che Voleva Andare a Rimini": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Fiato corto: il fan di Rimini tira fuori maschera e boccaglio, e {A} respira come in spiaggia.",
     "Il fan di Rimini cerca il mare nel tubo dell'aria, ci trova la sabbia che lo tappa e {A} sente la brezza."
    ],
    "scappa": [
     "Il fan di Rimini rimette l'aria, poi sente che i marziani hanno una spiaggia e saluta {A} in costume."
    ],
    "ferito": [
     "Il fan di Rimini sventola l'ombrellone per fare aria e con la stecca pizzica il naso di {A}."
    ],
    "male": [
     "Il fan di Rimini trasforma il razzo in cabina da spiaggia: «a casa si fa così». {A} non parte più."
    ]
   },
   "marziani": {
    "ok": [
     "Il fan di Rimini apre ai marziani in infradito e racconta la Riviera: {A} si gode la serata.",
     "Il fan di Rimini offre piadine ai marziani: se ne vanno cantando e lasciano un regalo a {A}."
    ],
    "scappa": [
     "I marziani hanno un lago rosso con bagnino: il fan di Rimini prende l'asciugamano e saluta {A}."
    ],
    "ferito": [
     "Il fan di Rimini apre ai marziani gonfiando la ciambella, che scappa e butta {A} a sedere: che male!"
    ],
    "male": [
     "Il fan di Rimini paga una settimana di lido marziano col biglietto di ritorno di {A}. Si resta."
    ]
   }
  },
  "L'Ipocondriaco": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria cala: l'ipocondriaco aveva nello zaino dieci bombole «per sicurezza». {A} respira alla grande.",
     "L'ipocondriaco sente fischiare la ventola prima di tutti e la fa riparare subito: {A} nemmeno sbadiglia."
    ],
    "scappa": [
     "Aria a posto, l'ipocondriaco va dal dottore dei marziani: studio pieno di riviste, ciao {A}."
    ],
    "ferito": [
     "L'ipocondriaco fa misurare la febbre a {A} ogni minuto mentre manca l'aria: ha l'orecchio irritato."
    ],
    "male": [
     "L'ipocondriaco trova il razzo pieno di spifferi e lo vieta: «fa male alle ossa». {A} disfa la valigia."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta: l'ipocondriaco offre a tutti il gel disinfettante, gradiscono e salutano {A}.",
     "I marziani hanno il raffreddore: l'ipocondriaco ha cento sciroppi e {A} diventa l'ambulatorio del quartiere."
    ],
    "scappa": [
     "I marziani dicono di non ammalarsi mai: l'ipocondriaco corre a vivere con loro, lasciando {A}."
    ],
    "ferito": [
     "L'ipocondriaco spruzza disinfettante sui marziani e centra {A}: occhi rossi per tutta la sera."
    ],
    "male": [
     "L'ipocondriaco dice ai marziani che {A} ha un virus: quarantena di tre anni, niente razzo."
    ]
   }
  },
  "Il DJ": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La testa gira: il DJ mette un pezzo lentissimo, {A} respira a tempo e resiste fino alla riparazione.",
     "Il DJ alza i bassi, il tubo dell'aria vibra e sputa fuori la sabbia: {A} respira col ritmo."
    ],
    "scappa": [
     "Il DJ riaccende l'aria e viene ingaggiato nella discoteca del cratere accanto. Saluta {A} in cuffia."
    ],
    "ferito": [
     "Il DJ fa aria col subwoofer a tutta: {A} sente ancora tum tum nella pancia."
    ],
    "male": [
     "Il DJ usa il carburante del razzo per il generatore delle casse: si balla, ma {A} non parte più."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani vengono per il volume. Il DJ passa un lento e se ne vanno ballando, lodando {A}.",
     "Il DJ mette la playlist dei marziani: loro scatenati, tutti a chiedere il bis e a ringraziare {A}."
    ],
    "scappa": [
     "I marziani non hanno un DJ per la loro festa di paese. Lui accetta e saluta {A} dal palco."
    ],
    "ferito": [
     "Il DJ alza il volume quando arrivano i marziani: {A} ha le orecchie che ronzano."
    ],
    "male": [
     "Il DJ fa ballare i marziani fino a tardi: {A} crolla dal sonno sulla pista e il razzo parte."
    ]
   }
  },
  "L'Ex Compagno di Banco": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Fiato corto: l'ex compagno passa a {A} il suo diario, con scritto come si gira la valvola. Fatta.",
     "L'ex compagno spara una pallina di carta con la cerbottana, libera il tubo e {A} torna in forma."
    ],
    "scappa": [
     "Aggiustata l'aria, l'ex compagno ritrova una marziana conosciuta al liceo e va da lei. Ciao {A}."
    ],
    "ferito": [
     "L'ex compagno fa il solletico a {A} mentre manca l'aria: resta col singhiozzo per ore."
    ],
    "male": [
     "L'ex compagno usa il biglietto del razzo di {A} come bigliettino per la valvola. Addio decollo."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani protestano: l'ex compagno giustifica tutto col diario di scuola e {A} evita la multa.",
     "L'ex compagno racconta ai marziani le figuracce di scuola di {A}: ridono tanto che tornano con i dolci."
    ],
    "scappa": [
     "I marziani vogliono sentire le storie di scuola ogni sera: l'ex compagno si trasferisce e {A} lo saluta."
    ],
    "ferito": [
     "L'ex compagno lancia un aeroplanino ai marziani, sbaglia mira e prende {A} in un occhio."
    ],
    "male": [
     "L'ex compagno dice ai marziani che {A} ha bisogno di ripetizioni: resta a studiare il regolamento."
    ]
   }
  },
  "Ingegnera Spaziale": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria tossisce: l'ingegnera la apre, trova un calzino negli ingranaggi e {A} riprende fiato.",
     "La macchina dell'aria è muta: l'ingegnera collega due tubi e un imbuto e {A} torna in forma."
    ],
    "scappa": [
     "Riparata l'aria, l'ingegnera sente di un ponte da costruire su Giove: prende la valigetta. Ciao {A}."
    ],
    "ferito": [
     "L'ingegnera spara l'aria a pressione massima e la faccia di {A} resta a onde per un pomeriggio."
    ],
    "male": [
     "Per l'aria l'ingegnera usa un pezzo del razzo: quello che serve al decollo. {A} aspetta il ricambio."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno la porta di casa che cigola: l'ingegnera la sistema e {A} riceve un invito a merenda.",
     "Bussano i marziani per il rumore. L'ingegnera monta un silenziatore e loro ringraziano {A}."
    ],
    "scappa": [
     "I marziani le mostrano la loro cupola traballante. L'ingegnera non resiste, resta lì e saluta {A}."
    ],
    "ferito": [
     "L'ingegnera mostra ai marziani un prototipo di porta automatica, che si chiude sul naso di {A}."
    ],
    "male": [
     "L'ingegnera promette ai marziani un ponte in dieci anni e usa il razzo da impalcatura: {A} resta."
    ]
   }
  },
  "Pilota Collaudatrice": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "L'aria viene meno: la pilota tira la leva della riserva come al decollo e {A} si gode la ventata.",
     "La pilota collauda la macchina dell'aria a manovella, con una manovra spericolata: parte e {A} respira."
    ],
    "scappa": [
     "La pilota rimette l'aria, poi prova il monoposto dei marziani: fa un giro e non torna più da {A}."
    ],
    "ferito": [
     "La pilota fa partire la ventola dell'aria al massimo: {A} finisce col naso schiacciato sul muro."
    ],
    "male": [
     "La pilota testa la macchina dell'aria con il carburante del razzo: funziona, {A} però resta lì."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani chiedono come si parcheggia. La pilota fa una manovra da manuale e tutti salutano {A}.",
     "Bussano i marziani: la pilota li porta in giro sul rover e {A} finisce sul giornale del cratere."
    ],
    "scappa": [
     "I marziani le offrono un'astronave nuova da collaudare. La pilota mette il casco e saluta {A}."
    ],
    "ferito": [
     "La pilota decolla di cinque metri per fare scena ai marziani: {A} ci rimane sotto con la sabbia nel naso."
    ],
    "male": [
     "La pilota vende il razzo ai marziani in cambio di un monopattino a turbo, solo suo. {A} aspetta."
    ]
   }
  },
  "Botanica Spaziale": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria si fa pesante: la botanica mette alghe in vasca e {A} respira profumo di mare.",
     "La botanica nota che la pianta dell'aria era girata verso il buio: la gira al sole e {A} respira."
    ],
    "scappa": [
     "Fatta l'aria, la botanica scopre un fiore marziano che canta e va a vivere accanto a lui. Addio {A}."
    ],
    "ferito": [
     "La botanica cerca aria con una pianta rara che pizzica: {A} starnutisce a ripetizione."
    ],
    "male": [
     "La botanica dice che le piante dell'aria maturano fra anni e usa il razzo come vaso: {A} aspetta."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani portano una piantina malata: la botanica la cura e {A} riceve un mazzo di fiori viola.",
     "La botanica scambia semi di basilico coi marziani alla porta: {A} fa la figura di chi ha il pollice verde."
    ],
    "scappa": [
     "I marziani hanno un giardino senza nessuno che lo curi: la botanica ci si pianta e {A} la saluta."
    ],
    "ferito": [
     "La botanica offre ai marziani un cactus e, sbagliando mano, lo dà a {A}: dita piene di spine."
    ],
    "male": [
     "La botanica promette ai marziani di crescere una foresta col carburante per concime: {A} non parte."
    ]
   }
  },
  "Astronauta in Pensione": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria cala: l'astronauta in pensione dà un calcio al tubo, come nel '71, e {A} si riprende.",
     "L'astronauta in pensione insegna a {A} il respiro di una volta, lento e lungo: l'aria basta."
    ],
    "scappa": [
     "L'astronauta ridà l'aria e si ricorda di avere una casa su Titano: riprende la valigia, ciao {A}."
    ],
    "ferito": [
     "L'astronauta fa fare a {A} il vecchio esercizio per l'aria, a guance gonfie: ora ha i crampi."
    ],
    "male": [
     "L'astronauta consuma l'aria a raccontare la missione Venere fino a che il razzo parte senza {A}."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta riconoscono l'astronauta in pensione: erano suoi amici, e coccolano {A}.",
     "Bussano i marziani e l'astronauta offre il suo tè in polvere da missione: {A} incassa i complimenti."
    ],
    "scappa": [
     "La vecchia amica marziana invita l'astronauta per una partita a carte. Dura da allora: ciao {A}."
    ],
    "ferito": [
     "L'astronauta presenta {A} ai marziani con una pacca sulla schiena, stile missione: schiena a ponte per un giorno."
    ],
    "male": [
     "L'astronauta regala ai marziani il biglietto di ritorno di {A}: «Ai miei tempi si restava»."
    ]
   }
  },
  "Idraulico Spaziale": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Da un tubo esce tutta l'aria: l'idraulico ci fa due giri di stoppa e il fischio smette. {A} festeggia.",
     "L'idraulico stura il tubo dell'aria, ne esce un biscotto: {A} respira e se lo mangia."
    ],
    "scappa": [
     "Sistemata l'aria, l'idraulico viene chiamato su Saturno per un lavandino: saluta {A} e sparisce."
    ],
    "ferito": [
     "L'idraulico apre il rubinetto sbagliato cercando l'aria e uno schizzo colpisce {A}: naso che cola."
    ],
    "male": [
     "L'idraulico smonta mezzo razzo per la perdita d'aria e dice «ripasso domani». {A} aspetta ancora."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno il bagno allagato: l'idraulico lo asciuga e {A} riceve un cesto di saponi.",
     "I marziani protestano per le gocce: l'idraulico stringe un dado e loro offrono il dolce a {A}."
    ],
    "scappa": [
     "I marziani hanno mille rubinetti che perdono. L'idraulico non ci crede, resta lì e lascia {A}."
    ],
    "ferito": [
     "L'idraulico gira la valvola davanti ai marziani e spruzza {A}: capelli alla Elvis."
    ],
    "male": [
     "L'idraulico fa un preventivo ai marziani e si paga col razzo: a {A} resta la ricevuta."
    ]
   }
  },
  "Meteorologa Marziana": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria cala e la meteorologa prevede una brezza dal cratere: apre la presa giusta e {A} respira.",
     "La meteorologa legge il barometro, sposta il filtro dalla parte del vento e {A} si sente in montagna."
    ],
    "scappa": [
     "La meteorologa ridà l'aria e insegue un tornado rosso interessantissimo: ciao {A}."
    ],
    "ferito": [
     "La meteorologa dà aria col ventilatore in modalità bufera e {A} rimane coi capelli a punta."
    ],
    "male": [
     "La meteorologa annuncia bufere per dieci anni e il decollo salta: {A} si compra le pantofole."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani chiedono il meteo di domani: la meteorologa ci azzecca e loro invitano {A} al picnic.",
     "La meteorologa avvisa i marziani di un temporale di sabbia: le portano una torta, e una anche a {A}."
    ],
    "scappa": [
     "I marziani le offrono il telegiornale della sera. La meteorologa accetta e lascia {A}."
    ],
    "ferito": [
     "La meteorologa soffia nel megafono «vento forte!» davanti ai marziani e nell'orecchio di {A}."
    ],
    "male": [
     "La meteorologa dice ai marziani che pioveranno meteore: restano tutti a casa, razzo di {A} compreso."
    ]
   }
  },
  "Chimica dell'Aria": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La testa è leggera: la chimica prepara aria fresca in un barattolo e {A} annusa limone.",
     "La chimica trova un tappo di muffa nel condotto dell'aria e a {A} passa il giramento di testa."
    ],
    "scappa": [
     "Rimessa l'aria, la chimica scopre un gas che ride: ridendo se ne va per il deserto, ciao {A}."
    ],
    "ferito": [
     "La chimica aggiunge troppo elio all'aria: {A} parla come un cartone animato tutto il giorno."
    ],
    "male": [
     "La chimica usa il carburante del razzo come ingrediente per l'aria: ne fa ottima, {A} non decolla."
    ]
   },
   "marziani": {
    "ok": [
     "Vengono i marziani con un odore strano: la chimica fa un profumo su misura e tutti fanno festa a {A}.",
     "La chimica prepara ai marziani una limonata che frizza: se ne vanno ridendo, invitando {A}."
    ],
    "scappa": [
     "I marziani le danno un laboratorio pieno di ampolle. La chimica chiude la porta dietro di sé. Addio {A}."
    ],
    "ferito": [
     "La chimica mostra ai marziani un esperimento in salotto: a {A} spariscono le sopracciglia."
    ],
    "male": [
     "La chimica brinda coi marziani con una bibita collosa: {A} si incolla alla loro poltrona. Si resta."
    ]
   }
  },
  "Computer di Bordo Parlante": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La ventola si ferma: il computer lo annuncia con voce calma, apre la riserva e {A} torna in forma.",
     "Il computer scopre un errore nel programma dell'aria, si riavvia e {A} respira. ¦ Buongiorno!"
    ],
    "scappa": [
     "Il computer ripara l'aria e si fa trasferire sul server dei marziani: «Ciao {A}», e spegne lo schermo."
    ],
    "ferito": [
     "Il computer conta i respiri ad altissima voce vicino a {A}: testa come un tamburo."
    ],
    "male": [
     "Il computer calcola che per risparmiare aria deve spegnere il razzo: {A} attende l'aggiornamento."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano i marziani e il computer li saluta in marziano: loro applaudono e {A} fa un figurone.",
     "I marziani vengono a lamentarsi: il computer legge il regolamento, dà loro ragione e invitano {A}."
    ],
    "scappa": [
     "I marziani chiedono un assistente di condominio. Il computer accetta e lascia {A} senza sveglia."
    ],
    "ferito": [
     "Il computer apre la porta ai marziani all'improvviso: {A} ci sbatte contro. ¦ «Errore mio.»"
    ],
    "male": [
     "Il computer legge ai marziani il diario di {A}: si offendono e bloccano il razzo."
    ]
   }
  },
  "Saldatore Subacqueo": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "L'aria scappa da una crepa: il saldatore la richiude col cannello, pinne ai piedi, e {A} respira.",
     "Il saldatore tira fuori le bombole da sub e le presta a {A}: aria fresca e un bel po' di bollicine."
    ],
    "scappa": [
     "Saldato il tubo, il saldatore fiuta un lago sotterraneo marziano: maschera e via, ciao {A}."
    ],
    "ferito": [
     "Il saldatore chiude la perdita d'aria con la fiamma a un centimetro da {A}: sopracciglia strinate."
    ],
    "male": [
     "Il saldatore salda il portellone del razzo per tenere dentro l'aria: {A} non ha più modo di partire."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno il serbatoio bucato: il saldatore lo aggiusta e {A} si gode i biscotti di riconoscenza.",
     "Alla porta i marziani: il saldatore fa un saluto da sub e loro ridono tanto che baciano {A}."
    ],
    "scappa": [
     "I marziani hanno un tubo dell'acqua lungo tutto il pianeta. Il saldatore resta a saldarlo, ciao {A}."
    ],
    "ferito": [
     "Il saldatore accende il cannello per far luce ai marziani e {A} si ritrova le sopracciglia arricciate."
    ],
    "male": [
     "Il saldatore regala ai marziani il razzo come boiler. Loro fanno docce calde, {A} resta qui."
    ]
   }
  },
  "Cane Astronauta": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Fiato corto: il cane scova la bombola sotto il letto, la trascina e {A} lo riempie di crocchette.",
     "Il cane tira via il suo osso dalla ventola dell'aria: le pale ripartono e {A} gli fa i grattini."
    ],
    "scappa": [
     "Il cane riattiva l'aria, poi fiuta un osso marziano dall'altra parte del cratere e non torna da {A}."
    ],
    "ferito": [
     "Vedendo il fiato corto, il cane rianima {A} a leccate: faccia appiccicosa e odore di crocchette."
    ],
    "male": [
     "Il cane scava in cerca d'aria e sbuca nel serbatoio del razzo: tutto vuoto, e {A} resta."
    ]
   },
   "marziani": {
    "ok": [
     "Alla porta i marziani: il cane scodinzola nella sua tutina, loro impazziscono e coccolano {A}.",
     "I marziani vengono a protestare per gli abbai. Il cane porge la zampa e si arrendono, {A} sorride."
    ],
    "scappa": [
     "La marziana del cratere ha la cuccia con il riscaldamento. Il cane si trasferisce, ciao {A}."
    ],
    "ferito": [
     "Il cane, per salutare i marziani, salta addosso a {A} e lo fa rotolare nella sabbia del corridoio."
    ],
    "male": [
     "Il cane sotterra il biglietto di ritorno di {A} nel giardino dei marziani: si aspetta il prossimo."
    ]
   }
  },
  "Esploratrice Polare": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria è rada: l'esploratrice monta una tenda con la bombola dentro e {A} si riprende.",
     "La testa gira: l'esploratrice insegna a {A} il respiro da alta montagna e si resiste benissimo."
    ],
    "scappa": [
     "L'esploratrice ridà aria e scopre il ghiaccio al polo di Marte: scarponi, e addio a {A}."
    ],
    "ferito": [
     "L'esploratrice apre una finestrella sotto zero per prendere aria: a {A} cresce un ghiacciolo sul naso."
    ],
    "male": [
     "L'esploratrice usa il carburante del razzo per la stufa della macchina dell'aria: {A} non parte più."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani tremano sulla porta: l'esploratrice offre coperte, si scaldano e invitano {A} a cena.",
     "L'esploratrice racconta ai marziani dei pinguini: rapiti, invitano {A} alla serata diapositive."
    ],
    "scappa": [
     "I marziani le chiedono di guidare una spedizione al polo. Parte con la slitta, ciao {A}."
    ],
    "ferito": [
     "L'esploratrice fa accomodare i marziani lasciando la porta spalancata: {A} si ghiaccia le orecchie."
    ],
    "male": [
     "L'esploratrice organizza coi marziani una spedizione col razzo, e il posto di {A} va agli sci."
    ]
   }
  },
  "Marziano Gentile": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Fiato corto: il marziano gentile va a casa e torna con una pianta che soffia aria. {A} ringrazia.",
     "Il marziano gentile conosce il segreto della macchina dell'aria: due colpetti e {A} ha l'aria di montagna."
    ],
    "scappa": [
     "Il marziano gentile ripara l'aria, poi torna dalla sua mamma marziana. Saluta {A} con tre antenne."
    ],
    "ferito": [
     "Il marziano gentile soffia aria con la sua antenna nell'orecchio di {A}: solletico che non passa."
    ],
    "male": [
     "Il marziano gentile chiede in cambio dell'aria il razzo, con un sorriso: {A} dice di sì e resta."
    ]
   },
   "marziani": {
    "ok": [
     "Alla porta ci sono i parenti del marziano gentile: pacche sulle spalle, e {A} è di famiglia.",
     "Il marziano gentile traduce le lamentele dei vicini in complimenti: {A} ringrazia e tutti a tavola."
    ],
    "scappa": [
     "I marziani in visita dicono che la nonna lo cerca: il marziano gentile torna a casa, ciao {A}."
    ],
    "ferito": [
     "Per salutare i suoi, il marziano gentile dà a {A} un bacio di benvenuto a ventosa: segno sulla fronte."
    ],
    "male": [
     "Il marziano gentile dice ai vicini che {A} vuole restare. Preparano una stanza e il razzo parte."
    ]
   }
  },
  "Vigile del Fuoco": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Fumo nel tubo dell'aria: il vigile del fuoco usa l'estintore e a {A} arriva profumo di pulito.",
     "Il vigile del fuoco porta {A} in spalla dove c'è aria buona: un respiro profondo e passa tutto."
    ],
    "scappa": [
     "Ridata l'aria, al vigile del fuoco squilla la campanella: un gatto su un albero a Giove. Ciao {A}."
    ],
    "ferito": [
     "Per far girare l'aria il vigile apre l'idrante: {A} fa una doccia in tuta, pure i calzini."
    ],
    "male": [
     "Il vigile dice che partire con quell'aria è pericoloso e sigilla il razzo: {A} aspetta l'ispezione."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno il gatto verde sul tetto. Il vigile lo fa scendere e {A} si prende un abbraccio.",
     "Bussano i marziani per il fumo: il vigile spiega che è solo l'arrosto, e invitano {A} a mangiarlo."
    ],
    "scappa": [
     "I marziani cercano un capo dei pompieri. Il vigile salta sul loro camion rosso e saluta {A}."
    ],
    "ferito": [
     "Il vigile suona la sirena per salutare i marziani: a {A} le orecchie fischiano per ore."
    ],
    "male": [
     "Il vigile multa il razzo come impianto non a norma davanti ai marziani: {A} aspetta il controllo."
    ]
   }
  },
  "Palombaro": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria manca: il palombaro collega il suo tubo da fondale alla stanza e {A} respira. ¦ Glu glu.",
     "Manca il fiato: il palombaro fa provare a {A} il suo casco di ottone, con la bombola piena. Che aria!"
    ],
    "scappa": [
     "Il palombaro ripara l'aria e sente di un oceano sotto la crosta di Marte: ciao {A}, si immerge."
    ],
    "ferito": [
     "Il palombaro offre a {A} il casco di ottone per respirare: non si sfila più per due giorni."
    ],
    "male": [
     "Il palombaro usa il razzo come campana da sub per l'aria: è perfetta, ma {A} non parte più."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano: il palombaro apre in scafandro e loro, ammirati, regalano a {A} una conchiglia.",
     "I marziani hanno perso un orecchino in una pozza: il palombaro lo ripesca e {A} riceve una perla."
    ],
    "scappa": [
     "I marziani hanno una piscina profonda chilometri. Il palombaro ci si tuffa e {A} vede solo bolle."
    ],
    "ferito": [
     "Il palombaro apre ai marziani con le scarpe di piombo e calpesta il piede di {A}."
    ],
    "male": [
     "Il palombaro regala ai marziani il carburante per il loro acquario. {A} resta a contare i pesci."
    ]
   }
  },
  "Controllore di Volo": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La testa gira: il controllore detta in cuffia quale valvola aprire e {A} esegue. Ricevuto!",
     "Il controllore ferma la procedura sbagliata dell'aria con un «negativo!», corregge e {A} respira."
    ],
    "scappa": [
     "Riparata l'aria, il controllore capta un volo senza guida su Venere. Cuffia in testa, ciao {A}."
    ],
    "ferito": [
     "Il controllore grida «aria in arrivo!» direttamente in cuffia a {A}: orecchio a trombetta."
    ],
    "male": [
     "Il controllore annulla il decollo per scarsità d'aria e riprogramma tra quattro anni: {A} aspetta."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani parcheggiano l'astronave sul tetto: il controllore la fa atterrare e {A} applaude.",
     "I marziani protestano per il rumore: il controllore dà a tutti un turno di parola e {A} fa pace."
    ],
    "scappa": [
     "I marziani non hanno torre di controllo e si scontrano sempre. Il controllore resta, ciao {A}."
    ],
    "ferito": [
     "Il controllore sventola le palette ai marziani e ne sbatte una sul naso di {A}."
    ],
    "male": [
     "Il controllore dà ai marziani la precedenza al decollo: {A} ha il numero quattromila e resta in coda."
    ]
   }
  },
  "Interprete di Alieni": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria fa bip: l'interprete capisce che ha sete e {A} le versa un bicchiere d'acqua. Riparte.",
     "L'interprete chiede aria in marziano al cratere accanto: arrivano tre bombole e {A} respira."
    ],
    "scappa": [
     "L'interprete ripara l'aria e sente una lingua nuova nel deserto: la insegue e saluta {A}."
    ],
    "ferito": [
     "L'interprete imita il bip d'allarme nell'orecchio di {A}: fischia tutto fino a domani."
    ],
    "male": [
     "L'interprete chiede aria ai marziani e per sbaglio baratta il razzo: {A} resta."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta hanno l'aria offesa. L'interprete spiega l'equivoco e tutti brindano con {A}.",
     "Bussano i marziani con un invito in bip: l'interprete traduce «cena», e {A} va a tavola."
    ],
    "scappa": [
     "I marziani le offrono un posto fisso come traduttrice. L'interprete accetta e saluta {A}."
    ],
    "ferito": [
     "L'interprete dice ai marziani che {A} adora il loro formaggio: per cortesia, mal di pancia."
    ],
    "male": [
     "L'interprete confonde «ciao» con «restiamo»: i marziani preparano a {A} una cameretta per anni."
    ]
   }
  },
  "Dentista": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria manca: il dentista ha l'aspiratore e il soffietto, li gira al contrario e {A} respira.",
     "La testa gira: il dentista controlla la maschera, trova il tubicino piegato e lo raddrizza a {A}."
    ],
    "scappa": [
     "Rimessa l'aria, il dentista scopre che i marziani hanno cento denti a testa: corre da loro, ciao {A}."
    ],
    "ferito": [
     "Il dentista usa il getto d'aria del trapano per dare ossigeno: a {A} la bocca resta storta."
    ],
    "male": [
     "Il dentista monta la sua poltrona sul razzo, dove c'era il sedile di {A}. Parte solo la poltrona."
    ]
   },
   "marziani": {
    "ok": [
     "Un marziano ha mal di dente alla porta: il dentista glielo cura e {A} riceve un cesto di frutta.",
     "I marziani vengono a protestare, il dentista offre un controllo gratis e scappano salutando {A}."
    ],
    "scappa": [
     "I marziani non hanno mai visto uno spazzolino: il dentista apre uno studio al cratere, ciao {A}."
    ],
    "ferito": [
     "Il dentista fa dimostrazione ai marziani sulla bocca di {A}: l'anestesia dura tutta la sera."
    ],
    "male": [
     "Il dentista cambia il biglietto di ritorno di {A} con un trapano marziano. Bel trapano, si resta."
    ]
   }
  },
  "Cuoco della Mensa": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "L'aria puzza di cavolo: il cuoco toglie il pentolone dal condotto e {A} si gode il profumo di pulito.",
     "Il cuoco sventola l'aria con un coperchio grande come uno scudo: {A} respira e ha pure fame."
    ],
    "scappa": [
     "Ridata l'aria, il cuoco va a gestire la mensa dei marziani, che mangiano tre volte al giorno. Ciao {A}."
    ],
    "ferito": [
     "Il cuoco soffia farina nel condotto cercando aria: {A} esce con la faccia bianca e starnutisce."
    ],
    "male": [
     "Il cuoco trasforma il razzo in forno per scaldare l'aria: ottime lasagne, {A} non parte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta a ora di pranzo: il cuoco serve il purè a tutti e {A} riceve un applauso.",
     "Bussano i marziani per l'odore: il cuoco distribuisce porzioni extra, e {A} fa amicizia."
    ],
    "scappa": [
     "I marziani adorano la minestra del cuoco e lo portano via in trionfo. {A} resta col mestolo."
    ],
    "ferito": [
     "Il cuoco lancia un mestolo di sugo verso i marziani e macchia la faccia di {A}."
    ],
    "male": [
     "Il cuoco promette ai marziani la mensa per cinque anni e ci mette anche {A} a sbucciare patate."
    ]
   }
  },
  "Portiere di Notte": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria cala nel buio: il portiere di notte ha le chiavi di tutto, apre la riserva e {A} gli dà la mancia.",
     "Il portiere di notte fa il giro, trova una finestrella dell'aria chiusa a doppia mandata e la apre per {A}."
    ],
    "scappa": [
     "Il portiere riapre l'aria e riceve una proposta di turno di giorno su Europa: chiavi a {A} e ciao."
    ],
    "ferito": [
     "Il portiere apre la porta dell'aria con un colpo secco: il pomello finisce sul gomito di {A}."
    ],
    "male": [
     "Il portiere di notte chiude a chiave il vano del razzo e dorme: {A} aspetta che si svegli. Anni."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano i marziani a notte fonda: il portiere li accoglie sottovoce e {A} continua a dormire.",
     "I marziani hanno smarrito le chiavi. Il portiere ne ha un mazzo, apre e loro portano dolci a {A}."
    ],
    "scappa": [
     "I marziani hanno un palazzo senza portiere. Lui prende la sedia e lascia la guardiola. Ciao {A}."
    ],
    "ferito": [
     "Il portiere suona il campanello di allarme quando arrivano i marziani: {A} cade dal letto."
    ],
    "male": [
     "Il portiere affida ai marziani le chiavi del razzo per la notte: partono loro e {A} resta a terra."
    ]
   }
  },
  "Bibliotecaria": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria è ferma: la bibliotecaria trova il manuale, legge «premere qui» e salva {A}.",
     "La bibliotecaria sventola un'enciclopedia davanti al filtro e l'aria torna: {A} respira in silenzio."
    ],
    "scappa": [
     "Riparata l'aria, la bibliotecaria trova una biblioteca marziana da riordinare: ciao {A}, e shhh."
    ],
    "ferito": [
     "La bibliotecaria cerca il manuale dell'aria e il dizionario casca sul piede di {A}: zoppica."
    ],
    "male": [
     "La bibliotecaria dice che si parte solo dopo aver restituito il libro sull'aria. {A} non lo trova."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani chiedono un libro in prestito: la bibliotecaria li accontenta e {A} fa bella figura.",
     "I marziani fanno baccano alla porta. La bibliotecaria dice «shhh», tutti zitti: {A} ringrazia."
    ],
    "scappa": [
     "I marziani hanno mille romanzi senza scaffale. La bibliotecaria entra e non esce più. Ciao {A}."
    ],
    "ferito": [
     "La bibliotecaria porge l'atlante ai marziani con troppo slancio e colpisce {A} sul mento."
    ],
    "male": [
     "La bibliotecaria presta ai marziani il manuale del razzo, con dieci anni di prestito. {A} attende."
    ]
   }
  },
  "Veterinaria": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La testa gira: la veterinaria dà a {A} la bombola d'aria che usa per i cagnolini. Funziona.",
     "La veterinaria trova un topolino nel filtro dell'aria, lo mette al sicuro e {A} torna in forma."
    ],
    "scappa": [
     "Sistemata l'aria, la veterinaria sente di un drago marziano con la tosse e va. Ciao {A}."
    ],
    "ferito": [
     "La veterinaria visita il fiato di {A} come a un gatto, con una pacca: resta il singhiozzo."
    ],
    "male": [
     "La veterinaria mette {A} in degenza per l'aria cattiva: tre anni di collare e niente razzo."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani portano una creatura con sette zampe: la veterinaria la cura e {A} riceve un regalo.",
     "Bussano i marziani col cucciolo smarrito. La veterinaria lo ritrova e {A} si prende mille baci."
    ],
    "scappa": [
     "I marziani hanno uno zoo intero senza dottore. La veterinaria parte col camice, ciao {A}."
    ],
    "ferito": [
     "La veterinaria fa vedere ai marziani come si fa una puntura, usando il braccio di {A}: che livido."
    ],
    "male": [
     "La veterinaria dà un posto sul razzo al cucciolo dei marziani: è quello di {A}, che aspetta."
    ]
   }
  },
  "Sarta": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria scappa da uno strappo nel telo della base: la sarta lo cuce al volo e {A} applaude.",
     "La sarta ricuce il tubo dell'aria con un punto a zig zag e {A} si gode il fresco."
    ],
    "scappa": [
     "La sarta tappa la perdita, poi va a vestire la marziana con sette maniche. {A} resta senza orlo."
    ],
    "ferito": [
     "La sarta rammenda il tubo dell'aria senza guardare e cuce anche la manica di {A} al tavolo."
    ],
    "male": [
     "La sarta usa la tela del razzo per fare una maschera d'aria su misura: bellissima, {A} non parte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno le tute con sei maniche scucite: la sarta le sistema e {A} riceve applausi.",
     "Bussano i marziani e la sarta regala a tutti un grembiulino: contentissimi, riempiono di dolci {A}."
    ],
    "scappa": [
     "I marziani non hanno nessuno che faccia gli orli. La sarta si trasferisce, ciao {A}."
    ],
    "ferito": [
     "La sarta prende le misure ai marziani e con uno spillo punge {A} sul naso."
    ],
    "male": [
     "La sarta cuce ai marziani abiti di gala col paracadute di {A}: senza quello non si rientra."
    ]
   }
  },
  "Camionista": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La testa gira: il camionista attacca il compressore alle bombole e {A} si riprende di botto.",
     "La stanza sa di chiuso: il camionista apre la sua cabina al profumo di pino e {A} rinasce."
    ],
    "scappa": [
     "Ripresa l'aria, il camionista carica il rimorchio e parte per consegnare su Giove. Clacson per {A}."
    ],
    "ferito": [
     "Il camionista suona il clacson per far girare l'aria: {A} sente il «pii» per tutto il giorno."
    ],
    "male": [
     "Il camionista fa il pieno al camion col carburante del razzo: {A} saluta il decollo."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno la roulotte impantanata: il camionista la traina e {A} riceve un panino gigante.",
     "Bussano i marziani per il motore acceso. Il camionista spegne e offre caffè, {A} fa pace con tutti."
    ],
    "scappa": [
     "I marziani cercano chi porti le loro angurie verdi. Il camionista accetta e saluta {A}."
    ],
    "ferito": [
     "Il camionista fa retromarcia per salutare i marziani e passa sul piede di {A}: zoppica."
    ],
    "male": [
     "Il camionista lascia il razzo ai marziani in cambio di un rimorchio. {A} resta a guardarlo."
    ]
   }
  },
  "Gommista": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La testa gira: il gommista gonfia la stanza con le bombole di riserva e a {A} tornano le guance rosa.",
     "Il gommista trova il buco dell'aria con l'acqua saponata, ci mette una toppa e {A} respira."
    ],
    "scappa": [
     "Riparata l'aria, il gommista viene chiamato per una gomma spaziale: cric in spalla, ciao {A}."
    ],
    "ferito": [
     "Il gommista gonfia la tuta di {A} a tre atmosfere: cammina come un palloncino."
    ],
    "male": [
     "Il gommista cambia il portellone del razzo con una gomma per tenere l'aria: {A} non parte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta con la ruota sgonfia: il gommista la rimette a nuovo e {A} riceve il grazie.",
     "Il gommista cambia le gomme al monociclo dei marziani: se ne vanno felici, salutando {A}."
    ],
    "scappa": [
     "I marziani hanno tutte le ruote quadrate. Il gommista vede il lavoro della vita e lascia {A}."
    ],
    "ferito": [
     "Il gommista lancia un copertone per stupire i marziani e travolge {A}: ginocchio a pallone."
    ],
    "male": [
     "Il gommista scambia il razzo con le gomme d'oro dei marziani: {A} ha quattro ruote e resta su Marte."
    ]
   }
  },
  "Fotografo": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La testa gira: il fotografo fa fare a {A} un bel respiro lento «e fermi!», e passa tutto.",
     "Il fotografo usa il ventilatore da set: capelli al vento e {A} respira meglio che mai."
    ],
    "scappa": [
     "Ridata l'aria, il fotografo scopre il tramonto blu e parte per fare l'album di Marte, ciao {A}."
    ],
    "ferito": [
     "Il fotografo scatta col flash sul viso di {A} mentre manca l'aria: macchie verdi per ore."
    ],
    "male": [
     "Il fotografo vuole lo scatto del decollo perfetto, il razzo se ne va: {A} resta in posa."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta vogliono la foto di famiglia: il fotografo li mette in posa e {A} sorride.",
     "Bussano i marziani, il fotografo li ritrae con le antenne belle dritte: portano dolci per {A}."
    ],
    "scappa": [
     "I marziani gli commissionano duemila fototessere. Il fotografo resta lì col cavalletto. Ciao {A}."
    ],
    "ferito": [
     "Il fotografo arretra per inquadrare i marziani e pesta il piede di {A}."
    ],
    "male": [
     "Il fotografo vende il biglietto di ritorno di {A} per un obiettivo nuovo: si resta in posa."
    ]
   }
  },
  "Animatore del Villaggio": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La testa è leggera: l'animatore propone il gioco del respiro lento, chi ride perde, e {A} resiste.",
     "L'animatore fa un trenino davanti alla ventola, pesta il tasto giusto e {A} fa l'ultimo vagone."
    ],
    "scappa": [
     "Fatta tornare l'aria, l'animatore va a fare il villaggio vacanze dei marziani: ciao {A}, baby dance!"
    ],
    "ferito": [
     "L'animatore obbliga {A} a gridare «aria!» in coro: la voce se ne va per due giorni."
    ],
    "male": [
     "L'animatore organizza un torneo di apnea con finale tra quattro anni: {A} è in gara e il razzo va."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta protestano: l'animatore li coinvolge nella gara di bocce e invitano {A}.",
     "Bussano i marziani, l'animatore li fa fare la macarena: a fine canzone abbracciano {A}."
    ],
    "scappa": [
     "I marziani in vacanza vogliono l'animatore tutta l'estate, che lassù dura tre anni. Ciao {A}."
    ],
    "ferito": [
     "L'animatore accoglie i marziani con un gavettone e centra la faccia di {A}."
    ],
    "male": [
     "L'animatore firma coi marziani una tournée di vent'anni col razzo come palco. {A} fa la spalla."
    ]
   }
  },
  "Elettrauto": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "L'aria si ferma: l'elettrauto collega la batteria del rover alla ventola e {A} respira.",
     "L'elettrauto attacca due morsetti alla macchina dell'aria: una scintilla e {A} torna a respirare."
    ],
    "scappa": [
     "Ripartita l'aria, l'elettrauto trova mille rover marziani con la batteria a terra. Ciao {A}."
    ],
    "ferito": [
     "L'elettrauto attacca i cavi alla ventola al contrario: {A} ha i capelli dritti e il naso blu."
    ],
    "male": [
     "L'elettrauto stacca la batteria del razzo per la ventola dell'aria: {A} non parte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano con l'astronave in panne: l'elettrauto la riaccende e {A} riceve un cesto di dolci.",
     "L'elettrauto ripara il campanello dei marziani: suona che è una meraviglia e {A} riceve dolcetti."
    ],
    "scappa": [
     "I marziani hanno fari rotti su tutte le astronavi. L'elettrauto si trasferisce e saluta {A}."
    ],
    "ferito": [
     "L'elettrauto fa vedere ai marziani una scintilla e {A} la prende sul ditone."
    ],
    "male": [
     "L'elettrauto presta ai marziani l'accensione del razzo e se la tengono. {A} aspetta."
    ]
   }
  },
  "Bagnino": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "{A} ansima: il bagnino arriva di corsa col salvagente, fa la respirazione da manuale e passa tutto.",
     "Il bagnino soffia nel filtro dell'aria come in una ciambella, esce la sabbia e {A} si rianima."
    ],
    "scappa": [
     "Ridata l'aria, il bagnino viene assunto alla piscina dei marziani: fischietto, ciabatte e ciao {A}."
    ],
    "ferito": [
     "Il bagnino gonfia il canotto con l'aria della stanza, accanto a {A}: testa che gira."
    ],
    "male": [
     "Il bagnino issa bandiera rossa: con quest'aria non si parte. {A} aspetta che cambi colore."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno il figlio che non sa nuotare. Il bagnino gli insegna e {A} riceve un cesto di dolci.",
     "Bussano i marziani: il bagnino presta a tutti la crema solare, e se ne vanno salutando {A}."
    ],
    "scappa": [
     "I marziani hanno un lago senza salvataggio. Il bagnino si siede sulla torretta e saluta {A}."
    ],
    "ferito": [
     "Il bagnino lancia il salvagente ai marziani e colpisce {A} in testa."
    ],
    "male": [
     "Il bagnino vende il razzo per un ombrellone firmato: {A} si mette in costume e aspetta."
    ]
   }
  },
  "Psicologa": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Manca l'aria e sale l'ansia: la psicologa fa stendere {A}, «conta con me», e il respiro torna.",
     "La psicologa chiede alla macchina dell'aria «che cosa senti?», scopre un calzino e {A} festeggia."
    ],
    "scappa": [
     "Ridata l'aria, la psicologa fa terapia di coppia ai marziani: dura da anni. Ciao {A}."
    ],
    "ferito": [
     "La psicologa fa respirare {A} così piano che si addormenta in piedi e si fa un bernoccolo."
    ],
    "male": [
     "La psicologa dice che {A} deve elaborare il volo prima di partire: tre anni di sedute."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani litigano alla porta: la psicologa li fa parlare, fanno pace e ringraziano {A}.",
     "I marziani vengono a protestare: la psicologa chiede «e come vi fa sentire?», piangono e abbracciano {A}."
    ],
    "scappa": [
     "I marziani hanno problemi con la loro ombra. La psicologa apre lo studio al cratere, ciao {A}."
    ],
    "ferito": [
     "La psicologa fa sdraiare i marziani sul divano dove c'era {A}, che finisce schiacciato."
    ],
    "male": [
     "La psicologa scrive che per {A} è meglio restare un anno a riflettere. I marziani approvano."
    ]
   }
  },
  "Avvocata": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria non parte più: l'avvocata trova la garanzia e {A} ne riceve una nuova in giornata.",
     "L'avvocata intima alla macchina dell'aria di ripartire entro dieci secondi: riparte e {A} respira."
    ],
    "scappa": [
     "Riavuta l'aria, l'avvocata fiuta una causa di confine tra crateri: valigetta, ciao {A}."
    ],
    "ferito": [
     "Per una bombola d'aria l'avvocata fa firmare a {A} duecento fogli: crampo alla mano."
    ],
    "male": [
     "L'avvocata fa causa al fornitore dell'aria: il razzo è sotto sequestro, {A} aspetta la sentenza."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani minacciano denuncia per il rumore: l'avvocata trova un cavillo e invitano {A} a cena.",
     "Alla porta i marziani col regolamento: l'avvocata lo legge meglio di loro e {A} ha ragione."
    ],
    "scappa": [
     "I marziani hanno cause da mille anni. L'avvocata si trasferisce in tribunale, ciao {A}."
    ],
    "ferito": [
     "L'avvocata sventola i fogli ai marziani e il fermacarte cade sul piede di {A}."
    ],
    "male": [
     "L'avvocata perde la causa coi marziani: la pena è tre anni di permanenza per {A}."
    ]
   }
  },
  "Autista di Autobus": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria viene meno: l'autista apre il bus pieno di aria di capolinea e {A} fa un respirone da viaggio.",
     "L'autista soffia l'aria compressa del freno nel tubo intasato, «psss», e {A} torna in forma."
    ],
    "scappa": [
     "Ridata l'aria, l'autista riparte per il giro dei crateri: la corsa non ha ritorno, ciao {A}."
    ],
    "ferito": [
     "L'autista frena di botto per aprire la riserva d'aria: {A} finisce col naso sul vetro."
    ],
    "male": [
     "L'autista porta {A} a prendere aria e rompe il bus: il prossimo passa tra quattro anni."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani vogliono un passaggio per la festa: l'autista li porta, e {A} canta in fondo.",
     "Bussano i marziani per il parcheggio del bus. L'autista lo sposta e {A} riceve un fiore."
    ],
    "scappa": [
     "I marziani cercano un autista per la linea 7. Lui sale al volante e saluta {A} con la mano."
    ],
    "ferito": [
     "L'autista chiude le porte mentre entrano i marziani e prende {A} nel mezzo."
    ],
    "male": [
     "L'autista regala ai marziani i biglietti di ritorno come gadget, anche quello di {A}."
    ]
   }
  },
  "Pizzaiolo": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La testa gira: il pizzaiolo sventola l'impasto davanti alla bombola e a {A} arriva aria al basilico.",
     "Il pizzaiolo libera il condotto con la pala del forno e {A} si gode una ventata alla pizza."
    ],
    "scappa": [
     "Ripresa l'aria, il pizzaiolo apre un forno a legna al cratere dei marziani e di {A} non sa più nulla."
    ],
    "ferito": [
     "Il pizzaiolo cerca aria col forno aperto: {A} si scotta il ciuffo e sa di mozzarella."
    ],
    "male": [
     "Il pizzaiolo usa il carburante del razzo per il forno: {A} ha una margherita e nessun decollo."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta chiedono una pizza: il pizzaiolo la sforna e {A} si fa un nome nel cratere.",
     "I marziani protestano per il fumo, ma assaggiano una fetta e tornano con dei regali per {A}."
    ],
    "scappa": [
     "I marziani vogliono la pizza tutte le sere. Il pizzaiolo si mette il grembiule là. Ciao {A}."
    ],
    "ferito": [
     "Il pizzaiolo lancia l'impasto per stupire i marziani, e atterra sulla faccia di {A}: appiccicata."
    ],
    "male": [
     "Il pizzaiolo baratta il razzo con una farina speciale dei marziani: {A} mangia e aspetta."
    ]
   }
  },
  "Arredatrice": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Sa di chiuso: l'arredatrice sposta l'armadio che tappava la presa dell'aria e {A} si gode il fresco.",
     "L'arredatrice mette una felce nell'angolo giusto e una ventola in più: {A} respira in stile."
    ],
    "scappa": [
     "Sistemata l'aria, l'arredatrice vede le case marziane senza tende: corre ad arredarle, ciao {A}."
    ],
    "ferito": [
     "L'arredatrice sposta il divano per liberare la presa d'aria e lo mette sul piede di {A}."
    ],
    "male": [
     "L'arredatrice trasforma il razzo in salotto per dare aria alla stanza: {A} non parte più."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano i marziani e restano incantati dal salotto: l'arredatrice li consiglia e {A} fa colpo.",
     "I marziani in visita: l'arredatrice mette tre cuscini e candeline, e {A} fa un figurone."
    ],
    "scappa": [
     "I marziani le danno carta bianca su tutto il quartiere. L'arredatrice sparisce. Ciao {A}."
    ],
    "ferito": [
     "L'arredatrice appende un quadro per i marziani e il chiodo finisce sul pollice di {A}."
    ],
    "male": [
     "L'arredatrice baratta il razzo per un lampadario marziano: {A} resta ad ammirarlo per anni."
    ]
   }
  },
  "La Suocera": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La suocera dice «qui ci vuole aria» e va lei a chiedere una bombola: tornano in due e {A} festeggia.",
     "La suocera guarda la macchina dell'aria con quello sguardo: la macchina riparte e {A} respira."
    ],
    "scappa": [
     "La suocera rimette l'aria, poi va a stare dai marziani perché li trova educati. Addio {A}."
    ],
    "ferito": [
     "La suocera spruzza il deodorante per dare aria: {A} tossisce profumo alla lavanda."
    ],
    "male": [
     "La suocera chiude il razzo perché «fa corrente», non lo riapre: {A} aspetta la prossima."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani in visita: la suocera dà loro lezioni di pulizia e restano così grati da ringraziare {A}.",
     "La suocera dice ai marziani «mettete le pattine» ed eseguono: {A} non ha mai visto tanta pace."
    ],
    "scappa": [
     "I marziani la nominano capo condominio. La suocera accetta raggiante e saluta {A}."
    ],
    "ferito": [
     "La suocera offre ai marziani una tisana bollente e la rovescia sul piede di {A}."
    ],
    "male": [
     "La suocera dice ai marziani che {A} non sa stare a tavola: tre anni di lezioni di galateo."
    ]
   }
  },
  "Il Turista in Ciabatte": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La testa gira: il turista gonfia la sua ciambella da mare con l'aria di scorta e {A} la usa come bombola.",
     "Il turista cerca il bagno, la sua ciabatta finisce sul tasto dell'aria e {A} torna in forma."
    ],
    "scappa": [
     "Riparata l'aria, il turista vede un tour gratis dei vulcani: macchina fotografica, ciao {A}."
    ],
    "ferito": [
     "Il turista sventola la sua guida per fare aria e prende {A} sul naso."
    ],
    "male": [
     "Il turista fa il selfie dal razzo e preme il pulsante: parte con le ciabatte, senza {A}."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta: il turista vuole la foto tutti insieme e {A} scatta, tra sorrisi e antenne.",
     "Il turista offre ai marziani calamite del frigo: entusiasti, portano a {A} un cesto di frutta."
    ],
    "scappa": [
     "I marziani organizzano gite in pullman. Il turista ci sale in ciabatte e saluta {A}."
    ],
    "ferito": [
     "Il turista apre ai marziani e inciampa nelle ciabatte proprio addosso a {A}."
    ],
    "male": [
     "Il turista scambia il biglietto di ritorno di {A} per un tour dei crateri che dura tre anni."
    ]
   }
  },
  "Il Pesce Rosso": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria finisce: {A} si mette calmo guardando il pesce rosso che fa bollicine e respira col suo ritmo.",
     "Il pesce rosso schizza fuori un sassolino dalla boccia, che colpisce il tasto: l'aria torna e {A} esulta."
    ],
    "scappa": [
     "Il pesce rosso, ridata l'aria, viene adottato da una vasca marziana a cinque stelle. {A} saluta."
    ],
    "ferito": [
     "{A} corre a salvare la boccia mentre manca l'aria e se la rovescia in testa: orecchie piene d'acqua."
    ],
    "male": [
     "{A} travasa il pesce nel serbatoio del razzo, più arioso: il pesce è felice, il razzo non parte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta non hanno mai visto un pesce rosso: incantati, portano un regalo a {A}.",
     "I marziani sbirciano nella boccia: il pesce fa una bolla a forma di cuore, loro lodano {A}."
    ],
    "scappa": [
     "I marziani hanno un lago per pesci. Il pesce rosso fa un salto di felicità e ci resta, addio {A}."
    ],
    "ferito": [
     "{A} mostra la boccia ai marziani e si bagna le ciabatte: scivolone sul corridoio."
    ],
    "male": [
     "I marziani fanno del pesce rosso il loro portafortuna e vogliono un badante: tocca a {A}."
    ]
   }
  },
  "Il Criceto": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria cala: il criceto si infila nel tubo, spinge fuori il sassolino con le guance e {A} respira.",
     "La ventola è ferma: il criceto la fa girare correndo sulla sua ruota e {A} sta benone. Che motore!"
    ],
    "scappa": [
     "Il criceto rimette in moto l'aria, poi scopre una colonia di criceti marziani. Zampetta via da {A}."
    ],
    "ferito": [
     "Il criceto si rifugia nel casco di {A} mentre manca l'aria: semi e solletico nel colletto."
    ],
    "male": [
     "Il criceto rosicchia i fili del razzo cercando aria fresca: {A} attende un anno di cavi nuovi."
    ]
   },
   "marziani": {
    "ok": [
     "Il criceto si riempie le guance coi biscottini dei marziani: tutti ridono e {A} fa amicizia.",
     "I marziani non hanno mai visto un criceto: fanno la fila per accarezzarlo e portano doni a {A}."
    ],
    "scappa": [
     "La marziana del cratere gli offre una ruota a tre piani. Il criceto si trasferisce, ciao {A}."
    ],
    "ferito": [
     "Il criceto scappa dalla porta aperta e {A} lo insegue dietro ai marziani: ginocchio sbucciato."
    ],
    "male": [
     "Il criceto morde l'antenna al capo dei marziani: punizione, {A} lava i vetri per tre anni."
    ]
   }
  },
  "Il Bambino dei Perché": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Il bambino chiede «perché la spina è staccata?»: {A} la riattacca e la ventola riparte subito.",
     "«Perché quel tubo è annodato?», dice il bambino. Basta scioglierlo e {A} respira."
    ],
    "scappa": [
     "Il bambino fa ripartire l'aria, poi va a chiedere «perché?» ai marziani e resta là. Ciao {A}."
    ],
    "ferito": [
     "Il bambino chiede «perché l'aria?» mille volte di fila: a {A} viene un mal di testa a cerchio."
    ],
    "male": [
     "Il bambino chiede «cosa succede se premo?», preme il pulsante del razzo: parte con lui, non con {A}."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta: il bambino fa domande a raffica, lusingati loro rispondono e offrono dolci a {A}.",
     "«Perché siete verdi?», e i marziani ridono tantissimo: diventano amici di {A}."
    ],
    "scappa": [
     "I marziani adorano le domande: lo prendono come insegnante, lui saluta {A} con un ultimo perché."
    ],
    "ferito": [
     "Il bambino chiede ai marziani di saltare con lui e atterra sul piede di {A}."
    ],
    "male": [
     "«Perché non restate tutti a vivere qui?», chiede il bambino. I marziani prendono nota, {A} resta."
    ]
   }
  },
  "Il Signore col Mal d'Auto": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Il signore col mal d'auto cerca un finestrino, gira la valvola di riserva e {A} si riprende.",
     "Il signore tira fuori dalla valigia la bombola che porta contro la nausea, e {A} ringrazia."
    ],
    "scappa": [
     "Il signore ridà l'aria e scopre che qui nulla si muove: resta a vivere in un cratere fermo. Ciao {A}."
    ],
    "ferito": [
     "Il signore col mal d'auto attacca il ventilatore girevole: viene la nausea anche a {A}."
    ],
    "male": [
     "Il signore non vuole curve e sfila i comandi al razzo «per sicurezza»: {A} non parte più."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani chiedono come si cura il mal d'astronave: il signore lo sa e loro portano doni a {A}.",
     "I marziani protestano, il signore diventa verde come loro: si commuovono e abbracciano {A}."
    ],
    "scappa": [
     "I marziani vanno solo a piedi: il signore, felice, si trasferisce nel loro villaggio. Ciao {A}."
    ],
    "ferito": [
     "Il signore si sente male davanti ai marziani e usa il casco di {A} come sacchetto: odoraccio fino a sera."
    ],
    "male": [
     "Il signore annuncia ai marziani che non parte, la nausea è troppa: {A} resta a fargli compagnia."
    ]
   }
  },
  "L'Amico del Calcetto": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La testa gira: l'amico del calcetto presta a {A} lo spray del fiato che tiene nel borsone.",
     "L'amico del calcetto tira in porta la macchina dell'aria: si sblocca e {A} grida «gol!»."
    ],
    "scappa": [
     "Riparata l'aria, l'amico sente che i marziani cercano un portiere: parte coi guanti, ciao {A}."
    ],
    "ferito": [
     "L'amico del calcetto fa un rinvio per muovere l'aria e centra la pancia di {A}."
    ],
    "male": [
     "L'amico del calcetto tira una rovesciata e sfonda il portellone del razzo: {A} aspetta."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta: l'amico propone una partitella, perde apposta e tornano a festeggiare {A}.",
     "I marziani litigano per i confini dell'orto, l'amico fa da arbitro e tutti ringraziano {A}."
    ],
    "scappa": [
     "I marziani hanno un campionato senza centravanti. L'amico firma, saluta {A} e va ad allenarsi."
    ],
    "ferito": [
     "L'amico palleggia davanti ai marziani e spara una pallonata sul naso di {A}."
    ],
    "male": [
     "L'amico scommette col capo dei marziani e perde: in palio il biglietto di {A}. Ritorno a data ignota."
    ]
   }
  },
  "La Gallina": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "L'aria finisce: la gallina in tutina becca il chicco incastrato nel filtro e {A} respira.",
     "La gallina si accovaccia sul tasto di riserva dell'aria, come sulle uova: {A} fa coccodè dalla gioia."
    ],
    "scappa": [
     "La gallina rimette l'aria e va al pollaio dei marziani, che ha il riscaldamento. {A} saluta."
    ],
    "ferito": [
     "La gallina vola in faccia a {A} mentre manca l'aria: piume nel naso e starnuti."
    ],
    "male": [
     "La gallina fa l'uovo nel motore del razzo cercando un posto tiepido: {A} aspetta che si schiuda."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta: la gallina regala loro un uovo caldo. Mai visto niente di simile, lodano {A}.",
     "I marziani vengono a protestare, la gallina fa coccodè e loro imitano: si ride insieme a {A}."
    ],
    "scappa": [
     "La marziana del cratere porta la gallina a casa sua, con il nido in velluto. {A} agita il casco."
    ],
    "ferito": [
     "La gallina scappa tra le antenne dei marziani: {A} la rincorre e sbatte la testa."
    ],
    "male": [
     "I marziani si innamorano delle uova e fanno di {A} il custode del pollaio per cinque anni."
    ]
   }
  },
  "L'Amministratore di Condominio": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria si ferma: l'amministratore chiama il tecnico d'urgenza, a rate, e {A} si riprende.",
     "L'amministratore ha le chiavi del locale caldaia dell'aria: lo apre, soffia la polvere, {A} respira."
    ],
    "scappa": [
     "Riparata l'aria, l'amministratore viene eletto dai marziani per gestire tutto il cratere. Ciao {A}."
    ],
    "ferito": [
     "L'amministratore spiega per ore le spese dell'aria: a {A} le orecchie diventano rosse."
    ],
    "male": [
     "L'amministratore mette i soldi del razzo nelle spese straordinarie dell'aria: {A} non parte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno sbagliato i conti del condominio: l'amministratore li rifà e loro premiano {A}.",
     "Bussano i marziani per il rumore: l'amministratore cita il regolamento e si scusano con {A}."
    ],
    "scappa": [
     "I marziani non fanno riunione da secoli: l'amministratore va a mettere ordine e saluta {A}."
    ],
    "ferito": [
     "L'amministratore sbatte il verbale sul tavolo dei marziani, sopra il dito di {A}."
    ],
    "male": [
     "L'amministratore assegna a {A} le scale dei marziani da lavare per due anni: niente razzo."
    ]
   }
  },
  "Quello delle Barzellette": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La testa gira: il barzellettiere ne attacca una lunghissima e {A}, per ascoltare, consuma pochissimo.",
     "La macchina dell'aria è muta: il barzellettiere le racconta una freddura, lei sbuffa e riparte per {A}."
    ],
    "scappa": [
     "Aggiustata l'aria, il barzellettiere scopre che i marziani ridono di tutto: va in tournée. Ciao {A}."
    ],
    "ferito": [
     "Il barzellettiere fa ridere {A} col fiato corto: ne esce un singhiozzo che non passa più."
    ],
    "male": [
     "Il barzellettiere trattiene tutti con una storiella e il razzo parte: {A} ride, ma resta a terra."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno il muso lungo: il barzellettiere scherza sulle antenne, ridono e perdonano {A}.",
     "I marziani non avevano mai riso: il barzellettiere li piega in due e loro regalano frutta a {A}."
    ],
    "scappa": [
     "I marziani assumono il barzellettiere come ministro del buonumore: accetta e {A} lo saluta."
    ],
    "ferito": [
     "Il barzellettiere mostra ai marziani la caduta sulla buccia usando {A}: polso gonfio."
    ],
    "male": [
     "La battuta sui marziani non piace: tocca a {A} scusarsi, e le scuse ufficiali durano tre anni."
    ]
   }
  },
  "L'Adolescente con le Cuffie": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria cala: l'adolescente, senza togliere le cuffie, riattacca la spina. «Fatto». {A} respira.",
     "L'adolescente cerca un video su come riparare l'aria, lo copia alla lettera e {A} si rimette in forze."
    ],
    "scappa": [
     "L'adolescente rimette l'aria, scopre che i marziani hanno il wi-fi veloce e si trasferisce. Ciao {A}."
    ],
    "ferito": [
     "L'adolescente passa le cuffie a {A} per distrarsi: il volume al massimo, orecchie in fiamme."
    ],
    "male": [
     "L'adolescente scambia il carburante del razzo per la batteria del telefono: {A} aspetta."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta: l'adolescente condivide la playlist, ballano tutti e adorano {A}.",
     "I marziani non capiscono il tablet e l'adolescente lo sistema in due secondi: {A} si prende i grazie."
    ],
    "scappa": [
     "I marziani hanno una festa con musica fino all'alba. L'adolescente va e non torna più da {A}."
    ],
    "ferito": [
     "L'adolescente apre ai marziani senza guardare e la porta finisce sul naso di {A}."
    ],
    "male": [
     "«Tanto ci sono io», dice l'adolescente, si addormenta e il razzo parte senza {A}."
    ]
   }
  },
  "La Tartaruga": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria manca: la tartaruga arriva con calma al pulsante, ci si siede sopra e {A} respira. Finalmente.",
     "{A} copia il respiro lentissimo della tartaruga e l'aria basta finché qualcuno ripara il guasto."
    ],
    "scappa": [
     "La tartaruga ripara l'aria e parte per la base vicina: la si vede ancora all'orizzonte. Ciao {A}."
    ],
    "ferito": [
     "La tartaruga impiega un'ora a portare la bombola e {A}, trattenendo il fiato, si becca il singhiozzo."
    ],
    "male": [
     "La tartaruga doveva premere il tasto del decollo. Arriva tre giorni dopo: {A} aspetta."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta: la tartaruga fa un passo, uno solo, ed è così solenne che salutano {A}.",
     "I marziani aspettano che la tartaruga attraversi la stanza: finisce in amicizia e tè per {A}."
    ],
    "scappa": [
     "La marziana del cratere porta la tartaruga nel suo giardino. {A} fa in tempo a salutarla due volte."
    ],
    "ferito": [
     "{A} porta i marziani dalla tartaruga e inciampa nel suo guscio: capitombolo e sabbia nel naso."
    ],
    "male": [
     "I marziani vogliono che qualcuno porti la tartaruga a spasso: ci vorranno anni, tocca a {A}."
    ]
   }
  },
  "Il Critico Gastronomico": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria sa di chiuso: il critico lo nota, apre il filtro sporco, lo cambia e {A} respira.",
     "Il critico scova col naso un formaggio dimenticato nel filtro, lo toglie e {A} si riprende."
    ],
    "scappa": [
     "Sistemata l'aria, il critico scopre la cucina dei marziani e parte per la guida dei crateri. Ciao {A}."
    ],
    "ferito": [
     "Il critico sventola il menu per fare aria e punge {A} con la forchetta."
    ],
    "male": [
     "Il critico recensisce l'aria con una stella: il fornitore si offende e non torna. {A} aspetta."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani portano un piatto da assaggiare: il critico dà cinque stelle e festeggiano {A}.",
     "Bussano i marziani offesi: il critico elogia la loro zuppa e se ne vanno ringraziando {A}."
    ],
    "scappa": [
     "I marziani lo invitano a giudicare tutti i ristoranti del pianeta. Accetta e parte: ciao {A}."
    ],
    "ferito": [
     "Il critico serve l'assaggio dei marziani a {A}: la lingua diventa blu per due giorni."
    ],
    "male": [
     "Il critico stronca la torta dei marziani: per scusarsi {A} resta a lavare i loro piatti."
    ]
   }
  },
  "Il Mimo": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina è ferma: il mimo mima la leva giusta, {A} la tira e torna il soffio.",
     "Il mimo finge di tirare una fune e, per sbaglio, stacca il tappo dell'aria: {A} respira."
    ],
    "scappa": [
     "Ridata l'aria, il mimo entra nella sua scatola invisibile, cammina fino ai marziani e sparisce. Ciao {A}."
    ],
    "ferito": [
     "Il mimo mima una ventata d'aria in faccia a {A}, che ci crede e cade giù: ginocchio rosso."
    ],
    "male": [
     "Il mimo mima il decollo del razzo così bene che il razzo vero parte: {A} resta a guardare."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta non capiscono una parola: il mimo spiega tutto a gesti e applaudono {A}.",
     "Il mimo imita le antenne dei vicini e loro ridono tanto da portare un dolce a {A}."
    ],
    "scappa": [
     "I marziani comunicano solo a gesti: il mimo si sente a casa e lascia {A}."
    ],
    "ferito": [
     "Il mimo gesticola davanti ai marziani e ficca un dito nell'occhio di {A}."
    ],
    "male": [
     "Il mimo, col suo «sì» a gesti, accetta di restare coi marziani anche per {A}."
    ]
   }
  },
  "La Lumaca": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria cala: la lumaca lascia la scia sulla crepa del tubo, la sigilla e a {A} torna il sorriso.",
     "La lumaca si arrampica fino al tasto della ventola e, col suo tempo, ci arriva: {A} respira."
    ],
    "scappa": [
     "La lumaca ripara l'aria e parte verso un campo di insalata marziana. Arriverà domani. Ciao {A}."
    ],
    "ferito": [
     "La lumaca si attacca alla visiera di {A} in cerca d'aria: la scia resta per giorni."
    ],
    "male": [
     "La lumaca si infila nel pulsante del razzo e lo blocca: {A} aspetta che esca, con calma."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta trovano la lumaca bellissima: le fanno le foto e regalano a {A} una torta.",
     "La lumaca allunga le antenne e i marziani, con le loro, salutano: amicizia per {A}."
    ],
    "scappa": [
     "La marziana del cratere porta la lumaca in un orto fresco. {A} la saluta con un fazzoletto."
    ],
    "ferito": [
     "{A} segue la lumaca per presentarla ai marziani e scivola sulla scia: gomito ammaccato."
    ],
    "male": [
     "I marziani vogliono la lumaca come mascotte, ma solo se {A} resta a darle l'insalata."
    ]
   }
  },
  "La Capra": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Fiato corto: la capra mangia il foglio che tappava la presa dell'aria e si prende una grattatina da {A}.",
     "La capra dà una testata alla macchina dell'aria: quella riparte dallo spavento e {A} respira."
    ],
    "scappa": [
     "La capra, riattivata l'aria, vede le montagne rosse di Marte e si arrampica. {A} saluta col casco."
    ],
    "ferito": [
     "La capra dà un'incornata affettuosa a {A} mentre manca l'aria: pancia un po' indolenzita."
    ],
    "male": [
     "La capra mangia il manuale del razzo e la mappa: {A} non sa più come partire."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta chiedono latte: la capra, gentile, lo dà e invitano {A} a colazione.",
     "La capra fa «beee» ai vicini brontoloni: loro rispondono e fanno pace con {A}."
    ],
    "scappa": [
     "I marziani hanno un prato verde e grasso. La capra ci si butta e non si volta più verso {A}."
    ],
    "ferito": [
     "La capra si lancia a salutare i marziani e travolge {A}: ginocchio gonfio."
    ],
    "male": [
     "La capra mangia il tappeto ai marziani: per ripagarlo {A} la porta al pascolo per tre anni."
    ]
   }
  },
  "Razzo di Riserva": {
   "tag": "",
   "silenzio": {
    "ok": [
     "La Terra tace, così {A} accende le luci del razzo di riserva: un satellite le fotografa.",
     "{A} usa la radio nuova del razzo di riserva, ancora nel cellophane: la Terra risponde «vi sentiamo»."
    ],
    "perde": [
     "Per farsi vedere {A} accende i motori del razzo di riserva: il razzo decolla vuoto e addio."
    ],
    "ferito": [
     "Al buio {A} sale sul razzo di riserva per accendere il faro, scivola e ora ha il ginocchio che scricchiola."
    ],
    "male": [
     "La radio del razzo di riserva manda solo lo spot di chi l'ha venduto: {A} spegne e va a cena in base."
    ]
   },
   "partenza": {
    "ok": [
     "Prova generale: il razzo di riserva si alza di due metri e torna giù dritto. {A} segna un bel voto.",
     "Sotto il sedile del razzo di riserva {A} trova finalmente la chiave: il quadro si accende tutto. ¦ Era ora."
    ],
    "perde": [
     "Il razzo di riserva parte prima che {A} salga: resta una scia e il biglietto di garanzia."
    ],
    "ferito": [
     "Il portellone del razzo di riserva si chiude di scatto: {A} si ritrova con un naso a melanzana."
    ],
    "male": [
     "Il razzo di riserva era in offerta perché manca il motore: {A} si rimette le pantofole, per anni."
    ]
   },
   "finale": [
    "Il razzo di riserva parte al primo colpo, e nessuno ci credeva: {A} atterra nel parcheggio sotto casa.",
    "Col razzo di riserva {A} buca le nuvole e plana in un campo di girasoli. Terra, finalmente! ¦ Che profumo."
   ]
  },
  "Capsula di Emergenza": {
   "tag": "",
   "silenzio": {
    "ok": [
     "La capsula di emergenza ha un tasto rosso per chiamare: {A} lo preme e da Terra dicono «arriviamo».",
     "{A} accende il lampeggiante della capsula di emergenza: un astronomo lo nota e scrive all'Agenzia."
    ],
    "perde": [
     "{A} tiene acceso il faro della capsula di emergenza tutta la notte: va tutto in corto e la capsula brucia."
    ],
    "ferito": [
     "La sirena della capsula di emergenza parte mentre {A} ci sta dentro: orecchie che fischiano."
    ],
    "male": [
     "La capsula di emergenza manda l'SOS a un numero disattivato: {A} aspetterà la prossima missione."
    ]
   },
   "partenza": {
    "ok": [
     "{A} si allaccia nella capsula di emergenza per la prova: tutte le spie diventano verdi. Ci siamo quasi.",
     "Si apre il paracadute della capsula di emergenza: {A} lo ripiega perfetto, come un lenzuolo stirato."
    ],
    "perde": [
     "La capsula di emergenza rotola giù dal cratere durante la prova e si spacca in due. {A} saluta i pezzi."
    ],
    "ferito": [
     "{A} si infila nella capsula di emergenza da un metro quadro e ne esce col collo a punto di domanda."
    ],
    "male": [
     "La capsula di emergenza parte per sbaglio col solo trolley a bordo: {A} fa ciao ai propri vestiti."
    ]
   },
   "finale": [
    "{A} preme il bottone rosso: la capsula di emergenza fila sulla Terra e ammara in Sardegna. Casa!",
    "La capsula di emergenza ammara nel lago, due pescatori aprono lo sportello: {A} tocca terra, quella vera."
   ]
  },
  "Astronave dei Soccorsi": {
   "tag": "",
   "silenzio": {
    "ok": [
     "L'astronave dei soccorsi non risponde alla radio, ma {A} vede le sue luci: ha preso la strada giusta.",
     "Sul monitor compare l'astronave dei soccorsi con la scritta «stiamo arrivando»: {A} salta fino al soffitto."
    ],
    "perde": [
     "L'astronave dei soccorsi capisce «tutto a posto» invece di «aiuto» e {A} la vede girare e andarsene."
    ],
    "ferito": [
     "{A} guarda troppo a lungo il cielo in attesa dell'astronave dei soccorsi: ha il collo storto."
    ],
    "male": [
     "L'astronave dei soccorsi sbaglia pianeta e suona a Venere. {A} aspetta la prossima missione."
    ]
   },
   "partenza": {
    "ok": [
     "L'astronave dei soccorsi manda un drone avanti: lascia a {A} panini e l'orario di arrivo.",
     "{A} stende un lenzuolo come pista: l'astronave dei soccorsi lo vede dall'orbita e fa l'occhiolino coi fari."
    ],
    "perde": [
     "L'astronave dei soccorsi finisce la benzina a metà strada: {A} la vede tornare indietro a traino."
    ],
    "ferito": [
     "L'astronave dei soccorsi atterra in piena sabbia: {A} ne ha due chili nelle orecchie."
    ],
    "male": [
     "L'astronave dei soccorsi imbarca solo chi ha il modulo firmato. {A} non trova la penna: resta."
    ]
   },
   "finale": [
    "L'astronave dei soccorsi apre il portellone, c'è pure la merenda: {A} rientra sulla Terra tra gli applausi.",
    "Alla fine l'astronave dei soccorsi trova il cratere giusto: {A} sale a bordo e a cena è già a casa."
   ]
  },
  "Disco Volante Parcheggiato": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} suona il clacson spaziale del disco volante parcheggiato: la Terra risponde «basta, vi sentiamo!».",
     "{A} accende la radio del disco volante parcheggiato, prende una stazione della Terra e va in diretta."
    ],
    "perde": [
     "{A} tocca un tasto del disco volante parcheggiato: parte l'antifurto e il disco scappa via da solo."
    ],
    "ferito": [
     "Nel disco volante parcheggiato {A} prova il raggio traente su di sé e ha i capelli dritti."
    ],
    "male": [
     "Il disco volante parcheggiato ha le ganasce per 40.000 anni: {A} si cerca un'altra sistemazione qui."
    ]
   },
   "partenza": {
    "ok": [
     "Il disco volante parcheggiato si stacca di un palmo da terra: {A} non sapeva di saperlo guidare.",
     "{A} trova le istruzioni del disco volante parcheggiato e capisce le prime tre righe. Il motore fa le fusa."
    ],
    "perde": [
     "Il proprietario verde torna a riprendersi il disco volante parcheggiato. {A} fa ciao con la mano."
    ],
    "ferito": [
     "Il disco volante parcheggiato gira su se stesso come una giostra: {A} esce verde come un marziano."
    ],
    "male": [
     "Il disco volante parcheggiato vuole la patente marziana e il corso dura vent'anni: {A} resta su Marte."
    ]
   },
   "finale": [
    "Il disco volante parcheggiato riparte e {A} atterra in piazza, mentre il vigile fa largo. Terra!",
    "{A} trova la retromarcia del disco volante parcheggiato e finisce in giardino, a casa. Terra!"
   ]
  },
  "Vela Solare": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} usa la vela solare come specchio e manda i lampi: dalla Terra rispondono con un «ciao».",
     "Sul telo della vela solare {A} scrive HELP grande quanto un campo: un telescopio la legge benissimo."
    ],
    "perde": [
     "{A} apre la vela solare per farsi notare e il vento marziano se la porta via come un lenzuolo."
    ],
    "ferito": [
     "La vela solare rimanda il sole dritto in faccia a {A}: abbronzatura a forma di casco."
    ],
    "male": [
     "La vela solare manda i lampi a un sasso, che non avvisa nessuno: {A} rimette su il caffè e resta."
    ]
   },
   "partenza": {
    "ok": [
     "La vela solare si gonfia al primo raggio e solleva {A} di un metro. Un metro più vicino a casa!",
     "{A} stende la vela solare senza una piega: brilla tanto che i vicini chiedono gli occhiali."
    ],
    "perde": [
     "La vela solare si strappa su una roccia alla partenza e {A} la ricicla come tovaglia bucata."
    ],
    "ferito": [
     "Piegando la vela solare {A} si avvolge un dito nei cavi: ora è grosso come una salsiccia."
    ],
    "male": [
     "La vela solare va pianissimo: arrivo previsto nel 2090. {A} scende subito e torna in base a stendersi."
    ]
   },
   "finale": [
    "La vela solare prende il sole in pieno e porta {A} fino alla Terra senza un filo di benzina. A casa!",
    "Gonfia come un palloncino, la vela solare porta {A} sopra il mare di casa: atterraggio in spiaggia."
   ]
  },
  "Radio a Onde Lunghe": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "Con la radio a onde lunghe {A} trova un nonno di Cuneo che ascolta le stelle: avvisa lui l'Agenzia.",
     "La radio a onde lunghe trasmette la voce di {A} a tutta la Terra, in mezzo alle previsioni del tempo."
    ],
    "perde": [
     "{A} allunga l'antenna della radio a onde lunghe un po' troppo: si spezza e resta un fischio."
    ],
    "ferito": [
     "{A} urla nella radio a onde lunghe per ore e ora ha la voce di una cerniera arrugginita."
    ],
    "male": [
     "La radio a onde lunghe riceve solo partite vecchie e non trasmette: {A} resta lì a fare il tifo."
    ]
   },
   "partenza": {
    "ok": [
     "Con la radio a onde lunghe {A} prenota un passaggio: una nave da carico dice che passa giovedì.",
     "Alla radio a onde lunghe risponde una torre di controllo vera. {A} annota la frequenza sul muro."
    ],
    "perde": [
     "La radio a onde lunghe fa una fiammata blu durante la chiamata decisiva: {A} la seppellisce in cortile."
    ],
    "ferito": [
     "{A} tiene le cuffie della radio a onde lunghe per due giorni: ora ha due ciambelle rosse sulle orecchie."
    ],
    "male": [
     "Alla radio a onde lunghe la Terra dice «vi richiamiamo» e perde il numero: {A} aspetta ancora lo squillo."
    ]
   },
   "finale": [
    "Dalla radio a onde lunghe {A} guida un razzo dritto al cratere, poi sale e torna sulla Terra.",
    "La radio a onde lunghe sveglia un marinaio che chiama l'Agenzia: a Natale {A} è già a casa."
   ]
  },
  "Stazione Orbitante": {
   "tag": "",
   "silenzio": {
    "ok": [
     "La stazione orbitante passa sopra la base: {A} segnala con un tegame e gli astronauti fanno ciao.",
     "Sulla stazione orbitante qualcuno risponde «vi vediamo, ciabatte comprese»: {A} arrossisce felice."
    ],
    "perde": [
     "La stazione orbitante cambia giro e sparisce dietro Marte. {A} smette di aspettarla."
    ],
    "ferito": [
     "{A} segue la stazione orbitante con la testa per tutto il cielo e finisce col giramento di capo."
    ],
    "male": [
     "Sulla stazione orbitante sono in pausa pranzo per tre anni: {A} intanto apparecchia su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "La stazione orbitante prova l'aggancio: una sonda scende fino a {A} e fa cucù. Ci arriva!",
     "La stazione orbitante manda i turni: c'è un posto libero a giugno e {A} lo segna sul calendario."
    ],
    "perde": [
     "La stazione orbitante chiude per lavori di ristrutturazione: {A} straccia la prenotazione."
    ],
    "ferito": [
     "Per agganciare la stazione orbitante {A} salta troppo in alto e torna giù di sedere: cammina a papera."
    ],
    "male": [
     "La stazione orbitante ha la lista d'attesa e {A} è il numero 812: si resta su Marte. ¦ Comodi."
    ]
   },
   "finale": [
    "La stazione orbitante raccoglie {A} al volo, offre un caffè nel tubetto e riparte per la Terra.",
    "{A} sale sulla stazione orbitante, poi prende la navetta delle 18: cena sulla Terra, con la tv accesa."
   ]
  },
  "Telefono Interplanetario": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "{A} chiama la Terra col telefono interplanetario: risponde la mamma, che avvisa subito l'Agenzia.",
     "Il telefono interplanetario squilla in piena notte: è la Terra che vuole riportare a casa {A}. Evviva!"
    ],
    "perde": [
     "Il telefono interplanetario annuncia quanto costa la chiamata: {A} strappa il filo per lo spavento."
    ],
    "ferito": [
     "{A} resta col telefono interplanetario all'orecchio tutto il giorno: ora è rosso come un pomodoro."
    ],
    "male": [
     "Il telefono interplanetario risponde «utente inesistente»: per {A} l'indirizzo ora è Marte."
    ]
   },
   "partenza": {
    "ok": [
     "{A} si fa dettare le istruzioni al telefono interplanetario e il motore rotto dà il primo colpo di tosse.",
     "Il centralino al telefono interplanetario passa {A} dal capo missione, che promette un razzo."
    ],
    "perde": [
     "Il telefono interplanetario cade nella sabbia mentre {A} detta le coordinate. Resta muto."
    ],
    "ferito": [
     "La musichetta del telefono interplanetario dura tre ore: {A} la fischietta ancora e non riesce a smettere."
    ],
    "male": [
     "Al telefono interplanetario il primo posto libero è tra undici anni: {A} intanto si compra un'agenda."
    ]
   },
   "finale": [
    "Al telefono interplanetario {A} insiste finché mandano un razzo: poco dopo sbarca sulla Terra.",
    "Una telefonata, una voce gentile: il telefono interplanetario fa arrivare il passaggio e {A} torna a casa."
   ]
  },
  "Cometa di Passaggio": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} incide «aiuto» sul ghiaccio della cometa di passaggio: un bambino col telescopio lo legge.",
     "La cometa di passaggio va verso casa: {A} le lancia un cartello e quello resta appiccicato al ghiaccio."
    ],
    "perde": [
     "La cometa di passaggio schizza via prima che {A} attacchi il cartello, e non ripasserà mai più."
    ],
    "ferito": [
     "{A} guarda la cometa di passaggio col naso in su, inciampa e ora ha il naso grosso come una patata."
    ],
    "male": [
     "La cometa di passaggio torna tra settantasei anni. {A} si siede sulla soglia ad aspettarla."
    ]
   },
   "partenza": {
    "ok": [
     "{A} prende le misure alla cometa di passaggio: c'è posto per sedersi, basta una coperta.",
     "La cometa di passaggio fa un giro vicino alla base: {A} le tocca la coda. Esiste, ci si può salire!"
    ],
    "perde": [
     "La cometa di passaggio si scioglie troppo vicino al Sole e {A} resta con un bicchiere d'acqua."
    ],
    "ferito": [
     "Per saltare sulla cometa di passaggio {A} atterra col sedere sul ghiaccio e ora cammina di lato."
    ],
    "male": [
     "La cometa di passaggio non fa fermate: {A} fa ciao con la tazza in mano e resta in pantofole."
    ]
   },
   "finale": [
    "A cavallo della cometa di passaggio, {A} scende davanti a casa mentre tutti esprimono un desiderio.",
    "La cometa di passaggio sfiora la Terra: {A} salta giù con l'ombrello e atterra nel cortile. ¦ Perfetto."
   ]
  },
  "Cargo delle Provviste": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} infila una lettera nel cargo delle provviste vuoto, che torna a Terra. Ora sanno tutto.",
     "Il cargo delle provviste porta un foglio: «Vi sentiamo». {A} lo rilegge dieci volte."
    ],
    "perde": [
     "Il cargo delle provviste riparte e il messaggio resta in mano a {A}. Era l'ultimo giro."
    ],
    "ferito": [
     "Una cassa di scatolette cade dal cargo delle provviste sul piede di {A}: alluce grosso."
    ],
    "male": [
     "Il cargo delle provviste arriva ogni dieci anni e l'ultimo è appena passato. {A} si mette l'anima in pace."
    ]
   },
   "partenza": {
    "ok": [
     "{A} si fa un posto tra le scatole del cargo delle provviste: ci sta, se non respira troppo forte.",
     "Il pilota del cargo delle provviste propone a {A} un passaggio in cambio di una partita a carte: affare!"
    ],
    "perde": [
     "Il cargo delle provviste parte senza avvisare mentre {A} è in bagno. Resta solo la ricevuta."
    ],
    "ferito": [
     "{A} si nasconde nel cargo delle provviste tra i cavoli e ne esce che puzza come una minestra."
    ],
    "male": [
     "Nel cargo delle provviste vale la pesatura: con tutte le valigie {A} non passa. Aspetta il prossimo."
    ]
   },
   "finale": [
    "Tra le casse vuote del cargo delle provviste {A} torna sulla Terra con un panino in mano.",
    "Il cargo delle provviste scarica {A} al magazzino di Roma: il magazziniere firma per ricevuta. Terra!"
   ]
  },
  "Catapulta Spaziale": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} carica la catapulta spaziale con un sasso e il biglietto: il tiro arriva a un satellite.",
     "Con la catapulta spaziale {A} lancia un razzetto di segnalazione che fa luce fino alla Terra."
    ],
    "perde": [
     "{A} tira la catapulta spaziale troppo forte: parte anche la catapulta, e non torna."
    ],
    "ferito": [
     "Il braccio della catapulta spaziale scatta in anticipo e {A} si prende il sasso sull'alluce."
    ],
    "male": [
     "La catapulta spaziale ha l'elastico secco: il messaggio cade a due passi, {A} si mette in ciabatte."
    ]
   },
   "partenza": {
    "ok": [
     "Con la catapulta spaziale {A} lancia una ciabatta di prova: sparisce verso la Terra. Funziona!",
     "{A} unge ogni molla della catapulta spaziale: ora scatta liscia che è un piacere."
    ],
    "perde": [
     "La catapulta spaziale si spacca al collaudo e {A} la usa come attaccapanni."
    ],
    "ferito": [
     "La prova con la catapulta spaziale finisce in un mucchio di sabbia: {A} ne ha nelle mutande per giorni."
    ],
    "male": [
     "La catapulta spaziale sbaglia mira di tre pianeti: {A} rinuncia e va a fare il bucato marziano."
    ]
   },
   "finale": [
    "{A} si siede sulla catapulta spaziale, conta fino a tre e arriva sulla Terra in un covone di fieno.",
    "La catapulta spaziale fa il lancio della vita: {A} attraversa il cielo e atterra in giardino. Casa!"
   ]
  },
  "Pilota Automatico": {
   "tag": "",
   "silenzio": {
    "ok": [
     "Il pilota automatico manda ogni minuto la posizione di {A}: dalla Terra rispondono «ricevuto».",
     "Il pilota automatico trova un canale libero e dice con voce calma dove si trova {A}. Qualcuno ascolta."
    ],
    "perde": [
     "Dopo una settimana di silenzio il pilota automatico cancella la rotta per noia: a {A} resta il manuale."
    ],
    "ferito": [
     "Il pilota automatico fa una virata a sorpresa: {A} va a sbattere col mento sul cruscotto."
    ],
    "male": [
     "Il pilota automatico dice «destinazione raggiunta»: è Marte. {A} non riesce a convincerlo del contrario."
    ]
   },
   "partenza": {
    "ok": [
     "Il pilota automatico fa la prova di decollo da solo e torna giù perfetto. {A} non ha toccato niente.",
     "{A} digita «casa» sul pilota automatico: sullo schermo compare la mappa giusta. Un bel passo."
    ],
    "perde": [
     "Mentre {A} chiude le valigie, il pilota automatico decolla da solo e non torna più indietro."
    ],
    "ferito": [
     "Il pilota automatico frena di colpo sul piazzale e {A} si ritrova il singhiozzo."
    ],
    "male": [
     "Il pilota automatico comincia un aggiornamento che non finisce mai: {A} fissa la barretta all'uno per cento."
    ]
   },
   "finale": [
    "Il pilota automatico fa tutto da sé: {A} si sveglia da un pisolino già sulla Terra, davanti a casa.",
    "«Ultima fermata: Terra», annuncia il pilota automatico. {A} scende con le ciabatte sopra gli stivali."
   ]
  },
  "Navetta a Noleggio": {
   "tag": "",
   "silenzio": {
    "ok": [
     "La navetta a noleggio ha il GPS dell'agenzia: ora sanno esattamente dove si trova {A}.",
     "{A} chiama l'assistenza dalla navetta a noleggio: un impiegato risponde e apre una pratica. Si muove!"
    ],
    "perde": [
     "L'agenzia disattiva la navetta a noleggio da remoto perché nessuno paga: {A} resta con la chiave."
    ],
    "ferito": [
     "Il navigatore della navetta a noleggio strilla a tutto volume e {A} ha le orecchie che ronzano."
    ],
    "male": [
     "La navetta a noleggio ha finito i chilometri e non si accende: {A} si tiene la chiave e resta su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "La navetta a noleggio si avvia al terzo tentativo e {A} fa un giro d'onore intorno alla base.",
     "Sotto il sedile della navetta a noleggio {A} trova il pieno già pagato: è quasi fatta."
    ],
    "perde": [
     "La navetta a noleggio va restituita entro stasera: la ritira un robot e {A} firma il modulo."
    ],
    "ferito": [
     "Il gancio della cintura nella navetta a noleggio morde il pollice di {A}: cerotto grande."
    ],
    "male": [
     "Il deposito della navetta a noleggio è di un milione: {A} richiude il portafoglio e disfa le valigie."
    ]
   },
   "finale": [
    "La navetta a noleggio atterra in orario e {A} la riconsegna al banco dell'aeroporto. È a casa!",
    "{A} preme «ritorno» e la navetta a noleggio corre fino alla Terra, con il serbatoio in riserva."
   ]
  },
  "Mongolfiera Spaziale": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} dipinge «SIAMO QUI» sulla mongolfiera spaziale e la fa salire: un satellite scatta la foto.",
     "La mongolfiera spaziale sale rossa e gialla sopra {A}: la Terra la prende per una festa e chiama."
    ],
    "perde": [
     "La mongolfiera spaziale sale con il messaggio e non si ferma più. {A} la guarda fino a che è un puntino."
    ],
    "ferito": [
     "{A} prova in salotto il fornello della mongolfiera spaziale e si brucia le sopracciglia."
    ],
    "male": [
     "La mongolfiera spaziale si affloscia senza decollare: {A} ne fa una tenda da campeggio e resta su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "Si gonfia il pallone della mongolfiera spaziale: {A} sta nel cesto e si alza di un metro, ridendo.",
     "{A} rattoppa la mongolfiera spaziale con cerotti e nastro: stavolta trattiene l'aria."
    ],
    "perde": [
     "Un sasso buca la mongolfiera spaziale di {A}, che sfiata come un palloncino. Fine dei voli."
    ],
    "ferito": [
     "La corda della mongolfiera spaziale si arrotola intorno a {A}: caviglia gonfia come una melanzana."
    ],
    "male": [
     "La mongolfiera spaziale va dove vuole il vento, e il vento non va sulla Terra: {A} mette radici."
    ]
   },
   "finale": [
    "La mongolfiera spaziale attraversa il cielo senza fretta e {A} atterra sul tetto di casa. Terra!",
    "Dal cesto della mongolfiera spaziale {A} vede il suo palazzo: scende piano tra i panni stesi."
   ]
  },
  "Volo di Linea Marte-Terra": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} scrive all'ufficio del volo di linea Marte-Terra e rispondono: c'è un posto al finestrino!",
     "Il volo di linea Marte-Terra passa basso e il capitano grida col megafono: «{A}, ti abbiamo sentito!»."
    ],
    "perde": [
     "La compagnia del volo di linea Marte-Terra fallisce e {A} si ritrova con un biglietto di carta."
    ],
    "ferito": [
     "{A} chiama il volo di linea Marte-Terra, resta in linea quattro ore: mal di testa tremendo."
    ],
    "male": [
     "Il volo di linea Marte-Terra è al completo fino al secolo prossimo: {A} rimette via la valigia. ¦ Pazienza."
    ]
   },
   "partenza": {
    "ok": [
     "{A} passa i controlli del volo di linea Marte-Terra: perfino le ciabatte possono salire.",
     "Il volo di linea Marte-Terra conferma l'imbarco: {A} si mette in coda, con un'ora d'anticipo."
    ],
    "perde": [
     "Il volo di linea Marte-Terra cancella la tratta: al banco {A} trova solo un cartello."
    ],
    "ferito": [
     "{A} corre per non perdere il volo di linea Marte-Terra e arriva col fiatone e la milza che tira."
    ],
    "male": [
     "Il volo di linea Marte-Terra chiude l'imbarco un minuto prima: {A} lo saluta e resta su Marte."
    ]
   },
   "finale": [
    "Il volo di linea Marte-Terra porta {A} fino a casa: all'atterraggio parte l'applauso. Terra!",
    "Con il volo di linea Marte-Terra {A} rientra, cerca la valigia sul nastro e ride: è sulla Terra."
   ]
  },
  "Messaggio alla Base Lunare": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} spedisce il messaggio alla base lunare: un tecnico in pigiama risponde «avviso io la Terra».",
     "La base lunare riceve il messaggio di {A}, lo legge ad alta voce e lo gira subito sulla Terra."
    ],
    "perde": [
     "Il messaggio alla base lunare finisce nello spam: {A} non ha più il codice per riscriverlo."
    ],
    "ferito": [
     "Per mandare il messaggio alla base lunare {A} batte sui tasti fino ad avere un callo sul dito."
    ],
    "male": [
     "Il messaggio alla base lunare torna indietro con scritto «chiuso per ferie»: {A} disfa i bagagli."
    ]
   },
   "partenza": {
    "ok": [
     "La base lunare risponde al messaggio: «Veniamo mercoledì». {A} appende il foglio al frigo.",
     "Con il messaggio alla base lunare {A} si fa mandare le istruzioni: la prima la capisce."
    ],
    "perde": [
     "{A} risponde male alla base lunare, che da quel momento blocca il contatto."
    ],
    "ferito": [
     "{A} legge la risposta della base lunare al buio con la torcia in bocca: lingua addormentata."
    ],
    "male": [
     "La base lunare risponde al messaggio: «Passiamo tra qualche anno». {A} pianta il basilico."
    ]
   },
   "finale": [
    "Il messaggio alla base lunare passa di mano in mano: un razzo arriva e {A} torna sulla Terra.",
    "La base lunare manda il taxi: {A} fa tappa sulla Luna, poi scende sulla Terra, a casa."
   ]
  },
  "Turisti Spaziali di Passaggio": {
   "tag": "",
   "silenzio": {
    "ok": [
     "I turisti spaziali di passaggio fotografano {A} e mettono la foto online: la Terra la vede.",
     "{A} fa cenno ai turisti spaziali di passaggio, che promettono di avvisare l'Agenzia al rientro."
    ],
    "perde": [
     "I turisti spaziali di passaggio prendono {A} per una statua, scattano la foto e se ne vanno."
    ],
    "ferito": [
     "I turisti spaziali di passaggio chiedono cento selfie: a {A} fa male la faccia a forza di sorridere."
    ],
    "male": [
     "I turisti spaziali di passaggio hanno il tour senza fermate: {A} li vede sfilare e torna in base."
    ]
   },
   "partenza": {
    "ok": [
     "I turisti spaziali di passaggio hanno un sedile libero: {A} prova a sedersi, è comodo!",
     "{A} insegna ai turisti spaziali di passaggio a contare i crateri: in cambio promettono un passaggio."
    ],
    "perde": [
     "I turisti spaziali di passaggio ripartono in anticipo e {A} resta con il loro depliant in mano."
    ],
    "ferito": [
     "Un turista spaziale di passaggio pesta il piede a {A} con lo scarpone: alluce gonfio come una prugna."
    ],
    "male": [
     "I turisti spaziali di passaggio sono al completo, neanche in piedi. {A} resta a fare la guida del cratere."
    ]
   },
   "finale": [
    "I turisti spaziali di passaggio stringono i posti: {A} rientra sulla Terra tra souvenir e panini.",
    "Sul pullman dei turisti spaziali di passaggio {A} canta fino a casa e scende in piazza, sulla Terra."
   ]
  },
  "Scritta Gigante nella Sabbia": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} traccia la scritta gigante nella sabbia, lettera per lettera: un satellite la legge tutta.",
     "La scritta gigante nella sabbia di {A} ha la A rovesciata, ma la Terra legge AIUTO lo stesso."
    ],
    "perde": [
     "Il vento cancella la scritta gigante nella sabbia e {A} non ha più voglia di rifarla."
    ],
    "ferito": [
     "{A} striscia tutto il giorno per la scritta gigante nella sabbia e ha le ginocchia a pera."
    ],
    "male": [
     "Nella scritta gigante nella sabbia {A} sbaglia una lettera: sembra pubblicità e si resta su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "La scritta gigante nella sabbia diventa una pista: {A} aggiunge la freccia verso la base.",
     "{A} sparge sassi bianchi sulla scritta gigante nella sabbia: ora si vede anche di sera."
    ],
    "perde": [
     "Un marziano spazza il suo vialetto e con esso la scritta gigante nella sabbia. {A} sospira."
    ],
    "ferito": [
     "{A} scava la scritta gigante nella sabbia con un cucchiaino e ora ha la mano a uncino."
    ],
    "male": [
     "Una tempesta seppellisce la scritta gigante nella sabbia: nessuno la vedrà e {A} torna in base per anni."
    ]
   },
   "finale": [
    "Un pilota legge la scritta gigante nella sabbia, atterra e porta {A} fino alla Terra.",
    "La scritta gigante nella sabbia finisce al telegiornale: parte un razzo e {A} torna a casa."
   ]
  },
  "Piccione Viaggiatore Spaziale": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} lega il biglietto alla zampa del piccione viaggiatore spaziale, che punta dritto verso la Terra.",
     "Il piccione viaggiatore spaziale torna con un foglio arrotolato: «ricevuto, state su». {A} lo bacia."
    ],
    "perde": [
     "Il piccione viaggiatore spaziale di {A} si ferma a cena da un marziano e non riparte più."
    ],
    "ferito": [
     "Il piccione viaggiatore spaziale becca il dito di {A} invece del biglietto: cerotto."
    ],
    "male": [
     "Il piccione viaggiatore spaziale gira in tondo e riporta il biglietto: {A} se lo tiene per ricordo."
    ]
   },
   "partenza": {
    "ok": [
     "{A} manda il piccione viaggiatore spaziale in ricognizione: torna e la rotta è libera. Bene!",
     "{A} allena il piccione viaggiatore spaziale con le briciole: ora risponde al fischio."
    ],
    "perde": [
     "Il piccione viaggiatore spaziale di {A} si innamora di un'antenna e resta lì a tubare."
    ],
    "ferito": [
     "A forza di fischiare al piccione viaggiatore spaziale, {A} ha le guance che dolgono."
    ],
    "male": [
     "Il piccione viaggiatore spaziale non ha voglia di partire: {A} gli fa il nido e resta su Marte."
    ]
   },
   "finale": [
    "Il piccione viaggiatore spaziale fa da navigatore al razzo, che porta {A} fino a casa. Terra!",
    "Il messaggio del piccione viaggiatore spaziale arriva a segno: un razzo riporta {A} a casa."
   ]
  },
  "Bandiera sul Cratere": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} pianta la bandiera sul cratere: un satellite che passa fa la foto e la spedisce sulla Terra.",
     "La bandiera sul cratere sventola col calzino a pois di {A} in cima: dalla Terra lo riconoscono."
    ],
    "perde": [
     "Un marziano del condominio sequestra la bandiera sul cratere di {A}: copriva la vista."
    ],
    "ferito": [
     "{A} martella l'asta della bandiera sul cratere e colpisce il pollice invece del palo."
    ],
    "male": [
     "La bandiera sul cratere è uguale a quella dei vicini: nessuno ci fa caso e {A} resta su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "{A} usa la bandiera sul cratere come segnale d'atterraggio: un razzo di passaggio rallenta.",
     "La bandiera sul cratere indica la direzione del vento: ora {A} sa quando conviene partire."
    ],
    "perde": [
     "La bandiera sul cratere vola via col vento dentro una fessura, sotto gli occhi di {A}."
    ],
    "ferito": [
     "{A} sventola la bandiera sul cratere così forte che si stira la spalla."
    ],
    "male": [
     "Con la bandiera sul cratere i marziani danno a {A} la fascia da sindaco: il mandato dura vent'anni."
    ]
   },
   "finale": [
    "Un equipaggio vede la bandiera sul cratere, scende a salutare e dà un passaggio a {A} fino alla Terra.",
    "La bandiera sul cratere attira un razzo curioso: {A} sale con la stoffa al collo e torna a casa."
   ]
  },
  "Scala Altissima": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} sale in cima alla scala altissima con la torcia: sulla Terra vedono un puntino che lampeggia.",
     "Dalla cima della scala altissima {A} vede l'antenna rotta e la aggiusta: torna il segnale."
    ],
    "perde": [
     "Mentre {A} scende, la scala altissima si spezza a metà e resta solo un mucchio di pioli."
    ],
    "ferito": [
     "{A} scende dalla scala altissima gradino per gradino e ha le gambe che tremano come gelatina."
    ],
    "male": [
     "La scala altissima arriva al decimo piano e la Terra sta molto più in là: {A} scende per cena, qui."
    ]
   },
   "partenza": {
    "ok": [
     "{A} aggiunge due pezzi alla scala altissima e dalla cima vede già le navette in orbita.",
     "{A} unge i pioli della scala altissima e la prova: regge, fino a toccare una nuvola rossa."
    ],
    "perde": [
     "La scala altissima di {A} si rovescia nel cratere e si piega come un ombrello. Niente più scala."
    ],
    "ferito": [
     "Sulla scala altissima {A} si volta di scatto a guardare giù e ha la nausea per due ore."
    ],
    "male": [
     "La scala altissima finisce a tre chilometri d'altezza: {A} saluta la Terra, scende e va a preparare la cena."
    ]
   },
   "finale": [
    "Gradino dopo gradino sulla scala altissima, {A} entra in una navetta in orbita che torna sulla Terra.",
    "In cima alla scala altissima c'è un astronauta che aspetta: porta {A} dritto dritto a casa."
   ]
  },
  "Fingersi un Hotel di Lusso": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} mette l'annuncio del finto hotel di lusso: la Terra chiede quante stelle ha. Contatto!",
     "L'insegna del finto hotel di lusso di {A} brilla nella notte: un satellite la manda giù."
    ],
    "perde": [
     "Un marziano controlla le licenze e mette i sigilli al finto hotel di lusso di {A}."
    ],
    "ferito": [
     "{A} fa il portiere del finto hotel di lusso e si inchina tanto che resta con la schiena a uncino."
    ],
    "male": [
     "Il finto hotel di lusso piace troppo ai marziani: pieno fino al 2040. {A} deve restare a rifare i letti."
    ]
   },
   "partenza": {
    "ok": [
     "Un miliardario prenota da {A} nel finto hotel di lusso: arriva in razzo, con un posto in più.",
     "{A} stende la vestaglia buona e prepara il finto hotel di lusso: arriva la conferma di un cliente."
    ],
    "perde": [
     "Il primo cliente del finto hotel di lusso di {A} non trova il bidet e lo dice a tutti: si chiude."
    ],
    "ferito": [
     "{A} porta su trenta valigie al finto hotel di lusso e ha le braccia lunghe come una scimmia."
    ],
    "male": [
     "I clienti del finto hotel di lusso non ripartono più: {A} resta su Marte a servire colazioni."
    ]
   },
   "finale": [
    "I primi ospiti del finto hotel di lusso ripartono e {A} si infila tra le loro valigie: sbarca a casa.",
    "Un ispettore di stelle arriva al finto hotel di lusso, si commuove e porta {A} a casa nel suo razzo."
   ]
  },
  "Videogioco Collegato alla Terra": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "Il videogioco collegato alla Terra ha la chat: {A} scrive «sono su Marte» e un ragazzino ci crede.",
     "Al videogioco collegato alla Terra {A} fa il record mondiale: tutti vogliono sapere chi c'è su Marte."
    ],
    "perde": [
     "Il videogioco collegato alla Terra di {A} si aggiorna e non riparte più: ora è un fermacarte."
    ],
    "ferito": [
     "A forza di giocare al videogioco collegato alla Terra, {A} ha i pollici gonfi come salsicce."
    ],
    "male": [
     "Nel videogioco collegato alla Terra nessuno crede a {A}, che rimane su Marte. ¦ «Sì, e io su Giove»."
    ]
   },
   "partenza": {
    "ok": [
     "Col videogioco collegato alla Terra {A} si allena a guidare l'astronave: tre atterraggi buoni.",
     "Un compagno del videogioco collegato alla Terra fa il pilota: promette a {A} di passare sabato."
    ],
    "perde": [
     "La connessione del videogioco collegato alla Terra salta, e {A} perde anche il salvataggio."
    ],
    "ferito": [
     "Una notte intera al videogioco collegato alla Terra e {A} ha gli occhi rossi come il pianeta."
    ],
    "male": [
     "Il videogioco collegato alla Terra ha il livello finale impossibile: {A} non stacca e resta su Marte."
    ]
   },
   "finale": [
    "Il pilota conosciuto al videogioco collegato alla Terra atterra, carica {A} e lo riporta a casa.",
    "Giocando al videogioco collegato alla Terra {A} comanda un razzo vero: atterra in salotto!"
   ]
  },
  "Concerto Rock": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "{A} fa un concerto rock con pentole e mestoli davanti alla radio: il baccano arriva sulla Terra.",
     "Sul palco del concerto rock {A} grida il proprio indirizzo nel ritornello: la Terra lo canta in coro."
    ],
    "perde": [
     "Al concerto rock {A} rompe la chitarra sul sasso per fare scena: fine della band."
    ],
    "ferito": [
     "{A} urla tutto il concerto rock e adesso parla con la voce da paperella raffreddata."
    ],
    "male": [
     "I marziani denunciano il concerto rock per schiamazzi: {A} finisce ai domiciliari su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "{A} dà un concerto rock per pagarsi il viaggio: i marziani riempiono il cappello. Metà biglietto c'è!",
     "Al concerto rock un pilota di astronavi chiede l'autografo a {A}: contatto ottimo!"
    ],
    "perde": [
     "Il concerto rock di {A} finisce in corto circuito: ampli, luci e scaletta vanno in fumo."
    ],
    "ferito": [
     "Al concerto rock {A} si tuffa sul pubblico, ma il pubblico non c'è: sedere ammaccato."
    ],
    "male": [
     "Il concerto rock ha tanto successo che i marziani vogliono il bis per tre anni. {A} resta in tournée."
    ]
   },
   "finale": [
    "Il concerto rock finisce in diretta mondiale: un'etichetta manda un razzo e {A} torna da star.",
    "Al concerto rock un fan miliardario si commuove e porta {A} sulla Terra, con la chitarra in braccio."
   ]
  },
  "Razzo di Latta": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} suona il razzo di latta come un gong, vicino alla radio: la Terra sente e risponde.",
     "Il razzo di latta di {A} brilla al sole: un telescopio sulla Terra lo nota e chiede chi è."
    ],
    "perde": [
     "{A} lancia il razzo di latta con un biglietto dentro: cade nel fosso e si schiaccia."
    ],
    "ferito": [
     "Il razzo di latta ha un bordo tagliente: {A} ci si graffia e ha il dito incerottato."
    ],
    "male": [
     "Il messaggio nel razzo di latta torna indietro con scritto «sconosciuto»: {A} resta su Marte coi francobolli."
    ]
   },
   "partenza": {
    "ok": [
     "Il razzo di latta di {A} si alza di mezzo metro con un botto di scatolette: per essere latta, vola!",
     "{A} incolla il razzo di latta con il nastro argentato: stavolta non perde neanche una vite."
    ],
    "perde": [
     "Il razzo di latta di {A} si accartoccia alla prima fiammata: ora è un soprammobile strano."
    ],
    "ferito": [
     "{A} entra nel razzo di latta, che è stretto, e ne esce con il naso a forma di rubinetto."
    ],
    "male": [
     "Il razzo di latta non supera il tetto della base: {A} ci pianta un geranio e resta a innaffiarlo."
    ]
   },
   "finale": [
    "Pieno di buchi ma fiero, il razzo di latta arriva fino alla Terra: {A} apre il tappo e scende.",
    "Contro ogni previsione il razzo di latta resta unito: {A} atterra nell'orto del vicino, a casa."
   ]
  },
  "Annuncio «Vendesi Base»": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} pubblica l'annuncio «Vendesi base» e dalla Terra chiamano in dieci: il segnale c'è!",
     "Un agente immobiliare legge l'annuncio «Vendesi base» e scrive a {A}: vuole fare una visita."
    ],
    "perde": [
     "L'annuncio «Vendesi base» viene rimosso perché mancano i metri quadri. {A} non lo ripubblica."
    ],
    "ferito": [
     "{A} scrive l'annuncio «Vendesi base» cento volte a mano: ha il crampo al polso."
    ],
    "male": [
     "L'annuncio «Vendesi base» riceve un solo messaggio, «ultimo prezzo?»: {A} resta a viverci, su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "Un compratore visita con la sua astronave per l'annuncio «Vendesi base»: {A} gli offre il caffè.",
     "{A} mette le foto sull'annuncio «Vendesi base» e arrivano tre offerte: una col passaggio incluso."
    ],
    "perde": [
     "All'annuncio «Vendesi base» risponde solo uno che vuole pure il posto di ritorno di {A}. Si straccia."
    ],
    "ferito": [
     "{A} pulisce la base per le visite dell'annuncio «Vendesi base» e si rompe un'unghia sul boiler."
    ],
    "male": [
     "L'annuncio «Vendesi base» funziona, ma nel contratto {A} fa da custode: Marte diventa casa."
    ]
   },
   "finale": [
    "Chi compra con l'annuncio «Vendesi base» paga con un posto sul suo razzo: {A} parte per la Terra!",
    "La base va al miglior offerente, che dà a {A} il suo razzo in cambio: casa, dolce casa!"
   ]
  },
  "Trampolino Elastico": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} salta sul trampolino elastico con un cartello in mano: un satellite lo fotografa al volo.",
     "Dal trampolino elastico {A} arriva così in alto che aggancia il segnale: la Terra dice «pronto»."
    ],
    "perde": [
     "Al decimo salto il trampolino elastico di {A} cede: molle ovunque e un buco al centro."
    ],
    "ferito": [
     "Un salto storto sul trampolino elastico e {A} ora ha la caviglia gonfia come un pompelmo."
    ],
    "male": [
     "Sul trampolino elastico {A} salta col cartello al contrario: la Terra non capisce e non manda nessuno."
    ]
   },
   "partenza": {
    "ok": [
     "{A} prende la rincorsa sul trampolino elastico e sfiora una navetta di passaggio: le lascia un saluto.",
     "Con il trampolino elastico {A} sale fino ai pannelli del razzo e rimette il cavo a posto."
    ],
    "perde": [
     "Il trampolino elastico, con {A} sopra, si ribalta e si spacca il telaio. Fine dei rimbalzi."
    ],
    "ferito": [
     "Rimbalzo dopo rimbalzo sul trampolino elastico, a {A} viene il singhiozzo senza fine."
    ],
    "male": [
     "Il trampolino elastico fa salire tanto ma riporta sempre giù: {A} resta su Marte, a rimbalzare."
    ]
   },
   "finale": [
    "Rimbalzo dopo rimbalzo, il trampolino elastico spara {A} nella navetta che torna sulla Terra.",
    "Un ultimo salto sul trampolino elastico: {A} si aggrappa al carrello di un razzo ed è a casa per cena."
   ]
  },
  "Pallone Sonda": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} lega il messaggio al pallone sonda, che sale e trasmette «qui c'è gente» fino alla Terra.",
     "Il pallone sonda manda giù i dati, e tra le temperature gli scienziati leggono il saluto di {A}."
    ],
    "perde": [
     "Il pallone sonda scoppia a diecimila metri con un gran botto. {A} raccoglie un brandello."
    ],
    "ferito": [
     "Gonfiando il pallone sonda {A} si prende un soffio di elio e ha la voce da paperella."
    ],
    "male": [
     "Il pallone sonda col messaggio fa un giro largo e ricade davanti alla base: {A} lo recupera e torna a cuccia."
    ]
   },
   "partenza": {
    "ok": [
     "Il pallone sonda di prova sale dritto, senza vento: la giornata buona c'è, {A} lo segna.",
     "{A} appende un cestino al pallone sonda: regge un sacco di patate. Piccolo passo, ma conta."
    ],
    "perde": [
     "Il pallone sonda di {A} si impiglia sulla torre della base e si strappa. Non ce n'è un altro."
    ],
    "ferito": [
     "Il pallone sonda strappa via {A} per tre metri: atterraggio di sedere sul sasso."
    ],
    "male": [
     "Il pallone sonda regge una tazzina e non di più: {A} si riprende il caffè e si siede, per anni."
    ]
   },
   "finale": [
    "Il pallone sonda viene raccolto da un equipaggio curioso, che scende e porta {A} sulla Terra.",
    "Con un mazzo di palloni sonda cuciti insieme, {A} galleggia fino all'orbita e rientra a casa."
   ]
  },
  "Aspettare la Posta": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} decide di aspettare la posta: il postino spaziale arriva e porta subito il biglietto a Terra.",
     "Aspettare la posta paga: nella buca c'è una cartolina dalla Terra, «ti abbiamo trovato!» per {A}."
    ],
    "perde": [
     "{A} si stufa di aspettare la posta e smonta la buca per farne uno sgabello."
    ],
    "ferito": [
     "Ad aspettare la posta sul gradino di ferro, a {A} viene il sedere quadrato."
    ],
    "male": [
     "Il postino passa ogni vent'anni: {A} apre la sdraio e resta su Marte ad aspettare la posta."
    ]
   },
   "partenza": {
    "ok": [
     "{A} continua ad aspettare la posta e arriva un pacco con la bussola e le istruzioni. Utile!",
     "A forza di aspettare la posta, {A} trova un volantino: «passaggio per la Terra, chiamare»."
    ],
    "perde": [
     "Il postino cambia giro e non passa più: di aspettare la posta a {A} non resta motivo."
    ],
    "ferito": [
     "Ad aspettare la posta fuori, col naso sul vetro del casco, {A} si prende un bel raffreddore."
    ],
    "male": [
     "Ad aspettare la posta arriva solo pubblicità di materassi: {A} ne compra uno e resta su Marte."
    ]
   },
   "finale": [
    "Nella posta c'è un biglietto omaggio per la Terra: {A} lo strappa dalla buca e parte subito.",
    "Aspettare la posta funziona: il postino ha il posto libero e {A} torna sulla Terra col sacco delle lettere."
   ]
  },
  "Cento Palloncini": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} lega cento palloncini colorati al biglietto: un telescopio li vede salire e avvisa.",
     "Cento palloncini rossi nel cielo marziano: dalla Terra pensano a una festa e chiedono l'invito a {A}."
    ],
    "perde": [
     "Un marziano buca i cento palloncini di {A} a uno a uno, scambiandoli per disturbo condominiale."
    ],
    "ferito": [
     "{A} gonfia tutti i cento palloncini a fiato e resta con le guance a mandarino."
    ],
    "male": [
     "I cento palloncini col messaggio volano verso Giove. Da lassù nessuno risponde: {A} resta su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "Cento palloncini legati alla sedia: {A} si alza di un palmo. Ne servono altri, ma si vola.",
     "{A} prova i cento palloncini con un pacco di biscotti: sale e torna giù. Si può fare!"
    ],
    "perde": [
     "{A} dà la mano a un marziano, molla il filo e i cento palloncini scappano tutti."
    ],
    "ferito": [
     "Uno dei cento palloncini scoppia nell'orecchio di {A}: sente solo un campanello."
    ],
    "male": [
     "Con cento palloncini {A} si alza di mezzo metro e non di più: la Terra può aspettare."
    ]
   },
   "finale": [
    "I cento palloncini sollevano {A} fino a un razzo di passaggio: di lì si va sulla Terra.",
    "Con cento palloncini legati in vita, {A} fluttua fino al mare di casa e ci fa un tuffo."
   ]
  },
  "Barca a Vela sulla Sabbia": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} issa la vela della barca a vela sulla sabbia con un SOS dipinto: un satellite la nota.",
     "La barca a vela sulla sabbia di {A} lascia tracce a forma di AIUTO: dall'alto si leggono bene."
    ],
    "perde": [
     "Una raffica porta via la barca a vela sulla sabbia, e {A} la vede sparire con la vela gonfia."
    ],
    "ferito": [
     "La barca a vela sulla sabbia si inclina e il boma suona un colpo in testa a {A}: vede le stelline."
    ],
    "male": [
     "La barca a vela sulla sabbia gira in tondo per giorni e torna sempre qui: {A} resta su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "La barca a vela sulla sabbia scivola fino alla rampa della base: {A} ci arriva in un minuto.",
     "{A} cuce la vela della barca a vela sulla sabbia: ora cattura anche il soffio più piccolo."
    ],
    "perde": [
     "La barca a vela sulla sabbia di {A} si incaglia su un sasso e si apre in due come un melone."
    ],
    "ferito": [
     "Sulla barca a vela sulla sabbia {A} si prende il mal di mare in mezzo al deserto."
    ],
    "male": [
     "La barca a vela sulla sabbia corre forte, ma il deserto non finisce in Italia: {A} apre l'ombrellone."
    ]
   },
   "finale": [
    "La barca a vela sulla sabbia prende la rincorsa sul cratere e decolla: {A} approda sulla Terra.",
    "Il vento solare gonfia la barca a vela sulla sabbia: {A} naviga fino al porto di casa."
   ]
  },
  "Lotteria «Vinci la Terra»": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} compra il biglietto della lotteria «Vinci la Terra» via radio: la ricevitoria risponde!",
     "La lotteria «Vinci la Terra» estrae il numero di {A} come premio di consolazione: arriva una chiamata."
    ],
    "perde": [
     "{A} lava il biglietto della lotteria «Vinci la Terra» insieme ai calzini: ne esce una pallina."
    ],
    "ferito": [
     "{A} gratta il biglietto della lotteria «Vinci la Terra» con il dito fino a farsi le vesciche."
    ],
    "male": [
     "La lotteria «Vinci la Terra» estrae il numero del vicino, che parte al posto di {A}."
    ]
   },
   "partenza": {
    "ok": [
     "Con la lotteria «Vinci la Terra» {A} vince il secondo premio: la tuta buona per il viaggio.",
     "Alla lotteria «Vinci la Terra» esce un numero buono: {A} è in semifinale, manca poco."
    ],
    "perde": [
     "La lotteria «Vinci la Terra» chiude: {A} ha in mano un biglietto di carta straccia."
    ],
    "ferito": [
     "{A} agita il biglietto della lotteria «Vinci la Terra» per la gioia e si sloga il polso."
    ],
    "male": [
     "La lotteria «Vinci la Terra» la vince un marziano che non vuole partire: a {A} restano i coriandoli."
    ]
   },
   "finale": [
    "Alla lotteria «Vinci la Terra» esce il numero di {A}: in premio c'è il viaggio, e si torna a casa!",
    "La lotteria «Vinci la Terra» consegna un assegno gigante e un razzo: {A} atterra col premio in mano."
   ]
  },
  "Statua da Vedere dallo Spazio": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} scolpisce la statua da vedere dallo spazio con la sabbia: un satellite la fotografa subito.",
     "Alla statua da vedere dallo spazio {A} mette un cappello enorme: gli astronomi la notano e chiamano."
    ],
    "perde": [
     "La statua da vedere dallo spazio di {A} crolla in una nuvola rossa: era solo sabbia e speranza."
    ],
    "ferito": [
     "{A} porta un sasso alla volta per la statua da vedere dallo spazio e finisce con la schiena a U."
    ],
    "male": [
     "La statua da vedere dallo spazio sembra un sasso qualsiasi: {A} le fa compagnia ancora per anni."
    ]
   },
   "partenza": {
    "ok": [
     "La statua da vedere dallo spazio incuriosisce un cargo che fa un giro di ricognizione sopra {A}.",
     "{A} alza il braccio alla statua da vedere dallo spazio: ora indica il punto dove atterrare."
    ],
    "perde": [
     "Il condominio marziano ordina a {A} di demolire la statua da vedere dallo spazio. Abusiva."
    ],
    "ferito": [
     "Un pezzo di naso della statua da vedere dallo spazio si stacca e cade sul piede di {A}."
    ],
    "male": [
     "La statua da vedere dallo spazio piace tanto che {A} deve restare a fare le visite guidate."
    ]
   },
   "finale": [
    "Un equipaggio vuole vedere da vicino la statua da vedere dallo spazio e riporta {A} sulla Terra.",
    "La statua da vedere dallo spazio finisce sui giornali: mandano un razzo e {A} torna a casa."
   ]
  },
  "Mappa delle Stelle": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} legge la mappa delle stelle e orienta l'antenna verso la Terra: finalmente risponde qualcuno.",
     "Sulla mappa delle stelle {A} trova il satellite giusto e gli manda un segnale: ricevuto!"
    ],
    "perde": [
     "Il vento strappa la mappa delle stelle dalle mani di {A}: vola via come un aquilone."
    ],
    "ferito": [
     "{A} studia la mappa delle stelle al buio e ha gli occhi incrociati per tutta la mattina."
    ],
    "male": [
     "La mappa delle stelle era a testa in giù: l'antenna punta altrove e {A} aspetta la prossima missione."
    ]
   },
   "partenza": {
    "ok": [
     "Con la mappa delle stelle {A} calcola il momento giusto: Terra e Marte si guardano in faccia.",
     "{A} traccia la rotta sulla mappa delle stelle: c'è una scorciatoia vicino a un asteroide."
    ],
    "perde": [
     "Sulla mappa delle stelle finisce la zuppa di {A}: restano soltanto macchie di pomodoro."
    ],
    "ferito": [
     "Sulla mappa delle stelle {A} fissa puntini tutta la notte e ha la testa che gira."
    ],
    "male": [
     "La mappa delle stelle è del secolo scorso: la Terra non è più lì, e {A} disfa la valigia."
    ]
   },
   "finale": [
    "Seguendo la mappa delle stelle, {A} guida il razzo a occhi chiusi e atterra sulla Terra, al primo colpo.",
    "La mappa delle stelle dice «a destra al terzo pianeta»: {A} gira e si ritrova a casa."
   ]
  },
  "Salutare con la Mano": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} esce a salutare con la mano proprio mentre passa un satellite: che fortuna, scatta la foto!",
     "A forza di salutare con la mano, {A} riceve risposta: un astronauta fa ciao dall'oblò."
    ],
    "perde": [
     "Un marziano si offende vedendo {A} salutare con la mano: il regolamento ora lo vieta."
    ],
    "ferito": [
     "Dopo ore a salutare con la mano, {A} ha il braccio che pende come un calzino."
    ],
    "male": [
     "Quando il satellite passa, {A} si sta grattando il casco: niente saluto. Ripassa tra dieci anni."
    ]
   },
   "partenza": {
    "ok": [
     "{A} si mette a salutare con la mano: un rover di ricognizione si ferma e promette di tornare.",
     "{A} si allena a salutare con la mano in grande stile: un pilota che passa risponde col clacson."
    ],
    "perde": [
     "A salutare con la mano {A} perde il guanto, che vola via e non torna. Niente più saluti."
    ],
    "ferito": [
     "A salutare con la mano dal tetto, {A} scivola e atterra sul sedere."
    ],
    "male": [
     "La navetta vede {A} salutare con la mano, ricambia il saluto e tira dritto. Si resta."
    ]
   },
   "finale": [
    "Un pilota gentile vede {A} salutare con la mano, frena e dà un passaggio fino alla Terra.",
    "{A} si mette a salutare con la mano tutta la sera: un equipaggio di ritorno si ferma e via a casa!"
   ]
  },
  "L'Autostop Spaziale": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} alza il pollice per l'autostop spaziale con un cartello «Terra»: un camionista lo segnala alla radio.",
     "Facendo l'autostop spaziale, {A} incontra un postino che porta il messaggio sulla Terra."
    ],
    "perde": [
     "Il cartello per l'autostop spaziale vola via con un colpo di vento. {A} resta col pollice alzato."
    ],
    "ferito": [
     "A fare l'autostop spaziale tutto il giorno, {A} ha il pollice gonfio come un cetriolo."
    ],
    "male": [
     "Tre astronavi vedono il pollice di {A} e tirano dritto. L'autostop spaziale, qui, non usa."
    ]
   },
   "partenza": {
    "ok": [
     "Con l'autostop spaziale {A} ferma un trattore lunare, che dà uno strappo fino alla rampa di lancio.",
     "Un'astronave risponde all'autostop spaziale di {A}: «ripassiamo giovedì». Appuntamento preso."
    ],
    "perde": [
     "Un vigile marziano vieta l'autostop spaziale: a {A} restano una multa e il cartello sequestrato."
    ],
    "ferito": [
     "Un'astronave schizza {A} di sabbia mentre fa l'autostop spaziale: la tuta diventa un dolce al cacao."
    ],
    "male": [
     "All'autostop spaziale si fermano solo quelli diretti a Giove: {A} ringrazia e resta su Marte."
    ]
   },
   "finale": [
    "Alla terza ora di autostop spaziale si ferma un tir spaziale: {A} scende sulla Terra, davanti a un bar.",
    "L'autostop spaziale funziona: una nonna in astronave dà un passaggio a {A} fino al portone di casa."
   ]
  },
  "Il Salto in Alto": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} fa il salto in alto con la torcia accesa in mano: dalla Terra vedono un lampo che rimbalza.",
     "Su Marte il salto in alto vale tre volte: {A} sbuca nel campo di un satellite e finisce in foto."
    ],
    "perde": [
     "{A} fa il salto in alto e perde la suola di uno stivale: non è più roba da salti."
    ],
    "ferito": [
     "{A} ricade storto dal salto in alto e adesso la caviglia fa «cric» a ogni passo."
    ],
    "male": [
     "Col salto in alto {A} arriva appena sul tetto della base: la Terra non vede niente e si resta qui."
    ]
   },
   "partenza": {
    "ok": [
     "Col salto in alto {A} raggiunge il portellone del razzo e lo apre: mezzo lavoro è fatto.",
     "{A} allena il salto in alto: con la rincorsa arriva fino alle pale del generatore. Si migliora!"
    ],
    "perde": [
     "{A} fa il salto in alto, atterra sul materasso di gommapiuma e lo sfonda. Fine degli allenamenti."
    ],
    "ferito": [
     "Un salto in alto troppo entusiasta e {A} sbatte sul soffitto della serra: bernoccolo."
    ],
    "male": [
     "Il salto in alto arriva a venti metri. La Terra è a milioni di chilometri: {A} resta."
    ]
   },
   "finale": [
    "{A} fa il salto in alto dal cratere più alto, becca al volo una navetta e scende sulla Terra.",
    "Con un salto in alto da campione {A} si aggrappa a un razzo in partenza: si va a casa!"
   ]
  },
  "Il Messaggio in Bottiglia": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} lancia il messaggio in bottiglia: un astronauta a spasso raccoglie la bottiglia e avvisa.",
     "Il messaggio in bottiglia di {A} sbatte sul vetro di una sonda, che lo fotografa e lo invia."
    ],
    "perde": [
     "Il messaggio in bottiglia scivola di mano a {A} e si rompe su un sasso. Il foglio vola."
    ],
    "ferito": [
     "{A} tira il messaggio in bottiglia con tutta la forza: spalla che scricchiola."
    ],
    "male": [
     "Il messaggio in bottiglia gira in tondo e ricade ai piedi di {A}, che lo mette sul comodino di Marte."
    ]
   },
   "partenza": {
    "ok": [
     "Il messaggio in bottiglia di {A} finisce da un capitano di astronavi: «passo di lì a maggio».",
     "Il messaggio in bottiglia torna a {A} con la risposta: c'è disegnata la rotta di casa. Che fortuna!"
    ],
    "perde": [
     "Il messaggio in bottiglia di {A} rotola sotto il rover, che lo riduce in polvere di vetro."
    ],
    "ferito": [
     "Per stappare il messaggio in bottiglia {A} si incastra il dito nel collo del vetro."
    ],
    "male": [
     "Il messaggio in bottiglia arriverà sulla Terra tra quarant'anni: {A} si porta avanti e pianta un orto."
    ]
   },
   "finale": [
    "Il messaggio in bottiglia cade nel giardino di un pilota in ferie: viene a prendere {A}. Terra!",
    "Il messaggio in bottiglia finisce al Ministero e parte un razzo: {A} torna sulla Terra."
   ]
  },
  "La Telepatia": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} pensa forte con la telepatia: a casa la zia si sveglia e chiama l'Agenzia. Coincidenza?",
     "{A} pensa forte «sono su Marte»: sulla Terra il fratello lo ripete a cena e l'Agenzia si informa."
    ],
    "perde": [
     "{A} si concentra con la telepatia fino ad addormentarsi e al risveglio non ci crede più."
    ],
    "ferito": [
     "A forza di usare la telepatia, {A} ha un mal di testa che pulsa come un tamburo."
    ],
    "male": [
     "La telepatia prende solo il vicino marziano, che pensa al bucato: {A} finisce a stenderglielo, per anni."
    ]
   },
   "partenza": {
    "ok": [
     "{A} prova la telepatia col capo missione, che all'improvviso chiede notizie di Marte.",
     "Con la telepatia {A} manda i numeri giusti a un radioamatore, che li annota sul tovagliolo."
    ],
    "perde": [
     "Con la telepatia {A} pensa così forte che sveglia solo il gatto di casa. Esperimento chiuso."
    ],
    "ferito": [
     "La telepatia tenuta per ore lascia a {A} le sopracciglia accartocciate."
    ],
    "male": [
     "La telepatia di {A} arriva sulla Terra, ma la prendono per un sogno: si resta su Marte."
    ]
   },
   "finale": [
    "Con la telepatia un ingegnere sogna le istruzioni: parte e riporta {A} sulla Terra.",
    "La telepatia sveglia mamma e Agenzia insieme: il razzo arriva e {A} torna a casa."
   ]
  },
  "Il Desiderio alla Stella Cadente": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} chiede alla stella cadente di farsi sentire: passa una sonda proprio in quel momento. Contatto!",
     "Espresso il desiderio alla stella cadente, {A} sente la radio dire «vi sentiamo». Che caso!"
    ],
    "perde": [
     "{A} sbaglia il desiderio alla stella cadente e chiede una frittata: occasione sprecata."
    ],
    "ferito": [
     "Per il desiderio alla stella cadente {A} guarda in su tutta la notte: collo duro."
    ],
    "male": [
     "{A} esprime il desiderio alla stella cadente, ma era una lampadina: tocca disfare la valigia."
    ]
   },
   "partenza": {
    "ok": [
     "La stella cadente del desiderio di {A} illumina la rampa: si vede bene il bullone allentato.",
     "Dopo il desiderio alla stella cadente, {A} riceve il bollettino: partenze libere tra due giorni."
    ],
    "perde": [
     "{A} spende il desiderio alla stella cadente per ritrovare un calzino. Funziona, ma era l'unico."
    ],
    "ferito": [
     "Aspettando il desiderio alla stella cadente, {A} inciampa nel buio e si sbuccia il ginocchio."
    ],
    "male": [
     "La stella cadente va troppo veloce per il desiderio: {A} dice solo «vorrei» e resta su Marte."
    ]
   },
   "finale": [
    "Il desiderio alla stella cadente si avvera: un razzo sbaglia rotta, atterra e porta {A} sulla Terra.",
    "{A} chiude gli occhi sul desiderio alla stella cadente e li riapre su un razzo diretto a casa."
   ]
  },
  "Una Pila di Sedie": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} sale in cima a una pila di sedie con la torcia: un satellite vede una torre luminosa.",
     "Con una pila di sedie {A} raggiunge l'antenna e la gira verso la Terra: si sente un ciao."
    ],
    "perde": [
     "La pila di sedie di {A} viene giù come un domino e le sedie finiscono in venti pezzi."
    ],
    "ferito": [
     "La pila di sedie trema: {A} vola giù e si ritrova un livido grande quanto una fetta di torta."
    ],
    "male": [
     "La pila di sedie arriva al tetto, non alla Terra: {A} si siede in cima e ci resta, per anni."
    ]
   },
   "partenza": {
    "ok": [
     "Con una pila di sedie {A} raggiunge il portellone del razzo, tre metri più su. Si entra!",
     "{A} collauda la pila di sedie: regge, e dalla cima si vedono le navette in orbita. Si avvicinano!"
    ],
    "perde": [
     "I marziani si portano via la pila di sedie di {A} per la riunione di condominio."
    ],
    "ferito": [
     "Sedendosi in fretta sulla pila di sedie, {A} si schiaccia un dito tra due schienali."
    ],
    "male": [
     "La pila di sedie non va oltre il tetto: {A} scende, si mette in vestaglia e si prepara a svernare qui."
    ]
   },
   "finale": [
    "In cima alla pila di sedie {A} agguanta il portellone di un razzo di passaggio e va a casa.",
    "La pila di sedie attira un pilota curioso, che scende ridendo e porta {A} sulla Terra."
   ]
  },
  "Il Buco fino alla Terra": {
   "tag": "",
   "silenzio": {
    "ok": [
     "Scavando il buco fino alla Terra, {A} trova un vecchio cavo del telefono: c'è linea!",
     "Nel buco fino alla Terra {A} urla «ci sono!» e l'eco sveglia una sonda lì vicino."
    ],
    "perde": [
     "Il buco fino alla Terra crolla e si porta via la pala. {A} smette di scavare."
    ],
    "ferito": [
     "Dal buco fino alla Terra {A} esce con la sabbia anche dentro le orecchie."
    ],
    "male": [
     "Il buco fino alla Terra sbuca nella cantina di un marziano: {A} chiede scusa e si ferma a cena, per anni."
    ]
   },
   "partenza": {
    "ok": [
     "Il buco fino alla Terra porta {A} a una vecchia rimessa con taniche piene: ottimo bottino.",
     "Scavando il buco fino alla Terra, {A} trova un vecchio razzo da lucidare. Che colpo!"
    ],
    "perde": [
     "Il buco fino alla Terra di {A} si riempie d'acqua: i marziani lo trasformano in piscina."
    ],
    "ferito": [
     "Scava scava il buco fino alla Terra, {A} si riempie le mani di vesciche."
    ],
    "male": [
     "Il buco fino alla Terra è arrivato a tre metri e ne mancano milioni: {A} ne fa la sua cantina."
    ]
   },
   "finale": [
    "Scavando il buco fino alla Terra, {A} trova un tunnel dei marziani che sbuca nell'orto di casa.",
    "{A} trova un trenino in fondo al buco fino alla Terra e scende al capolinea: casa."
   ]
  },
  "Il Razzo Disegnato sul Muro": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} disegna il razzo sul muro enorme e rosso: un satellite lo scambia per vero e chiama.",
     "Il razzo disegnato sul muro ha sotto il numero di {A}: un turista lo legge e avvisa."
    ],
    "perde": [
     "Un marziano imbianca il razzo disegnato sul muro di {A}: le pareti non si sporcano."
    ],
    "ferito": [
     "Disegnando il razzo sul muro, {A} si infila il gesso nel naso e starnutisce tre ore."
    ],
    "male": [
     "Il razzo disegnato sul muro piace solo ai marziani: foto, applausi, e {A} rimane lì."
    ]
   },
   "partenza": {
    "ok": [
     "Ricopiando il razzo disegnato sul muro, {A} capisce dove va il bullone del razzo vero. Geniale!",
     "Il razzo disegnato sul muro ha pure la scala: {A} impara a memoria dove mettere i piedi."
    ],
    "perde": [
     "Una tempesta cancella il razzo disegnato sul muro, scaletta compresa. {A} non ne ha altri."
    ],
    "ferito": [
     "{A} disegna il razzo sul muro fin dove arriva e si stira la schiena."
    ],
    "male": [
     "Il razzo disegnato sul muro non decolla: {A} gli mette la cornice e resta su Marte a guardarlo."
    ]
   },
   "finale": [
    "Un ingegnere vede il razzo disegnato sul muro, lo costruisce uguale e riporta {A} sulla Terra.",
    "Il razzo disegnato sul muro diventa famoso: parte una missione che viene a prendere {A}. Casa!"
   ]
  },
  "Il Telefono coi Barattoli": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} usa il telefono coi barattoli sul vecchio cavo della sonda: dalla Terra rispondono «pronto!».",
     "Col filo del telefono coi barattoli fino all'antenna, la voce di {A} arriva a un signore di Terni."
    ],
    "perde": [
     "Il filo del telefono coi barattoli si spezza e {A} usa i due barattoli come bicchieri."
    ],
    "ferito": [
     "{A} parla nel telefono coi barattoli finché l'orlo non lascia un cerchio sulla bocca."
    ],
    "male": [
     "Nel telefono coi barattoli risponde solo il vicino marziano, che vuole silenzio: {A} va a dormire."
    ]
   },
   "partenza": {
    "ok": [
     "Col telefono coi barattoli {A} dà istruzioni al rover che apre la rampa. Funziona!",
     "Il filo del telefono coi barattoli si allunga fino al deposito: {A} si fa portare il carburante."
    ],
    "perde": [
     "Il telefono coi barattoli di {A} finisce nel tritarifiuti, con un rumore di ferraglia."
    ],
    "ferito": [
     "{A} tira il filo del telefono coi barattoli e si prende il barattolo sul naso."
    ],
    "male": [
     "Il telefono coi barattoli arriva a cento metri e non di più: {A} chiama solo il vicino e resta qui."
    ]
   },
   "finale": [
    "Col telefono coi barattoli {A} si fa sentire da un marinaio, che manda un pilota: si torna a casa!",
    "Il filo del telefono coi barattoli aggancia un razzo di passaggio: {A} sale e scende sulla Terra."
   ]
  },
  "Il Cartello «Siamo Qui»": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} alza il cartello «Siamo qui» sopra la base: una sonda lo fotografa e lo manda a Terra.",
     "Un pilota di passaggio vede la freccia luminosa del cartello «Siamo qui» di {A} e prende nota."
    ],
    "perde": [
     "Il cartello «Siamo qui» di {A} si spacca per il gelo e le lettere volano a una a una."
    ],
    "ferito": [
     "{A} tiene il cartello «Siamo qui» sopra la testa per ore: braccia di gomma."
    ],
    "male": [
     "Il cartello «Siamo qui» è girato verso il muro: nessuno lo legge e {A} resta un altro decennio."
    ]
   },
   "partenza": {
    "ok": [
     "{A} pianta il cartello «Siamo qui» al centro della pista: l'atterraggio ha un punto preciso.",
     "Un cargo vede il cartello «Siamo qui» e lancia a {A} una cassa di pezzi di ricambio."
    ],
    "perde": [
     "Un marziano si porta via il cartello «Siamo qui» di {A} e lo usa come tagliere."
    ],
    "ferito": [
     "Piantando il cartello «Siamo qui» {A} si dà il martello sul dito."
    ],
    "male": [
     "Il cartello «Siamo qui» sta dove non passa nessuno: {A} ci mette accanto la sdraio e resta su Marte."
    ]
   },
   "finale": [
    "Un equipaggio legge il cartello «Siamo qui», scende e carica {A}: rotta Terra!",
    "Il cartello «Siamo qui» compare al telegiornale della Terra: arriva il razzo e {A} torna a casa."
   ]
  },
  "Soffiare Tutti Insieme": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "{A} e i marziani soffiano tutti insieme sulla sabbia: un polverone così grande che la Terra se ne accorge.",
     "L'antenna è coperta di sabbia: {A} e i vicini ci soffiano tutti insieme e torna il segnale della Terra."
    ],
    "perde": [
     "{A} fa soffiare tutti insieme sulla radio: volano via anche gli appunti col piano. Addio piano."
    ],
    "ferito": [
     "A forza di soffiare tutti insieme, {A} resta con le guance a palloncino."
    ],
    "male": [
     "A soffiare tutti insieme si copre di sabbia il condominio: {A} resta a spazzare per un paio d'anni."
    ]
   },
   "partenza": {
    "ok": [
     "La rampa è piena di sabbia: {A} chiama i vicini, soffiano tutti insieme e il razzo è libero di muoversi.",
     "Si soffia tutti insieme dietro la vela e il razzetto di {A} scivola di dieci metri. Bel colpo!"
    ],
    "perde": [
     "Soffiando tutti insieme, {A} e i vicini fanno volare via il telo del razzo. Non torna più."
    ],
    "ferito": [
     "{A} soffia con tutti gli altri fino a vedere le stelle: deve sedersi."
    ],
    "male": [
     "Soffiano tutti insieme, ma un razzo non è una candelina: resta dov'è, e {A} pure."
    ]
   },
   "finale": [
    "Tutti i vicini soffiano insieme sulla vela del razzetto: {A} prende il largo e arriva fino alla Terra.",
    "I marziani hanno polmoni enormi: soffiano tutti insieme sulla vela e {A} vola fino a casa, sulla Terra!"
   ]
  },
  "Il Tasto «Indietro»": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} preme il tasto «Indietro» sulla radio: riparte l'ultima chiamata e la Terra risponde.",
     "Col tasto «Indietro» {A} torna al canale di prima, dove qualcuno stava ancora ascoltando."
    ],
    "perde": [
     "{A} preme il tasto «Indietro» venti volte finché il pulsante schizza via e sparisce."
    ],
    "ferito": [
     "Il tasto «Indietro» è duro: {A} lo pigia col pollice fino a farsi un bollino rosso."
    ],
    "male": [
     "Il tasto «Indietro» riporta {A} alla schermata con scritto «Marte». E lì resta."
    ]
   },
   "partenza": {
    "ok": [
     "Il tasto «Indietro» sul computer del razzo ripesca la rotta giusta: {A} la salva subito.",
     "{A} preme «Indietro» e il motore rifà la sequenza di avvio: stavolta parte la prima spia."
    ],
    "perde": [
     "Il tasto «Indietro» di {A} si incastra: il computer rifà sempre la stessa cosa. Si butta."
    ],
    "ferito": [
     "Premendo il tasto «Indietro» a occhi chiusi, {A} si dà un colpo al gomito."
    ],
    "male": [
     "Il tasto «Indietro» cancella tutto il piano di volo: per rifarlo {A} resta su Marte anni."
    ]
   },
   "finale": [
    "{A} preme «Indietro» sul navigatore e il razzo ripercorre la strada dell'andata, fino a casa.",
    "Il tasto «Indietro» fa rotta verso la Terra: {A} scende dove era partito, davanti al portone."
   ]
  },
  "La Corda Lanciata in Cielo": {
   "tag": "",
   "silenzio": {
    "ok": [
     "La corda lanciata in cielo si aggancia a un satellite: {A} la tira e il satellite manda il segnale.",
     "{A} lancia la corda in cielo con una bandierina in cima: la nota un astronauta di passaggio."
    ],
    "perde": [
     "La corda lanciata in cielo di {A} si impiglia in una roccia e si sfilaccia completamente."
    ],
    "ferito": [
     "La corda lanciata in cielo ricade e frusta {A} sul naso."
    ],
    "male": [
     "La corda lanciata in cielo torna sempre giù: {A} ci stende i calzini e la Terra aspetterà."
    ]
   },
   "partenza": {
    "ok": [
     "La corda lanciata in cielo si aggancia al razzo storto: {A} tira e lo raddrizza. Così può partire!",
     "{A} lancia la corda in cielo, e il nodo si aggancia al traino di un cargo. Primo aggancio!"
    ],
    "perde": [
     "Un marziano distratto si porta via la corda lanciata in cielo da {A}, arrotolata sul braccio."
    ],
    "ferito": [
     "Tirando la corda lanciata in cielo, {A} si brucia i palmi."
    ],
    "male": [
     "La corda lanciata in cielo è lunga venti metri e ne servono milioni: {A} ci fa un'altalena e resta."
    ]
   },
   "finale": [
    "La corda lanciata in cielo si aggancia a un razzo che torna: {A} si arrampica e scende a casa.",
    "Aggrappandosi alla corda lanciata in cielo, {A} si fa trainare fino alla Terra."
   ]
  },
  "La Torcia del Telefono": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} accende la torcia del telefono e fa lampi verso il cielo: un satellite risponde coi lampi.",
     "La torcia del telefono di {A} brilla nella notte: un astronomo capisce che lassù c'è qualcuno."
    ],
    "perde": [
     "{A} lascia la torcia del telefono accesa tutta la notte: batteria a zero e niente caricatore."
    ],
    "ferito": [
     "{A} si punta per sbaglio la torcia del telefono in faccia e vede pallini viola per ore."
    ],
    "male": [
     "La torcia del telefono non arriva nemmeno al cratere vicino. {A} aspetta la prossima missione."
    ]
   },
   "partenza": {
    "ok": [
     "Con la torcia del telefono {A} trova il cavo staccato del razzo nel buio e lo infila.",
     "La torcia del telefono di {A} fa da faro: un rover torna con una tanica di benzina."
    ],
    "perde": [
     "La torcia del telefono di {A} cade in un crepaccio, telefono compreso. Un triste puf."
    ],
    "ferito": [
     "{A} stringe la torcia del telefono tra i denti per liberare le mani: mascella indolenzita."
    ],
    "male": [
     "La torcia del telefono si spegne sul più bello, a batteria zero: {A} va a dormire, su Marte."
    ]
   },
   "finale": [
    "Un razzo segue nel buio la torcia del telefono di {A}: atterra, carica e riparte per la Terra.",
    "La torcia del telefono di {A} guida un equipaggio fino alla base: si parte per la Terra!"
   ]
  },
  "Chiedere Indicazioni": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} va a chiedere indicazioni alla vicina marziana, che conosce il numero della Terra a memoria.",
     "A forza di chiedere indicazioni, {A} trova un benzinaio spaziale con la radio accesa. Contatto!"
    ],
    "perde": [
     "A chiedere indicazioni, {A} riceve tre versioni diverse e butta la mappa nel cestino."
    ],
    "ferito": [
     "Chiedere indicazioni per tutto il cratere lascia a {A} un piede pieno di bolle."
    ],
    "male": [
     "{A} chiede indicazioni a tutto il cratere: nessuno sa dove stia la Terra. Si resta a cena, per anni."
    ]
   },
   "partenza": {
    "ok": [
     "{A} va a chiedere indicazioni ai marziani, che disegnano la scorciatoia sul tovagliolo.",
     "Chiedendo indicazioni, {A} viene a sapere che il cargo passa sabato alle otto."
    ],
    "perde": [
     "A chiedere indicazioni {A} si perde e regala la cartina al primo passante, per cortesia."
    ],
    "ferito": [
     "{A} annuisce tanto a chiedere indicazioni che ora ha il collo di un piccione."
    ],
    "male": [
     "{A} chiede indicazioni e trova la fila per la Terra: ha davanti seimila marziani, tutti con la valigia."
    ]
   },
   "finale": [
    "Chiedendo indicazioni {A} trova un tassista marziano che va proprio a casa sua, sulla Terra.",
    "Chiedendo indicazioni, {A} trova una marziana che la sa lunga: navetta presa, si torna a casa."
   ]
  },
  "Il Pallone Calciato Fortissimo": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} calcia il pallone fortissimo: vola su Marte leggero e rimbalza su una sonda, che chiama.",
     "Il pallone calciato fortissimo da {A} con un biglietto addosso finisce nella rete di una stazione."
    ],
    "perde": [
     "Il pallone calciato fortissimo da {A} sparisce dietro un cratere: era l'ultimo."
    ],
    "ferito": [
     "{A} calcia il pallone fortissimo ma prende il sasso accanto: alluce a palloncino."
    ],
    "male": [
     "Il pallone calciato fortissimo fa il giro e torna a sbattere sulla base: {A} fa il portiere qui."
    ]
   },
   "partenza": {
    "ok": [
     "Il pallone calciato fortissimo da {A} sblocca il portellone del razzo. Si apre!",
     "{A} calcia il pallone fortissimo contro la leva lontana: clic, la leva scende. Funziona!"
    ],
    "perde": [
     "Il pallone calciato fortissimo da {A} entra in orbita attorno a Marte. Resta solo il saluto."
    ],
    "ferito": [
     "Calciando il pallone fortissimo, {A} finisce a terra con uno stiramento alla coscia."
    ],
    "male": [
     "Il pallone calciato fortissimo rompe il vetro del razzo: {A} resta su Marte a cercare il vetraio."
    ]
   },
   "finale": [
    "Il pallone calciato fortissimo colpisce il tasto di un razzo, che si accende: {A} parte per la Terra.",
    "Il pallone calciato fortissimo richiama un equipaggio tifoso: {A} torna a casa cantando."
   ]
  },
  "Antenna Parabolica Gigante": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} gira l'antenna parabolica gigante di due dita e la Terra risponde: «vi sentiamo benissimo».",
     "Con un calzino {A} toglie la sabbia dall'antenna parabolica gigante: il segnale torna pulito."
    ],
    "perde": [
     "L'antenna parabolica gigante si stacca col vento e rotola nel cratere: {A} saluta il piatto."
    ],
    "ferito": [
     "Per pulire l'antenna parabolica gigante {A} sta al sole: scende col naso rosso come un peperone."
    ],
    "male": [
     "L'antenna parabolica gigante prende solo televendite: {A} compra una padella e si sistema qui."
    ]
   },
   "partenza": {
    "ok": [
     "Dall'antenna parabolica gigante arriva il bollettino del cielo: {A} sa che giovedì si può partire.",
     "{A} manda dall'antenna parabolica gigante le misure del razzo: la Terra risponde coi calcoli giusti."
    ],
    "perde": [
     "Il fulmine di sabbia centra l'antenna parabolica gigante: {A} si ritrova con un colabrodo."
    ],
    "ferito": [
     "{A} ruota a mano l'antenna parabolica gigante e si incastra il mignolo nella manovella."
    ],
    "male": [
     "L'antenna parabolica gigante dice che il prossimo passaggio è tra nove anni: {A} compra nove calendari."
    ]
   },
   "finale": [
    "Dall'antenna parabolica gigante la Terra sente tutto e manda un razzo: {A} rientra a casa.",
    "Con l'antenna parabolica gigante {A} guida l'astronave fino alla base: si sale e si va sulla Terra."
   ]
  },
  "Riparare il Motore": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} si mette a riparare il motore e il rombo di prova si sente fino alla Terra: «chi è lassù?».",
     "Riparando il motore {A} ricollega un filo che alimenta anche la radio: la Terra torna in linea."
    ],
    "perde": [
     "A forza di riparare il motore {A} lo smonta in mille pezzi e non sa più rimontarlo."
    ],
    "ferito": [
     "Dopo una notte a riparare il motore, {A} ha le mani nere d'olio che non vanno via."
    ],
    "male": [
     "Dopo aver finito di riparare il motore, {A} si ritrova tre viti in mano: non parte, si resta qui."
    ]
   },
   "partenza": {
    "ok": [
     "{A} prova a riparare il motore e al terzo giro tossisce, sbuffa e si accende per dieci secondi.",
     "Riparando il motore {A} trova il guasto: un tappo di yogurt nel tubo. Ora respira!"
    ],
    "perde": [
     "Appena {A} finisce di riparare il motore, il pezzo più grosso schizza in orbita. Perso."
    ],
    "ferito": [
     "Riparando il motore, {A} si becca uno sbuffo di vapore in faccia: sopracciglia arricciate."
    ],
    "male": [
     "Riparare il motore porta via tutto il giorno: la finestra di lancio si chiude e {A} resta su Marte."
    ]
   },
   "finale": [
    "Riparare il motore è servito: ruggisce al primo colpo e {A} vola fino alla Terra.",
    "Il motore che {A} ha riparato tiene fino all'ultimo metro: atterraggio sul prato di casa!"
   ]
  },
  "Passaggio dai Marziani": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} chiede un passaggio dai marziani: loro, gentilissimi, telefonano prima alla Terra per avvisare.",
     "Il marziano del passaggio dai marziani ha la radio accesa: {A} può salutare casa."
    ],
    "perde": [
     "Il passaggio dai marziani salta: la riunione di condominio marziana ha votato contro. {A} firma il verbale."
    ],
    "ferito": [
     "Aspettando il passaggio dai marziani, {A} si siede sulla loro panchina appena dipinta: sedere verde."
    ],
    "male": [
     "Il passaggio dai marziani arriva solo al secondo cratere: {A} ringrazia e resta su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "I marziani confermano il passaggio: {A} si presenta con una torta e loro segnano sul calendario.",
     "{A} fa un giro di prova col passaggio dai marziani: sedili piccoli ma si sta comodi."
    ],
    "perde": [
     "{A} parla al passaggio dai marziani durante l'orario di silenzio: invito ritirato per sempre."
    ],
    "ferito": [
     "{A} sale sul disco del passaggio dai marziani, che ha il tetto basso: bernoccolo in fronte."
    ],
    "male": [
     "Il passaggio dai marziani vuole il modulo in triplice copia: {A} si mette in fila e resta su Marte."
    ]
   },
   "finale": [
    "I marziani mantengono la promessa del passaggio e lasciano {A} davanti a casa, sulla Terra.",
    "Il passaggio dai marziani arriva sulla Terra con le quattro frecce: {A} scende e saluta educatamente."
   ]
  },
  "Rotta Calcolata al Computer": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} manda la rotta calcolata al computer a un satellite, che risponde coi numeri giusti: contatto!",
     "La rotta calcolata al computer mostra dove si trova {A} e il file arriva fino alla Terra."
    ],
    "perde": [
     "Il computer si spegne a metà dei conti e la rotta calcolata al computer sparisce con lui. {A} sospira."
    ],
    "ferito": [
     "{A} fissa la rotta calcolata al computer finché gli occhi fanno puntini verdi."
    ],
    "male": [
     "La rotta calcolata al computer porta dentro un cratere: {A} la appende in cucina come un quadro."
    ]
   },
   "partenza": {
    "ok": [
     "La rotta calcolata al computer passa tutti i controlli: {A} tira un sospiro e mette il segnalibro.",
     "{A} prova la rotta calcolata al computer sul modellino: arriva sulla Terra di carta al primo colpo."
    ],
    "perde": [
     "Un aggiornamento del computer cancella la rotta calcolata al computer: {A} non ricorda un numero."
    ],
    "ferito": [
     "{A} digita la rotta calcolata al computer tutta la notte: polso che scricchiola."
    ],
    "male": [
     "La rotta calcolata al computer passa da Saturno e dura trent'anni: {A} dice no e disfa lo zaino."
    ]
   },
   "finale": [
    "Con la rotta calcolata al computer {A} scivola tra i pianeti e scende sulla Terra senza una curva sbagliata.",
    "La rotta calcolata al computer porta {A} fino al cortile di casa, con due minuti di anticipo."
   ]
  },
  "Satellite di Passaggio": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} fa lampeggiare uno specchio quando c'è il satellite di passaggio: la Terra riceve il codice.",
     "Il satellite di passaggio rimbalza la voce di {A} fino a casa: la Terra risponde «forte e chiaro»."
    ],
    "perde": [
     "Il satellite di passaggio si rompe mentre {A} lo saluta, e cade in pezzetti oltre il cratere."
    ],
    "ferito": [
     "{A} corre dietro al satellite di passaggio guardando in su e finisce in una buca: caviglia gonfia."
    ],
    "male": [
     "Il satellite di passaggio passa mentre {A} dorme: ripassa tra cinque anni. Buon riposo!"
    ]
   },
   "partenza": {
    "ok": [
     "Il satellite di passaggio manda a {A} la mappa dei venti: la partenza si fa più vicina.",
     "{A} aggancia il segnale del satellite di passaggio e il computer di bordo si sveglia."
    ],
    "perde": [
     "Il satellite di passaggio va fuori orbita e non torna più: {A} ci aveva già contato."
    ],
    "ferito": [
     "Per seguire il satellite di passaggio col binocolo, {A} ha il segno rosso intorno agli occhi."
    ],
    "male": [
     "Il satellite di passaggio non porta passeggeri: {A} lo saluta e resta su Marte in ciabatte."
    ]
   },
   "finale": [
    "Il satellite di passaggio dà le coordinate a un razzo, che carica {A} e rientra sulla Terra.",
    "Grazie al satellite di passaggio la Terra trova {A} e spedisce un razzo: si torna a casa!"
   ]
  },
  "Missione di Recupero": {
   "tag": "",
   "silenzio": {
    "ok": [
     "La missione di recupero manda un messaggio: «restate lì». {A} non aveva altri programmi.",
     "{A} sente il bip della missione di recupero sulla radio: stanno cercando proprio questo cratere."
    ],
    "perde": [
     "La missione di recupero viene annullata per tagli al bilancio: {A} stacca il poster."
    ],
    "ferito": [
     "Dal salto di gioia per la missione di recupero, {A} sbatte sul soffitto e vede le stelline."
    ],
    "male": [
     "La missione di recupero è partita, ma per un altro astronauta: {A} aspetta la prossima missione."
    ]
   },
   "partenza": {
    "ok": [
     "La missione di recupero manda un pacco di prova: {A} trova la tuta su misura e il biglietto.",
     "La missione di recupero passa bassa: {A} fa segno dal tetto e loro agitano le mani."
    ],
    "perde": [
     "La missione di recupero sbaglia cratere, carica un sasso e torna sulla Terra: {A} l'ha persa."
    ],
    "ferito": [
     "{A} prepara le valigie per la missione di recupero e si chiude un dito nella cerniera."
    ],
    "male": [
     "La missione di recupero ha un posto solo ed è già del vicino: {A} si fa un tè e saluta."
    ]
   },
   "finale": [
    "La missione di recupero atterra, apre il portellone e porta {A} sulla Terra con tanto di coperta.",
    "Eccola: la missione di recupero trova {A} e la sera si cena tutti a casa."
   ]
  },
  "Modulo di Decollo": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} attiva la luce del modulo di decollo: di notte si vede fino in orbita e qualcuno risponde.",
     "Nel modulo di decollo c'è una radio d'emergenza: {A} la accende e dalla Terra arriva un «presente»."
    ],
    "perde": [
     "{A} preme il tasto sbagliato e il modulo di decollo parte vuoto verso le stelle."
    ],
    "ferito": [
     "{A} si chiude nel modulo di decollo per provare la radio, suda troppo e ha un faccione a pomodoro."
    ],
    "male": [
     "Il modulo di decollo ha il serbatoio a secco: {A} lo trasforma in ripostiglio, tanto non parte."
    ]
   },
   "partenza": {
    "ok": [
     "Il modulo di decollo fa un balzo di prova di un metro e torna giù: {A} prende nota.",
     "{A} finisce di avvitare il modulo di decollo: le luci interne si accendono tutte verdi."
    ],
    "perde": [
     "Alla prova, il modulo di decollo di {A} si rovescia e si apre in due gusci."
    ],
    "ferito": [
     "Al collaudo del modulo di decollo, {A} si siede sul tasto dell'espulsione: gran volo, sedere dolente."
    ],
    "male": [
     "Il modulo di decollo regge cinquanta chili, e con le valigie {A} ne fa di più: si resta."
    ]
   },
   "finale": [
    "Il modulo di decollo si accende in un botto di polvere rossa e {A} fila dritto sulla Terra.",
    "Dentro il modulo di decollo {A} conta fino a zero: il prossimo panorama è il mare di casa."
   ]
  },
  "Carburante Fatto in Casa": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} brucia un po' di carburante fatto in casa in una fiammata verde: la vedono da un telescopio.",
     "Col carburante fatto in casa {A} riaccende il generatore e la radio torna in vita: Terra in linea."
    ],
    "perde": [
     "Il carburante fatto in casa evapora nella notte: {A} trova il bidone vuoto e un odore di aceto."
    ],
    "ferito": [
     "{A} annusa il carburante fatto in casa dentro la base e starnutisce a raffica."
    ],
    "male": [
     "Il carburante fatto in casa puzza di cavolo e non brucia: {A} apre le finestre e si rimette il pigiama."
    ]
   },
   "partenza": {
    "ok": [
     "Con il carburante fatto in casa il motore di {A} tossisce e gira tre secondi: prima neanche uno.",
     "{A} azzecca la ricetta del carburante fatto in casa: la spia del serbatoio diventa verde."
    ],
    "perde": [
     "{A} rovescia il bidone del carburante fatto in casa: il pavimento beve ogni goccia."
    ],
    "ferito": [
     "Mescolando il carburante fatto in casa, {A} si macchia il naso di blu che non va via."
    ],
    "male": [
     "Col carburante fatto in casa il razzo parte e torna indietro: {A} rimane, con la puzza."
    ]
   },
   "finale": [
    "Il carburante fatto in casa spinge il razzo fino alla Terra: {A} atterra e sente profumo di casa.",
    "Con una scorta di carburante fatto in casa {A} fila sulla Terra, lasciando una scia che profuma di torta."
   ]
  },
  "SOS con le Pietre": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} compone l'SOS con le pietre più grandi: un satellite lo fotografa e scatta l'allarme.",
     "L'SOS con le pietre di {A} si vede così bene che la Terra risponde «messaggio ricevuto»."
    ],
    "perde": [
     "I marziani raccolgono l'SOS con le pietre e ci fanno il muretto del giardino. {A} applaude il muretto."
    ],
    "ferito": [
     "{A} sposta sassi per l'SOS con le pietre e ha la schiena piegata a virgola."
    ],
    "male": [
     "Un rover spazza l'SOS con le pietre, ne resta una O: {A} aspetta la prossima missione."
    ]
   },
   "partenza": {
    "ok": [
     "Col SOS con le pietre {A} disegna pure la freccia per atterrare: una sonda la segue.",
     "{A} dipinge di bianco l'SOS con le pietre: ora si vede anche dal cielo di notte."
    ],
    "perde": [
     "L'SOS con le pietre viene multato come ingombro: i marziani lo portano in discarica e {A} paga."
    ],
    "ferito": [
     "Un sasso del SOS con le pietre cade sul piede di {A}: cinque dita a palloncino."
    ],
    "male": [
     "L'SOS con le pietre si legge SQS e nessuno capisce: {A} ci pianta i gerani e resta su Marte."
    ]
   },
   "finale": [
    "Un comandante legge l'SOS con le pietre, atterra e porta {A} dritto sulla Terra.",
    "L'SOS con le pietre finisce al telegiornale: parte un razzo e {A} torna a casa tra i festeggiamenti."
   ]
  },
  "Razzo a Due Posti": {
   "tag": "",
   "silenzio": {
    "ok": [
     "Il razzo a due posti ha il lampeggiante: {A} lo accende e un astronomo scrive «eccovi».",
     "{A} usa la radio del razzo a due posti, quella del sedile davanti: la Terra risponde al secondo tentativo."
    ],
    "perde": [
     "{A} prova il clacson del razzo a due posti e il razzo si accende e se ne va da solo."
    ],
    "ferito": [
     "Nel razzo a due posti {A} si siede sul cambio: cammina a gambe larghe fino a sera."
    ],
    "male": [
     "Il razzo a due posti vuole due piloti: {A} resta su Marte a tenere il secondo sedile."
    ]
   },
   "partenza": {
    "ok": [
     "{A} sistema i sedili del razzo a due posti: c'è posto anche per le valigie. Un bel passo.",
     "Il razzo a due posti si accende e fa vibrare la base: {A} si mette a ridere."
    ],
    "perde": [
     "Il razzo a due posti decolla in prova senza nessuno a bordo: {A} fa ciao al finestrino."
    ],
    "ferito": [
     "{A} allaccia la cintura del razzo a due posti al contrario e si annoda come un salame."
    ],
    "male": [
     "Il razzo a due posti ha una ruota a terra e il meccanico passa tra un anno: {A} si mette in pigiama."
    ]
   },
   "finale": [
    "Il razzo a due posti vola liscio fino a casa: {A} mette le valigie sul sedile libero.",
    "Con il razzo a due posti {A} arriva sulla Terra e parcheggia sul marciapiede, con le quattro frecce."
   ]
  },
  "Ascensore Spaziale": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} preme il campanello dell'ascensore spaziale: in cima risponde un portiere che avvisa la Terra.",
     "Sull'ascensore spaziale {A} sale fino al piano del segnale: il telefono torna a prendere."
    ],
    "perde": [
     "I cavi dell'ascensore spaziale si spezzano mentre {A} chiama: cabina giù, fine del servizio."
    ],
    "ferito": [
     "Nell'ascensore spaziale suona la stessa canzone per ore: {A} la canticchia e non riesce a smettere."
    ],
    "male": [
     "L'ascensore spaziale è fuori servizio e il tecnico passa tra anni: {A} si siede e aspetta, per anni."
    ]
   },
   "partenza": {
    "ok": [
     "{A} prova l'ascensore spaziale fino al terzo piano: sale liscio, c'è pure lo specchio.",
     "La pulsantiera dell'ascensore spaziale si accende di verde: {A} preme «Orbita» e suona il din."
    ],
    "perde": [
     "L'ascensore spaziale si blocca a metà e viene smontato: a {A} rimane soltanto il pulsante."
    ],
    "ferito": [
     "L'ascensore spaziale parte di scatto e {A} ha lo stomaco in gola per un'ora."
    ],
    "male": [
     "L'ascensore spaziale vuole l'abbonamento e la coda arriva al cratere: {A} ci ripensa e torna in base."
    ]
   },
   "finale": [
    "L'ascensore spaziale fa din all'ultimo piano: {A} esce e si trova sulla Terra, sotto casa.",
    "Piano dopo piano l'ascensore spaziale porta {A} fino alla navetta che atterra sulla Terra."
   ]
  },
  "Rampa Magnetica": {
   "tag": "",
   "silenzio": {
    "ok": [
     "La rampa magnetica fa impazzire le bussole dei satelliti: dalla Terra vengono a sapere di {A}.",
     "La rampa magnetica fa ronzare tutte le antenne: il messaggio di {A} parte fortissimo."
    ],
    "perde": [
     "La rampa magnetica si accende troppo forte, attira i pentolini e si fonde. {A} ha un blocco di ferro."
    ],
    "ferito": [
     "La rampa magnetica acchiappa la cerniera di {A} e tira: pizzicotto viola sulla pancia."
    ],
    "male": [
     "La rampa magnetica attira i cucchiai di tutto il condominio marziano: {A} resta su Marte a restituirli."
    ]
   },
   "partenza": {
    "ok": [
     "Sulla rampa magnetica {A} fa scivolare una padella: schizza in cielo. Funziona eccome!",
     "{A} lucida la rampa magnetica con uno straccio e le spie diventano tutte blu."
    ],
    "perde": [
     "La rampa magnetica sparisce sotto una duna e {A} la cerca con la paletta, inutilmente."
    ],
    "ferito": [
     "La rampa magnetica tira su il cucchiaio di {A} insieme alla mano: livido tondo."
    ],
    "male": [
     "La rampa magnetica ha la corrente staccata per una vecchia bolletta: non si parte, e {A} resta qui."
    ]
   },
   "finale": [
    "La rampa magnetica sputa il razzo in cielo e {A} atterra sulla Terra in un lampo.",
    "La rampa magnetica lancia {A} nello spazio senza un filo di benzina: dritto fino alla Terra!"
   ]
  },
  "Laser verso la Terra": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} punta il laser verso la Terra e accende: un osservatorio risponde con un puntino verde.",
     "Col laser verso la Terra {A} scrive «aiuto» su una nuvola: laggiù tutti guardano in su."
    ],
    "perde": [
     "{A} punta il laser verso la Terra per ore e il cristallo dentro si crepa: spento per sempre."
    ],
    "ferito": [
     "Puntando il laser verso la Terra, {A} si abbaglia e per un'ora vede una macchia viola."
    ],
    "male": [
     "Il laser verso la Terra centra la Luna invece: {A} aspetta la prossima missione."
    ]
   },
   "partenza": {
    "ok": [
     "Col laser verso la Terra {A} manda la data e riceve «ok»: c'è un appuntamento.",
     "{A} punta il laser verso la Terra su un satellite, che rimanda la rotta giusta."
    ],
    "perde": [
     "Un marziano sequestra il laser verso la Terra di {A}: gli entrava dalla finestra."
    ],
    "ferito": [
     "{A} tiene il laser verso la Terra a braccio teso per un'ora: spalla di legno."
    ],
    "male": [
     "Sulla Terra il laser sembra una luce da discoteca: ballano tutti, ma per {A} non parte nessuno."
    ]
   },
   "finale": [
    "Il laser verso la Terra guida un razzo come un filo di luce: {A} sale e si torna a casa.",
    "Il laser verso la Terra fa da filo di luce: il razzo lo segue fino a {A} e lo riporta a casa."
   ]
  },
  "Rimorchiatore Spaziale": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} sente il rimorchiatore spaziale alla radio: sta lavorando qui vicino e avvisa la Terra.",
     "Il rimorchiatore spaziale passa e suona la sirena: {A} risponde con due pentole e si capiscono."
    ],
    "perde": [
     "Il rimorchiatore spaziale finisce in panne e tocca aspettare che lo rimorchino: {A} strappa il volantino."
    ],
    "ferito": [
     "Il rimorchiatore spaziale lancia il gancio troppo vicino: {A} ha un bernoccolo a forma di uncino."
    ],
    "male": [
     "Il rimorchiatore spaziale traina solo veicoli, non persone: {A} resta su Marte, a piedi."
    ]
   },
   "partenza": {
    "ok": [
     "Il rimorchiatore spaziale aggancia il razzo per prova e lo alza di un metro: {A} batte le mani.",
     "{A} paga il rimorchiatore spaziale in biscotti: il capitano promette un traino domenica."
    ],
    "perde": [
     "Il rimorchiatore spaziale se ne va con la catena spezzata e non si fa più vivo con {A}."
    ],
    "ferito": [
     "{A} si aggrappa al cavo del rimorchiatore spaziale e torna a terra con le mani che bruciano."
    ],
    "male": [
     "Il rimorchiatore spaziale chiede il libretto del razzo, che non c'è: per {A} niente traino, mai più."
    ]
   },
   "finale": [
    "Il rimorchiatore spaziale aggancia il razzo e traina {A} fino alla Terra, senza fretta.",
    "Al traino del rimorchiatore spaziale, {A} rientra sulla Terra e saluta i passanti dal finestrino."
   ]
  },
  "Codice Morse": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} batte il codice Morse sul tasto della radio: un radioamatore sulla Terra risponde «tic tac».",
     "Col codice Morse fatto a colpi di torcia, {A} avvisa un satellite: ricevuto, ben scritto."
    ],
    "perde": [
     "A forza di battere il codice Morse, {A} spacca l'unico mestolo: fine delle trasmissioni."
    ],
    "ferito": [
     "{A} batte il codice Morse sul tavolo finché il dito indice diventa tondo come un'oliva."
    ],
    "male": [
     "{A} sbaglia due lettere del codice Morse: la Terra capisce «pizza», non parte nessuno e si resta qui."
    ]
   },
   "partenza": {
    "ok": [
     "Col codice Morse {A} chiede l'orario e la Terra risponde: partenza venerdì. Fantastico!",
     "{A} impara il codice Morse delle manovre: il razzo di prova segue ogni bip."
    ],
    "perde": [
     "Col codice Morse parte la frase sbagliata: la Terra annulla la spedizione e {A} smette di battere."
    ],
    "ferito": [
     "Dopo tanto codice Morse, {A} parla a punti e linee: la lingua si annoda."
    ],
    "male": [
     "Il codice Morse è lentissimo: per finire la frase ci vogliono anni, e {A} intanto resta su Marte."
    ]
   },
   "finale": [
    "Lettera dopo lettera col codice Morse, {A} guida il razzo fino alla base e torna sulla Terra.",
    "Il codice Morse trova l'ultimo capitano che lo capisce ancora: passaggio per {A}, a casa!"
   ]
  },
  "Razzo a Energia Solare": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} accende il razzo a energia solare: i pannelli brillano tanto che dalla Terra chiedono chi è.",
     "Il razzo a energia solare alimenta la radio di bordo: {A} parla con la Terra senza interruzioni."
    ],
    "perde": [
     "Il razzo a energia solare perde i pannelli in una tempesta: {A} non li ritrova più."
    ],
    "ferito": [
     "{A} pulisce i pannelli del razzo a energia solare a mezzogiorno: naso rosso fuoco."
    ],
    "male": [
     "Il razzo a energia solare si ricarica in sette anni: {A} infila la vestaglia e accende la tv."
    ]
   },
   "partenza": {
    "ok": [
     "Il razzo a energia solare fa il pieno di sole e le spie passano tutte al verde: {A} fischietta.",
     "{A} gira i pannelli del razzo a energia solare verso il sole: carica al doppio della velocità."
    ],
    "perde": [
     "Un marziano usa un pannello del razzo a energia solare di {A} come slitta. Addio pannello."
    ],
    "ferito": [
     "Aspettando che il razzo a energia solare si carichi, {A} si addormenta al sole: abbronzatura a strisce."
    ],
    "male": [
     "Il razzo a energia solare si spegne a ogni nuvola di sabbia, e ce ne sono sempre: {A} resta qui."
    ]
   },
   "finale": [
    "Col pieno di sole, il razzo a energia solare porta {A} sulla Terra senza un euro di benzina.",
    "Il razzo a energia solare segue la luce fino a casa: {A} scende sulla Terra e si mette gli occhiali."
   ]
  },
  "Segnali di Fumo": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} accende i segnali di fumo nel camino della serra: dall'alto un satellite vede le nuvolette.",
     "Coi segnali di fumo {A} scrive due cerchi e un quadrato: la Terra li legge come «ci siamo»."
    ],
    "perde": [
     "I marziani vietano i segnali di fumo per i panni stesi: coperta e fornello sequestrati a {A}."
    ],
    "ferito": [
     "{A} si mette in mezzo ai segnali di fumo e ora puzza di affumicato fino ai capelli."
    ],
    "male": [
     "I segnali di fumo restano tutti chiusi nella base: nessuno li vede e {A} apre le finestre della nuova casa."
    ]
   },
   "partenza": {
    "ok": [
     "Coi segnali di fumo {A} indica il vento e un pilota di passaggio annuisce dalla cabina.",
     "{A} usa i segnali di fumo per segnare la pista: un cargo di prova la trova subito."
    ],
    "perde": [
     "{A} brucia anche la coperta dei segnali di fumo: non resta niente con cui farli."
    ],
    "ferito": [
     "Sventolando i segnali di fumo, {A} tossisce a colpi per tutto il pomeriggio."
    ],
    "male": [
     "I segnali di fumo attirano l'amministratore del cratere: multa e {A} resta a pagarla a rate."
    ]
   },
   "finale": [
    "Un astronauta vede i segnali di fumo, scende a vedere chi cucina e porta {A} sulla Terra.",
    "I segnali di fumo formano una freccia enorme: il razzo atterra accanto a {A} e si torna a casa."
   ]
  },
  "Aquilone": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} fa volare l'aquilone con una lucina in cima: da un satellite sembra una stella nuova.",
     "L'aquilone di {A} porta su il biglietto, che finisce nel parabrezza di una sonda."
    ],
    "perde": [
     "L'aquilone di {A} strappa il filo e se ne va oltre il cratere, col biglietto."
    ],
    "ferito": [
     "Il filo dell'aquilone si arrotola intorno alle gambe di {A}: tutta la sera col passo da pinguino."
    ],
    "male": [
     "Senza vento l'aquilone non si alza mai: {A} lo appende sopra il letto della base, che ormai è casa."
    ]
   },
   "partenza": {
    "ok": [
     "L'aquilone mostra che il vento è giusto: {A} segna la data sul calendario.",
     "{A} lega all'aquilone un cavetto e solleva un pezzo leggero fino al razzo. Che trovata!"
    ],
    "perde": [
     "L'aquilone di {A} si impiglia in un satellite e parte con lui: bye bye."
    ],
    "ferito": [
     "Lanciando l'aquilone controvento, {A} se lo prende sulla fronte: segno a forma di rombo."
    ],
    "male": [
     "L'aquilone tira forte, ma non fino alla Terra: {A} resta su Marte a farlo volare."
    ]
   },
   "finale": [
    "L'aquilone gigante prende il vento solare e trascina {A} fino al parco di casa. Terra!",
    "Un equipaggio insegue l'aquilone di {A}, atterra e dà un passaggio fino alla Terra."
   ]
  },
  "Concerto di Tamburi": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "{A} dà un concerto di tamburi sulle pentole: la sonda vicina trema e manda la registrazione.",
     "Il concerto di tamburi di {A} fa vibrare l'antenna: la Terra sente ritmo e chiede il bis."
    ],
    "perde": [
     "{A} ci dà così dentro col concerto di tamburi che le pentole si sfondano: fine della batteria."
    ],
    "ferito": [
     "Dopo il concerto di tamburi, a {A} fischiano le orecchie come un bollitore."
    ],
    "male": [
     "I marziani sequestrano i tamburi del concerto per schiamazzi: la Terra non sente e {A} resta qui."
    ]
   },
   "partenza": {
    "ok": [
     "Il concerto di tamburi scuote la sabbia dal razzo e {A} trova il portellone libero.",
     "{A} scandisce col concerto di tamburi i passi del collaudo: tutto parte al momento giusto."
    ],
    "perde": [
     "Il concerto di tamburi fa crollare la rastrelliera e l'ultimo tamburo rotola via da {A}."
    ],
    "ferito": [
     "Una bacchettata del concerto di tamburi scivola sul pollice di {A}: gonfio e blu."
    ],
    "male": [
     "Il concerto di tamburi conquista i marziani: {A} deve dirigere la loro banda e resta su Marte."
    ]
   },
   "finale": [
    "Il concerto di tamburi si sente fino in orbita: un equipaggio scende a ballare e porta {A} a casa.",
    "Il concerto di tamburi si sente fino a un razzo di passaggio: scende a vedere e riporta {A} sulla Terra."
   ]
  },
  "Fionda Gigante": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} carica la fionda gigante con una palla di calzini e biglietto: colpisce il satellite giusto.",
     "Con la fionda gigante {A} spara un razzetto luminoso: un bambino sulla Terra lo vede e dice ciao."
    ],
    "perde": [
     "L'elastico della fionda gigante si spezza e frusta il palo: {A} ne ricava un braccialetto."
    ],
    "ferito": [
     "La fionda gigante scatta prima del tempo e {A} si prende l'elastico sul sedere."
    ],
    "male": [
     "La fionda gigante lancia il messaggio al vicino di casa: {A} aspetta la prossima missione."
    ]
   },
   "partenza": {
    "ok": [
     "{A} prova la fionda gigante con un sacco di patate: vola oltre il cratere. Forza ce n'è!",
     "{A} tende la fionda gigante tra due paletti più robusti: stavolta regge il tiro. Un bel passo!"
    ],
    "perde": [
     "La fionda gigante si spacca al primo lancio di prova: {A} ne tiene un pezzo per ricordo."
    ],
    "ferito": [
     "{A} si lancia in prova con la fionda gigante e atterra di faccia: naso a patata."
    ],
    "male": [
     "La fionda gigante tira forte, ma non oltre il secondo cratere: {A} va a recuperarlo e si ferma qui."
    ]
   },
   "finale": [
    "La fionda gigante spara {A} fino al razzo in orbita, che rientra sulla Terra.",
    "Un tiro perfetto della fionda gigante: {A} attraversa il cielo e atterra tra le foglie del giardino di casa."
   ]
  },
  "Lettera all'Agenzia Spaziale": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} spedisce la lettera all'Agenzia Spaziale: l'impiegato la legge e telefona subito.",
     "La lettera di {A} all'Agenzia Spaziale viaggia col francobollo marziano e arriva: rispondono «ricevuta»!"
    ],
    "perde": [
     "{A} rilegge la lettera all'Agenzia Spaziale, si pente di una frase e la strappa. Senza copia."
    ],
    "ferito": [
     "Leccando la busta della lettera all'Agenzia Spaziale, {A} si taglia la lingua col bordo."
    ],
    "male": [
     "La lettera all'Agenzia Spaziale torna con «destinatario trasferito»: {A} cambia indirizzo: Marte."
    ]
   },
   "partenza": {
    "ok": [
     "Risposta alla lettera all'Agenzia Spaziale: «modulo accettato». A {A} manca solo il timbro.",
     "La lettera all'Agenzia Spaziale funziona: {A} riceve per risposta la data del volo!"
    ],
    "perde": [
     "Il postino marziano scambia la lettera all'Agenzia Spaziale per pubblicità e la butta. {A} sospira."
    ],
    "ferito": [
     "Scrivendo la quinta lettera all'Agenzia Spaziale, {A} si riempie il dito di calli e inchiostro."
    ],
    "male": [
     "La lettera all'Agenzia Spaziale è protocollata, risposta fra dieci anni: {A} compra una pianta."
    ]
   },
   "finale": [
    "L'Agenzia risponde alla lettera con un razzo vero: {A} firma la ricevuta e torna sulla Terra.",
    "La lettera all'Agenzia Spaziale commuove tutto l'ufficio: mandano a prendere {A} in giornata."
   ]
  },
  "Chiamata in Attesa": {
   "tag": "",
   "silenzio": {
    "ok": [
     "Dopo ore di chiamata in attesa, risponde un operatore e {A} dà l'indirizzo: Marte, base due.",
     "La chiamata in attesa passa al numero cinque in coda: {A} sente la voce della Terra in fondo."
    ],
    "perde": [
     "La chiamata in attesa si chiude da sola dopo nove ore e il credito di {A} è finito."
    ],
    "ferito": [
     "La musichetta della chiamata in attesa è entrata in testa a {A}, che ora la canticchia anche dormendo."
    ],
    "male": [
     "La chiamata in attesa dice «lei è il numero 40.000»: {A} si sistema sul divano, su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "Alla chiamata in attesa risponde il reparto lanci: {A} prenota il posto finestrino.",
     "Il nastro della chiamata in attesa dice «prema 1 per tornare»: {A} preme e suona bene."
    ],
    "perde": [
     "{A} sbaglia tasto nella chiamata in attesa e finisce ai reclami: cade la linea e non riprende più."
    ],
    "ferito": [
     "Tenendo la chiamata in attesa con la spalla per ore, {A} ha il collo a virgola."
    ],
    "male": [
     "La chiamata in attesa chiude con «richiami lunedì», ma qui un lunedì dura mesi: {A} resta su Marte."
    ]
   },
   "finale": [
    "Finalmente la chiamata in attesa passa a un umano, che manda il razzo: {A} torna a casa.",
    "Il centralino si stufa di tenere {A} in chiamata in attesa e manda un razzo: si torna sulla Terra!"
   ]
  },
  "Razzo ad Acqua": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} spara il razzo ad acqua col biglietto: diventa una cometa di ghiaccio e un telescopio la avvista.",
     "Il razzo ad acqua di {A} fa un arcobaleno nel cielo: la Terra lo vede e chiede informazioni."
    ],
    "perde": [
     "{A} usa l'ultima bottiglia del razzo ad acqua: si spacca in volo e resta il tappo."
    ],
    "ferito": [
     "Pompando il razzo ad acqua, {A} si fa la doccia gelata: naso gocciolante e raffreddore."
    ],
    "male": [
     "Il razzo ad acqua arriva a otto metri e torna giù: {A} si asciuga e rinuncia alla Terra."
    ]
   },
   "partenza": {
    "ok": [
     "{A} pompa il razzo ad acqua e vola alto venti metri: per una bottiglia è un record!",
     "Il razzo ad acqua di prova trascina un biglietto fino alla rampa: {A} capisce la traiettoria."
    ],
    "perde": [
     "Il razzo ad acqua congela di notte e si spacca: {A} ha un ghiacciolo gigante."
    ],
    "ferito": [
     "Il razzo ad acqua parte di lato e colpisce il sedere di {A}: fradici i pantaloni."
    ],
    "male": [
     "Il razzo ad acqua non ha abbastanza acqua per la Terra: {A} resta a innaffiare i pomodori."
    ]
   },
   "finale": [
    "Cento bottiglie di razzo ad acqua legate insieme: {A} schizza fino alla Terra. Splash, a casa!",
    "Il razzo ad acqua prende spinta e {A} ammara nella piscina di casa, tra gli schizzi."
   ]
  },
  "Passaggio da una Meteora": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} appiccica un messaggio gigante alla meteora di passaggio: sulla Terra lo leggono col naso in su.",
     "{A} lega alla meteora di passaggio un lenzuolo rosso: un telescopio lo nota e dà l'allarme."
    ],
    "perde": [
     "La meteora del passaggio si sbriciola prima di partire: {A} raccoglie un sassolino ricordo."
    ],
    "ferito": [
     "La meteora del passaggio passa così vicina che {A} si ritrova la frangia bruciacchiata."
    ],
    "male": [
     "La meteora del passaggio va dalla parte di Giove: {A} le fa ciao e resta su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "{A} prende le misure della meteora di passaggio: c'è un posto a sedere, serve solo un cuscino.",
     "La meteora del passaggio rallenta un attimo: {A} riesce a toccarla con la punta del guanto."
    ],
    "perde": [
     "La meteora del passaggio si schianta in un cratere prima della partenza: {A} disfa la valigia."
    ],
    "ferito": [
     "Saltando sulla meteora del passaggio, {A} sbaglia la presa e torna col sedere rosso."
    ],
    "male": [
     "La meteora del passaggio non si ferma e ripassa tra duecento anni: {A} non ha tutto quel tempo."
    ]
   },
   "finale": [
    "La meteora del passaggio sfiora casa e {A} scende al volo proprio nell'orto. Terra!",
    "La meteora del passaggio attraversa il cielo di casa: {A} salta giù con l'ombrello aperto."
   ]
  },
  "Selfie con la Terra": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} scatta un selfie con la Terra sullo sfondo e lo invia: arrivano tre cuoricini e un «dove sei?».",
     "Il selfie con la Terra di {A} fa il giro del mondo: all'Agenzia zoomano sulla targa della base."
    ],
    "perde": [
     "{A} allunga il braccio per il selfie con la Terra e il telefono vola in un crepaccio."
    ],
    "ferito": [
     "Per il selfie con la Terra {A} fa duecento sorrisi: mascelle bloccate."
    ],
    "male": [
     "Al selfie con la Terra rispondono solo «bella foto»: nessuno capisce, e {A} resta su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "{A} guarda il selfie con la Terra e capisce da che parte puntare il razzo.",
     "{A} posta il selfie con la Terra e un pilota commenta «passo giovedì, preparati»."
    ],
    "perde": [
     "Nel fare il selfie con la Terra {A} fa cadere la memoria: l'unico contatto del pilota era lì."
    ],
    "ferito": [
     "{A} si sporge per il selfie con la Terra e rotola nella sabbia: capelli rossi."
    ],
    "male": [
     "Il selfie con la Terra prende cento cuoricini e zero razzi: {A} mette un filtro e resta su Marte."
    ]
   },
   "finale": [
    "Il selfie con la Terra diventa virale: un miliardario manda il razzo e {A} torna sulla Terra.",
    "La mamma riconosce il selfie con la Terra e sveglia l'Agenzia: {A} rientra a casa."
   ]
  },
  "Pista di Atterraggio Dipinta": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} dipinge la pista di atterraggio con la scritta «aiuto» in mezzo: un satellite la segnala.",
     "La pista di atterraggio dipinta di {A} ha strisce che brillano: di notte si vede dalla Terra."
    ],
    "perde": [
     "Una tempesta copre di sabbia la pista di atterraggio dipinta di {A}: sparita."
    ],
    "ferito": [
     "Dipingendo la pista di atterraggio, {A} si siede nella vernice: sedere arancione."
    ],
    "male": [
     "La pista di atterraggio dipinta sembra un campetto: ci giocano i marziani e {A} fa l'arbitro a vita."
    ]
   },
   "partenza": {
    "ok": [
     "Un cargo prova la pista di atterraggio dipinta, tocca giù e riparte: {A} esulta.",
     "{A} ridipinge le frecce della pista di atterraggio: ora il razzo sa dove mettere le ruote."
    ],
    "perde": [
     "Un marziano ara la pista di atterraggio dipinta per piantarci le carote: {A} la saluta."
    ],
    "ferito": [
     "Spianando la pista di atterraggio dipinta, {A} finisce sotto il rullo: ora ha il piede a paletta."
    ],
    "male": [
     "La pista di atterraggio dipinta è troppo corta: il razzo tira dritto e per {A} niente passaggio."
    ]
   },
   "finale": [
    "Un equipaggio atterra preciso sulla pista di atterraggio dipinta e porta {A} sulla Terra.",
    "La pista di atterraggio dipinta accoglie il razzo come un tappeto: {A} sale e si parte per casa."
   ]
  },
  "Festa per i Vicini": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "{A} dà una festa per i vicini e uno porta la radio potente: tra un pasticcino e l'altro si chiama casa.",
     "Alla festa per i vicini {A} conosce la marziana che lavora al centralino: la Terra risponde."
    ],
    "perde": [
     "La festa per i vicini finisce con la base ko: {A} giura di non darne più."
    ],
    "ferito": [
     "Alla festa per i vicini {A} balla il limbo sotto il tavolo: schiena a ponte."
    ],
    "male": [
     "La festa per i vicini piace tanto che {A} deve darla ogni sabato: partire non si può più."
    ]
   },
   "partenza": {
    "ok": [
     "Alla festa per i vicini un meccanico marziano aggiusta il portellone: {A} gli dà il bis di torta.",
     "{A} raccoglie alla festa per i vicini una colletta: ci scappa il pieno."
    ],
    "perde": [
     "Alla festa per i vicini qualcuno si porta via i pezzi del razzo come souvenir. {A} lascia perdere."
    ],
    "ferito": [
     "Dopo la festa per i vicini {A} ha il singhiozzo da aranciata che non smette."
    ],
    "male": [
     "La festa per i vicini dura fino a lunedì: {A} perde la finestra di lancio e resta su Marte."
    ]
   },
   "finale": [
    "Alla festa per i vicini c'è un pilota che ha un posto libero: {A} sale e si va sulla Terra!",
    "Alla festa per i vicini i marziani salutano {A}, che sale sulla navetta per la Terra."
   ]
  },
  "Scivolo di Lancio": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} si lancia dallo scivolo di lancio con la torcia in mano: un satellite fotografa la cometa.",
     "Dallo scivolo di lancio {A} fa partire un pacchetto col biglietto che arriva a una sonda."
    ],
    "perde": [
     "Lo scivolo di lancio di {A} si piega come un foglio: non regge più nemmeno una pallina."
    ],
    "ferito": [
     "Scendendo dallo scivolo di lancio, {A} si brucia il sedere a forza di strofinare."
    ],
    "male": [
     "Lo scivolo di lancio finisce dritto nella sabbia: {A} scava per uscire e non ci sale mai più."
    ]
   },
   "partenza": {
    "ok": [
     "{A} unge lo scivolo di lancio con lo strutto avanzato: scorre che è una meraviglia.",
     "Sullo scivolo di lancio {A} fa scivolare il razzo di prova che decolla alla fine. Si fa!"
    ],
    "perde": [
     "Lo scivolo di lancio si spezza a metà collaudo e {A} finisce con una mezza rampa."
    ],
    "ferito": [
     "{A} scende dallo scivolo di lancio a testa in giù: sabbia nel naso fino a domani."
    ],
    "male": [
     "Lo scivolo di lancio dà poca spinta: {A} plana nel cratere accanto e resta su Marte."
    ]
   },
   "finale": [
    "Giù per lo scivolo di lancio, {A} prende velocità e il razzo si alza fino alla Terra.",
    "Lo scivolo di lancio spara {A} in orbita, dritto in un cargo che rientra sulla Terra."
   ]
  },
  "Lampeggiare coi Fari": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} si mette a lampeggiare coi fari del rover: una stazione in orbita risponde coi suoi.",
     "A forza di lampeggiare coi fari, {A} fa capire a un astronomo che lassù c'è qualcuno."
    ],
    "perde": [
     "{A} fa lampeggiare i fari tutta la notte: la batteria si scarica e non riparte più."
    ],
    "ferito": [
     "{A} si mette davanti ai fari mentre lampeggia: vede i fuochi d'artificio per un'ora."
    ],
    "male": [
     "{A} lampeggia coi fari e sembra una discoteca: i marziani ballano, i razzi passano oltre."
    ]
   },
   "partenza": {
    "ok": [
     "{A} usa il lampeggiare coi fari per segnare la pista: un cargo risponde con due colpi.",
     "Lampeggiando coi fari, {A} ferma un razzo di passaggio che promette di tornare."
    ],
    "perde": [
     "Il lampeggiare coi fari di {A} fonde le lampadine: niente di ricambio su Marte."
    ],
    "ferito": [
     "{A} preme per ore il tasto per lampeggiare coi fari: pollice tutto rosso."
    ],
    "male": [
     "{A} lampeggia coi fari e sveglia il vicino marziano, che stacca la batteria: niente segnali, si resta."
    ]
   },
   "finale": [
    "Un pilota vede {A} lampeggiare coi fari, frena in orbita e offre un passaggio: si va sulla Terra!",
    "La nave di soccorso vede {A} lampeggiare coi fari, atterra e fa rotta verso casa. Terra!"
   ]
  },
  "Motorino Volante": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "{A} sfreccia col motorino volante sopra la base e suona il clacson: un satellite registra tutto.",
     "Col motorino volante {A} porta un biglietto fino a una sonda e torna giù in impennata."
    ],
    "perde": [
     "Il motorino volante finisce la benzina e plana nel cratere: {A} torna a piedi."
    ],
    "ferito": [
     "Il motorino volante vibra così tanto che {A} scende e continua a tremare come un frullatore."
    ],
    "male": [
     "Il motorino volante non supera i cento metri: {A} appende il casco al chiodo."
    ]
   },
   "partenza": {
    "ok": [
     "{A} fa il giro di prova col motorino volante: tre chilometri di altezza, si sale bene!",
     "Il motorino volante si mette in moto alla prima pedalata: {A} fa l'impennata in orbita."
    ],
    "perde": [
     "Il motorino volante si smonta in volo pezzo per pezzo, e {A} atterra col manubrio in mano."
    ],
    "ferito": [
     "Il motorino volante frena di colpo e {A} finisce col naso sul manubrio: naso a pomodoro."
    ],
    "male": [
     "Il motorino volante ha il bollo scaduto: un vigile marziano lo sequestra e {A} resta lì."
    ]
   },
   "finale": [
    "Col motorino volante carico di bagagli, {A} rientra sulla Terra e parcheggia sotto casa.",
    "Il motorino volante ruggisce e {A} arriva sulla Terra, col casco storto e il sorriso."
   ]
  },
  "Girare un Film": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} si mette a girare un film su Marte: il trailer arriva in TV e qualcuno chiama.",
     "Girando un film di naufraghi spaziali, {A} finisce su un canale: la Terra crede sia tutto vero."
    ],
    "perde": [
     "{A} finisce il nastro per girare un film e la telecamera si spegne: era l'ultima."
    ],
    "ferito": [
     "Girando un film, {A} fa la scena della caduta per davvero: caviglia gonfia."
    ],
    "male": [
     "Il film che {A} si mette a girare sembra finto: la Terra ride, nessuno parte e si resta su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "Per girare un film {A} affitta la navetta di un attore marziano: fa il giro di prova.",
     "{A} decide di girare un film e il produttore, dalla Terra, manda i soldi del viaggio."
    ],
    "perde": [
     "A girare un film {A} spende tutto il budget, razzo di scena compreso."
    ],
    "ferito": [
     "Sul set, per girare un film, {A} si trucca da alieno e il verde non va più via."
    ],
    "male": [
     "Per girare un film {A} resta a fare la comparsa dei marziani: contratto di dieci anni."
    ]
   },
   "finale": [
    "Il film di {A} vince un premio e la Terra manda a prendere tutta la troupe: si va a casa.",
    "Girare un film funziona: il produttore spedisce un razzo e {A} torna sulla Terra con la pellicola."
   ]
  },
  "Coro degli Astronauti": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "{A} dirige il coro degli astronauti a squarciagola: la radio accesa lo fa sentire fin sulla Terra.",
     "Il coro degli astronauti canta così forte che un satellite lo registra: {A} ha la parte del basso."
    ],
    "perde": [
     "Il coro degli astronauti si scioglie per litigi sull'ultima strofa: {A} brucia gli spartiti."
    ],
    "ferito": [
     "{A} prende la nota più alta del coro degli astronauti e perde la voce: resta uno squittio."
    ],
    "male": [
     "Il coro degli astronauti piace ai marziani, che vogliono repliche ogni sera: {A} resta su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "Il coro degli astronauti canta mentre si spinge il razzo: {A} vede le ruote muoversi.",
     "{A} porta il coro degli astronauti a fare serenata a un capitano: passaggio promesso."
    ],
    "perde": [
     "Il coro degli astronauti canta tanto forte che spacca il vetro del razzo: {A} scioglie il coro."
    ],
    "ferito": [
     "Dopo tre ore di coro degli astronauti, {A} ha il singhiozzo intonato."
    ],
    "male": [
     "Il coro degli astronauti va in tournée sulla Terra: a custodire gli spartiti resta {A}."
    ]
   },
   "finale": [
    "La Terra sente il coro degli astronauti e manda un razzo: {A} canta per tutto il viaggio di ritorno.",
    "Con il coro degli astronauti in diretta, {A} torna a casa tra i fan in aeroporto."
   ]
  },
  "Bicicletta a Razzo": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} pedala sulla bicicletta a razzo e carica la dinamo: la radio torna a parlare.",
     "Sulla bicicletta a razzo {A} fa un otto di fumo in cielo che la Terra nota."
    ],
    "perde": [
     "La bicicletta a razzo parte da sola mentre {A} gonfia le ruote. Ciao bicicletta."
    ],
    "ferito": [
     "Sulla bicicletta a razzo {A} ha il sellino rovente: cammina a gambe larghe."
    ],
    "male": [
     "La bicicletta a razzo ha la catena saltata: {A} la mette in cortile e si sistema in base."
    ]
   },
   "partenza": {
    "ok": [
     "{A} pedala sulla bicicletta a razzo e salta un intero cratere: due pedalate in più e si vola!",
     "{A} olia la catena della bicicletta a razzo e il razzetto parte con un bel fischio."
    ],
    "perde": [
     "La bicicletta a razzo fa un capitombolo e la ruota va in mille pezzi: {A} la saluta."
    ],
    "ferito": [
     "{A} frena la bicicletta a razzo coi piedi: suole fumanti e bruciore alle caviglie."
    ],
    "male": [
     "La bicicletta a razzo si ferma a metà salita: {A} gira il manubrio e torna giù a vivere su Marte."
    ]
   },
   "finale": [
    "{A} pedala sulla bicicletta a razzo fino all'atmosfera di casa e scende in giardino. Terra!",
    "La bicicletta a razzo fischia nel cielo e {A} arriva sulla Terra, col campanello che suona."
   ]
  },
  "Gridare Forte": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "{A} si mette a gridare forte nel microfono: un radioamatore sobbalza sulla sedia, sente tutto.",
     "A forza di gridare forte, {A} fa rimbalzare la voce su un satellite: la Terra dice «abbassa»."
    ],
    "perde": [
     "{A} si sgola a gridare forte e perde la voce per giorni: di gridare non se ne parla più."
    ],
    "ferito": [
     "A forza di gridare forte, a {A} resta una voce da porta che cigola."
    ],
    "male": [
     "{A} grida forte dentro il casco e sente solo la propria eco: la Terra non risponde, si resta qui."
    ]
   },
   "partenza": {
    "ok": [
     "{A} usa il gridare forte per chiamare un razzo parcheggiato: il padrone si affaccia.",
     "Gridando forte «aspettate!», {A} convince il cargo a tornare indietro di un pezzetto."
    ],
    "perde": [
     "I marziani mettono il divieto di gridare forte: {A} firma e non potrà più farlo."
    ],
    "ferito": [
     "{A} si mette a gridare forte dal tetto finché le orecchie restano tappate."
    ],
    "male": [
     "{A} grida forte a ogni razzo che passa, ma nello spazio non si sente niente: resta anche senza voce."
    ]
   },
   "finale": [
    "Un pilota sente {A} gridare forte fino in orbita, inchioda e dà un passaggio fino alla Terra.",
    "{A} continua a gridare forte finché una nave di ritorno si ferma: sale senza voce e va a casa."
   ]
  },
  "Cercare Campo col Telefono": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} va a cercare campo col telefono in cima alla duna: una tacca! Il messaggio parte.",
     "Cercando campo col telefono, {A} trova un punto vicino all'antenna dei marziani: risponde casa."
    ],
    "perde": [
     "Cercando campo col telefono, {A} inciampa e il telefono finisce in un crepaccio."
    ],
    "ferito": [
     "A cercare campo col telefono a braccio alzato, {A} ha un crampo alla spalla."
    ],
    "male": [
     "{A} va a cercare campo col telefono in ogni cratere: zero tacche. Marte è la nuova casa."
    ]
   },
   "partenza": {
    "ok": [
     "Andando a cercare campo col telefono, {A} becca il Wi-Fi di una stazione: ha l'orario dei razzi!",
     "Cercando campo col telefono, {A} trova un messaggio: «passo alle sette, state pronti»."
    ],
    "perde": [
     "{A} gira tutto il giorno a cercare campo col telefono e la batteria si scarica."
    ],
    "ferito": [
     "Cercando campo col telefono arrampicandosi sulla base, {A} si sbuccia il mento."
    ],
    "male": [
     "A cercare campo col telefono arriva solo l'avviso della tariffa estera: {A} resta su Marte."
    ]
   },
   "finale": [
    "Cercando campo col telefono {A} trova una tacca, chiama il passaggio e torna sulla Terra.",
    "Una sola tacca basta: cercare campo col telefono porta il razzo giusto e {A} rientra a casa."
   ]
  },
  "Aspettare l'Autobus": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} si mette ad aspettare l'autobus alla pensilina: l'autista ha la radio e avvisa la Terra.",
     "Ad aspettare l'autobus {A} incontra un marziano che ha il numero della Terra in tasca."
    ],
    "perde": [
     "Il comune toglie la linea: aspettare l'autobus non serve più. {A} stacca il cartello orari."
    ],
    "ferito": [
     "Sulla panchina di ghiaccio ad aspettare l'autobus, {A} si prende un sedere surgelato."
    ],
    "male": [
     "L'autobus per la Terra passa ogni trent'anni: {A} apre un libro e resta su Marte ad aspettare."
    ]
   },
   "partenza": {
    "ok": [
     "Ad aspettare l'autobus {A} legge l'orario nuovo: domani alle nove c'è la corsa per la Terra!",
     "{A} si mette ad aspettare l'autobus e passa un furgone che fa un primo tratto."
    ],
    "perde": [
     "L'autobus passa senza fermarsi mentre {A} si allaccia una ciabatta: era l'ultima corsa."
    ],
    "ferito": [
     "Ad aspettare l'autobus in piedi per ore, {A} ha le gambe di piombo."
    ],
    "male": [
     "Ad aspettare l'autobus passa solo il 7 per Giove: {A} resta su Marte, alla pensilina."
    ]
   },
   "finale": [
    "L'autobus spaziale arriva davvero, puntuale: {A} timbra il biglietto e scende sulla Terra.",
    "Aspettare l'autobus paga: {A} sale sul 33 per la Terra e scende davanti a casa."
   ]
  },
  "L'Aeroplanino di Carta": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} lancia l'aeroplanino di carta col messaggio: con poca gravità vola fino a una sonda.",
     "L'aeroplanino di carta di {A} si incolla all'oblò di una stazione: leggono e chiamano."
    ],
    "perde": [
     "L'aeroplanino di carta si infila in un crepaccio e {A} non ha un altro foglio."
    ],
    "ferito": [
     "Piegando l'aeroplanino di carta, {A} si taglia il dito col bordo del foglio."
    ],
    "male": [
     "L'aeroplanino di carta torna indietro e rientra dalla finestra: {A} resta su Marte col proprio SOS."
    ]
   },
   "partenza": {
    "ok": [
     "{A} prova l'aeroplanino di carta e capisce da dove soffia il vento: si parte di là.",
     "Sull'aeroplanino di carta {A} scrive il numero di un cargo: il pilota lo raccoglie e telefona."
    ],
    "perde": [
     "Un marziano butta l'aeroplanino di carta nel riciclo: era il disegno della rotta di {A}."
    ],
    "ferito": [
     "L'aeroplanino di carta torna come un boomerang e si pianta sul naso di {A}: punta rossa."
    ],
    "male": [
     "L'aeroplanino di carta porta al massimo una formica, non {A}: si resta su Marte."
    ]
   },
   "finale": [
    "L'aeroplanino di carta arriva sulla Terra con l'indirizzo: parte il razzo e {A} rientra.",
    "Un bambino raccoglie l'aeroplanino di carta, chiama la zia astronauta e {A} torna a casa."
   ]
  },
  "Il Tappeto da Far Volare": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} sventola il tappeto da far volare dal tetto: la polvere rossa si alza e un satellite guarda.",
     "Sul tappeto da far volare {A} scrive il messaggio col gesso: un drone di passaggio lo fotografa."
    ],
    "perde": [
     "{A} sbatte il tappeto da far volare e il vento se lo porta via, senza nessuno sopra."
    ],
    "ferito": [
     "{A} si siede sul tappeto da far volare e starnutisce per la polvere accumulata."
    ],
    "male": [
     "Il tappeto da far volare non si stacca da terra: {A} ci si stende sopra e si fa un pisolino di anni."
    ]
   },
   "partenza": {
    "ok": [
     "{A} mette sotto il tappeto da far volare due ventole del rover: si alza di un dito!",
     "Arrotolato come un sacco a pelo, il tappeto da far volare tiene al caldo i cavi di {A} fino al lancio."
    ],
    "perde": [
     "Un marziano si innamora del tappeto da far volare e {A} glielo lascia in cambio di biscotti."
    ],
    "ferito": [
     "{A} salta sul tappeto da far volare, che non vola: ginocchia sbucciate."
    ],
    "male": [
     "Il tappeto da far volare non ne vuole sapere di volare: {A} lo mette in salotto e resta su Marte."
    ]
   },
   "finale": [
    "Contro ogni logica, il tappeto da far volare si impiglia al razzo di passaggio e porta {A} a casa.",
    "Il tappeto da far volare, trainato da un cargo, scivola fino alla Terra: {A} scende sul balcone."
   ]
  },
  "Il Reclamo all'Agenzia di Viaggi": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} spedisce il reclamo all'agenzia di viaggi: per non pagare i danni rispondono in un attimo.",
     "{A} spedisce da Marte il reclamo all'agenzia di viaggi: scatta subito l'ufficio emergenze."
    ],
    "perde": [
     "L'agenzia di viaggi chiude i battenti: il reclamo di {A} non ha più nessuno che lo legga."
    ],
    "ferito": [
     "Scrivendo il reclamo all'agenzia di viaggi, {A} si infiamma tanto che ha le orecchie bollenti."
    ],
    "male": [
     "Al reclamo all'agenzia di viaggi rispondono con un buono per l'anno prossimo: {A} resta su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "Il reclamo all'agenzia di viaggi funziona: mandano a {A} un voucher per il ritorno.",
     "{A} rilegge al telefono il reclamo all'agenzia di viaggi e l'impiegato cede: si controlla il volo."
    ],
    "perde": [
     "L'agenzia rigetta il reclamo all'agenzia di viaggi: {A} ha firmato la clausola «niente rimborso»."
    ],
    "ferito": [
     "A battere il reclamo all'agenzia di viaggi sulla tastiera, {A} si sloga l'indice."
    ],
    "male": [
     "Il reclamo all'agenzia di viaggi passa di ufficio in ufficio: {A} aspetta la prossima missione."
    ]
   },
   "finale": [
    "Il reclamo all'agenzia di viaggi va in tribunale: per evitare guai mandano un razzo per {A}.",
    "Il reclamo all'agenzia di viaggi è così furioso che per scusarsi mandano {A} a casa in prima classe."
   ]
  },
  "Fischiare con Due Dita": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "{A} si mette a fischiare con due dita nella radio: sulla Terra un cane abbaia e tutti si allarmano.",
     "{A} fischia con due dita nel microfono del rover: un satellite registra il segnale."
    ],
    "perde": [
     "{A} si taglia un dito con una scatoletta e, col cerotto, fischiare con due dita non riesce più."
    ],
    "ferito": [
     "{A} passa la mattina a fischiare con due dita: labbra gonfie come canotti."
    ],
    "male": [
     "{A} fischia con due dita e al posto del razzo ecco un cane marziano: vuole la passeggiata ogni sera, per anni."
    ]
   },
   "partenza": {
    "ok": [
     "{A} prova a fischiare con due dita come per un taxi: un razzo di passaggio rallenta un attimo.",
     "Fischiando con due dita dalla rampa, {A} chiama il meccanico marziano che arriva con gli attrezzi."
    ],
    "perde": [
     "Un marziano vigile multa il fischiare con due dita: {A} paga e giura silenzio."
    ],
    "ferito": [
     "A fischiare con due dita senza fiato, a {A} gira la testa."
    ],
    "male": [
     "{A} fischia con due dita a ogni razzo che passa, come ai taxi. Sono tutti occupati. Si resta su Marte."
    ]
   },
   "finale": [
    "Un pilota sente {A} fischiare con due dita come un taxi, frena e dà un passaggio a casa.",
    "{A} fischia con due dita e un razzo si ferma come un taxi: «Dove la porto?». Sulla Terra!"
   ]
  },
  "La Valigia Pronta sulla Porta": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} lascia la valigia pronta sulla porta col nome sopra: una sonda la fotografa e la segnala.",
     "Con la valigia pronta sulla porta, {A} fa capire al satellite che qui si vuole partire."
    ],
    "perde": [
     "Il servizio rifiuti marziano si porta via la valigia pronta sulla porta di {A}: addio calzini."
    ],
    "ferito": [
     "{A} inciampa nella valigia pronta sulla porta e atterra sul ginocchio: rosso come un pomodoro."
    ],
    "male": [
     "La valigia è pronta sulla porta, ma non passa nessuno a prenderla: dopo un anno {A} rimette via i calzini."
    ]
   },
   "partenza": {
    "ok": [
     "Un capitano nota la valigia pronta sulla porta e aggiunge {A} tra i passeggeri.",
     "{A} tiene la valigia pronta sulla porta: quando passa un cargo, basta un minuto per caricarla."
    ],
    "perde": [
     "{A} disfa la valigia pronta sulla porta per cercare un calzino e non la rifà più."
    ],
    "ferito": [
     "Trascinando la valigia pronta sulla porta strapiena, {A} si stira il braccio."
    ],
    "male": [
     "La valigia pronta sulla porta pesa troppo e il pilota dice di no: {A} la disfa, con calma."
    ]
   },
   "finale": [
    "Un razzo passa di lì, vede la valigia pronta sulla porta e fa salire {A} per la Terra.",
    "Grazie alla valigia pronta sulla porta, {A} sale in due secondi sul razzo che torna a casa."
   ]
  },
  "Sbattere le Braccia": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} sbatte le braccia in cima alla duna: un astronomo lo scambia per un segnale e risponde.",
     "A forza di sbattere le braccia, {A} sale di un metro e il satellite di passaggio scatta la foto."
    ],
    "perde": [
     "{A} sbatte le braccia così tanto che le cuciture della tuta si aprono: niente più voli."
    ],
    "ferito": [
     "Dopo lo sbattere le braccia, {A} non riesce più ad alzarle per pettinarsi."
    ],
    "male": [
     "{A} sbatte le braccia e fa un bel venticello: i marziani, accaldati, offrono un contratto a vita."
    ]
   },
   "partenza": {
    "ok": [
     "Con la poca gravità, sbattere le braccia porta {A} fino al portellone del razzo: aperto!",
     "{A} si mette a sbattere le braccia e spazza la sabbia dal motore: ora parte."
    ],
    "perde": [
     "A sbattere le braccia {A} urta il cavalletto e la mappa di volo finisce nel cratere."
    ],
    "ferito": [
     "{A} si mette a sbattere le braccia troppo forte e si dà uno schiaffo sul casco."
    ],
    "male": [
     "{A} sbatte le braccia tutto il giorno e si alza di un dito: per la Terra ne mancano parecchi. Si resta."
    ]
   },
   "finale": [
    "A sbattere le braccia {A} arriva al razzo in partenza, si aggrappa al portello e va a casa.",
    "{A} sbatte le braccia fino a far ridere un pilota, che scende e dà un passaggio per la Terra."
   ]
  },
  "La Lettera a Babbo Natale": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} scrive la lettera a Babbo Natale: un bambino sulla Terra la trova e chiama l'Agenzia.",
     "La lettera a Babbo Natale va in Lapponia, dove un impiegato la gira al centro spaziale: {A} esulta."
    ],
    "perde": [
     "Un marziano usa la lettera a Babbo Natale come carta per i biscotti: {A} non ne ha un'altra."
    ],
    "ferito": [
     "Scrivendo la lettera a Babbo Natale in ginocchio, {A} ha le ginocchia rosse come il pianeta."
    ],
    "male": [
     "La lettera a Babbo Natale verrà letta il dicembre prossimo: {A} appende la calza in base."
    ]
   },
   "partenza": {
    "ok": [
     "Alla lettera a Babbo Natale risponde un elfo pilota: «passo il 24». {A} stende i calzini.",
     "La lettera a Babbo Natale torna firmata con un timbro e la scritta «ok»: {A} si sente meglio."
    ],
    "perde": [
     "{A} decide che la lettera a Babbo Natale è roba da piccoli e la butta."
    ],
    "ferito": [
     "Per aspettare risposta alla lettera a Babbo Natale {A} non chiude occhio: occhiaie da panda."
    ],
    "male": [
     "La risposta alla lettera a Babbo Natale dice «lista dei cattivi»: {A} resta su Marte."
    ]
   },
   "finale": [
    "La lettera a Babbo Natale funziona: la slitta passa da Marte e scarica {A} sotto l'albero di casa.",
    "Alla lettera a Babbo Natale risponde un pilota vestito di rosso: {A} sale e torna sulla Terra."
   ]
  },
  "Il Monopattino a Spinta": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} parte col monopattino a spinta e disegna la scritta HELP con le ruote nella sabbia.",
     "Col monopattino a spinta {A} va fino alla base vicina, che ha la radio: la Terra risponde."
    ],
    "perde": [
     "Il monopattino a spinta finisce nel cratere: {A} guarda il manubrio sparire."
    ],
    "ferito": [
     "Col monopattino a spinta {A} prende una pietra e atterra sulle ginocchia."
    ],
    "male": [
     "Col monopattino a spinta {A} arriva al bordo del cratere. La Terra è dopo la salita: niente da fare."
    ]
   },
   "partenza": {
    "ok": [
     "Col monopattino a spinta e poca gravità, {A} salta fino al razzo e controlla i pannelli.",
     "{A} usa il monopattino a spinta per portare il carburante alla rampa in tre viaggi."
    ],
    "perde": [
     "Il monopattino a spinta si spezza sotto il peso del bidone portato da {A}."
    ],
    "ferito": [
     "{A} spinge il monopattino a spinta sempre con la stessa gamba: polpaccio duro come un melone."
    ],
    "male": [
     "Il monopattino a spinta non vola neanche in discesa: {A} ormai ci va a fare la spesa, su Marte."
    ]
   },
   "finale": [
    "Col monopattino a spinta {A} prende la rincorsa, salta su un razzo e rientra sulla Terra.",
    "Il monopattino a spinta porta {A} fino alla navetta in partenza, appena in tempo: casa!"
   ]
  },
  "La Bandierina": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} agita la bandierina dal tetto: una sonda la ingrandisce e legge «siamo qui».",
     "La bandierina di {A} è fosforescente e di notte attira lo sguardo di un astronomo."
    ],
    "perde": [
     "La bandierina di {A} si spezza e il pezzo di stoffa finisce nel filtro dell'aria."
    ],
    "ferito": [
     "{A} agita la bandierina per ore e adesso ha il gomito che scricchiola."
    ],
    "male": [
     "La bandierina è così piccola che dalla Terra la prendono per un granello: {A} resta su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "{A} usa la bandierina per dare il via al collaudo: il motore risponde subito.",
     "Un pilota di passaggio scambia la bandierina per un semaforo: inchioda e saluta {A}."
    ],
    "perde": [
     "La bandierina scappa col vento e si infila sotto un sasso enorme: {A} rinuncia."
    ],
    "ferito": [
     "{A} si infila la bandierina nel naso mentre si gira: starnuti a catena."
    ],
    "male": [
     "La bandierina dà il via, ma non c'è nessun razzo che parta: {A} la rimette nel cassetto."
    ]
   },
   "finale": [
    "Un equipaggio vede la bandierina di {A}, scende e offre un passaggio fino alla Terra.",
    "La bandierina sventola forte e un razzo di ritorno si ferma: {A} sale e va a casa."
   ]
  },
  "Chiudere gli Occhi Fortissimo": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} chiude gli occhi fortissimo per concentrarsi e sente un fruscio nelle cuffie: è la Terra che chiama!",
     "La luce acceca lo schermo della radio: {A} chiude gli occhi fortissimo, ascolta e capisce il messaggio."
    ],
    "perde": [
     "{A} chiude gli occhi fortissimo, si addormenta e la Terra chiama proprio allora. Occasione andata."
    ],
    "ferito": [
     "{A} chiude gli occhi fortissimo tutto il giorno, sperando in un segnale: ora le palpebre tremano da sole."
    ],
    "male": [
     "{A} chiude gli occhi fortissimo e si vede già a casa. Li riapre: sabbia rossa, vicini verdi. Marte."
    ]
   },
   "partenza": {
    "ok": [
     "Al conto alla rovescia {A} ha paura e chiude gli occhi fortissimo: così preme il tasto senza tremare.",
     "Tutti litigano su quale leva tirare: {A} chiude gli occhi fortissimo e sceglie a caso. Era quella buona!"
    ],
    "perde": [
     "{A} chiude gli occhi fortissimo e tira la leva del razzo: resta in mano. Meglio tenerli aperti."
    ],
    "ferito": [
     "{A} chiude gli occhi fortissimo mentre sale sul razzo e centra il portello: fronte gonfia."
    ],
    "male": [
     "{A} chiude gli occhi fortissimo per la partenza. Li riapre: il razzo è partito, e nessuno ha osato disturbare."
    ]
   },
   "finale": [
    "{A} chiude gli occhi fortissimo al decollo, per la paura, e li riapre quando si ferma: giardino di casa!",
    "{A} chiude gli occhi fortissimo e tira una leva a caso: li riapre sopra il tetto di casa. Era quella giusta!"
   ]
  },
  "Il Biglietto di Ritorno": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} trova il numero stampato sul biglietto di ritorno: chiama e la Terra risponde.",
     "Il biglietto di ritorno ha un codice: {A} lo manda via radio e l'ufficio lo riconosce."
    ],
    "perde": [
     "{A} usa il biglietto di ritorno come segnalibro e il libro finisce nel camino."
    ],
    "ferito": [
     "{A} stringe il biglietto di ritorno tutta la notte e si sveglia con la mano rattrappita."
    ],
    "male": [
     "Il biglietto di ritorno è scaduto ieri: {A} lo incornicia e lo appende in cucina, su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "Con il biglietto di ritorno {A} fa il check-in online: posto 12B, confermato.",
     "{A} mostra il biglietto di ritorno a un autista di razzi: «va bene, passo giovedì»."
    ],
    "perde": [
     "Il biglietto di ritorno vola nel ventilatore e torna in coriandoli a {A}."
    ],
    "ferito": [
     "{A} si taglia il dito col bordo del biglietto di ritorno."
    ],
    "male": [
     "Il biglietto di ritorno vale dal 2090: {A} segna la data sul muro e mette su l'orto."
    ]
   },
   "finale": [
    "Alla fine arriva il volo: {A} mostra il biglietto di ritorno, sale e scende sulla Terra.",
    "Il biglietto di ritorno è buono davvero: {A} si addormenta a bordo e si sveglia a casa."
   ]
  },
  "Le Scarpe con le Molle": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} indossa le scarpe con le molle e salta sopra l'antenna: la raddrizza, la Terra risponde.",
     "Con le scarpe con le molle {A} fa balzi altissimi con la torcia: un satellite li vede."
    ],
    "perde": [
     "Una molla delle scarpe con le molle schizza via in orbita: {A} resta con una scarpa sola."
    ],
    "ferito": [
     "{A} atterra storto con le scarpe con le molle: caviglia a melanzana."
    ],
    "male": [
     "Le scarpe con le molle portano {A} solo fino al tetto della base: la Terra è un po' più su."
    ]
   },
   "partenza": {
    "ok": [
     "Con le scarpe con le molle {A} arriva al portellone in un balzo. Niente scala!",
     "{A} mette le scarpe con le molle per salire sul razzo, controlla e scende. Tutto pronto."
    ],
    "perde": [
     "Le scarpe con le molle si incastrano nella grata e {A} le lascia lì per sempre."
    ],
    "ferito": [
     "Rimbalzando con le scarpe con le molle, {A} ha il mal di mare."
    ],
    "male": [
     "Le scarpe con le molle rimbalzano su e giù, mai fino alla Terra: {A} resta su Marte."
    ]
   },
   "finale": [
    "Un balzo perfetto con le scarpe con le molle porta {A} dentro il razzo che va a casa.",
    "Con le scarpe con le molle {A} salta fino in orbita, aggancia la navetta e scende sulla Terra."
   ]
  },
  "La Lavatrice che Vibra": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "{A} avvia la lavatrice che vibra al massimo: il tremore fa suonare l'antenna e qualcuno risponde.",
     "La lavatrice che vibra fa rumore fino al satellite: {A} la riempie di scarpe per farsi sentire."
    ],
    "perde": [
     "La lavatrice che vibra cammina da sola fino al dirupo e cade: {A} saluta il bucato."
    ],
    "ferito": [
     "{A} si appoggia alla lavatrice che vibra e parla a scatti per un'ora."
    ],
    "male": [
     "La lavatrice che vibra fa solo arrabbiare il condominio: {A} stende i panni e resta su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "La lavatrice che vibra scuote la sabbia dal motore: {A} vede le spie accendersi.",
     "La lavatrice che vibra, messa sotto il razzo, lo libera dalla sabbia: {A} batte le mani."
    ],
    "perde": [
     "La lavatrice che vibra si rompe al centrifugo: {A} trova il cestello sul tetto."
    ],
    "ferito": [
     "{A} si siede sulla lavatrice che vibra per tenerla ferma: sedere intorpidito."
    ],
    "male": [
     "La lavatrice che vibra va fortissimo, ma resta sul posto: e anche {A}."
    ]
   },
   "finale": [
    "La lavatrice che vibra si fa sentire fino in orbita: scende un equipaggio e riporta {A} a casa.",
    "La lavatrice che vibra spinge il razzo oltre la sabbia e {A} parte per la Terra col bucato pulito."
   ]
  },
  "Serra di Pomodori": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta copre il cielo, ma nella serra maturano i pomodori: {A} fa la salsa per tutta la base.",
     "Fuori vola la sabbia e {A} passa le giornate tra le piantine: il primo pomodoro rosso vale una festa."
    ],
    "perde": [
     "Il vento della tempesta strappa il telo della serra: i pomodori volano via e {A} li saluta dall'oblò."
    ],
    "ferito": [
     "Chiusi dentro dalla tempesta, {A} mangia pomodori a tutte le ore: ora ha un singhiozzo al sugo."
    ],
    "male": [
     "Finita la tempesta, i pomodori di {A} sono tutti da raccogliere: il razzo parte, la raccolta resta."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo della notte {A} dorme nella serra, al calduccio delle lampade, tra foglie che sanno d'estate.",
     "Coi pomodori della serra {A} cucina un sugo bollente e i vicini si scaldano le mani."
    ],
    "perde": [
     "La serra gela nella notte e i pomodori diventano biglie rosse: {A} ci gioca a bocce finché si rompono."
    ],
    "ferito": [
     "Per salvare i pomodori dal gelo {A} li abbraccia fino all'alba: braccia addormentate fino a pranzo."
    ],
    "male": [
     "Al gelo {A} giura ai pomodori di non lasciarli soli: al decollo è ancora nella serra a coccolarli."
    ]
   }
  },
  "Tanica d'Acqua": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Chiusi dentro per la tempesta, {A} raziona la tanica col contagocce e alla fine ne avanza per un tè.",
     "La tempesta dura giorni: {A} riempie le borracce a tutti i vicini e diventa il rubinetto più amato."
    ],
    "perde": [
     "Nella tempesta tutti vogliono un bagno: {A} cede la tanica e dalla vasca non torna nemmeno una goccia."
    ],
    "ferito": [
     "Nella tempesta {A} solleva la tanica piena d'un colpo solo: schiena a forma di punto di domanda."
    ],
    "male": [
     "La tempesta ha riempito di sabbia la cisterna: {A} resta a dar da bere alla base con la sua tanica."
    ]
   },
   "notte": {
    "ok": [
     "Nella notte gelida {A} scalda la tanica e la porta a letto: una borsa dell'acqua calda da record.",
     "La tanica di {A} gela di notte: al mattino è la scorta di ghiaccio per le aranciate di tutta la base."
    ],
    "perde": [
     "La tanica di {A} si spacca nel gelo: l'acqua fa un laghetto e i marziani ci vanno a pattinare."
    ],
    "ferito": [
     "Al gelo {A} appoggia la lingua sulla tanica ghiacciata per provare: ora parla con la zeppola."
    ],
    "male": [
     "La tanica ghiacciata ci mette tre mesi a scongelarsi: {A} aspetta lì davanti e il razzo se ne va."
    ]
   }
  },
  "Sacco di Patate da Piantare": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta chiude tutti dentro: {A} intaglia timbri nelle patate e la base si decora le ciabatte.",
     "Mentre la sabbia fischia, {A} pianta una patata in uno stivale: il germoglio tira su il morale a tutti."
    ],
    "perde": [
     "Chiusi dentro per giorni, {A} finisce per cuocere anche le patate da semina: addio raccolto."
    ],
    "ferito": [
     "Nella noia della tempesta {A} fa il giocoliere con le patate: una atterra sul naso, rosso fisso."
    ],
    "male": [
     "La tempesta è finita e le patate hanno messo le foglie: {A} resta a curarle fino al raccolto."
    ]
   },
   "notte": {
    "ok": [
     "Nella notte gelida {A} mette le patate calde nelle tasche: due stufette da taschino.",
     "Fa un freddo cane: {A} cuoce due patate sul fornellino e le divide col vicino di stanza."
    ],
    "perde": [
     "La notte a cento sotto zero congela il sacco: le patate diventano sassi e {A} ci fa un muretto."
    ],
    "ferito": [
     "Per scaldarsi {A} si infila nel sacco delle patate: la terra pizzica e il prurito dura un bel po'."
    ],
    "male": [
     "La notte gelida minaccia le patate: {A} le copre e le veglia una per una, anche all'ora del decollo."
    ]
   }
  },
  "Pasta al Forno della Nonna": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta è lunga, la teglia di più: {A} la taglia a porzioni e a fine bufera ha ancora il bis.",
     "Chiusi dentro, {A} scalda la teglia della nonna: il profumo mette pace perfino nella fila per il bagno."
    ],
    "perde": [
     "Per calmare la coda al bagno durante la tempesta, {A} regala la teglia: la pasta finisce in un minuto."
    ],
    "ferito": [
     "Nella bufera {A} addenta la pasta bollente: lingua scottata."
    ],
    "male": [
     "La tempesta è finita e tutto il cratere vuole la ricetta della nonna: {A} resta a fare lezioni."
    ]
   },
   "notte": {
    "ok": [
     "Al gelo {A} tiene la teglia calda sulle ginocchia: il plaid più buono dell'universo.",
     "Notte polare: {A} serve la pasta della nonna fumante e nessuno sente più i piedi."
    ],
    "perde": [
     "Il freddo trasforma la teglia in un blocco di ghiaccio: {A} la usa come fermaporta, la cena è andata."
    ],
    "ferito": [
     "Nella notte gelida {A} si addormenta con la guancia sulla teglia calda: stampo a quadretti sul viso."
    ],
    "male": [
     "Nel gelo i marziani assaggiano la pasta e chiedono il bis per un anno: {A} resta a cucinare."
    ]
   }
  },
  "Barrette Energetiche": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Chiusi dentro dalla bufera, {A} mangia una barretta e ripara tre guarnizioni prima che finisca il caffè.",
     "Nella tempesta le barrette diventano la posta in gioco a carte: {A} vince la mano e la dispensa."
    ],
    "perde": [
     "Per tenere sveglio il turno di guardia nella tempesta, {A} distribuisce le barrette fino all'ultima."
    ],
    "ferito": [
     "Nella noia della tempesta {A} mangia sei barrette: adesso corre in cerchio e non riesce a dormire."
    ],
    "male": [
     "Con la carica delle barrette {A} corre senza fermarsi: quando frena, il razzo è già in cielo."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida: {A} morde una barretta, fa trenta salti sul posto e si scalda subito.",
     "Il riscaldamento tossisce: {A} spezza le barrette e le divide, e nessuno resta a pancia vuota."
    ],
    "perde": [
     "Nella notte a cento sotto zero le barrette diventano mattoni: {A} le usa per murare uno spiffero."
    ],
    "ferito": [
     "Al gelo {A} morde una barretta di ghiaccio: un dente dondola e la voce fischia."
    ],
    "male": [
     "Nel gelo {A} mette le barrette sul termosifone e aspetta che si ammorbidiscano: il razzo non aspetta."
    ]
   }
  },
  "Cassa di Arance": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta porta il raffreddore alla base: {A} spreme le arance e guarisce tutti, sorriso compreso.",
     "Nei giorni di sabbia {A} appende le bucce alle finestre: la base profuma di Sicilia."
    ],
    "perde": [
     "La tempesta scuote la base: le arance di {A} rotolano dai marziani, che le appendono come lune."
    ],
    "ferito": [
     "Chiusi dentro, {A} si allena a lanciare arance: una rimbalza sul soffitto e centra l'occhio."
    ],
    "male": [
     "Dopo la tempesta i marziani chiedono spremute ogni mattina: {A} mette il grembiule e non parte più."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} mette un'arancia calda in ogni calza: i piedi della base ringraziano.",
     "La notte è lunga e fredda: {A} distribuisce spicchi e l'umore torna all'estate."
    ],
    "perde": [
     "Le arance gelano nella notte e {A} ci gioca a bowling in corridoio: fanno strike e vanno in pezzi."
    ],
    "ferito": [
     "Al freddo {A} succhia mezza arancia ghiacciata in un colpo: la fronte fa male fino a colazione."
    ],
    "male": [
     "Nella notte gelida {A} pianta un seme d'arancia vicino alla stufa e resta ad aspettare le arance."
    ]
   }
  },
  "Lasagne Liofilizzate": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta suona alla porta e {A} versa acqua calda sulle lasagne: cena di domenica, in dieci minuti.",
     "Chiusi dentro, {A} fa la serata lasagne: la busta si gonfia e anche l'umore."
    ],
    "perde": [
     "Uno spiffero della tempesta investe la busta aperta: le lasagne di {A} volano in polvere ovunque."
    ],
    "ferito": [
     "Nella bufera {A} mangia le lasagne secche senza acqua: la bocca è un deserto e la voce pure."
    ],
    "male": [
     "Finita la tempesta, restano cento buste di lasagne: {A} rifiuta di partire prima dell'ultima cena."
    ]
   },
   "notte": {
    "ok": [
     "La notte gelida fa paura, ma le lasagne fumanti no: {A} e i vicini le divorano sotto la coperta.",
     "La busta di lasagne fumante fa da scaldino a {A} fino al sorgere del sole."
    ],
    "perde": [
     "L'acqua di {A} gela mentre la versa: le lasagne diventano un mattone secco, tutte da buttare."
    ],
    "ferito": [
     "Per non perdere calore {A} mangia le lasagne sotto le coperte: scottatura al naso e sugo nel letto."
    ],
    "male": [
     "Il forno gelato si riaccende ogni tre mesi: {A} aspetta le lasagne e il razzo se ne va."
    ]
   }
  },
  "Gallina che Fa le Uova": {
   "tag": "r",
   "tempesta": {
    "ok": [
     "Nella tempesta la gallina fa un uovo al giorno: {A} frigge e ha la fila di vicini alla porta.",
     "Chiusi dentro, {A} e la gallina guardano la sabbia dall'oblò: lei fa un uovo, per consolare."
    ],
    "perde": [
     "Stufa della tempesta, la gallina lascia {A} e va dai marziani, che hanno un pollaio riscaldato."
    ],
    "ferito": [
     "Durante la tempesta la gallina cova sul cuscino di {A}: piume nel naso, starnuti a ripetizione."
    ],
    "male": [
     "Nella tempesta la gallina cova un uovo: {A} aspetta di vedere il pulcino e il razzo non aspetta."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida: {A} si addormenta con la gallina in grembo, una stufetta con le piume.",
     "Al mattino gelido la gallina fa un uovo tiepido: {A} lo stringe tra le mani come uno scaldino."
    ],
    "perde": [
     "La gallina trova gelido il letto di {A} e trasloca dai vicini, con la valigia sotto l'ala."
    ],
    "ferito": [
     "La gallina ha freddo e si ficca nel casco di {A}: coccodè nell'orecchio fino all'alba."
    ],
    "male": [
     "Nella notte la gallina cova sulle pantofole di {A}: guai a muoversi, anche se il razzo chiama."
    ]
   }
  },
  "Orto in Valigia": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta dura giorni, ma {A} apre la valigia: insalata fresca, unico verde per chilometri.",
     "Chiusi dentro, {A} annaffia l'orto in valigia e sbuca un ravanello: applausi dal corridoio."
    ],
    "perde": [
     "La sabbia della tempesta riempie la valigia di {A}: l'orto diventa una duna, insalata compresa."
    ],
    "ferito": [
     "Nella bufera {A} si addormenta con la testa nella valigia aperta: basilico tra i capelli per giorni."
    ],
    "male": [
     "Dopo la tempesta le zucchine escono dalla valigia e invadono la base: {A} resta a potare."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} chiude l'orto, lo mette sotto le coperte e al mattino c'è la fragola più coraggiosa.",
     "La notte è gelata: {A} raccoglie le erbe dell'orto e fa una tisana bollente per tutti."
    ],
    "perde": [
     "Il gelo entra nella valigia di {A}: l'insalata diventa vetro e finisce in mille pezzetti."
    ],
    "ferito": [
     "Per scaldare l'orto {A} ci soffia sopra tutta la notte: al mattino la testa gira come una trottola."
    ],
    "male": [
     "Al gelo {A} promette all'orto di restare finché non nasce la prima anguria: campa cavallo."
    ]
   }
  },
  "Cassa di Legumi": {
   "tag": "r",
   "tempesta": {
    "ok": [
     "Chiusi dentro dalla bufera, {A} cucina ceci e fagioli in cento modi: nessuno si lamenta del menù.",
     "I fagioli secchi diventano pedine: {A} organizza il torneo della tempesta e la noia se ne va."
    ],
    "perde": [
     "La cassa di {A} si rovescia nella tempesta: lenticchie in ogni fessura della base, introvabili."
    ],
    "ferito": [
     "Nella bufera {A} mangia fagioli a colazione, pranzo e cena: la pancia fa rumore di tamburo."
    ],
    "male": [
     "Dopo la tempesta {A} semina i fagioli per vedere se arrivano fino alla Terra: aspetta la pianta. ¦ Jack era più veloce."
    ]
   },
   "notte": {
    "ok": [
     "Nella notte gelida {A} riempie un calzino di legumi scaldati: la borsa dell'acqua calda dei poveri.",
     "Un pentolone di fagioli bollenti: {A} serve i vicini e la notte passa in un baleno."
    ],
    "perde": [
     "Il freddo crepa la cassa e i ceci scappano sotto il pavimento: {A} rinuncia a cercarli."
    ],
    "ferito": [
     "Al gelo {A} mangia troppi fagioli per scaldarsi: ora la tuta si gonfia da sola."
    ],
    "male": [
     "{A} mette i legumi in ammollo nella notte gelida: sono pronti fra un anno, e li aspetta."
    ]
   }
  },
  "Frigorifero Pieno": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta blocca la porta, ma il frigo è pieno: {A} fa merenda con vista sulla sabbia.",
     "Nella bufera {A} apre il frigo e invita i vicini: l'assemblea di condominio diventa un buffet."
    ],
    "perde": [
     "La tempesta stacca la corrente: il frigo si scalda e {A} butta la spesa con la molletta sul naso."
    ],
    "ferito": [
     "Nella tempesta {A} apre il frigo ogni dieci minuti e ci si schiaccia un dito: dito blu."
    ],
    "male": [
     "Dopo la tempesta {A} fa i conti: il frigo ha cibo per un anno. Perché partire proprio adesso?"
    ]
   },
   "notte": {
    "ok": [
     "La base è così gelida che il frigo sembra un forno: {A} ci infila i piedi e sorride.",
     "Nel gelo {A} tira fuori gli avanzi e li scalda: cenone a sorpresa a mezzanotte."
    ],
    "perde": [
     "Il gelo marziano spacca il frigo di {A}: la spesa è un blocco unico e va nel cassonetto."
    ],
    "ferito": [
     "Nella notte gelida {A} si addormenta col frigo aperto: naso rosso e starnuti a raffica."
    ],
    "male": [
     "Al freddo {A} giura di svuotare il frigo prima di partire: servono anni, il razzo non aspetta."
    ]
   }
  },
  "Pentolone di Brodo": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Mentre fuori urla la sabbia, {A} mescola il brodo: la base profuma di nonna e nessuno litiga.",
     "Nei giorni di tempesta il brodo cura raffreddori e nostalgie: {A} riempie tazze senza fine."
    ],
    "perde": [
     "La base traballa nella tempesta: il brodo di {A} si rovescia e lava il pavimento fino in bagno."
    ],
    "ferito": [
     "Chiusi dentro, {A} assaggia il brodo appena tolto dal fuoco: la lingua non sente più sapori."
    ],
    "male": [
     "{A} scopre che il brodo perfetto cuoce per sei anni: la tempesta finisce, la cottura no."
    ]
   },
   "notte": {
    "ok": [
     "Notte gelida: {A} mette i piedi accanto al pentolone fumante e le dita tornano vive.",
     "Tutti si stringono attorno al pentolone: {A} serve il brodo e il gelo resta fuori."
    ],
    "perde": [
     "Il brodo di {A} gela nel pentolone: ne esce un disco da hockey, e il pranzo è perso."
    ],
    "ferito": [
     "Di notte {A} si addormenta mestolando: la mano gela attorno al mestolo e non si apre fino a sera."
    ],
    "male": [
     "I marziani fanno la fila al freddo per il brodo di {A}: il razzo parte mentre c'è ancora da servire."
    ]
   }
  },
  "Miele di Montagna": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta secca la gola a tutti: {A} distribuisce cucchiaini di miele e la base torna a cantare.",
     "Chiusi dentro, {A} tappa lo spiffero della finestra col miele: la sabbia ci resta attaccata."
    ],
    "perde": [
     "Il vasetto di {A} cade nella tempesta: il miele cola sotto i letti e la base cammina appiccicosa."
    ],
    "ferito": [
     "Nella bufera {A} infila la mano nel barattolo per l'ultima goccia: mano prigioniera per ore."
    ],
    "male": [
     "Dopo la tempesta i marziani assaggiano il miele e vogliono un apicoltore: {A} resta a cercare api."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scioglie il miele nel latte caldo: dormono tutti come ghiri in montagna.",
     "Una cucchiaiata di miele e {A} affronta la notte gelida con un sorriso appiccicoso."
    ],
    "perde": [
     "Il miele gela e diventa un sasso dorato: {A} lo regala ai marziani come gioiello."
    ],
    "ferito": [
     "Nella notte {A} si addormenta col miele sul cuscino: al mattino i capelli sono una cresta dura."
    ],
    "male": [
     "{A} aspetta che il miele gelato coli dal barattolo: ha la velocità di un ghiacciaio, e il razzo va."
    ]
   }
  },
  "Peperoncini Piccanti": {
   "tag": "r",
   "tempesta": {
    "ok": [
     "La tempesta mette tristezza: {A} serve pasta al peperoncino e tutta la base salta sulle sedie.",
     "Chiusi dentro, {A} organizza la gara di peperoncino e vince senza versare una lacrima."
    ],
    "perde": [
     "La tempesta spalanca lo sportello e i peperoncini di {A} volano sul cratere come coriandoli rossi."
    ],
    "ferito": [
     "Nella noia della bufera {A} si gratta un occhio dopo aver toccato i peperoncini: occhio a fanale."
    ],
    "male": [
     "{A} scopre che nella sabbia rossa i peperoncini crescono giganti: resta a fare il contadino."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida ma {A} morde un peperoncino: esce fumo dalle orecchie e non serve la coperta.",
     "{A} mette il peperoncino nella minestra di tutti: i vicini si levano sciarpa e guanti, nel gelo."
    ],
    "perde": [
     "Per scaldarsi {A} frigge tutti i peperoncini: fumo, tosse e padella fuori dal portello."
    ],
    "ferito": [
     "Nel gelo {A} mangia un peperoncino di troppo: fiamme in gola e voce da drago raffreddato."
    ],
    "male": [
     "La salsa anti-gelo di {A} piace a tutto il cratere: ordini fino a Natale, impossibile partire."
    ]
   }
  },
  "Latte in Polvere": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta continua e {A} prepara cappuccini con la polvere: un bar in mezzo alle dune.",
     "Chiusi dentro, {A} impasta crema col latte in polvere: la merenda salva un pomeriggio di sbadigli."
    ],
    "perde": [
     "Una folata della tempesta soffia sul sacco di {A}: nevica latte in polvere in salotto, finito tutto."
    ],
    "ferito": [
     "Nella tempesta {A} apre il sacco starnutendo: faccia bianca da mimo e sbuffi per un'ora."
    ],
    "male": [
     "Finita la tempesta {A} fa un pupazzo di latte in polvere e non ha cuore di abbandonarlo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda il latte e mette tutti a letto con la tazza: la base russa serena.",
     "La notte è gelata: {A} fa un budino caldo di latte e la base si stringe in cerchio."
    ],
    "perde": [
     "L'acqua per il latte è un blocco di ghiaccio: {A} mangia la polvere a cucchiaiate fino all'ultima."
    ],
    "ferito": [
     "Al freddo {A} mangia latte in polvere a secco: tossisce nuvolette fino al mattino."
    ],
    "male": [
     "Il ghiaccio per il latte si scioglie piano: {A} resta lì col cucchiaio mentre il razzo decolla."
    ]
   }
  },
  "Zuppa di Lenticchie": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La sabbia copre le finestre, ma la zuppa di lenticchie copre la noia: {A} apre la cucina della tempesta.",
     "Le lenticchie portano fortuna: {A} le serve a tutti e la tempesta si stanca un giorno prima."
    ],
    "perde": [
     "Una raffica fa saltare il pentolino di {A}: la zuppa finisce sulla parete, sembra un quadro."
    ],
    "ferito": [
     "Nella tempesta {A} fa il terzo bis di lenticchie: la pancia suona come un tamburo."
    ],
    "male": [
     "Passata la tempesta {A} conta le lenticchie una a una: è a dodicimila e il razzo è partito."
    ]
   },
   "notte": {
    "ok": [
     "La notte gelida non fa paura a chi ha la zuppa: {A} la sorseggia e si toglie pure i guanti.",
     "Al freddo {A} passa la tazza fumante al vicino marziano: nasce un'amicizia."
    ],
    "perde": [
     "La zuppa gela nel piatto e {A} ci gioca a frisbee: vola oltre il cratere e la cena è andata."
    ],
    "ferito": [
     "Per non congelare {A} dorme con la pentola tra i piedi: alluci bolliti."
    ],
    "male": [
     "{A} fa il turno di notte alla mensa delle lenticchie: chi serve la zuppa non ha tempo di partire."
    ]
   }
  },
  "Prosciutto Intero": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta dura, ma il prosciutto di più: {A} affetta come a un matrimonio.",
     "Chiusi dentro, {A} appende il prosciutto al soffitto e la base lo guarda come un lampadario d'oro."
    ],
    "perde": [
     "Nella tempesta {A} apre ai vicini affamati: del prosciutto resta solo l'osso, da regalare."
    ],
    "ferito": [
     "Nella bufera {A} affetta il prosciutto al buio per stupire tutti: dito col cerotto a stella."
    ],
    "male": [
     "Dopo la tempesta il prosciutto è ancora intero: {A} non parte finché non è arrivato all'osso."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} usa l'osso del prosciutto per fare il brodo: cento gradi contro cento sotto zero.",
     "Notte gelida, panini caldi: {A} affetta per tutti e la base dorme a pancia piena."
    ],
    "perde": [
     "Il prosciutto diventa marmo nella notte: {A} lo mette sul tetto come monumento e addio cena."
    ],
    "ferito": [
     "Al freddo {A} dorme abbracciato al prosciutto: la guancia ha preso la forma della cotenna."
    ],
    "male": [
     "Nella notte gelida i marziani fanno un'asta per il prosciutto: {A} segue le offerte e perde il volo."
    ]
   }
  },
  "Popcorn": {
   "tag": "r",
   "tempesta": {
    "ok": [
     "La tempesta fuori è lo spettacolo: {A} scoppia i popcorn e tutti guardano dall'oblò come al cinema.",
     "Chiusi dentro, {A} fa collane di popcorn per tutti: mai vista una base così elegante."
    ],
    "perde": [
     "La cappa della base risucchia i popcorn di {A} nella tempesta: fuori nevicano chicchi bianchi."
    ],
    "ferito": [
     "Nella bufera {A} lancia popcorn in aria a bocca aperta: con poca gravità uno finisce nel naso."
    ],
    "male": [
     "Dopo la tempesta {A} apre il cinema di Marte con i popcorn: il razzo parte durante il secondo tempo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scoppia una pentola piena: il rumore sveglia tutti e il calore li coccola.",
     "Al freddo {A} si fa un piumino di popcorn caldi e dorme come in un nido."
    ],
    "perde": [
     "Per scaldarsi {A} accende il fornello sui popcorn per ore: diventano carbone, tutti quanti."
    ],
    "ferito": [
     "Sotto le coperte {A} mangia popcorn al buio: uno resta nell'orecchio fino al mattino."
    ],
    "male": [
     "Nella notte gelida {A} decide di contare tutti i popcorn: arriva a un milione quando il razzo è partito."
    ]
   }
  },
  "Scatola di Biscotti": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta ulula e {A} apre i biscotti: tè delle cinque per tutta la base, in ciabatte.",
     "Chiusi dentro, {A} costruisce una casetta di biscotti e la mangia dal tetto in giù."
    ],
    "perde": [
     "Nella tempesta qualcuno scova di notte la scatola di {A}: al mattino ci sono solo briciole."
    ],
    "ferito": [
     "Nella bufera {A} pesca nel tè il biscotto crollato: due dita scottate e niente biscotto."
    ],
    "male": [
     "Dopo la tempesta esce il biscotto della fortuna: dice «resta qui». E {A} obbedisce."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda i biscotti sul tubo del riscaldamento: sanno di forno di casa.",
     "La notte è lunga: {A} distribuisce un biscotto a testa e il morale risale."
    ],
    "perde": [
     "Il gelo li rende più duri di un mattone: {A} li usa per chiudere la fessura sotto la porta."
    ],
    "ferito": [
     "Nella notte {A} addenta un biscotto gelato: ora un dente balla il tip tap."
    ],
    "male": [
     "Nel gelo {A} scambia i biscotti coi marziani: la stufa nuova arriva fra un anno, e la aspetta."
    ]
   }
  },
  "Barattolo di Cetriolini": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Tombola nella bufera: {A} mette in palio i cetriolini e tutti vogliono vincere.",
     "Chiusi dentro, {A} mangia un cetriolino e beve l'aceto: la sabbia non fa più paura."
    ],
    "perde": [
     "La tempesta fa cadere il barattolo di {A}: aceto ovunque e cetriolini sotto ogni divano."
    ],
    "ferito": [
     "Nella bufera {A} gira il tappo dei cetriolini con troppa foga: polso storto."
    ],
    "male": [
     "Finita la tempesta, il barattolo ancora non si apre: {A} non parte senza aver vinto contro il tappo."
    ]
   },
   "notte": {
    "ok": [
     "Nella notte gelida {A} apre i cetriolini e inventa una gara di smorfie: la base ride e si scalda.",
     "L'aceto dei cetriolini non gela: {A} lo spalma sulla maniglia e la porta si apre ancora."
    ],
    "perde": [
     "Nel gelo il barattolo di {A} scoppia: i cetriolini partono a razzo e si infilano nei tubi."
    ],
    "ferito": [
     "Nel freddo {A} morde un cetriolino ghiacciato: faccia da limone fino a colazione."
    ],
    "male": [
     "Per non far gelare i cetriolini {A} dorme accanto al barattolo fino a primavera. Il razzo parte a gennaio."
    ]
   }
  },
  "Marshmallow": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta chiude tutto: {A} arrostisce marshmallow sul fornello e sembra un campeggio.",
     "Chiusi dentro, {A} tappa gli spifferi coi marshmallow: la sabbia resta fuori, profumo dentro."
    ],
    "perde": [
     "Il fornello di {A} fa una fiammata nella bufera: i marshmallow bruciano tutti in un minuto."
    ],
    "ferito": [
     "Nella bufera {A} si riempie le guance di marshmallow per scommessa: parla a mugolii."
    ],
    "male": [
     "Dopo la tempesta {A} fa i marshmallow arrosto per i marziani, che restano a cena per un anno."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} fa galleggiare i marshmallow nella cioccolata: la base dorme con le guance rosse.",
     "Al freddo {A} si fa un cuscino di marshmallow: soffice, tiepido, profumato."
    ],
    "perde": [
     "Il cuscino di marshmallow si incolla al tubo caldo: {A} lo stacca a brandelli, tutti da buttare."
    ],
    "ferito": [
     "Nella notte {A} scotta la punta del naso per annusare un marshmallow in fiamme."
    ],
    "male": [
     "Di notte {A} tosta un marshmallow a fiamma minima: per dorarlo bene ci vogliono due anni su Marte."
    ]
   }
  },
  "Cassa di Limoni": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Tempesta di sabbia, mal di gola in agguato: {A} fa limonata calda e nessuno si ammala.",
     "Chiusi dentro, {A} fa la pila coi limoni e accende una lampadina: la scienza diverte tutti."
    ],
    "perde": [
     "La tempesta scuote la cassa di {A}: i limoni rotolano nel condotto dell'aria e addio."
    ],
    "ferito": [
     "Nella bufera {A} spreme un limone e lo schizzo finisce dritto nell'occhio."
    ],
    "male": [
     "Passata la tempesta, le limonate di {A} hanno una fila infinita: finisce dopo il decollo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} serve acqua calda e limone: tutta la base si scongela un sorso alla volta.",
     "La notte è gelida: {A} scalda le bucce di limone sulla stufa e la base profuma d'estate."
    ],
    "perde": [
     "I limoni di {A} gelano: ne fa bocce e al primo lancio si sbriciolano tutti."
    ],
    "ferito": [
     "Al freddo {A} succhia un limone ghiacciato: bocca storta fino all'alba."
    ],
    "male": [
     "Nella notte gelida {A} pianta un seme di limone accanto alla stufa e resta ad aspettare il frutto."
    ]
   }
  },
  "Waffle Precotti": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta dura, i waffle anche: {A} fa colazione a mezzogiorno con la marmellata.",
     "Chiusi dentro, {A} gioca a dama coi waffle e si mangia le pedine vinte."
    ],
    "perde": [
     "Nella tempesta entra uno spiffero: {A} lo tappa coi waffle, che dopo nessuno vuole più mangiare."
    ],
    "ferito": [
     "Nella bufera {A} scotta il dito nel tostapane: un dito gonfio come una salsiccia."
    ],
    "male": [
     "Dopo la tempesta {A} giura di inventare il waffle perfetto prima di partire: è al tentativo numero tre."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} mette i waffle caldi sulle orecchie: paraorecchie croccanti e profumati.",
     "La notte è gelata: {A} fa la merenda di mezzanotte coi waffle bollenti."
    ],
    "perde": [
     "I waffle gelati diventano tegole: {A} ci ripara il tetto e la colazione non torna più."
    ],
    "ferito": [
     "Al freddo {A} morde un waffle ancora congelato: la mascella scricchiola."
    ],
    "male": [
     "La notte è così gelida che i waffle di {A} si scongelano fra un anno: il pranzo vale più del razzo."
    ]
   }
  },
  "Croissant": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Fuori è tutto rosso di sabbia, ma dentro c'è aria di bar: {A} serve croissant e sorrisi.",
     "Chiusi dentro, {A} regala il croissant più dorato al vicino arrabbiato e finisce la lite."
    ],
    "perde": [
     "La base trema nella tempesta: il vassoio di {A} vola e i croissant finiscono nello scarico."
    ],
    "ferito": [
     "Nella bufera {A} si addormenta sui croissant: briciole in ogni piega, prurito per giorni."
    ],
    "male": [
     "Dopo la tempesta {A} sforna croissant per il cratere: con tanti clienti il razzo parte senza."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida, il croissant no: {A} lo scalda, lo stringe e si addormenta col sorriso.",
     "Nel freddo {A} scalda i croissant sul motorino della ventola: profumo di Parigi su Marte."
    ],
    "perde": [
     "Nel gelo i croissant si sbriciolano come foglie secche: {A} li spazza con la scopa."
    ],
    "ferito": [
     "Al freddo {A} morde un croissant di marmo: il labbro si gonfia a mezzaluna."
    ],
    "male": [
     "Nella notte gelida {A} mette a lievitare l'impasto dei croissant: ci vuole un anno, e non lo molla."
    ]
   }
  },
  "Olive in Salamoia": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta chiude dentro tutti e {A} fa l'aperitivo: olive, stuzzichini e buon umore.",
     "Nei giorni di sabbia {A} lancia i noccioli nel bicchiere a distanza: campionato di tutta la base."
    ],
    "perde": [
     "Il barattolo di {A} cade nella bufera: le olive rotolano sotto il frigo e non escono più."
    ],
    "ferito": [
     "Nella bufera {A} morde un nocciolo credendolo polpa: dente in sciopero."
    ],
    "male": [
     "Dopo la tempesta {A} pianta un nocciolo d'oliva: la prima spremuta arriva fra quindici anni."
    ]
   },
   "notte": {
    "ok": [
     "Nella notte gelida {A} offre olive e racconta vacanze al mare: il freddo sparisce.",
     "Al gelo {A} versa la salamoia sul gradino: il ghiaccio si scioglie e nessuno scivola."
    ],
    "perde": [
     "La salamoia di {A} gela e spacca il barattolo: le olive scappano come biglie per tutta la base."
    ],
    "ferito": [
     "Nel freddo {A} infila la mano nella salamoia ghiacciata: dita blu come le olive nere."
    ],
    "male": [
     "Al freddo {A} si mette a contare le olive per non dormire e perde il conto, e il razzo."
    ]
   }
  },
  "Melone": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta secca la gola: {A} taglia il melone a spicchi e rinfresca tutta la base.",
     "Chiusi dentro, {A} disegna una faccia sul melone e lo mette di vedetta all'oblò."
    ],
    "perde": [
     "La tempesta scuote la base: il melone di {A} corre per il corridoio e si spiaccica in fondo."
    ],
    "ferito": [
     "Nella bufera {A} scambia il melone per un cuscino: dorme e si sveglia col collo di traverso."
    ],
    "male": [
     "Dopo la tempesta {A} trova un seme sul tavolo e vuole vederlo crescere: partenza rimandata."
    ]
   },
   "notte": {
    "ok": [
     "Nella notte gelida {A} scava il melone e ci mette dentro la candela: lanterna che scalda l'umore.",
     "Nel gelo {A} mangia il melone a occhi chiusi e si sente in spiaggia."
    ],
    "perde": [
     "Il melone di {A} diventa una palla da bowling: al primo strike va in mille pezzi."
    ],
    "ferito": [
     "Al freddo {A} dorme abbracciato al melone per non farlo gelare: al mattino ha la pancia intorpidita."
    ],
    "male": [
     "Nel gelo {A} culla il melone perché non si ghiacci e non si muove più di lì: il razzo va."
    ]
   }
  },
  "Hamburger Surgelati": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta non ferma la grigliata: {A} cuoce hamburger sulla piastra e la base fa la fila.",
     "Chiusi dentro, {A} fa il chiosco: tutti in coda col piatto e il morale alle stelle."
    ],
    "perde": [
     "La tempesta stacca il freezer: gli hamburger di {A} si sciolgono tutti insieme e vanno buttati."
    ],
    "ferito": [
     "Nella bufera {A} mangia hamburger doppio a ogni pasto: pancia a botte e niente salti."
    ],
    "male": [
     "Passata la tempesta i marziani vogliono hamburger ogni sera: {A} resta alla griglia e non parte più."
    ]
   },
   "notte": {
    "ok": [
     "La notte gelida passa presto: gli hamburger di {A} sfrigolano in padella e il fumo scalda la sala.",
     "Nel gelo {A} mangia un panino bollente e gli occhiali si appannano di felicità."
    ],
    "perde": [
     "Gli hamburger di {A} gelano come dischi: ci gioca a hockey e volano dritti nei tombini."
    ],
    "ferito": [
     "Al freddo {A} morde l'hamburger ancora ghiacciato al centro: mal di denti fino a pranzo."
    ],
    "male": [
     "Nella notte gelida {A} mette gli hamburger vicino alla stufa: scongelano così piano che parte il razzo."
    ]
   }
  },
  "Budino": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta fa tremare le pareti e il budino balla con loro: {A} ride e lo mangia al volo.",
     "Chiusi dentro, {A} fa un budino gigante: la merenda diventa la festa più bella della bufera."
    ],
    "perde": [
     "Una raffica fa saltare il budino di {A} fuori dallo stampo: resta appeso al soffitto."
    ],
    "ferito": [
     "Nella bufera {A} mangia il budino a testa in giù per scommessa: singhiozzo al cioccolato."
    ],
    "male": [
     "Il budino di {A} conquista i marziani, che ne ordinano trecento: il razzo parte durante il primo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda il budino e lo mangia sotto le coperte: la notte sembra corta.",
     "La notte è gelida, ma un cucchiaio di budino caldo fa miracoli: {A} canta in pigiama."
    ],
    "perde": [
     "Il budino si congela e rimbalza come una palla: {A} lo vede sparire sotto il letto."
    ],
    "ferito": [
     "Al freddo {A} si addormenta con la faccia nel budino: maschera di bellezza non richiesta."
    ],
    "male": [
     "Nella notte gelida {A} aspetta che il budino si rapprenda: mille giorni, e il razzo è andato."
    ]
   }
  },
  "Cassetta di Kiwi": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta toglie il sole, i kiwi ridanno le vitamine: {A} li taglia a fette verdi per tutti.",
     "Chiusi dentro, {A} mette due occhi a un kiwi peloso: la base ha il suo primo animaletto."
    ],
    "perde": [
     "La tempesta spalanca la cassetta di {A}: i kiwi scappano dentro i tubi dell'aria."
    ],
    "ferito": [
     "Nella bufera {A} mangia dieci kiwi di fila: formicolio in bocca e lingua impastata."
    ],
    "male": [
     "{A} semina i semini dei kiwi nella sabbia rossa: aspetta il frutteto e lascia partire il razzo."
    ]
   },
   "notte": {
    "ok": [
     "Nella notte gelida {A} serve kiwi caldi al forno: strani, ma nessuno protesta.",
     "Il gelo non fa paura: {A} spalma marmellata di kiwi e i vicini chiedono il bis."
    ],
    "perde": [
     "I kiwi ghiacciati diventano sassolini verdi: {A} li infila sotto la porta come zeppe."
    ],
    "ferito": [
     "Al freddo {A} sfrega un kiwi sulla guancia per scaldarsi: prurito da tappeto."
    ],
    "male": [
     "Al freddo {A} cova i kiwi sotto la lampada: maturano fra tre anni, e li aspetta."
    ]
   }
  },
  "Noce di Cocco": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta fischia e {A} picchietta la noce di cocco come un tamburo: concerto nella base.",
     "Chiusi dentro, {A} apre il cocco e beve il latte in costume: la spiaggia è arrivata alla base."
    ],
    "perde": [
     "Il cocco di {A} cade dallo scaffale nella tempesta: il latte se lo beve il pavimento."
    ],
    "ferito": [
     "Nella bufera {A} apre il cocco con la fronte per fare scena: gran bernoccolo."
    ],
    "male": [
     "Dopo la tempesta {A} mette il cocco sotto una palma di cartone: ora ha la sua isola e non parte."
    ]
   },
   "notte": {
    "ok": [
     "Due mezzi gusci di cocco, zuppa bollente: {A} li passa in giro e le mani si scongelano.",
     "Nel gelo {A} grattugia il cocco nel latte caldo: una tazza di spiaggia sotto le stelle."
    ],
    "perde": [
     "Il gelo crepa il cocco di {A}: il latte esce, diventa un ghiacciolo sporco e finisce nel secchio."
    ],
    "ferito": [
     "Nel buio gelido {A} inciampa sul cocco: alluce gonfio come un palloncino."
    ],
    "male": [
     "Al freddo {A} passa la notte a lucidare il cocco: ormai sono amici, e al decollo non lo lascia solo."
    ]
   }
  },
  "Grappolo d'Uva": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta non passa mai: {A} pela gli acini uno per uno e il pomeriggio vola.",
     "Chiusi dentro, {A} dà dodici acini a testa e anticipa il Capodanno: trenino in corridoio."
    ],
    "perde": [
     "Il grappolo di {A} si sgrana nella tempesta: acini sotto ogni mobile e la base ci pattina."
    ],
    "ferito": [
     "Nella bufera {A} scivola su un acino sfuggito: caviglia storta e passo da pinguino."
    ],
    "male": [
     "Dopo la tempesta {A} mette l'uva a seccare per fare uvetta: aspetta, aspetta, e il razzo parte."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo gli acini diventano palline dolci e ghiacciate: {A} li regala come caramelle.",
     "La notte è gelida, ma l'uva sotto la coperta resta tiepida: {A} fa uno spuntino da re."
    ],
    "perde": [
     "Il freddo congela il grappolo: {A} lo agita come una maraca, gli acini volano via tutti."
    ],
    "ferito": [
     "Al freddo {A} mangia acini ghiacciati di corsa: cervello congelato e occhi a palla."
    ],
    "male": [
     "Nella notte gelida {A} pianta un tralcio nella cucina: il primo grappolo arriva fra sette anni."
    ]
   }
  },
  "Treccia di Cipolle": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta mette nostalgia: {A} fa un soffritto di cipolle e la base piange in compagnia.",
     "Chiusi dentro, {A} appende la treccia alla porta: nessun vicino disturba più la base."
    ],
    "perde": [
     "La sabbia entra da un foro e {A} lo tappa con le cipolle: l'aria è salva, la cena no."
    ],
    "ferito": [
     "Nella bufera {A} affetta cipolle per ore: occhi gonfi come due tortellini."
    ],
    "male": [
     "Il soffritto di {A} profuma tanto che i vicini nascondono il casco: senza, si resta a cucinare."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida: {A} si fa un impacco di cipolle calde e il raffreddore scappa via.",
     "Al gelo {A} cuoce cipolle sotto la cenere e il profumo richiama mezza base a scaldarsi."
    ],
    "perde": [
     "Le cipolle gelano e si spaccano a strati: {A} le butta, e l'aria ringrazia."
    ],
    "ferito": [
     "Nel freddo {A} dorme con la cipolla in una calza per non ammalarsi: piede profumatissimo."
    ],
    "male": [
     "Nella notte gelida {A} mette le cipolle a dimora e aspetta che germoglino: la Terra può aspettare."
    ]
   }
  },
  "Bastoncini di Pesce": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta ulula ma i bastoncini sfrigolano: {A} fa merenda e sente il mare.",
     "Chiusi dentro, {A} gioca a Shanghai coi bastoncini e li mangia quando perde."
    ],
    "perde": [
     "La bufera sfonda la porta e i bastoncini di {A} finiscono impanati nella sabbia rossa."
    ],
    "ferito": [
     "Nella bufera {A} brucia il palato con un bastoncino appena uscito dall'olio."
    ],
    "male": [
     "I marziani assaggiano i bastoncini e li vogliono ogni giorno: {A} apre la friggitoria e resta."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} frigge i bastoncini e l'olio caldo riempie la base di tepore.",
     "Panino coi bastoncini bollenti a mezzanotte: {A} batte il freddo a morsi."
    ],
    "perde": [
     "I bastoncini gelati diventano ghiaccioli al pesce: {A} li tira fuori e li lascia ai marziani."
    ],
    "ferito": [
     "Al freddo {A} mangia un bastoncino ancora gelato al centro: pancia sottosopra."
    ],
    "male": [
     "Nella notte gelida {A} costruisce coi bastoncini una capanna: ci si affeziona e non parte più."
    ]
   }
  },
  "Scatola di Cereali": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta dura giorni: nella scatola {A} pesca un dinosauro di gomma che fa compagnia.",
     "Chiusi dentro, {A} fa colazione tre volte al giorno con cereali e buon umore."
    ],
    "perde": [
     "Uno spiffero della tempesta svuota la scatola di {A}: la base è un prato croccante di cereali."
    ],
    "ferito": [
     "Nella bufera {A} cerca il regalo col naso in fondo alla scatola: la testa non esce più."
    ],
    "male": [
     "Dopo la tempesta la scatola dice «raccogli cento punti, vinci un razzo»: {A} aspetta i punti."
    ]
   },
   "notte": {
    "ok": [
     "Nella notte gelida {A} mette il latte caldo sui cereali: la ciotola fuma e il cuore pure.",
     "Nel gelo {A} infila i piedi nel cartone dei cereali e sta al calduccio."
    ],
    "perde": [
     "Nel gelo la ciotola di {A} diventa un blocco di latte e cereali: finisce tutta nel riciclo."
    ],
    "ferito": [
     "Al freddo {A} sgranocchia cereali a secco nel letto: briciole nel pigiama, prurito continuo."
    ],
    "male": [
     "Sul retro della scatola c'è «gioco in regalo tra un anno»: {A} decide di aspettarlo, nel gelo."
    ]
   }
  },
  "Un Solo Cracker": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta dura giorni: {A} lecca il sale dal cracker un angolo al giorno e arriva in fondo.",
     "Chiusi dentro, {A} mette il cracker in palio a carte: nessuna partita è mai stata così accesa."
    ],
    "perde": [
     "Durante la tempesta {A} consola un vicino in lacrime e gli regala l'unico cracker."
    ],
    "ferito": [
     "Nella bufera {A} annusa il cracker troppo da vicino e una briciola sale nel naso: starnuti a raffica."
    ],
    "male": [
     "Dopo la tempesta {A} tiene il cracker per un'occasione speciale: la aspetta ancora su Marte."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelata: {A} scalda il cracker tra le mani, lo annusa e si addormenta felice.",
     "{A} spezza il cracker col vicino nel gelo: metà a testa, e il freddo sembra meno."
    ],
    "perde": [
     "Il cracker di {A} si spacca nel gelo in mille briciole: un soffio e non ne resta una."
    ],
    "ferito": [
     "Nella notte {A} morde il cracker gelato e si scheggia un dente."
    ],
    "male": [
     "Nel gelo {A} fa la guardia al cracker perché nessuno lo tocchi: e il razzo se ne va."
    ]
   }
  },
  "Zucchero Filato": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta rende tutto grigio: {A} divide la nuvola rosa di zucchero e torna il sorriso.",
     "Chiusi dentro, {A} si fa la barba finta di zucchero filato: la base ride per ore."
    ],
    "perde": [
     "Nella bufera un tubo sbuffa vapore: lo zucchero filato di {A} si riduce a una pozzetta."
    ],
    "ferito": [
     "Nella tempesta {A} affonda la faccia nella nuvola rosa: capelli appiccicati per una settimana."
    ],
    "male": [
     "Dopo la tempesta {A} apre un carretto di zucchero filato: la fila è lunga e il razzo non aspetta."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} si avvolge il collo di zucchero filato: sciarpa rosa e dolce, da leccare.",
     "La notte è gelida: {A} scioglie lo zucchero in acqua calda e offre tisane rosa a tutti."
    ],
    "perde": [
     "Il gelo trasforma lo zucchero filato di {A} in vetro: al primo tocco si sbriciola tutto."
    ],
    "ferito": [
     "Al freddo {A} dorme con lo zucchero filato come cuscino: si sveglia incollato al letto."
    ],
    "male": [
     "La nuvola di {A} gela e non torna soffice: aspettando che si riprenda, perde il razzo."
    ]
   }
  },
  "Maionese Scaduta": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta fa cigolare la porta: {A} unge i cardini con la maionese e torna il silenzio.",
     "Chiusi dentro, {A} mette il barattolo scaduto in una teca: la base ne fa un museo e ride."
    ],
    "perde": [
     "Nella bufera salta il tappo: la maionese di {A} decora il soffitto e finisce nello straccio."
    ],
    "ferito": [
     "Nella tempesta {A} assaggia la maionese per coraggio: la pancia fa la rivoluzione."
    ],
    "male": [
     "Dopo la tempesta i marziani scambiano la maionese scaduta per arte: {A} resta a spiegarla."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelata: {A} spalma la maionese sulla finestra e lo spiffero non entra più.",
     "Nel gelo {A} si spalma le mani screpolate: la maionese scaduta è la miglior crema di Marte."
    ],
    "perde": [
     "Il barattolo di {A} scoppia nel gelo: schizzi gialli sul muro e nessuno vuole pulire."
    ],
    "ferito": [
     "Nella notte {A} scambia la maionese per la crema del viso: faccia da insalata russa."
    ],
    "male": [
     "{A} vuole assaggiare la maionese solo quando si sarà scongelata: ci vorrà la prossima missione."
    ]
   }
  },
  "Bustine di Ketchup": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta non finisce: {A} disegna col ketchup facce sui piatti e la base ride.",
     "Chiusi dentro, {A} fa scoppiare le bustine a ritmo: un'orchestra che scaccia la noia."
    ],
    "perde": [
     "Nella bufera {A} segna col ketchup la strada per il bagno: le ultime bustine sono andate."
    ],
    "ferito": [
     "Nella tempesta {A} strizza una bustina troppo forte: schizzo di ketchup e un occhio da coniglio."
    ],
    "male": [
     "{A} decide di collezionare tutte le bustine del cratere: finché manca l'ultima non parte."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scioglie il ketchup nell'acqua calda: zuppa di pomodoro, o quasi.",
     "Al gelo {A} regala bustine tiepide prese dalla tasca: scaldini per tutti."
    ],
    "perde": [
     "Il freddo gela le bustine: {A} le calpesta per scaldarsi e schizzano tutte."
    ],
    "ferito": [
     "Nella notte {A} apre una bustina coi denti gelati: labbro a canotto."
    ],
    "male": [
     "Nel gelo {A} aspetta che il ketchup scenda dalla bustina: ci mette tanto che il razzo parte."
    ]
   }
  },
  "Cubetti di Ghiaccio": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La base chiusa dalla tempesta è un forno: {A} mette un cubetto in ogni bicchiere, sollievo.",
     "Chiusi dentro, {A} gioca ai dadi di ghiaccio e vince prima che si sciolgano."
    ],
    "perde": [
     "Nella bufera il frigo si spegne: i cubetti diventano acqua e {A} la asciuga col calzino."
    ],
    "ferito": [
     "Nella tempesta {A} scommette a tenere un cubetto in mano: dita intorpidite a lungo."
    ],
    "male": [
     "Dopo la tempesta {A} fa una pista di pattinaggio, un cubetto al giorno: fino all'ultimo non si parte."
    ]
   },
   "notte": {
    "ok": [
     "Nella notte gelida {A} costruisce un muretto di cubetti davanti alla porta: lo spiffero sparisce.",
     "Fa un freddo cane: {A} scioglie i cubetti sul fornello e offre acqua calda a tutti."
    ],
    "perde": [
     "Il riscaldamento parte a tutta: i cubetti di {A} spariscono in una nuvoletta di vapore."
    ],
    "ferito": [
     "Al freddo {A} mette un cubetto in bocca per gioco e la lingua si incolla."
    ],
    "male": [
     "Nel gelo {A} crea un igloo coi cubetti, un pezzo alla volta: è così bello che ci si trasferisce."
    ]
   }
  },
  "Dado da Brodo": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta toglie il morale: {A} butta il dado in pentola e la base profuma di domenica.",
     "Chiusi dentro, {A} usa il dado da brodo per tirare i turni del bagno: basta litigi."
    ],
    "perde": [
     "Nella bufera il dado di {A} scivola in una fessura del pavimento: addio brodo."
    ],
    "ferito": [
     "Nella tempesta {A} succhia il dado come una caramella: bocca salata e sete infinita."
    ],
    "male": [
     "{A} allunga il brodo del dado per tutto il cratere: con la fila davanti, niente razzo."
    ]
   },
   "notte": {
    "ok": [
     "Un solo dado nell'acqua calda e {A} riempie otto tazze: il gelo è sconfitto.",
     "Nel gelo {A} mette il dado nel calzino sotto il cuscino: sogni che sanno di brodo."
    ],
    "perde": [
     "Il brodo gela nella pentola e il dado sparisce dentro: {A} ha solo un cubo di ghiaccio."
    ],
    "ferito": [
     "Al freddo {A} morde il dado scambiandolo per un biscotto: smorfia che dura un'ora."
    ],
    "male": [
     "Il fornello nel gelo è così debole che il brodo di {A} sarà pronto fra due anni: il razzo non aspetta."
    ]
   }
  },
  "Riso del Matrimonio": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta mette tristezza: {A} organizza un finto matrimonio e lancia il riso. Che festa!",
     "Chiusi dentro, {A} cuoce il riso raccolto dal tappeto: una cena da sposi per tutta la base."
    ],
    "perde": [
     "La porta si spalanca nella bufera: il riso di {A} vola via come dietro a due sposi."
    ],
    "ferito": [
     "Nella tempesta {A} scivola sul riso sparso: atterraggio goffo e anca dolorante."
    ],
    "male": [
     "{A} raccoglie il riso caduto, chicco per chicco: finisce tra un anno e il razzo parte senza."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} riempie un calzino di riso scaldato: la boule più elegante del pianeta.",
     "La notte è gelida: {A} fa una minestrina di riso per la coppia della stanza accanto."
    ],
    "perde": [
     "Il riso di {A} gela nel sacchetto: un bel blocco bianco che finisce buttato con la pala."
    ],
    "ferito": [
     "Al freddo {A} sgranocchia riso crudo per passare il tempo: mascella stanca."
    ],
    "male": [
     "Nel gelo {A} aspetta che il riso crudo si cuocia da solo: la pazienza c'è, il razzo no."
    ]
   }
  },
  "Croccantini per Gatti": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Il gatto del vicino miagola per la tempesta: {A} lo calma coi croccantini e fa amicizia.",
     "Chiusi dentro, {A} fa rumore coi croccantini e tutti i gatti della base arrivano a fare le fusa."
    ],
    "perde": [
     "Il sacchetto di {A} si rompe nella bufera: i gatti della base non lasciano un croccantino."
    ],
    "ferito": [
     "Nella tempesta {A} assaggia un croccantino per curiosità: alito da gattile."
    ],
    "male": [
     "Dopo la tempesta {A} apre un asilo per gatti: chi lascia venti micetti da soli?"
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo i gatti della base si stringono a chi ha i croccantini: {A} dorme sotto una coperta viva.",
     "La notte è gelida: {A} agita il sacchetto e un gatto arriva a fare da scaldapiedi."
    ],
    "perde": [
     "Un gatto scassina il sacchetto di {A} nel gelo, fa piazza pulita e russa beato."
    ],
    "ferito": [
     "Al freddo {A} si addormenta col sacchetto in faccia: tre gatti in testa e il naso graffiato."
    ],
    "male": [
     "Nel gelo {A} accoglie i gatti della base: con venti code sulle ginocchia non si parte."
    ]
   }
  },
  "Torta di Fango": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta soffia e {A} fa torte di fango rosso per la mostra d'arte della base.",
     "Chiusi dentro, {A} stende la torta di fango nelle fessure: la sabbia non entra più."
    ],
    "perde": [
     "Il caldo della base nella bufera cuoce la torta di {A}: si sbriciola e finisce nella scopa."
    ],
    "ferito": [
     "Nella tempesta {A} assaggia la torta di fango per scherzo: denti color mattone."
    ],
    "male": [
     "Dopo la tempesta i marziani comprano le torte di fango come opere: {A} resta per la mostra."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda la torta di fango e la mette ai piedi del letto: borsa dell'acqua calda rossa.",
     "La notte è gelida: {A} si fa una maschera di fango tiepido e si sveglia splendente."
    ],
    "perde": [
     "Il gelo trasforma la torta di {A} in un mattone: cade, va in cento cocci e finisce nella paletta."
    ],
    "ferito": [
     "Al freddo {A} si addormenta sulla torta di fango: un calco rosso sulla guancia."
    ],
    "male": [
     "{A} decide di scolpire la torta di fango gelata: la statua è a metà quando il razzo decolla."
    ]
   }
  },
  "Cavoletti di Bruxelles": {
   "tag": "r",
   "tempesta": {
    "ok": [
     "Con la tempesta non si scappa: {A} fa un minestrone e i vicini si arrendono ai cavoletti.",
     "Chiusi dentro, {A} organizza il tiro coi cavoletti: nessuno li mangia, tutti vogliono giocare."
    ],
    "perde": [
     "Nella bufera la puzza è troppa: {A} spedisce tutti i cavoletti fuori dal portello."
    ],
    "ferito": [
     "Nella bufera {A} cuoce cavoletti a finestre chiuse: la nausea non passa per ore."
    ],
    "male": [
     "I marziani adorano i cavoletti di {A} e ne vogliono un campo intero: tocca restare a coltivarlo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} infila cavoletti caldi nelle tasche: scaldini verdi che nessuno ruberà mai.",
     "Nel gelo {A} gratina i cavoletti col formaggio: perfino i vicini chiedono il bis."
    ],
    "perde": [
     "Il gelo li rende palline da ping pong: {A} ci gioca finché non finiscono nei tombini."
    ],
    "ferito": [
     "Al freddo {A} divora cavoletti per scaldarsi: pancia a tromba per tutta la notte."
    ],
    "male": [
     "Nella notte gelida {A} mette a letto un cavoletto col raffreddore: non parte finché non guarisce."
    ]
   }
  },
  "Buono Pasto": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta chiude tutti: {A} scambia il buono pasto con una minestra del vicino. Affare fatto!",
     "Chiusi dentro, {A} infila il buono pasto nello spiffero: la sabbia non passa più."
    ],
    "perde": [
     "La porta si apre di colpo: il buono pasto di {A} vola nella tempesta in cerca di un ristorante."
    ],
    "ferito": [
     "Nella bufera {A} legge il buono pasto cento volte per ammazzare il tempo: vista appannata."
    ],
    "male": [
     "Dopo la tempesta {A} scopre che il buono vale solo su Marte: prima lo spende, poi si vedrà."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo il vicino accetta il buono pasto in cambio di una zuppa bollente: {A} si riscalda.",
     "La notte è gelida: {A} paga col buono un posto accanto alla stufa dei marziani."
    ],
    "perde": [
     "Al freddo {A} brucia il buono pasto per scaldarsi: un secondo di calduccio, e basta."
    ],
    "ferito": [
     "Nel gelo {A} stringe il buono pasto coi guanti bagnati: dita attaccate alla carta."
    ],
    "male": [
     "Nella notte gelida {A} fa la coda alla mensa col buono: la mensa apre tra un anno."
    ]
   }
  },
  "Volantino della Pizzeria": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta fa fame: {A} legge il menù del volantino ad alta voce e tutti cenano di fantasia.",
     "Chiusi dentro, {A} piega il volantino in una barchetta: regate nel catino per tutta la bufera."
    ],
    "perde": [
     "Uno spiffero della tempesta sfila il volantino a {A}: la pizzeria ormai è solo un ricordo."
    ],
    "ferito": [
     "Nella bufera {A} lecca la foto della margherita per la fame: lingua color carta."
    ],
    "male": [
     "Dopo la tempesta {A} chiama il numero del volantino e aspetta la consegna: sono lenti."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} infila il volantino nel calzino: un isolante che profuma di mozzarella.",
     "La notte è gelida: {A} racconta le pizze del volantino come favole e tutti sognano il forno."
    ],
    "perde": [
     "Per scaldarsi {A} accende il fuoco col volantino: un secondo di fiamma e addio pizze."
    ],
    "ferito": [
     "Al freddo {A} si addormenta col volantino sul naso: si sveglia con la scritta «capricciosa»."
    ],
    "male": [
     "Nella notte gelida {A} giura di non partire senza pizza: la pizzeria riapre a primavera marziana."
    ]
   }
  },
  "Aranciata Sgasata": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta agita tutti: {A} versa aranciata senza bolle, e almeno quella resta calma nel bicchiere.",
     "Chiusi dentro, {A} mette l'aranciata a gelare allo spiffero: granita per tutti e la bufera sa d'estate."
    ],
    "perde": [
     "Nella bufera la bottiglia di {A} rotola giù dal tavolo: aranciata tutta per terra, senza una bolla."
    ],
    "ferito": [
     "Nella tempesta {A} finisce l'aranciata d'un fiato: la pancia fa gluglu a ogni passo."
    ],
    "male": [
     "Dopo la tempesta {A} si mette a ridare le bolle all'aranciata con la cannuccia: e il razzo parte."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda l'aranciata e inventa la tisana all'arancia: la base approva.",
     "La notte è gelida: {A} distribuisce bicchieri tiepidi senza rutti e tutti dormono quieti."
    ],
    "perde": [
     "La bottiglia di {A} scoppia nel gelo: resta un blocco arancione da buttare a martellate."
    ],
    "ferito": [
     "Al freddo {A} mette la lingua sul collo ghiacciato della bottiglia: parla tutto strano."
    ],
    "male": [
     "Nella notte gelida {A} aspetta davanti alla bottiglia il ritorno delle bollicine: intanto parte il razzo."
    ]
   }
  },
  "Carbone della Befana": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta spegne tutti gli schermi: {A} disegna sui muri col carbone dolce e apre una mostra.",
     "Chiusi dentro, {A} sgranocchia carbone di zucchero: nero sui denti, ma la base ride."
    ],
    "perde": [
     "La sabbia della bufera seppellisce il sacchetto di {A}: di carbone dolce, più nessuna traccia."
    ],
    "ferito": [
     "Nella tempesta {A} mangia tutto il carbone: lingua nera e mal di pancia."
    ],
    "male": [
     "Dopo la tempesta i marziani vogliono sapere cos'è la Befana: {A} resta a spiegarlo, per anni."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} mette il carbone di zucchero sulla stufa: profumo di caramello e sorrisi.",
     "La notte è gelida: {A} porta una fetta di carbone dolce a chi sta male e scalda l'umore."
    ],
    "perde": [
     "Il gelo rompe il carbone in mille pezzetti e {A} ne ritrova solo polvere nera."
    ],
    "ferito": [
     "Nel gelo {A} dorme col carbone dolce in tasca: al risveglio ha le mani e il pigiama neri."
    ],
    "male": [
     "Nella notte gelida {A} appende la calza col carbone e aspetta la Befana: passa dopo il decollo."
    ]
   }
  },
  "Minestra Avanzata": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Niente consegne con la tempesta: {A} scalda la minestra di ieri ed è festa.",
     "Chiusi dentro, {A} allunga la minestra con un po' d'acqua e sfama la base intera."
    ],
    "perde": [
     "Il coperchio salta nella bufera: la minestra di {A} finisce sul pavimento in un colpo solo."
    ],
    "ferito": [
     "Nella tempesta {A} mangia la minestra di tre giorni prima: pancia in protesta."
    ],
    "male": [
     "Dopo la tempesta {A} scopre che la minestra migliora col tempo: resta ad aspettare l'anno buono."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida: {A} scalda la minestra e la sorseggia sotto la coperta, sentendo casa.",
     "Nel gelo {A} passa la scodella calda a turno: tutte le mani si sciolgono."
    ],
    "perde": [
     "La minestra gela nel pentolino: {A} ne fa un fermacarte e non la mangia più."
    ],
    "ferito": [
     "Al freddo {A} si scotta la lingua: la minestra era bollente solo nel centro."
    ],
    "male": [
     "Nel gelo {A} mescola la minestra perché non ghiacci: non può fermarsi, e il razzo va."
    ]
   }
  },
  "Lattuga Appassita": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta ha steso tutti, lattuga compresa: {A} la mette in acqua e torna croccante.",
     "Nei giorni di sabbia {A} fa indovinare ai vicini che verdura era: il quiz più seguito della base."
    ],
    "perde": [
     "Nella bufera la lattuga appassisce del tutto e {A} la seppellisce nel cestino."
    ],
    "ferito": [
     "Nella tempesta {A} mangia la lattuga appassita per fame: stomaco in subbuglio."
    ],
    "male": [
     "Dopo la tempesta {A} pianta il torsolo della lattuga e giura di partire solo quando sarà ricresciuta."
    ]
   },
   "notte": {
    "ok": [
     "Nella notte gelida la lattuga diventa rigida: {A} ne fa un ventaglio e ride col vicino.",
     "Nel gelo {A} fa impacchi di lattuga al vicino col raffreddore: ride tanto che guarisce."
    ],
    "perde": [
     "La lattuga di {A} gela e poi si affloscia in una poltiglia verde: finisce tutta nel secchio."
    ],
    "ferito": [
     "Al freddo {A} usa la lattuga come berretto: orecchie verdi e raffreddore."
    ],
    "male": [
     "La lattuga di {A} patisce il freddo: non si può lasciare da sola, e il razzo parte."
    ]
   }
  },
  "Brioche Schiacciata": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Nella noia della tempesta {A} gonfia la brioche sul vapore: torna alta, applausi.",
     "Chiusi dentro, {A} divide la brioche in fettine sottilissime: merenda a sorpresa per tutti."
    ],
    "perde": [
     "Nella bufera {A} usa la brioche per tappare un foro: tiene l'aria, ma la colazione è persa."
    ],
    "ferito": [
     "Nella tempesta {A} mangia la brioche al buio con tutta la carta: la pancia fruscia a ogni passo."
    ],
    "male": [
     "Le brioche schiacciate di {A} diventano di moda: piovono ordini, e il forno vale più del razzo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda la brioche sul tubo e il profumo fa dimenticare i cento sotto zero.",
     "La notte è gelida: {A} dorme con la brioche piatta come guanciale, tiepida e soffice."
    ],
    "perde": [
     "Il gelo fa della brioche di {A} un disco: la lancia e se la tengono i marziani."
    ],
    "ferito": [
     "Al freddo {A} morde la brioche gelata: dente dolorante fino all'ora di pranzo."
    ],
    "male": [
     "Nella notte {A} mette la brioche sotto un peso al contrario e aspetta che torni alta: passano mesi."
    ]
   }
  },
  "Cassa di Razioni Spaziali": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta non passa ma le razioni bastano: {A} pesca una busta a caso, gusto pollo, e festa.",
     "Chiusi dentro, {A} mette le razioni in fila e legge i menù con la voce da maître: la base ride."
    ],
    "perde": [
     "Il vento della tempesta spalanca il portellone e la cassa di {A} parte per un giro del cratere."
    ],
    "ferito": [
     "Nella bufera {A} mangia una razione senza leggere: era da aggiungere acqua. Pancia che gorgoglia."
    ],
    "male": [
     "Finita la tempesta {A} conta razioni per dieci anni e decide: prima si mangiano tutte, poi si parte."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} strappa la busta autoriscaldante e la tiene al petto: il calore più bello del mondo.",
     "La notte è gelida: {A} divide le razioni calde coi vicini e la base si addormenta a pancia piena."
    ],
    "perde": [
     "Il freddo crepa le buste: le razioni di {A} si sbriciolano in coriandoli e finiscono nel bidone."
    ],
    "ferito": [
     "Al freddo {A} si scalda una busta sotto il maglione: ora ha una bella impronta rossa sulla pancia."
    ],
    "male": [
     "Nel gelo i marziani fanno la fila per le razioni di {A}: la mensa va alla grande e il razzo parte."
    ]
   }
  },
  "Macchina del Caffè Spaziale": {
   "tag": "r",
   "tempesta": {
    "ok": [
     "La tempesta addormenta la base: {A} accende la macchina e sveglia tutti col profumo di espresso.",
     "Nella bufera {A} fa il barista: cappuccini con la faccina e nessuno ha più voglia di litigare."
    ],
    "perde": [
     "La sabbia della tempesta si infila nella macchina di {A}: un colpo di tosse e non fa più niente."
    ],
    "ferito": [
     "Nei giorni chiusi dentro {A} beve diciotto caffè: le palpebre non si chiudono più."
    ],
    "male": [
     "Dopo la tempesta i marziani scoprono l'espresso di {A}: fila fino al cratere, niente razzo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo la macchina borbotta: {A} scalda le mani sul beccuccio e offre una tazzina al vicino.",
     "La notte è gelida: {A} offre latte caldo col vapore e il gelo resta alla porta."
    ],
    "perde": [
     "La macchina di {A} si spacca per il gelo: il vapore fischia un'ultima volta e basta."
    ],
    "ferito": [
     "Al freddo {A} abbraccia la macchina bollente e si ustiona il naso."
    ],
    "male": [
     "Nel gelo {A} promette un caffè a ogni marziano del cratere: al decollo è appena a metà del giro."
    ]
   }
  },
  "Dispensa da un Anno": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La bufera può durare: {A} apre la dispensa e mostra cibo per dodici mesi e una festa.",
     "Chiusi dentro, {A} gioca al supermercato con la dispensa e i vicini fanno la spesa."
    ],
    "perde": [
     "La tempesta fa crollare gli scaffali: la dispensa di {A} diventa una frittata unica."
    ],
    "ferito": [
     "Nella bufera {A} scala gli scaffali per le caramelle: una mensola cade in testa, bernoccolo."
    ],
    "male": [
     "Dopo la tempesta {A} rifà l'inventario: un anno di scorte vanno consumate, il razzo parta pure."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} tira fuori il cioccolato e i fagioli: cena calda, dolce e da campioni.",
     "La notte è lunga e fredda: {A} distribuisce scorte a tutta la base e diventa la persona più amata."
    ],
    "perde": [
     "Il gelo entra nella dispensa e congela ogni cosa: {A} butta il contenuto, scaffali compresi."
    ],
    "ferito": [
     "Nella notte {A} spalma al buio la senape credendola miele: starnuti a raffica."
    ],
    "male": [
     "Al freddo {A} decide di chiudersi in dispensa a mangiare fino a primavera: il razzo saluta."
    ]
   }
  },
  "Sacco di Riso": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Chiusi dentro, {A} conta i chicchi del riso per far passare il tempo e poi fa un risotto perfetto.",
     "La tempesta fischia e il riso bolle: {A} fa risotto allo zafferano per tutta la base, col bis."
    ],
    "perde": [
     "La tempesta scuote la base e buca il sacco di {A}: il riso scorre sotto il pavimento, tutto perso."
    ],
    "ferito": [
     "Nella bufera {A} inciampa nel sacco di riso: ginocchio sbucciato e passo da papera."
    ],
    "male": [
     "Dopo la tempesta {A} semina il riso nella vasca: la risaia chiede cure e il razzo se ne va."
    ]
   },
   "notte": {
    "ok": [
     "Il gelo arriva: {A} scalda un calzino pieno di riso e lo passa da un piede all'altro.",
     "Un risotto fumante nella notte gelida: {A} lo serve e i vicini si sfilano i guanti."
    ],
    "perde": [
     "Il riso si bagna e gela nella notte: ne esce un masso che {A} deve lasciare fuori."
    ],
    "ferito": [
     "Al freddo {A} dorme col sacco di riso addosso per scaldarsi: schiena schiacciata."
    ],
    "male": [
     "Nel gelo {A} promette un risotto a ogni marziano: la lista arriva fino alla prossima missione."
    ]
   }
  },
  "Minestrone in Polvere": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta sbatte sui vetri: {A} versa l'acqua calda e la base odora di casa.",
     "Nella bufera {A} inventa il quiz «che verdura è?»: il minestrone diventa un gioco a premi."
    ],
    "perde": [
     "La tempesta scuote la base e la busta di {A} si apre: il minestrone finisce nell'aspirapolvere."
    ],
    "ferito": [
     "Chiusi dentro, {A} mette la polvere in bocca per assaggiare: la tosse va avanti un bel pezzo."
    ],
    "male": [
     "Nella tempesta {A} trova nella busta un anno di minestrone in regalo: resta a ritirarlo tutto."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo il minestrone bolle: {A} lo mescola con un cucchiaio e si scalda pure il viso.",
     "La notte è gelida: {A} porta una tazza fumante al vicino che tremava più di tutti."
    ],
    "perde": [
     "L'acqua è ghiacciata e la polvere non si scioglie: {A} butta la poltiglia gelata."
    ],
    "ferito": [
     "Al freddo {A} si addormenta col naso nella tazza del minestrone: si sveglia tutto verde."
    ],
    "male": [
     "Il minestrone di {A} cuoce a fiamma minima nel gelo: sarà pronto fra un anno, e lo aspetta."
    ]
   }
  },
  "Forno per il Pane": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta ulula, il forno lavora: {A} sforna pane caldo e la base fa la fila in ciabatte.",
     "Chiusi dentro, {A} impasta panini a forma di razzo e ognuno porta a casa il suo."
    ],
    "perde": [
     "La sabbia della tempesta intasa il forno di {A}: fumo grigio, e da oggi non scalda più."
    ],
    "ferito": [
     "Nella bufera {A} infila la mano nel forno senza presina: dito bollito."
    ],
    "male": [
     "Dopo la tempesta i marziani vogliono il pane di {A} ogni mattina: con un forno così non si parte."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo il forno è il salotto: {A} accende e tutti ci si mettono attorno con le coperte.",
     "La notte è gelida: {A} regala pagnotte calde da tenere sotto il maglione."
    ],
    "perde": [
     "Il gelo spacca lo sportello del forno di {A}: il pane resta crudo e il forno va in soffitta."
    ],
    "ferito": [
     "Al freddo {A} si addormenta col forno aperto: faccia color crosta e sopracciglia arruffate."
    ],
    "male": [
     "Nel gelo {A} deve tenere vivo il lievito madre, che ha bisogno di cure per anni: non parte."
    ]
   }
  },
  "Depuratore d'Acqua": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta chiude il pozzo, ma il depuratore di {A} trasforma l'acqua del bucato in acqua fresca.",
     "Chiusi dentro, {A} offre acqua limpida ai vicini e viene pagato in biscotti."
    ],
    "perde": [
     "La sabbia della tempesta intasa il filtro di {A}: il depuratore fa un ultimo glu e si ferma."
    ],
    "ferito": [
     "Nella bufera {A} beve dal depuratore senza aspettare che filtri: la pancia protesta."
    ],
    "male": [
     "Dopo la tempesta tutta la base vuole acqua pulita da {A}: con quella coda non si decolla più."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo il depuratore fa anche l'acqua calda: {A} riempie le borse per tutti i letti.",
     "La notte è gelida: {A} riempie un catino di acqua calda dal depuratore, pediluvio per tutti."
    ],
    "perde": [
     "L'acqua gela nei tubi: il depuratore di {A} si spacca e diventa un bel fermaporta."
    ],
    "ferito": [
     "Nella notte {A} tocca il tubo ghiacciato con la lingua: parlerà a scatti fino a pranzo."
    ],
    "male": [
     "Al freddo {A} veglia il depuratore perché non geli, senza staccarsi: e intanto il razzo parte."
    ]
   }
  },
  "Pizza Surgelata Gigante": {
   "tag": "r",
   "tempesta": {
    "ok": [
     "La tempesta fuori, la pizza dentro: {A} la divide in venti spicchi e fa la serata dell'anno.",
     "Chiusi dentro, {A} mette la pizza gigante sul tavolo: nessuno ha visto niente di così grande."
    ],
    "perde": [
     "Uno scossone della tempesta fa volare la pizza di {A}: atterra di faccia sul pavimento."
    ],
    "ferito": [
     "Nella bufera {A} morde la mozzarella bollente: il palato è in ferie."
    ],
    "male": [
     "Dopo la tempesta {A} prende prenotazioni per la pizza gigante: sono per un anno intero."
    ]
   },
   "notte": {
    "ok": [
     "Il gelo si fa sentire: {A} scalda la pizza e la mette in mezzo come un falò.",
     "La notte è gelida: {A} si copre con il cartone caldo della pizza, plaid e cena insieme."
    ],
    "perde": [
     "La pizza di {A} si gela come una ruota: rotola fuori dal portellone e sparisce nel buio."
    ],
    "ferito": [
     "Al freddo {A} dorme con la guancia sulla pizza calda: ha un peperoncino stampato in faccia."
    ],
    "male": [
     "La pizza di {A} è così grande che per scongelarla ci vuole un anno: prima si cena, poi si parte."
    ]
   }
  },
  "Thermos di Cioccolata Calda": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta mette giù tutti: {A} versa un dito di cioccolata a testa e il morale torna su.",
     "Chiusi dentro, {A} apre il thermos e il profumo fa pace fra i due vicini litigiosi."
    ],
    "perde": [
     "Uno scossone della tempesta rovescia il thermos di {A}: cioccolata ovunque, sorsi zero."
    ],
    "ferito": [
     "Nella bufera {A} beve dal thermos senza soffiare: lingua felpata per giorni."
    ],
    "male": [
     "Dopo la tempesta {A} scambia la cioccolata con mille favori: li riscuote con calma, qui su Marte."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo il thermos è ancora bollente: {A} lo passa di mano in mano sotto le coperte.",
     "La notte è gelida: {A} brinda con la cioccolata e si addormenta coi baffi marroni."
    ],
    "perde": [
     "Il gelo dà un colpo al thermos di {A}: il tappo si salda e la cioccolata non esce più."
    ],
    "ferito": [
     "Al freddo {A} si rovescia la cioccolata sui pantaloni: calduccio, poi macchia e freddo."
    ],
    "male": [
     "Al gelo {A} trova il modo di fare la cioccolata marziana: resta qui a perfezionare la ricetta."
    ]
   }
  },
  "Frutta Secca": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta dura giorni: {A} sgranocchia noci e inventa il gioco «chi trova la mandorla».",
     "Chiusi dentro, {A} divide il sacchetto di frutta secca e ne esce una merenda da scoiattoli."
    ],
    "perde": [
     "Il sacchetto di {A} si buca nella bufera: nocciole in ogni angolo e addio merenda."
    ],
    "ferito": [
     "Nella bufera {A} rompe una noce coi denti: un molare resta offeso fino a sera."
    ],
    "male": [
     "Dopo la tempesta {A} pianta una noce e vuole vedere il noce grande: ci vogliono decenni."
    ]
   },
   "notte": {
    "ok": [
     "Al gelo {A} mette i datteri nelle tasche e ha un dolce tiepido a portata di mano.",
     "La notte è gelida: {A} mangia frutta secca, riempie le pile e non sente il freddo."
    ],
    "perde": [
     "Nel gelo le noci diventano sassi: {A} le usa per chiudere una crepa e addio merenda."
    ],
    "ferito": [
     "Al freddo {A} si addormenta masticando un fico secco: mascella indolenzita."
    ],
    "male": [
     "Nella notte {A} si mette a sgusciare le noci di tutta la base: al decollo è ancora al primo sacco."
    ]
   }
  },
  "Forma di Parmigiano": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta dura, il parmigiano di più: {A} ne stacca scaglie e la base fa aperitivo in pigiama.",
     "Chiusi dentro, {A} usa la forma come tavolino e nel frattempo la assaggia dal bordo."
    ],
    "perde": [
     "La forma di {A} rotola per la base durante la tempesta, sfonda il portellone e sparisce."
    ],
    "ferito": [
     "Nella bufera {A} solleva la forma per fare scena: schiena a forma di virgola."
    ],
    "male": [
     "Dopo la tempesta {A} vuole stagionare la forma ancora un anno: il razzo parte intanto."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} grattugia il parmigiano sulla minestra di tutti: bontà che scalda la pancia.",
     "Notte gelida: {A} scalda una scaglia sulla stufa e il profumo dà coraggio a tutta la base."
    ],
    "perde": [
     "Il gelo sbriciola la forma di {A}: finisce in mille scaglie nella sabbia del pavimento."
    ],
    "ferito": [
     "Al freddo {A} morde la crosta ghiacciata: dente che dondola come una porta."
    ],
    "male": [
     "Nella notte {A} decide di far stagionare la forma ancora tre anni: il razzo può andare."
    ]
   }
  },
  "Cibo da Astronauta in Tubetto": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta isola la base: {A} spreme il tubetto gusto lasagna e finge di stare a un banchetto.",
     "Chiusi dentro, {A} scrive «ti amo» col tubetto sulla fetta di pane di un vicino triste."
    ],
    "perde": [
     "Nella bufera {A} calpesta il tubetto: uno schizzo lungo fino al soffitto e tubetto vuoto."
    ],
    "ferito": [
     "Nella bufera {A} strizza il tubetto al contrario: la crema finisce nell'occhio, che lacrima."
    ],
    "male": [
     "Dopo la tempesta {A} scopre che i tubetti sono cento: li vuole assaggiare prima di partire."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda il tubetto sotto l'ascella e la cena esce tiepida, dolce come un sorriso.",
     "La notte è gelida: {A} spreme il tubetto nel latte caldo e diventa una tisana al pollo."
    ],
    "perde": [
     "Il gelo indurisce il tubetto di {A}: non esce più niente, nemmeno col rullo."
    ],
    "ferito": [
     "Al freddo {A} apre il tappo coi denti e il tappo si incolla al labbro."
    ],
    "male": [
     "Il tubetto gelato di {A} si scongelerà fra un anno: prima si cena, e il razzo parte intanto."
    ]
   }
  },
  "Sacco di Farina": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta di fuori, la farina dentro: {A} fa gli gnocchi con tutti i vicini e le mani bianche.",
     "Chiusi dentro, {A} tira la sfoglia sul pavimento e fa tagliatelle lunghe fino alla porta."
    ],
    "perde": [
     "La porta sbatte nella tempesta e il sacco di {A} scoppia: nevica bianco, poi niente."
    ],
    "ferito": [
     "Nella bufera {A} starnutisce sul sacco aperto: faccia bianca e tosse da mulino."
    ],
    "male": [
     "Dopo la tempesta {A} fa torte per i compleanni dei marziani: sono troppi per trovare il tempo di partire."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} impasta con grande foga: il movimento scalda più di tre coperte.",
     "La notte è gelida: {A} fa le piadine calde e i vicini arrivano in fila coi guanti."
    ],
    "perde": [
     "La farina di {A} assorbe l'umido e gela: un sacco di cemento da buttare."
    ],
    "ferito": [
     "Al freddo {A} dorme col sacco di farina come coperta: si sveglia che sembra un fantasma."
    ],
    "male": [
     "Al gelo {A} mette l'impasto a lievitare: con questo freddo lievita in sei anni, e lo aspetta."
    ]
   }
  },
  "Stufato in Scatola": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta batte, lo stufato borbotta: {A} mette la scatoletta sul fornello e la base canta.",
     "Chiusi dentro, {A} impila le scatole vuote e vince il campionato di torri della bufera."
    ],
    "perde": [
     "La tempesta scuote lo scaffale: le scatole di {A} si schiacciano una sull'altra, tutte aperte."
    ],
    "ferito": [
     "Nella bufera {A} apre la scatola col coperchio tagliente: dito col cerotto."
    ],
    "male": [
     "Dopo la tempesta {A} legge «scade fra dieci anni» e decide di godersele tutte, qui."
    ]
   },
   "notte": {
    "ok": [
     "Il gelo morde: {A} scalda lo stufato e lo mangia direttamente dalla scatola, coi guanti.",
     "La notte è gelida: {A} mette la scatola bollente in un calzino e ha la stufa portatile."
    ],
    "perde": [
     "Lo stufato gela e gonfia la latta: la scatola di {A} esplode e finisce nel secchio."
    ],
    "ferito": [
     "Al freddo {A} si addormenta con la scatola calda sulla pancia: ha un cerchio rosso perfetto."
    ],
    "male": [
     "{A} promette stufato caldo a tutta la base finché dura il gelo: e il gelo su Marte dura anni."
    ]
   }
  },
  "Cesto di Mele": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta annoia: {A} fa il giocoliere con tre mele e la base conta i giri in coro.",
     "Chiusi dentro, {A} fa una torta di mele in padella: la base sa di domenica."
    ],
    "perde": [
     "Nella bufera il cesto di {A} si rovescia: le mele rotolano fuori e i marziani le raccolgono."
    ],
    "ferito": [
     "Nella bufera {A} scivola su una mela sfuggita e atterra come una frittella."
    ],
    "male": [
     "Dopo la tempesta {A} pianta un seme di mela e giura di partire solo dopo il primo morso."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} cuoce le mele con la cannella e il profumo dà coraggio a chi trema.",
     "La notte è gelida: {A} distribuisce mele cotte calde da stringere e tutti dormono tranquilli."
    ],
    "perde": [
     "Le mele gelano e diventano bocce: {A} fa una partita e le spacca tutte."
    ],
    "ferito": [
     "Al freddo {A} morde una mela ghiacciata: denti che battono come nacchere."
    ],
    "male": [
     "Nel gelo i marziani ordinano le mele cotte di {A} fino all'estate: non si può dire di no."
    ]
   }
  },
  "Merluzzo Essiccato": {
   "tag": "r",
   "tempesta": {
    "ok": [
     "La tempesta chiude tutti: {A} mette il merluzzo in ammollo e fa una cena da marinai.",
     "Chiusi dentro, {A} usa il merluzzo duro come pagaia e finge di navigare fino al bagno."
    ],
    "perde": [
     "Nella bufera il gatto della base trova il merluzzo di {A} e lo porta in un posto segreto."
    ],
    "ferito": [
     "Nella bufera {A} dorme col merluzzo nel letto: profuma di porto per tre giorni."
    ],
    "male": [
     "Dopo la tempesta {A} cerca la ricetta del baccalà perfetto: è al tentativo numero cento, e resta."
    ]
   },
   "notte": {
    "ok": [
     "Il merluzzo è duro come un manico: {A} lo batte sul tubo del riscaldamento e torna il calore.",
     "La notte è gelida: {A} fa un brodetto caldo di merluzzo che salva i piedi di tutti."
    ],
    "perde": [
     "Nel gelo il merluzzo si spezza in quattro: {A} lo usa per tappare le fessure, addio cena."
    ],
    "ferito": [
     "Al freddo {A} morde il merluzzo secco senza ammollo: la mascella fa sciopero."
    ],
    "male": [
     "Nel gelo {A} mette il merluzzo in ammollo: su Marte ci vogliono anni, e il razzo non aspetta."
    ]
   }
  },
  "Gelato Liofilizzato": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta porta caldo e noia: {A} sgranocchia gelato secco e sembra domenica in centro.",
     "Chiusi dentro, {A} mette il gelato liofilizzato in palio per la gara di barzellette."
    ],
    "perde": [
     "Nella bufera {A} inciampa col pacchetto in mano: il gelato diventa polvere rosa."
    ],
    "ferito": [
     "Nella bufera {A} mette un pezzo di gelato secco sulla lingua: ci resta appiccicato a lungo."
    ],
    "male": [
     "Dopo la tempesta {A} vende gelato secco ai vicini: la coda finisce a novembre, il razzo parte prima."
    ]
   },
   "notte": {
    "ok": [
     "Al gelo il gelato secco non si scioglie: {A} lo mangia a letto senza fare macchie.",
     "La notte è gelida ma il gelato secco non è freddo: {A} lo offre ai vicini e ridono tutti."
    ],
    "perde": [
     "La condensa della notte entra nel pacchetto di {A}: il gelato secco diventa pappa da buttare."
    ],
    "ferito": [
     "Al freddo {A} mangia il gelato secco senza bere: la bocca è di cartone fino al mattino."
    ],
    "male": [
     "Nel gelo {A} apre le vendite di gelato ai marziani: col freddo vanno a ruba e non si parte."
    ]
   }
  },
  "Vassoio di Sushi": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta ulula: {A} sfoggia il vassoio di sushi e la base si sente in un ristorante chic.",
     "Chiusi dentro, {A} insegna a mangiare con le bacchette: risate fino a sera."
    ],
    "perde": [
     "La tempesta stacca il frigo: il sushi di {A} va a male e finisce dritto nel riciclo."
    ],
    "ferito": [
     "Nella bufera {A} scambia il wasabi per crema di pistacchio: fiamme dalle orecchie."
    ],
    "male": [
     "Finita la tempesta {A} studia l'arte del sushi: il corso dura anni e il razzo non aspetta."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida: {A} scalda il riso del sushi e ne fa polpettine che scaldano le mani.",
     "Nel gelo il sushi resta freschissimo: {A} lo offre ai marziani e si conquista la loro stufa."
    ],
    "perde": [
     "Il sushi di {A} si congela in un blocco: serve un piccone, e finisce tutto nel secchio."
    ],
    "ferito": [
     "Al freddo {A} morde un pezzo di sushi di ghiaccio: un dente fa male fino all'alba."
    ],
    "male": [
     "Nel gelo {A} si offre di fare il sushi ai marziani: alla cena sono in mille e il razzo parte."
    ]
   }
  },
  "Torta di Compleanno": {
   "tag": "r",
   "tempesta": {
    "ok": [
     "La tempesta mette tristezza: {A} dichiara che è il compleanno di qualcuno e la base fa festa.",
     "Chiusi dentro, {A} divide la torta e canta «tanti auguri» alla bufera, che si calma."
    ],
    "perde": [
     "La porta sbatte per il vento: la torta di {A} si spiaccica contro il muro."
    ],
    "ferito": [
     "Nella bufera {A} soffia sulle candeline troppo forte: capogiro da trottola."
    ],
    "male": [
     "Dopo la tempesta i marziani scoprono la torta di {A} e ne vogliono una a testa: tocca restare."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} accende le candeline e tutti si scaldano le mani, poi arriva la fetta.",
     "La notte è gelida: {A} offre fette di torta e nessuno ci pensa più al freddo."
    ],
    "perde": [
     "La torta di {A} si gela come marmo: la usano come sgabello, di mangiarla non si parla."
    ],
    "ferito": [
     "Al freddo {A} si addormenta col viso sulla torta: panna fino alle orecchie e raffreddore."
    ],
    "male": [
     "Nel gelo {A} aspetta il prossimo compleanno per finire la torta: su Marte arriva fra due anni."
    ]
   }
  },
  "Pane in Cassetta": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta isola la base: {A} fa i panini a triangolo e si torna tutti all'asilo.",
     "Chiusi dentro, {A} fa toast sul termosifone e il formaggio fila fino alla porta."
    ],
    "perde": [
     "Nella tempesta entra uno spiffero: {A} lo tappa con le fette di pane, tutte sacrificate."
    ],
    "ferito": [
     "Nella bufera {A} si scotta un dito nel tostapane: cerotto e molta tragedia."
    ],
    "male": [
     "Dopo la tempesta {A} scuote le briciole e nasce un affare coi marziani: il forno vale più del razzo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda le fette sotto il cuscino e dorme tra il profumo di pane.",
     "La notte è gelida: {A} prepara pane caldo e marmellata a chi non riesce a dormire."
    ],
    "perde": [
     "Le fette gelano come piastrelle: {A} le usa per rattoppare il pavimento."
    ],
    "ferito": [
     "Al freddo {A} morde una fetta di ghiaccio: il sorriso è storto fino al mattino."
    ],
    "male": [
     "Nella notte {A} decide di aspettare che il pane indurisca, per un dolce perfetto: intanto parte il razzo."
    ]
   }
  },
  "Patatine Fritte": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta arriva e {A} frigge patatine: la base fa la fila coi piattini di carta.",
     "Chiusi dentro, {A} scommette coi vicini chi trova la patatina più lunga, e vince."
    ],
    "perde": [
     "Il vento entra dalla finestra e le patatine di {A} volano via a mo' di stormo."
    ],
    "ferito": [
     "Nella bufera {A} lecca tutto il sale dal fondo del sacchetto: una sete da cammello."
    ],
    "male": [
     "Dopo la tempesta i vicini chiedono patatine a ogni ora: {A} frigge e il razzo parte intanto."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo il cartoccio caldo scalda le mani: {A} lo passa al vicino, a turno.",
     "La notte è gelida: {A} frigge un'ultima padella e la base si raduna attorno al fornello."
    ],
    "perde": [
     "Le patatine di {A} si gelano in un blocco unico, buono solo come mattone."
    ],
    "ferito": [
     "Al freddo {A} scotta il labbro sulla patatina di punta: un canotto rosso."
    ],
    "male": [
     "Nella notte gelida {A} cerca la patatina perfetta, una alla volta: al decollo è ancora ai fornelli."
    ]
   }
  },
  "Sacchetto di Caramelle": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta spegne l'umore: {A} lancia caramelle a tutti come a Carnevale.",
     "Chiusi dentro, {A} fa le caramelle da premio a briscola e la bufera passa in un attimo."
    ],
    "perde": [
     "Il sacchetto di {A} si rompe nella bufera: le caramelle rotolano nei condotti dell'aria."
    ],
    "ferito": [
     "Nella bufera {A} finisce tutte le caramelle mou: denti incollati fino a domani."
    ],
    "male": [
     "Dopo la tempesta {A} scambia caramelle con autografi marziani: ne manca uno, e intanto parte il razzo."
    ]
   },
   "notte": {
    "ok": [
     "{A} distribuisce caramelle balsamiche ai raffreddati del gelo: la base respira.",
     "La notte è gelida: {A} scioglie le caramelle nell'acqua bollente e inventa il tè dolce."
    ],
    "perde": [
     "Il gelo le incolla in un unico sasso: {A} le regala a un marziano per la mensola."
    ],
    "ferito": [
     "Al freddo {A} succhia una caramella ghiacciata e la lingua si attacca al palato."
    ],
    "male": [
     "Nel gelo {A} conta le caramelle, ne manca una e la cerca ovunque: intanto il razzo parte."
    ]
   }
  },
  "Cassa di Aranciata": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta secca la gola: {A} stappa le lattine e la base brinda con un coro di frizz.",
     "Chiusi dentro, {A} fa i birilli con le lattine vuote: il torneo più rumoroso di Marte."
    ],
    "perde": [
     "Gli scossoni della tempesta agitano la cassa di {A}: le lattine scoppiano tutte insieme."
    ],
    "ferito": [
     "Nella bufera {A} apre una lattina agitata: occhi pieni di aranciata per un quarto d'ora."
    ],
    "male": [
     "Dopo la tempesta {A} scambia le lattine con sassi preziosi: resta a fare affari coi marziani."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda le lattine nell'acqua bollente e le passa come scaldamani.",
     "La notte è gelida: {A} offre aranciata tiepida e i vicini scoprono che è buona lo stesso."
    ],
    "perde": [
     "Il gelo gonfia le lattine di {A} finché si spaccano: resta un iceberg arancione."
    ],
    "ferito": [
     "Al freddo {A} mette la bocca su una lattina gelata: il labbro ci resta incollato."
    ],
    "male": [
     "Nel gelo {A} si mette a collezionare linguette per vincere un razzo: ne servono un milione."
    ]
   }
  },
  "Tacos": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta suona, i tacos scrocchiano: {A} organizza la serata messicana in pantofole.",
     "Chiusi dentro, {A} prepara tacos ripieni di quello che c'è: piacciono perfino al più schizzinoso."
    ],
    "perde": [
     "Uno scossone della tempesta rovescia il vassoio: i tacos di {A} si sbriciolano a terra."
    ],
    "ferito": [
     "Nella bufera {A} esagera con la salsa piccante: la gola fa i fuochi d'artificio."
    ],
    "male": [
     "Passata la tempesta, i tacos di {A} hanno una coda infinita: partire adesso è impossibile."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda i tacos sul fornello e la base balla per non sentire il freddo.",
     "La notte è gelida: {A} divide l'ultima salsa bollente e tutti si tolgono la sciarpa."
    ],
    "perde": [
     "I tacos di {A} gelano come tegole: si rompono al primo morso e finiscono nel cestino."
    ],
    "ferito": [
     "Al freddo {A} morde un taco di ghiaccio: la mandibola chiede le ferie."
    ],
    "male": [
     "Nella notte {A} giura di rifare i tacos con la ricetta vera: la posta dalla Terra ci mette un anno."
    ]
   }
  },
  "Insalata in Busta": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta porta grigio: {A} apre la busta e un profumo di verde rallegra la base.",
     "Chiusi dentro, {A} condisce l'insalata e tutti la mangiano: la rarità fa miracoli."
    ],
    "perde": [
     "La busta di {A} si buca nella tempesta: la sabbia rossa condisce tutto."
    ],
    "ferito": [
     "Nella bufera {A} mangia insalata a scadenza superata: stomaco sottosopra."
    ],
    "male": [
     "Dopo la tempesta {A} trova un semino nella busta: resta su Marte per vederlo diventare insalata."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida: {A} appoggia la busta gonfia come cuscino, soffice e frusciante.",
     "Nel gelo {A} fa una minestrina con l'insalata, leggera e calda, che rimette al mondo."
    ],
    "perde": [
     "Il gelo sfascia le foglie: la busta di {A} diventa una poltiglia verde."
    ],
    "ferito": [
     "Al freddo {A} si avvolge i piedi con le foglie di lattuga: dita verdi e starnuti."
    ],
    "male": [
     "Nel gelo {A} tiene la busta al caldo, giorno e notte, per non farla soffrire: non parte."
    ]
   }
  },
  "Hot Dog": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta ulula: {A} fa hot dog con la senape a zig zag e la base esulta a bocca piena.",
     "Chiusi dentro, {A} mette gli hot dog in fila e improvvisa una finale allo stadio."
    ],
    "perde": [
     "Nella bufera qualcuno lascia aperto il frigo: gli hot dog di {A} vanno tutti a male."
    ],
    "ferito": [
     "Nella bufera {A} strizza la senape troppo forte: occhiali tutti gialli e musata contro la porta."
    ],
    "male": [
     "Dopo la tempesta gli hot dog di {A} vanno a ruba: con affari così, chi ci pensa più al razzo?"
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} cuoce i würstel sul tubo caldo e la base si stringe in coda.",
     "La notte è gelida: {A} fa hot dog bollenti e nessuno si ricorda più del freddo."
    ],
    "perde": [
     "I würstel di {A} gelano duri come bastoni: cadono, si spezzano e finiscono nel cestino."
    ],
    "ferito": [
     "Al freddo {A} morde il würstel congelato: la mascella resta a metà corsa."
    ],
    "male": [
     "Nel gelo i marziani prenotano da {A} un anno di pranzi caldi: il razzo si può anche saltare."
    ]
   }
  },
  "Ananas": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta rossa fuori, l'ananas dentro: {A} taglia fette a stella e tutti si sentono ai Caraibi.",
     "Chiusi dentro, {A} mette un cappellino all'ananas e lo nomina capo della base."
    ],
    "perde": [
     "L'ananas di {A} rotola giù per la scala nella tempesta: si apre in mille pezzi."
    ],
    "ferito": [
     "Nella bufera {A} afferra l'ananas per il ciuffo e si riempie le dita di spine."
    ],
    "male": [
     "Dopo la tempesta {A} pianta il ciuffo: il nuovo ananas arriva fra due anni, e lo aspetta."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda le fette di ananas sulla stufa: dolce e tiepido, estate in bocca.",
     "La notte è gelida: {A} porta succo di ananas caldo a chi ha la voce roca."
    ],
    "perde": [
     "L'ananas gela come un riccio di ghiaccio: {A} lo usa come fermaporta."
    ],
    "ferito": [
     "Al freddo {A} scambia l'ananas per un cuscino: guancia tutta a puntini."
    ],
    "male": [
     "Nel gelo {A} fa amicizia con l'ananas e non ha cuore di affettarlo: resta a fargli compagnia."
    ]
   }
  },
  "Funghi Secchi": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta fa fame: {A} mette i funghi in ammollo e la base odora di bosco.",
     "Chiusi dentro, {A} usa i funghi secchi come gettoni del gioco dell'oca, poi li cucina."
    ],
    "perde": [
     "La sabbia della bufera si mescola ai funghi di {A}: nessuno li distingue più."
    ],
    "ferito": [
     "Nella bufera {A} annusa i funghi troppo da vicino: starnuti a catena."
    ],
    "male": [
     "Dopo la tempesta {A} coltiva funghi nel bagno: il raccolto è a settembre e il razzo è adesso."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} fa un risotto coi funghi e l'aria diventa di montagna.",
     "La notte è gelida: {A} scalda i funghi nel brodo e tutti finiscono la scodella."
    ],
    "perde": [
     "L'acqua per l'ammollo gela: i funghi di {A} restano in un blocco di ghiaccio."
    ],
    "ferito": [
     "Al freddo {A} mangia i funghi ancora duri: la pancia bussa tutta la notte."
    ],
    "male": [
     "Nella notte {A} si mette a studiare i funghi marziani: la laurea arriva molto dopo il razzo."
    ]
   }
  },
  "Ciambelle": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta mette sonno: {A} infila le ciambelle sul braccio e le distribuisce in giro.",
     "Chiusi dentro, {A} fa il lancio delle ciambelle sul collo di una bottiglia: tutti vogliono provare."
    ],
    "perde": [
     "Le ciambelle di {A} rotolano dentro il condotto dell'aria durante la tempesta."
    ],
    "ferito": [
     "Nella bufera {A} mangia ciambelle a testa in giù: zucchero nel naso."
    ],
    "male": [
     "Dopo la tempesta i marziani ordinano le ciambelle di {A} a camionate: tocca restare a friggere."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida: {A} scalda le ciambelle sul tubo e il profumo vince sul freddo.",
     "Nel gelo {A} fa colazione alle tre di notte con ciambelle e latte caldo: felicità."
    ],
    "perde": [
     "Il gelo le rende ruote di marmo: {A} le usa per il carrello della spesa."
    ],
    "ferito": [
     "Al freddo {A} morde una ciambella di pietra: il dente davanti fa crac."
    ],
    "male": [
     "Nel gelo {A} aspetta che la glassa si sciolga da sé: fa così freddo che passa prima il razzo."
    ]
   }
  },
  "Ravioli al Vapore": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta chiude tutti e il vapore sale: {A} apre il cestello e la base fa oooh.",
     "Chiusi dentro, {A} insegna a chiudere i ravioli: la tavolata più lunga della bufera."
    ],
    "perde": [
     "La tempesta fa traballare il fornello: i ravioli di {A} finiscono tutti per terra."
    ],
    "ferito": [
     "Nella bufera {A} addenta un raviolo senza soffiare: il brodo bollente scende fino al collo."
    ],
    "male": [
     "Dopo la tempesta i marziani vogliono mille ravioli tutti diversi da {A}: il razzo parte al numero tre."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo il cestello fuma: {A} ci scalda le mani e poi distribuisce i ravioli.",
     "La notte è gelida: {A} porta ravioli caldi a letto a un vicino con la febbre."
    ],
    "perde": [
     "I ravioli di {A} gelano tutti attaccati in una palla: non si separano più."
    ],
    "ferito": [
     "Al freddo {A} si addormenta col cestello sulla testa come cappello: orecchie rosse."
    ],
    "male": [
     "Nella notte gelida {A} chiude ravioli per tutta la colonia: al decollo ne mancano ancora mille."
    ]
   }
  },
  "Avocado": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta dura: {A} schiaccia l'avocado con limone e la base scopre la merenda elegante.",
     "Chiusi dentro, {A} conserva il nocciolo dell'avocado nel bicchiere: la piantina rallegra tutti."
    ],
    "perde": [
     "L'avocado di {A} passa da acerbo a marrone nel tempo della tempesta: addio."
    ],
    "ferito": [
     "Nella bufera {A} scava l'avocado troppo acerbo con tutta la forza: ora il polso scricchiola."
    ],
    "male": [
     "Dopo la tempesta l'avocado di {A} è ancora duro: non si parte senza averlo assaggiato maturo."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida: {A} spalma avocado sulle labbra screpolate dei vicini, che ringraziano.",
     "Nel gelo {A} fa una crema di avocado tiepida: strana, ma nessuno lascia niente."
    ],
    "perde": [
     "Il gelo fa diventare nero l'avocado di {A}: ormai è un sasso e finisce nel cassonetto."
    ],
    "ferito": [
     "Al freddo {A} morde il nocciolo scambiandolo per un cioccolatino: dente dolente."
    ],
    "male": [
     "Nel gelo {A} mette il nocciolo sotto la lampada e resta ad aspettare l'avocado: servono dieci anni."
    ]
   }
  },
  "Pancetta Affumicata": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta ulula ma la pancetta sfrigola: {A} fa la carbonara e la base resta a bocca aperta.",
     "Chiusi dentro, {A} fa soffriggere la pancetta: il profumo sveglia perfino i più pigri."
    ],
    "perde": [
     "Nella bufera il cane della base trova la pancetta di {A} e ne fa un solo boccone."
    ],
    "ferito": [
     "Nella bufera {A} schizza olio bollente: una lentiggine nuova sul naso."
    ],
    "male": [
     "Dopo la tempesta {A} promette la carbonara a tutto il cratere: sta ancora cuocendo quando parte il razzo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} fa la pancetta croccante e il grasso caldo tiene tiepida la padella per ore.",
     "La notte è gelida: {A} inventa i fagottini alla pancetta, serviti bollenti."
    ],
    "perde": [
     "La pancetta di {A} gela come cartone: si spezza e finisce nella spazzatura."
    ],
    "ferito": [
     "Al freddo {A} si addormenta col naso vicino alla padella: ciglia affumicate."
    ],
    "male": [
     "Nella notte {A} decide di affumicare la pancetta come una volta: ci vuole un anno, e si resta."
    ]
   }
  },
  "Caffè in Capsule": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta addormenta tutti: {A} fa caffè a catena e la base torna sveglia e in ordine.",
     "Chiusi dentro, {A} costruisce un castello di capsule: la più alta opera della bufera."
    ],
    "perde": [
     "La sabbia intasa la macchinetta: {A} usa le capsule per tappare gli spifferi, fino all'ultima."
    ],
    "ferito": [
     "Nella bufera {A} beve dodici caffè: occhi spalancati e mani che ballano."
    ],
    "male": [
     "Dopo la tempesta i marziani vogliono il caffè di {A} ogni mattina: il bar vale più del razzo."
    ]
   },
   "notte": {
    "ok": [
     "La notte gelida non vince: {A} offre caffè bollente e la base chiacchiera fino al mattino.",
     "Nel freddo {A} usa la macchinetta come stufetta: il vapore scalda le mani a turno."
    ],
    "perde": [
     "L'acqua gela nella macchinetta e le capsule di {A} diventano inutili: le regala come palline."
    ],
    "ferito": [
     "Al freddo {A} si rovescia il caffè sui guanti: dita calde, pantaloni da cambiare."
    ],
    "male": [
     "Nella notte gelida {A} aspetta un caffè che non scende mai: intanto il razzo è partito."
    ]
   }
  },
  "Gomma da Masticare": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta apre una crepa: {A} la tappa con la gomma masticata e la base applaude.",
     "Chiusi dentro, {A} fa il palloncino più grande della bufera e il pubblico trattiene il fiato."
    ],
    "perde": [
     "Nella bufera {A} starnutisce: la gomma vola e si attacca al soffitto, irraggiungibile."
    ],
    "ferito": [
     "Nella bufera {A} fa un palloncino enorme che scoppia: capelli e sopracciglia incollati."
    ],
    "male": [
     "Dopo la tempesta {A} insegna ai marziani a fare i palloncini: il razzo parte alla prima lezione."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} mastica per tenere la mascella calda e tiene sveglio chi fa il turno di guardia.",
     "La notte è gelida: {A} usa la gomma per incollare il termometro che cadeva, e ora funziona."
    ],
    "perde": [
     "La gomma di {A} si gela e si spezza in due: finita la masticata."
    ],
    "ferito": [
     "Al freddo {A} si addormenta masticando: la gomma finisce nel ciuffo."
    ],
    "male": [
     "Nella notte {A} aspetta che la gomma gelata torni morbida: ci vogliono anni, pazienza per la Terra."
    ]
   }
  },
  "Lecca-Lecca": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta non passa: {A} fa roteare il lecca-lecca come un ipnotizzatore e tutti ridono.",
     "Chiusi dentro, {A} usa il lecca-lecca come bacchetta da direttore per il coro della bufera."
    ],
    "perde": [
     "La sabbia rossa entra dalla porta nella bufera e si incolla al lecca-lecca di {A}: addio."
    ],
    "ferito": [
     "Nella bufera {A} dorme col lecca-lecca in bocca: guancia gonfia da criceto."
    ],
    "male": [
     "Dopo la tempesta {A} scommette di far durare il lecca-lecca un anno: e partire adesso distrae."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} lecca piano piano e il dolce fa compagnia tutta la notte.",
     "La notte è gelida: {A} scioglie il lecca-lecca nell'acqua calda per fare una tisana alla fragola."
    ],
    "perde": [
     "Il lecca-lecca di {A} si spacca nel gelo: restano il bastoncino e tanta nostalgia."
    ],
    "ferito": [
     "Al freddo {A} si attacca il lecca-lecca gelato alla lingua: parla a gesti."
    ],
    "male": [
     "Nel gelo {A} giura di finirlo lentissimamente: il razzo non ha tanta pazienza."
    ]
   }
  },
  "Panettone dell'Anno Scorso": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta mette nostalgia: {A} affetta il panettone e la base festeggia il Natale in anticipo.",
     "Chiusi dentro, {A} fa la gara a chi pesca più canditi: il panettone vecchio non era mai servito tanto."
    ],
    "perde": [
     "La tempesta scuote il tavolo: il panettone di {A} rotola e si sfarina in un angolo."
    ],
    "ferito": [
     "Nella bufera {A} morde una crosta di un anno fa: un dente dà le dimissioni."
    ],
    "male": [
     "Dopo la tempesta {A} conserva il panettone per il prossimo Natale, e lo aspetta qui."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda le fette sul tubo: torna soffice e profuma di casa.",
     "La notte è gelida: {A} distribuisce canditi ai vicini, piccoli soli di zucchero."
    ],
    "perde": [
     "Il panettone di {A} diventa duro come un tronco: finisce a fare da gradino."
    ],
    "ferito": [
     "Al freddo {A} dorme col panettone come cuscino: canditi stampati sulla guancia."
    ],
    "male": [
     "Nella notte gelida {A} promette di non lasciare il panettone da solo sotto le feste: resta."
    ]
   }
  },
  "Mentine per l'Alito": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Nella base chiusa dalla tempesta l'aria è pesante: {A} distribuisce mentine e si torna a respirare.",
     "Chiusi dentro, {A} usa le mentine come puntate a poker: tutti vogliono l'alito fresco."
    ],
    "perde": [
     "La scatoletta di {A} si apre nella tempesta: le mentine finiscono nelle fessure."
    ],
    "ferito": [
     "Nella bufera {A} ne mette in bocca venti insieme: gola ghiacciata e voce da pinguino."
    ],
    "male": [
     "Dopo la tempesta i marziani vogliono da {A} lezioni di alito fresco: il contratto dura dieci anni."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida ma l'alito è fresco: {A} scambia due mentine con una coperta del vicino.",
     "Nel gelo {A} scioglie le mentine nel latte caldo e la base dorme profumata."
    ],
    "perde": [
     "La scatoletta di {A} si incolla al tavolo gelato: uno strattone, si rompe e le mentine volano ovunque."
    ],
    "ferito": [
     "Al freddo {A} succhia una mentina e il gelo raddoppia: brividi fino al mattino."
    ],
    "male": [
     "Nella notte {A} si mette a contare le mentine, perde il conto e ricomincia: intanto il razzo parte."
    ]
   }
  },
  "Frutta di Plastica": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta lascia tutto grigio: {A} mette la frutta finta sul tavolo e sembra estate.",
     "Chiusi dentro, {A} fa il giocoliere con la frutta finta: è leggera, non rompe niente."
    ],
    "perde": [
     "La sabbia della tempesta entra dalla finestra e seppellisce la frutta finta di {A}."
    ],
    "ferito": [
     "Nella bufera {A} morde una banana finta per la fame: un dente scricchiola."
    ],
    "male": [
     "Dopo la tempesta {A} dipinge la frutta finta per una mostra marziana: all'inaugurazione parte il razzo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scambia la frutta finta coi marziani per una borsa dell'acqua calda vera.",
     "Nel gelo {A} finge di mordere la mela finta con gusto: la base ride fino a scaldarsi."
    ],
    "perde": [
     "Per scaldarsi {A} mette la frutta di plastica vicino alla stufa: si scioglie in un quadro."
    ],
    "ferito": [
     "Al freddo {A} sbaglia e addenta l'uva finta: mascella indignata."
    ],
    "male": [
     "Nella notte i marziani comprano tutta la frutta finta di {A} e ne ordinano ancora: si resta qui."
    ]
   }
  },
  "Caffè Decaffeinato": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta agita tutti: {A} offre il decaffeinato e la base si calma, miracolosamente.",
     "Chiusi dentro, {A} fa il caffè a chi vuole il rito senza l'insonnia: successo pieno."
    ],
    "perde": [
     "Uno scossone della tempesta versa il barattolo di {A}: i chicchi finiscono nella sabbia."
    ],
    "ferito": [
     "Nella bufera {A} beve sette decaffeinati per scaldarsi: la pancia sciacqua a ogni passo."
    ],
    "male": [
     "Dopo la tempesta i marziani vogliono imparare il caffè senza caffè: {A} dà lezioni per anni."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida: {A} fa bere una tazzina calda a tutti e poi si dorme di un fiato.",
     "Nel gelo il decaffeinato è bollente: {A} ci scalda le dita e il resto viene da sé."
    ],
    "perde": [
     "Il gelo crepa il barattolo di {A}: il caffè si sparge e sparisce sotto i mobili."
    ],
    "ferito": [
     "Al freddo {A} si rovescia il decaffeinato sul pigiama: freddo, macchia e broncio."
    ],
    "male": [
     "Il decaffeinato nel gelo fa dormire {A} come un ghiro: il razzo parte e la sveglia non suona."
    ]
   }
  },
  "Mezzo Panino": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta sembra infinita: {A} taglia il mezzo panino in cubetti e fa il banchetto più lento.",
     "Chiusi dentro, {A} divide il mezzo panino col vicino: diventano amici per la pelle."
    ],
    "perde": [
     "Nella bufera un vicino affamato implora e {A} gli lascia il mezzo panino."
    ],
    "ferito": [
     "Nella bufera {A} cerca il mezzo panino nel buio e sbatte il ginocchio contro il tavolo."
    ],
    "male": [
     "Dopo la tempesta {A} cerca la metà mancante del panino. Il razzo parte, la ricerca continua."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda il mezzo panino sul tubo: profuma ancora di Terra.",
     "La notte è gelida: {A} si tiene il mezzo panino in tasca tiepido, per i momenti bui."
    ],
    "perde": [
     "Il mezzo panino si gela come un mattone: {A} ci inciampa e va in frantumi."
    ],
    "ferito": [
     "Al freddo {A} morde il mezzo panino congelato e si scheggia un incisivo."
    ],
    "male": [
     "Nel gelo {A} aspetta la consegna dell'altra metà del panino: arriva dalla Terra fra un anno."
    ]
   }
  },
  "Mangime per Pesci": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta intristisce il pesce rosso del vicino: {A} lo consola col mangime e fa festa.",
     "Chiusi dentro, {A} agita le scaglie come coriandoli per la festa della bufera: allegria."
    ],
    "perde": [
     "La bufera spalanca il barattolo e le scaglie di {A} volano come neve rossa."
    ],
    "ferito": [
     "Nella bufera {A} scambia il mangime per origano e mette in giro un odore da acquario."
    ],
    "male": [
     "Dopo la tempesta {A} giura di far diventare una trota il pesciolino del vicino: si resta a lungo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} fa amicizia col pesce del vicino, che in cambio presta la lampada dell'acquario.",
     "Nel gelo il pesce del vicino non ha da mangiare: {A} divide il mangime e ottiene un posto alla stufa."
    ],
    "perde": [
     "L'acqua dell'acquario gela col barattolo di {A} dentro: il mangime è prigioniero del ghiaccio."
    ],
    "ferito": [
     "Al freddo {A} assaggia il mangime per fame: alito da porto."
    ],
    "male": [
     "Nella notte gelida {A} giura di dare il mangime al pesce finché non dice grazie: intanto parte il razzo."
    ]
   }
  },
  "Bomboniera coi Confetti": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta fa paura: {A} distribuisce un confetto a testa e la base festeggia come a un matrimonio.",
     "Chiusi dentro, {A} usa i confetti come pedine della dama e li mangia alla fine."
    ],
    "perde": [
     "Uno scossone della tempesta frantuma la bomboniera di {A}: confetti in ogni buco."
    ],
    "ferito": [
     "Nella bufera {A} rompe un confetto coi denti davanti: un dente dice addio alla forma."
    ],
    "male": [
     "Dopo la tempesta {A} organizza coi confetti un matrimonio marziano: i preparativi durano anni."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scioglie un confetto in bocca piano piano: un po' di festa nel buio.",
     "La notte è gelida: {A} regala un confetto a chi trema e la promessa di una festa al ritorno."
    ],
    "perde": [
     "Il gelo incolla i confetti di {A} al velo: strappando resta solo il nastrino."
    ],
    "ferito": [
     "Al freddo {A} mangia cinque confetti: brividi di zucchero e mal di pancia."
    ],
    "male": [
     "Nella notte {A} giura di finire i confetti solo alle nozze d'oro: per ora niente razzo, si aspetta."
    ]
   }
  },
  "Barattolo Vuoto": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta lascia fame: {A} scambia il barattolo vuoto col vicino per un piatto di pasta.",
     "Chiusi dentro, {A} batte sul barattolo il ritmo e la base canta per tutta la bufera."
    ],
    "perde": [
     "Uno spiffero della tempesta trascina il barattolo di {A} fuori dalla porta: rotola e va."
    ],
    "ferito": [
     "Nella bufera {A} infila la mano nel barattolo cercando briciole: mano incastrata."
    ],
    "male": [
     "Dopo la tempesta {A} raccoglie ricordi marziani nel barattolo: vuole riempirlo prima di partire."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} mette due sassi caldi nel barattolo: ecco una stufetta da comodino.",
     "La notte è gelida: {A} usa il barattolo come tazza e il vicino ci versa una bevanda bollente."
    ],
    "perde": [
     "Il gelo crepa il barattolo di {A}: si spacca in due come un guscio."
    ],
    "ferito": [
     "Al freddo {A} appoggia la lingua sul barattolo di metallo: ci resta incollata."
    ],
    "male": [
     "Nel gelo {A} si addormenta col barattolo come cuscino e il razzo parte mentre russa."
    ]
   }
  },
  "Libro di Ricette": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta fa fame: {A} legge ad alta voce la torta di mele e tutti la sentono in bocca.",
     "Chiusi dentro, {A} legge a tutti la ricetta della pizza facendo le voci: la fame diventa risate."
    ],
    "perde": [
     "La bufera spalanca il portellone: le pagine di {A} volano sul cratere come gabbiani."
    ],
    "ferito": [
     "Nella bufera {A} legge ricette di cibi che non ha: la pancia brontola fino a far male."
    ],
    "male": [
     "Dopo la tempesta {A} decide di provare tutte le ricette del libro, una al mese: sono cinquecento."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} infila le pagine del libro nella porta: lo spiffero sparisce e restano le ricette.",
     "La notte è gelida: {A} legge la ricetta del brodo caldo e i vicini la trasformano in realtà."
    ],
    "perde": [
     "Per scaldarsi {A} brucia il capitolo degli antipasti, poi i primi, poi il resto."
    ],
    "ferito": [
     "Al freddo {A} si addormenta col libro sulla faccia: si sveglia col naso schiacciato."
    ],
    "male": [
     "Nella notte {A} si mette a scrivere le ricette marziane: al decollo è ancora agli antipasti."
    ]
   }
  },
  "Scatola di Stuzzicadenti": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta annoia: {A} costruisce una torre di stuzzicadenti e tutta la base trattiene il fiato.",
     "Chiusi dentro, {A} gioca a Shanghai con gli stuzzicadenti: il vincitore lava i piatti."
    ],
    "perde": [
     "Uno scossone della tempesta rovescia la scatola di {A}: stecchini per tutto il pavimento, persi."
    ],
    "ferito": [
     "Nella bufera {A} si siede su uno stuzzicadenti sfuggito: salto da record."
    ],
    "male": [
     "Dopo la tempesta {A} comincia un modello del razzo con gli stuzzicadenti: ci vuole un anno."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} incastra gli stuzzicadenti nella finestra che sbatte: silenzio e niente spiffero.",
     "La notte è gelida: {A} infila bocconi caldi sugli stecchini e fa spiedini per tutta la base."
    ],
    "perde": [
     "Per scaldarsi {A} brucia gli stuzzicadenti uno a uno: un fuocherello di un minuto."
    ],
    "ferito": [
     "Al freddo {A} tiene uno stuzzicadenti in bocca e si addormenta: labbro punto."
    ],
    "male": [
     "Nella notte {A} si mette a contare gli stuzzicadenti e perde sempre il conto: intanto parte il razzo."
    ]
   }
  },
  "Uovo di Pasqua Vuoto": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta scoraggia: {A} rompe l'uovo e spartisce il cioccolato, e il sorriso torna.",
     "Chiusi dentro, {A} mette l'uovo vuoto in testa per fare l'astronauta buffo: la base ride."
    ],
    "perde": [
     "Il calore della base chiusa squaglia l'uovo di {A}: ne resta una pozza da pulire."
    ],
    "ferito": [
     "Nella bufera {A} mangia tutto il cioccolato in una volta: pancia a mongolfiera."
    ],
    "male": [
     "Dopo la tempesta {A} legge che il regalo dell'uovo arriva dalla Terra fra anni: resta qui ad aspettarlo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scioglie l'uovo nel latte: cioccolata calda per tutta la base.",
     "La notte è gelida: {A} usa le due metà dell'uovo come coppe e brinda col vicino."
    ],
    "perde": [
     "Il gelo rende l'uovo di {A} fragile: un tocco e va in mille scaglie nel tappeto."
    ],
    "ferito": [
     "Al freddo {A} si addormenta con un pezzo di cioccolato in mano: letto marrone ovunque."
    ],
    "male": [
     "Nella notte {A} ci pensa su: cosa mettere dentro l'uovo vuoto? Quando decide, il razzo è partito."
    ]
   }
  },
  "Biscotti per Cani": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Il cane del vicino abbaia per la tempesta: {A} gli dà un biscotto e torna la pace.",
     "Chiusi dentro, {A} insegna al cane a dare la zampa e la base fa la fila per vederlo."
    ],
    "perde": [
     "Il cane della base trova la scatola di {A} durante la bufera: sparisce tutto."
    ],
    "ferito": [
     "Nella bufera {A} assaggia un biscotto per cani: denti doloranti e voglia di abbaiare."
    ],
    "male": [
     "Dopo la tempesta {A} apre una scuola per cani a suon di biscotti: le iscrizioni valgono più del razzo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo i cani della base dormono accanto a chi ha i biscotti: {A} ha quattro scaldotti.",
     "La notte è gelida: {A} lancia un biscotto e il cane, correndo, riscalda pure la base."
    ],
    "perde": [
     "Il cane scava nella borsa di {A} nel gelo e mangia tutta la scorta."
    ],
    "ferito": [
     "Al freddo {A} si addormenta coi biscotti in tasca: il cane lecca la faccia tutta la notte."
    ],
    "male": [
     "Nel gelo una cucciolata segue i biscotti di {A}: partire con sei cuccioli in braccio non si può."
    ]
   }
  },
  "Tonno Senza Apriscatole": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta chiude dentro e {A} non molla: gratta il tonno sul pavimento finché si apre, evviva.",
     "Chiusi dentro, {A} mette in palio il tonno a chi riesce ad aprirlo: ore di spettacolo."
    ],
    "perde": [
     "Nella bufera {A} lancia la scatoletta contro il muro per aprirla: finisce dentro un condotto, persa."
    ],
    "ferito": [
     "Nella bufera {A} prova ad aprire il tonno coi denti: un dente protesta."
    ],
    "male": [
     "Dopo la tempesta {A} giura di aprire quel tonno prima di partire: il razzo non aspetta tanto."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida: {A} scalda la scatoletta chiusa e la tiene come una pietra calda in tasca.",
     "Nel gelo {A} scambia il tonno con un marziano per un plaid: il marziano sa aprirlo."
    ],
    "perde": [
     "Il gelo gonfia la latta: la scatoletta di {A} scoppia e il tonno decora il soffitto."
    ],
    "ferito": [
     "Al freddo {A} batte il tonno sul tavolo per aprirlo e si schiaccia il pollice."
    ],
    "male": [
     "Nella notte {A} resta di guardia alla latta, in attesa che il gelo la apra: intanto parte il razzo."
    ]
   }
  },
  "Torrone Durissimo": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta scuote tutto: {A} usa il torrone per fermare la porta e la sabbia resta fuori.",
     "Chiusi dentro, {A} spacca il torrone con un colpo di tallone e fa festa con le schegge."
    ],
    "perde": [
     "Nella bufera {A} lancia il torrone per spaccarlo: va dritto fuori dalla finestra."
    ],
    "ferito": [
     "Nella bufera {A} prova a morderlo: il dente si arrende, il torrone no."
    ],
    "male": [
     "Dopo la tempesta {A} giura di finire il torrone prima di partire: serviranno molti anni."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida: {A} scalda il torrone sulla stufa e diventa morbido come un sogno.",
     "Nel gelo {A} usa il torrone come batacchio per chiamare i vicini alla cena calda."
    ],
    "perde": [
     "Il gelo lo spezza in mille pezzi: il torrone di {A} è una nevicata di mandorle per terra."
    ],
    "ferito": [
     "Al freddo {A} si addormenta col torrone in bocca: mascella aperta fino all'alba."
    ],
    "male": [
     "Nella notte gelida {A} aspetta che il torrone si ammorbidisca da solo: passa prima il razzo."
    ]
   }
  },
  "Campionessa di Orientamento": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Il tubo dell'aria perde chissà dove: la campionessa segue la polvere, lo riattacca e {A} fa un sospirone.",
     "Finisce l'aria e la campionessa trova al volo il ripostiglio delle bombole: {A} torna in gran forma. ¦ Terza porta a sinistra."
    ],
    "scappa": [
     "La campionessa riaggiusta l'aria, poi parte a piedi per mappare tutto Marte: {A} vede solo le impronte."
    ],
    "ferito": [
     "In cerca d'aria la campionessa fa correre {A} carponi nei cunicoli: ginocchia rosse come il pianeta."
    ],
    "male": [
     "La scorciatoia della campionessa per trovare aria dura tre giorni: {A} arriva al razzo e c'è solo la rampa."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano marziani che si sono persi: la campionessa disegna la strada di casa e loro portano dolci a {A}.",
     "I marziani cercano il gattino sparito e la campionessa lo trova in dieci minuti: festa grande per {A}."
    ],
    "scappa": [
     "I marziani hanno perso le chiavi da un secolo: la campionessa parte a cercarle e {A} resta a fare il tè."
    ],
    "ferito": [
     "I marziani chiedono la strada: la campionessa srotola di scatto la mappa e centra il naso di {A}."
    ],
    "male": [
     "La campionessa indica ai marziani il razzo come parcheggio: ci si stabiliscono in venti e {A} non parte più."
    ]
   }
  },
  "Soccorritore del Deserto": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria manca: il soccorritore stende {A} all'ombra del tavolo, apre la bombola d'emergenza e via il capogiro.",
     "Il soccorritore avvolge la pompa dell'aria nel telo termico, e la pompa riprende a soffiare caldo su {A}."
    ],
    "scappa": [
     "Sistemata l'aria, il soccorritore parte per salvare i dispersi del polo: a {A} lascia un cerotto."
    ],
    "ferito": [
     "Per il fiato corto il soccorritore impacchetta {A} nella coperta dorata: esce con la faccia a peperone."
    ],
    "male": [
     "Il soccorritore vieta a {A} ogni viaggio finché l'aria fa i capricci: il razzo parte con un posto vuoto."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani arrivano assetati dal deserto: il soccorritore offre la borraccia e loro adorano {A}.",
     "Alla porta un marziano con l'antenna storta: il soccorritore la stecca e {A} riceve un cesto di funghi blu."
    ],
    "scappa": [
     "I marziani si perdono sempre tra le dune: il soccorritore va a lavorare da loro e {A} eredita la coperta."
    ],
    "ferito": [
     "Il soccorritore mostra ai marziani come si porta un infortunato, con {A} a fare da sacco: giramento di testa."
    ],
    "male": [
     "Il soccorritore presta ai marziani l'unica tanica di carburante: {A} disfa lo zaino, qui si resta."
    ]
   }
  },
  "Vulcanologa": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Il tubo dell'aria fa «glub» come un cratere: la vulcanologa lo stappa e {A} si gode la brezza.",
     "Senza aria, la vulcanologa tira fuori le maschere da cratere: {A} respira profumato di zolfo e sta benone."
    ],
    "scappa": [
     "La vulcanologa ripara l'aria, vede fumare un vulcano e scappa a studiarlo: {A} sventola un fazzoletto."
    ],
    "ferito": [
     "La vulcanologa scalda il tubo gelato col suo fornellino: l'aria torna, ma {A} resta senza sopracciglia."
    ],
    "male": [
     "La vulcanologa vede fumare un cratere e vieta ogni decollo per dieci anni: {A} si mette le pantofole."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani vengono a chiedere se il vulcano è pericoloso: la vulcanologa li rassicura e {A} ha una torta.",
     "I marziani hanno sempre i piedi freddi: la vulcanologa regala un sasso di lava e loro un dolce a {A}."
    ],
    "scappa": [
     "I marziani abitano sul cratere: la vulcanologa si presenta con la valigia già fatta. A {A} lascia un sasso."
    ],
    "ferito": [
     "Per stupire i marziani la vulcanologa fa un'eruzione col bicarbonato: {A} ha i capelli di schiuma."
    ],
    "male": [
     "La vulcanologa racconta ai marziani di lave ed eruzioni: parlano tre anni e {A} perde il razzo ad ascoltare."
    ]
   }
  },
  "Paracadutista": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Il paracadutista usa il telo come un mantice: folate fresche e capelli di {A} al vento.",
     "Manca l'aria: il paracadutista tira fuori dallo zaino la bombola di riserva e {A} sta bene. ¦ Sempre due!"
    ],
    "scappa": [
     "Sistemata l'aria, il paracadutista trova un burrone altissimo: si butta, e a {A} arriva una cartolina."
    ],
    "ferito": [
     "Il paracadutista apre il paracadute dentro la base per far vento: {A} finisce incartato e starnutisce."
    ],
    "male": [
     "In cerca d'aria il paracadutista si lancia con {A} da una duna: atterrano lontanissimo, a razzo partito."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano i marziani e il paracadutista piomba dal soffitto urlando «Benvenuti!»: ridono e invitano {A}.",
     "I marziani chiedono di provare il paracadute: volano dal tetto felici e portano a {A} un dolce al muschio."
    ],
    "scappa": [
     "Al campionato marziano manca un istruttore: il paracadutista salta nel furgoncino, {A} resta col telo."
    ],
    "ferito": [
     "Il paracadutista mostra ai marziani l'atterraggio perfetto proprio sui piedi di {A}. Ahi, le dita!"
    ],
    "male": [
     "Il paracadutista cuce tende ai marziani col rivestimento del razzo: {A} resta a fare le asole."
    ]
   }
  },
  "Orologiaio Svizzero": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si inceppa: l'orologiaio cambia un ingranaggio piccolo come una briciola. {A} rinasce.",
     "L'aria si ferma e l'orologiaio carica la pompa a molla: fa «cucù» a ogni soffio e {A} respira."
    ],
    "scappa": [
     "Aggiustata l'aria, l'orologiaio va a raddrizzare le ore storte dei marziani: a {A} lascia una sveglia ferma."
    ],
    "ferito": [
     "L'orologiaio regola l'aria al millesimo: {A} deve respirare a tempo di tic tac e ha il singhiozzo."
    ],
    "male": [
     "L'orologiaio ripara l'aria con calma, molta calma: il razzo parte e {A} è ancora lì a reggergli le viti."
    ]
   },
   "marziani": {
    "ok": [
     "Il marziano in visita ha l'orologio fermo: l'orologiaio lo ripara e tutta la via ringrazia {A}.",
     "I marziani arrivano in ritardo alla cena: l'orologiaio dà a tutti una sveglia e loro invitano sempre {A}."
    ],
    "scappa": [
     "Nessun orologio marziano va giusto: l'orologiaio corre a ripararli tutti e lascia a {A} la sua sveglia."
    ],
    "ferito": [
     "L'orologiaio cronometra i saluti coi marziani: {A} ripete l'inchino cento volte e ha la schiena storta."
    ],
    "male": [
     "L'orologiaio spiega ai marziani che {A} deve aspettare il momento esatto per partire: tra undici anni."
    ]
   }
  },
  "Scimmia Astronauta": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si spegne: la scimmia prende a calcetti il tasto giusto e {A} ringrazia con una banana.",
     "La scimmia si arrampica nel condotto, stappa il calzino che lo chiudeva e {A} respira come in un bosco."
    ],
    "scappa": [
     "La scimmia ripara l'aria, poi salta in una navetta marziana: {A} la vede fare ciao con la buccia."
    ],
    "ferito": [
     "Per dare aria a {A} la scimmia sventola una buccia di banana e la stampa sul naso: è gonfio e giallo."
    ],
    "male": [
     "La scimmia schiaccia tutti i tasti per trovare quello dell'aria: parte il razzo, vuoto, senza {A}."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano e la scimmia fa la verticale col tè in mano: impazziscono e adorano {A}.",
     "La scimmia spulcia con cura un marziano: lui scoppia a ridere e regala a {A} una crema di bacche."
    ],
    "scappa": [
     "Un albero di banane viola in giardino: la scimmia sceglie i marziani e a {A} lascia le bucce."
    ],
    "ferito": [
     "La scimmia saluta i marziani tirando i capelli a {A} come una campanella: testa dolorante."
    ],
    "male": [
     "La scimmia fa il trucco delle chiavi ai marziani: sparisce la chiave del razzo e {A} resta a terra."
    ]
   }
  },
  "Esperta di Serre": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria manca e l'esperta porta dentro venti piantine: {A} si ritrova in un bosco profumato.",
     "Manca l'aria: l'esperta mette {A} a sedere tra i basilici, e torna un bel colorito. ¦ Che profumo."
    ],
    "scappa": [
     "Rimessa l'aria, l'esperta fa lo zaino di semi per la base vicina e a {A} affida un basilico."
    ],
    "ferito": [
     "Per fare aria l'esperta riempie la stanza di felci: {A} ha gli starnuti a raffica."
    ],
    "male": [
     "L'esperta attacca le lampade delle piante alla batteria del razzo: insalata splendida, {A} non decolla."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani arrivano con un cactus moribondo: l'esperta lo salva e loro portano la cena a {A}.",
     "Bussano i marziani: l'esperta offre un rametto di menta e li conquista. {A} fa amicizia con tutta la via."
    ],
    "scappa": [
     "I marziani hanno un orto immenso: l'esperta ci si trasferisce per sempre e a {A} lascia l'annaffiatoio."
    ],
    "ferito": [
     "L'esperta fa assaggiare ai marziani un peperoncino usando {A} come cavia: lingua in fiamme."
    ],
    "male": [
     "L'esperta regala ai marziani un seme speciale: lo coltivano sopra il razzo e {A} non può più partire."
    ]
   }
  },
  "Alpinista degli Ottomila": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si ferma: l'alpinista tira fuori le bombole da vetta e {A} respira come in pianura.",
     "L'alpinista insegna a {A} il respiro d'alta quota, con calma ripara la pompa e il capogiro sparisce. ¦ Passo dopo passo."
    ],
    "scappa": [
     "Sistemata l'aria, l'alpinista vede il monte più alto di Marte e parte: a {A} resta un nodo di corda."
    ],
    "ferito": [
     "L'alpinista lega {A} in cordata per cercare l'aria: a ogni passo uno strattone, fianchi a righe."
    ],
    "male": [
     "L'alpinista porta {A} in cima per trovare aria fina: la discesa dura un mese e il razzo è già volato."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno un gattino sul tetto del cratere: l'alpinista lo recupera e loro portano una torta a {A}.",
     "Bussano i marziani: l'alpinista racconta la sua vetta più dura, restano a bocca aperta e invitano {A}."
    ],
    "scappa": [
     "I marziani cercano un capocordata per la vetta più alta: l'alpinista parte e a {A} affida un moschettone."
    ],
    "ferito": [
     "L'alpinista mostra ai marziani come si scala usando la schiena di {A}: impronte di scarponi dappertutto."
    ],
    "male": [
     "L'alpinista usa i serbatoi del razzo come zaini per l'escursione coi marziani: {A} resta senza volo."
    ]
   }
  },
  "Biologa": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si spegne: la biologa trova un'alga golosa di puzza, la mette nel tubo e {A} rinasce.",
     "La biologa mette i suoi funghi spazzini nel filtro intasato: fanno «gnam» e per {A} l'aria torna buona. ¦ Paga: una briciola."
    ],
    "scappa": [
     "Sistemata l'aria, la biologa insegue una muffa che cammina e non torna più: {A} le prepara la valigia."
    ],
    "ferito": [
     "La biologa mette sul naso di {A} un'alga che fa ossigeno: l'aria arriva, ma il naso resta verde."
    ],
    "male": [
     "La biologa scopre un germe nell'aria e mette tutti in quarantena: il razzo parte senza {A}."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano i marziani col raffreddore: la biologa studia lo starnuto, li cura e loro portano la torta a {A}.",
     "I marziani portano un fiore che morde: la biologa sa fargli le carezze e tutti brindano a {A}."
    ],
    "scappa": [
     "I marziani invitano la biologa a studiare i loro funghi parlanti: lei parte e {A} eredita il microscopio."
    ],
    "ferito": [
     "La biologa fa assaggiare a {A} il regalo dei marziani «per scienza»: la lingua resta viola."
    ],
    "male": [
     "I marziani sono rarissimi: la biologa annulla il volo per studiarli e {A} resta a prendere appunti."
    ]
   }
  },
  "Programmatrice": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si blocca: la programmatrice corregge un errore nel codice e {A} torna a respirare.",
     "La programmatrice spegne e riaccende la macchina come il wifi: l'aria torna a tutte tacche e {A} respira."
    ],
    "scappa": [
     "Sistemata l'aria, la programmatrice trova i vecchi computer marziani e va con loro: a {A} resta il mouse."
    ],
    "ferito": [
     "L'aria esce a scatti dopo l'aggiornamento della programmatrice: {A} ha il singhiozzo digitale."
    ],
    "male": [
     "La programmatrice cancella i «file inutili», anche la rotta del razzo: non si parte e {A} resta su Marte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno il computer bloccato: la programmatrice lo riavvia e loro stampano un diploma per {A}.",
     "Bussano i marziani: la programmatrice traduce i loro bip e scopre che portano biscotti per {A}."
    ],
    "scappa": [
     "I marziani offrono una sala server al fresco: la programmatrice clicca «accetto», e {A} resta offline."
    ],
    "ferito": [
     "La programmatrice fa provare ai marziani la sua app di abbracci su {A}: costole strizzate."
    ],
    "male": [
     "Per un bug la programmatrice spedisce il razzo ai marziani: consegna riuscita, {A} resta a piedi."
    ]
   }
  },
  "Nostromo di Astronave": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Il nostromo fischia «tutti alle pompe!» e l'aria torna a ondate, con {A} che canta il ritmo.",
     "Il nostromo apre un boccaporto segreto pieno di bombole: a {A} tornano le guance rosa."
    ],
    "scappa": [
     "Rimessa l'aria, il nostromo sente fischiare un'astronave e salta a bordo: a {A} lascia il fischietto."
    ],
    "ferito": [
     "Per chiamare aiuto il nostromo fischia nell'orecchio di {A}: ora risponde «eh?» a qualsiasi cosa."
    ],
    "male": [
     "Per risparmiare aria il nostromo butta giù la «zavorra», cioè il carburante del razzo: {A} resta a terra."
    ]
   },
   "marziani": {
    "ok": [
     "Alla porta i marziani: il nostromo fa il saluto col fischietto, loro ballano e invitano {A} a cena.",
     "I marziani chiedono un nodo per le loro tende: il nostromo ne fa dieci e {A} riceve un cesto di frutta."
    ],
    "scappa": [
     "I marziani hanno una nave senza nostromo: lui sale urlando «si salpa!» e {A} sventola un calzino."
    ],
    "ferito": [
     "Il nostromo mostra ai marziani un nodo usando le gambe di {A}, che per tutta la sera cammina a saltelli."
    ],
    "male": [
     "Il nostromo si gioca il razzo a braccio di ferro coi marziani e perde: {A} disfa lo zaino."
    ]
   }
  },
  "Dottoressa dei Robot": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La pompa dell'aria fa rumori strani: la dottoressa le ausculta il motore, stringe un bullone e {A} sta bene.",
     "La dottoressa opera la pompa col cacciavite come un chirurgo: «È salva!», e anche {A}."
    ],
    "scappa": [
     "Guarita la pompa, la dottoressa sente che il rover vicino tossisce e corre là: {A} saluta dall'oblò."
    ],
    "ferito": [
     "La dottoressa ausculta {A} come un robot e spruzza l'olio nelle giunture: ora cammina scivolando."
    ],
    "male": [
     "La dottoressa smonta mezzo razzo per curare la pompa: l'aria è ottima, ma {A} non ha più come partire."
    ]
   },
   "marziani": {
    "ok": [
     "Il robot di casa dei marziani starnutisce bulloni: la dottoressa lo cura e loro abbracciano {A}.",
     "I marziani portano il loro tostapane parlante, depresso: la dottoressa lo tira su e {A} ha il pane caldo."
    ],
    "scappa": [
     "Un ospedale di robot è senza medico: la dottoressa resta là e a {A} lascia in regalo il suo stetoscopio."
    ],
    "ferito": [
     "La dottoressa prova il martelletto sul ginocchio di {A}: il calcio va al muro e l'alluce si gonfia."
    ],
    "male": [
     "La dottoressa dona ai marziani il computer del razzo per salvare il loro robot: {A} resta a terra."
    ]
   }
  },
  "Vetraio": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Il tubo dell'aria è crepato: il vetraio ne soffia uno nuovo, lucido lucido, e {A} smette di ansimare.",
     "L'aria è agli sgoccioli: il vetraio ripara il vetro rotto della serra e {A} va a respirare tra le piante."
    ],
    "scappa": [
     "Riparata l'aria, il vetraio trova oltre la duna una sabbia da sogno e ci si trasferisce: {A} riceve un vaso."
    ],
    "ferito": [
     "Per tappare il guasto il vetraio stucca tutto, anche il casco di {A}: ora vede il mondo appannato."
    ],
    "male": [
     "Il vetraio rifà il tubo dell'aria col vetro dell'oblò: col razzo bucato, {A} non parte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani portano il loro vetro rotto: il vetraio lo rifà a colori e l'intera via ammira {A}.",
     "Bussano i marziani: il vetraio regala a ognuno un bicchiere soffiato e loro invitano {A} al brindisi d'acqua."
    ],
    "scappa": [
     "I marziani hanno le finestre rotte: il vetraio si trasferisce da loro col forno e {A} si tiene lo spiffero."
    ],
    "ferito": [
     "Il vetraio lucida l'oblò per i marziani e {A} ci va a sbattere credendolo aperto: naso schiacciato."
    ],
    "male": [
     "Il vetraio impegna il razzo coi marziani in cambio di sabbia speciale: {A} si prepara una cuccia."
    ]
   }
  },
  "Sommergibilista": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Il sommergibilista grida «immersione!», apre le riserve e {A} si riempie il petto come un palombaro.",
     "Il sommergibilista, abituato all'aria stretta, ripara la valvola al buio e {A} si sente a galla."
    ],
    "scappa": [
     "Sistemata l'aria, il sommergibilista scopre un lago sotto i ghiacci: tuta, tuffo, e a {A} restano le bolle."
    ],
    "ferito": [
     "Il sommergibilista chiude ogni portellone per risparmiare aria e pizzica il dito di {A}."
    ],
    "male": [
     "Il sommergibilista riempie d'acqua il serbatoio del razzo «per abitudine»: {A} non parte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno un tubo allagato: il sommergibilista si tappa il naso, lo ripara e portano doni a {A}.",
     "Bussano i marziani: il sommergibilista li fa sbirciare nel periscopio e loro vanno matti per {A}."
    ],
    "scappa": [
     "I marziani hanno un sottomarino senza capitano: il sommergibilista si imbarca e saluta {A} dal periscopio."
    ],
    "ferito": [
     "Il sommergibilista suona il sonar ai marziani a due passi da {A}: la testa fa «ping» per ore."
    ],
    "male": [
     "Il sommergibilista sigilla la base come un sottomarino e perde la chiave: {A} vede il decollo dall'oblò."
    ]
   }
  },
  "Esperto di Batterie": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria è scarica: l'esperto collega una batteria di scorta e {A} torna a respirare.",
     "La macchina dell'aria sbuffa: l'esperto di batterie ne collega cinque in fila e {A} si sente un leone."
    ],
    "scappa": [
     "Ricaricata l'aria, l'esperto sente di una montagna di pile usate e corre là: a {A} lascia il caricatore."
    ],
    "ferito": [
     "L'esperto ricarica l'aria, e {A} tocca il filo sbagliato: ciuffo dritto come un'antenna."
    ],
    "male": [
     "L'esperto dà alla macchina dell'aria la batteria del razzo: si respira benone, ma {A} non decolla."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno il tostapane spento: l'esperto ricarica la pila e {A} riceve un pane blu croccante.",
     "Bussano i marziani al buio: l'esperto riaccende le loro lanterne e tutta la via saluta {A}."
    ],
    "scappa": [
     "I marziani hanno le lampadine spente: l'esperto va a fargli da elettricista e lascia a {A} una torcia."
    ],
    "ferito": [
     "L'esperto insegna ai marziani a provare le pile: ne mette una sulla lingua di {A}. Che scossa!"
    ],
    "male": [
     "L'esperto vende ai marziani tutte le pile del razzo per due biscotti: {A} guarda il motore spento."
    ]
   }
  },
  "Collaudatore di Tute": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "L'aria manca e il collaudatore infila a {A} una tuta di prova con doppia riserva: che bei respiri.",
     "Il collaudatore scova il buco da cui scappa l'aria, ci incolla una toppa e {A} smette di boccheggiare."
    ],
    "scappa": [
     "Sistemata l'aria, il collaudatore va a provare tute pagate meglio: {A} si tiene quella con la toppa."
    ],
    "ferito": [
     "Il collaudatore fa indossare a {A} la tuta nuova: stretta così tanto che cammina come un pinguino."
    ],
    "male": [
     "Il collaudatore boccia la tuta di volo di {A}: senza il bollino, niente razzo."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani provano una tuta umana e ridono come matti: il collaudatore li fotografa e adorano {A}.",
     "Il collaudatore regala ai marziani un giubbotto con le tasche: se lo litigano e ne portano dolci a {A}."
    ],
    "scappa": [
     "Nessun marziano trova una tuta a sei braccia: il collaudatore resta a cucirne e saluta {A}."
    ],
    "ferito": [
     "Per stupire i marziani il collaudatore gonfia la tuta di {A} come un canotto: rimbalzo e bernoccolo."
    ],
    "male": [
     "Il collaudatore presta ai marziani l'unica tuta da volo di {A}: la restituiscono tra cinque anni."
    ]
   }
  },
  "Maestra di Sopravvivenza": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Con calzini e carbone la maestra fa un filtro da campeggio: {A} tira un bel sospirone.",
     "La maestra insegna a {A} a respirare piano come una lumaca, intanto ripara la pompa: tutto a posto."
    ],
    "scappa": [
     "Sistemata l'aria, la maestra trova la base troppo comoda e va in tenda nel deserto: {A} saluta in ciabatte."
    ],
    "ferito": [
     "La maestra cerca aria facendo strisciare {A} sotto i letti: gomiti e ginocchia a fragola."
    ],
    "male": [
     "Per non consumare aria la maestra manda {A} in letargo da campeggio: si sveglia a razzo già partito."
    ]
   },
   "marziani": {
    "ok": [
     "Arrivano i marziani a cena senza preavviso: la maestra frigge il muschio e loro lodano la casa di {A}.",
     "I marziani si sono persi senza fuoco: la maestra ne accende uno con due sassi e riempiono {A} di regali."
    ],
    "scappa": [
     "I marziani non sanno accendere il fuoco: la maestra apre un corso da loro e {A} si arrangia con un fiammifero."
    ],
    "ferito": [
     "La maestra mostra ai marziani una trappola: il laccio appende {A} per un piede. Che caviglia gonfia!"
    ],
    "male": [
     "La maestra spiega ai marziani come si resiste anni e usa {A} come esempio: il razzo se ne va."
    ]
   }
  },
  "Contadino": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Il contadino prende a manate la pompa dell'aria come un vecchio trattore: riparte e {A} si gonfia il petto.",
     "Il contadino apre le finestre della serra piena di insalata: aria di campagna sulle guance di {A}."
    ],
    "scappa": [
     "Rimessa l'aria, il contadino scopre terra gratis e va ad arare il cratere: {A} riceve un cetriolo d'addio."
    ],
    "ferito": [
     "Per muovere l'aria il contadino sventola il forcone e punge {A} sul sedere: ora si mangia in piedi."
    ],
    "male": [
     "Il contadino semina zucche attorno al razzo: crescono in una notte, lo abbracciano e {A} non parte più."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno un orto che non cresce: il contadino zappa di lena e loro regalano a {A} un cocomero viola.",
     "Bussano i marziani: il contadino offre pane e cipolla, loro si commuovono e abbracciano {A}."
    ],
    "scappa": [
     "I marziani hanno una stalla di lumaconi senza padrone: il contadino corre a mungerli e saluta {A}."
    ],
    "ferito": [
     "Il contadino, felice dei complimenti dei marziani, dà a {A} una pacca che lascia l'impronta per giorni."
    ],
    "male": [
     "Il contadino baratta il razzo per una capra verde a sei zampe: ora {A} ha da mungere, altro che partire."
    ]
   }
  },
  "Maestra di Yoga": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La maestra guida un respiro lentissimo e la macchina la imita: ora lei e {A} soffiano in coppia.",
     "La maestra insegna a {A} il respiro a candela, che consuma pochissimo, finché la pompa riparte."
    ],
    "scappa": [
     "Sistemata l'aria, la maestra scopre il silenzio di Marte e va a meditare nel deserto: {A} fa ciao piano."
    ],
    "ferito": [
     "La maestra mette {A} nella posa del loto per risparmiare aria: le gambe non si districano più."
    ],
    "male": [
     "La maestra propone di meditare finché l'aria torna: {A} si illumina, ma il razzo non aspetta gli illuminati."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano i marziani nervosi per il rumore: la maestra li fa respirare, si sciolgono e abbracciano {A}.",
     "La maestra insegna il saluto al sole ai marziani, che di soli ne vedono uno piccolo: adorano {A}."
    ],
    "scappa": [
     "I marziani hanno sei gambe tutte rigide: la maestra va a vivere da loro, e a {A} lascia il tappetino."
    ],
    "ferito": [
     "La maestra mostra ai marziani l'elasticità portando il piede di {A} dietro l'orecchio: e ora zoppica."
    ],
    "male": [
     "La maestra fa meditare tutti, marziani compresi: {A} si sveglia il mese dopo il decollo."
    ]
   }
  },
  "Pescatore": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Il pescatore ripesca con l'amo la leva caduta nel condotto e l'aria torna a fiumi addosso a {A}.",
     "Il pescatore lancia la lenza fuori e abbocca una bombola: {A} la tira su come un luccio."
    ],
    "scappa": [
     "Rimessa l'aria, il pescatore scopre un lago ghiacciato e va a viverci: a {A} lascia il barattolo dei vermi."
    ],
    "ferito": [
     "Il pescatore lancia l'amo verso la valvola e aggancia il sedere di {A}: per un po' si sta solo in piedi."
    ],
    "male": [
     "Il pescatore aggiusta l'aria con la sua solita calma: finisce a primavera, e {A} ha perso il razzo da mesi."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani alla porta chiedono storie: il pescatore racconta il pesce da tre metri e loro offrono cena a {A}.",
     "I marziani non sanno pescare nel loro canale: il pescatore insegna e loro regalano a {A} un pesce blu."
    ],
    "scappa": [
     "Il canale marziano è pieno di pesci luminosi: il pescatore va a viverci e a {A} lascia un secchio vuoto."
    ],
    "ferito": [
     "Il pescatore mostra ai marziani quanto era grosso il pesce: allarga le braccia sul naso di {A}."
    ],
    "male": [
     "Il pescatore scommette il razzo sul pesce più grosso, perde coi marziani e {A} resta a guardare l'acqua."
    ]
   }
  },
  "Arbitro": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "L'arbitro fischia un fallo alla pompa dell'aria: lei, intimidita, riparte, e {A} batte il cinque.",
     "L'arbitro fa «time out» sull'aria, controlla il regolamento, gira la valvola giusta: {A} torna in campo."
    ],
    "scappa": [
     "Sistemata l'aria, l'arbitro vede i marziani giocare senza regole e va là: {A} sente solo il triplice fischio."
    ],
    "ferito": [
     "L'arbitro fischia forte per far ripartire la pompa, vicinissimo a {A}: orecchie che ronzano."
    ],
    "male": [
     "L'arbitro espelle {A} dalla base per spreco d'aria e il regolamento non ha ricorsi: niente volo."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani litigano sul confine: l'arbitro tira una riga col gesso e loro regalano a {A} una torta.",
     "I marziani protestano per il rumore: l'arbitro li ammonisce tutti e a {A} tornano le notti tranquille."
    ],
    "scappa": [
     "Il campionato marziano cerca un arbitro: lui firma subito e a {A} regala il cartellino giallo."
    ],
    "ferito": [
     "L'arbitro, per far capire il fallo ai marziani, fa lo sgambetto a {A}: ginocchio sbucciato."
    ],
    "male": [
     "L'arbitro fischia «fuorigioco» al razzo mentre parte: {A} resta a discutere il VAR."
    ]
   }
  },
  "Calzolaio": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La pompa dell'aria perde: il calzolaio le cuce addosso una suola e {A} respira a pieni polmoni.",
     "La tuta di {A} perde aria: il calzolaio incolla una toppa e la rigonfia col mantice della bottega."
    ],
    "scappa": [
     "Riparata l'aria, il calzolaio vede marziani con sei piedi: conta le scarpe e molla {A} in ciabatte."
    ],
    "ferito": [
     "Il calzolaio tappa la falla con la sua colla, e a {A} restano le dita incollate tra loro."
    ],
    "male": [
     "Per tappare l'aria il calzolaio usa gli stivali da volo di {A}: rifarli richiede un anno, scalzi non si parte."
    ]
   },
   "marziani": {
    "ok": [
     "Il marziano in visita ha una suola bucata: il calzolaio la aggiusta e tutto il cratere loda {A}.",
     "I marziani chiedono ciabatte per il freddo: il calzolaio ne cuce un paio e {A} diventa di casa."
    ],
    "scappa": [
     "Sei piedi a testa e nessuna scarpa: il calzolaio apre bottega dai marziani e a {A} resta un tacco."
    ],
    "ferito": [
     "Per misurare i piedi dei marziani il calzolaio usa {A} come metro: il mal di schiena è assicurato."
    ],
    "male": [
     "Il calzolaio scambia il carburante del razzo con cuoio marziano: {A} resta qui, ma con scarpe stupende."
    ]
   }
  },
  "Cameriera": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La cameriera arriva con due bombole sul vassoio: «al tavolo di {A}» e la testa torna chiara.",
     "La cameriera sventola il tovagliolo davanti a {A} come da tradizione e il capogiro sparisce."
    ],
    "scappa": [
     "Sistemata l'aria, la cameriera scopre che i marziani lasciano mance d'oro: va da loro e {A} sparecchia."
    ],
    "ferito": [
     "La cameriera porta l'aria di corsa e inciampa: vassoio in faccia a {A}, stampo sul naso."
    ],
    "male": [
     "La cameriera serve per sbaglio al vicino il carburante del razzo: lui lo usa tutto e {A} non decolla."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani entrano affamati: la cameriera prende tre ordini senza sbagliare e lasciano a {A} una mancia.",
     "La cameriera porta ai marziani il caffè con la schiuma a cuore: si innamorano della base di {A}."
    ],
    "scappa": [
     "I marziani aprono un bar sul cratere: la cameriera porta il vassoio là, e {A} aspetta l'ordine."
    ],
    "ferito": [
     "La cameriera serve i marziani a gran velocità e il vassoio finisce sul piede di {A}: alluce gonfio."
    ],
    "male": [
     "La cameriera porta ai marziani il conto con dentro il biglietto di {A}: lo usano e partono loro."
    ]
   }
  },
  "Cantante Lirica": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Un do di petto e il tappo nel tubo dell'aria schizza via: {A} applaude la cantante con due polmoni pieni.",
     "Con l'aria agli sgoccioli la cantante dà lezione di respiro col diaframma: {A} si sente un polmone nuovo."
    ],
    "scappa": [
     "Rimessa l'aria, la cantante trova l'eco perfetta in un cratere: {A} la sente salutare in falsetto da là."
    ],
    "ferito": [
     "La cantante prova se c'è aria con un acuto a un centimetro da {A}: fischia l'orecchio per ore."
    ],
    "male": [
     "La cantante svuota i serbatoi d'aria del razzo per un acuto lunghissimo: volo annullato, {A} applaude."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani vengono a protestare per il rumore, poi la cantante intona una ninna nanna e abbracciano {A}.",
     "Bussano i marziani: la cantante li accoglie con un acuto, loro piangono di gioia e portano fiori a {A}."
    ],
    "scappa": [
     "Il teatro marziano cerca una primadonna: la cantante parte in carrozza e manda un bacio a {A}."
    ],
    "ferito": [
     "La cantante, per i marziani, rompe un bicchiere con un acuto: l'acqua gelata fa starnutire {A} per ore."
    ],
    "male": [
     "La cantante offende i marziani col volume: multa salatissima, razzo sequestrato e {A} a lavare piatti."
    ]
   }
  },
  "Falegname": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Il falegname intaglia un tappo su misura per il tubo dell'aria: due colpi di martello e {A} fa un bel sospiro.",
     "Il falegname costruisce un ventaglio gigante a pedali: pedala {A} e l'aria torna in tutta la stanza."
    ],
    "scappa": [
     "Aggiustata l'aria, il falegname va a piallare tavoli dai marziani: a {A} lascia un mucchio di trucioli."
    ],
    "ferito": [
     "Il falegname inchioda la toppa sul tubo dell'aria e centra il pollice di {A}: gonfio come un fungo."
    ],
    "male": [
     "Il falegname usa il razzo come trave per la pompa: ora c'è aria a volontà, ma {A} non decolla."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno la porta di casa sbilenca: il falegname la pialla e loro portano dolci a {A}.",
     "Bussano i marziani: il falegname regala a tutti uno sgabello, si siedono e invitano {A} al pranzo."
    ],
    "scappa": [
     "I marziani vogliono un tetto per tutto il quartiere: il falegname parte con le assi e molla {A} coi chiodi."
    ],
    "ferito": [
     "Il falegname mostra un'asse ai marziani girandosi di scatto: bernoccolo sulla fronte di {A}."
    ],
    "male": [
     "Il falegname scambia i pezzi del razzo per legna marziana: al posto del razzo c'è una credenza, e {A} resta."
    ]
   }
  },
  "Guardia del Museo": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si spegne: la guardia controlla chi l'ha toccata, riattacca la spina e {A} respira.",
     "La guardia sa dov'è ogni oggetto e tira fuori la bombola numero 7: {A} firma il registro e respira."
    ],
    "scappa": [
     "Sistemata l'aria, la guardia sa che il museo marziano è senza custode e corre là: {A} resta senza «sshh»."
    ],
    "ferito": [
     "Per non sprecare aria la guardia impone a {A} silenzio e immobilità: gambe addormentate."
    ],
    "male": [
     "La guardia mette sul razzo il cartello «vietato toccare» e non fa salire nessuno: {A} si siede lì davanti."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani vogliono visitare la base: la guardia fa da cicerone e loro pagano a {A} il biglietto in dolci.",
     "Il marziano piccolo tocca il casco: la guardia fa «sshh», lui ride e la famiglia invita {A}."
    ],
    "scappa": [
     "Il museo marziano cerca un custode di sassi antichi: la guardia accetta e consegna a {A} il mazzo di chiavi."
    ],
    "ferito": [
     "La guardia scambia {A} per una statua e ci mette il cordone intorno: piedi gonfi a fine visita."
    ],
    "male": [
     "La guardia chiude il portellone del razzo «per fine visite» e parte: {A} era in coda al bagno."
    ]
   }
  },
  "Panettiere": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La pompa dell'aria è intasata di briciole: il panettiere la spazzola a dovere e {A} torna a respirare.",
     "La macchina dell'aria è ferma: il panettiere pompa col soffietto del forno e {A} respira profumo di pane."
    ],
    "scappa": [
     "Sistemata l'aria, il panettiere scopre marziani senza pane: inforna da loro, e a {A} restano le briciole."
    ],
    "ferito": [
     "Il panettiere sbatte la farina vicino alla presa d'aria: {A} starnutisce bianco come un pupazzo."
    ],
    "male": [
     "Il panettiere dice che il pane va lievitato tre giorni: {A} aspetta la pagnotta, il razzo no."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano attirati dal profumo: il panettiere offre una pagnotta e loro adorano {A}.",
     "Il panettiere fa una michetta a forma di disco volante per i marziani: si commuovono e brindano a {A}."
    ],
    "scappa": [
     "Tre lune e nessuna colazione: il panettiere parte con la pala e a {A} tocca fare il caffelatte."
    ],
    "ferito": [
     "Il panettiere lancia la pizza ai marziani e finisce in testa a {A}: capelli al pomodoro."
    ],
    "male": [
     "Il panettiere vende ai marziani il posto di {A} sul razzo per un sacco di farina: affare fatto, si resta."
    ]
   }
  },
  "Farmacista": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si ferma: la farmacista la cura con una pasticca frizzante, fa «pshh» e {A} rinasce.",
     "La farmacista dà a {A} una mentina così forte che spalanca il naso e l'aria basta per due."
    ],
    "scappa": [
     "Rimessa l'aria, la farmacista vede i marziani senza farmacia: apre il banco là, e {A} tiene i cerotti."
    ],
    "ferito": [
     "La farmacista dà a {A} lo sciroppo per l'aria, quello sbagliato: sbadigli a catena fino a cena."
    ],
    "male": [
     "La farmacista scrive una ricetta: «riposo assoluto fino alla prossima missione». {A} ubbidisce."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani hanno il mal di pancia da troppe bacche: la farmacista offre una tisana e {A} fa un figurone.",
     "Bussano i marziani con le antenne screpolate: la farmacista spalma una crema e loro baciano il casco a {A}."
    ],
    "scappa": [
     "I marziani le offrono una farmacia con la croce luminosa: la farmacista non resiste, e {A} legge i bugiardini."
    ],
    "ferito": [
     "La farmacista prova sul braccio di {A} la crema per i marziani: ora ha il braccio verde menta."
    ],
    "male": [
     "La farmacista regala ai marziani la scorta per il viaggio: senza pasticche anti-nausea {A} non parte."
    ]
   }
  },
  "Attrice di Teatro": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "L'attrice fa la scena dell'asma: il meccanico corre, aggiusta la pompa e {A} respira.",
     "L'attrice mima di svenire con grande arte: corrono i vicini con le bombole e {A} si riempie i polmoni."
    ],
    "scappa": [
     "Sistemata l'aria, l'attrice sente di un teatro marziano senza diva: fa un inchino a {A} e cala il sipario."
    ],
    "ferito": [
     "L'attrice recita la mancanza d'aria e spinge {A} giù dalla sedia per il finale: gomito dolorante."
    ],
    "male": [
     "L'attrice «recita» che l'aria è finita così bene che il controllo di volo annulla tutto: {A} resta."
    ]
   },
   "marziani": {
    "ok": [
     "Arrivano i marziani e l'attrice fa la padrona di casa perfetta: escono commossi e invitano {A}.",
     "I marziani protestano per il rumore: l'attrice finge di piangere, loro si scusano e offrono dolci a {A}."
    ],
    "scappa": [
     "I marziani le offrono una commedia a puntate: l'attrice parte e {A} non saprà mai come finisce."
    ],
    "ferito": [
     "L'attrice sviene davanti ai marziani e atterra sui piedi di {A}: alluce a polpetta."
    ],
    "male": [
     "L'attrice confida ai marziani che {A} non vuole partire: loro le credono e nascondono il razzo."
    ]
   }
  },
  "Giornalista": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Con tre domande la giornalista strappa la soluzione al meccanico, e la pompa torna a soffiare su {A}.",
     "La giornalista scova la perdita d'aria dietro il frigo: titolo, foto, e {A} non ha più il capogiro."
    ],
    "scappa": [
     "Riaccesa l'aria, la giornalista sente di uno scandalo su Fobos: parte di corsa, senza intervistare {A}."
    ],
    "ferito": [
     "La giornalista intervista {A} mentre manca il fiato: trenta domande e resta solo un filo di voce."
    ],
    "male": [
     "La giornalista scrive che il razzo è pericolante: partono controlli di dieci anni e {A} aspetta l'esito."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani portano una torta per il giornale: la giornalista pubblica la foto e tutta la via saluta {A}.",
     "Bussano i marziani lamentandosi del condominio: la giornalista li ascolta e loro ringraziano {A}."
    ],
    "scappa": [
     "I marziani offrono alla giornalista la direzione del giornalino: lei accetta e {A} resta senza cronista."
    ],
    "ferito": [
     "La giornalista scatta una foto ai marziani con il flash in faccia a {A}: pallini verdi negli occhi."
    ],
    "male": [
     "La giornalista scrive che {A} russa: i marziani vietano il decollo per inquinamento acustico."
    ]
   }
  },
  "Maestro di Ballo": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Il maestro batte il tacco davanti alla pompa: quella balla a ritmo e {A} si gode il venticello.",
     "Il maestro porta {A} in un valzer lentissimo: l'aria basta, e al giro completo la pompa riprende."
    ],
    "scappa": [
     "Sistemata l'aria, il maestro sente che i marziani ballano malissimo e trasloca: {A} balla con la scopa."
    ],
    "ferito": [
     "Il maestro insegna un passo per «pompare» aria: {A} inciampa, batte la schiena e ora cammina a squadra."
    ],
    "male": [
     "Il maestro trascina {A} in una maratona di tango per l'aria: il razzo decolla al terzo giorno."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani vengono a lamentarsi del rumore: il maestro li fa ballare la mazurka e adorano {A}.",
     "Bussano i marziani e il maestro insegna il liscio a tre zampe: la via intera festeggia {A}."
    ],
    "scappa": [
     "La sagra del cratere cerca un maestro di polka: lui parte ballando per non tornare e {A} batte le mani."
    ],
    "ferito": [
     "Il maestro fa provare a un marziano il casquè con {A}: il marziano molla la presa, che botta alla schiena."
    ],
    "male": [
     "Il maestro scommette il razzo in una gara di ballo coi marziani e perde: {A} resta a terra a fare passi."
    ]
   }
  },
  "Guida Turistica": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Si ferma l'aria: la guida alza l'ombrellino e porta {A} dritto alle bombole, saltando la coda.",
     "La guida spiega alla pompa tutta la sua storia: la pompa riparte per non sentirla e {A} respira."
    ],
    "scappa": [
     "Sistemata l'aria, la guida vede turisti marziani senza capo: alza l'ombrellino e li porta via, tranne {A}."
    ],
    "ferito": [
     "La guida porta {A} a cercare aria con un giro panoramico: piedi a forma di patata."
    ],
    "male": [
     "La guida sbaglia l'orario del volo di un giorno intero: {A} arriva al razzo e trova solo il buco."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano i marziani e la guida li porta in giro per la base come fosse il Colosseo: mance a {A}.",
     "I marziani vogliono sapere cos'è la Terra: la guida la racconta così bene che invitano {A} a pranzo."
    ],
    "scappa": [
     "I marziani vogliono vedere le montagne: la guida parte con loro e a {A} lascia l'ombrellino."
    ],
    "ferito": [
     "La guida mette i marziani in fila indiana e li fa marciare sui piedi di {A}: dita come salsicce."
    ],
    "male": [
     "La guida vende ai marziani il posto di {A} sul razzo come «esperienza unica»: partono loro."
    ]
   }
  },
  "Pappagallo Parlante": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Il pappagallo imita il tecnico, «valvola due!»: {A} gira la valvola giusta e l'aria torna.",
     "Il pappagallo ripete le istruzioni che ha sentito in fabbrica, {A} esegue e l'aria torna fresca."
    ],
    "scappa": [
     "Sistemata l'aria, il pappagallo trova un marziano pieno di semi e si trasferisce: {A} resta col trespolo."
    ],
    "ferito": [
     "Il pappagallo grida «aria! aria!» nell'orecchio di {A} tutta la notte: occhiaie da panda."
    ],
    "male": [
     "Il pappagallo ripete «annulla volo» imitando la voce di {A}: la Terra ubbidisce e cancella il razzo."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano e il pappagallo li saluta in marziano: restano senza parole e invitano {A}.",
     "Il pappagallo ripete ai marziani i loro complimenti: si sentono capiti e regalano a {A} un melone blu."
    ],
    "scappa": [
     "I marziani lo vogliono in tv: il pappagallo si liscia la cresta, e {A} lo vede solo sul piccolo schermo."
    ],
    "ferito": [
     "Il pappagallo, per farsi notare dai marziani, si appende all'orecchio di {A}, che diventa rosso fuoco."
    ],
    "male": [
     "Il pappagallo ripete ai marziani che {A} adora fare condominio: lo eleggono subito e salta il volo."
    ]
   }
  },
  "Il Cognato": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si blocca: il cognato dice «faccio io», le molla un calcio e {A} respira. Miracolo.",
     "Era la griglia del cognato a mangiare tutta l'aria: spenta, e a {A} passa il capogiro."
    ],
    "scappa": [
     "Rimessa l'aria, il cognato trova un marziano per un affare sicurissimo: {A} resta col suo barbecue."
    ],
    "ferito": [
     "Il cognato «aggiusta» l'aria con la carbonella: {A} tossisce con la faccia nera da spazzacamino."
    ],
    "male": [
     "Il cognato dà al vicino il carburante del razzo per una bombola «a buon prezzo»: {A} non decolla più."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano i marziani e il cognato li invita a un barbecue: mangiano tutto, poi portano il dolce a {A}.",
     "I marziani protestano per il fumo: il cognato offre una salsiccia, loro si sciolgono e abbracciano {A}."
    ],
    "scappa": [
     "La sagra marziana non ha un grigliatore: il cognato si mette il grembiule e a {A} restano le braci."
    ],
    "ferito": [
     "Il cognato dà ai marziani la mano e a {A} la pacca: il livido ha la forma delle cinque dita."
    ],
    "male": [
     "Il cognato scommette il razzo a briscola coi marziani, perde e dice a {A} «ci rifacciamo l'anno prossimo»."
    ]
   }
  },
  "La Signora del Burraco": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si ferma: la signora sbatte il mazzo sopra il coperchio e quella riparte per {A}.",
     "La signora fa vento a {A} col ventaglio delle carte: tredici pinelle di brezza e passa tutto."
    ],
    "scappa": [
     "Sistemata l'aria, la signora scopre marziani che giocano in coppia: afferra il mazzo, e tanti saluti a {A}."
    ],
    "ferito": [
     "La signora, per risparmiare aria, blocca {A} al tavolo per sei ore di burraco: sedere a tavoletta."
    ],
    "male": [
     "La signora rinvia il volo alla fine della mano: la mano dura un anno e {A} è ancora lì con le carte."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano i marziani: la signora li invita al tavolo, li batte con grazia e loro offrono a {A} la merenda.",
     "I marziani protestano per il rumore, la signora distribuisce le carte e la riunione diventa festa per {A}."
    ],
    "scappa": [
     "Un circolo marziano ha le poltrone di velluto: la signora prende posto e a {A} lascia il segnapunti."
    ],
    "ferito": [
     "La signora cala il jolly davanti ai marziani con tale foga che centra il dito di {A}: gonfio e viola."
    ],
    "male": [
     "La signora punta il razzo al burraco coi marziani e perde: a {A} tocca fare il caffè su Marte."
    ]
   }
  },
  "Il Piccione": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Il piccione becca il moscerino che bloccava la ventola: colazione per lui, aria fresca per {A}.",
     "Il piccione sbatte le ali davanti al naso di {A} come un ventaglio: che frescura, giramento di testa passato."
    ],
    "scappa": [
     "Sistemata l'aria, il piccione vede le briciole marziane: vola via, e {A} scuote la tovaglia invano."
    ],
    "ferito": [
     "Spaventato dall'allarme dell'aria, il piccione si rifugia sulla testa di {A} e strappa capelli per il nido."
    ],
    "male": [
     "Il piccione, affamato mentre l'aria scarseggia, si mangia il biglietto del volo di {A}: niente partenza."
    ]
   },
   "marziani": {
    "ok": [
     "Il piccione fa «gru gru» ai marziani alla porta: non avevano mai visto un piccione e osannano {A}.",
     "I marziani cercano un postino: il piccione consegna la loro lettera e regalano a {A} dei semi d'oro."
    ],
    "scappa": [
     "I marziani costruiscono una piccionaia d'argento: il piccione si accomoda dentro e snobba {A}."
    ],
    "ferito": [
     "Per farsi vedere dai marziani il piccione salta in testa a {A}: un artiglio nell'orecchio, che male!"
    ],
    "male": [
     "Il piccione becca il pulsante del razzo per salutare i marziani: decolla vuoto senza {A}."
    ]
   }
  },
  "Quello della Terra Piatta": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Per il terrapiattista l'aria non manca affatto: sbuffa sulla ventola, che riparte davanti a {A}.",
     "Quello della Terra piatta stende la mappa sul buco: non esce un filo d'aria, e {A} tira un sospirone."
    ],
    "scappa": [
     "Rimessa l'aria, quello della Terra piatta va a cercare il bordo di Marte: {A} gli lascia il lume acceso."
    ],
    "ferito": [
     "Quello della Terra piatta spiega la sua teoria mentre l'aria cala: {A} ha mal di testa garantito."
    ],
    "male": [
     "Il terrapiattista giura che la Terra è dietro la duna: {A} ci va a piedi e il razzo parte intanto."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani ascoltano la teoria della Terra piatta, ridono fino a piangere e portano una torta a {A}.",
     "Il terrapiattista chiede se Marte è piatto: i marziani dicono di sì per cortesia e invitano {A} a cena."
    ],
    "scappa": [
     "I marziani lo vogliono conferenziere fisso: quello della Terra piatta firma e a {A} lascia una mappa."
    ],
    "ferito": [
     "Il terrapiattista usa un vassoio per spiegare il mondo ai marziani e lo sbatte in testa a {A}."
    ],
    "male": [
     "Il terrapiattista convince i marziani che il razzo è finto: lo smontano e {A} guarda i pezzi."
    ]
   }
  },
  "Il Testimone di Nozze": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si ferma: il testimone sgonfia in faccia a {A} i palloncini rimasti: che frescura.",
     "La macchina si blocca: il testimone ci dà sopra un colpo da brindisi, riparte e {A} applaude."
    ],
    "scappa": [
     "Sistemata l'aria, il testimone sente di nozze marziane e corre col discorso in tasca: {A} tiene il confetto."
    ],
    "ferito": [
     "Il testimone festeggia l'aria stappando la gazzosa: il tappo centra la fronte di {A}. Bernoccolo!"
    ],
    "male": [
     "Il testimone attacca il discorso: dura tre giorni, {A} si addormenta e il razzo parte."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano i marziani e il testimone improvvisa un discorso commovente: piangono tutti e regalano a {A} un dolce.",
     "I marziani si sposano e manca la fede: il testimone ne fa una di stagnola e riservano a {A} il tavolo d'onore."
    ],
    "scappa": [
     "I marziani si sposano ogni sabato: il testimone non se ne perde uno e a {A} lascia le bomboniere."
    ],
    "ferito": [
     "Il testimone coinvolge i marziani nel trenino e {A} chiude la coda: piedi pestati a volontà."
    ],
    "male": [
     "Il testimone svela ai marziani che {A} balla benissimo: vogliono lezioni per sempre, addio razzo."
    ]
   }
  },
  "Lo Sposo in Fuga": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Lo sposo trova sempre l'uscita di servizio, e lì ci sono le bombole: {A} respira a pieni polmoni.",
     "Lo sposo in fuga si toglie la giacca e la sventola sulla pompa: la ventola riparte e {A} respira."
    ],
    "scappa": [
     "Sistemata l'aria, lo sposo sente dire «impegno» e salta dalla finestra: a {A} restano le bomboniere."
    ],
    "ferito": [
     "Lo sposo scappa verso l'aria con {A} a rimorchio: ginocchia sbucciate dalla polvere rossa."
    ],
    "male": [
     "Lo sposo prende il razzo per scappare da una domanda: {A} resta a guardare la scia."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani portano una torta nuziale avanzata: lo sposo la mangia e tutti brindano con {A}.",
     "La marziana in abito da sposa cerca uno sposo: lui si nasconde in tempo e {A} fa gli onori di casa."
    ],
    "scappa": [
     "Una marziana invita lo sposo a cena e tira fuori un anello: lui sparisce, e {A} mangia anche il suo piatto."
    ],
    "ferito": [
     "Lo sposo fugge dai marziani usando {A} come scudo e spinge: naso schiacciato contro la porta."
    ],
    "male": [
     "Lo sposo fugge sull'unico razzo quando i marziani parlano di nozze: {A} rimane per il rinfresco."
    ]
   }
  },
  "Il Parcheggiatore": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si blocca: il parcheggiatore le fischia «vai, vai, vai!», quella riparte e {A} respira.",
     "Il parcheggiatore trova nel furgoncino una bombola lasciata da un cliente: {A} torna in gran spolvero."
    ],
    "scappa": [
     "Riaccesa l'aria, il parcheggiatore vede astronavi in doppia fila e va a viverci in mezzo: {A} sente i fischi."
    ],
    "ferito": [
     "Il parcheggiatore guida {A} in retromarcia fino alla bombola: «ancora, ancora...» e bam, schiena a terra."
    ],
    "male": [
     "Per prendere aria il parcheggiatore fa spostare il razzo «un attimo»: va così lontano che {A} lo perde."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani arrivano in astronave e il parcheggiatore la sistema al millimetro: mancia in dolci per {A}.",
     "Un marziano gira da ore col disco volante: il parcheggiatore gli trova posto e loro offrono cena a {A}."
    ],
    "scappa": [
     "Il traffico dei dischi volanti è spaventoso: il parcheggiatore diventa vigile del cratere e saluta {A}."
    ],
    "ferito": [
     "Il parcheggiatore fa fare retromarcia al disco dei marziani: piedi di {A} piatti come due frittelle."
    ],
    "male": [
     "Il parcheggiatore vende il posto del razzo a un disco marziano: rimosso il razzo, {A} resta a piedi."
    ]
   }
  },
  "La Pianta Grassa": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La pianta grassa fa il suo lavoro zitta zitta e, a forza di ossigeno, a {A} torna il buonumore.",
     "La pianta grassa infila una spina nel tubo e stana il moscerino: aria libera per {A}. ¦ Primo lavoro in vent'anni."
    ],
    "scappa": [
     "Sistemata l'aria, i marziani offrono alla pianta grassa un davanzale al sole: parte e {A} tiene il piattino."
    ],
    "ferito": [
     "In cerca d'aria {A} abbraccia la pianta grassa per farsi coraggio: spine fin dentro la tuta."
    ],
    "male": [
     "La pianta grassa chiede di non muoversi e {A} la imita: il razzo parte mentre aspettano il fiore."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani non hanno mai visto niente di così verde e spinoso: lo credono un parente e portano doni a {A}.",
     "La pianta grassa fa un fiore proprio quando bussano i marziani: commozione, e tutti invitano {A}."
    ],
    "scappa": [
     "Un marziano si innamora della pianta e la porta via in un vaso d'argento: a {A} resta il sottovaso."
    ],
    "ferito": [
     "Per fare bella figura coi marziani {A} presenta la pianta grassa stringendola al petto: quante spine!"
    ],
    "male": [
     "I marziani dicono che la pianta non può viaggiare: {A} resta a farle compagnia."
    ]
   }
  },
  "L'Assistente Vocale che Capisce Male": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "{A} dice «manca l'aria», l'assistente capisce «manca l'aria di mare» e accende il ventilatore: perfetto.",
     "L'aria si ferma: l'assistente capisce «apri la sbarra», spalanca l'armadio delle bombole e {A} rinasce."
    ],
    "scappa": [
     "L'assistente capisce «addio» al posto di «aria» e si spegne salutando: a {A} non risponde più."
    ],
    "ferito": [
     "{A} chiede «aria», l'assistente accende la sirena antincendio: orecchie che fischiano fino a cena."
    ],
    "male": [
     "{A} urla «aiuto, l'aria», l'assistente capisce «annulla il volo» e lo annulla, confermato."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani dicono «buongiorno», l'assistente capisce «un toast»: ne prepara venti e {A} li conquista.",
     "Bussano i marziani e l'assistente traduce tutto al contrario, ma così dolce che adorano {A}."
    ],
    "scappa": [
     "I marziani parlano chiaro e l'assistente capisce ogni parola: trasloca felice, senza avvisare {A}."
    ],
    "ferito": [
     "{A} dice «offri il tè», l'assistente capisce «tira il tè»: caldo sulle ciabatte e dita rosse."
    ],
    "male": [
     "I marziani chiedono un passaggio, l'assistente risponde «sì grazie» per {A}: salgono loro sul razzo."
    ]
   }
  },
  "Il Re del Karaoke": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Il re del karaoke prende un acuto così stonato che la pompa si riaccende per coprirlo: {A} respira.",
     "Il re del karaoke usa il microfono come manovella: canta, gira, e a {A} arriva aria con accompagnamento."
    ],
    "scappa": [
     "Sistemata l'aria, il re del karaoke trova dai marziani un impianto da sogno e resta lì: {A} dorme, finalmente."
    ],
    "ferito": [
     "Il re canta a squarciagola per chiamare soccorsi, a un palmo da {A}: orecchie fuse."
    ],
    "male": [
     "Il re del karaoke consuma tutta l'aria in un medley: il volo salta e {A} fa da coro."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano per il rumore, il re passa il microfono: cantano tutta notte e adorano {A}.",
     "Il re del karaoke duetta con l'amministratore marziano: standing ovation e per {A} niente multa."
    ],
    "scappa": [
     "I marziani offrono al re del karaoke un programma tutto suo: lui trasloca in tv, e {A} cambia canale."
    ],
    "ferito": [
     "Il re fa la spaccata davanti ai marziani e calcia il microfono sul naso di {A}."
    ],
    "male": [
     "Il re vince il karaoke marziano col duetto di {A}: in premio c'è un contratto di tre anni, per due."
    ]
   }
  },
  "Il Maggiordomo Raffreddato": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "Lo starnuto del maggiordomo è tanto potente che la ventola gira: {A} si gode la corrente d'aria.",
     "Il maggiordomo serve la bombola su un vassoio d'argento, e {A} respira come nei grandi alberghi."
    ],
    "scappa": [
     "Sistemata l'aria, il maggiordomo trasloca da un marziano con sciroppo e camino: {A} si serve il tè da sé."
    ],
    "ferito": [
     "Il maggiordomo dà l'aria a {A} con un colpo di tosse in faccia: ora ha il suo stesso raffreddore."
    ],
    "male": [
     "Il maggiordomo starnutisce sul tasto di lancio: il razzo decolla vuoto e {A} lo guarda dalla finestra."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano: il maggiordomo annuncia i nomi con un fil di voce e loro restano incantati da {A}.",
     "Il maggiordomo offre il tè ai marziani senza uno starnuto: un record, e tutti applaudono {A}."
    ],
    "scappa": [
     "Dodici camini caldi nel castello marziano: il maggiordomo parte col vassoio e il raffreddore, non con {A}."
    ],
    "ferito": [
     "Il maggiordomo starnutisce servendo la tisana ai marziani: vola la teiera e {A} si ritrova il naso rosso."
    ],
    "male": [
     "Il maggiordomo contagia i marziani: la quarantena del condominio blocca {A} e il suo razzo."
    ]
   }
  },
  "Il Bradipo": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si ferma: il bradipo respira pianissimo, {A} lo imita e l'aria basta a tutti e due.",
     "Il bradipo si sposta di un millimetro e col sedere schiaccia il tasto giusto: aria per {A}. ¦ Mira lenta."
    ],
    "scappa": [
     "Sistemata l'aria, il bradipo si avvia verso la base vicina: tra un anno ci arriva, e {A} saluta ora."
    ],
    "ferito": [
     "Il bradipo usa {A} come ramo per arrivare alla valvola: spalla indolenzita per giorni."
    ],
    "male": [
     "Il bradipo va a cercare aria e {A} lo aspetta per non lasciarlo indietro: al ritorno il razzo è storia."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano i marziani: il bradipo li guarda per un'ora, si rilassano tutti e portano tisane a {A}.",
     "Il bradipo abbraccia un marziano, che si commuove: la sua famiglia adotta pure {A}."
    ],
    "scappa": [
     "I marziani hanno orari lentissimi: il bradipo se ne innamora, fa i bagagli in un mese e {A} lo saluta."
    ],
    "ferito": [
     "Il bradipo si aggrappa al braccio di {A} davanti ai marziani e non molla per tre ore: braccio addormentato."
    ],
    "male": [
     "Il bradipo saluta i marziani con un gesto che dura due giorni: {A} lo aspetta e il volo se ne va."
    ]
   }
  },
  "Il Palloncino con la Faccia": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si spegne: {A} respira a piccoli sorsi l'aria del palloncino, che sorride.",
     "Il palloncino vola sulla perdita d'aria e ci si incolla col sorriso: a {A} torna il colore. ¦ Eroe gonfiabile."
    ],
    "scappa": [
     "Sistemata l'aria, il palloncino vede un marziano col nastro più bello e vola da lui, sorridendo a {A}."
    ],
    "ferito": [
     "{A} si fa un sorso d'aria dal palloncino: era elio, e ora parla come una paperella."
    ],
    "male": [
     "Il palloncino tappa per sbaglio il serbatoio del razzo: si parte domani, anzi mai, e {A} resta."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani piccoli vogliono il palloncino: ci giocano tutto il pomeriggio e le mamme invitano {A}.",
     "Bussano i marziani: il palloncino fa la sua faccia, loro ridono a crepapelle e adorano {A}."
    ],
    "scappa": [
     "Una marziana si innamora del palloncino e se lo porta a casa: a {A} resta in mano il nastro."
    ],
    "ferito": [
     "I marziani tirano il nastro del palloncino legato al dito di {A}: dito blu e gonfio."
    ],
    "male": [
     "{A} legge la data del volo sul palloncino tutto raggrinzito, sbaglia giorno e il razzo è già andato."
    ]
   }
  },
  "Il Fan di Fantascienza": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Il fan l'ha visto nell'episodio 42: tira la leva viola, e {A} si riempie i polmoni come in astronave.",
     "Il fan si fa chiamare «Capitano», schiaccia il pilota automatico dell'aria e {A} fa il saluto militare."
    ],
    "scappa": [
     "Sistemata l'aria, il fan incontra marziani veri e va a vivere con loro: a {A} lascia la maglietta autografata."
    ],
    "ferito": [
     "Il fan fa il «teletrasporto» nella macchina dell'aria con {A} dentro: capelli dritti come spaghetti."
    ],
    "male": [
     "Il fan preme il «tasto autodistruzione» del razzo per prova: non scoppia, ma si spegne e {A} resta."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano i marziani veri: il fan si inginocchia, loro si commuovono e invitano {A} a cena.",
     "Il fan saluta i marziani con la mano a V: era il loro saluto, e adesso {A} è di casa."
    ],
    "scappa": [
     "I marziani gli mostrano l'astronave vera: il fan sviene, si sveglia a bordo e di {A} non si ricorda più."
    ],
    "ferito": [
     "Il fan sfodera la sua spada finta davanti ai marziani e la dà sul cranio di {A}: bozzo."
    ],
    "male": [
     "Il fan cede ai marziani il posto di {A} sul razzo per un autografo: con dedica, però si resta qui."
    ]
   }
  },
  "Il Signore dei Reclami": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "Il signore detta una lamentela alla pompa dell'aria, che riparte spaventata. {A} è fuori pericolo.",
     "Il signore chiama il servizio clienti dell'aria e dopo sei minuti bussano: bombola per {A}, con scuse."
    ],
    "scappa": [
     "Sistemata l'aria, il signore scopre lo sportello reclami marziano: si mette in fila, e tanti saluti a {A}."
    ],
    "ferito": [
     "Il signore fa compilare a {A} trenta moduli sull'aria: crampo alla mano da record."
    ],
    "male": [
     "Il signore fa reclamo sull'aria e il razzo finisce sotto ispezione per dieci anni: {A} si mette comodo."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani si lamentano del rumore: il signore trova l'errore nel loro regolamento e chiedono scusa a {A}.",
     "I marziani adorano i reclami ben scritti: il signore gliene consegna uno e loro premiano {A} con marmellata."
    ],
    "scappa": [
     "I marziani cercano un capo dell'ufficio lamentele: il signore accetta commosso e {A} resta col numeretto."
    ],
    "ferito": [
     "Il signore discute coi marziani agitando il dossier e lo tira sul naso di {A}, che si gonfia subito."
    ],
    "male": [
     "Il signore fa causa al condominio marziano: tra carte e udienze, {A} non parte prima del 2090."
    ]
   }
  },
  "La Nonna Freddolosa": {
   "tag": "",
   "ossigeno": {
    "ok": [
     "La nonna sigilla ogni spiffero con calze di lana e spegne lo scaldino: {A} respira sotto il plaid.",
     "La nonna mette un calzino di lana sul tubo gelato: la pompa si scalda, riparte e {A} si gode il tepore."
    ],
    "scappa": [
     "Sistemata l'aria, la nonna va a vivere dai marziani col pavimento caldo: {A} riceve una sciarpa d'addio."
    ],
    "ferito": [
     "La nonna mette a {A} cinque maglioni per risparmiare aria: caldo da svenire e naso rosso."
    ],
    "male": [
     "La nonna porta tutta la corrente del razzo nella coperta termica: {A} ha i piedi caldi e non parte."
    ]
   },
   "marziani": {
    "ok": [
     "I marziani bussano infreddoliti: la nonna dona le babbucce fatte a ferri e loro adorano {A}.",
     "La nonna offre ai marziani il brodo: due scodelle, occhi lucidi e torte in regalo a {A}."
    ],
    "scappa": [
     "Sei antenne e nessun berretto: la nonna va a sferruzzare dai marziani e {A} resta col gomitolo."
    ],
    "ferito": [
     "La nonna, per i marziani, rimpinza {A} di biscotti fatti in casa: pancia che scoppia."
    ],
    "male": [
     "La nonna dice che con quel freddo non si viaggia: {A} resta sotto il plaid finché viene primavera."
    ]
   }
  },
  "Il Clown": {
   "tag": "r",
   "ossigeno": {
    "ok": [
     "La macchina dell'aria si ferma: il clown gonfia un cane di palloncino e ci fa respirare {A}: bau!",
     "Il clown schiaccia il naso rosso: la pompa dell'aria scoppia a ridere e soffia allegra su {A}."
    ],
    "scappa": [
     "Sistemata l'aria, il clown scopre marziani senza circo: monta il tendone, e a {A} regala il naso rosso."
    ],
    "ferito": [
     "Il clown rianima {A} con una torta in faccia: la panna è nel casco e negli occhi."
    ],
    "male": [
     "Il clown gonfia i palloncini con tutta l'aria del razzo: senza spinta, {A} non decolla."
    ]
   },
   "marziani": {
    "ok": [
     "Bussano i marziani seri e il clown li fa ridere fino alle lacrime: portano a {A} dolci a vagoni.",
     "Il clown toglie un fazzoletto lungo un chilometro dall'antenna di un marziano: tutti esultano con {A}."
    ],
    "scappa": [
     "I marziani vogliono un comico fisso: il clown accetta, fa un inchino e spruzza {A} per saluto."
    ],
    "ferito": [
     "Il clown spruzza i marziani col fiore finto, ma l'acqua prende {A}: raffreddore da pagliaccio."
    ],
    "male": [
     "Il clown regala ai marziani il razzo come «sorpresa»: ne fanno una giostra e {A} non parte più."
    ]
   }
  },
  "Semi di Ogni Tipo": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta chiude tutti dentro: {A} pianta i semi nelle tazze e l'intera base tifa per il primo germoglio.",
     "Chiusi dentro per la tempesta, {A} semina il crescione nel cotone: dopo pochi giorni ecco l'insalata."
    ],
    "perde": [
     "Una folata dal portellone si porta via il sacchetto: i semi di {A} si perdono tra le dune."
    ],
    "ferito": [
     "Per non aspettare l'orto {A} si mangia una manciata di semi secchi: viene un singhiozzo che scrocchia."
    ],
    "male": [
     "{A} non lascia il primo pomodorino finché non diventa rosso: il razzo parte molto prima."
    ]
   },
   "notte": {
    "ok": [
     "Notte gelida: {A} tosta una manciata di semi sul fornello, profumo di festa e mani calde.",
     "Nella notte gelida {A} mastica semi tostati sotto la coperta: croccanti, caldi e la notte passa."
    ],
    "perde": [
     "Il freddo spacca il sacchetto: i semi di {A} gelano in un mattone che non si mangia né si pianta."
    ],
    "ferito": [
     "Nella notte fredda {A} sgranocchia semi al buio e uno finisce nel naso: starnuti fino all'alba."
    ],
    "male": [
     "{A} cova i semi come una chioccia e non si alza nemmeno per il razzo: partono tutti gli altri."
    ]
   }
  },
  "Pesche Sciroppate": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta urla fuori: {A} apre il barattolo, una pesca al giorno e sembra estate. ¦ Sciroppo compreso.",
     "Chiusi dentro, {A} offre pesche sciroppate ai vicini: tutti contenti e la base fa festa."
    ],
    "perde": [
     "Nell'ultima ora di tempesta {A} rovescia il barattolo: le pesche scivolano sotto il pavimento."
    ],
    "ferito": [
     "In tre giorni di sabbia {A} beve tutto lo sciroppo di fila: pancia che fa «glu glu»."
    ],
    "male": [
     "Lo sciroppo incolla {A} alla sedia durante la tempesta: ci si stacca dopo una settimana, a razzo partito."
    ]
   },
   "notte": {
    "ok": [
     "Nella notte gelida {A} scalda lo sciroppo in pentola: una bevanda dolce che arriva fino ai piedi.",
     "Le pesche di {A} si ghiacciano di notte e diventano il gelato più buono mai assaggiato."
    ],
    "perde": [
     "Il gelo fa saltare il coperchio: di notte le pesche di {A} si incollano al soffitto, addio."
    ],
    "ferito": [
     "{A} lecca il barattolo gelato per non sprecare niente: la lingua resta attaccata."
    ],
    "male": [
     "Il vicino marziano ha un secondo barattolo di pesche: {A} trasloca da lui, e il razzo parte più leggero."
    ]
   }
  },
  "Spaghetti per un Reggimento": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta dura cinque giorni: {A} fa spaghetti per tutta la base e riceve cinque giorni di applausi.",
     "Chiusi dentro, {A} fa le gare a chi arrotola più spaghetti: nessuno pensa alla sabbia."
    ],
    "perde": [
     "Nella tempesta {A} cucina tutto in un colpo: il reggimento si presenta e non resta un filo."
    ],
    "ferito": [
     "Tre giorni di spaghetti a ogni pasto: {A} ha la pancia a forma di pentola."
    ],
    "male": [
     "{A} promette ai vicini una spaghettata al giorno e loro nascondono il biglietto del razzo: si resta qui."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida: {A} mette su l'acqua, il vapore scalda la stanza e a mezzanotte si cena.",
     "{A} dorme abbracciando la pentola di spaghetti caldi: una borsa dell'acqua calda con sugo."
    ],
    "perde": [
     "Di notte la pentola gela: gli spaghetti di {A} diventano un tappeto duro che finisce davanti alla porta."
    ],
    "ferito": [
     "Per scaldarsi {A} succhia uno spaghetto bollente lunghissimo: labbra a salsiccia."
    ],
    "male": [
     "Il sugo deve cuocere fino a domani e {A} non lascia la pentola: il razzo decolla con una sedia vuota."
    ]
   }
  },
  "Carne alla Griglia": {
   "tag": "r",
   "tempesta": {
    "ok": [
     "Mentre fuori soffia la sabbia, {A} griglia in cucina: il profumo tiene su il morale a tutti.",
     "La tempesta ferma tutto: {A} organizza la grigliata d'interni e nessuno vuole uscire più."
    ],
    "perde": [
     "La griglia accesa fa scattare l'antincendio: la schiuma rovina tutta la carne di {A}."
    ],
    "ferito": [
     "{A} gira la carne a mani nude per la fretta della tempesta: dita color bistecca."
    ],
    "male": [
     "Il fumo della grigliata intasa il filtro della base: {A} è di turno a pulirlo fino all'anno nuovo."
    ]
   },
   "notte": {
    "ok": [
     "Gelo fuori, brace accesa dentro: {A} si scalda davanti alle costine come davanti a un camino.",
     "Nella notte {A} infila una salsiccia calda nella tuta: un termosifone profumato."
    ],
    "perde": [
     "Di notte un marziano affamato segue l'odore e si porta via tutta la carne di {A}."
    ],
    "ferito": [
     "{A} dorme troppo vicino alla brace: ciuffo arrostito a puntino."
    ],
    "male": [
     "{A} arrostisce per tutto il vicinato fino all'alba: i marziani nascondono il razzo per avere il bis."
    ]
   }
  },
  "Alveare": {
   "tag": "r",
   "tempesta": {
    "ok": [
     "Fuori la sabbia, dentro il ronzio: {A} mette il miele sulle gallette e la tempesta passa dolce.",
     "Le api, chiuse dentro, ronzano in coro e {A} ci si addormenta sopra con un cucchiaio di miele."
    ],
    "perde": [
     "Con un colpo di vento l'alveare si apre: le api di {A} traslocano in un condotto e non tornano."
    ],
    "ferito": [
     "Durante la tempesta {A} infila il dito nell'alveare per assaggiare: dito gonfio come una salsiccia."
    ],
    "male": [
     "Durante la tempesta la regina delle api sceglie {A} per fare la guardia all'alveare, a vita: addio Terra."
    ]
   },
   "notte": {
    "ok": [
     "Le api si raggruppano e fanno calore: {A} dorme accanto all'alveare come vicino a una stufetta.",
     "Nella notte gelida un cucchiaio di miele e {A} si addormenta con le guance rosse."
    ],
    "perde": [
     "Di notte {A} lascia l'oblò socchiuso per dare aria: le api volano su Marte a cercare fiori."
    ],
    "ferito": [
     "Per scaldarsi {A} abbraccia l'alveare troppo forte: le api protestano e il naso diventa una ciliegia."
    ],
    "male": [
     "La regina delle api si addormenta in testa a {A}: per non svegliarla si resta fermi lì, altro che Terra."
    ]
   }
  },
  "Scorta di Vitamine": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Chiusi dentro dalla tempesta, {A} mastica una vitamina all'arancia e ha energia per fare il karaoke.",
     "{A} butta giù una vitamina della scorta: le pulizie della base finiscono in un lampo."
    ],
    "perde": [
     "Il barattolo cade dal tavolo nella polvere rossa: le vitamine di {A} finiscono tutte sotto la cucina."
    ],
    "ferito": [
     "{A} prende le vitamine come caramelle durante la tempesta: occhi spalancati tre notti."
    ],
    "male": [
     "Con tutte quelle vitamine {A} riordina la base, poi il cratere, poi Marte: per la Terra non c'è tempo."
    ]
   },
   "notte": {
    "ok": [
     "Notte gelida: {A} ingoia la vitamina del calore e fa le flessioni finché la finestra si appanna.",
     "Notte gelida: per ogni vitamina {A} fa dieci salti di gioia, e a forza di salti si scalda."
    ],
    "perde": [
     "Il freddo crepa il tappo e al mattino le vitamine di {A} sono una polvere gelata."
    ],
    "ferito": [
     "{A} ne prende una di troppo contro il freddo: guance rosse che pulsano come un semaforo."
    ],
    "male": [
     "Troppe vitamine: {A} non dorme per cinque notti, poi crolla di colpo. Il razzo parte, e non sente niente."
    ]
   }
  },
  "Cassa di Carote": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Nella tempesta {A} sgranocchia carote e trova al buio la leva della luce: applausi di tutta la base.",
     "Chiusi dentro, {A} e i vicini giocano a chi fa il crunch più forte: allegria assicurata."
    ],
    "perde": [
     "Il portellone si apre per la bufera e la cassa di {A} rotola fuori: carote piantate nella sabbia."
    ],
    "ferito": [
     "Dopo una settimana di carote {A} ha la pelle color tramonto marziano."
    ],
    "male": [
     "{A} pianta le carote rimaste nella sabbia della serra e non vuole partire prima di vederle spuntare."
    ]
   },
   "notte": {
    "ok": [
     "Nella notte gelida {A} cuoce una minestra di carote: calda, dolce e il naso ringrazia.",
     "{A} usa due carote calde come scaldamani tutta la notte, e a colazione se le mangia."
    ],
    "perde": [
     "Il gelo trasforma la cassa in un unico blocco arancione: {A} non ne stacca nemmeno una."
    ],
    "ferito": [
     "{A} morde una carota dura come il marmo per il gelo: un dente che fa male."
    ],
    "male": [
     "Di notte {A} intaglia nelle carote una banda intera e la dirige fino all'alba: il razzo parte."
    ]
   }
  },
  "Cassa di Tonno": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta non finisce: {A} apre una scatoletta al giorno e la base fa insalata di riso.",
     "Con le lattine di tonno {A} fa un muro antispiffero: la sabbia resta fuori e la casa al caldo."
    ],
    "perde": [
     "La tempesta fa crollare la pila di scatolette nel pozzetto: il tonno di {A} non esce più."
    ],
    "ferito": [
     "{A} apre tutte le scatolette con le dita per la fretta: cerotti da guinness."
    ],
    "male": [
     "Il profumo di tonno attira un gatto marziano: {A} lo sfama ogni giorno e non può più partire."
    ]
   },
   "notte": {
    "ok": [
     "{A} accende una lattina come candela: luce e calduccio, e una cena di lusso.",
     "Nella notte gelida {A} scalda il tonno sul motore del frigo: pasta calda al tonno e sorrisi."
    ],
    "perde": [
     "Il gelo gonfia le lattine che saltano come popcorn: il tonno di {A} finisce sul soffitto."
    ],
    "ferito": [
     "Per fare la guardia al tonno {A} dorme sopra le scatolette: la schiena resta stampata a cerchi."
    ],
    "male": [
     "{A} conta le scatolette ogni ora per paura dei ladri: ne manca una, e senza trovarla non si parte."
    ]
   }
  },
  "Pannocchie": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Chiusi dentro dalla tempesta, {A} fa scoppiare i chicchi: popcorn per tutti e serata cinema.",
     "La tempesta ulula e {A} arrostisce pannocchie, cantando canzoni da falò."
    ],
    "perde": [
     "Il vento sfonda la dispensa e le pannocchie di {A} spariscono nella nuvola di sabbia."
    ],
    "ferito": [
     "{A} rosicchia pannocchie dalla mattina alla sera: un chicco incastrato tra i denti da record."
    ],
    "male": [
     "{A} mura di pannocchie ogni spiffero, portellone compreso: mentre libera l'uscita, il razzo se ne va."
    ]
   },
   "notte": {
    "ok": [
     "Nella notte gelida {A} dorme su un materasso di foglie di pannocchia, caldo come un nido.",
     "{A} fa lessare le pannocchie e il vapore disgela il vetro: alba con vista e colazione."
    ],
    "perde": [
     "Di notte {A} butta le pannocchie nella stufa per scaldarsi: in un'ora ardono tutte."
    ],
    "ferito": [
     "{A} mette una pannocchia bollente sotto la maglia per scaldarsi: ombelico da peperone."
    ],
    "male": [
     "I popcorn scoppiano sul fornello tutta la notte e coprono la sveglia: {A} dorme e il razzo va."
    ]
   }
  },
  "Uova Fresche": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Fuori la sabbia, dentro la frittata: {A} la gira in aria e la base applaude il volo.",
     "La tempesta dura, e da un uovo tiepido in tasca a {A} esce un pulcino: tutti a fargli festa."
    ],
    "perde": [
     "Una scossa di bufera fa cadere il cartone: le uova di {A} diventano la mappa del pavimento."
    ],
    "ferito": [
     "{A} mangia sei uova sode di fila per la noia: un singhiozzo al tuorlo."
    ],
    "male": [
     "Dall'uovo in tasca esce un pulcino che chiama {A} «mamma»: ai pulcini il razzo fa paura, si resta."
    ]
   },
   "notte": {
    "ok": [
     "Notte gelida: {A} fa un uovo al tegamino e la padella scalda pure le mani.",
     "{A} mette le uova sode appena fatte nelle calze: calore e spuntino in una mossa."
    ],
    "perde": [
     "Il gelo crepa i gusci: al mattino le uova di {A} sono dieci ghiaccioli gialli."
    ],
    "ferito": [
     "{A} sbuccia l'uovo bollente al volo: polpastrelli a forma di palloncino."
    ],
    "male": [
     "{A} passa la notte a covare le uova: nessuna si schiude in tempo, e il nido non si abbandona."
    ]
   }
  },
  "Burro di Arachidi": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta dura a oltranza: {A} spalma burro di arachidi sulle gallette, sul pane e sulla noia.",
     "Uno spiffero soffia sabbia: {A} lo stucca col burro di arachidi e la base è a tenuta."
    ],
    "perde": [
     "Nel buio della tempesta {A} lecca l'ultimo cucchiaio per sbaglio: barattolo lucido."
    ],
    "ferito": [
     "{A} si mette in bocca un cucchiaio pieno: resta con la lingua incollata al palato."
    ],
    "male": [
     "Il barattolo si apre in tasca e incolla {A} alla poltrona per tutta la tempesta: il razzo parte senza."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scioglie burro di arachidi in acqua calda: ne esce una zuppa strana che scalda.",
     "{A} si sveglia gelando alle tre di notte: un cucchiaio di burro di arachidi e torna il calore."
    ],
    "perde": [
     "Il gelo pietrifica il burro e il cucchiaio di {A} si spezza dentro: barattolo da museo."
    ],
    "ferito": [
     "{A} scalda il barattolo sulla stufa e lecca subito: lingua scottata, parla solo con la zeta."
    ],
    "male": [
     "{A} si addormenta con la mano nel barattolo, che gela sul tavolo: al decollo è ancora lì a tirare."
    ]
   }
  },
  "Polenta": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta urla e {A} gira la polenta nel paiolo: la base mangia in piatti fumanti e felice.",
     "La polenta di {A} è così densa che chiude lo spiffero: la sabbia resta fuori, la cena dentro."
    ],
    "perde": [
     "{A} lascia il paiolo aperto nella bufera: un turbine di sabbia e la polenta è persa."
    ],
    "ferito": [
     "{A} mescola la polenta senza fermarsi per tre giorni: braccio destro da campione di braccio di ferro."
    ],
    "male": [
     "La polenta di {A} cade sul portellone del razzo e si indurisce: per scalpellarla ci vorrà un anno."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} serve la polenta calda con il burro: fuori cento sotto zero, dentro una baita.",
     "{A} si stende sul tagliere di polenta tiepida: il materasso più caldo di Marte."
    ],
    "perde": [
     "Il gelo trasforma la polenta di {A} in un lastrone: parte come una slitta e sparisce tra le dune."
    ],
    "ferito": [
     "{A} affonda il dito nella polenta bollente per assaggiare: cerotto e broncio."
    ],
    "male": [
     "{A} promette di non partire finché il paiolo di polenta non è vuoto. ¦ Era un paiolo molto grande."
    ]
   }
  },
  "Mucca da Latte": {
   "tag": "r",
   "tempesta": {
    "ok": [
     "La mucca al riparo fa latte per tutta la tempesta: {A} serve cappuccini a tutta la base.",
     "Con la tempesta {A} si accoccola contro la mucca, che muggisce la ninna nanna: che dormita."
    ],
    "perde": [
     "La tempesta spaventa la mucca, che sfonda la porta e galoppa dai marziani: a {A} resta il secchio."
    ],
    "ferito": [
     "{A} munge al buio durante la tempesta e la coda della mucca lascia un occhio gonfio e viola."
    ],
    "male": [
     "La mucca si incastra nel portellone durante la tempesta: {A} la consola e il razzo parte senza."
    ]
   },
   "notte": {
    "ok": [
     "Notte gelida: {A} dorme contro il fianco della mucca, che scalda meglio di una trapunta.",
     "La mucca fa latte caldo alle quattro del mattino e {A} beve ringraziando il cielo."
    ],
    "perde": [
     "Per il freddo la mucca si trasferisce nella base riscaldata dei marziani: {A} dice addio al latte."
    ],
    "ferito": [
     "La mucca si sdraia sui piedi di {A} per scaldarsi: piedi addormentati fino a mezzogiorno."
    ],
    "male": [
     "La mucca ha freddo e {A} le dà la tuta di volo: senza tuta, niente razzo."
    ]
   }
  },
  "Casco di Banane": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Chiusi dentro per la tempesta, {A} prepara banane al caramello: la base fa la fila col cucchiaino.",
     "{A} usa due banane come telefoni per chiamare i vicini: risate fino a fine tempesta."
    ],
    "perde": [
     "Il portellone si spalanca nella bufera e le banane di {A} volano tutte oltre il cratere."
    ],
    "ferito": [
     "{A} scivola sulla buccia che ha lasciato nel corridoio: coccige a forma di banana."
    ],
    "male": [
     "Il profumo di banana attira le scimmie dei marziani: tocca a {A} fare da babysitter, e non si parte."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} arrostisce banane sul fornello: dolci, calde, e il freddo sembra lontano.",
     "Le banane di {A} gelano e diventano gelati naturali: cena dolce sotto le coperte."
    ],
    "perde": [
     "Il gelo scurisce le banane fino al nero: {A} le guarda e butta l'intero casco."
    ],
    "ferito": [
     "{A} usa una banana gelata come telefono per scherzare: orecchio congelato."
    ],
    "male": [
     "I marziani offrono a {A} banane blu grosse come canoe: tanto buone che al razzo dice «no, grazie»."
    ]
   }
  },
  "Crostata Fatta in Casa": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta urla e {A} taglia la crostata a fette sottilissime: un momento felice ogni sera.",
     "Chiusi dentro, {A} scambia una fetta con tre vicini: tornano con caffè e compagnia."
    ],
    "perde": [
     "Il portellone sbatte per la bufera e la crostata di {A} si spiaccica sulla finestra: solo briciole."
    ],
    "ferito": [
     "{A} divora tutta la crostata nella bufera e si prende sul naso il bottone sparato dalla pancia."
    ],
    "male": [
     "{A} chiude la crostata in cassaforte, dimentica la combinazione e non parte senza averla aperta."
    ]
   },
   "notte": {
    "ok": [
     "Gelo di notte: al profumo della crostata di {A} arrivano i vicini, con le coperte in cambio di fette.",
     "{A} usa la teglia calda come scaldapiedi e la crostata come cena. Perfetto."
    ],
    "perde": [
     "Il gelo indurisce la crostata come un frisbee: cade e si spezza in mille pezzi ai piedi di {A}."
    ],
    "ferito": [
     "{A} azzanna la crostata gelata senza aspettare: dente che balla e marmellata nel naso."
    ],
    "male": [
     "{A} dà ai marziani l'ultima fetta per una coperta, ma il biglietto del razzo era dentro la crostata."
    ]
   }
  },
  "Cucina da Campo": {
   "tag": "r",
   "tempesta": {
    "ok": [
     "La tempesta imperversa: {A} monta la cucina da campo e serve pasta calda a mezza base.",
     "Chiusi dentro, {A} apre un angolo frittura: il profumo fa dimenticare la sabbia."
    ],
    "perde": [
     "Il fornello sbuffa troppo: scatta l'allarme e la schiuma sommerge la cucina di {A}."
    ],
    "ferito": [
     "{A} accende il fornello troppo in fretta per la fame: le sopracciglia restano arricciate."
    ],
    "male": [
     "La cucina di {A} fa tanta fuliggine che il motore del razzo si intasa: se ne riparla tra un anno."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} accende il fornello e prepara una minestra fumante: tutti si stringono attorno.",
     "La cucina da campo di {A} fa da stufa: la notte passa a raccontare storie al calduccio."
    ],
    "perde": [
     "Il gelo spezza il tubo del gas: la cucina di {A} non si accende più, neanche a supplicarla."
    ],
    "ferito": [
     "{A} prende la pentola senza presina: dita a salsicciotto."
    ],
    "male": [
     "{A} cucina per i vicini infreddoliti e la coda non finisce più: il razzo parte con la pentola sul fuoco."
    ]
   }
  },
  "Sale e Spezie": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta mette tristezza: due pizzichi di spezie di {A} nella solita zuppa, e pare un banchetto.",
     "Uno sbuffo di peperoncino e tutti ridono: {A} trasforma la tempesta in una festa piccante."
    ],
    "perde": [
     "Una raffica di vento rovescia il barattolo e le spezie di {A} si mescolano alla sabbia rossa."
    ],
    "ferito": [
     "Nella tempesta {A} annusa il pepe per passare il tempo: duecento starnuti, naso a peperone."
    ],
    "male": [
     "Il curry di {A} fa tanto fumo che il razzo non trova la base, fa due giri e se ne torna sulla Terra vuoto."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} fa un brodo speziato così piccante che si scalda anche la finestra.",
     "Un pizzico di peperoncino nella borraccia e {A} passa la notte gelida a sventolarsi."
    ],
    "perde": [
     "Il gelo crepa i vasetti e al mattino {A} trova le spezie sparse nel ghiaccio."
    ],
    "ferito": [
     "{A} si strofina il sale sul naso gelato per scaldarlo: rosso come un pomodoro."
    ],
    "male": [
     "{A} scambia il posto sul razzo con un marziano per una bustina di zafferano. Pare rarissimo."
    ]
   }
  },
  "Anguria": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta secca la gola a tutti: {A} affetta l'anguria e i vicini fanno la fila col piattino.",
     "Con la sabbia fuori, {A} fa la gara di sputo dei semi nel corridoio: la base ride un'ora."
    ],
    "perde": [
     "Il vento sbatte il portellone e l'anguria rotola fuori sulle dune: {A} saluta la palla verde."
    ],
    "ferito": [
     "{A} divora l'anguria in un solo pomeriggio di tempesta: corse al bagno e pancia tonda."
    ],
    "male": [
     "{A} si mette mezza anguria in testa e non viene più via: senza casco vero, niente razzo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo l'anguria diventa un sorbetto: {A} la mangia sotto le coperte come al luna park.",
     "{A} svuota la buccia, ci mette una candela e fa una lampada calda e profumata."
    ],
    "perde": [
     "L'anguria si congela e scoppia con un botto: {A} raccoglie pezzi di ghiaccio rosso dal soffitto."
    ],
    "ferito": [
     "{A} morde l'anguria ghiacciata: brividi e mal di testa a picco tutta la notte."
    ],
    "male": [
     "{A} difende l'anguria dai golosi tutta la notte e crolla all'alba: l'anguria è salva, il posto sul razzo no."
    ]
   }
  },
  "Ostriche": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Mentre fuori vola la sabbia, {A} organizza una cena elegante: ostriche, tovaglia e applausi.",
     "Dentro un'ostrica {A} trova una perla: per tutta la tempesta la ammira come una luna in miniatura."
    ],
    "perde": [
     "Il portellone si apre per la bufera e il secchio di ostriche di {A} vola sulle dune."
    ],
    "ferito": [
     "{A} apre le ostriche col dito per la fretta: un cerotto per ognuna."
    ],
    "male": [
     "Le ostriche di {A} avevano tre settimane: al momento del decollo la porta del bagno è ancora chiusa."
    ]
   },
   "notte": {
    "ok": [
     "Nella notte gelida {A} gratina le ostriche: caldo, sale, e un gusto da mare lontano.",
     "{A} apre un'ostrica ai vicini infreddoliti: odore di mare, un brindisi d'acqua e la notte vola."
    ],
    "perde": [
     "Il gelo chiude le valve per sempre: le ostriche di {A} non si aprono neanche con lo scalpello."
    ],
    "ferito": [
     "Un'ostrica si chiude sul naso di {A} che la annusava: naso rosso e grande."
    ],
    "male": [
     "{A} apre ostriche ai marziani, che prenotano ogni sera per dieci anni: sulla Terra ci va una cartolina."
    ]
   }
  },
  "Cestino di Fragole": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Chiusi dentro, {A} distribuisce una fragola a testa e la tempesta diventa primavera.",
     "{A} fa marmellata sul fornello mentre fuori fischia: la base profuma di festa."
    ],
    "perde": [
     "La tempesta fa tremare la base e le fragole di {A} saltano nel condotto dell'aria."
    ],
    "ferito": [
     "{A} mangia tutte le fragole aspettando la fine della tempesta: la pancia brontola come un vulcano."
    ],
    "male": [
     "{A} offre l'ultima fragola a un marziano: per loro è una proposta di matrimonio. Addio Terra, viva gli sposi!"
    ]
   },
   "notte": {
    "ok": [
     "Notte gelida: {A} fa una tisana di fragole fumante e il naso torna roseo.",
     "Le fragole, ghiacciate, sono caramelle: {A} le succhia sotto le coperte fino al mattino."
    ],
    "perde": [
     "Il gelo fa delle fragole dei sassolini rossi: {A} ci gioca a biglie e finiscono tutte nello scarico."
    ],
    "ferito": [
     "{A} si sdraia accanto al cestino per scaldare le fragole e al mattino ha il collo storto."
    ],
    "male": [
     "{A} mette le fragole sul motore caldo del razzo e la marmellata lo blocca: niente partenza."
    ]
   }
  },
  "Broccoli": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta trattiene tutti: {A} fa broccoli gratinati e anche il più schizzinoso fa il bis.",
     "Chiusi dentro, {A} fa una foresta di broccoli in miniatura coi pupazzetti: la base gioca."
    ],
    "perde": [
     "La bufera spalanca il frigo: i broccoli di {A} rotolano sotto il pavimento."
    ],
    "ferito": [
     "{A} mangia broccoli a ogni pasto per la tempesta: la pancia fa la banda del paese."
    ],
    "male": [
     "Il profumo di broccoli lessi fa evacuare la base: {A} resta a ventilare, e il razzo parte."
    ]
   },
   "notte": {
    "ok": [
     "Notte gelida: una zuppa di broccoli fumante e {A} si addormenta col naso caldo.",
     "{A} lessa i broccoli e il vapore appanna i vetri: la base sembra un bagno turco."
    ],
    "perde": [
     "Il gelo trasforma i broccoli in alberelli di ghiaccio: {A} non ne salva nemmeno uno."
    ],
    "ferito": [
     "{A} si abbraccia il sacchetto di broccoli congelati pensando fosse la borsa calda: brividi."
    ],
    "male": [
     "{A} mescola il minestrone fino all'alba: la ricetta dice «ancora due mesi», e le ricette si rispettano."
    ]
   }
  },
  "Castagne": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta fischia: {A} arrostisce castagne e la base sembra un paese d'autunno.",
     "Con le castagne {A} organizza il torneo di biglie in corridoio: nessuno si annoia più."
    ],
    "perde": [
     "Un colpo di vento apre la porta e le castagne di {A} rotolano fuori, fino all'orizzonte."
    ],
    "ferito": [
     "{A} sbuccia le castagne bollenti di fretta: dieci dita scottate e gonfie come salsicciotti."
    ],
    "male": [
     "{A} butta un sacco di castagne nella stufa del razzo: scoppiano tutte, si rompe e il volo salta."
    ]
   },
   "notte": {
    "ok": [
     "Notte fredda: {A} si mette due castagne calde in tasca e dorme come un ghiro.",
     "{A} fa caldarroste nel forno e il loro profumo scalda la base intera."
    ],
    "perde": [
     "Il gelo indurisce le castagne come sassi: {A} le butta e ne tiene solo il ricordo."
    ],
    "ferito": [
     "Una castagna non incisa scoppia nella stufa e {A} ha l'orecchio che fischia."
    ],
    "male": [
     "{A} si gioca a castagne pure il posto sul razzo e perde: sulla Terra ci va il vicino, con le bucce in tasca."
    ]
   }
  },
  "Pretzel": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta non smette: {A} spartisce i pretzel e il sale tiene viva la chiacchiera.",
     "{A} organizza il tiro agli anelli coi pretzel sulle antenne dei caschi: un campionato memorabile."
    ],
    "perde": [
     "{A} appende i pretzel fuori dal portellone come festoni: la bufera li strappa e li semina ovunque."
    ],
    "ferito": [
     "{A} mangia pretzel senza bere durante la tempesta: lingua come carta vetrata."
    ],
    "male": [
     "{A} incastra un pretzel nella serratura del portellone per prova: la porta non si apre più, niente razzo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda i pretzel sulla stufa: croccanti, salati, e un sorso di tè accanto.",
     "{A} si infila due pretzel al posto degli occhiali: i vicini ridono e la notte vola."
    ],
    "perde": [
     "Il gelo rende i pretzel fragili come vetro: il sacchetto di {A} è ormai solo sale e briciole."
    ],
    "ferito": [
     "{A} morde un pretzel gelato: un dente dolorante e la voce da topolino."
    ],
    "male": [
     "I marziani incoronano {A} con una collana di pretzel: chi ha la corona non può lasciare Marte. ¦ È la legge."
    ]
   }
  },
  "Kebab": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Con la tempesta fuori, {A} affetta il kebab e prepara piadine per tutti: festa grande.",
     "Il profumo del kebab di {A} riempie la base: nessuno pensa più alla sabbia."
    ],
    "perde": [
     "La tempesta stacca la corrente e lo spiedo si ferma: il kebab di {A} va a male e finisce nel riciclo."
    ],
    "ferito": [
     "{A} mette troppa salsa piccante per scacciare la noia: fiamme in bocca per due giorni."
    ],
    "male": [
     "Il profumo richiama i marziani, che vogliono il kebab di {A} ogni giorno: contratto di due anni."
    ]
   },
   "notte": {
    "ok": [
     "Nella notte gelida {A} scalda il kebab e lo mangia in tuta: caldo dalla testa agli scarponi.",
     "{A} dorme accanto allo spiedo acceso: un bel tepore, un buon profumo e lo spuntino a portata di mano."
    ],
    "perde": [
     "Di notte il kebab si congela e diventa una colonna di ghiaccio che {A} non riesce a tagliare."
    ],
    "ferito": [
     "{A} scalda il kebab troppo e lo azzanna: bocca scottata e voce da paperella."
    ],
    "male": [
     "{A} fa il turno di notte alla base vicina per pagare la salsa: al decollo lavora ancora."
    ]
   }
  },
  "Gamberetti": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta urla e {A} frigge gamberetti: la base si riempie di profumo di vacanza.",
     "{A} organizza la gara di chi sguscia più gamberetti: la bufera passa senza che se ne accorga nessuno."
    ],
    "perde": [
     "La bufera fa saltare la corrente del freezer: i gamberetti di {A} vanno tutti buttati."
    ],
    "ferito": [
     "{A} si punge con le zampette sgusciando in fretta: dita coi puntini rossi."
    ],
    "male": [
     "I gamberetti fritti piacciono tanto ai marziani che {A} firma un contratto da cuoco: niente volo."
    ]
   },
   "notte": {
    "ok": [
     "Notte gelida: {A} salta i gamberetti con l'aglio e il profumo fa passare il freddo.",
     "{A} mette i gamberetti caldi nella pasta e tutta la base fa la fila col piatto."
    ],
    "perde": [
     "Di notte i gamberetti di {A} diventano un iceberg: nemmeno il piccone ci riesce, addio cena."
    ],
    "ferito": [
     "{A} mangia un gamberetto bollente intero: la lingua si gonfia e ogni parola esce storta."
    ],
    "male": [
     "{A} scongela i gamberetti uno a uno col fiato, tutta la notte: ne mancano trecento, e il razzo ha fretta."
    ]
   }
  },
  "Muffin": {
   "tag": "",
   "tempesta": {
    "ok": [
     "{A} mette un muffin al centro del tavolo: tutti aspettano la fetta e la tempesta vola via.",
     "Chiusi dentro, {A} mette candeline su un muffin e festeggia un compleanno a caso."
    ],
    "perde": [
     "La tempesta fa oscillare la base e il muffin di {A} cade nel secchio del bucato."
    ],
    "ferito": [
     "{A} ingoia il muffin intero per l'ansia da sabbia: un singhiozzo al cioccolato."
    ],
    "male": [
     "{A} offre l'ultimo muffin al capo marziano, che assume al volo un nuovo pasticciere: addio Terra."
    ]
   },
   "notte": {
    "ok": [
     "Notte gelida: {A} scalda il muffin sul termosifone e il profumo è una coperta.",
     "{A} divide il muffin con un vicino che batte i denti: nasce l'amicizia del secolo."
    ],
    "perde": [
     "Il gelo fa diventare il muffin un sasso: {A} lo usa per fermare la porta, per sempre."
    ],
    "ferito": [
     "{A} azzanna il muffin gelato di notte: un dente che balla il valzer."
    ],
    "male": [
     "{A} dorme sopra il muffin nascosto nella tuta: la cerniera si incrosta e senza tuta non si parte."
    ]
   }
  },
  "Mango": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Fuori la sabbia, dentro il mango: {A} lo affetta e tutti sognano le spiagge.",
     "La tempesta annoia, {A} spalma polpa di mango sulla fronte come maschera: la base imita."
    ],
    "perde": [
     "Il mango di {A} rotola sotto il portellone nel trambusto della bufera e sparisce nella sabbia."
    ],
    "ferito": [
     "{A} mangia il mango con la buccia per non perdere nulla: labbra che prudono."
    ],
    "male": [
     "{A} pianta il nocciolo del mango in una pentola e non parte finché non vede il primo frutto."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda il mango alla piastra: dolce, caldo e un po' di estate.",
     "{A} strofina la buccia di mango sul naso gelato: profuma e la notte passa allegra."
    ],
    "perde": [
     "Il gelo fa il mango duro come pietra: {A} lo usa per giocare a bocce e lo perde."
    ],
    "ferito": [
     "{A} addenta il mango congelato senza aspettare: un dente resta dolorante per tutta la notte."
    ],
    "male": [
     "I marziani adorano il mango di {A} e vogliono coltivarlo: serve un giardiniere fisso, niente razzo."
    ]
   }
  },
  "Treccia d'Aglio": {
   "tag": "r",
   "tempesta": {
    "ok": [
     "La tempesta costringe dentro: {A} fa un sugo all'aglio da leccarsi i baffi e niente raffreddori.",
     "La porta fa spifferi: {A} li tappa con la treccia d'aglio e la sabbia resta fuori, con la puzza dentro."
    ],
    "perde": [
     "Il vento sfila la treccia dal gancio e la porta via: l'aglio di {A} è in orbita."
    ],
    "ferito": [
     "{A} mastica aglio crudo per passare il tempo: lingua in fiamme e lacrimoni a fontana."
    ],
    "male": [
     "I marziani vietano il razzo a chi sa d'aglio: {A} resta a profumare la base."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} fa una minestra d'aglio che scalda fino alle unghie: nessun brivido.",
     "{A} mette uno spicchio d'aglio sotto il naso di chi dorme nel gelo: tutti svegli, vivaci e caldi."
    ],
    "perde": [
     "Il gelo fa marcire gli spicchi e al mattino la treccia di {A} finisce tutta nel riciclo."
    ],
    "ferito": [
     "{A} si strofina l'aglio sul petto per scaldarsi: la pelle pizzica tutta la notte."
    ],
    "male": [
     "Il profumo d'aglio fa scappare il pilota del razzo, che parte da solo senza {A}."
    ]
   }
  },
  "Osso per il Brodo": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta dura: {A} mette l'osso in pentola e in tre ore c'è un brodo che resuscita il morale.",
     "Uno spiffero soffia sabbia: {A} ci infila l'osso come tappo, e il buco è chiuso."
    ],
    "perde": [
     "Il cane robot del vicino, in tempesta, ruba l'osso di {A} e lo seppellisce su Marte."
    ],
    "ferito": [
     "{A} succhia l'osso bollente per non perdere una goccia: labbra che fanno il broncio."
    ],
    "male": [
     "I marziani mettono l'osso in museo e cercano un custode per anni: {A} non sa dire di no."
    ]
   },
   "notte": {
    "ok": [
     "Notte gelida: {A} fa un brodo caldo e ne porta una scodella al vicino che batte i denti.",
     "{A} fa bollire l'osso e il profumo di nonna scalda la base intera."
    ],
    "perde": [
     "Il brodo si congela con l'osso dentro: il cubetto di {A} non si scioglie più."
    ],
    "ferito": [
     "{A} tira l'osso fuori dalla pentola a mani nude: polpastrelli rossi."
    ],
    "male": [
     "{A} fa sobbollire il brodo fino all'alba e il profumo addormenta chi doveva pilotare."
    ]
   }
  },
  "Camomilla": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta agita tutti: {A} prepara camomilla e la base si calma come in un asilo.",
     "{A} offre camomilla ai vicini: la sabbia fischia e tutti russano in coro."
    ],
    "perde": [
     "Il vento entra da una fessura e le bustine di camomilla di {A} volano in mille direzioni."
    ],
    "ferito": [
     "{A} beve sette tazze di camomilla, si addormenta in piedi e batte il naso contro il muro."
    ],
    "male": [
     "{A} beve otto tazze di camomilla durante la tempesta: si sveglia in splendida forma, tre anni dopo."
    ]
   },
   "notte": {
    "ok": [
     "Notte gelida: una tazza fumante di camomilla e {A} dorme come un angioletto al caldo.",
     "{A} riempie una borsa dell'acqua calda di camomilla: sogni profumati fino all'alba."
    ],
    "perde": [
     "La camomilla si congela nella bustina e {A} la trova dura come un sasso, inservibile."
    ],
    "ferito": [
     "{A} si scotta il naso nella tazza di camomilla: rosso come un faro."
    ],
    "male": [
     "La camomilla di {A} addormenta anche il pilota: il volo è rinviato alla prossima missione."
    ]
   }
  },
  "Melanzane Sott'Olio": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta stanca: {A} apre il barattolo di melanzane e fa bruschette per tutti, con le gallette.",
     "Chiusi dentro, {A} usa l'olio del barattolo per la porta che cigola: finalmente si dorme."
    ],
    "perde": [
     "Una scossa di vento fa cadere il barattolo: melanzane e olio di {A} sul pavimento, un disastro."
    ],
    "ferito": [
     "{A} mangia melanzane unte a volontà: scivola sull'olio e si fa il sedere blu."
    ],
    "male": [
     "L'olio di {A} finisce sul quadro comandi durante la tempesta: razzo scivoloso e rinviato."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} fa una bruschetta calda con melanzane: un pezzo di estate sotto le stelle.",
     "{A} scalda l'olio del barattolo e ci intinge il pane: calorie e sorrisi."
    ],
    "perde": [
     "Il gelo crea un blocco di olio bianco: {A} lo butta col barattolo intero."
    ],
    "ferito": [
     "{A} beve un sorso d'olio gelido per scaldarsi: mal di pancia che brontola tutta la notte."
    ],
    "male": [
     "Un marziano assaggia le melanzane di {A} e apre una scuola di cucina: chi insegna non può partire."
    ]
   }
  },
  "Arancini": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta ulula e {A} tira fuori gli arancini: festa siciliana a novanta milioni di chilometri.",
     "Chiusi dentro, {A} fa la gara di arancini coi vicini: la base applaude e si lecca le dita."
    ],
    "perde": [
     "Nella foga di spartire, gli arancini di {A} rotolano tutti sotto il generatore."
    ],
    "ferito": [
     "{A} mangia arancini senza sosta: pancia tonda come un arancino gigante."
    ],
    "male": [
     "Gli arancini di {A} sono così buoni che i marziani offrono un posto fisso da chef: resta."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda gli arancini: il ripieno fumante fa passare la notte come niente.",
     "{A} mette un arancino caldo nel guanto: mano calda e spuntino pronto."
    ],
    "perde": [
     "Il gelo stringe gli arancini in una palla di ghiaccio: {A} la prova, poi la butta nel riciclo."
    ],
    "ferito": [
     "{A} addenta un arancino rovente dentro: lingua color peperone."
    ],
    "male": [
     "I marziani adorano gli arancini di {A} e si prendono il razzo per friggere nei serbatoi: si resta qui."
    ]
   }
  },
  "Pastina con le Stelline": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta spaventa i più piccoli: {A} fa la pastina con le stelline e nessuno trema più.",
     "{A} fa la pastina e conta le stelline coi vicini: l'universo in un piatto e tutti ridono."
    ],
    "perde": [
     "Il sacchetto si apre nel trambusto della bufera: le stelline di {A} volano in ogni angolo."
    ],
    "ferito": [
     "{A} ingoia la pastina bollente senza soffiare: lingua in fiamme."
    ],
    "male": [
     "{A} si incanta a fare disegni con le stelline e quando alza la testa il razzo è già lontano."
    ]
   },
   "notte": {
    "ok": [
     "Notte gelida: {A} si fa la pastina calda e torna a sentirsi come a casa dalla mamma.",
     "{A} prepara pastina col formaggino: tutti in pigiama attorno al pentolino."
    ],
    "perde": [
     "Il gelo crea un blocco stellato: {A} non riesce a staccarlo dalla pentola."
    ],
    "ferito": [
     "{A} rovescia la pastina bollente nella ciabatta: piede rosso e una stellina tra le dita."
    ],
    "male": [
     "{A} soffia sulla pastina un cucchiaino alla volta per non scottarsi: finisce a razzo partito."
    ]
   }
  },
  "Pasta Scotta": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La pasta di {A} è una colla perfetta: con un mestolo sigilla lo spiffero e la tempesta resta fuori.",
     "Chiusi dentro, {A} modella la pasta scotta in pupazzi: i vicini vengono a vederli e ridono."
    ],
    "perde": [
     "Nella tempesta {A} dimentica la pentola: la pasta si fonde col fondo e va buttata insieme."
    ],
    "ferito": [
     "{A} mangia pasta molla tre giorni di fila: stomaco pesante come un mattone."
    ],
    "male": [
     "La pasta incolla la porta della base: {A} finisce di staccarla a primavera, quando il razzo è già sulla Terra."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida: {A} si fa un cuscino di pasta calda, morbido come un sogno.",
     "{A} stende la pasta scotta sul pavimento per non sentire il gelo: un tappeto tiepido fino all'alba."
    ],
    "perde": [
     "Il gelo trasforma pasta e pentola in un blocco solo: {A} lo usa come fermaporta."
    ],
    "ferito": [
     "{A} si mette la pasta bollente sulla pancia per scaldarsi: segni rossi a forma di spaghetti."
    ],
    "male": [
     "{A} rifà la pasta perché è scotta, poi ancora, e ancora: l'equipaggio, a digiuno, decolla e cena a casa."
    ]
   }
  },
  "Una Patatina": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Nella tempesta {A} gioca a chi fa durare di più l'unica patatina: cinque ore di suspense.",
     "{A} mostra la patatina ai vicini come un gioiello: tutti la ammirano e la bufera passa."
    ],
    "perde": [
     "Un soffio di vento da uno spiffero porta via la patatina di {A}: un attimo di silenzio."
    ],
    "ferito": [
     "{A} scuote il sacchetto per cercarne un'altra: il sale vola e gli occhi pizzicano."
    ],
    "male": [
     "{A} fonda un culto della patatina superstite e la custodisce in una teca: non si parte."
    ]
   },
   "notte": {
    "ok": [
     "Notte gelida: {A} annusa la patatina e sogna una friggitoria: pancia e cuore al caldo.",
     "{A} scalda l'unica patatina sulla lampada e la mangia a morsi microscopici: deliziosa."
    ],
    "perde": [
     "Il gelo rende la patatina così fragile che si sbriciola in polvere tra le dita di {A}."
    ],
    "ferito": [
     "{A} morde la patatina di traverso e una scheggia resta in gola: tosse comica."
    ],
    "male": [
     "{A} fa la guardia all'ultima patatina e non apre a nessuno: nemmeno a chi bussa per dire che si parte."
    ]
   }
  },
  "Pizza con l'Ananas": {
   "tag": "r",
   "tempesta": {
    "ok": [
     "La tempesta non finisce mai e {A} serve pizza con l'ananas: litigano tutti e le ore volano.",
     "{A} mette la pizza in mezzo: chi è pro e chi contro, ore di dibattito e la sabbia è dimenticata."
    ],
    "perde": [
     "Un vicino, indignato dall'ananas, butta la pizza di {A} nell'inceneritore."
    ],
    "ferito": [
     "{A} mangia fette di ananas una dopo l'altra: bocca che pizzica come un riccio."
    ],
    "male": [
     "{A} difende la pizza con l'ananas al comizio dei marziani: il dibattito dura anni."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scalda la pizza: l'ananas sembra estate e un marziano fa il bis.",
     "{A} usa la pizza calda come coperta per le ginocchia: ananas compreso."
    ],
    "perde": [
     "Il gelo salda la pizza al tavolo: {A} tira, la sbriciola in cento pezzi e l'ananas finisce nel tombino."
    ],
    "ferito": [
     "{A} morde l'ananas ghiacciato: denti che fischiano come una teiera."
    ],
    "male": [
     "{A} difende tutta la notte l'ananas sulla pizza: l'equipaggio, offeso, parte con una margherita."
    ]
   }
  },
  "Zuppa Fredda": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta fischia e la zuppa fredda di {A} diventa gazpacho di moda: la base brinda.",
     "Chiusi dentro, {A} inventa mille modi di condire la zuppa fredda: la base assaggia, bendata, e vota."
    ],
    "perde": [
     "Il portellone sbatte per la bufera e la zuppa di {A} si rovescia sul pavimento."
    ],
    "ferito": [
     "La zuppa gelata, bevuta d'un fiato, regala a {A} un mal di testa da sorbetto."
    ],
    "male": [
     "{A} svuota la pentola di zuppa nel lavandino e intasa tutta la base: tre mesi di secchi e niente Terra."
    ]
   },
   "notte": {
    "ok": [
     "{A} scalda la zuppa sulla stufa e ci mette accanto pure i piedi: cena e termosifone insieme.",
     "La zuppa sul davanzale gela e diventa un gelato salato: {A} lo offre e la base ride."
    ],
    "perde": [
     "Il gelo fa della zuppa un disco di ghiaccio: {A} ci può giocare a hockey, non più cenare."
    ],
    "ferito": [
     "A mezzanotte la zuppa fredda fa battere i denti a {A}: voce tremolante fino all'alba."
    ],
    "male": [
     "Il microonde è rotto e {A} aspetta lì davanti che la cena si scaldi. ¦ Tra un paio d'anni passa il tecnico."
    ]
   }
  },
  "Cicoria Amara": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La cicoria di {A} è così amara che chiunque la assaggia ride per la smorfia: tempesta allegra.",
     "Chiusi dentro, {A} fa la gara di smorfie con la cicoria: vincono tutti e nessuno si annoia."
    ],
    "perde": [
     "Il vento della tempesta spalanca il portellone e la cicoria di {A} vola via come un aquilone."
    ],
    "ferito": [
     "{A} mangia cicoria a colazione, pranzo e cena: la faccia resta storta tutta la settimana."
    ],
    "male": [
     "La cicoria fa così bene che {A} apre un'erboristeria alla base e rinuncia al biglietto."
    ]
   },
   "notte": {
    "ok": [
     "Notte fredda: {A} beve l'acqua amara della cicoria e il brivido, spaventato, se ne va.",
     "Il minestrone di cicoria di {A} è così amaro che tutti saltano dalla sedia e si scaldano."
    ],
    "perde": [
     "Il gelo trasforma la cicoria di {A} in erba di vetro: al primo tocco va in briciole."
    ],
    "ferito": [
     "{A} si mette la cicoria sulla fronte contro il freddo: ora è verde e prude."
    ],
    "male": [
     "{A} non parte finché la cicoria non diventa dolce: la cicoria, da che mondo è mondo, resta amara."
    ]
   }
  },
  "Cannuccia Senza Succo": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Con la cannuccia {A} soffia bolle di sapone in corridoio: la tempesta sembra una festa.",
     "Uno spiffero fischia e {A} ci infila la cannuccia con un tappo di carta: silenzio e niente sabbia."
    ],
    "perde": [
     "{A} prova a usare la cannuccia per liberare lo scarico nella tempesta e il risucchio la inghiotte."
    ],
    "ferito": [
     "{A} succhia la cannuccia vuota per ore: guance da rana."
    ],
    "male": [
     "{A} usa la cannuccia per soffiare sabbia dal motore del razzo: ci vorranno secoli."
    ]
   },
   "notte": {
    "ok": [
     "Notte fredda: {A} soffia dentro la cannuccia nelle mani e le scalda per bene.",
     "{A} beve un brodo caldo di un vicino con la cannuccia: calore, amicizia e zero sprechi."
    ],
    "perde": [
     "Il gelo la rende fragile: nella notte la cannuccia di {A} si spezza in tre."
    ],
    "ferito": [
     "{A} lascia la cannuccia in bocca al gelo: resta attaccata alla lingua."
    ],
    "male": [
     "{A} vuole liberare il razzo dal ghiaccio soffiando nella cannuccia: finirà fra trent'anni."
    ]
   }
  },
  "Crosta del Formaggio": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta ulula e {A} rosicchia la crosta di formaggio per ore: un passatempo perfetto.",
     "{A} fa sciogliere la crosta nella padella: un profumo di casa e i vicini corrono col pane."
    ],
    "perde": [
     "Un topolino marziano, spinto dalla tempesta, ruba la crosta di {A} e scappa a gambe levate."
    ],
    "ferito": [
     "{A} mastica la crosta per tre giorni: mascella che scricchiola."
    ],
    "male": [
     "Il topolino marziano nomina {A} fornitore di croste: contratto firmato, per ora niente Terra."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida: la crosta fumante scalda e {A} sogna una fonduta.",
     "{A} mette la crosta in cima al brodo caldo: notte salata e felice."
    ],
    "perde": [
     "Il gelo indurisce la crosta: {A} la usa per bloccare la finestra e non la riprende."
    ],
    "ferito": [
     "{A} addenta al buio una crosta dura come un sasso: un dente scheggiato."
    ],
    "male": [
     "Un marziano vende a {A} una forma di formaggio grande come una luna: costa un biglietto per la Terra."
    ]
   }
  },
  "Sacchetto di Briciole": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta dura: {A} sparge briciole sul davanzale e un piccolo marziano viene a fare amicizia.",
     "Con le briciole pressate {A} fa una torta per tutta la base: bruttina, ma sparisce in un minuto."
    ],
    "perde": [
     "Il vento entra da una fessura e il sacchetto di {A} si svuota in un turbine dorato."
    ],
    "ferito": [
     "{A} inala una briciola mentre ride: tosse per tutta la tempesta."
    ],
    "male": [
     "Le briciole attirano le formiche marziane, che affidano la loro dispensa a {A}: niente razzo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} mette le briciole in un brodo caldo: ne esce una zuppetta che consola.",
     "{A} tosta le briciole sulla stufa: profumo di panettiere e il freddo si arrende."
    ],
    "perde": [
     "Di notte un topolino marziano svuota il sacchetto di {A} e lascia un biglietto di ringraziamento."
    ],
    "ferito": [
     "{A} dorme sul sacchetto di briciole per tenerle al caldo: la schiena pizzica."
    ],
    "male": [
     "{A} divide le briciole in razioni per farle durare: i conti dicono undici anni su Marte, e così sia."
    ]
   }
  },
  "Liquirizia": {
   "tag": "",
   "tempesta": {
    "ok": [
     "{A} intreccia rotelle di liquirizia a mo' di corda e i vicini giocano a tiro alla fune in corridoio.",
     "La tempesta passa a colpi di liquirizia: {A} ha la lingua nera e tutti ridono."
    ],
    "perde": [
     "{A} annoda la liquirizia alla porta per tappare lo spiffero: la sabbia se la porta via."
    ],
    "ferito": [
     "{A} mastica troppa liquirizia: bocca nera e singhiozzo al gusto anice."
    ],
    "male": [
     "{A} ripara un cavo del razzo con la liquirizia: al lancio il cavo molla e il razzo resta a terra."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scioglie la liquirizia in acqua calda: la tisana nera scalda fino alle ginocchia.",
     "{A} ciuccia una rotella di liquirizia sotto le coperte: il gelo resta fuori e il sorriso è nero."
    ],
    "perde": [
     "Il gelo indurisce la rotella: al primo morso di {A} si frantuma in mille schegge, giù per le fessure."
    ],
    "ferito": [
     "{A} si addormenta col naso sulla rotella di liquirizia, che si incolla: baffi neri per giorni."
    ],
    "male": [
     "{A} segna la strada nel gelo con la liquirizia, poi se la mangia: il razzo per la Terra non si ritrova più."
    ]
   }
  },
  "Semi di Girasole": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta non finisce: {A} sgranocchia semi e la base gioca a lanciarne i gusci nel cestino.",
     "{A} pianta un seme sotto la lampada: al terzo giorno di bufera spunta un germoglio e tutti esultano."
    ],
    "perde": [
     "Il portellone si spalanca per la bufera e il sacchetto di {A} semina girasoli per tutto Marte."
    ],
    "ferito": [
     "{A} apre i semi coi denti per ore: labbra gonfie di sale."
    ],
    "male": [
     "{A} non parte finché non vede fiorire il suo girasole, che su Marte ci mette anni."
    ]
   },
   "notte": {
    "ok": [
     "Notte gelida: {A} tosta i semi nel padellino e la base profuma di bar di paese.",
     "{A} si tiene i semi caldi nel guanto: mano tiepida e spuntino sempre pronto."
    ],
    "perde": [
     "Il gelo inzuppa di brina il sacchetto: i semi di {A} diventano una poltiglia da buttare."
    ],
    "ferito": [
     "{A} annusa i semi tostati troppo da vicino e uno salta nel naso: fischia a ogni respiro."
    ],
    "male": [
     "{A} sguscia semi tutta la notte e una montagna di gusci blocca la porta: il razzo non aspetta."
    ]
   }
  },
  "Pane Duro": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta apre una fessura: {A} la tappa col pane duro come un mattone, e funziona.",
     "Chiusi dentro, {A} fa il pancotto col pane raffermo e si scopre che è una delizia."
    ],
    "perde": [
     "{A} lancia il pane al topolino marziano sulla porta: il topolino lo prende al volo e se lo porta via."
    ],
    "ferito": [
     "{A} morde il pane duro in tempesta: un dente in bilico."
    ],
    "male": [
     "{A} incastra il pane duro nella porta per gli spifferi: non si sfila più, e il razzo è dall'altra parte."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida: {A} scalda il pane sulla stufa, lo strofina d'olio e dorme di gusto.",
     "{A} mette il pane bollente sotto le coperte come mattone del nonno: caldo tutta notte."
    ],
    "perde": [
     "Il gelo spacca il pane in briciole finissime: l'aspirapolvere della base se le mangia e {A} sospira."
    ],
    "ferito": [
     "{A} si siede per sbaglio sul pane bollente: ora dorme in piedi."
    ],
    "male": [
     "{A} intinge il pane duro nel brodo e aspetta che si ammorbidisca. Per la Terra se ne parla tra tre anni."
    ]
   }
  },
  "Mazzetto di Prezzemolo": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Il prezzemolo di {A} rende buono pure il rancio della base: la tempesta ha finalmente un sapore.",
     "{A} trapianta il prezzemolo in un bicchiere e la base guarda crescere le foglie per passare il tempo."
    ],
    "perde": [
     "La bufera strappa il prezzemolo di mano a {A}: foglie verdi che spariscono nella sabbia rossa."
    ],
    "ferito": [
     "{A} mangia prezzemolo per pulirsi il fiato: un filo resta tra i denti per tre giorni."
    ],
    "male": [
     "I marziani vogliono un coltivatore di prezzemolo a tempo pieno: {A} firma e saluta il razzo."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} fa un brodo col prezzemolo: un profumo verde e caldo che consola.",
     "{A} infila il mazzetto nel colletto: il profumo di primavera fa dimenticare il freddo."
    ],
    "perde": [
     "Il gelo brucia il prezzemolo: al mattino {A} trova una statuina nera che si sbriciola."
    ],
    "ferito": [
     "{A} si mette il prezzemolo sugli occhi gelati per riposare: prurito fino a colazione."
    ],
    "male": [
     "{A} sveglia il prezzemolo ogni ora per non farlo gelare: di giorno dorme, e il razzo parte di giorno."
    ]
   }
  },
  "Torsolo di Mela": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta fischia: {A} pianta il torsolo in una tazza e la base fa il tifo per la prima foglia.",
     "{A} usa il torsolo come palla in corridoio: un campionato di rigori per passare il tempo."
    ],
    "perde": [
     "Il torsolo di {A} rotola nel condotto dell'aria, spinto da un soffio di bufera."
    ],
    "ferito": [
     "{A} succhia il torsolo fino al picciolo e lo manda di traverso: singhiozzo da mela."
    ],
    "male": [
     "Nella tazza il torsolo mette una foglia: {A} decide di aspettare il melo, serviranno anni."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} mette il torsolo nella tisana: un profumo di mela che scalda il cuore.",
     "{A} mostra il torsolo a un marziano: non l'ha mai visto, in cambio porta una coperta."
    ],
    "perde": [
     "Il gelo trasforma il torsolo in ghiacciolo: {A} lo lecca e si sbriciola."
    ],
    "ferito": [
     "{A} si attacca il torsolo gelato alle labbra: non riesce a dire «mela»."
    ],
    "male": [
     "{A} veglia il torsolo perché non geli, gli canta una canzone: il razzo parte al ritornello."
    ]
   }
  },
  "Yogurt Esploso": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Lo yogurt di {A} ha coperto il muro: nella tempesta diventa un quadro astratto da ammirare.",
     "{A} raccoglie lo yogurt col cucchiaio e ne fa maschere di bellezza: tutta la base è bianca e felice."
    ],
    "perde": [
     "{A} raschia via lo yogurt con la spatola, ma la sabbia ci si attacca: finisce tutto nel secchio."
    ],
    "ferito": [
     "{A} lecca lo yogurt dal soffitto in piedi su una sedia, che si ribalta: sedere viola."
    ],
    "male": [
     "Lo yogurt cola nei comandi del razzo e li manda in tilt: la partenza salta e {A} resta a raschiare."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo lo yogurt appiccicato al muro si fa gelato: {A} lo stacca e festeggia.",
     "{A} scalda i resti dello yogurt e fa una salsina per le gallette: cena di lusso."
    ],
    "perde": [
     "Il gelo indurisce lo yogurt sul soffitto: {A} ci prova con la scopa, ma ormai fa parte dell'intonaco."
    ],
    "ferito": [
     "Lo yogurt ghiacciato finisce nel ciuffo di {A}: una cresta bianca che non si piega."
    ],
    "male": [
     "{A} promette di ripulire tutto lo yogurt prima del decollo: ne trova ancora quando il razzo è via."
    ]
   }
  },
  "Gelato Sciolto": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta blocca tutti: {A} versa il gelato sciolto nei bicchieri, ed è un frullato per la base.",
     "{A} offre la pozza di gelato come salsa sui biscotti: un successo da bufera."
    ],
    "perde": [
     "Il barattolo si rovescia nel tremolio della bufera: il gelato di {A} è sul soffitto."
    ],
    "ferito": [
     "{A} beve tutto il gelato d'un fiato: pancia che gorgoglia per la tempesta intera."
    ],
    "male": [
     "La pozza di gelato allaga il quadro elettrico del razzo: {A} fa la pulizia e il volo salta."
    ]
   },
   "notte": {
    "ok": [
     "La notte è gelida: il gelato di {A} torna bello sodo, finalmente, e si mangia sotto il plaid.",
     "{A} scalda il gelato in una tazza: una cioccolata alla crema che fa sorridere."
    ],
    "perde": [
     "Il gelo salda il barattolo al pavimento con tutto il gelato dentro: {A} tira, tira e ci rinuncia."
    ],
    "ferito": [
     "{A} mangia il gelato ricongelato in tuta: brividi e naso blu."
    ],
    "male": [
     "I marziani scoprono il gelato di {A}: fila fino al cratere, gelateria, e il biglietto per la Terra fa da cono."
    ]
   }
  },
  "Candeline della Torta": {
   "tag": "",
   "tempesta": {
    "ok": [
     "Nel buio della bufera {A} accende le candeline: tutti cantano «tanti auguri» a turno.",
     "{A} festeggia il compleanno di un marziano con le candeline: nasce una bella amicizia."
    ],
    "perde": [
     "{A} accende le candeline tutte assieme per scaldarsi: in un minuto restano mozziconi."
    ],
    "ferito": [
     "{A} soffia sulle candeline troppo forte e si ritrova la cera calda sul naso."
    ],
    "male": [
     "{A} soffia sulle candeline e chiede di restare su Marte: desiderio esaudito, per sempre."
    ]
   },
   "notte": {
    "ok": [
     "Notte gelida: {A} accende le candeline sotto le mani: piccole fiammelle e dita calde.",
     "Con le candeline {A} trasforma la solita cena in un ristorante di lusso: i vicini vogliono un tavolo."
    ],
    "perde": [
     "{A} scioglie il ghiaccio dell'oblò con tutte le candeline: ora si vede fuori, ma sono finite."
    ],
    "ferito": [
     "{A} si scalda le dita su una candelina: un ditone rosso come una ciliegia."
    ],
    "male": [
     "{A} veglia le candeline accese contro il gelo e all'alba crolla sulla torta: il razzo parte alle otto."
    ]
   }
  },
  "Monete di Cioccolato": {
   "tag": "",
   "tempesta": {
    "ok": [
     "La tempesta dura a oltranza: {A} organizza la tombola con le monete di cioccolato e tutti esultano.",
     "{A} paga in monete di cioccolato il turno in bagno e la coda si addolcisce: tutti fanno largo."
    ],
    "perde": [
     "{A} scommette le monete a carte coi vicini durante la bufera e perde fino all'ultima."
    ],
    "ferito": [
     "{A} morde una moneta per vedere se è vera e mastica la stagnola: brividi ai denti per ore."
    ],
    "male": [
     "I marziani scambiano le monete per soldi veri e danno a {A} la fascia da sindaco: quattro anni."
    ]
   },
   "notte": {
    "ok": [
     "Nel gelo {A} scioglie le monete nel latte caldo: una cioccolata che risveglia le dita.",
     "{A} stacca la stagnola e riempie i guanti di cioccolato tiepido: mani al caldo e al dolce."
    ],
    "perde": [
     "{A} lascia le monete sul termosifone per la notte: al mattino sono una pozza marrone sul pavimento."
    ],
    "ferito": [
     "{A} mangia le monete con tutta la stagnola: un fischio ogni volta che parla."
    ],
    "male": [
     "{A} paga il posto sul razzo in monete di cioccolato: il pilota le scarta, le mangia e parte senza."
    ]
   }
  },
  "Ruota di Scorta": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è incastrato: {A} ci tira contro la ruota di scorta, che rimbalza, e quello si spalanca.",
     "Il razzo dondola sulla sabbia: {A} ficca la ruota di scorta sotto il lato basso e il dondolio finisce."
    ],
    "perde": [
     "La ruota di scorta di {A} rotola fuori dal portellone, prende la discesa e nessuno la rivede."
    ],
    "ferito": [
     "La ruota di scorta scivola dalle valigie sul piede di {A}: per un po' si va a saltelli."
    ]
   },
   "rover": {
    "ok": [
     "Gomma a terra in mezzo al nulla: {A} monta la ruota di scorta e riparte prima che il tè si freddi.",
     "La ruota del rover affonda: {A} ci stende davanti quella di scorta, il rover ci sale sopra ed è fuori."
    ],
    "perde": [
     "{A} appoggia la ruota di scorta su una duna per prendere il cric: parte da sola verso l'orizzonte."
    ],
    "ferito": [
     "Stringendo i bulloni della ruota di scorta, {A} si blocca a forma di squadra: che mal di schiena."
    ],
    "male": [
     "La ruota di scorta è sgonfia pure lei: {A} aspetta il carro attrezzi nel deserto. Arriva fra sei anni."
    ]
   }
  },
  "Gru Pieghevole": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo è piantato storto: {A} apre la gru pieghevole e lo rimette in piedi come un birillo.",
     "Valigie sparse per tutto il cratere: con la gru pieghevole {A} le pesca una a una e le impila."
    ],
    "perde": [
     "{A} tiene aperto il portellone con la gru pieghevole: quello si richiude e la riduce a una fisarmonica."
    ],
    "ferito": [
     "{A} si arrampica sulla gru pieghevole per vedere il buco nello scafo: si chiude a libro, ahia il sedere."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è nella buca: la gru pieghevole solleva il rover e {A} lo appoggia sulla sabbia dura.",
     "Il motore è muto: {A} alza il muso del rover con la gru, libera il tubo sotto e si riparte."
    ],
    "perde": [
     "{A} usa la gru pieghevole come cric: si piega tutta su se stessa e non si riapre più."
    ],
    "ferito": [
     "Il gancio della gru dondola mentre {A} aggiusta il rover: colpo sul casco, orecchie che ronzano."
    ],
    "male": [
     "La gru si inceppa col rover per aria: {A} resta lì sotto a fare la guardia fino alla prossima missione."
    ]
   }
  },
  "Laser di Precisione": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è incastrato: {A} col laser taglia solo il chiavistello, preciso come un chirurgo.",
     "Sul buco nello scafo {A} salda una toppa col laser e ci incide pure un cuoricino. ¦ Riparato con stile."
    ],
    "perde": [
     "Le valigie sono incastrate: {A} spara il laser al massimo per liberarle e il laser si fonde a ricciolo."
    ],
    "ferito": [
     "{A} prova il laser, il raggio rimbalza sul portellone lucido e taglia mezzo ciuffo."
    ]
   },
   "rover": {
    "ok": [
     "Un sasso blocca la ruota del rover: col laser {A} lo taglia a fette e si riparte.",
     "Un filo del motore si è staccato: {A} lo risalda col laser in un puntino e il rover fa le fusa."
    ],
    "perde": [
     "Ruota tra i sassi: {A} li taglia col laser, il rover esce ma il laser si fonde come un gelato."
    ],
    "ferito": [
     "{A} guarda il puntino del laser mentre ripara il rover: ora vede pallini rossi dappertutto."
    ],
    "male": [
     "{A} incide col laser il proprio ritratto su una roccia: viene benissimo, e resta lassù a farne altri cento."
    ]
   }
  },
  "Estintore": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "Il motore del razzo fuma dopo l'atterraggio: {A} spruzza l'estintore e salva tutte le valigie.",
     "Il portellone è incollato dal caldo: {A} lo raffredda con l'estintore e si apre con un sospiro."
    ],
    "perde": [
     "{A} spruzza l'estintore intero nel buco dello scafo: spiffero finito, bombola pure."
    ],
    "ferito": [
     "L'estintore parte al contrario mentre {A} scende: faccia da pupazzo di neve e starnuti a catena."
    ]
   },
   "rover": {
    "ok": [
     "Il motore del rover scotta e si ferma: {A} lo raffredda con l'estintore e quello riparte.",
     "Il rover è piantato: {A} punta l'estintore indietro, parte un soffio e il rover schizza fuori."
    ],
    "perde": [
     "{A} usa l'estintore per soffiare via la sabbia dalla ruota: esce l'ultimo sbuffo e la bombola è finita."
    ],
    "ferito": [
     "L'estintore scappa di mano e gira come una trottola: {A} lo rincorre e resta con la testa che gira."
    ],
    "male": [
     "{A} sommerge il rover di schiuma, non trova più il volante e resta lì fino alla prossima missione."
    ]
   }
  },
  "Airbag Gigante": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "Il portellone è troppo in alto: {A} gonfia l'airbag sotto e si tuffa come al luna park.",
     "Il razzo sta per piegarsi su un fianco: {A} apre l'airbag gigante e il razzo si appisola sul morbido."
    ],
    "perde": [
     "L'airbag di {A} si gonfia dentro il buco dello scafo: tappa benissimo, ma di lì non esce più."
    ],
    "ferito": [
     "{A} inciampa nelle valigie e preme il bottone dell'airbag: botto, e il naso diventa un peperone."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è insabbiato: {A} gonfia l'airbag sotto la pancia, il rover si solleva e scappa fuori.",
     "Il motore tace in cima alla duna: {A} gonfia l'airbag sul muso, spinge, e si scende rimbalzando a casa."
    ],
    "perde": [
     "{A} gonfia l'airbag sotto il rover per tirarlo su dalla buca: il rover esce, l'airbag scoppia."
    ],
    "ferito": [
     "L'airbag parte proprio sotto la ruota dove lavora {A}: volo di tre metri e singhiozzo fino a cena."
    ],
    "male": [
     "L'airbag si gonfia in cabina e non si sgonfia più: {A} aspetta lì sotto fino alla prossima missione."
    ]
   }
  },
  "Carrucola": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone pesa una tonnellata: {A} monta la carrucola e lo tira su con due dita.",
     "Le valigie sono in fondo a una buca: {A} appende la carrucola a una roccia e risalgono tutte."
    ],
    "perde": [
     "{A} usa la carrucola per raddrizzare il razzo storto: la rotella si spacca e schizza via."
    ],
    "ferito": [
     "La corda della carrucola scorre veloce e brucia i guanti di {A}: mani bollenti fino a sera."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è in fondo a un fosso: {A} monta la carrucola e lo tira fuori senza sudare.",
     "La ruota si è incastrata tra due sassi: con la carrucola {A} alza il rover quel tanto che basta."
    ],
    "perde": [
     "{A} aggancia la carrucola a un masso per trainare il rover: il masso rotola e se la prende."
    ],
    "ferito": [
     "{A} si appende alla corda della carrucola per far peso: un volo in aria e un singhiozzo da record."
    ],
    "male": [
     "{A} issa il rover in cima a una rupe con la carrucola e non sa più tirarlo giù: addio razzo."
    ]
   }
  },
  "Escavatore": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "{A} scava con l'escavatore dal lato giusto, e il razzo piantato storto si raddrizza come un fuso.",
     "Le valigie sono volate ovunque: {A} le raccoglie tutte nella benna e le scarica davanti alla base."
    ],
    "perde": [
     "L'escavatore di {A} scende dalla stiva storta, affonda in una buca e sparisce fino all'ultima leva."
    ],
    "ferito": [
     "Il portellone forzato con l'escavatore rimbalza sul naso di {A}: rosso come un peperone."
    ]
   },
   "rover": {
    "ok": [
     "La ruota del rover è sepolta: {A} arriva con l'escavatore, due palate, e il rover è libero.",
     "Il rover non parte: {A} lo carica nella benna dell'escavatore e lo riporta alla base come un bebè."
    ],
    "perde": [
     "Scavando intorno al rover, {A} apre una grotta: l'escavatore ci cade dentro e saluta con la benna."
    ],
    "ferito": [
     "L'escavatore sobbalza come un toro meccanico: {A} scende con le gambe a parentesi."
    ],
    "male": [
     "Una città sepolta sotto il rover! {A} accende l'escavatore: trent'anni di scavi, e ciao Terra."
    ]
   }
  },
  "Binocolo": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Col razzo storto non si trova la base: {A} la scova col binocolo, proprio dietro una duna.",
     "Le valigie sono sparse ovunque: {A} le conta col binocolo e nessuna resta nel deserto."
    ],
    "perde": [
     "Il binocolo di {A} scivola nel buco dello scafo, dove ora guarda solo il buio."
    ],
    "ferito": [
     "{A} scende guardando nel binocolo, il gradino è più vicino di quanto sembra: caviglia gonfia."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è fermo: col binocolo {A} trova un marziano col carro attrezzi e gli fa grandi segni.",
     "La gomma è bucata: col binocolo {A} trova tra i rottami una ruota che fa proprio al caso suo."
    ],
    "perde": [
     "{A} lascia il binocolo sul cofano del rover: al primo scossone cade in un crepaccio."
    ],
    "ferito": [
     "{A} guarda il sole col binocolo cercando aiuto per il rover: vede pallini viola per ore."
    ],
    "male": [
     "Col binocolo {A} vede un'oasi con le amache: ci va, si sdraia e del ritorno non parla più."
    ]
   }
  },
  "Sonda Geologica": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo scivola: con la sonda geologica {A} trova la roccia dura, ci pianta un palo e ci lega il razzo.",
     "Dopo l'atterraggio storto la sonda geologica fruga il terreno e trova acqua: {A} brinda col tè."
    ],
    "perde": [
     "{A} usa l'asta della sonda geologica come leva sul portellone: si apre, e la sonda fa crac."
    ],
    "ferito": [
     "La sonda geologica si mette a trivellare sotto il sedere di {A}: per un'ora i denti battono da soli."
    ]
   },
   "rover": {
    "ok": [
     "La sonda geologica tasta la sabbia e indica il terreno duro: {A} guida il rover dritto a casa.",
     "La sonda geologica suona sopra un bidone di carburante lasciato da vecchie missioni: {A} fa il pieno."
    ],
    "perde": [
     "{A} infila la sonda geologica sotto la ruota per fare presa: la ruota esce, la sonda resta giù."
    ],
    "ferito": [
     "La sonda geologica spara un campione di roccia dritto sul casco: a {A} fischiano le orecchie."
    ],
    "male": [
     "La sonda geologica trova un sasso rarissimo: {A} resta a studiarlo e rinvia il ritorno di dieci anni."
    ]
   }
  },
  "Microscopio": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone non si muove: {A} col microscopio scova il granello che blocca e lo toglie con cura.",
     "Lo scafo sibila ma il buco non si vede: {A} lo scova col microscopio e un vicino lo salda."
    ],
    "perde": [
     "{A} usa il microscopio come fermaporta: il portellone si richiude e ne restano solo i cocci."
    ],
    "ferito": [
     "{A} passa la giornata a guardare la sabbia col microscopio: un occhio resta strizzato fino a cena."
    ]
   },
   "rover": {
    "ok": [
     "Il motore è muto: col microscopio {A} vede il filo rotto, lo aggiusta e si riparte fischiettando.",
     "La sabbia blocca il rover: {A} col microscopio trova quella dura e ci guida sopra."
    ],
    "perde": [
     "{A} mette il microscopio sotto la ruota per fare spessore: il rover esce, il microscopio va in briciole."
    ],
    "ferito": [
     "{A} guarda il guasto col microscopio, il rover si abbassa: un cerchio stampato intorno all'occhio."
    ],
    "male": [
     "Al microscopio {A} scopre una civiltà di batteri e accetta di fare il sindaco: niente ritorno."
    ]
   }
  },
  "Stivali Magnetici": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo è inclinato come uno scivolo: con gli stivali magnetici {A} ci cammina sopra fischiettando.",
     "Il buco nello scafo è altissimo: {A} sale la parete a passi magnetici e lo tappa comodamente."
    ],
    "perde": [
     "Gli stivali magnetici restano incollati al portellone: {A} esce in ciabatte e li lascia lì."
    ],
    "ferito": [
     "Con gli stivali magnetici {A} attira ogni bullone volato in giro: ora ha le caviglie doloranti."
    ]
   },
   "rover": {
    "ok": [
     "Il rover si è perso: con gli stivali magnetici {A} sale sul tetto senza scivolare e avvista la base.",
     "Nella sabbia è caduto un bullone importante: {A} ci passa sopra con gli stivali e lo ripesca."
    ],
    "perde": [
     "{A} mette uno stivale magnetico sotto la ruota per fare presa: il rover parte e se lo porta via."
    ],
    "ferito": [
     "Uno stivale magnetico acchiappa la portiera del rover: {A} fa la spaccata come una ballerina."
    ],
    "male": [
     "Gli stivali magnetici incollano {A} al rover rotto e non mollano più: Marte diventa l'indirizzo fisso."
    ]
   }
  },
  "Corda da Alpinismo": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è a tre metri da terra: {A} si cala con la corda da alpinismo, come in montagna.",
     "Il razzo pende: {A} lo lega a due rocce con la corda da alpinismo e finalmente si dorme."
    ],
    "perde": [
     "{A} lega il portellone a un masso con la corda: il nodo viene così bene che non si scioglie più."
    ],
    "ferito": [
     "{A} si cala dal razzo storto, la corda si avvita e arriva a terra con lo stomaco sottosopra."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è scivolato in un canalone: {A} lo lega con la corda e lo tira su, un passo alla volta.",
     "La tempesta cancella le tracce: {A} torna alla base seguendo la corda srotolata alla partenza."
    ],
    "perde": [
     "La corda da alpinismo si sfilaccia su una roccia mentre {A} traina il rover: due pezzi inutili."
    ],
    "ferito": [
     "{A} tira il rover con la corda a tracolla: ora ha la schiena come un punto di domanda."
    ],
    "male": [
     "{A} scala con la corda una montagna in cerca di segnale, lassù sta bene e non scende neanche per il razzo."
    ]
   }
  },
  "Bussola Marziana": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Le valigie sono volate lontano: la bussola marziana le indica una per una e {A} le recupera tutte.",
     "Dal razzo storto non si vede la base: la bussola marziana la indica e {A} ci arriva per pranzo."
    ],
    "perde": [
     "La bussola marziana di {A} scivola nel buco dello scafo, gira felice e resta laggiù."
    ],
    "ferito": [
     "{A} esce dal portellone fissando la bussola marziana e centra un sasso: alluce a polpetta."
    ]
   },
   "rover": {
    "ok": [
     "Il rover si è perso nel deserto: la bussola marziana segna casa e {A} rientra senza un giro in più.",
     "La ruota è nella sabbia: la bussola marziana indica un marziano col trattore, e {A} si fa trainare."
    ],
    "perde": [
     "Il rover di {A} si piega di lato e la bussola marziana rotola in un crepaccio, sempre puntando nord."
    ],
    "ferito": [
     "La bussola marziana gira in tondo e {A} le va dietro spingendo il rover: che capogiro."
    ],
    "male": [
     "La bussola marziana porta sempre a un condominio marziano: {A} ci prende casa e alla Terra non pensa più."
    ]
   }
  },
  "Pompa dell'Acqua": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il razzo è pieno di sabbia: {A} attacca la pompa dell'acqua a una tanica e lava via ogni granello.",
     "Si è rotto il serbatoio nell'atterraggio: con la pompa {A} recupera l'acqua fino all'ultima goccia."
    ],
    "perde": [
     "{A} usa la pompa per tappare il buco nello scafo: entra perfetta e da lì non esce più."
    ],
    "ferito": [
     "La pompa dell'acqua parte mentre {A} è nel razzo: doccia gelata e raffreddore da record."
    ]
   },
   "rover": {
    "ok": [
     "La gomma è a terra: {A} la riempie d'acqua con la pompa, l'acqua gela e il rover torna a casa.",
     "La ruota è nel fango ghiacciato: la pompa di {A} spara un getto e il rover esce pulito."
    ],
    "perde": [
     "{A} usa la pompa come leva sotto il rover: si piega in due e non pompa mai più."
    ],
    "ferito": [
     "La pompa si inceppa sul rover, {A} tira forte e si ritrova un gomito dolorante."
    ],
    "male": [
     "La pompa trova una falda, nasce un lago: {A} apre un noleggio di pedalò, pieno di prenotazioni per dieci anni."
    ]
   }
  },
  "Guanto Potenziato": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è bloccato: {A} infila il guanto potenziato e lo apre come un barattolo di sugo.",
     "Il razzo pende: col guanto potenziato {A} lo raddrizza con una pacca, come un quadro in salotto."
    ],
    "perde": [
     "{A} tira la maniglia col guanto potenziato: la porta si apre, il guanto resta attaccato alla maniglia."
    ],
    "ferito": [
     "Il guanto potenziato dà il cinque a {A} per errore: orecchio rosso che suona come una campana."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è nella buca: col guanto potenziato {A} solleva il rover con una mano sola.",
     "Il motore è muto: col guanto potenziato {A} gira la manovella così forte che il rover parte a razzo."
    ],
    "perde": [
     "{A} dà un colpo al motore col guanto potenziato: il rover riparte, ma il guanto si spacca."
    ],
    "ferito": [
     "Il guanto potenziato stringe un po' troppo il volante e {A} ora ha le dita a salsicciotto."
    ],
    "male": [
     "Il guanto potenziato stacca il volante del rover: {A} torna a piedi e arriva che il razzo è un puntino."
    ]
   }
  },
  "Scudo Termico": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La luce del sole brucia il portellone: {A} lo copre con lo scudo termico e si lavora al fresco.",
     "Sul buco nello scafo {A} inchioda lo scudo termico: a prova di fuoco, e pure di spifferi."
    ],
    "perde": [
     "Lo scudo termico di {A} usato come slitta per le valigie prende la discesa e sparisce."
    ],
    "ferito": [
     "{A} trasporta lo scudo termico sulla testa fuori dal razzo: torcicollo da portatore di piano."
    ]
   },
   "rover": {
    "ok": [
     "Il motore è congelato: {A} mette lo scudo termico sopra, il calore resta dentro e il rover riparte.",
     "La ruota affonda nella sabbia: {A} infila lo scudo termico sotto e il rover sale come su una rampa."
    ],
    "perde": [
     "{A} spala la sabbia con lo scudo termico: il primo colpo di vento glielo strappa e lo porta via."
    ],
    "ferito": [
     "{A} aggiusta il rover sotto lo scudo termico come in una sauna: la faccia diventa un pomodoro."
    ],
    "male": [
     "La tenda fatta con lo scudo termico è così comoda che il razzo parte e {A} non si sveglia."
    ]
   }
  },
  "Manuale del Razzo": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone non si apre: a pagina 3 del manuale c'è scritto «tirare», e {A} tira. Fatta!",
     "C'è un buco nello scafo: {A} apre il manuale del razzo e trova una toppa incollata all'ultima pagina."
    ],
    "perde": [
     "{A} strappa le pagine del manuale del razzo per tappare il buco: copertina compresa."
    ],
    "ferito": [
     "{A} esce dal portellone leggendo il manuale del razzo, inciampa e si ritrova un ginocchio a melone."
    ]
   },
   "rover": {
    "ok": [
     "Il motore tace: nel manuale del razzo c'è un capitolo sui rover, e {A} lo rimette in moto.",
     "Il rover è insabbiato: {A} mette il manuale del razzo, grosso com'è, sotto la ruota e riparte."
    ],
    "perde": [
     "{A} apre il manuale sotto la ruota: il rover esce, ma le pagine volano via su tutto Marte."
    ],
    "ferito": [
     "A forza di leggere le scritte piccole del manuale sul rover, {A} ha gli occhi a fessura."
    ],
    "male": [
     "In fondo al manuale {A} trova il capitolo «Arredare Marte»: parte dalle tende e non torna più sulla Terra."
    ]
   }
  },
  "Gomitolo di Spago": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Le valigie sono sparse in giro: {A} le lega in fila con lo spago e le tira dentro come un trenino.",
     "Il portellone sbatte al vento: {A} lo lega con un bel fiocco di spago, e finalmente si cena in pace."
    ],
    "perde": [
     "{A} rattoppa il buco nello scafo ficcandoci dentro tutto il gomitolo. Tiene! E lì resta."
    ],
    "ferito": [
     "Le valigie scappano: {A} le tira tutte con lo spago, e sulle mani restano le righe di un quaderno."
    ]
   },
   "rover": {
    "ok": [
     "La ruota si è staccata: {A} la lega con cento giri di spago e il rover torna a casa zoppicando.",
     "Il rover si è perso: {A} aveva legato lo spago alla base, lo segue e ritrova la porta di casa. ¦ Furbata."
    ],
    "perde": [
     "{A} lega lo spago al rover per trainarlo: il gomitolo si srotola tutto e il vento se lo porta."
    ],
    "ferito": [
     "Tirando il rover con lo spago, a {A} restano le dita a righe come un codice a barre."
    ],
    "male": [
     "Il gomitolo di {A} rotola in un villaggio marziano: tutti fanno la maglia, e la missione finisce lì."
    ]
   }
  },
  "Occhiali da Sole": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone si apre sul sole accecante: {A} infila gli occhiali da sole e vede subito le valigie.",
     "Valigie sparse tra le dune: con gli occhiali da sole {A} le riconosce dal luccichio delle fibbie."
    ],
    "perde": [
     "{A} tappa una fessura dello scafo con gli occhiali da sole: il razzo ha più stile, ma non si tolgono più."
    ],
    "ferito": [
     "{A} esce senza vedere lo scalino, per via degli occhiali scuri: ginocchio a palloncino."
    ]
   },
   "rover": {
    "ok": [
     "La sabbia abbaglia: con gli occhiali da sole {A} distingue la pista dura e libera il rover.",
     "Il rover si ferma: {A} agita gli occhiali al sole e il riflesso chiama un marziano col trattore."
    ],
    "perde": [
     "{A} appoggia gli occhiali da sole sul cofano del rover: al primo scossone spariscono nella sabbia."
    ],
    "ferito": [
     "{A} aggiusta il rover con gli occhiali scuri, non vede la leva e prende una botta sul naso."
    ],
    "male": [
     "{A} si stende sul rover con gli occhiali da sole e al risveglio il razzo per la Terra è partito da un mese."
    ]
   }
  },
  "Lavagna": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Dal buco nello scafo entra sabbia: {A} ci avvita sopra la lavagna e ci scrive «chiuso».",
     "{A} disegna sulla lavagna dove va ogni valigia: in un'ora il razzo sembra una vetrina."
    ],
    "perde": [
     "{A} usa la lavagna come scivolo per le valigie: si spacca a metà sotto la più grossa."
    ],
    "ferito": [
     "{A} esce dal razzo storto e va a sbattere sulla lavagna: naso rosso come il pianeta."
    ]
   },
   "rover": {
    "ok": [
     "La ruota affonda: {A} infila la lavagna sotto, il rover ci sale e se ne va dalla sabbia.",
     "Il rover è muto e lontano: sulla lavagna {A} scrive «passaggio, grazie» e un marziano accosta."
    ],
    "perde": [
     "Per segnare il punto del guasto {A} pianta la lavagna nella sabbia: il rover riparte, la lavagna resta là."
    ],
    "ferito": [
     "Portando la lavagna al rover, il vento la gira come una vela e {A} fa dieci piroette: che mal di mare."
    ],
    "male": [
     "{A} fa lezione di meccanica ai marziani sulla lavagna: corso di tre anni, Terra rimandata."
    ]
   }
  },
  "Macchina Fotografica": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "{A} fotografa il razzo storto, guarda lo schermo e scopre il buco da tappare: presto fatto.",
     "Il portellone è al buio: col flash della macchina fotografica {A} trova la maniglia in un baleno."
    ],
    "perde": [
     "{A} si sporge dal buco dello scafo per una foto: la macchina scivola giù e sparisce nella sabbia."
    ],
    "ferito": [
     "{A} si scatta un selfie davanti al razzo storto col flash: vede stelline per tutta la giornata."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è muto: {A} guarda le foto del viaggio e ritrova la strada di casa sasso per sasso.",
     "Passa un marziano: {A} gli scatta un ritratto così bello che lui, per ringraziare, spinge il rover."
    ],
    "perde": [
     "{A} regala la macchina fotografica a un marziano in cambio di una spinta fino alla base."
    ],
    "ferito": [
     "{A} si china sotto il rover per fotografare il guasto e si alza con la schiena a fisarmonica."
    ],
    "male": [
     "{A} aspetta sul rover il tramonto perfetto da fotografare: quando arriva, il razzo è partito da un anno."
    ]
   }
  },
  "Valigia con le Ruote": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è aperto a mezzo metro: {A} scende sulla valigia con le ruote, come sul monopattino.",
     "Dal razzo storto bisogna portare tutto: {A} carica la valigia con le ruote e fa un solo viaggio."
    ],
    "perde": [
     "La valigia con le ruote di {A} scappa giù per la discesa e sparisce oltre il cratere."
    ],
    "ferito": [
     "{A} si siede sulla valigia che rotola giù dal razzo e atterra di sedere: cammina da pinguino."
    ]
   },
   "rover": {
    "ok": [
     "La ruota del rover è affondata: {A} ci infila davanti la valigia rigida come una pedana, e si riparte.",
     "Il rover è muto: {A} si siede sulla valigia con le ruote e scivola giù per la discesa fino alla base."
    ],
    "perde": [
     "{A} mette la valigia con le ruote sotto il rover affondato: lui esce, lei si sbriciola nella sabbia."
    ],
    "ferito": [
     "Spingendo la valigia piena di sassi fino al rover, {A} si ritrova il braccio più lungo."
    ],
    "male": [
     "Le ruotine si piantano nella sabbia e {A} trascina la valigia per mesi: la partenza è saltata da un pezzo."
    ]
   }
  },
  "Pallone": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è bloccato: {A} calcia il pallone contro il pulsante esterno e la porta si apre.",
     "{A} fa due palleggi davanti al razzo storto: i vicini marziani vengono a giocare e poi aiutano."
    ],
    "perde": [
     "Il pallone di {A} si infila nel buco dello scafo e lo tappa al millimetro: partita finita."
    ],
    "ferito": [
     "{A} calcia il pallone contro il portellone e lo riceve indietro sul naso: rosso e gonfio."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è nella buca: {A} ci infila sotto il pallone, il rover rimbalza fuori e riparte.",
     "Il rover si ferma lontano: {A} lancia il pallone, un marziano lo riporta e offre un passaggio."
    ],
    "perde": [
     "{A} mette il pallone sotto la ruota per fare presa: botto secco, e del pallone resta una pelle."
    ],
    "ferito": [
     "{A} palleggia aspettando i soccorsi del rover e finisce a terra: che caviglia a melanzana."
    ],
    "male": [
     "{A} gioca a pallone coi marziani, segna il gol più bello e firma un contratto di cinque anni su Marte."
    ]
   }
  },
  "Campanella": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "Il portellone è bloccato: {A} suona la campanella finché i vicini marziani vengono ad aprire.",
     "Valigie perse tra le dune: {A} suona la campanella e il robottino della base corre a raccoglierle."
    ],
    "perde": [
     "La campanella di {A} cade dal buco dello scafo e sparisce nella sabbia con un ultimo din."
    ],
    "ferito": [
     "{A} suona la campanella dentro il razzo storto per chiedere aiuto: le orecchie fanno din don."
    ]
   },
   "rover": {
    "ok": [
     "Rover in panne: {A} suona la campanella e una marziana col carro attrezzi arriva a tirarlo fuori.",
     "La ruota è nella buca: {A} suona la campanella e un intero condominio marziano viene a spingere."
    ],
    "perde": [
     "{A} lega la campanella al rover per farsi sentire: al primo scossone cade in un crepaccio. Din!"
    ],
    "ferito": [
     "A forza di agitare la campanella vicino al rover muto, a {A} resta il polso molle."
    ],
    "male": [
     "{A} suona la campanella nell'ora del riposo marziano: multa salata, e si resta su Marte a pagarla a rate."
    ]
   }
  },
  "Tamburo": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "Il portellone è incastrato: {A} suona il tamburo finché le vibrazioni sbloccano la serratura.",
     "Nessuno ha voglia di riordinare: {A} batte il tamburo e tutti raccolgono le valigie a ritmo di marcia."
    ],
    "perde": [
     "{A} mette il tamburo sul buco dello scafo come toppa: perfetto, e non suonerà più."
    ],
    "ferito": [
     "{A} suona il tamburo dentro la base storta finché le orecchie fischiano come un treno."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è fermo nel deserto: {A} suona il tamburo e i marziani arrivano a vedere il concerto.",
     "La ruota è incastrata: a suon di tamburo {A} fa tremare la sabbia e il rover scivola via."
    ],
    "perde": [
     "{A} mette il tamburo sotto la ruota per fare presa: il rover esce, il tamburo resta sfondato."
    ],
    "ferito": [
     "{A} suona per ore per chiamare aiuto dal rover: ora ha i polsi che tremano come gelatina."
    ],
    "male": [
     "I marziani adorano il tamburo di {A}: tournée di cinque anni, e il razzo intanto è tornato a casa."
    ]
   }
  },
  "Cartello Stradale": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il buco nello scafo è tondo: {A} ci avvita sopra il cartello di divieto. Vietato entrare, sabbia!",
     "Il portellone è incastrato: {A} usa il palo del cartello come leva e la porta fa «clac»."
    ],
    "perde": [
     "{A} usa il cartello stradale come toppa sullo scafo: calza a pennello, e da lì non si muove."
    ],
    "ferito": [
     "{A} scende dal razzo storto col cartello in braccio e sbatte nello stipite: torcicollo di lusso."
    ]
   },
   "rover": {
    "ok": [
     "La ruota gira a vuoto nella sabbia: {A} ci infila sotto il cartello e il rover salta fuori.",
     "Rover fermo in mezzo al nulla: {A} pianta il cartello «autostop» e passa un marziano gentilissimo."
    ],
    "perde": [
     "{A} pianta il cartello per segnare la buca accanto al rover: il vento lo stacca e lo porta via."
    ],
    "ferito": [
     "{A} spala la sabbia col cartello attorno al rover e si ritrova con le spalle di legno."
    ],
    "male": [
     "{A} si fida del cartello girato al contrario e cammina verso il polo di Marte: ora abita lassù."
    ]
   }
  },
  "Mollette per i Panni": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Le cerniere delle valigie sono rotte: {A} le chiude con le mollette e nessun calzino scappa.",
     "Il telo del buco nello scafo sventola: {A} lo fissa con venti mollette, come il bucato."
    ],
    "perde": [
     "{A} usa le mollette per tenere chiuso il portellone: il vento le strappa una a una."
    ],
    "ferito": [
     "Una molletta scappa mentre {A} fissa il telo del razzo e si chiude sul naso: voce da raffreddore."
    ]
   },
   "rover": {
    "ok": [
     "Si sono staccati i fili del rover: {A} li tiene insieme con una molletta e il motore si riaccende.",
     "Il telo anti sabbia del rover si apre: {A} lo chiude con le mollette e nessun granello entra più."
    ],
    "perde": [
     "{A} mette le mollette sotto la ruota per fare presa: la sabbia se le mastica tutte."
    ],
    "ferito": [
     "Una molletta si chiude sul dito di {A} mentre ripara il rover: il dito esce piatto come una sogliola."
    ],
    "male": [
     "{A} stende il bucato sul rover e non parte finché non asciuga: a cento sotto zero non asciuga mai."
    ]
   }
  },
  "Canna da Pesca": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Una valigia è finita sul tetto del razzo storto: {A} la tira giù con la canna da pesca.",
     "La chiave del portellone è caduta nel buco: {A} la ripesca con la canna. Che pescata!"
    ],
    "perde": [
     "{A} usa la canna da pesca come puntello: il portellone si richiude e la spezza in due."
    ],
    "ferito": [
     "L'amo della canna da pesca si aggancia allo zaino di {A} e lo fa girare come una trottola: che nausea."
    ]
   },
   "rover": {
    "ok": [
     "Il rover si ferma al buio: {A} appende la lampada alla canna da pesca e un marziano accorre ad aiutare.",
     "Un bullone del rover è finito in un crepaccio: {A} lo pesca con la canna e riparte canticchiando."
    ],
    "perde": [
     "{A} lancia l'amo per trainare il rover: abbocca qualcosa di grosso, che si porta via la canna."
    ],
    "ferito": [
     "Il mulinello della canna da pesca impazzisce e lega {A} al rover: il naso resta schiacciato sul vetro."
    ],
    "male": [
     "Dal lago ghiacciato vicino al rover abbocca un pesce enorme: {A} resta ad allevarlo e rinuncia a partire."
    ]
   }
  },
  "Frisbee": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il pulsante del portellone è altissimo: {A} lancia il frisbee, centro, e la porta si apre.",
     "Si scava tra le valigie con la sabbia fino alle ginocchia: {A} usa il frisbee come paletta."
    ],
    "perde": [
     "{A} lancia il frisbee per chiamare i vicini dal razzo storto: vola dritto oltre l'orizzonte."
    ],
    "ferito": [
     "{A} lancia il frisbee fuori dal portellone e torna indietro sul casco: che mal di collo."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è nella sabbia: {A} infila il frisbee sotto, come un piattino, e il rover sale.",
     "Il rover è fermo: {A} lancia il frisbee fino al portone della base, e di lì partono i soccorsi."
    ],
    "perde": [
     "{A} mette il frisbee sul motore per tappare una perdita: vibra, vola via e non torna."
    ],
    "ferito": [
     "{A} si china a prendere il frisbee accanto al rover e si blocca con la schiena ad angolo retto."
    ],
    "male": [
     "Col frisbee {A} insegna il riporto ai cani marziani: riportano pure le chiavi del razzo, masticate."
    ]
   }
  },
  "Pinzatrice": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La tenda della base si è strappata nell'urto: {A} la pinza con cento punti fitti e non entra più sabbia.",
     "Le valigie si sono spaccate nell'urto: {A} le richiude a colpi di pinzatrice e non scappa un calzino."
    ],
    "perde": [
     "{A} pinza un telo sopra il buco nello scafo: tiene, ma la pinzatrice resta senza punti e senza molla."
    ],
    "ferito": [
     "La pinzatrice scatta mentre {A} ripara una valigia: il pollice pizzicato diventa una prugna."
    ]
   },
   "rover": {
    "ok": [
     "La cinghia del motore si è rotta: {A} la unisce con dieci punti e il rover riparte piano piano.",
     "Si è staccato il telo del rover: {A} lo pinza al suo posto e rientra senza sabbia negli occhi."
    ],
    "perde": [
     "{A} mette la pinzatrice sotto la ruota per fare presa: il rover esce, lei resta piatta come una moneta."
    ],
    "ferito": [
     "{A} si pinza la manica al sedile del rover e, tirando per staccarsi, si stira la spalla."
    ],
    "male": [
     "{A} chiude la gomma con mille punti, si addormenta a novecento e si sveglia che il razzo è partito."
    ]
   }
  },
  "Cono Stradale": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il buco nello scafo è rotondo: {A} ci ficca il cono stradale dentro, a punta in fuori. Chiuso!",
     "Il portellone è fuori dai cardini: {A} usa il cono per tenerlo spalancato e portare le valigie."
    ],
    "perde": [
     "{A} infila il cono nel buco dello scafo: calza così bene che da lì non esce più."
    ],
    "ferito": [
     "{A} inciampa nel cono stradale uscendo dal razzo storto: ginocchio gonfio come un pompelmo."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è nella buca: {A} infila il cono sotto e il rover esce come su una rampa.",
     "Il rover è muto: {A} mette il cono in mezzo alla pista e i camionisti marziani si fermano."
    ],
    "perde": [
     "{A} lascia il cono per segnalare il rover fermo: un marziano vigile lo sequestra."
    ],
    "ferito": [
     "{A} usa il cono come megafono per chiamare aiuto dal rover: voce rauca da tifoso."
    ],
    "male": [
     "{A} mette il cono sullo scarico del rover contro la sabbia e lo scorda: motore muto, niente ritorno."
    ]
   }
  },
  "Canotto": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è troppo alto: {A} butta giù il canotto e ci salta sopra come su un materasso.",
     "La sabbia inghiotte le valigie: {A} le mette nel canotto e le trascina fino alla base, in crociera."
    ],
    "perde": [
     "{A} tappa il buco nello scafo col canotto sgonfio: tenuta perfetta, gite al mare finite."
    ],
    "ferito": [
     "Il canotto rimbalza sotto {A} appena fuori dal razzo: una capriola e un torcicollo marziano."
    ]
   },
   "rover": {
    "ok": [
     "La gomma è a terra: {A} gonfia il canotto sotto il rover come un cric, sistema la ruota e riparte.",
     "Il motore è muto in cima a una duna: {A} salta nel canotto e scivola fino alla porta della base."
    ],
    "perde": [
     "Il canotto di {A} usato come slitta finisce sopra un sasso appuntito e fa un lungo «pfff»."
    ],
    "ferito": [
     "{A} gonfia il canotto sotto il rover per tirarlo su: due ore di pompetta e le braccia sono a salame."
    ],
    "male": [
     "{A} scivola col canotto giù dalla duna sbagliata, finisce chissà dove e non trova più la strada del razzo."
    ]
   }
  },
  "Retino per Farfalle": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Nel cratere volano calzini e carte: {A} li acchiappa tutti col retino per farfalle.",
     "Un bullone del portellone è caduto giù: {A} lo ripesca col retino, con la mano leggera."
    ],
    "perde": [
     "{A} usa il retino come toppa per il buco dello scafo: ci entra sabbia e il retino resta lì."
    ],
    "ferito": [
     "{A} acchiappa col retino una valigia al volo: il manico rimbalza sul naso, che ora è a patata."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è fermo: col retino {A} raccoglie i bulloni saltati nella sabbia e li riavvita tutti.",
     "La ruota affonda: {A} stende il retino sotto e la sabbia finalmente tiene. Si riparte."
    ],
    "perde": [
     "{A} usa il manico del retino come leva sotto il rover: un crac, e le farfalle ringraziano."
    ],
    "ferito": [
     "{A} guida col retino in testa contro la sabbia, lo impiglia nella portiera e resta col collo a gru."
    ],
    "male": [
     "{A} insegue col retino una farfalla marziana fino all'altro emisfero: indietro non si torna."
    ]
   }
  },
  "Palla di Vetro con la Neve": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Valigie ovunque e morale a terra: {A} scuote la palla con la neve, si sente a Natale e riordina cantando.",
     "Il portellone è incastrato: {A} fa rotolare la palla di vetro contro la leva e la porta si apre."
    ],
    "perde": [
     "{A} tappa il buco dello scafo con la palla di vetro: tiene così bene che non si può più togliere."
    ],
    "ferito": [
     "{A} scuote la palla di vetro camminando tra le valigie, non vede il sasso e si fa un alluce blu."
    ]
   },
   "rover": {
    "ok": [
     "La ruota è nella sabbia: {A} infila la base della palla di vetro sotto e il rover si disincaglia.",
     "Rover fermo lontano: {A} alza la palla di vetro al sole, il lampo si vede fin dalla base."
    ],
    "perde": [
     "{A} mette la palla di vetro sotto la ruota per fare presa: crac, e nevica su Marte per tre secondi."
    ],
    "ferito": [
     "Aspettando il rover rotto, {A} scuote la palla di vetro cento volte: ora ha il polso a molla."
    ],
    "male": [
     "{A} si incanta a guardare la neve finta nella palla di vetro, e il razzo parte mentre nevica ancora."
    ]
   }
  },
  "Gomma da Cancellare": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La serratura del portellone è incrostata di sabbia: {A} la strofina con la gomma e quella scatta.",
     "Sul casco c'è un graffio che non fa vedere le valigie: {A} lo gratta via con la gomma."
    ],
    "perde": [
     "{A} chiude il forellino nello scafo con la gomma da cancellare: si incastra lì e non esce più."
    ],
    "ferito": [
     "{A} strofina il portellone con la gomma senza mai fermarsi: il braccio resta molle come uno spaghetto."
    ]
   },
   "rover": {
    "ok": [
     "La leva del rover balla: {A} ci infila la gomma da cancellare come spessore e il rover riparte.",
     "Un contatto del motore è sporco: {A} lo pulisce con la gomma e il rover si sveglia allegro."
    ],
    "perde": [
     "{A} mette la gomma sotto la ruota per fare presa: la sabbia la ingoia senza masticare."
    ],
    "ferito": [
     "{A} si sbuccia un dito strofinando con la gomma il contatto del rover: ahi, che bruciore."
    ],
    "male": [
     "{A} cancella la freccia sulla mappa, gira a caso e scopre una valle così bella che ci resta."
    ]
   }
  },
  "Girandola": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Dal buco nello scafo scappa un filo d'aria: la girandola gira e {A} trova subito dove tappare.",
     "Il razzo è storto, il morale a terra: {A} pianta la girandola davanti e la base sembra un luna park."
    ],
    "perde": [
     "La girandola di {A} finisce nel buco dello scafo, gira fortissimo e vola via nello spazio."
    ],
    "ferito": [
     "{A} insegue la girandola tra le valigie sparse, fa dodici giri e resta con la testa che gira."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è muto: {A} pianta sul tetto la girandola, che brilla e gira finché un marziano accosta.",
     "{A} si perde col rover: la girandola mostra da dove soffia il vento, che viene dalla base. Di là!"
    ],
    "perde": [
     "{A} usa il bastoncino della girandola per scavare sotto la ruota: si spezza al primo sasso."
    ],
    "ferito": [
     "{A} fissa la girandola da troppo vicino per capire il vento: resta un'ora con gli occhi incrociati."
    ],
    "male": [
     "{A} guarda la girandola che gira: al millesimo giro decide che Marte è rilassante e non parte più."
    ]
   }
  },
  "Timbro dell'Ufficio": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è incastrato: {A} batte col timbro sul gancio, «approvato», e al decimo colpo si apre.",
     "Valigie ovunque: {A} le timbra una per una col suo nome e nessuna si perde nel mucchio."
    ],
    "perde": [
     "{A} usa il timbro per tappare il buco dello scafo: ci sta preciso, ma non si sfila più."
    ],
    "ferito": [
     "{A} timbra il portellone troppo forte e si ritrova il dito gonfio come una ciliegia."
    ]
   },
   "rover": {
    "ok": [
     "La ruota scivola nella sabbia: {A} mette il timbro sotto, fa da cuneo, e il rover esce.",
     "Un marziano del comune cerca la multa del rover fermo: {A} la timbra «pagata» e lui traina."
    ],
    "perde": [
     "{A} scambia il timbro con un marziano burocrate per una spinta al rover: firmato, sigillato."
    ],
    "ferito": [
     "{A} si timbra la visiera aggiustando il rover: a furia di leggere «URGENTE» restano gli occhi storti."
    ],
    "male": [
     "{A} timbra il modulo per i soccorsi: serve un secondo timbro, l'ufficio riapre tra tre anni."
    ]
   }
  },
  "Abbonamento dell'Autobus": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è inceppato: {A} infila l'abbonamento dell'autobus nella fessura e il fermo scatta.",
     "La porta della base ha un lucchetto a molla: {A} lo fa scattare con l'abbonamento, plastica dura."
    ],
    "perde": [
     "{A} infila l'abbonamento in una crepa dello scafo per tapparla: non esce più. Crepa abbonata a vita."
    ],
    "ferito": [
     "{A} striscia l'abbonamento nel portellone così forte che si ritrova il pollice fumante."
    ]
   },
   "rover": {
    "ok": [
     "La ruota del rover gira a vuoto: {A} ci incastra sotto l'abbonamento di plastica dura e si esce.",
     "Si ferma il rover e passa la navetta marziana: {A} mostra l'abbonamento e sale senza pagare."
    ],
    "perde": [
     "{A} infila l'abbonamento nella fessura del rover come chiave: la macchina lo mangia."
    ],
    "ferito": [
     "A forza di strofinare l'abbonamento sul sensore del rover, {A} ha un crampo al braccio."
    ],
    "male": [
     "L'abbonamento non vale sulla navetta marziana: {A} aspetta quella gratis, che passa ogni vent'anni."
    ]
   }
  },
  "Tappo di Sughero": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il buco nello scafo è grande come un dito: {A} ci ficca il tappo di sughero e il fischio tace.",
     "Il portellone sbatte: {A} incastra il tappo di sughero nello stipite e torna la calma."
    ],
    "perde": [
     "{A} tappa il buco dello scafo col sughero: ci sta a meraviglia e da lì non si schioda più."
    ],
    "ferito": [
     "{A} spinge il tappo nel buco dello scafo, quello schizza fuori e il naso diventa una patata."
    ]
   },
   "rover": {
    "ok": [
     "Il rover perde olio da un forellino: {A} lo chiude col tappo di sughero e riparte senza gocce.",
     "La leva del rover balla: {A} la blocca col tappo di sughero e va dritto fino a casa."
    ],
    "perde": [
     "{A} usa il tappo sotto la ruota come cuneo: si sbriciola in coriandoli marroni."
    ],
    "ferito": [
     "{A} tiene premuto il tappo di sughero sul forellino del rover per mezz'ora: che crampo al polso."
    ],
    "male": [
     "Il tappo di sughero finisce nello scarico del rover: {A} aspetta un meccanico che passa ogni decennio."
    ]
   }
  },
  "Molla Arrugginita": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone resta socchiuso: {A} ci ficca la molla arrugginita e quello scatta aperto. Boing!",
     "Al portellone manca una vite: {A} ci avvita a forza la molla arrugginita, e quello regge benissimo."
    ],
    "perde": [
     "{A} prova a tappare il buco nello scafo con la molla arrugginita: scatta e rimbalza fino a un cratere."
    ],
    "ferito": [
     "La molla arrugginita schizza dal portellone e si annoda al ciuffo di {A}, che ora fa boing a ogni passo."
    ]
   },
   "rover": {
    "ok": [
     "Il pedale del rover è rimasto giù: {A} ci mette sotto la molla arrugginita e riparte di scatto.",
     "Al motore muto manca un pezzetto, ed era proprio una molla: {A} infila la sua e il motore frulla."
    ],
    "perde": [
     "{A} monta la molla arrugginita sul motore del rover: fa crac in due e finisce nella sabbia."
    ],
    "ferito": [
     "Sotto il rover la molla arrugginita scatta e pizzica il naso di {A}, che diventa rosso peperone."
    ],
    "male": [
     "La molla fa saltare il rover come un canguro fino all'altra faccia di Marte: {A} non torna in tempo."
    ]
   }
  },
  "Bigodini": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Le valigie scoppiano nell'atterraggio: {A} arrotola i calzini sui bigodini e tutto ci sta.",
     "Il buco nello scafo è tondo come un bigodino: {A} ne infila tre in fila e il fischio si ferma."
    ],
    "perde": [
     "{A} ficca tutti i bigodini nella crepa che fischia: il fischio smette, ma quelli non escono più."
    ],
    "ferito": [
     "{A} atterra col sedere su un bigodino rotolato a terra: per tre giorni si dorme a pancia in giù."
    ]
   },
   "rover": {
    "ok": [
     "La ruota scivola: {A} mette una fila di bigodini sotto, come binari, e il rover sguscia via.",
     "Si è rotta una molla del rover: {A} ci mette un bigodino, e il rover pare stato dal parrucchiere."
    ],
    "perde": [
     "{A} infila tutti i bigodini sotto la ruota: il rover parte e li lascia in mezzo alla sabbia."
    ],
    "ferito": [
     "Un bigodino lega la frangia di {A} alla ruota del rover: per liberarsi, zac, addio frangia."
    ],
    "male": [
     "Aspettando il rover {A} fa i riccioli ai marziani: apre un salone nel cratere e sulla Terra non torna più."
    ]
   }
  },
  "Puntina da Disegno": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La mappa sta per volare via dal razzo storto: {A} la ferma con la puntina e trova subito la base.",
     "Il fusibile del portellone è saltato: {A} lo sostituisce con la puntina e la porta si apre."
    ],
    "perde": [
     "Lo scafo ha un foro piccolissimo: {A} lo tappa con la puntina e l'aria resta dentro, la puntina pure."
    ],
    "ferito": [
     "{A} si siede sulla puntina scivolata sul portellone: da oggi cena in piedi."
    ]
   },
   "rover": {
    "ok": [
     "Il tubo del rover è intasato di sabbia: {A} lo stura con la puntina, granello per granello.",
     "Il bottone del rover è incastrato: {A} lo stacca con la punta della puntina e il motore parte."
    ],
    "perde": [
     "{A} appunta la mappa sul rover con la puntina, per segnare la buca: il vento porta via tutto."
    ],
    "ferito": [
     "Riparando la gomma, {A} si punge con la puntina attraverso il guanto: dito gonfio come un fico."
    ],
    "male": [
     "La puntina scivola di tasca a {A} e buca l'ultima gomma: a piedi si arriva al razzo un mese dopo."
    ]
   }
  },
  "Cravatta": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone sbatte al vento marziano: {A} lega la maniglia al gancio con la cravatta. Elegante.",
     "La valigia si è aperta: {A} la chiude con la cravatta, ed è la valigia più elegante del cratere."
    ],
    "perde": [
     "{A} tappa il buco nello scafo con la cravatta arrotolata: ci resta incastrata. Addio cene di gala."
    ],
    "ferito": [
     "La cravatta di {A} si impiglia nel portellone mentre esce: voce strozzata da paperella."
    ]
   },
   "rover": {
    "ok": [
     "La cinghia del motore si è rotta: {A} la sostituisce con la cravatta e il rover va come un treno.",
     "Passa un marziano distinto: vede la cravatta di {A}, pensa a un collega e traina il rover."
    ],
    "perde": [
     "{A} lega la cravatta al rover per trainarlo: si allunga, fa «strap» e finisce in due strisce."
    ],
    "ferito": [
     "La cravatta finisce nella cinghia del motore e {A} fa tre giri insieme a lei: capogiro da trottola."
    ],
    "male": [
     "La cravatta di {A} fa colpo: i marziani offrono un posto fisso da capoufficio, e addio ritorno."
    ]
   }
  },
  "Corona di Carta": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "{A} si mette la corona di carta sul casco: i marziani credono a un re e portano tutte le valigie.",
     "{A} infila la corona di carta nella fessura del portellone come spessore e la porta si chiude bene."
    ],
    "perde": [
     "{A} si appoggia allo scafo, la corona di carta finisce nel buco e il vuoto se la porta via."
    ],
    "ferito": [
     "La corona di carta si infila sugli occhi di {A} mentre scende: scalino mancato, ginocchio gonfio."
    ]
   },
   "rover": {
    "ok": [
     "Passa un marziano col trattore: vede la corona di carta di {A}, fa l'inchino e traina il rover.",
     "La ruota affonda: {A} mette sotto la corona di carta, piegata a ventaglio, e il rover salta su."
    ],
    "perde": [
     "La corona di carta di {A} fa da pezza sotto la ruota: il rover la schiaccia in coriandoli."
    ],
    "ferito": [
     "Spingendo il rover, la corona di carta cala sugli occhi di {A}: craniata sulla portiera e bernoccolo."
    ],
    "male": [
     "Con la corona di carta {A} sale al trono di una duna, con tre sassi come sudditi, e non parte più."
    ]
   }
  },
  "Orologio Fermo": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è bloccato: {A} infila l'orologio fermo nello spiraglio, fa leva e il gancio cede.",
     "Il vetro dell'orologio fa da specchio: {A} guarda dietro le valigie e le ritrova tutte."
    ],
    "perde": [
     "{A} chiude il buco nello scafo con la cassa dell'orologio fermo: calza bene e non si stacca più."
    ],
    "ferito": [
     "{A} guarda l'orologio fermo mentre scende dal razzo, salta un gradino e zoppica da pirata."
    ]
   },
   "rover": {
    "ok": [
     "La sabbia blocca la ruota: {A} usa l'orologio come paletta, un colpetto, e il rover si libera.",
     "Il vetro dell'orologio di {A} lancia un lampo: un marziano lo vede e porta il carro attrezzi."
    ],
    "perde": [
     "{A} baratta l'orologio fermo con un marziano per una spinta: l'affare del secolo per entrambi."
    ],
    "ferito": [
     "{A} smonta l'orologio sul rover per prendere la molla: parte di scatto e pizzica il naso."
    ],
    "male": [
     "L'orologio fermo segna sempre le tre: {A} aspetta le quattro per salire sul razzo, e non arrivano mai."
    ]
   }
  },
  "Trofeo di Bocce": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è incastrato: {A} batte col trofeo di bocce e la porta si arrende al secondo colpo.",
     "Il razzo pende da un lato: {A} ci infila sotto il trofeo di bocce e il pavimento torna in pari."
    ],
    "perde": [
     "Il trofeo di bocce di {A} si incastra nel buco dello scafo come un tappo: bello, ma non si toglie più."
    ],
    "ferito": [
     "{A} scende dal razzo storto col trofeo in braccio e gli casca sul piede: che alluce da campione."
    ]
   },
   "rover": {
    "ok": [
     "Il rover è insabbiato: {A} usa la coppa del trofeo come secchiello e scava finché la ruota esce.",
     "Un marziano appassionato di bocce vede il trofeo di {A} e offre un passaggio fino alla base."
    ],
    "perde": [
     "{A} regala il trofeo di bocce a un marziano in cambio di una spinta al rover. Affare fatto."
    ],
    "ferito": [
     "{A} usa il trofeo come martello sul motore del rover: le vibrazioni fanno ballare i denti."
    ],
    "male": [
     "{A} sfida i marziani a bocce per un passaggio: la finale dura sette anni e il razzo non aspetta."
    ]
   }
  },
  "Mazzo di Carte": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il portellone è bloccato da un gancetto: {A} infila una carta nella fessura e scatta.",
     "Il tavolo balla sul pavimento storto della base: {A} ci infila sotto il mazzo e si può cenare."
    ],
    "perde": [
     "{A} tappa gli spifferi dello scafo con le carte, una per una: fine delle partite serali."
    ],
    "ferito": [
     "{A} infila una carta nel portellone e si taglia col bordo: ora tiene il dito alzato come un vigile."
    ]
   },
   "rover": {
    "ok": [
     "Sulla sabbia molle {A} stende le carte davanti alle ruote come un tappeto: il rover esce.",
     "Passa un marziano: {A} gli insegna la briscola e, da buon perdente, spinge il rover."
    ],
    "perde": [
     "{A} mette il mazzo sotto la ruota: il rover esce e le carte volano via col vento di Marte."
    ],
    "ferito": [
     "Aspettando aiuto dal rover, {A} fa solitari tanto a lungo da ritrovarsi il collo piegato."
    ],
    "male": [
     "{A} fa un solitario nel rover muto e giura che torna solo se riesce: non riesce mai."
    ]
   }
  },
  "Piatto di Carta": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "La valigia è volata nella sabbia: {A} scava col piatto di carta, come una paletta, e la ritrova.",
     "C'è un piccolo buco nello scafo: {A} ci preme il piatto di carta umido, che gela e resta incollato."
    ],
    "perde": [
     "{A} tappa una fessura dello scafo col piatto di carta: la condensa lo inzuppa e diventa poltiglia."
    ],
    "ferito": [
     "{A} sventola il piatto di carta nel razzo pieno di sabbia: una nuvola nel naso e cento starnuti."
    ]
   },
   "rover": {
    "ok": [
     "{A} infila il piatto di carta sotto la gomma: sulla sabbia fine basta quello, e il rover sguscia.",
     "Sul piatto di carta {A} scrive «aiuto» col rossetto e lo lancia come un frisbee verso la base."
    ],
    "perde": [
     "{A} copre il motore del rover dalla sabbia col piatto di carta: il vento se lo porta oltre le dune."
    ],
    "ferito": [
     "{A} spala sabbia col piatto di carta per due ore: ora il braccio trema come un budino."
    ],
    "male": [
     "{A} libera il rover col piatto di carta, un cucchiaino alla volta: finisce che il razzo è già partito."
    ]
   }
  },
  "Sveglia Senza Lancette": {
   "tag": "r",
   "atterraggio": {
    "ok": [
     "Il portellone è incastrato: la sveglia suona, il trillo fa vibrare la serratura e {A} esce.",
     "{A} carica la sveglia e sfida tutti a riordinare il razzo prima del trillo: finito con un minuto d'anticipo."
    ],
    "perde": [
     "{A} tappa il buco nello scafo con la sveglia senza lancette: ora la parete trilla e basta."
    ],
    "ferito": [
     "La sveglia trilla nella tuta mentre {A} scende dal razzo: un salto e il singhiozzo."
    ]
   },
   "rover": {
    "ok": [
     "Il rover si ferma lontano: la sveglia suona fortissimo, dalla base la sentono e vengono a prendere {A}.",
     "La ruota è nella buca: la sveglia vibra sotto la gomma, la sabbia cede e {A} riparte."
    ],
    "perde": [
     "{A} mette la sveglia sotto la ruota per fare spessore: ultimo drin, poi solo sabbia."
    ],
    "ferito": [
     "La sveglia attaccata al rover suona nell'orecchio di {A}: fischio che dura tutta la sera."
    ],
    "male": [
     "La sveglia senza lancette dice a {A} che è sempre ora di pranzo: mentre mangia, il razzo parte."
    ]
   }
  },
  "Cartolina di Rimini": {
   "tag": "",
   "atterraggio": {
    "ok": [
     "Il buco nello scafo è lungo e sottile: {A} ci infila la cartolina di Rimini. Con vista mare.",
     "L'oblò è rotto: {A} ci incastra la cartolina di Rimini e il panorama migliora subito. ¦ Vista mare."
    ],
    "perde": [
     "{A} usa la cartolina per spingere il chiavistello del portellone: scivola dentro e sparisce."
    ],
    "ferito": [
     "Un pisolino contro la cartolina di Rimini appesa al portellone, e sul naso di {A} resta stampato «Saluti»."
    ]
   },
   "rover": {
    "ok": [
     "Un marziano turista riconosce la cartolina di Rimini di {A} e traina il rover per nostalgia.",
     "La leva del rover si è allentata: {A} la blocca con la cartolina piegata in quattro e si riparte."
    ],
    "perde": [
     "Il vento spinge via il rover: {A} lo frena con la cartolina sotto la ruota, che resta lì piantata."
    ],
    "ferito": [
     "{A} si fa aria con la cartolina di Rimini sul rover fermo e si dà una botta sul naso: ora è a patata."
    ],
    "male": [
     "{A} segue la cartolina in cerca di Rimini, trova una spiaggia rossa e decide di fare le ferie lì a vita."
    ]
   }
  },
  "Teletrasporto Sperimentale": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} spedisce col teletrasporto un biglietto «siamo vivi»: a Terra lo trovano nel frigo di un tecnico.",
     "Col teletrasporto {A} manda un calzino con l'indirizzo sulla scrivania del direttore: ora sanno dov'è."
    ],
    "perde": [
     "{A} manda un messaggio col teletrasporto e parte pure la cabina: resta il tappetino."
    ],
    "ferito": [
     "Per salutare la Terra {A} infila la mano nel teletrasporto: torna dopo un minuto e formicola tantissimo."
    ],
    "male": [
     "Il teletrasporto manda l'SOS a una pizzeria marziana: {A} riceve due margherite e nessun soccorso."
    ]
   },
   "partenza": {
    "ok": [
     "Col teletrasporto {A} spedisce un panino sulla Terra: arriva intero, con la maionese al suo posto.",
     "Primo test: {A} manda il cuscino col teletrasporto, e dalla Terra arriva la ricevuta firmata."
    ],
    "perde": [
     "Il teletrasporto sperimentale parte vuoto con un «puf» e sparisce: a {A} resta il libretto."
    ],
    "ferito": [
     "{A} entra nel teletrasporto, esce tre metri più in là con le sopracciglia scambiate: che prurito."
    ],
    "male": [
     "{A} entra nel teletrasporto e si ritrova nella base accanto: la prossima prova è tra otto anni."
    ]
   },
   "finale": [
    "{A} preme il pulsante del teletrasporto, un lampo, e si ritrova nella propria cucina, sulla Terra!",
    "Il teletrasporto sperimentale funziona al primo colpo: {A} ricompare sulla Terra, con le ciabatte."
   ]
  },
  "Faro Rosso sulla Montagna": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} accende il faro rosso sulla montagna: un satellite lo vede e la Terra manda un «eccovi!».",
     "Il faro rosso sulla montagna lampeggia il nome di {A}: un astronomo in pigiama lo legge e telefona."
    ],
    "perde": [
     "{A} lascia il faro rosso acceso tutta la notte: la lampadina fa «poc» e la montagna torna buia."
    ],
    "ferito": [
     "{A} sale sulla montagna a pulire il faro rosso e rotola giù per un pezzo: ginocchia a cotoletta."
    ],
    "male": [
     "Le navi scambiano il faro rosso per un divieto di sosta e tirano dritto: {A} lo lucida ancora, da anni."
    ]
   },
   "partenza": {
    "ok": [
     "{A} guida la navetta di prova col faro rosso sulla montagna: atterra senza sbagliare di un metro.",
     "{A} punta il faro rosso sulla rampa: il motore si accende e la spia resta verde per tre secondi."
    ],
    "perde": [
     "Il faro rosso si stacca dalla cima, rotola e finisce in un crepaccio: {A} saluta la luce."
    ],
    "ferito": [
     "{A} guarda il faro rosso troppo da vicino: per ore vede un pallino rosso dappertutto."
    ],
    "male": [
     "La nave atterra al faro rosso, ma a piedi {A} ci mette tre giorni: la nave non aspetta."
    ]
   },
   "finale": [
    "La nave vede il faro rosso sulla montagna, atterra lì accanto e riporta {A} sulla Terra. A casa!",
    "Grazie al faro rosso sulla montagna la nave soccorso non sbaglia: {A} è sulla Terra per cena!"
   ]
  },
  "Fuochi d'Artificio": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "{A} lancia i fuochi d'artificio a forma di SOS: un telescopio li vede e la Terra risponde «arriviamo».",
     "Un botto rosa illumina il cielo: i fuochi d'artificio di {A} finiscono nel telegiornale serale."
    ],
    "perde": [
     "{A} accende i fuochi d'artificio in fretta: partono tutti insieme e resta solo la scatola."
    ],
    "ferito": [
     "Un petardo parte di lato e fa saltare {A} nella sabbia: orecchie che suonano la marcetta."
    ],
    "male": [
     "I fuochi d'artificio brillano di giorno e non li vede nessuno: {A} mette il pigiama e resta."
    ]
   },
   "partenza": {
    "ok": [
     "{A} lega un fuoco d'artificio alla sedia per collaudo: la sedia finisce sul tetto, il motore va!",
     "Con un fuoco d'artificio {A} segnala la pista: la navetta di passaggio la vede e rallenta."
    ],
    "perde": [
     "{A} prova i fuochi d'artificio come motore: scoppiano tutti insieme e non ne resta nemmeno uno."
    ],
    "ferito": [
     "La miccia dei fuochi d'artificio è corta: {A} scappa e inciampa, gomito grande come un'arancia."
    ],
    "male": [
     "{A} lega la tuta ai fuochi d'artificio, ma la miccia fa solo «pfff»: si resta su Marte a ridere."
    ]
   },
   "finale": [
    "Cento fuochi d'artificio legati a una cassa spingono {A} fino alla Terra: atterraggio a Capodanno!",
    "La nave soccorso vede i fuochi d'artificio di {A} e corre: a cena si festeggia a casa, sulla Terra."
   ]
  },
  "Traghetto Spaziale": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "Il traghetto spaziale passa e suona la sirena: il capitano avvisa la Terra che {A} è lì.",
     "{A} sventola il biglietto del traghetto spaziale e il capitano chiama la Terra con la sua radio."
    ],
    "perde": [
     "{A} tira un sasso col messaggio sul traghetto spaziale: il capitano si offende e non passa mai più."
    ],
    "ferito": [
     "La sirena del traghetto spaziale suona sopra la testa di {A}: orecchie come due campanacci."
    ],
    "male": [
     "D'inverno il traghetto spaziale salta Marte: {A} compra un maglione e si prepara a svernare."
    ]
   },
   "partenza": {
    "ok": [
     "Il traghetto spaziale fa una sosta di prova: {A} impara a salire dalla passerella. Ce la si fa!",
     "Il capitano del traghetto spaziale segna {A} sulla lista: c'è il posto, parte giovedì."
    ],
    "perde": [
     "Il traghetto spaziale salpa in anticipo: {A} vede la scia e resta con il biglietto."
    ],
    "ferito": [
     "{A} salta sulla passerella del traghetto spaziale che traballa: caviglia a polpettone."
    ],
    "male": [
     "Sul traghetto spaziale si sale con una valigia sola: {A} ne ha sette, non ne molla una e resta lì."
    ]
   },
   "finale": [
    "{A} sale sul traghetto spaziale, mangia un panino al bar di bordo e sbarca sulla Terra. A casa!",
    "Il traghetto spaziale molla gli ormeggi con {A} a poppa: tra poco si vede la Terra, casa!"
   ]
  },
  "Sonda con la Lettera": {
   "tag": "",
   "silenzio": {
    "ok": [
     "La sonda con la lettera arriva sulla Terra e finisce in prima pagina: ora tutti sanno dove sta {A}.",
     "{A} infila nella sonda con la lettera anche una foto col pollice in su: la Terra la mostra in TV."
    ],
    "perde": [
     "La sonda con la lettera parte storta e va in pezzi contro un sasso: {A} recupera solo il francobollo."
    ],
    "ferito": [
     "La sonda con la lettera parte a un pelo da {A}: il ciuffo vola dritto in alto e non scende più."
    ],
    "male": [
     "La sonda con la lettera arriva, ma il francobollo costa poco: torna a {A} con la multa, e nessun razzo."
    ]
   },
   "partenza": {
    "ok": [
     "La sonda torna con la risposta: «partite martedì». {A} segna il giorno sul calendario.",
     "La sonda con la lettera torna con la rotta disegnata sul retro: {A} la studia, manca poco!"
    ],
    "perde": [
     "{A} preme il tasto sbagliato: la sonda con la lettera parte verso Giove e non torna più."
    ],
    "ferito": [
     "{A} lecca cento francobolli per la sonda con la lettera: ora la lingua è azzurra e sa di colla."
    ],
    "male": [
     "La sonda con la lettera si mette in coda alla posta spaziale: {A} avrà risposta tra undici anni."
    ]
   },
   "finale": [
    "La lettera arriva a destinazione e il direttore manda un razzo: {A} rientra sulla Terra!",
    "La sonda con la lettera torna con un razzo al seguito: {A} sale a bordo e stasera cena sulla Terra."
   ]
  },
  "Gru Orbitale": {
   "tag": "",
   "silenzio": {
    "ok": [
     "La gru orbitale cala il gancio davanti alla base: {A} ci attacca un biglietto e la Terra risponde.",
     "{A} fa lampeggiare la gru orbitale in cielo: dalla Terra qualcuno dice «vi prendiamo, calma»."
    ],
    "perde": [
     "La gru orbitale aggancia l'antenna di {A}, si ingarbuglia e precipita dietro le dune: non si rialza."
    ],
    "ferito": [
     "Il gancio della gru orbitale sfiora la testa di {A}: casco storto e orecchie che fischiano."
    ],
    "male": [
     "La gru orbitale va in pausa pranzo per undici anni: {A} resta lì sotto a controllare l'ora."
    ]
   },
   "partenza": {
    "ok": [
     "La gru orbitale solleva {A} di qualche metro per prova, poi giù piano: si fa sul serio!",
     "Il gancio della gru orbitale arriva proprio sulla rampa: {A} si allena a centrarlo."
    ],
    "perde": [
     "La gru orbitale si ingrippa e lascia cadere il gancio nel cratere: {A} non lo vede più."
    ],
    "ferito": [
     "{A} si aggrappa al gancio della gru orbitale per prova e gira come un'altalena: capogiro."
    ],
    "male": [
     "La gru orbitale carica un bidone al posto di {A}, lo porta sulla Terra e non torna a prendere altro."
    ]
   },
   "finale": [
    "La gru orbitale prende {A} col gancio, delicatamente, e atterra in giardino, sulla Terra. Casa!",
    "Il gancio della gru orbitale tira su {A} fino a casa, sulla Terra, come un peluche vinto al luna park."
   ]
  },
  "Aereo a Razzo": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "{A} scrive SOS con la scia dell'aereo a razzo: un satellite la fotografa e avvisa la Terra.",
     "La radio dell'aereo a razzo è più forte di quella della base: a {A} rispondono «vi sentiamo»."
    ],
    "perde": [
     "{A} accende l'aereo a razzo per farsi vedere: quello parte senza pilota e non torna più."
    ],
    "ferito": [
     "Il rombo dell'aereo a razzo fa tremare la cabina: {A} ora ha il singhiozzo a motore."
    ],
    "male": [
     "{A} scrive con l'aereo a razzo, ma invece di SOS esce «OK»: la Terra è contenta e non manda nessuno."
    ]
   },
   "partenza": {
    "ok": [
     "L'aereo a razzo decolla di dieci metri e atterra dolce: {A} scende e fa l'inchino alla duna.",
     "Il motore dell'aereo a razzo si accende per tre secondi, e tre secondi fa non andava: {A} canta."
    ],
    "perde": [
     "L'aereo a razzo si stacca da terra prima che {A} salga e fa il giro dell'universo da solo."
    ],
    "ferito": [
     "La cloche dell'aereo a razzo scatta di colpo e centra {A} sul naso, che diventa viola."
    ],
    "male": [
     "L'aereo a razzo gira in tondo e torna sempre alla base: {A} rimette le pantofole per anni."
    ]
   },
   "finale": [
    "L'aereo a razzo taglia le nuvole e {A} atterra sulla pista sotto casa, tra i vicini al balcone.",
    "Con l'aereo a razzo {A} tira dritto fino alla Terra e parcheggia davanti al bar. A casa!"
   ]
  },
  "Rover fino alla Base Vicina": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} va col rover fino alla base vicina e usa la loro radio: dalla Terra rispondono «ricevuto».",
     "Alla base vicina c'è l'antenna buona: {A} ci arriva col rover e parla con la Terra per un'ora."
    ],
    "perde": [
     "Il rover si scarica a metà strada per la base vicina: {A} torna a piedi e lo lascia là."
    ],
    "ferito": [
     "{A} guida il rover fino alla base vicina su tutti i sassi: schiena che scricchiola."
    ],
    "male": [
     "Alla base vicina c'è il cartello «chiuso per ferie»: {A} torna indietro col rover e resta su Marte."
    ]
   },
   "partenza": {
    "ok": [
     "{A} arriva col rover alla base vicina e prenota il loro razzo: c'è posto, parte venerdì.",
     "Il rover fa il tragitto di prova fino alla base vicina in un'ora: {A} segna il record."
    ],
    "perde": [
     "Sulla strada per la base vicina il rover perde tutte le ruote: {A} lo lascia lì a fare da panchina."
    ],
    "ferito": [
     "{A} si sporge dal rover per salutare la base vicina e il casco prende un palo: testa che rimbomba."
    ],
    "male": [
     "Il razzo della base vicina parte mentre {A} è ancora per strada col rover: il prossimo tra nove anni."
    ]
   },
   "finale": [
    "Alla base vicina c'è un razzo con un posto libero: {A} sale e torna sulla Terra. A casa!",
    "Col rover {A} raggiunge la base vicina, sale sul razzo di tutti e in tre giorni è sulla Terra!"
   ]
  },
  "Boa Spaziale": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} ancora la boa spaziale su una roccia: lampeggia tutta la notte e la Terra risponde.",
     "La boa spaziale manda un bip fino alla Terra, e a {A} arriva subito un messaggino."
    ],
    "perde": [
     "La boa spaziale si stacca e {A} la vede salire come un palloncino, sempre lampeggiando."
    ],
    "ferito": [
     "{A} avvita la lampada della boa spaziale da troppo vicino: macchie viola davanti agli occhi."
    ],
    "male": [
     "La Terra scambia il lampeggio della boa spaziale per un semaforo rosso e non manda nessuno da {A}."
    ]
   },
   "partenza": {
    "ok": [
     "{A} accende la boa spaziale come faro di decollo: la navetta chiede «dove atterro?».",
     "La boa spaziale lampeggia il via, {A} prova il motore e il razzo si solleva di un palmo."
    ],
    "perde": [
     "La boa spaziale fa un bip fortissimo e si fonde: a {A} resta un pezzo di plastica tiepido."
    ],
    "ferito": [
     "{A} aggancia la boa spaziale e prende una scossetta: ora i capelli stanno in verticale."
    ],
    "male": [
     "Il lampeggio della boa spaziale attira solo un camion di mele: {A} ne compra due casse per svernare qui."
    ]
   },
   "finale": [
    "Una nave segue il bip della boa spaziale, carica {A} e fa rotta dritta verso la Terra. Casa!",
    "La boa spaziale non smette di lampeggiare: la trovano, e {A} torna sulla Terra in prima classe."
   ]
  },
  "Treno delle Astronavi": {
   "tag": "",
   "silenzio": {
    "ok": [
     "Passa il treno delle astronavi: {A} fa segno col fazzoletto e il capotreno chiama la Terra.",
     "{A} posa l'orecchio sul binario spaziale e affida un saluto al treno in arrivo: la Terra risponde."
    ],
    "perde": [
     "Il treno delle astronavi non si ferma, fa coriandoli della lettera di {A} e da lì non passa più."
    ],
    "ferito": [
     "Il fischio del treno delle astronavi fa tremare il casco di {A}: orecchie a sonaglio."
    ],
    "male": [
     "Il treno delle astronavi cambia percorso: fermata di Marte soppressa, e {A} lo scopre in stazione."
    ]
   },
   "partenza": {
    "ok": [
     "Il treno delle astronavi fa una fermata a richiesta: {A} prova il gradino, è comodo.",
     "Il capotreno spiega a {A} l'orario: il prossimo convoglio per la Terra passa sabato."
    ],
    "perde": [
     "Il treno delle astronavi parte con il bagaglio di {A}: dentro c'era il biglietto."
    ],
    "ferito": [
     "{A} salta sul gradino del treno delle astronavi, scivola e si fa un bel bernoccolo."
    ],
    "male": [
     "Il treno delle astronavi è in ritardo di diciotto anni: {A} si siede sulla valigia."
    ]
   },
   "finale": [
    "Il treno delle astronavi si ferma, {A} sale in carrozza e scende alla stazione della Terra. Casa!",
    "Con un posto accanto al finestrino sul treno delle astronavi, {A} torna sulla Terra in orario!"
   ]
  },
  "Razzo da Montare": {
   "tag": "",
   "silenzio": {
    "ok": [
     "Con il pezzo più lungo del razzo da montare {A} fa un'antenna: la Terra risponde «che fate?».",
     "{A} monta la radio del razzo da montare, pagina 12: per la prima volta si sente una voce dalla Terra."
    ],
    "perde": [
     "{A} lancia il razzo da montare per farsi notare: era a metà e i pezzi piovono ovunque."
    ],
    "ferito": [
     "{A} monta il razzo senza istruzioni e si avvita la manica al tavolo: che strappo al braccio."
    ],
    "male": [
     "Mancano tre viti al razzo da montare: {A} le ordina per posta, arrivano tra un anno."
    ]
   },
   "partenza": {
    "ok": [
     "{A} monta l'ultimo pezzo del razzo da montare: avanzano solo due viti, segno che va bene!",
     "Il razzo da montare si regge in piedi: {A} accende i motori di prova e ronzano tutti."
    ],
    "perde": [
     "Il razzo da montare crolla al primo soffio di vento e {A} si ritrova col sedere tra le viti."
    ],
    "ferito": [
     "{A} incastra il pezzo A nel pezzo B e il suo pollice nel pezzo C: che livido."
    ],
    "male": [
     "{A} monta il razzo al contrario: lo accende, si pianta sottoterra e il viaggio finisce lì."
    ]
   },
   "finale": [
    "L'ultima vite va al suo posto, il razzo da montare parte e {A} atterra sulla Terra. Incredibile!",
    "Il razzo da montare regge fino a casa, anche se storto: {A} scende sulla Terra a braccia alzate."
   ]
  },
  "Specchi Giganti": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} manda lampi di sole con gli specchi giganti: dalla Terra qualcuno risponde con una torcia.",
     "Con gli specchi giganti {A} scrive SOS nel cielo di Marte: un telescopio lo legge subito."
    ],
    "perde": [
     "Gli specchi giganti si staccano in una folata e {A} li vede rotolare come cerchi giù nel cratere."
    ],
    "ferito": [
     "Uno specchio gigante rimanda il sole in faccia a {A}: abbronzatura a forma di casco."
    ],
    "male": [
     "Gli specchi giganti illuminano il cratere e non la Terra: ci nasce un solarium, e {A} resta alla cassa."
    ]
   },
   "partenza": {
    "ok": [
     "Gli specchi giganti di {A} scaldano il motore gelato: fa un sospiro, poi si accende.",
     "Con gli specchi giganti {A} illumina la rampa di notte: la navetta di prova atterra sicura."
    ],
    "perde": [
     "Il motore fa un botto e manda a pezzi gli specchi giganti: {A} raccoglie schegge per tutta la sera."
    ],
    "ferito": [
     "{A} si spaventa del proprio riflesso gigante nello specchio e inciampa: gomito a palloncino."
    ],
    "male": [
     "Gli specchi giganti cuociono il motore di prova: si raffredderà tra anni, e {A} tira fuori le pantofole."
    ]
   },
   "finale": [
    "I lampi degli specchi giganti portano una nave soccorso: carica {A} e via verso la Terra!",
    "La nave segue il luccichio degli specchi giganti, prende a bordo {A} e torna sulla Terra. A casa!"
   ]
  },
  "Insegna Luminosa": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} accende l'insegna luminosa con scritto AIUTO: un satellite la fotografa e la Terra chiama.",
     "L'insegna di {A} lampeggia «PIZZA E SOS»: un astronomo affamato avvisa subito la Terra."
    ],
    "perde": [
     "{A} tiene l'insegna luminosa accesa tutta la notte: fa fumo e si spegne per sempre."
    ],
    "ferito": [
     "{A} cambia una lampadina dell'insegna luminosa e si scotta il naso: ora fa luce pure quello."
    ],
    "male": [
     "L'insegna luminosa dice «CHIUSO» per un guasto: la Terra ci crede e a {A} non manda nessuno."
    ]
   },
   "partenza": {
    "ok": [
     "{A} gira l'insegna luminosa a freccia verso il cielo: la navetta la segue e scende a salutare.",
     "Con l'insegna luminosa {A} illumina la rampa: tutti i tasti si vedono e il motore ronza."
    ],
    "perde": [
     "L'insegna luminosa fa corto col motore di prova e scoppia: a {A} restano in mano solo le lettere."
    ],
    "ferito": [
     "{A} trasporta l'insegna luminosa sulla testa e prende la scossa: capelli da porcospino."
    ],
    "male": [
     "L'insegna luminosa di {A} attira i marziani in cerca di un bar: si accampano sulla rampa, non si parte più."
    ]
   },
   "finale": [
    "Una nave vede l'insegna luminosa da lontano, scende e porta {A} dritto sulla Terra. Si torna!",
    "L'insegna luminosa fa da faro: la nave di soccorso arriva e {A} rientra sulla Terra, a casa."
   ]
  },
  "Videochiamata con la Terra": {
   "tag": "",
   "silenzio": {
    "ok": [
     "La videochiamata con la Terra si sblocca: {A} vede la zia che urla «vi vedo tutti!».",
     "{A} avvia la videochiamata con la Terra, tre secondi di silenzio e poi: «si sente, parlate»."
    ],
    "perde": [
     "La videochiamata con la Terra si blocca sulla faccia di un direttore e non riparte più: {A} la chiude."
    ],
    "ferito": [
     "{A} urla nella videochiamata con la Terra per farsi sentire: voce da anatra."
    ],
    "male": [
     "La videochiamata dice «connessione persa» ogni volta che {A} apre bocca: niente soccorsi."
    ]
   },
   "partenza": {
    "ok": [
     "In videochiamata la Terra mostra a {A} la mappa del rientro: sullo schermo c'è pure la data.",
     "Alla videochiamata un ingegnere dice a {A} come accendere il motore: funziona per tre secondi."
    ],
    "perde": [
     "La batteria finisce e la videochiamata si spegne: a {A} resta uno schermo nero per specchiarsi."
    ],
    "ferito": [
     "{A} si sporge tanto nella videochiamata con la Terra che sbatte la fronte sullo schermo: che gonfiore."
    ],
    "male": [
     "In videochiamata la Terra chiede a {A} di richiamare dopo le ferie: durano diciassette anni."
    ]
   },
   "finale": [
    "In videochiamata la Terra organizza tutto: un razzo scende, {A} sale e torna a casa!",
    "Dopo la videochiamata con la Terra parte la nave soccorso: {A} atterra e abbraccia la zia."
   ]
  },
  "Elicottero Marziano": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} sale con l'elicottero marziano sulla montagna più alta e la radio capta la Terra.",
     "Con l'elicottero marziano {A} disegna un cerchio gigante di polvere: un satellite lo vede."
    ],
    "perde": [
     "{A} manda l'elicottero marziano da solo a cercare segnale: non torna, arriva solo una cartolina."
    ],
    "ferito": [
     "Le pale dell'elicottero marziano alzano la sabbia fin nel casco di {A}: starnuti a raffica."
    ],
    "male": [
     "Dall'elicottero marziano nessun segnale: {A} scopre che è comodo per la spesa e alla Terra non pensa più."
    ]
   },
   "partenza": {
    "ok": [
     "L'elicottero marziano si alza fino alle nuvole rosa: {A} vede la nave di passaggio e saluta.",
     "{A} porta l'elicottero marziano sulla rampa: il motore fa le prove e non starnutisce più."
    ],
    "perde": [
     "L'elicottero marziano decolla vuoto per un tasto toccato da {A} e sparisce oltre il cratere."
    ],
    "ferito": [
     "{A} salta giù dall'elicottero marziano che gira ancora su se stesso: la testa vortica fino a domani."
    ],
    "male": [
     "L'elicottero marziano ha il serbatoio di un tosaerba: {A} arriva fino al prato dei vicini, e finisce lì."
    ]
   },
   "finale": [
    "L'elicottero marziano aggancia la nave in orbita, {A} sale e atterra sulla Terra, finalmente!",
    "Con l'elicottero marziano {A} raggiunge la navetta di linea e la sera suona il campanello di casa!"
   ]
  },
  "Paracadute al Contrario": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} apre il paracadute al contrario come una vela: sventola da lontano e la Terra lo fotografa.",
     "Sul paracadute al contrario {A} scrive AIUTO: un satellite lo legge e risponde subito."
    ],
    "perde": [
     "Il paracadute al contrario si gonfia di vento e sale senza {A}, a salutare le stelle."
    ],
    "ferito": [
     "{A} si arrotola nel paracadute al contrario per una prova e ne esce con un braccio addormentato."
    ],
    "male": [
     "Il paracadute al contrario si sgonfia sul più bello: dalla Terra pare un fazzoletto, e nessuno cerca {A}."
    ]
   },
   "partenza": {
    "ok": [
     "Il paracadute al contrario tira {A} di un metro in su: è la spinta giusta, funziona!",
     "{A} stende il paracadute al contrario sulla rampa: si gonfia in ordine, senza nodi."
    ],
    "perde": [
     "Il paracadute al contrario si impiglia in una roccia e si strappa: {A} ne fa stracci."
    ],
    "ferito": [
     "{A} parte di un palmo col paracadute al contrario e ricade di sedere: che botto."
    ],
    "male": [
     "Il paracadute al contrario porta {A} fino alla nuvola più vicina, poi giù. ¦ Andata e ritorno, su Marte."
    ]
   },
   "finale": [
    "Il paracadute al contrario si gonfia a mongolfiera, sale fino in cielo e porta {A} sulla Terra!",
    "{A} si lascia tirare dal paracadute al contrario fino a una nave in orbita, poi giù: casa!"
   ]
  },
  "Nave dei Minatori": {
   "tag": "",
   "silenzio": {
    "ok": [
     "La nave dei minatori passa sopra la base: {A} si sbraccia e il capitano avvisa la Terra.",
     "I minatori prestano a {A} la loro radio potente: dalla Terra risponde subito una voce."
    ],
    "perde": [
     "{A} saluta con la mano la nave dei minatori: loro pensano che vada tutto bene e riprendono il viaggio."
    ],
    "ferito": [
     "La nave dei minatori suona la sirena proprio sopra {A}: nelle orecchie un concerto di campane."
    ],
    "male": [
     "La nave dei minatori è al completo di sassi preziosi: per {A} il prossimo passaggio è tra sei anni."
    ]
   },
   "partenza": {
    "ok": [
     "La nave dei minatori lascia cadere a {A} un pacco: dentro c'è il biglietto per sabato.",
     "I minatori aiutano {A} a preparare la rampa: dopo una giornata, è liscia come un biliardo."
    ],
    "perde": [
     "La nave dei minatori si carica di rocce fino al tetto: {A} la vede ripartire senza fermarsi."
    ],
    "ferito": [
     "{A} scava coi minatori per pagare il passaggio: schiena piegata come un punto interrogativo."
    ],
    "male": [
     "I minatori imbarcano solo chi scava bene: il buco di {A} basta appena per un geranio, e la nave va."
    ]
   },
   "finale": [
    "La nave dei minatori carica {A} tra le pietre preziose e scarica tutto il bottino sulla Terra. Casa!",
    "{A} fa merenda coi minatori per tutto il viaggio e scende dalla loro nave sulla Terra. A casa!"
   ]
  },
  "Campana di Allarme": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "{A} suona la campana di allarme finché una nave di passaggio si ferma: «chi ha chiamato?».",
     "{A} batte la campana di allarme davanti al microfono della radio: la Terra risponde «sentito!»."
    ],
    "perde": [
     "{A} suona la campana di allarme così forte che si crepa: ora fa solo «toc»."
    ],
    "ferito": [
     "{A} suona la campana di allarme con la testa dentro: le orecchie fanno din don fino a cena."
    ],
    "male": [
     "{A} suona la campana di allarme fuori, dove il suono non viaggia: nessuno sente e Marte diventa casa."
    ]
   },
   "partenza": {
    "ok": [
     "{A} dà il via con la campana: al terzo rintocco il motore di prova si accende. Che precisione!",
     "{A} suona la campana: la navetta accosta, e il pilota promette di ripassare sabato."
    ],
    "perde": [
     "{A} appende la campana di allarme al razzo: al primo scossone cade e rotola nel cratere."
    ],
    "ferito": [
     "La corda della campana si arrotola attorno a {A}, che gira come una trottola fino a sera."
    ],
    "male": [
     "La campana di allarme sveglia il condominio marziano: multa a {A} e lavori sociali per dieci anni."
    ]
   },
   "finale": [
    "La campana di allarme chiama una nave soccorso: {A} sale a bordo e si fila dritti sulla Terra!",
    "Il rintocco della campana di allarme arriva fino alla Terra: partono a prendere {A}. Casa!"
   ]
  },
  "Giro Turistico in Vendita": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} chiama il numero del giro turistico in vendita: un operatore a Terra risponde «quanti siete?».",
     "La brochure del giro turistico ha un tasto «richiamami»: {A} lo preme e la Terra richiama."
    ],
    "perde": [
     "{A} vende l'ultimo biglietto del giro turistico a un marziano, per pagarsi la radio."
    ],
    "ferito": [
     "{A} resta in linea col call center del giro turistico così tanto che l'orecchio diventa rosso fuoco."
    ],
    "male": [
     "Il giro turistico è sempre al completo: {A} resta su Marte a fare da guida ai turisti, per anni."
    ]
   },
   "partenza": {
    "ok": [
     "Il pullman del giro turistico fa un sopralluogo: {A} vede che ha posti e sedili reclinabili.",
     "La guida del giro turistico saluta {A}: «lunedì passiamo, mettetevi in fila». Che speranza!"
    ],
    "perde": [
     "Il giro turistico parte pieno di marziani in gita e {A} resta col buono sconto."
    ],
    "ferito": [
     "{A} corre col biglietto in mano dietro al giro turistico: fiatone e singhiozzo da maratona."
    ],
    "male": [
     "Il giro turistico è andata e ritorno: dopo Saturno riporta {A} su Marte e saluta dal finestrino."
    ]
   },
   "finale": [
    "{A} sale sul giro turistico, fa la foto a Saturno e scende all'ultima fermata: la Terra, casa!",
    "Il giro turistico finisce nel parcheggio sotto casa: {A} torna sulla Terra con la calamita."
   ]
  },
  "Razzo di Bottiglie": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} lancia il razzo di bottiglie con un biglietto dentro: torna la risposta «vi abbiamo visti».",
     "Il razzo di bottiglie fa un arco luccicante: un satellite lo fotografa e la Terra richiama {A}."
    ],
    "perde": [
     "{A} spara il razzo di bottiglie per farsi notare: parte dritto oltre le nuvole e non si vede più."
    ],
    "ferito": [
     "Un tappo del razzo di bottiglie colpisce il casco di {A}: ora sente suonare le campane."
    ],
    "male": [
     "Le bottiglie del razzo finiscono nel bidone sbagliato: per pagare la multa {A} lavora quassù dieci anni."
    ]
   },
   "partenza": {
    "ok": [
     "Con la sedia legata al razzo di bottiglie {A} fa un salto di tre metri: la prova è riuscita!",
     "{A} riempie di gas l'ultima bottiglia del razzo, e tutta la cabina frizza: è la prima spinta vera."
    ],
    "perde": [
     "Il razzo di bottiglie scoppia in una schiuma allegra: {A} resta con una pila di vetri."
    ],
    "ferito": [
     "{A} agita il razzo di bottiglie prima di accendere: spruzzo in faccia e naso frizzantino."
    ],
    "male": [
     "Il razzo di bottiglie finisce le bollicine a metà rampa: {A} brinda alla prossima missione."
    ]
   },
   "finale": [
    "Mille bottiglie scoppiettano insieme e il razzo porta {A} fino alla Terra: atterra sul tetto di casa.",
    "Il razzo di bottiglie frizza fino alla Terra, e {A} atterra a casa brindando con la spremuta."
   ]
  },
  "Proiettore nel Cielo": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} proietta AIUTO sulle nuvole col proiettore nel cielo: dalla Terra rispondono con un razzetto.",
     "Il proiettore nel cielo manda la foto di {A} in mondovisione: la Terra risponde «che bel casco»."
    ],
    "perde": [
     "{A} lascia il proiettore nel cielo acceso tutta la notte: la lampada esplode in un coriandolo."
    ],
    "ferito": [
     "{A} guarda nell'obiettivo del proiettore nel cielo appena acceso: vede stelline per ore."
    ],
    "male": [
     "Il proiettore manda in cielo il filmino delle vacanze di {A}: la Terra ride e non pensa ai soccorsi."
    ]
   },
   "partenza": {
    "ok": [
     "{A} proietta una pista nel cielo: la navetta di prova la segue e scende giusta.",
     "Col proiettore nel cielo {A} manda l'ora della partenza: la nave di passaggio fa il segno OK."
    ],
    "perde": [
     "Il proiettore nel cielo fa fumo, poi buio: a {A} ora serve solo come sgabello."
    ],
    "ferito": [
     "{A} porta il proiettore nel cielo in cima al cratere: braccia di pasta frolla."
    ],
    "male": [
     "Il proiettore scrive in cielo «PARTENZA» al contrario: la nave lo prende per un addio e lascia lì {A}."
    ]
   },
   "finale": [
    "La Terra vede il proiettore nel cielo, manda un razzo e {A} torna a casa in prima fila!",
    "Il proiettore nel cielo disegna una freccia, la nave arriva, {A} sale e atterra sulla Terra."
   ]
  },
  "Girandola a Razzo": {
   "tag": "",
   "silenzio": {
    "ok": [
     "La girandola a razzo di {A} disegna un SOS a spirale: dalla Terra qualcuno scatta una foto.",
     "La girandola a razzo gira sul tetto e carica la radio: {A} sente «pronto? Qui la Terra»."
    ],
    "perde": [
     "La girandola a razzo di {A} prende troppo vento e si stacca: gira verso le stelle."
    ],
    "ferito": [
     "{A} tiene la girandola a razzo in mano mentre parte: fa tre giri e resta con la testa in tilt."
    ],
    "male": [
     "La girandola a razzo scrive un ghirigoro in cielo: la Terra lo mette in un museo e di {A} si scorda."
    ]
   },
   "partenza": {
    "ok": [
     "{A} monta la girandola a razzo sul carrello: fa il giro del cratere senza fermarsi. Funziona!",
     "Alla prova la girandola a razzo solleva {A} di un metro e la posa giù senza un graffio."
    ],
    "perde": [
     "La girandola a razzo parte per sbaglio e sparisce con un fischio: a {A} resta il bastoncino."
    ],
    "ferito": [
     "La girandola a razzo gira troppo vicina e a {A} resta un taglio di capelli a zig zag."
    ],
    "male": [
     "La girandola a razzo sa solo girare in tondo: {A} fa duemila giri e scende dov'era, su Marte."
    ]
   },
   "finale": [
    "La girandola a razzo gira a tutta velocità e porta {A} fino al giardino di casa, sulla Terra!",
    "Girando come una trottola, la girandola a razzo atterra in piazza: {A} è a casa, sulla Terra."
   ]
  },
  "Torneo di Calcio Interplanetario": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "{A} organizza il torneo di calcio interplanetario: la diretta arriva a Terra, che saluta.",
     "Il telecronista del torneo chiede «da dove giocate?»: {A} dice «Marte» e la Terra si sveglia."
    ],
    "perde": [
     "Una pioggia di sassi annulla il torneo interplanetario: a {A} avanza solo il fischietto."
    ],
    "ferito": [
     "{A} segna un gol al torneo, esulta con un salto altissimo e ricade di fianco: che livido."
    ],
    "male": [
     "Il torneo interplanetario dura ventisette turni e {A} ne passa uno: si resta su Marte ad allenarsi."
    ]
   },
   "partenza": {
    "ok": [
     "{A} vince il primo turno del torneo: il premio è un posto sulla navetta, ancora da confermare.",
     "Al torneo di calcio {A} fa tripletta: i marziani promettono un passaggio se arriva in finale."
    ],
    "perde": [
     "Il pallone del torneo finisce in orbita e il torneo si chiude: {A} resta con la sciarpa."
    ],
    "ferito": [
     "{A} tira il rigore con troppa grinta e si fa una caviglia a melone."
    ],
    "male": [
     "{A} sbaglia il rigore decisivo del torneo: la squadra con il posto per la Terra è l'altra."
    ]
   },
   "finale": [
    "{A} segna al novantesimo e il premio è un biglietto per la Terra: casa, e con la coppa!",
    "La coppa del torneo vale un volo: {A} atterra sulla Terra con il trofeo e la maglia sudata."
   ]
  },
  "Pizza a Domicilio": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} ordina una pizza a domicilio dalla Terra: il fattorino conferma l'indirizzo, Marte.",
     "La pizzeria risponde subito a {A}: «scusi, ci dite anche il piano?». Contatto trovato!"
    ],
    "perde": [
     "{A} finisce il credito ordinando dodici pizze: la pizzeria non richiama più."
    ],
    "ferito": [
     "La pizza di {A} arriva bollentissima e il formaggio brucia il palato: parla a mugugni."
    ],
    "male": [
     "La pizzeria consegna solo entro dieci chilometri: {A} aspetta una margherita e la prossima missione."
    ]
   },
   "partenza": {
    "ok": [
     "{A} prenota la pizza a domicilio con ritiro a bordo: il fattorino dice «arrivo venerdì».",
     "La pizza arriva a {A} con un atterraggio perfetto sulla rampa: «qui si scende bene». Ci siamo!"
    ],
    "perde": [
     "Il fattorino passa, lascia la pizza di {A} al vicino e chiude le consegne su Marte per sempre."
    ],
    "ferito": [
     "{A} mangia mezza pizza gigante prima di salire: ora ha la pancia a mappamondo."
    ],
    "male": [
     "Il fattorino della pizza ha un solo sedile, pieno di cartoni: saluta {A} dal finestrino e se ne va."
    ]
   },
   "finale": [
    "Il fattorino della pizza a domicilio lega {A} sul portapacchi e fa la consegna: indirizzo, la Terra!",
    "{A} paga la pizza e chiede un passaggio: arrivano sulla Terra ancora con la scatola calda."
   ]
  },
  "Fingere uno Sbarco Alieno": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} si mette un'antenna sul casco e finge lo sbarco alieno: la Terra risponde subito, allarmata.",
     "{A} filma un finto sbarco alieno e la Terra, incredula, chiede «ma quello è un umano?»."
    ],
    "perde": [
     "{A} usa l'ultima stoffa verde per il costume da alieno: al primo soffio si strappa."
    ],
    "ferito": [
     "{A} si dipinge di verde pure il visore, non vede lo spigolo e si fa una mano gonfia. ¦ E verde."
    ],
    "male": [
     "I marziani veri arrivano a protestare per lo sbarco finto: multa per {A} e niente soccorsi."
    ]
   },
   "partenza": {
    "ok": [
     "Il finto sbarco alieno attira una troupe della Terra: {A} si fa intervistare, buon segno!",
     "La Terra manda un drone a controllare l'alieno finto: {A} gli fa ciao con le antenne."
    ],
    "perde": [
     "Gli scienziati scoprono che l'alieno ha le ciabatte: la troupe se ne va, {A} si toglie le antenne."
    ],
    "ferito": [
     "{A} balla da alieno troppo a lungo per fingere lo sbarco: un ginocchio che fa clic."
    ],
    "male": [
     "La Terra crede allo sbarco alieno di {A} e si chiude in casa: nessun razzo parte per trent'anni."
    ]
   },
   "finale": [
    "La Terra manda un razzo a studiare l'alieno: {A} si toglie le antenne e sale a bordo. A casa!",
    "La troupe che filmava lo sbarco finto offre un passaggio e {A} torna sulla Terra in diretta."
   ]
  },
  "Abbonamento alla Navetta": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} chiama il numero sull'abbonamento alla navetta: una voce dalla Terra risponde «preso nota».",
     "L'abbonamento alla navetta ha un codice speciale: {A} lo trasmette e la Terra conferma il posto."
    ],
    "perde": [
     "{A} usa l'abbonamento alla navetta per livellare l'antenna: cade nella fessura, addio."
    ],
    "ferito": [
     "{A} stringe l'abbonamento alla navetta così tanto per ansia che si ritrova le dita di legno."
    ],
    "male": [
     "L'abbonamento di {A} risulta scaduto: l'ufficio rinnovi della navetta riapre tra dieci anni."
    ]
   },
   "partenza": {
    "ok": [
     "La navetta passa per una prova e legge l'abbonamento di {A}: «ci vediamo il mese prossimo!».",
     "{A} fa timbrare l'abbonamento alla navetta di prova: il timbro funziona, il posto è confermato!"
    ],
    "perde": [
     "La navetta chiede l'abbonamento, {A} lo sventola e il vento marziano se lo porta."
    ],
    "ferito": [
     "{A} corre dietro alla navetta con l'abbonamento in mano: fiatone e un polpaccio di marmo."
    ],
    "male": [
     "La navetta di {A} passa piena e tira dritto: la prossima è fra ventidue anni."
    ]
   },
   "finale": [
    "La navetta si ferma, {A} mostra l'abbonamento, si siede al finestrino e scende sulla Terra!",
    "Con l'abbonamento alla navetta in mano, {A} arriva sulla Terra puntuale come il 64 sotto casa."
   ]
  },
  "Pallone con l'Indirizzo": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} manda in alto il pallone con l'indirizzo: un satellite lo legge e la Terra risponde.",
     "Il pallone con l'indirizzo di {A} fluttua davanti a un telescopio: a Terra lo leggono a voce alta."
    ],
    "perde": [
     "Il pallone con l'indirizzo scoppia contro una roccia: a {A} resta il nodo."
    ],
    "ferito": [
     "{A} gonfia il pallone con l'indirizzo con la bocca finché ha le guance a palla."
    ],
    "male": [
     "Sul pallone l'indirizzo ha un numero sbagliato: i soccorsi bussano a Giove, e a {A} non bussa nessuno."
    ]
   },
   "partenza": {
    "ok": [
     "Il pallone con l'indirizzo torna indietro con una cartolina: «sabato si passa da {A}».",
     "{A} manda con il pallone una foto della rampa: a Terra dicono che è solida, via libera!"
    ],
    "perde": [
     "Il pallone con l'indirizzo prende il vento sbagliato e finisce su Giove: {A} lo saluta."
    ],
    "ferito": [
     "{A} si attacca al pallone per provare il volo: gran strappo alla spalla."
    ],
    "male": [
     "{A} si lega al pallone con l'indirizzo per tornare a casa: sale di un dito e resta lì a dondolare."
    ]
   },
   "finale": [
    "La nave segue il pallone con l'indirizzo, bussa proprio da {A} e si torna sulla Terra!",
    "Il pallone con l'indirizzo guida il soccorso fino alla base: {A} parte e atterra a casa."
   ]
  },
  "Antenna di Forchette": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} alza l'antenna di forchette e capta una ricetta dalla Terra: poi arriva un «ci siete?».",
     "L'antenna di forchette trema, fischia e parla: dall'altra parte la Terra saluta {A}."
    ],
    "perde": [
     "I vicini marziani smontano l'antenna di forchette per apparecchiare: a {A} resta un cucchiaio."
    ],
    "ferito": [
     "{A} appoggia la guancia all'antenna di forchette e si ritrova quattro puntini rossi in faccia."
    ],
    "male": [
     "L'antenna di forchette prende solo ricette marziane: {A} ci si appassiona e di tornare non parla più."
    ]
   },
   "partenza": {
    "ok": [
     "Con l'antenna di forchette {A} guida un razzo di prova: atterra proprio nel cerchio disegnato.",
     "{A} punta l'antenna di forchette verso il cielo: la navetta dice «vi ho trovati»."
    ],
    "perde": [
     "L'antenna di forchette si smonta al primo botto di motore: {A} raccoglie le posate."
    ],
    "ferito": [
     "{A} trasporta l'antenna di forchette in spalla e si ritrova una schiena a puntini."
    ],
    "male": [
     "L'antenna di forchette attira un fulmine di sabbia e si fonde: {A} aspetta la prossima missione."
    ]
   },
   "finale": [
    "L'antenna di forchette indica la rotta giusta e una nave porta {A} sulla Terra, in tempo per cena.",
    "Grazie all'antenna di forchette la nave soccorso trova il cratere: {A} rientra sulla Terra!"
   ]
  },
  "Domanda di Trasferimento": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} spedisce la domanda di trasferimento e l'ufficio a Terra risponde «protocollo ricevuto».",
     "La domanda di trasferimento arriva a un impiegato gentile, che chiama {A} per la marca da bollo."
    ],
    "perde": [
     "{A} fa la domanda di trasferimento sull'unica copia e la sabbia se la mangia."
    ],
    "ferito": [
     "{A} compila la domanda di trasferimento in sette copie: crampo alla mano scrivente."
    ],
    "male": [
     "Alla domanda di {A} manca la fototessera: se ne riparla al prossimo concorso, tra dodici anni."
    ]
   },
   "partenza": {
    "ok": [
     "La domanda di trasferimento passa al secondo ufficio: {A} festeggia, mancano solo tre timbri.",
     "Un impiegato a Terra legge la domanda di {A} e prenota il razzo: «confermiamo venerdì»."
    ],
    "perde": [
     "La domanda di trasferimento viene archiviata sotto «varie»: {A} non la rivede più."
    ],
    "ferito": [
     "{A} batte sulla scrivania per il quinto timbro mancante: polso a melanzana."
    ],
    "male": [
     "La domanda di trasferimento è accettata: destinazione Venere. {A} ringrazia e rimette via la valigia."
    ]
   },
   "finale": [
    "La domanda di trasferimento prende l'ultimo timbro: approvata, e {A} parte per la Terra!",
    "La domanda di trasferimento torna firmata: {A} sale sul volo di servizio e atterra a casa."
   ]
  },
  "Gara di Cucina in Diretta": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "{A} va in diretta con la gara di cucina: dalla Terra la seguono in tre milioni e rispondono.",
     "La gara di cucina di {A} inonda il web: uno chef chiama «dite dove siete, vi serve sale?»."
    ],
    "perde": [
     "{A} usa la telecamera della gara di cucina come vassoio: ci cade il sugo, fine delle trasmissioni."
    ],
    "ferito": [
     "{A} assaggia il piatto troppo piccante in diretta: faccia a peperone e lacrimoni."
    ],
    "male": [
     "La gara di cucina di {A} è così noiosa che la Terra cambia canale: nessuno verrà fin quassù."
    ]
   },
   "partenza": {
    "ok": [
     "In palio c'è il biglietto per la Terra: {A} vince la prima sfida ai fornelli e ci spera!",
     "Alla gara di cucina {A} fa un soufflé perfetto in bassa gravità: un giudice promette la navetta."
    ],
    "perde": [
     "Il soufflé vola a zonzo in bassa gravità, centra la telecamera di {A} e la diretta finisce lì."
    ],
    "ferito": [
     "{A} si scotta il dito sulla padella in diretta: ora è grosso come una salsiccia."
    ],
    "male": [
     "La gara di cucina di {A} va ai supplementari e poi alla seconda stagione: la nave parte intanto."
    ]
   },
   "finale": [
    "La gara di cucina va in mondovisione: la Terra manda un'astronave e {A} torna a casa col trofeo.",
    "{A} vince la gara di cucina in diretta e il premio è il ritorno: sulla Terra con il grembiule!"
   ]
  },
  "Canzone da Primo Posto": {
   "tag": "r",
   "silenzio": {
    "ok": [
     "{A} canta alla radio la canzone da primo posto: a Terra la richiedono in tutte le stazioni.",
     "La canzone di {A} fa il giro del mondo: un fan capisce che arriva da Marte e avvisa tutti."
    ],
    "perde": [
     "{A} canta la canzone così tante volte che perde la melodia e non la ritrova più."
    ],
    "ferito": [
     "{A} prende l'acuto finale della canzone e la voce diventa da porta che cigola."
    ],
    "male": [
     "La canzone va prima in classifica ma senza nome: la Terra balla, e di {A} non sa niente nessuno."
    ]
   },
   "partenza": {
    "ok": [
     "La casa discografica chiama {A} dalla Terra: «vi mandiamo il razzo per il concerto, a maggio».",
     "Il ritornello di {A} fa suonare la navetta di passaggio, che si ferma a chiedere l'autografo."
    ],
    "perde": [
     "La canzone scende dal primo al centesimo posto: a {A} la casa discografica non scrive più."
    ],
    "ferito": [
     "{A} balla la canzone da primo posto sulla rampa e si fa un colpo della strega."
    ],
    "male": [
     "I marziani chiedono a {A} il bis, poi altri tre bis: quando finisce, la nave è già partita."
    ]
   },
   "finale": [
    "La canzone è al primo posto, la Terra manda un aereo privato e {A} torna a casa per il tour mondiale!",
    "La casa discografica organizza il rientro: {A} atterra sulla Terra cantando il ritornello."
   ]
  },
  "Robot Postino": {
   "tag": "",
   "silenzio": {
    "ok": [
     "Il robot postino parte con la lettera di {A} e torna con la risposta della Terra in tre minuti.",
     "{A} attacca al robot postino un microfono: e la Terra, chiacchierando col robot, risponde."
    ],
    "perde": [
     "Il robot postino parte per consegnare il SOS di {A}: fa la pausa pranzo su Venere, per sempre."
    ],
    "ferito": [
     "Il robot postino consegna il pacco in testa a {A}: che suono di campana nelle orecchie."
    ],
    "male": [
     "Il robot postino riporta la lettera: «mittente sconosciuto». Nessuno verrà a prendere {A}."
    ]
   },
   "partenza": {
    "ok": [
     "Il robot postino porta a {A} l'orario della nave di rientro: c'è, ed è lunedì prossimo.",
     "{A} fa salire una valigia sul robot postino per prova: decolla e la riporta, perfetto."
    ],
    "perde": [
     "Il robot postino salta sul razzo di un altro pianeta e a {A} lascia solo il cappello."
    ],
    "ferito": [
     "{A} si aggrappa al robot postino, che sfreccia: braccia lunghe come spaghetti."
    ],
    "male": [
     "{A} si spedisce col robot postino, ma l'indirizzo è sbagliato: consegna riuscita, su Marte."
    ]
   },
   "finale": [
    "Il robot postino torna con una nave e un cartellino: per {A} consegna urgente sulla Terra!",
    "{A} si fa imballare dal robot postino, con la scritta «fragile», e arriva sulla Terra."
   ]
  },
  "Ombrello a Reazione": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} vola con l'ombrello a reazione sopra il cratere e la radio prende la Terra.",
     "Con l'ombrello a reazione {A} disegna un cuore di fumo: un satellite lo fotografa."
    ],
    "perde": [
     "L'ombrello a reazione parte da solo e {A} lo vede sparire col manico in su."
    ],
    "ferito": [
     "L'ombrello a reazione si apre in faccia a {A}: naso a palloncino."
    ],
    "male": [
     "L'ombrello a reazione porta {A} sul cratere più lontano: quando torna a piedi, i soccorsi se ne sono andati."
    ]
   },
   "partenza": {
    "ok": [
     "{A} prova l'ombrello a reazione: si solleva di un metro sopra la sabbia. Funziona!",
     "Con l'ombrello a reazione {A} raggiunge il tetto della base senza scale: la prova va!"
    ],
    "perde": [
     "L'ombrello a reazione si rivolta col vento e si rompe: a {A} resta il manico."
    ],
    "ferito": [
     "{A} impugna l'ombrello a reazione storto e gira come un fuso: capogiro e sabbia nel casco."
    ],
    "male": [
     "L'ombrello a reazione ha benzina per tre metri: {A} vola fino al divano, e il viaggio finisce lì."
    ]
   },
   "finale": [
    "L'ombrello a reazione porta {A} fino alla nave di passaggio, che fila dritta sulla Terra: casa!",
    "{A} apre l'ombrello a reazione, vola fino alla Terra e scende sul marciapiede sotto casa."
   ]
  },
  "Contare le Pecore": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} conta le pecore nel microfono acceso: a Terra qualcuno sente «451» e risponde «452».",
     "{A} dorme come un ghiro contando le pecore e sogna la frequenza giusta: la prova, e risponde la Terra."
    ],
    "perde": [
     "{A} conta le pecore fino a diecimila, perde il conto e giura di non contarle mai più."
    ],
    "ferito": [
     "{A} si addormenta contando le pecore contro la radio: ha i tasti stampati sulla guancia."
    ],
    "male": [
     "{A} conta tante pecore alla radio che si addormenta tutta la Terra: nessuno verrà fin quassù."
    ]
   },
   "partenza": {
    "ok": [
     "{A} conta le pecore fino al via: il motore si accende a pecora numero cento. Che ritmo!",
     "Contando le pecore {A} fa un sonnellino e si sveglia con tutta l'energia per la prova."
    ],
    "perde": [
     "{A} si addormenta contando le pecore e il razzo delle prove se ne va senza pilota."
    ],
    "ferito": [
     "Contando le pecore, {A} crolla sul pavimento: si sveglia con la schiena a fisarmonica."
    ],
    "male": [
     "{A} si concentra sulle pecore e perde l'ora del lancio: la prossima è tra sette anni."
    ]
   },
   "finale": [
    "Alla pecora numero mille {A} apre gli occhi: la nave soccorso è arrivata, e si torna sulla Terra!",
    "{A} conta pecore per tutto il viaggio di ritorno e arriva sulla Terra alla pecora diecimila. A casa!"
   ]
  },
  "Il Piano Scritto sul Tovagliolo": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} legge il piano sul tovagliolo: punto uno, «chiamare la Terra». Chiama, e rispondono!",
     "{A} sventola il tovagliolo col piano davanti all'oblò: un satellite lo legge a fatica e avvisa."
    ],
    "perde": [
     "{A} usa il tovagliolo col piano per soffiarsi il naso: addio strategia."
    ],
    "ferito": [
     "{A} legge il piano sul tovagliolo scritto piccolissimo: occhi a fessura e mal di testa."
    ],
    "male": [
     "Il punto due del piano sul tovagliolo è sotto il sugo: {A} lo salta, fonde il motore e non si parte più."
    ]
   },
   "partenza": {
    "ok": [
     "Il piano sul tovagliolo dice «premi il verde»: {A} preme, e il motore tossisce per la prima volta.",
     "{A} segue il piano sul tovagliolo: tre mosse riuscite su tre, una prova da manuale."
    ],
    "perde": [
     "Il tovagliolo col piano vola via nel momento clou: {A} va a braccio e sbaglia pulsante."
    ],
    "ferito": [
     "{A} segue il piano sul tovagliolo alla lettera, «saltare»: salta nella buca e si storce una caviglia."
    ],
    "male": [
     "Il piano sul tovagliolo finisce a «poi vediamo»: {A} vede il razzo andarsene."
    ]
   },
   "finale": [
    "Punto per punto il piano sul tovagliolo funziona: {A} sale sul razzo e torna sulla Terra!",
    "{A} segue il piano sul tovagliolo fino all'ultima riga: «scendi a casa». E scende, sulla Terra!"
   ]
  },
  "La Mappa della Metropolitana": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} legge alla radio la mappa della metropolitana: un autista a Terra capisce e risponde «arrivo».",
     "Sulla mappa della metropolitana {A} trova a penna un numero per lo spazio: lo chiama e rispondono."
    ],
    "perde": [
     "{A} fa un aeroplanino con la mappa della metropolitana per lanciare l'SOS: vola via nel buio."
    ],
    "ferito": [
     "{A} legge le fermate minuscole della mappa della metropolitana: ora ha gli occhi strabici."
    ],
    "male": [
     "{A} chiama il numero sbagliato della mappa: risponde l'ufficio oggetti smarriti, che non manda razzi."
    ]
   },
   "partenza": {
    "ok": [
     "Sulla mappa della metropolitana {A} scova una fermata «Marte»: allora qualcuno passa di qui!",
     "{A} disegna sulla mappa il percorso di ritorno: la navetta lo legge e conferma la prova."
    ],
    "perde": [
     "La mappa della metropolitana si strappa in due alla prima curva: a {A} resta metà Terra."
    ],
    "ferito": [
     "{A} corre seguendo la mappa della metropolitana e centra col naso un masso."
    ],
    "male": [
     "{A} sbaglia linea sulla mappa e finisce al condominio marziano: lì fermate per la Terra non ce ne sono."
    ]
   },
   "finale": [
    "{A} segue la mappa della metropolitana fino al capolinea: l'uscita è proprio sotto casa, sulla Terra!",
    "La mappa della metropolitana porta {A} alla navetta giusta: cambio sulla Luna, poi Terra. A casa!"
   ]
  },
  "Il Costume da Supereroe": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} mette il costume da supereroe sopra la tuta e sventola il mantello: un satellite lo fotografa.",
     "Col costume da supereroe {A} appare in un telegiornale: la Terra chiama «chi è che vola lassù?»."
    ],
    "perde": [
     "Il mantello del costume da supereroe di {A} si impiglia in un sasso e si strappa in due."
    ],
    "ferito": [
     "{A} prova a volare col costume da supereroe dal tetto della base: ginocchio a palloncino."
    ],
    "male": [
     "La Terra vede il costume da supereroe, pensa alla scena di un film e a {A} non manda nessuno."
    ]
   },
   "partenza": {
    "ok": [
     "{A} col costume da supereroe salta sulla rampa: con la gravità di Marte fa un balzo enorme!",
     "La navetta vede il mantello del costume di {A} e rallenta: «un collega?», chiede il pilota."
    ],
    "perde": [
     "Il costume da supereroe finisce nel motore del razzo: {A} lo recupera a brandelli."
    ],
    "ferito": [
     "{A} fa il lancio da supereroe col costume e atterra a pancia: fiatone e singhiozzo."
    ],
    "male": [
     "{A} si convince di tornare volando col costume: saltella per mesi e non lascia mai Marte."
    ]
   },
   "finale": [
    "La Terra vuole vedere quel mantello da vicino: manda un razzo, {A} sale al volo e torna a casa!",
    "Col costume da supereroe {A} si fa notare da una nave, che dà il passaggio fino alla Terra."
   ]
  },
  "Il Razzo Gonfiabile": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} gonfia il razzo gonfiabile e lo lega alla base: si vede da lontano e la Terra chiama.",
     "Il razzo gonfiabile diventa un palo per l'antenna di {A}: dalla Terra si sente «forte e chiaro»."
    ],
    "perde": [
     "{A} fa volare il razzo gonfiabile per farsi notare: una roccia appuntita lo buca, «pfff»."
    ],
    "ferito": [
     "{A} gonfia il razzo gonfiabile con il fiato finché vede le stelle: che capogiro."
    ],
    "male": [
     "Il razzo gonfiabile sembra un pallone da spiaggia: la Terra pensa a una vacanza e lascia lì {A}."
    ]
   },
   "partenza": {
    "ok": [
     "{A} prova il razzo gonfiabile: si alza come una mongolfiera di due metri, che meraviglia!",
     "Il razzo gonfiabile si riempie fino a diventare sodo: {A} si siede dentro e fa la prova dei sedili."
    ],
    "perde": [
     "Il razzo gonfiabile si buca su un sasso e schizza per tutto il cratere: {A} ritrova solo uno straccio."
    ],
    "ferito": [
     "Il razzo gonfiabile rimbalza contro {A}, che vola a sedere e cammina da pinguino."
    ],
    "male": [
     "Il razzo gonfiabile ha un buchino: {A} lo rattoppa, il razzo perde, e va avanti così per anni."
    ]
   },
   "finale": [
    "Il razzo gonfiabile si riempie, parte come un palloncino e porta {A} fino alla Terra!",
    "{A} atterra col razzo gonfiabile in piscina, rimbalza tre volte e saluta: è sulla Terra, a casa!"
   ]
  },
  "I Tacchi Battuti Tre Volte": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} batte i tacchi tre volte vicino al microfono: la Terra lo prende per un codice e risponde.",
     "{A} batte i tacchi tre volte accanto al microfono: sulla Terra pare un segnale in codice, e rispondono."
    ],
    "perde": [
     "{A} batte i tacchi con troppa forza e uno si stacca: la magia finisce zoppa."
    ],
    "ferito": [
     "{A} batte i tacchi tre volte su un sasso: caviglia gonfia come un bombolone."
    ],
    "male": [
     "{A} batte i tacchi e dice «casa»: si ritrova nella base, che a quanto pare è casa."
    ]
   },
   "partenza": {
    "ok": [
     "{A} batte i tacchi tre volte accanto al motore: al terzo colpo una molla si sblocca e si accende!",
     "I tacchi battuti a tempo aiutano {A} a contare il via: la prova riesce con ritmo perfetto."
    ],
    "perde": [
     "Al terzo tacco uno stivale di {A} vola via in bassa gravità e non ricade più."
    ],
    "ferito": [
     "{A} batte i tacchi tre volte con entusiasmo, vola in alto e ricade di sedere: per ore non si siede."
    ],
    "male": [
     "{A} batte i tacchi per due ore aspettando la magia, e la nave intanto riparte senza passeggeri."
    ]
   },
   "finale": [
    "Al terzo tacco {A} scopre il tastino dello stivale, chiama il razzo e torna sulla Terra!",
    "Un tacco, due, tre: passa un razzo, sente il ritmo, carica {A} e fa rotta a casa!"
   ]
  },
  "Il Cuore di Sassolini": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} fa un cuore di sassolini enorme: un satellite lo vede, la Terra risponde «che carini».",
     "Il cuore di sassolini di {A} finisce nelle foto del satellite: e la Terra chiama subito."
    ],
    "perde": [
     "La sabbia spazza il cuore di sassolini di {A}: ne resta giusto uno, in tasca."
    ],
    "ferito": [
     "A forza di raccogliere mille sassolini per il cuore, {A} si ritrova la schiena a ponte."
    ],
    "male": [
     "Visto dal satellite, il cuore di sassolini di {A} pare una ciambella: la Terra ride e non viene."
    ]
   },
   "partenza": {
    "ok": [
     "{A} mette il cuore di sassolini vicino alla rampa: la navetta di passaggio si commuove e suona.",
     "La nave trova subito il cuore di sassolini di {A} e fa un atterraggio di prova perfetto."
    ],
    "perde": [
     "Il motore del razzo di prova risucchia il cuore di sassolini: a {A} resta un buco nella sabbia."
    ],
    "ferito": [
     "{A} porta il sassolino più grosso del cuore e se lo fa cadere sul piede: alluce a lampadina."
    ],
    "male": [
     "La nave vede il cuore di sassolini di {A}, pensa a un appuntamento e gira al largo per discrezione."
    ]
   },
   "finale": [
    "La nave segue il cuore di sassolini e atterra proprio lì: {A} sale, e si torna sulla Terra!",
    "La foto del cuore di sassolini fa il giro del mondo: partono in tanti e {A} torna a casa."
   ]
  },
  "Un Palloncino Solo": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} lega al palloncino un biglietto: sale alto, un satellite lo vede e la Terra richiama.",
     "Il palloncino rosso di {A} galleggia davanti a un telescopio: sulla Terra chiedono di chi è."
    ],
    "perde": [
     "Il palloncino di {A} scappa dalle dita e diventa un puntino rosso fra le stelle."
    ],
    "ferito": [
     "{A} gonfia il palloncino troppo vicino alla faccia: scoppia, e il naso diventa rosso fuoco."
    ],
    "male": [
     "Il palloncino di {A} sale, sale e scoppia a metà: nessun messaggio arriva alla Terra."
    ]
   },
   "partenza": {
    "ok": [
     "{A} attacca il palloncino al sedile per provare il peso: si alza, poco ma si alza!",
     "Il palloncino fa da manica a vento: {A} trova il momento giusto per la prova di lancio."
    ],
    "perde": [
     "Il palloncino di {A} fa un fischio, sgonfiandosi, e plana via dal cratere."
    ],
    "ferito": [
     "{A} si attorciglia il filo del palloncino al dito, che diventa viola come una prugna."
    ],
    "male": [
     "{A} si appende al palloncino per raggiungere la nave, non si alza di un dito e la nave parte."
    ]
   },
   "finale": [
    "Il palloncino di {A} guida la nave fino alla base: si sale a bordo e si parte per la Terra!",
    "{A} si tiene al palloncino, il vento solare lo gonfia e si torna a casa, sulla Terra!"
   ]
  },
  "Le Candeline in Fila": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} mette le candeline in fila come SOS: dalla Terra vedono una torta e chiedono notizie.",
     "Le candeline in fila accese nella base si vedono dall'oblò: un satellite le fotografa e {A} saluta."
    ],
    "perde": [
     "{A} accende tutte le candeline in una volta: si squagliano in un laghetto rosa."
    ],
    "ferito": [
     "{A} si china sulle candeline in fila e si ritrova un ciuffo arrostito a forma di virgola."
    ],
    "male": [
     "La Terra vede le candeline di {A}, crede a una festa e annulla il soccorso: auguri, e si resta qui."
    ]
   },
   "partenza": {
    "ok": [
     "{A} usa le candeline in fila come luci di pista: la navetta atterra per la prova, dritta.",
     "{A} segna la pista di prova con le candeline: il razzetto sale e torna proprio nel mezzo."
    ],
    "perde": [
     "Il vento del motore spegne e disperde le candeline: {A} resta con il fiammifero in mano."
    ],
    "ferito": [
     "{A} scavalca le candeline in fila e la gamba si scotta: cammina un po' come un fenicottero."
    ],
    "male": [
     "Le candeline si spengono prima del lancio: {A} cerca la scaletta al buio fino a quando il razzo non c'è più."
    ]
   },
   "finale": [
    "La nave vede le candeline in fila, atterra proprio tra le luci e riporta {A} sulla Terra!",
    "Le candeline in fila segnano la pista, il razzo atterra e riparte con {A}: destinazione Terra, casa!"
   ]
  },
  "La Rincorsa": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} prende la rincorsa e salta altissimo sventolando le braccia: un satellite lo fotografa.",
     "Con una rincorsa {A} salta fino all'antenna, la raddrizza e la Terra risponde."
    ],
    "perde": [
     "{A} prende la rincorsa verso l'antenna, inciampa e giura di non correre mai più."
    ],
    "ferito": [
     "{A} prende la rincorsa e atterra contro un masso: naso schiacciato e voce da paperella."
    ],
    "male": [
     "{A} fa la rincorsa e salta altissimo, ma la Terra guardava da un'altra parte. Niente soccorsi, solo fiatone."
    ]
   },
   "partenza": {
    "ok": [
     "{A} prova la rincorsa: sette metri di salto in un colpo solo. Al razzo si arriva di corsa!",
     "Una rincorsa lunga e {A} arriva di slancio in cima alla scaletta del razzo: prova riuscita."
    ],
    "perde": [
     "La rincorsa di {A} finisce nella sabbia molle: le gambe affondano e il piano anche."
    ],
    "ferito": [
     "{A} fa una rincorsa lunga mezzo cratere e arriva con la milza che punge e il fischio da teiera."
    ],
    "male": [
     "{A} fa una rincorsa perfetta e un salto perfetto, poi ricade su Marte: la Terra è troppo lontana."
    ]
   },
   "finale": [
    "{A} prende la rincorsa, salta dentro la nave in partenza e torna sulla Terra. A casa!",
    "Con un'ultima rincorsa {A} afferra la scaletta del razzo e sale: destinazione Terra!"
   ]
  },
  "Il Frigorifero a Razzo": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} apre e chiude il frigorifero a razzo: la lucina lampeggia come un faro e la Terra risponde.",
     "Il frigorifero a razzo vola basso col biglietto attaccato: lo vede un satellite e la Terra chiama {A}."
    ],
    "perde": [
     "{A} manda il frigorifero a razzo come messaggio: decolla pieno di yogurt e non torna."
    ],
    "ferito": [
     "{A} sta troppo con la testa nel frigorifero a razzo per lanciare l'SOS: naso ghiacciato."
    ],
    "male": [
     "Il frigorifero a razzo parte a testa in giù e si pianta nella sabbia: per {A} niente Terra, solo ghiaccioli."
    ]
   },
   "partenza": {
    "ok": [
     "{A} accende il frigorifero a razzo: si alza di un metro, e il latte non si è nemmeno mosso.",
     "Il frigorifero a razzo ronza forte come non mai: motore in gran forma, e {A} applaude."
    ],
    "perde": [
     "Il frigorifero a razzo parte senza avvisare, sfreccia e lascia a {A} le calamite."
    ],
    "ferito": [
     "{A} entra nel frigorifero a razzo per provarlo e ne esce col ciuffo congelato a punta."
    ],
    "male": [
     "Nel frigorifero a razzo c'è un posto solo ed è già del formaggio: decolla, e {A} fa ciao con la mano."
    ]
   },
   "finale": [
    "{A} si chiude nel frigorifero a razzo con un panino e atterra sulla Terra: a casa!",
    "Il frigorifero a razzo plana in giardino: {A} apre lo sportello, è sulla Terra, con lo yogurt."
   ]
  },
  "Il Calendario coi Giorni Cancellati": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} mostra il calendario coi giorni cancellati alla telecamera: dalla Terra contano e chiamano.",
     "Sul calendario coi giorni cancellati {A} trova la data della finestra radio: sente «pronto!»."
    ],
    "perde": [
     "{A} brucia le pagine del calendario per fare segnali di fumo: resta solo la copertina."
    ],
    "ferito": [
     "{A} cancella i giorni con tanta foga che si ritrova con il polso rigido."
    ],
    "male": [
     "Al calendario di {A} manca un mese: il collegamento con la Terra era trenta giorni fa."
    ]
   },
   "partenza": {
    "ok": [
     "Il calendario segna «oggi» con un cerchio: {A} scopre che passa la navetta di prova. Eccola!",
     "{A} conta i giorni sul calendario e calcola la finestra di lancio: i conti tornano."
    ],
    "perde": [
     "Il vento strappa tutte le pagine del calendario di {A}: in mano resta solo il chiodo."
    ],
    "ferito": [
     "{A} si stende a studiare il calendario e si addormenta: schiena di cartone."
    ],
    "male": [
     "Sul calendario di {A} manca una crocetta: il razzo per la Terra è partito ieri."
    ]
   },
   "finale": [
    "Cade l'ultima casella del calendario: arriva la nave e porta {A} sulla Terra!",
    "{A} segna la crocetta sull'ultimo giorno del calendario, sale sul razzo e atterra a casa!"
   ]
  },
  "La Recensione a Una Stella": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} scrive una recensione a una stella: il venditore di razzi, a Terra, risponde in un minuto.",
     "La recensione a una stella di {A} diventa virale: l'assistenza chiama dalla Terra, preoccupata."
    ],
    "perde": [
     "{A} scrive la recensione a una stella tutta in maiuscolo: il sito la prende male e blocca l'account."
    ],
    "ferito": [
     "{A} digita la recensione a una stella con tanta rabbia che resta col dito gonfio."
    ],
    "male": [
     "Il venditore risponde alla recensione «ci dispiace» e chiude la pratica: nessuno verrà a prendere {A}."
    ]
   },
   "partenza": {
    "ok": [
     "Dopo la recensione a una stella il venditore manda il pezzo mancante: {A} lo monta e il motore va!",
     "La recensione a una stella fa il miracolo: la ditta manda un tecnico e {A} fa la prima prova."
    ],
    "perde": [
     "La ditta offre un buono sconto per togliere la recensione: {A} accetta e ci fa un segnalibro."
    ],
    "ferito": [
     "{A} aspetta il tecnico davanti alla porta finché si addormenta sullo scalino: collo di legno."
    ],
    "male": [
     "La ditta, offesa dalla recensione a una stella, cancella il razzo di {A}: il prossimo tra un anno."
    ]
   },
   "finale": [
    "La ditta, per togliere la recensione, manda un razzo gratis: {A} torna sulla Terra in business!",
    "{A} promette cinque stelle e il venditore arriva di corsa col razzo: si torna sulla Terra!"
   ]
  },
  "L'Ascensore del Condominio": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} preme il tasto allarme dell'ascensore del condominio: risponde il portiere, sulla Terra!",
     "La musichetta dell'ascensore del condominio si sente nello spazio: un satellite risponde a {A}."
    ],
    "perde": [
     "{A} preme tutti i tasti dell'ascensore del condominio: va giù e non torna su."
    ],
    "ferito": [
     "L'ascensore del condominio si chiude sul gomito di {A}: un gonfiore a pesca."
    ],
    "male": [
     "L'ascensore del condominio si ferma tra due piani: {A} aspetta il tecnico, che arriva fra anni."
    ]
   },
   "partenza": {
    "ok": [
     "{A} prova l'ascensore del condominio: sale di dodici piani oltre il tetto. Che vista!",
     "L'ascensore del condominio risponde al tasto «Terra» con un bip: {A} si sfrega le mani."
    ],
    "perde": [
     "L'ascensore del condominio si mette fuori servizio per sempre: a {A} resta il bottone in mano."
    ],
    "ferito": [
     "{A} salta nell'ascensore del condominio in partenza e ci rimette un bernoccolo."
    ],
    "male": [
     "L'ascensore del condominio si ferma al piano terra di Marte, {A} scende e quello riparte vuoto."
    ]
   },
   "finale": [
    "{A} schiaccia «Terra» nell'ascensore del condominio, una musichetta e le porte si aprono a casa!",
    "L'ascensore del condominio sale, sale, sale: {A} esce nell'androne di casa, sulla Terra."
   ]
  },
  "La Canna da Pesca Lanciata in Alto": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} lancia in alto la canna da pesca con la radiolina in punta e sente la voce della Terra.",
     "La lenza lanciata in alto aggancia un satellite: {A} gira il mulinello e la Terra risponde."
    ],
    "perde": [
     "{A} lancia la canna da pesca con troppa forza: vola nello spazio e non si ferma più."
    ],
    "ferito": [
     "La lenza ricade addosso a {A} e si annoda dappertutto: ne esce una mummia con le ciabatte."
    ],
    "male": [
     "La lenza aggancia solo un sasso volante: a {A} tocca aspettare la prossima missione."
    ]
   },
   "partenza": {
    "ok": [
     "{A} lancia la canna da pesca: l'amo aggancia la scaletta di una nave e la fa rallentare.",
     "Con la canna lanciata in alto {A} misura la distanza: la nave di passaggio è a tiro di lenza!"
    ],
    "perde": [
     "La nave aggancia l'amo di {A}, strappa la canna di mano e prosegue come niente fosse."
    ],
    "ferito": [
     "{A} lancia la canna all'indietro con slancio e si piega con un colpo della strega."
    ],
    "male": [
     "L'amo manca la nave di dieci metri, {A} non fa in tempo a rifare il lancio: anni di attesa."
    ]
   },
   "finale": [
    "L'amo aggancia la nave per la Terra, {A} si fa trainare come in sci nautico e arriva a casa!",
    "Un lancio perfetto, l'amo prende la navetta e {A} si tira su col mulinello: si va sulla Terra!"
   ]
  },
  "Il Binocolo al Contrario": {
   "tag": "",
   "silenzio": {
    "ok": [
     "Col binocolo al contrario {A} vede l'antenna tutta intera: ecco il filo staccato, e la Terra risponde!",
     "Il lampo del binocolo al contrario di {A} arriva fino a un satellite: la Terra richiama."
    ],
    "perde": [
     "{A} usa il binocolo al contrario per mandare lampi: gli cade e le lenti vanno in mille pezzi."
    ],
    "ferito": [
     "{A} guarda nel binocolo al contrario per ore: ora vede tutto piccolissimo e inciampa."
    ],
    "male": [
     "Col binocolo al contrario la Terra sembra un granello: {A} si scoraggia e spegne la radio."
    ]
   },
   "partenza": {
    "ok": [
     "{A} misura la rampa col binocolo al contrario: pare cortissima, la allunga e il collaudo riesce.",
     "Guardando al contrario nel binocolo {A} inquadra la navetta intera e le fa segno: si ferma."
    ],
    "perde": [
     "{A} punta il binocolo al contrario in alto: scivola di mano e rotola giù nel cratere."
    ],
    "ferito": [
     "{A} cammina col binocolo al contrario sugli occhi e batte la fronte contro la scaletta."
    ],
    "male": [
     "Col binocolo al contrario la nave pare lontanissima: {A} non si avvia e la nave va via."
    ]
   },
   "finale": [
    "Girando il binocolo per il verso giusto {A} vede la nave soccorso, la chiama e torna sulla Terra!",
    "La nave segue il lampo del binocolo al contrario, carica {A} e punta sulla Terra: a casa!"
   ]
  },
  "Il Carrello della Spesa a Razzo": {
   "tag": "",
   "silenzio": {
    "ok": [
     "{A} mette la radio nel carrello della spesa a razzo e lo manda in alto: la Terra risponde!",
     "Il carrello a razzo di {A} scrive SOS col fumo: lo vede un signore sulla Terra dal suo balcone."
    ],
    "perde": [
     "Il carrello della spesa a razzo parte da solo, con la spesa, e a {A} lascia la moneta."
    ],
    "ferito": [
     "{A} rincorre il carrello a razzo, che fa retromarcia sul ginocchio: gonfio come un melone."
    ],
    "male": [
     "Il carrello a razzo ha la ruota storta: gira in tondo col messaggio, e {A} resta su Marte per sempre."
    ]
   },
   "partenza": {
    "ok": [
     "{A} spinge il carrello della spesa a razzo sulla rampa: fa dieci metri dritto, che spettacolo!",
     "Il carrello a razzo si accende con la monetina: {A} fa il giro di prova del cratere."
    ],
    "perde": [
     "Il carrello a razzo urta un masso: le ruote vanno da una parte e {A} resta col manubrio in mano."
    ],
    "ferito": [
     "{A} prova il carrello a razzo, prende una buca e si ritrova il sedere stampato a quadretti."
    ],
    "male": [
     "Il carrello a razzo finisce il gas dopo due metri di rampa: {A} lo usa per la spesa, su Marte."
    ]
   },
   "finale": [
    "{A} sale nel carrello a razzo, mette la monetina e sfreccia fino alla Terra: parcheggio a casa!",
    "Il carrello della spesa a razzo atterra davanti al supermercato sotto casa: {A} è sulla Terra!"
   ]
  }
 },
 "senza": {
  "atterraggio": {
   "ok": [
    "Il razzo atterra di traverso e {A} non ha un attrezzo: spinge il portellone col sedere, e si apre.",
    "Il razzo è a testa in giù. {A} aspetta che la sabbia ceda: «crac», e torna dritto. ¦ Quasi dritto.",
    "Portellone bloccato e niente attrezzi: {A} bussa da dentro. Un marziano di passaggio apre da fuori.",
    "L'atterraggio storto ha sparso le valigie: {A} esce dal finestrino e le raccoglie a mano. Ci sono tutte.",
    "{A} non ha attrezzi: legge il cartello sul portellone, «Tirare». Stavano spingendo tutti da mezz'ora."
   ],
   "ferito": [
    "Portellone bloccato, niente attrezzi: {A} dà una spallata. Era già aperto: faccia piena di sabbia rossa.",
    "Il razzo atterra di sbieco e la valigia più pesante sceglie il piede di {A}: da oggi si cammina a saltelli.",
    "Per uscire dal razzo storto {A} si infila nell'oblò. La pancia passa, le orecchie restano rosse.",
    "{A} raddrizza il razzo a mani vuote. Il razzo resta storto e la schiena prende la stessa pendenza.",
    "Un buco nello scafo e niente attrezzi: {A} lo tappa col dito. Ora il dito è blu, ma fischia meno."
   ]
  },
  "rover": {
   "ok": [
    "Il rover si ferma nel deserto. {A}, senza attrezzi, gli dà un calcetto: riparte offeso, ma riparte.",
    "Rover a secco: {A} lo spinge fino in cima alla duna, sale al volo e la discesa fa il resto.",
    "Il rover non parte e {A} non ha attrezzi. Lo spegne, conta fino a dieci e lo riaccende. ¦ Funziona sempre.",
    "Il rover si pianta nella sabbia e {A} chiede uno strappo a un marziano in bicicletta. Si torna in tandem."
   ],
   "ferito": [
    "Il rover si ferma e {A} torna alla base a piedi: venti chilometri in ciabatte. Vesciche in fila per due.",
    "{A} spinge il rover fermo sotto il sole. Il casco si appanna, il naso si scotta a forma di oblò.",
    "Niente attrezzi: {A} svita la ruota del rover coi denti. La ruota viene via, la parola «esse» pure.",
    "Il rover riparte da solo mentre {A} lo spinge: corsa, tuffo, e un livido con la targa stampata."
   ],
   "male": [
    "Il rover si ferma davanti al tramonto più bello di Marte. {A} si siede a guardarlo e perde il razzo.",
    "{A} aspetta il carro attrezzi accanto al rover. Arriva tra due missioni: c'è il tempo di fare un orto.",
    "Il rover si ferma fuori strada, e un cratere più in là c'è una piscina marziana. {A} disdice il ritorno.",
    "{A} torna a piedi seguendo le proprie orme, ma in cerchio. Quando arriva alla base, il razzo è già partito."
   ]
  },
  "tempesta": {
   "ok": [
    "Tempesta di sabbia e dispensa vuota: {A} fa il giro delle altre stanze con un piatto in mano. Torna pieno.",
    "Chiusi dentro dalla tempesta, {A} non ha provviste ma sa apparecchiare: gli altri cucinano per non sfigurare.",
    "Fuori c'è la tempesta, e in dispensa niente: {A} dorme tre giorni di fila. Il letargo non costa nulla.",
    "Dopo la tempesta {A} apre la porta: il vento ha portato una cassa di minestra marziana, con le istruzioni."
   ],
   "ferito": [
    "Tempesta e niente cibo: {A} assaggia la sabbia rossa, «sembra paprica». Non lo era: singhiozzo rosso.",
    "Senza provviste, {A} passa la tempesta a sfogliare un ricettario. La pancia brontola anche nel sonno.",
    "Nella tempesta {A} trova una caramella sotto il divano. Non era una caramella: denti blu per un mese.",
    "Chiusi dentro senza cibo, {A} mastica la cinghia del casco. Adesso il casco balla e la mascella scrocchia."
   ],
   "male": [
    "Tempesta e dispensa vuota: {A} bussa ai marziani per un po' di sale. Cena, dolce, tombola: il razzo parte.",
    "Dispensa vuota: {A} segue l'odore di arrosto fino dai marziani. Il pranzo finisce con la prossima missione.",
    "La tempesta dura un mese e i vicini adottano la fame di {A}: a tavola ormai c'è il segnaposto fisso.",
    "Dopo una tempesta a digiuno {A} pianta un campo di patate. Raccolto: fra tre missioni. Bisogna aspettarlo."
   ]
  },
  "notte": {
   "ok": [
    "Cento gradi sotto zero e niente da mangiare: {A} fa le flessioni accanto alla stufa. Si scalda anche la stufa.",
    "Notte gelida, dispensa vuota: {A} si infila in mezzo al mucchio delle tute. Caldo e profumo di piedi.",
    "Fa un freddo marziano e {A} non ha niente nello stomaco: racconta ricette ad alta voce. Si scaldano tutti.",
    "Nella notte gelida {A} respira dentro il casco e lo usa come borsa dell'acqua calda. ¦ Brevetto in corso."
   ],
   "ferito": [
    "Notte gelida, niente da mangiare: {A} lecca la brina dal finestrino. Ora parla con la lingua di fuori.",
    "Senza una cena calda {A} trema tutta la notte: al mattino il caffè si mescola da solo, in mano sua.",
    "Fa così freddo che i capelli di {A} gelano in piedi. Sembra una spazzola, e al tatto pure.",
    "{A} dorme abbracciando il termosifone. Il termosifone si accende alle tre: guancia a righe."
   ],
   "male": [
    "Notte gelida: {A} va in letargo coi marziani, che dormono sei mesi. Il razzo parte in punta di piedi.",
    "Senza cena, al gelo, {A} chiede ospitalità alle terme marziane. Acqua a quaranta gradi: chi esce più?",
    "Per non gelare {A} scava una tana sotto la base. Viene così bene che arreda anche il salotto: si resta.",
    "Notte sotto zero: {A} scopre il piumone marziano a quattro strati. La sveglia per il razzo suona invano."
   ]
  },
  "ossigeno": {
   "ok": [
    "La macchina dell'aria si ferma e {A} è senza compagno: le parla con dolcezza per un'ora. Riparte.",
    "Manca l'aria: {A} chiede ai vicini di lasciare la porta aperta. Ora si respira, e si sente cosa cucinano.",
    "L'aria finisce e nessuno aiuta {A}. Poi trova la manopola: era girata su «eco». ¦ Risparmio energetico.",
    "Il filtro dell'aria tossisce: {A} lo sbatte fuori dalla finestra come un tappeto. Si respira che è un piacere."
   ],
   "ferito": [
    "Poca aria e nessuno accanto: {A} gonfia il canotto sbagliato, quello con l'elio. Voce da paperella.",
    "{A} soffia nel tubo dell'aria per sturarlo. Il tubo soffia più forte: guance larghe e occhi a palla.",
    "Per risparmiare aria {A} parla solo con la elle. Il guasto si aggiusta, la elle resta.",
    "{A} soffia nel filtro intasato dell'aria, e la polvere torna indietro: starnuti rossi ogni dodici secondi."
   ],
   "male": [
    "L'aria scarseggia e {A} respira piano, pianissimo, e si addormenta. Il razzo parte senza fare rumore.",
    "L'aria buona è solo nella serra dei marziani: {A} porta una sdraio, poi il comodino. Marte diventa casa.",
    "Manca l'aria e i marziani prestano a {A} una stanza con ventidue piante. Qualcuno deve annaffiarle: si resta.",
    "Aria guasta: {A} aspetta il tecnico, che passa «tra le otto e la prossima missione». Passa con la missione."
   ]
  },
  "marziani": {
   "ok": [
    "Bussano i marziani e {A} è senza compagno: offre una sedia. Nessuno l'aveva mai fatto: tornano con la torta.",
    "I marziani alla porta chiedono chi comanda. {A} indica il termosifone. Gli parlano un'ora e vanno via felici.",
    "I marziani portano un regolamento da firmare. {A} trova un errore a pagina nove: da oggi grande rispetto.",
    "I marziani si lamentano del rumore. {A} chiede scusa sottovoce, e loro, sottovoce, invitano a cena."
   ],
   "ferito": [
    "I marziani salutano battendo le ginocchia. {A} risponde per cortesia, quaranta volte: ora cammina ad arco.",
    "{A} assaggia il dolce offerto dai marziani: buonissimo, ma le orecchie diventano verdi. Passa. Forse.",
    "I marziani danno la mano a tre dita. {A} stringe forte: era una molla. Braccio che dondola per giorni.",
    "Visita dei marziani: {A} si inchina e il casco resta lì, sul pavimento, con la testa dentro. Collo rigido."
   ],
   "male": [
    "I marziani cercano il quarto per le carte: {A} gioca «solo una mano». Il razzo parte alla nona rivincita.",
    "I marziani chiedono a {A} di badare al loro gatto a sei zampe per due giorni. Un giorno marziano dura un anno.",
    "I marziani invitano {A} a un matrimonio. Tre settimane di banchetto, e il razzo era alla seconda portata.",
    "I marziani consegnano a {A} le chiavi di un appartamento con vista cratere. Affitto zero: ciao Terra."
   ]
  },
  "silenzio": {
   "ok": [
    "La Terra non risponde e {A} non ha un piano: rilegge il manuale della radio. «Accendere». ¦ Ecco.",
    "Radio muta: {A} ci si appoggia sopra per la disperazione e parte la voce della Terra. «Pronto?»",
    "La Terra tace. {A} canta a squarciagola nel microfono spento, e da laggiù rispondono: «Era acceso».",
    "La Terra tace e {A} non ha un piano: saluta dalla finestra una lucina lontana. La lucina lampeggia due volte."
   ],
   "ferito": [
    "Radio muta: {A} urla «PRONTO» nel microfono per nove ore. La Terra non sente, e la voce è andata.",
    "La Terra non risponde e {A} tiene la cuffia incollata all'orecchio. Letteralmente: serviva una colla migliore.",
    "Per prendere il segnale {A} regge l'antenna sulla testa tutta la notte. Collo corto di due centimetri.",
    "La radio risponde con un fischio altissimo proprio nell'orecchio di {A}. Ora sente i telefoni dei vicini."
   ],
   "male": [
    "La Terra non risponde e {A} scopre che bello: niente messaggi, niente riunioni. Prossima missione, con calma.",
    "Radio muta: {A} resta in linea con la musichetta d'attesa. Primo posto in coda, da quattro missioni.",
    "La Terra non risponde, i marziani sì, e sanno tutti i pettegolezzi. {A} cambia frequenza, e pianeta.",
    "La Terra richiama, ma {A} è sotto la doccia. Riprovano tra una missione e l'altra: sei anni."
   ]
  },
  "partenza": {
   "ok": [
    "È il giorno buono e {A} non ha un piano. Fa comunque la valigia: averla pronta mette un gran buonumore.",
    "Tutti provano a partire. {A}, senza un piano, tiene i caschi agli altri e si fa promettere un passaggio.",
    "Giorno di partenze e nessun piano: {A} disegna una pista col gesso. Un'astronave rallenta a guardarla.",
    "{A} non ha un piano, ma ha una domanda: «Chi ha lo spazio per uno zaino?». Tre mani alzate. ¦ Si fa strada."
   ],
   "ferito": [
    "Senza un piano {A} salta più in alto che può, tanto su Marte si pesa meno. Il soffitto della base no.",
    "Il razzo degli altri fa una prova di accensione: {A} è dietro a guardare. Ciuffo fumante e ciglia corte.",
    "{A} corre dietro a un razzo in prova con la valigia in mano. La valigia si apre, la caviglia si gira.",
    "Senza un piano {A} si siede sulla rampa a pensare. La rampa era calda: da oggi si mangia in piedi."
   ],
   "male": [
    "Tutti partono, e {A} non ha un piano: saluta dalla rampa. Lo fa così bene che lo rifà a ogni missione.",
    "Tutti partono, e {A} si accorge che finalmente il bagno è libero. Acqua calda, silenzio: si resta.",
    "{A}, senza un piano, chiede l'orario del prossimo razzo. L'impiegato marziano sfoglia: «Tra dodici anni».",
    "Giorno di partenze: {A} si siede sulla valigia ad aspettare un'idea. Ci cresce sopra un cactus marziano."
   ]
  }
 },
 "finale": {
  "alba": [
   "Un razzo postale atterra per sbaglio alla base: «Firmi qui». {A} firma, sale coi pacchi e torna sulla Terra!",
   "Un'astronave si ferma per una sosta e trova {A} con la mano alzata. C'è un posto: si torna sulla Terra!",
   "La Terra fa l'appello e manca {A}: tornano indietro apposta, un po' in imbarazzo. ¦ «Pensavamo fosse in bagno».",
   "I marziani fanno la gita sulla Terra e avanza un biglietto: {A} sale con loro, cappellino compreso.",
   "Il razzo delle pulizie riparte dalla base mezzo vuoto. «Le va un passaggio?» {A} sale: Terra, arriviamo!",
   "{A} preme un bottone per spegnere la luce. Era il razzo della base: tre, due, uno, e si torna sulla Terra.",
   "Un collaudatore di razzi usati cerca un passeggero. {A} alza la mano, e plana nel giardino di casa.",
   "La prossima missione arriva sei anni prima, per un errore di calendario. {A} sale prima che se ne accorgano."
  ],
  "elicottero": [
   "C'è una capsula con un posto solo: sale {A}. Dall'oblò si vede {B} che saluta con tutte e due le ciabatte.",
   "Un posto per la Terra e due valigie: parte {A}. {B} promette di annaffiare la serra. ¦ E di non toccare niente.",
   "La navetta pesa i passeggeri e passa {A} per due etti. {B} resta sulla bilancia a pensarci.",
   "{A} parte per la Terra e {B} resta alla base: finalmente tutta la coperta. Si salutano felicissimi."
  ]
 },
 "eventi": {
  "incontro": {
   "intro": [
    "{B} compare alla porta stagna di {A} «per un po' di zucchero», con un carrello vuoto e molto grande.",
    "{A} trova {B} che ammira le sue cose con le mani dietro la schiena. Per ora dietro la schiena.",
    "{B} bussa da {A} in ciabatte: «Di là non c'è campo, posso stare qui?». Intanto misura con gli occhi.",
    "Manca la luce nel corridoio della base. Quando torna, {B} è nella stanza di {A}: «Ho sbagliato porta».",
    "{A} e {B} si incontrano nel corridoio stretto, in tuta spaziale. Non ci si passa: tocca chiacchierare.",
    "{B} propone a {A} una partita a carte nel modulo comune. In palio, dice, «niente di che».",
    "Riunione di condominio alla base: {B} chiede a {A} di condividere «qualcosina». La lista è di due pagine.",
    "{B} riporta a {A} una tazza presa in prestito tre mesi fa. E già che c'è, si guarda intorno."
   ],
   "ruba": {
    "compagno": [
     "{B} ha la stanza con l'oblò sul tramonto. Chi stava con {A} fa le valigie in tre minuti.",
     "{B} ascolta fino in fondo i racconti che {A} interrompe sempre. Il compagno di missione cambia stanza.",
     "{B} offre il letto di sopra e metà armadio. Chi stava con {A} lascia un biglietto: «Ti voglio bene, ma l'armadio».",
     "{B} cerca qualcuno per il torneo di freccette. Il compagno di {A} si offre, vince, e resta in squadra."
    ],
    "provviste": [
     "{B} chiede a {A} «solo un assaggio». Con un cucchiaio da cantiere: la dispensa è finita.",
     "{A} perde a carte contro {B}: in palio c'erano le provviste. ¦ Compresa la merenda.",
     "{B} offre a {A} uno scambio: le provviste per un sasso marziano rarissimo. Fuori ce ne sono altri mille.",
     "{B} si offre di riordinare la dispensa di {A}. Adesso è ordinatissima: non c'è più niente."
    ],
    "attrezzo": [
     "«Me lo presti cinque minuti?» chiede {B}. {A} dice di sì. Sono cinque minuti marziani: durano un anno.",
     "{B} trova l'attrezzo di {A} nel corridoio e ci scrive sopra il proprio nome. Col pennarello buono.",
     "{A} usa il proprio attrezzo per fermare la porta. Passa {B}: la porta si chiude, l'attrezzo non c'è più.",
     "{B} scommette con {A} che su Marte un sasso cade più piano. Ha ragione, e si prende l'attrezzo in palio."
    ],
    "piano": [
     "{A} spiega a {B} il piano per tornare, coi disegnini. {B} prende appunti, poi prende il piano.",
     "«Lo ricontrollo io», dice {B}. {A} consegna il piano, si fida e saluta. ¦ Lo sta ancora ricontrollando.",
     "{B} perde a carte tre volte apposta. Alla quarta {A} si gioca il piano per tornare, e indovina chi sa giocare.",
     "{A} e {B} si scambiano le cartelline per sbaglio: a {B} va il piano per tornare, all'altra persona il menu."
    ]
   },
   "guai": {
    "compagno": [
     "Il compagno di {A} accompagna {B} in fondo al corridoio, per cortesia. Lì c'è il divano: resta lì.",
     "{B} chiede un'informazione al compagno di {A}. Tre ore di chiacchiere dopo, dividono la stanza."
    ],
    "provviste": [
     "Il compagno di {A} fa bella figura e invita a cena {B}: il conto è l'intera dispensa.",
     "Il compagno di {A} dice a {B}: «Serviti pure». {B} prende le frasi alla lettera e le provviste sottobraccio."
    ],
    "attrezzo": [
     "Il compagno di {A} regala a {B} l'attrezzo più utile della base. Col fiocco.",
     "Il compagno di {A} scambia l'attrezzo con {B} per una calamita a forma di Marte. ¦ Carina, eh."
    ],
    "piano": [
     "Il compagno di {A} racconta il piano a {B} «ma non dirlo a nessuno». {B} non lo dice: lo usa.",
     "Il compagno di {A} presta il piano a {B} per una fotocopia. Torna la fotocopia, venuta tutta nera."
    ]
   },
   "difende": {
    "compagno": [
     "{B} allunga la mano sulle cose di {A}, ma il suo compagno fa «ehm ehm». {B} si ricorda di avere il latte sul fuoco.",
     "Il compagno di {A} offre a {B} una visita guidata della base. Finisce proprio davanti alla stanza di {B}.",
     "{B} prova a corrompere con una torta il compagno di {A}. «Ho già mangiato». E non si muove dalla porta.",
     "Il compagno di {A} chiede a {B} di firmare il registro visite. Ha undici pagine: {B} rinuncia alla visita."
    ],
    "attrezzo": [
     "{B} vuole l'attrezzo di {A}, ma prima deve sentire come funziona. Dura due ore: {B} non lo vuole più.",
     "{B} allunga la mano verso l'attrezzo. «Lo sto usando», dice {A}. Per fare cosa, non è dato saperlo.",
     "{A} dorme con l'attrezzo sotto il cuscino. {B} entra, vede la forma del cuscino e torna a letto.",
     "{B} chiede in prestito l'attrezzo di {A}. «Certo, c'è solo da compilare questo modulo». {B} ci ripensa."
    ],
    "fortuna": [
     "{B} allunga la mano al buio nella stanza di {A} e accende l'aspirapolvere. Si sveglia tutta la base.",
     "{B} fruga tra le cose di {A}, ma si apre la porta stagna e il suo cappello vola via. Tocca rincorrerlo.",
     "{B} porta via di corsa un sacco dalla stanza di {A}. Era la spazzatura. ¦ Differenziata, almeno.",
     "{B} si avvicina in silenzio alle cose di {A}, ma le ciabatte spaziali fischiano a ogni passo."
    ]
   },
   "allea": [
    "{A} ha il sale, {B} ha il fornello. La cena finisce in un patto: per un po' ci si dà una mano.",
    "{A} e {B} scoprono di aver comprato il razzo dallo stesso venditore. Sono cose che uniscono: patto fatto.",
    "«Tu guardi la radio, io guardo l'aria», dice {A}. {B} stringe la mano, e per un po' si fa squadra.",
    "{A} e {B} giocano a tris sull'oblò appannato. Pari per la nona volta: tanto vale aiutarsi.",
    "{B} ripara la ciabatta di {A} e in cambio riceve un casco lucidato. Da oggi ci si dà una mano.",
    "{A} e {B} restano chiusi per sbaglio nella porta stagna. Un'ora dopo sono grandi amici: ci si aiuta."
   ]
  },
  "duello": {
   "intro": [
    "Resta una capsula sola, e ha un sedile solo. {A} e {B} si guardano, poi guardano la capsula, poi corrono.",
    "La Terra manda l'ultima capsula: «Un passeggero, bagaglio piccolo». {A} e {B} hanno già le valigie in mano.",
    "La capsula parte tra dieci minuti e c'è un posto. {A} si allaccia le ciabatte. {B} pure.",
    "Il pilota dell'ultima capsula alza un dito: uno. {A} indica {B}, {B} indica l'orologio, e via di corsa.",
    "Alla base restano {A} e {B}, e sulla rampa una capsula grande come un frigorifero. Non ci si sta in due.",
    "Suona la sirena dell'ultima partenza. {A} esce da una porta, {B} dall'altra: in mezzo, una capsula sola."
   ],
   "corsa": {
    "con": [
     "Il compagno di {A} conosce la scorciatoia per la rampa: a {B} restano le orme da seguire.",
     "«Corri, alle valigie penso io!» grida il compagno di {A}. {B} trascina il trolley nella sabbia.",
     "Il compagno di {A} tiene aperta la porta stagna e grida «Vai!». {B} arriva quando si sta richiudendo.",
     "Il compagno di {A} si mette alla guida del rover: due minuti e si è alla rampa. {B} vede solo la polvere.",
     "Il compagno di {A} attacca discorso con {B}. Quando ha finito di raccontare, alla scaletta c'è già qualcuno."
    ],
    "senza": [
     "{A} corre verso la capsula senza nessuno che faccia il tifo. Il casco rimbomba: sembra uno stadio. {B} è dietro.",
     "{A} non ha compagni da aspettare né valigie da dividere: parte in un lampo. {B} insegue.",
     "Su Marte si pesa meno: {A} se lo ricorda e va a balzi. {B} corre come sulla Terra e resta indietro.",
     "{A} scivola in ciabatte sulla sabbia fine e arriva alla scaletta di pancia. {B} ha scelto le scale."
    ]
   },
   "scaletta": {
    "prima": {
     "con": [
      "Il pilota ha visto da lontano il piano di {A}: era venuto per quello. Per {B} c'è la prossima, forse.",
      "{A} mostra al pilota il suo piano per tornare. «Tutto questo lavoro? Salga». {B} resta con la mano alzata.",
      "{A} ha un piano, e nel piano c'è scritto «sedile vicino all'oblò». {B} arriva che le cinture sono allacciate.",
      "Il pilota controlla il piano di {A}: rotta giusta, orario giusto. {B} può posare la valigia."
     ],
     "senza": [
      "{A} non ha un piano e lo ammette. Il pilota apprezza la sincerità e apre lo sportello. {B} saluta.",
      "{A} arriva davanti alla capsula, non spiega niente e si siede. {B} chiede se si può fare a turno. No.",
      "«Ha un piano?» chiede il pilota. «Sedermi», dice {A}. È il più chiaro della giornata: {B} resta a terra.",
      "{A} entra nella capsula e chiude piano lo sportello, per non disturbare {B} che sta ancora correndo."
     ]
    },
    "dopo": {
     "con": [
      "{B} ha già un piede nella capsula, ma il pilota indica il piano di {A}: «È per quello che sono qui».",
      "{B} arriva alla capsula e torna indietro per le ciabatte. Il piano di {A} prevedeva anche le ciabatte: si parte.",
      "{B} sale, ma non sa la rotta. Il pilota legge quella sul piano di {A}: «Scusi, è cambiato il passeggero».",
      "«Chi ci ha mandato il segnale?» chiede il pilota. {B} si volta: era il piano di {A}. Posto assegnato."
     ],
     "senza": [
      "{B} è già sulla scaletta, ma col casco non passa dallo sportello. Mentre prova di profilo, {A} si siede.",
      "{B} chiede se nella capsula c'è il finestrino. Mentre il pilota ci pensa, {A} si allaccia la cintura.",
      "{B} si gira a salutare Marte con un discorso. Alla seconda pagina la capsula parte, con {A} a bordo.",
      "{B} fa passare avanti {A}: «Prego». «Grazie». Lo sportello si chiude, e {B} capisce di avere esagerato."
     ]
    }
   },
   "fine": [
    "{A} torna sulla Terra! {B} saluta dall'oblò e si guarda intorno: finalmente il bagno è libero. ¦ Quasi quasi…",
    "La capsula parte con {A} a bordo. {B} fa ciao, e un marziano, accanto, fa ciao con tre dita.",
    "{A} rivede il mare, il traffico e la mamma. {B} manda una cartolina da Marte: arriverà tra nove mesi.",
    "{A} atterra nell'orto del vicino, ma è l'orto giusto: Terra! {B} aspetta la prossima missione col tè.",
    "La capsula diventa un puntino con dentro {A}. {B} abbassa la mano: la base è silenziosa, il divano enorme.",
    "{A} scende sulla Terra in ciabatte, tra gli applausi. {B} guarda in diretta dalla base, coi popcorn."
   ]
  }
 }
};
window.SG_ASTA_MONDI = window.SG_ASTA_MONDI || {};
window.SG_ASTA_MONDI.marte = {
 "id": "marte",
 "nome": "Bloccati su Marte",
 "icona": "🚀",
 "posti": [
  "compagno",
  "provviste",
  "attrezzo",
  "piano"
 ],
 "emergenze": {
  "atterraggio": {
   "posto": "attrezzo",
   "nome": "L'atterraggio storto",
   "e": "🛬"
  },
  "rover": {
   "posto": "attrezzo",
   "nome": "Il rover in panne",
   "e": "🚙"
  },
  "tempesta": {
   "posto": "provviste",
   "nome": "La tempesta di sabbia",
   "e": "🌪️"
  },
  "notte": {
   "posto": "provviste",
   "nome": "La notte gelida",
   "e": "🥶"
  },
  "ossigeno": {
   "posto": "compagno",
   "nome": "Il guasto all'ossigeno",
   "e": "💨"
  },
  "marziani": {
   "posto": "compagno",
   "nome": "Bussano i marziani",
   "e": "👽"
  },
  "silenzio": {
   "posto": "piano",
   "nome": "Silenzio radio",
   "e": "📡"
  },
  "partenza": {
   "posto": "piano",
   "nome": "Il giorno buono",
   "e": "🚀"
  }
 },
 "primo": [
  "atterraggio"
 ],
 "notte": [
  "notte",
  "tempesta",
  "marziani",
  "silenzio"
 ],
 "giorno": [
  "rover",
  "ossigeno",
  "partenza",
  "tempesta"
 ],
 "diNotte": true,
 "pesante": "",
 "cura": "ossigeno",
 "finale": "piano",
 "inc": {
  "arma": "attrezzo",
  "comp": "compagno"
 },
 "duello": {
  "tipo": "capsula",
  "nome": "L'ultima capsula",
  "e": "🚀",
  "corsa": "compagno",
  "scaletta": "piano"
 },
 "testi": {
  "fasi": [
   "Giorno 1",
   "Giorno 4",
   "Giorno 9",
   "Giorno 15",
   "Giorno 26",
   "Giorno 40",
   "Giorno 58",
   "Giorno 77",
   "Giorno 100",
   "Giorno 140"
  ],
  "fasiDuello": "L'ultimo giorno",
  "faseIcona": "🔴",
  "posto": {
   "compagno": "👩‍🚀 Compagno",
   "provviste": "🥫 Provviste",
   "attrezzo": "🛠️ Attrezzo",
   "piano": "📡 Piano"
  },
  "spiega": {
   "atterraggio": "Il razzo atterra storto: tocca agli attrezzi.",
   "rover": "Il rover si ferma nel deserto: tocca agli attrezzi.",
   "tempesta": "Tempesta di sabbia, tutti chiusi dentro: tocca alle provviste.",
   "notte": "Cento gradi sotto zero: tocca alle provviste.",
   "ossigeno": "La macchina dell'aria si ferma: tocca ai compagni.",
   "marziani": "Bussano i marziani: tocca ai compagni.",
   "silenzio": "La Terra non risponde più: tocca ai piani per tornare.",
   "partenza": "Si prova a ripartire: tocca ai piani per tornare.",
   "capsula": "Una capsula e un posto solo: decidono il compagno e il piano."
  },
  "ok": "✅ {n} se la cava",
  "cura": "💚 {n} torna in forma",
  "male": "☕ {n} aspetta la prossima missione",
  "ferito": "🤕 Un acciacco per {n}",
  "scappa": "👋 Il compagno se ne va",
  "perde": {
   "compagno": "❌ {n} senza compagno",
   "provviste": "❌ {n} senza provviste",
   "attrezzo": "❌ {n} senza attrezzo",
   "piano": "❌ {n} senza un piano"
  },
  "fuori": "☕",
  "feritoIcona": "🤕",
  "vivi": [
   "👩‍🚀",
   "in corsa"
  ],
  "alba": "🌍 Si torna sulla Terra",
  "vince": "🏆 {n} torna sulla Terra!",
  "att": "👀 Si fa notare: ",
  "coppia": "🤝 Ci si dà una mano: con ",
  "incontro": "🚪 Vicini di base",
  "allea": "🤝 Per un po' ci si dà una mano",
  "sale": "🚀 {n} sale sulla capsula",
  "senza": {
   "compagno": "Senza compagno",
   "piano": "Senza un piano"
  },
  "classifica": {
   "vince": "🌍 Torna sulla Terra",
   "terra": "🥈 Per un posto",
   "fuori": "☕ Prossima missione · "
  },
  "chi": "🌍 Chi torna sulla Terra?",
  "aCheSiamo": "🔴 Marte: chi torna sulla Terra?",
  "maledetta": "attira i marziani"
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
    "compagno": 0.72,
    "provviste": 0.913,
    "attrezzo": 1.979,
    "piano": 0.628
   },
   "medi": {
    "compagno": 0.778,
    "provviste": 1.062,
    "attrezzo": 1.673,
    "piano": 0.727
   },
   "tanti": {
    "compagno": 0.83,
    "provviste": 1.264,
    "attrezzo": 1.413,
    "piano": 0.733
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
window.SG_ASTA_MONDI.marte.frasi = window.SG_ASTA_MARTE;
