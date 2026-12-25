/* =========================================================
   🏟️ L'ASTA · GLADIATORI NELL'ARENA · il mondo e le frasi del racconto (25 dic 2026, il Cervello per il proprietario; bozze di un'altra chat).
   IN PROVA: lo vede solo IL PAPPONE (TEMI_IN_PROVA in js/games/asta.js). Lo stesso motore e lo stesso disegno dello zombie: qui il MONDO
   (SG_ASTA_MONDI.gladiatori) e le FRASI (SG_ASTA_GLADIATORI). Le carte: data/asta-gladiatori.js.
   LA STORIA: i Giochi dell'antica Roma, da commedia. ⚔️ l'arma (l'ingresso, sempre per primo, e il campione), 🛡️ la protezione (leoni, battaglia navale),
   🦁 la belva (bighe, notte nei sotterranei = la cura), 👑 il protettore (sole senz'acqua, il pollice dell'imperatore). Nessuno muore: chi esce pulisce le
   stalle. Chi vince lo deve alla sua arma («finale»). Le sorgenti e la guida: D:/SG-asta-prove/gladiatori (montaggio/unisci.js rifà questi due file).
   ========================================================= */
window.SG_ASTA_GLADIATORI = {
 "ogg": {
  "Il Tridente di Nettuno": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "Cancelli aperti: {A} picchia il tridente a terra, esce un'onda e i gladiatori scappano coi sandali in mano.",
     "Il tridente sa di mare: arrivano cento gabbiani e rubano il pranzo ai gladiatori di casa. Via libera per {A}. ¦ Nessuno combatte senza panino."
    ],
    "perde": [
     "Il tridente di {A} schizza l'imperatore, che lo sequestra: ora serve solo a sciacquargli i piedi."
    ],
    "ferito": [
     "L'onda del tridente torna indietro: {A} ha l'acqua nelle orecchie e risponde «eh?» a chiunque."
    ]
   },
   "campione": {
    "ok": [
     "Il campione non sa nuotare: vede l'acqua del tridente di {A}, pretende i braccioli e rimanda la sfida.",
     "{A} punta il tridente e dal nulla salta fuori un polpo: il campione ci fa amicizia e si scorda di combattere."
    ],
    "perde": [
     "Il campione afferra il tridente di {A} e lo usa per girare le salsicce. Non lo restituisce più."
    ],
    "ferito": [
     "Un gabbiano attirato dal tridente si piazza sulla testa di {A} e non scende: ora sono in due."
    ],
    "male": [
     "Il tridente di {A} allaga le stalle: tocca asciugarle col secchio, e intanto i Giochi vanno avanti."
    ]
   },
   "finale": [
    "{A} alza il tridente: un'ondata porta l'ultimo rivale sulle tribune. «Che vittoria!», urla la gente.",
    "{A} punta il tridente e arriva l'alta marea: l'ultimo rivale non sa nuotare e si ritira. Vittoria!"
   ]
  },
  "Excalibur": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} sfodera Excalibur: i gladiatori di casa guardano la propria spada, arrossiscono e la mettono via.",
     "Un coro dal nulla canta appena {A} alza Excalibur: i rivali si fermano a cercare i cantanti."
    ],
    "perde": [
     "Excalibur sfugge a {A} e si pianta in un sasso: ci tirano in cento e non esce più."
    ],
    "ferito": [
     "Excalibur è così lucida che {A} ci si specchia al sole: ora vede due soli ovunque."
    ]
   },
   "campione": {
    "ok": [
     "Alla vista di Excalibur il campione si inginocchia e giura fedeltà a {A}. Sfida annullata.",
     "La lama di {A} brilla così tanto che il campione si mette a lucidare la sua per non sfigurare."
    ],
    "perde": [
     "Una mano esce da una pozza, si riprende Excalibur e saluta. {A} ringrazia la signora del lago."
    ],
    "ferito": [
     "Excalibur pesa quanto un vitello: {A} la alza una volta e il braccio resta su, a fare il vigile."
    ],
    "male": [
     "Il campione prova Excalibur «solo un attimo» e diventa re: il primo ordine manda {A} alle stalle."
    ]
   },
   "finale": [
    "{A} posa Excalibur sulla spalla dell'ultimo rivale: lui si inchina, l'arena si inchina, pure l'imperatore.",
    "Un raggio di sole parte da Excalibur e illumina solo {A}: il pubblico capisce chi ha vinto."
   ]
  },
  "La Catapulta Portatile": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "{A} carica la catapulta di meloni: i gladiatori di casa scappano sotto una pioggia di fette.",
     "La catapulta di {A} spara sgabelli: i gladiatori, stanchissimi, si siedono e non si rialzano più."
    ],
    "perde": [
     "La catapulta di {A} lancia se stessa oltre le mura: si sente un tonfo nel mercato."
    ],
    "ferito": [
     "{A} si siede sulla catapulta per allacciarsi il sandalo: parte, e torna con il torcicollo."
    ]
   },
   "campione": {
    "ok": [
     "Un sacco di coriandoli dalla catapulta di {A} seppellisce il campione fino al mento.",
     "{A} punta la catapulta: il campione fa i conti sul peso di un melone e rinvia a martedì."
    ],
    "perde": [
     "Il campione si accomoda nella catapulta di {A} e si fa lanciare a casa, catapulta compresa."
    ],
    "ferito": [
     "Ricaricando la catapulta {A} si schiaccia il pollice: ora fa «ok» a tutti per forza."
    ],
    "male": [
     "La catapulta sputa il melone nel piatto del giudice: {A} finisce a spingere la carriola dei muli."
    ]
   },
   "finale": [
    "Un melone si infila in testa all'ultimo rivale come un secondo elmo: lui si arrende. Vince {A}!",
    "La catapulta lancia {A} fino al palco d'onore, mentre il rivale è ancora alle scale. Corona presa!"
   ]
  },
  "L'Arco di Ulisse": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Cinque gladiatori provano a tendere l'arco e sudano. {A} lo tende con due dita: tutti si fanno da parte.",
     "{A} pizzica la corda dell'arco come un'arpa: i gladiatori di casa si siedono ad ascoltare. ¦ Vogliono anche il bis."
    ],
    "perde": [
     "Una signora dice di essere Penelope e vuole indietro l'arco del marito. {A} lo consegna subito."
    ],
    "ferito": [
     "La corda dell'arco scatta e si annoda ai riccioli di {A}: per tutto il giorno un arco in testa."
    ]
   },
   "campione": {
    "ok": [
     "Il campione ride dell'arco, ci prova e resta incastrato tra legno e corda: {A} saluta e passa oltre.",
     "Con una sola freccia dell'arco {A} infila dodici ciambelle al volo: il campione si inchina e rimanda."
    ],
    "perde": [
     "Il campione prova a tendere l'arco di {A} col ginocchio: crac. Ora sono due archetti per bambini."
    ],
    "ferito": [
     "A forza di tirare la corda davanti al campione, {A} si ritrova con un braccio molto più lungo dell'altro."
    ],
    "male": [
     "La corda dell'arco si allenta proprio adesso: la freccia cade lì. {A} va a tirare fieno ai cavalli."
    ]
   },
   "finale": [
    "L'arco di {A} inchioda all'ultimo rivale mantello, elmo e merenda. L'arena è in delirio: ha vinto!",
    "La freccia passa dodici anelli e scioglie il nastro della corona, che cade in testa a {A}: vittoria!"
   ]
  },
  "La Rete da Gladiatore": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} lancia la rete e tre gladiatori finiscono impacchettati insieme: litigano su chi ha pestato chi.",
     "La rete di {A} cattura il gladiatore più grosso, che ci si accomoda come in un'amaca e russa."
    ],
    "perde": [
     "La rete prende un venditore di ciambelle, che corre via con tutto. {A} resta a guardare le briciole."
    ],
    "ferito": [
     "{A} inciampa nella propria rete e ne esce a fatica, con un nodo ai capelli che non si scioglie."
    ]
   },
   "campione": {
    "ok": [
     "La rete avvolge il campione come un salame: {A} lo appende al palo delle offerte, col prezzo.",
     "Impigliato nella rete di {A}, il campione fa il pesce per le risate e chiede di rinviare a domani."
    ],
    "perde": [
     "Il campione rosicchia la rete di {A} coi denti: resta un solo buco gigante, da buttare."
    ],
    "ferito": [
     "La rete torna indietro e si avvolge sui sandali di {A}: ora si cammina a passettini da pinguino."
    ],
    "male": [
     "La rete cattura {A} invece del campione: il pacco viene spedito dritto alle stalle, col fiocco."
    ]
   },
   "finale": [
    "Un lancio perfetto: l'ultimo rivale rotola nella rete fino ai piedi di {A}. Arriva la corona.",
    "La rete di {A} acchiappa al volo l'ultimo rivale e lo lascia a sgambettare: l'arena esplode di gioia."
   ]
  },
  "Lo Spadone a Due Mani": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} fa girare lo spadone: si alza un vento che porta i gladiatori di casa a sbattere sul tendone.",
     "Con un giro di spadone {A} fa volare i ventagli delle signore, e i rivali corrono a raccoglierli."
    ],
    "perde": [
     "Lo spadone è così pesante che affonda nella sabbia: {A} saluta l'elsa che scompare."
    ],
    "ferito": [
     "{A} alza lo spadone con tre dita per fare scena: la schiena dice no e resta curva."
    ]
   },
   "campione": {
    "ok": [
     "Il vento dello spadone di {A} fa rotolare il campione come un barile fino alle scale.",
     "{A} appoggia lo spadone a terra: il campione prova a saltarlo, inciampa e rimanda."
    ],
    "perde": [
     "Il campione solleva lo spadone di {A} con un dito, dice «carino» e se lo porta a casa."
    ],
    "ferito": [
     "Il peso dello spadone tira giù {A} in avanti: il naso fa conoscenza con la sabbia."
    ],
    "male": [
     "{A} non riesce più a sollevare lo spadone: il campione ride e porge la pala delle stalle."
    ]
   },
   "finale": [
    "Il vento dello spadone rivolta il mantello in testa al rivale, che si arrende alla cieca. Vince {A}!",
    "Il giro finale dello spadone spazza via cresta e coraggio al rivale: {A} fa il giro d'onore."
   ]
  },
  "La Balestra da Assedio": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Si aprono i cancelli: {A} carica la balestra e inchioda tre gladiatori per la tunica al muro, in fila.",
     "I gladiatori salgono sulla balestra credendola un palco: {A} molla la corda e volano a sedersi in tribuna."
    ],
    "perde": [
     "{A} sbaglia mira e la balestra inchioda al muro la toga del giudice: gliela sequestrano sul posto."
    ],
    "ferito": [
     "Per caricare la balestra {A} tira la corda camminando all'indietro per un'ora: ora va solo a retromarcia."
    ]
   },
   "campione": {
    "ok": [
     "Il dardo di {A} appende il campione per le mutande al palo delle bandiere. Sventola di vergogna.",
     "Il campione vede il dardo della balestra di {A}, lungo come un remo, e ricorda un impegno urgente."
    ],
    "perde": [
     "Il campione si siede sulla balestra di {A} per riposare: si sfascia in trenta pezzi. Poltrona scomoda."
    ],
    "ferito": [
     "La balestra parte al contrario e inchioda il sandalo di {A}: si gira con un piede scalzo."
    ],
    "male": [
     "La balestra si carica in due e {A} non trova il secondo: il campione ride. Destinazione: stalle."
    ]
   },
   "finale": [
    "Un colpo di balestra inchioda l'ultimo rivale alla porta delle stalle. L'arena acclama {A} campione.",
    "La balestra di {A} spara un lenzuolo: l'ultimo rivale si crede a letto e si addormenta. Vittoria!"
   ]
  },
  "La Frusta da Domatore": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "{A} schiocca la frusta e tutti i gladiatori di casa, per abitudine, si siedono con le mani in grembo.",
     "Uno schiocco e la spada del primo gladiatore vola in cielo: lui guarda su, {A} passa sotto."
    ],
    "perde": [
     "Il domatore rivuole la frusta da {A}: senza, i suoi leoni non scendono dal letto."
    ],
    "ferito": [
     "La frusta di {A} schiocca troppo vicino all'orecchio: per tutto il giorno si sente un fischietto."
    ]
   },
   "campione": {
    "ok": [
     "Schiocco di {A}: la spada del campione finisce nel piatto di un tifoso, e lui va a chiederla.",
     "{A} schiocca la frusta e ordina «A cuccia!»: il campione obbedisce e aspetta il biscotto."
    ],
    "perde": [
     "Il campione afferra la frusta di {A} e ci salta alla corda. È così bravo che apre una scuola."
    ],
    "ferito": [
     "La frusta si arrotola tre volte attorno al braccio di {A}: ora serve un'ora a srotolarla."
    ],
    "male": [
     "Il campione fischia più forte: {A}, per abitudine, si siede, e il turno alle stalle comincia subito."
    ]
   },
   "finale": [
    "Due schiocchi di frusta e l'ultimo rivale si mette a fare il leone sullo sgabello. Ovazione per {A}!",
    "{A} schiocca un'ultima volta e l'ultimo rivale, ubbidiente, va a sedersi in tribuna. Vittoria!"
   ]
  },
  "La Lancia Lunga Sei Metri": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} punta la lancia da sei metri: i gladiatori di casa restano tutti sul fondo, a fare la fila.",
     "La lancia di {A} arriva fin sugli spalti: uno ci appende la giacca, gli altri ridono e si distraggono."
    ],
    "perde": [
     "La lancia di {A} non passa dal cancello: la segano in tre e restano solo pezzi da buttare."
    ],
    "ferito": [
     "{A} si incastra con la lancia tra due colonne e fa manovra per mezz'ora: torcicollo."
    ]
   },
   "campione": {
    "ok": [
     "Il campione non riesce ad avvicinarsi: a sei metri, {A} gli fa il solletico col puntale.",
     "La lancia di {A} ruba il cappello al campione, che lo insegue per mezza arena."
    ],
    "perde": [
     "Il campione prende la lancia di {A} per raccogliere i fichi dall'albero e non torna indietro."
    ],
    "ferito": [
     "Sorreggere sei metri di legno lascia {A} con le braccia che tremano come budino."
    ],
    "male": [
     "Girando con la lancia, {A} scoperchia le stalle: tocca rimettere il tetto e restare lì."
    ]
   },
   "finale": [
    "{A} scrive «Hai perso» sulla sabbia da sei metri di distanza: l'ultimo rivale legge e si arrende.",
    "La lancia di {A} tiene il rivale a sei metri fino a sera: lui va a cena e perde la sfida."
   ]
  },
  "L'Ascia del Boscaiolo Gigante": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "{A} dà un colpo d'ascia alla palizzata, che cade davanti ai gladiatori e li chiude fuori.",
     "Con l'ascia gigante {A} grida «TIMBEEER!» E i gladiatori di casa, per istinto, si buttano tutti di lato."
    ],
    "perde": [
     "L'ascia di {A} si pianta nella porta dell'arena e nessuno la sfila più: ora fa da attaccapanni."
    ],
    "ferito": [
     "{A} mulina l'ascia una volta di troppo e gira come una trottola: la testa gira ancora adesso."
    ]
   },
   "campione": {
    "ok": [
     "Il campione si vanta in cima a un palco: con l'ascia {A} sega le gambe e lo porta giù piano piano.",
     "L'ascia di {A} spacca lo sgabello sotto il campione, che va giù e corre a cercarne un altro."
    ],
    "perde": [
     "Il campione blocca l'ascia di {A} con due dita: gli serve per la legna. Se la porta a casa."
    ],
    "ferito": [
     "L'ascia taglia un ombrellone, che si chiude sulla testa di {A}: dieci minuti al buio."
    ],
    "male": [
     "L'ascia è piantata in un ceppo diretto alle stalle: {A} non la molla e finisce là col carro."
    ]
   },
   "finale": [
    "L'ultimo rivale scappa in cima a un palo: {A} lo taglia con l'ascia, lui scende piano e si arrende.",
    "Un colpo d'ascia di {A} divide in due lo scudo dell'ultimo rivale, che guarda i pezzi e si arrende."
   ]
  },
  "La Clava di Ercole": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "{A} dà un colpo di clava a terra: i gladiatori rimbalzano in aria e atterrano tutti seduti.",
     "La clava fa tremare l'arena e dalle gradinate piovono olive e panini: {A} ne fa scorta."
    ],
    "perde": [
     "Il colpo di clava è così forte che affonda nella sabbia: {A} saluta il manico che scende."
    ],
    "ferito": [
     "La clava rimbalza e le braccia di {A} vibrano come un gong: il cucchiaio a cena sarà un problema."
    ]
   },
   "campione": {
    "ok": [
     "La clava di {A} fa volare la parrucca del campione in tribuna: lui va a cercarla e non ritorna.",
     "{A} batte la clava per terra: il campione salta in cima a un palo come un gatto e non scende più."
    ],
    "perde": [
     "Arriva Ercole in persona, gentile, e chiede indietro la clava: {A} non discute."
    ],
    "ferito": [
     "La clava pesa troppo: {A} la trascina e si ritrova le spalle storte, una più alta dell'altra."
    ],
    "male": [
     "Il terremoto della clava fa crollare il muretto delle stalle: tocca a {A} rimetterlo, con i cavalli."
    ]
   },
   "finale": [
    "Un colpo di clava a terra e l'ultimo rivale rimbalza fino in braccio all'imperatore. {A} trionfa.",
    "La clava batte tre volte: l'arena batte i piedi a tempo cantando il nome di {A}."
   ]
  },
  "La Spada Infuocata": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "{A} alza la spada in fiamme: i gladiatori credono sia la festa del paese e arrivano con le salsicce.",
     "La fiamma di {A} illumina i gladiatori nascosti, che scappano come topi in dispensa."
    ],
    "perde": [
     "La spada di {A} si spegne con un fil di fumo: un bambino la usa per disegnare sui muri."
    ],
    "ferito": [
     "La fiamma dà un morso all'orlo della tunica di {A}: ora è corta come un grembiule."
    ]
   },
   "campione": {
    "ok": [
     "Il campione ha paura del fuoco: vede la spada di {A} e scatta su per le gradinate.",
     "{A} arrostisce un polpettone sulla lama: il campione si siede a mangiare e scorda la sfida."
    ],
    "perde": [
     "Il campione soffia sulla spada di {A} come sulle candeline: non si riaccende più."
    ],
    "ferito": [
     "Il calore della lama arrossa la faccia di {A}: tutti pensano a una gran timidezza."
    ],
    "male": [
     "Una scintilla finisce nel fieno: {A} spegne a secchiate e resta di turno alle stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale va a prendere un secchio d'acqua contro la spada infuocata e non torna: vince {A}!",
    "{A} accende il braciere della vittoria, mentre il rivale sta ancora cercando un posto all'ombra."
   ]
  },
  "Il Martello del Fabbro Imperiale": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Il primo gladiatore tira fuori la spada: {A} la martella finché diventa un ferro di cavallo.",
     "{A} sistema col martello l'elmo storto di un gladiatore: così contento che passa dalla sua parte."
    ],
    "perde": [
     "L'imperatore vede il martello di {A}, ricorda la sedia che cigola e se lo tiene per il palazzo."
    ],
    "ferito": [
     "{A} porta il martello in spalla per tutta la sfilata: ora cammina con una spalla più bassa."
    ]
   },
   "campione": {
    "ok": [
     "Martellata dopo martellata, {A} piega la spada del campione fino a farne un appendiabiti. Lui piange.",
     "Il martello di {A} trasforma l'elmo del campione in una padella. Ora il campione ha fame e va a friggere."
    ],
    "perde": [
     "Il campione, per fare il forzuto, lancia il martello di {A} così in alto che non torna più giù."
    ],
    "ferito": [
     "Il martello rimbalza sull'armatura del campione: a {A} vibrano le braccia come gelatina."
    ],
    "male": [
     "Il campione fa ferrare a {A} il cavallo col martello, poi gli altri trecento: si resta in stalla."
    ]
   },
   "finale": [
    "L'ultimo rivale resta con spada, scudo e cintura piegati a ferro di cavallo. L'arena porta {A} in trionfo.",
    "{A} batte il martello sul gong: l'ultimo rivale crede sia finita e se ne va. L'arena esplode."
   ]
  },
  "La Falce Gigante": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} fa un giro di falce e cadono tutti i pennacchi: i gladiatori di casa li cercano per terra.",
     "{A} miete con un gesto le aiuole dell'arena: i gladiatori si fermano a raccogliere i mazzetti."
    ],
    "perde": [
     "La falce miete i fiori dell'imperatore: sequestrata sul posto. A {A} tocca solo un'occhiataccia."
    ],
    "ferito": [
     "{A} fa girare la falce come un ventaglio e perde l'equilibrio: rimedia un torcicollo storico."
    ]
   },
   "campione": {
    "ok": [
     "La falce di {A} porta via il pennacchio d'oro: senza, il campione si sente nudo e rimanda.",
     "La falce di {A} taglia il nodo del mantello al campione, che ci si impiglia e rimanda."
    ],
    "perde": [
     "Un contadino offre due capre per la falce di {A}: l'affare è troppo bello per rifiutare."
    ],
    "ferito": [
     "La falce resta impigliata nella tenda: {A} tira e si ritrova il telo come mantello per ore."
    ],
    "male": [
     "La falce non trova niente da tagliare: per non sprecarla {A} va a falciare il fieno alle giumente."
    ]
   },
   "finale": [
    "La falce porta via la cresta all'elmo dell'ultimo rivale, che così non si fa vedere. Vince {A}!",
    "{A} miete in un colpo le rose dell'imperatore e le porge al rivale: lui si commuove e si arrende."
   ]
  },
  "Il Boomerang di Bronzo": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} lancia il boomerang: tre spade cadono in fila e l'attrezzo torna in mano come un cagnolino.",
     "Il boomerang fa un giro largo, porta via l'elmo a tre rivali e torna a {A} con un fiocco rosso."
    ],
    "perde": [
     "Il boomerang di {A} va verso il mare e non torna. C'è ancora qualcuno che lo aspetta."
    ],
    "ferito": [
     "{A} saluta il pubblico e il boomerang arriva di spalle: ronzio in testa fino a sera."
    ]
   },
   "campione": {
    "ok": [
     "Il boomerang di {A} arriva alle spalle del campione che si vanta, e gli porta via la spada.",
     "{A} finge di aver fallito il tiro: il campione ride, poi arriva il boomerang e gli ruba il cinturone."
    ],
    "perde": [
     "Un'aquila acchiappa il boomerang in volo e {A} la guarda allontanarsi verso il nido."
    ],
    "ferito": [
     "Riprendere il boomerang con la mano aperta lascia a {A} il palmo rosso come un pomodoro."
    ],
    "male": [
     "Il boomerang torna a spettacolo finito: colpisce il campanello delle stalle, e {A} va ad aprire."
    ]
   },
   "finale": [
    "Il boomerang fa un otto per aria, disarma l'ultimo rivale e gli porta via pure la fiducia. Vince {A}!",
    "Il boomerang torna da {A} con l'elmo del rivale, che lo insegue chiedendolo per favore. Vittoria!"
   ]
  },
  "L'Ariete da Sfondamento": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "I gladiatori spingono il cancello per tenerlo chiuso: {A} bussa con l'ariete e ruzzolano all'indietro.",
     "{A} batte a tempo l'ariete sul portone, DUM DUM: i gladiatori pensano a una festa e si mettono a ballare."
    ],
    "perde": [
     "L'ariete di {A} sfonda pure il muro dell'osteria di fronte: l'oste se lo tiene come risarcimento."
    ],
    "ferito": [
     "I dieci amici mollano l'ariete tutti insieme sul sandalo di {A}. Ora si cammina a saltelli."
    ]
   },
   "campione": {
    "ok": [
     "Il campione si appoggia al portone per fare il figo: l'ariete di {A} bussa e lui cade nel fieno.",
     "{A} fa avanzare l'ariete piano piano: il campione indietreggia fino a casa sua e chiude la porta."
    ],
    "perde": [
     "Il campione afferra l'ariete di {A}, se lo mette sotto braccio come un filone di pane e va via."
    ],
    "ferito": [
     "{A} spinge l'ariete con la pancia: viene un singhiozzo che non passa più."
    ],
    "male": [
     "L'ariete sfonda per sbaglio la porta delle stalle: {A} fa da porta finché non arriva il falegname."
    ]
   },
   "finale": [
    "L'ultimo rivale si chiude nella torretta: l'ariete bussa, lui apre e si arrende. L'arena acclama {A}.",
    "L'ariete spalanca i portoni e il rivale scappa in strada con le galline: l'arena incorona {A}."
   ]
  },
  "Le Due Spade Gemelle": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} fa girare le due spade come eliche: i gladiatori di casa prendono il vento e perdono i mantelli.",
     "Le gemelle di {A} rubano un elmo e una merenda: i rivali inseguono la merenda."
    ],
    "perde": [
     "Le gemelle litigano e vanno ognuna dalla sua parte: {A} le vede sparire dietro due angoli diversi."
    ],
    "ferito": [
     "Le spade girano così forte che {A} si ritrova con le braccia incrociate come un nodo alla marinara."
    ]
   },
   "campione": {
    "ok": [
     "Le due spade di {A} fanno aria come un ventilatore: il campione starnutisce e chiede una coperta.",
     "{A} incrocia le lame: il campione le scambia per un divieto di passaggio e torna indietro."
    ],
    "perde": [
     "Il campione chiede di provare le spade di {A}, poi le vuole tutte e due: ha due figli, spiega."
    ],
    "ferito": [
     "Una spada va a sinistra, l'altra a destra: {A} segue tutte e due e finisce in spaccata."
    ],
    "male": [
     "Le gemelle si incrociano e sganciano la cintura di {A}: l'arbitro squalifica e apre la porta del fienile."
    ]
   },
   "finale": [
    "Le spade fanno un doppio giro e sfilano sandali ed elmo al rivale, che si arrende. Vince {A}!",
    "Due lampi d'acciaio: la bandiera dei Giochi cade a metà, e il rivale alza le mani. Vince {A}!"
   ]
  },
  "La Palla con la Catena": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} fa roteare la palla: i gladiatori di casa fanno un cerchio largo e restano lì a guardare.",
     "La catena di {A} acchiappa le caviglie di due rivali, che inciampano insieme come una sola persona."
    ],
    "perde": [
     "La catena si spezza e la palla vola via: {A} la vede atterrare sul tetto del tempio."
    ],
    "ferito": [
     "{A} fa girare la palla troppo vicino a sé: la catena si arrotola e ora si cammina a mummia."
    ]
   },
   "campione": {
    "ok": [
     "La palla di {A} gira: il campione si accuccia dietro un barile e da lì non esce più.",
     "La catena di {A} si avvolge allo scudo del campione e glielo fa volare in braccio a una signora."
    ],
    "perde": [
     "Il campione ferma la palla di {A} al volo, se la lega al piede e va a fare ginnastica."
    ],
    "ferito": [
     "Roteando la palla a lungo, {A} si ritrova col mondo che gira: cammina a zigzag."
    ],
    "male": [
     "La palla sfonda il cancello dell'ovile: {A} passa la giornata a ricontare le capre scappate."
    ]
   },
   "finale": [
    "La catena dà un giro attorno all'ultimo rivale, che si arrende come un pacco regalo. {A} trionfa.",
    "{A} ferma la palla a un dito dal naso del rivale: lui alza bandiera bianca e il popolo esplode."
   ]
  },
  "Il Giavellotto Olimpico": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} lancia il giavellotto: porta via l'elmo al primo gladiatore e gli lascia solo una bella pettinata.",
     "Il lancio di {A} è così perfetto che i giudici alzano i cartelli: tutti dieci. I rivali si inchinano."
    ],
    "perde": [
     "Il giavellotto di {A} vola fuori dallo stadio e nessuno lo trova. Dicono stia ancora volando."
    ],
    "ferito": [
     "{A} prende la rincorsa con il giavellotto, non frena più e si fa tre giri di arena col fiatone."
    ]
   },
   "campione": {
    "ok": [
     "Il giavellotto di {A} porta il pennacchio del campione in cima a un palo: lui sale e non scende più.",
     "Il giavellotto di {A} entra nel manico dello scudo e se lo porta via, col campione appeso dietro."
    ],
    "perde": [
     "Il campione acchiappa il giavellotto di {A} e lo dona al museo, con targhetta. Vietato toccare."
    ],
    "ferito": [
     "Dopo il lancio perfetto, il braccio di {A} resta in posa: saluta tutta l'arena senza volerlo."
    ],
    "male": [
     "Il lancio finisce nel pranzo dell'imperatore. Condanna: {A} va a raccogliere paglia nelle stalle."
    ]
   },
   "finale": [
    "Il giavellotto toglie l'elmo all'ultimo rivale e lo posa su {A}: il rivale si inchina, l'arena esplode.",
    "Il giavellotto di {A} inchioda a un palo il mantello dell'ultimo rivale, che si arrende. Boato!"
   ]
  },
  "La Scimitarra del Deserto": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} lancia in aria un velo e la scimitarra lo taglia al volo: i gladiatori chiedono il bis per un'ora.",
     "La scimitarra di {A} riflette il sole in faccia ai rivali, che camminano storti verso i cancelli."
    ],
    "perde": [
     "Un mercante di tappeti riconosce la scimitarra di famiglia e se la porta a casa. {A} saluta."
    ],
    "ferito": [
     "Un fendente alza mezzo deserto: {A} ha la sabbia in ogni piega della tunica e si gratta."
    ]
   },
   "campione": {
    "ok": [
     "{A} alza una tempesta di sabbia con la scimitarra: il campione non vede niente e saluta un palo.",
     "La scimitarra di {A} affetta un melone al volo: il campione si ferma a mangiarlo e la sfida salta."
    ],
    "perde": [
     "Il campione prende la scimitarra di {A} per tagliare la pizza e non la ridà più."
    ],
    "ferito": [
     "La sabbia alzata dalla scimitarra finisce negli occhi di {A}: per un quarto d'ora si va a tentoni."
    ],
    "male": [
     "La scimitarra alza sabbia su tutta l'arena: chi l'ha alzata pulisce, e {A} arriva fino alle stalle."
    ]
   },
   "finale": [
    "Un arco di luce e il mantello dell'ultimo rivale finisce in coriandoli. Ovazione per {A}!",
    "La scimitarra di {A} alza un muro di sabbia: quando si posa, l'ultimo rivale è tornato a casa."
   ]
  },
  "L'Alabarda della Guardia Imperiale": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} abbassa l'alabarda come una sbarra: i gladiatori, rispettosi, aspettano il permesso di passare.",
     "Vedendo l'alabarda di {A}, i rivali credono di essere in ispezione e si lucidano le armature."
    ],
    "perde": [
     "Il capitano della guardia reclama l'alabarda: era la sua di ricambio. {A} la consegna."
    ],
    "ferito": [
     "{A} resta sull'attenti troppo a lungo per fare scena: ora le ginocchia non si piegano più."
    ]
   },
   "campione": {
    "ok": [
     "Il campione, ex guardia, vede l'alabarda di {A} e presenta le armi per tutto il pomeriggio.",
     "{A} intona «Riposo!»: il campione, abituato a obbedire, va davvero a riposare."
    ],
    "perde": [
     "Il campione piega l'alabarda a U per mostrare i muscoli: {A} la getta via."
    ],
    "ferito": [
     "{A} si infila l'alabarda nella tunica per sbaglio: tutta la prova con la schiena dritta come un palo."
    ],
    "male": [
     "L'imperatore riconosce la sua alabarda e spedisce {A} a fare la guardia ai letamai."
    ]
   },
   "finale": [
    "L'ultimo rivale fa il saluto militare davanti all'alabarda e si mette in congedo. Vince {A}!",
    "{A} alza l'alabarda: le guardie, obbedienti, portano via a braccetto l'ultimo rivale. Vittoria!"
   ]
  },
  "Il Lazo Infallibile": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Il lazo di {A} acchiappa le caviglie del primo gladiatore: gli altri cadono in fila come panni stesi.",
     "{A} acchiappa col lazo il vassoio dell'imperatore: col pollo arrosto in mezzo, i rivali si fermano a mangiare."
    ],
    "perde": [
     "Il lazo si aggancia a un carro di passaggio e se ne va. {A} saluta la corda con la mano."
    ],
    "ferito": [
     "{A} fa roteare il lazo per fare scena e si avvolge da capo a piedi: un salame con la testa fuori."
    ]
   },
   "campione": {
    "ok": [
     "Il lazo acchiappa il campione al volo: {A} lo porta al guinzaglio a salutare il pubblico. Si offende.",
     "Col lazo {A} ruba l'elmo al campione proprio mentre si pettina. Senza elmo lui non esce: rimandato."
    ],
    "perde": [
     "Il campione tira il lazo di {A} dall'altra parte: si spezza, e metà diventa la sua cintura."
    ],
    "ferito": [
     "Il lazo si aggancia alla tunica di {A} e la accorcia: ora va tirata giù a ogni passo."
    ],
    "male": [
     "Il lazo prende il cavallo sbagliato, che trascina {A} dritto dentro le stalle. E lì si resta a pulire."
    ]
   },
   "finale": [
    "Il lazo vola, acchiappa l'ultimo rivale e lo appende come un prosciutto. L'arena acclama {A} campione.",
    "Ultimo lancio: il lazo prende la corona d'alloro dal palco e la porta sulla testa di {A}. Boato."
   ]
  },
  "La Spada del Campione in Carica": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} alza la spada: i gladiatori la riconoscono, chiedono «Ma come?!» e si fanno da parte.",
     "{A} alza la spada del campione: piovono fiori e richieste di autografi, e i rivali restano in coda."
    ],
    "perde": [
     "La mamma del campione porta il pranzo, vede la spada del figlio in mano a {A} e se la prende."
    ],
    "ferito": [
     "Tutti vogliono toccare la spada: nella ressa {A} si prende una pestata e ora zoppica."
    ]
   },
   "campione": {
    "ok": [
     "Il campione vede la sua spada in mano a {A}, si offende e se ne va a cercarne una di riserva.",
     "{A} dice «L'ho avuta in regalo da tua nonna»: il campione corre a chiedere spiegazioni alla nonna."
    ],
    "perde": [
     "Il campione indica la spada, mostra il suo nome inciso e {A} deve restituirgliela."
    ],
    "ferito": [
     "Nel tira e molla per la spada, a {A} si allunga una manica fino a terra. Ora ci si inciampa."
    ],
    "male": [
     "La spada riconosce il padrone e gli salta in mano: a {A} restano una pala e un box di muli."
    ]
   },
   "finale": [
    "Il campione in carica si toglie l'elmo e applaude: «Con la mia spada, meglio di me». {A} vince.",
    "{A} rotea la spada del campione: l'ultimo rivale crede di avere davanti il padrone e scappa."
   ]
  },
  "Il Bastone del Maestro d'Oriente": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Il bastone di {A} gira così veloce che il vento strappa le armi di mano ai gladiatori.",
     "{A} fa un passo di gru col bastone: i rivali, incantati, provano a imitarlo e cadono."
    ],
    "perde": [
     "Un monaco viandante riconosce il bastone, lo toglie a {A} e fa un inchino lento."
    ],
    "ferito": [
     "{A} fa girare il bastone e se lo dà sulle dita: adesso sono tutte e cinque gonfie."
    ]
   },
   "campione": {
    "ok": [
     "Un colpo di bastone di {A} e la spada del campione finisce sul tetto: lui va a cercare una scala.",
     "{A} fa una sola mossa e un inchino: il campione, confuso, fa l'inchino anche lui e se ne va."
    ],
    "perde": [
     "Il campione spezza il bastone di {A} e lo butta nel fuoco: era proprio un bel ceppo."
    ],
    "ferito": [
     "A forza di imitare le pose d'Oriente, a {A} si aggancia una gamba dietro la testa."
    ],
    "male": [
     "Il bastone finisce nel trogolo delle stalle: {A} lo ripesca e i maiali vogliono vederlo ancora."
    ]
   },
   "finale": [
    "Il bastone ferma l'ultimo colpo e poi fa solletico al mento del rivale: {A} entra nella storia.",
    "Un ultimo giro silenzioso e il rivale si trova senza nulla in mano: applausi per {A}."
   ]
  },
  "L'Arpione da Balena": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Con un colpo di arpione {A} sfila gli scudi a tutta la prima fila, come panni dallo stendino.",
     "Con l'arpione {A} tira giù la tenda dei gladiatori: li trova in mutande a giocare a carte."
    ],
    "perde": [
     "L'arpione di {A} si aggancia alla statua dell'imperatore: ormai fa parte del monumento."
    ],
    "ferito": [
     "{A} tira la corda dell'arpione con troppa foga e si siede di botto: resta dolorante e cammina a papera."
    ]
   },
   "campione": {
    "ok": [
     "L'arpione aggancia il campione per la cintura e {A} lo tira su come un tonno. Lui rivuole il mare.",
     "Il campione arriva su una barchetta di scena: {A} la arpiona e la tira fino alle cucine, dove resta."
    ],
    "perde": [
     "Il campione regala l'arpione di {A} ai pescatori in tribuna: lo portano al mercato del pesce."
    ],
    "ferito": [
     "L'arpione torna indietro con un'alga enorme che si piazza in testa a {A} come una parrucca."
    ],
    "male": [
     "L'arpione aggancia il carro del letame: tocca a {A} spingerlo fino alle stalle. E restarci."
    ]
   },
   "finale": [
    "{A} arpiona lo scudo dell'ultimo rivale, che non lo molla: finisce trascinato fuori dall'arena. Boato!",
    "{A} arpiona il mantello dell'ultimo rivale in fuga e lo riporta indietro ad arrendersi. Boato!"
   ]
  },
  "La Cerbottana col Sonnifero": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Puf di {A}! Il primo gladiatore dorme in piedi e gli altri passano in punta di sandali.",
     "Il trombettiere dorme per colpa della cerbottana di {A}: i rivali aspettano ancora lo squillo del via."
    ],
    "perde": [
     "Il medico di corte sequestra la cerbottana a {A}: gli serve per far dormire l'imperatore."
    ],
    "ferito": [
     "{A} aspira per sbaglio dalla cerbottana e si fa un pisolino in piedi: si sveglia col collo storto."
    ]
   },
   "campione": {
    "ok": [
     "Puf di {A}! Il campione sbadiglia, abbraccia il suo scudo come un peluche e russa.",
     "La puntura fa dormire il campione a metà di una frase: {A} finisce la frase per lui."
    ],
    "perde": [
     "Il campione si sveglia, scambia la cerbottana di {A} per un cannolo e se la porta a merenda."
    ],
    "ferito": [
     "Il russare del campione addormentato fa vibrare il terreno: {A} ha il mal di mare."
    ],
    "male": [
     "Il dardo si pianta in un palo: il campione ride e {A} va a dormire nelle stalle, dopo averle pulite."
    ]
   },
   "finale": [
    "L'ultimo rivale si addormenta in ginocchio davanti a {A}: sembra un inchino, e tutti ci credono.",
    "Puf sull'ultimo rivale, che russa a ritmo: l'arena lo accompagna cantando il nome di {A}."
   ]
  },
  "La Lancia di Achille": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} punta ai talloni: la prima fila di gladiatori ride per il solletico e molla le armi.",
     "La lancia famosissima arriva in arena: i gladiatori di casa chiedono a {A} l'autografo sugli scudi."
    ],
    "perde": [
     "Un turista greco dice che la lancia è di un suo antenato e {A} non ha voglia di litigare."
    ],
    "ferito": [
     "La lancia solletica per sbaglio il tallone di {A}: risate e gambe molli per un'ora."
    ]
   },
   "campione": {
    "ok": [
     "Il campione si protegge i talloni con due padelle: {A} fa solletico alle ascelle e lui si arrende.",
     "{A} tocca il tallone del campione, che ride fino alle lacrime e chiede pietà a braccia alzate."
    ],
    "perde": [
     "Il campione dice di essere Achille in incognito, riprende la lancia a {A} e se ne va."
    ],
    "ferito": [
     "{A} ride tanto del solletico al campione che inciampa e si prende una bella storta."
    ],
    "male": [
     "La lancia va a solleticare i buoi, che scappano: {A} li rincorre fino alla stalla e resta lì."
    ]
   },
   "finale": [
    "Un tocco sui talloni e l'ultimo rivale balla fino all'uscita: il popolo incorona {A}.",
    "{A} alza la lancia di Achille: l'ultimo rivale si copre i talloni, arretra ed esce dal campo."
   ]
  },
  "Lo Specchio Ustorio di Archimede": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} inclina lo specchio e il sole scalda gli elmi dei gladiatori, che li buttano via saltellando.",
     "Lo specchio abbaglia la prima fila: i gladiatori corrono in tondo con le mani sugli occhi. {A} passa."
    ],
    "perde": [
     "Passa una nuvola e {A} aspetta col suo specchio. Un passante se lo porta via per il bagno di casa."
    ],
    "ferito": [
     "{A} si guarda nello specchio per controllare i capelli e si abbronza solo mezza faccia."
    ]
   },
   "campione": {
    "ok": [
     "Lo specchio di {A} scalda l'armatura del campione, che si tuffa nella fontana e non esce più.",
     "Il campione si vede nello specchio di {A}, si trova bellissimo e passa il pomeriggio a sorridersi."
    ],
    "perde": [
     "Il campione fa una smorfia così brutta che lo specchio di {A} va in mille pezzi dallo spavento."
    ],
    "ferito": [
     "Il sole rimbalza sullo specchio e finisce negli occhi di {A}: ora vede tutto a pallini verdi."
    ],
    "male": [
     "Arriva una nuvola e lo specchio non brilla più: il campione manda {A} a lucidare le stalle."
    ]
   },
   "finale": [
    "Un raggio dello specchio scalda i sandali dell'ultimo rivale, che balla fino all'uscita. {A} vince!",
    "{A} alza lo specchio: l'ultimo rivale si vede spettinatissimo, corre dal barbiere e non torna più."
   ]
  },
  "La Balista a Ripetizione": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "Tac tac tac: la balista di {A} pianta dieci bastoni in fila e i gladiatori restano in un recinto.",
     "La balista di {A} spara bastoni tra i piedi dei rivali: saltano come alla corda e poi si siedono."
    ],
    "perde": [
     "La balista si inceppa, sputa tutte le molle e diventa un mucchietto. {A} raccoglie una vite."
    ],
    "ferito": [
     "{A} gira la manovella della balista per un'ora: il braccio destro adesso gira a vuoto."
    ]
   },
   "campione": {
    "ok": [
     "Dieci bastoni di {A} chiudono il campione come una pecora: chiama l'arbitro dal suo ovile.",
     "La balista di {A} inchioda il mantello del campione: deve scegliere tra restare fermo e lasciarlo lì."
    ],
    "perde": [
     "Il campione ruba i bastoni a {A} uno a uno per farsi il recinto di casa: balista vuota."
    ],
    "ferito": [
     "Nel recinto di bastoni resta anche {A}: scavalcando strappa la tunica e si graffia l'orgoglio."
    ],
    "male": [
     "La balista manca il campione e spara tutto nelle stalle: {A} va a raccogliere i bastoni e ci resta."
    ]
   },
   "finale": [
    "La balista alza intorno all'ultimo rivale una torretta di bastoni: lui si arrende. Vince {A}!",
    "Un bastone della balista di {A} porta l'elmo del rivale in tribuna: lui va a prenderlo e non torna."
   ]
  },
  "La Spada di Diamante": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} dà un colpo di diamante al cancello, che cade a cubetti sui sandali dei rivali.",
     "La spada di {A} luccica tanto che i gladiatori la inseguono come gazze e si accavallano."
    ],
    "perde": [
     "Di notte, un ladro con un sacco: la spada di {A} non c'è più e restano solo impronte."
    ],
    "ferito": [
     "{A} si specchia nella lama di diamante e il bagliore fa lacrimare gli occhi per un'ora."
    ]
   },
   "campione": {
    "ok": [
     "La spada di {A} taglia lo scudo del campione come una torta: lui chiede se c'è la panna.",
     "{A} scava col diamante un cubo di terra sotto il campione, che sprofonda fino alle ascelle."
    ],
    "perde": [
     "Il campione morde la lama di {A} per provarla, si scheggia un dente e la butta in un pozzo."
    ],
    "ferito": [
     "{A} prova la spada di diamante su un capello e si ritrova con un taglio nuovo, storto."
    ],
    "male": [
     "La spada brilla tanto che {A} si specchia e perde il turno: l'arbitro indica cavalli e striglia."
    ]
   },
   "finale": [
    "La lama taglia il cielo in due arcobaleni e l'ultimo rivale resta imbambolato. Vince {A}!",
    "Il rivale getta lo scudo per non rigarlo: {A} solleva la spada e la folla impazzisce."
   ]
  },
  "Il Gladio della Decima Legione": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} sguaina il gladio pieno di tacche: un vecchio legionario si alza e saluta, e tutti fanno largo.",
     "Il gladio ha fatto cento battaglie e conosce la strada: {A} lo segue a passo di marcia e nessuno lo ferma."
    ],
    "perde": [
     "Un reduce della Decima riconosce il gladio di {A}: «È il mio!». Lo riprende e va a mostrarlo al bar."
    ],
    "ferito": [
     "{A} segue il passo di marcia del gladio per tutta la mattina e non riesce più a smettere di marciare."
    ]
   },
   "campione": {
    "ok": [
     "Il campione conta le tacche sul gladio di {A}, perde il conto, ricomincia: fa buio e va a casa.",
     "Il gladio fa volare la spada al campione con un colpo da veterano. {A} non ha fatto quasi niente."
    ],
    "perde": [
     "Davanti al campione il gladio di {A} si piega a metà: cento battaglie bastano, va in pensione."
    ],
    "ferito": [
     "Il campione fa vibrare il gladio così forte che a {A} trema la mano: non riesce a tenere il cucchiaio."
    ],
    "male": [
     "Il gladio ripete il passo di marcia e porta {A} dritto fuori dall'arena, fino alle stalle."
    ]
   },
   "finale": [
    "Il gladio di {A} taglia la cintura all'ultimo rivale, che per reggersi i calzoni si arrende. Boato!",
    "{A} alza il gladio: l'ultimo rivale conta le tacche, non vuole essere la prossima e se ne va."
   ]
  },
  "Il Barile d'Olio Scivoloso": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} rovescia il barile: i gladiatori pattinano in tondo cantando e finiscono in un cumulo di paglia.",
     "L'olio porta la squadra di casa fino alle cucine: {A} passa sul tappeto senza una goccia."
    ],
    "perde": [
     "Il barile si rompe per terra: {A} raccoglie le doghe, ma l'olio se lo sono bevuti i sandali."
    ],
    "ferito": [
     "{A} scivola sul proprio olio e resta col sedere che pattina: ora ha i pantaloni lucidissimi."
    ]
   },
   "campione": {
    "ok": [
     "Il campione entra da eroe, pesta l'olio di {A} e va in spaccata fino al cancello d'uscita.",
     "{A} rotola il barile: il campione ci salta sopra, pattina e sparisce in fondo all'arena."
    ],
    "perde": [
     "Il campione chiede l'olio di {A} per friggere le polpette e si porta via il barile intero."
    ],
    "ferito": [
     "Un passo falso sull'olio: {A} fa tre giri su se stesso e resta con la testa che gira."
    ],
    "male": [
     "Il campione ha i chiodi sotto i sandali, {A} no: pattinando sull'olio si arriva dritti alle stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale scivola fino sotto il palco: firma la resa da sdraiato. {A} alza il barile.",
    "L'ultimo rivale pattina fino all'uscita, {A} fa una piroetta da campionato: i giudici alzano dieci."
   ]
  },
  "Il Guanto di Ferro del Colosso": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} ferma a mano aperta la spada del primo gladiatore, che resta appeso e scalcia.",
     "{A} stringe la mano al gladiatore di testa col guanto: lui chiede subito una pausa."
    ],
    "perde": [
     "Arriva il Colosso in persona, enorme e sorpreso di avere una mano nuda: {A} restituisce."
    ],
    "ferito": [
     "Il guanto pesa tanto che il braccio di {A} striscia a terra: ora si cammina di sbieco."
    ]
   },
   "campione": {
    "ok": [
     "{A} acchiappa la spada del campione col guanto e la piega come un grissino: finita.",
     "{A} offre la mano con il guanto, il campione stringe per educazione e chiede pace."
    ],
    "perde": [
     "Il campione sfila il guanto a {A} per scaldarsi le dita e non glielo ridà più."
    ],
    "ferito": [
     "Il guanto si inceppa a pugnetto: {A} non riesce ad aprire la mano per tutto il giorno."
    ],
    "male": [
     "Il campione tira una palla di letame, il guanto di {A} la para: posto fisso nelle stalle."
    ]
   },
   "finale": [
    "Una stretta di mano sancisce la resa dell'ultimo rivale: l'arbitro alza il guanto di {A}.",
    "Col guanto {A} blocca l'ultimo colpo e, con un dito, fa rotolare il rivale fuori dal cerchio."
   ]
  },
  "Lo Scettro di Giove": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "Si aprono i cancelli, lo scettro di {A} comincia a tuonare: i gladiatori corrono a ritirare il bucato.",
     "{A} alza lo scettro: ai rivali si rizzano i capelli e si mettono a litigare per l'unico pettine."
    ],
    "perde": [
     "Lo scettro di {A} fa piovere: un contadino con l'orto secco lo acchiappa e scappa tra i pomodori."
    ],
    "ferito": [
     "Lo scettro tuona proprio accanto all'orecchio di {A}: ora sente un fischio e risponde «prego?»."
    ]
   },
   "campione": {
    "ok": [
     "Lo scettro di {A} tuona: il campione, che ha paura dei temporali, corre a nascondersi sotto il letto.",
     "Lo scettro elettrizza la sabbia: il campione ha i capelli a palla, si vergogna e rimanda la sfida con {A}."
    ],
    "perde": [
     "Lo scettro di {A} tira al campione un fulmine così grosso che si squaglia: in mano resta il manico."
    ],
    "ferito": [
     "Lo scettro dà la scossa a {A} davanti al campione: ora tutto quello che tocca fa le scintille."
    ],
    "male": [
     "Il fulmine dello scettro brucia il tendone del campione: {A} paga il danno spazzando le stalle."
    ]
   },
   "finale": [
    "Lo scettro tuona sopra l'ultimo rivale, che saluta e torna dalla mamma. I Giochi sono di {A}!",
    "Cielo nero sopra l'ultimo rivale: piove solo su quella testa. Si arrende bagnato fradicio, vince {A}!"
   ]
  },
  "La Frusta di Fuoco": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "Si aprono i cancelli, {A} scrive «VIA!» in aria con la frusta di fuoco: i rivali obbediscono.",
     "Con la frusta di fuoco {A} accende le candeline sulla torta dei rivali: si fermano a cantare."
    ],
    "perde": [
     "Un panettiere in tribuna ha il forno spento e si porta via la frusta di fuoco di {A}."
    ],
    "ferito": [
     "Un ricciolo della frusta di fuoco passa vicino a {A}: ora le sopracciglia sono arricciate."
    ]
   },
   "campione": {
    "ok": [
     "La frusta di {A} scrive in cielo il nome della mamma del campione, che corre a casa a salutarla.",
     "{A} fa un cerchio di fuoco nell'aria: il campione crede al circo, fa il salto e resta a fare inchini."
    ],
    "perde": [
     "Il campione getta un secchio d'acqua sulla frusta di fuoco di {A}: resta una corda fumante."
    ],
    "ferito": [
     "La frusta di fuoco scoppietta, {A} fa un balzo di spavento e ora ha un colpo della strega."
    ],
    "male": [
     "La frusta di fuoco accende il tappeto dell'imperatore: {A} va a portare secchi d'acqua alle stalle."
    ]
   },
   "finale": [
    "La frusta di fuoco scrive «FINE» in cielo: l'ultimo rivale legge, saluta ed esce. Vince {A}!",
    "Un cerchio di fiamme intorno all'ultimo rivale: chiede il permesso di uscire. Trionfo di {A}!"
   ]
  },
  "Il Cannone a Meloni": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "Escono i gladiatori di casa e il cannone di {A} infila un melone in ogni elmo: non vedono più niente.",
     "I rivali caricano, il cannone li riempie di polpa: viene fame a tutti e si fa merenda. {A} avanza."
    ],
    "perde": [
     "Il cannone di {A} si intasa coi semi: parte il botto e la canna vola a fare da fioriera in tribuna."
    ],
    "ferito": [
     "Il cannone rincula e {A} finisce a sedere in una cesta di meloni, che adesso non si stacca più."
    ]
   },
   "campione": {
    "ok": [
     "Il campione avanza a petto in fuori: il cannone di {A} lo centra e lui corre a cambiarsi.",
     "Il cannone lancia un melone: il campione lo prende al volo, lo taglia a fette e rimanda la sfida a {A}."
    ],
    "perde": [
     "Il cuoco dell'arena vede il cannone di {A} e lo smonta: gli serve un tubo per la stufa."
    ],
    "ferito": [
     "Il melone rimbalza sull'elmo del campione e torna su {A}: ora ha i semi nelle orecchie."
    ],
    "male": [
     "Il melone del cannone schiaccia la torta dell'imperatore: {A} finisce a lavare le mucche nelle stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale resta con un melone al posto dell'elmo e cammina alla cieca fin fuori. Vince {A}!",
    "Il rivale rimasto scivola sulla polpa di melone fin fuori dal cancello: i Giochi sono di {A}!"
   ]
  },
  "La Spada di Luce": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} accende la spada di luce: i rivali, incantati, posano le armi e fanno la fila per provarla.",
     "Nel buio del cancello {A} accende la spada di luce: i rivali credono sia un fulmine e tornano a casa."
    ],
    "perde": [
     "Un tifoso in tribuna scambia la spada di luce di {A} per una lampada e la porta in salotto."
    ],
    "ferito": [
     "{A} fa «vum vum» con la spada di luce tutta la mattina: ora ha la voce da ventilatore."
    ]
   },
   "campione": {
    "ok": [
     "{A} muove la spada di luce, il campione imita il rumore e si distrae a fare «vum vum» per ore.",
     "{A} illumina il campione da sotto il mento: lui si vede nello scudo, sembra un fantasma e scappa."
    ],
    "perde": [
     "Le pile finiscono a metà duello: la spada di luce di {A} diventa un tubo spento, da buttare."
    ],
    "ferito": [
     "La spada di luce abbaglia {A} prima ancora del campione: ora vede puntini verdi ovunque."
    ],
    "male": [
     "La spada di luce sveglia l'imperatore dal pisolino: {A} passerà la notte a fare luce nelle stalle."
    ]
   },
   "finale": [
    "La spada di luce fa tanto chiaro che l'ultimo rivale crede sia l'alba e va a fare colazione. Vince {A}!",
    "Cala il buio, si vede solo la spada di luce di {A}: l'ultimo rivale esce a tentoni. Vittoria!"
   ]
  },
  "L'Artiglio del Drago": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Al primo assalto l'artiglio di {A} sfila le mutande a tre rivali, che scappano coprendosi.",
     "Da venti passi l'artiglio di {A} ruba il pranzo ai rivali, che se ne vanno a farsi un panino."
    ],
    "perde": [
     "L'artiglio di {A} afferra la colonna dell'arena e non molla più: ora è parte dell'architettura."
    ],
    "ferito": [
     "{A} si gratta l'orecchio con l'artiglio: ora è rosso e gonfio come un fico."
    ]
   },
   "campione": {
    "ok": [
     "Mentre si pavoneggia, al campione l'artiglio di {A} sfila la parrucca: scappa a cercarne un'altra.",
     "Il campione alza lo scudo, l'artiglio di {A} se lo porta via: senza, non ha il coraggio e rimanda."
    ],
    "perde": [
     "Il campione stringe la mano all'artiglio di {A} così forte che lo accartoccia come una lattina."
    ],
    "ferito": [
     "L'artiglio manca il campione e pizzica il sedere di {A}: per oggi niente sedie."
    ],
    "male": [
     "L'artiglio di {A} sfila le mutande all'arbitro invece che al campione: squalifica e secchio in stalla."
    ]
   },
   "finale": [
    "L'artiglio si prende cintura, elmo e sandali all'ultimo rivale, che scappa in calzini. Vince {A}!",
    "Con l'artiglio {A} solleva l'ultimo rivale per il mantello e lo posa fuori dal cancello. Vittoria!"
   ]
  },
  "L'Ascia del Vichingo": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} solleva l'ascia del vichingo: i rivali ricordano tutti un appuntamento e se ne vanno.",
     "{A} con l'ascia fa un bel mucchio di legna: i gladiatori di casa si fermano a scaldarsi."
    ],
    "perde": [
     "Un falegname in tribuna riconosce l'ascia di {A}: è la sua, con le iniziali, e la riprende."
    ],
    "ferito": [
     "L'ascia del vichingo è enorme: {A} la porta a spalla e ora ha la spalla più bassa dell'altra."
    ]
   },
   "campione": {
    "ok": [
     "{A} taglia in due il tavolo del campione con l'ascia: lui corre a salvare il suo pranzo.",
     "L'ascia di {A} scava un solco per terra: il campione ci inciampa e chiede di rimandare."
    ],
    "perde": [
     "L'ascia di {A} si pianta in un ceppo davanti al campione e non esce più, nemmeno in tre."
    ],
    "ferito": [
     "A furia di far legna con l'ascia, {A} ha le mani piene di schegge: serata con le pinzette."
    ],
    "male": [
     "Un colpo d'ascia e cade l'albero dell'imperatore: {A} va a portare la legna alle stalle."
    ]
   },
   "finale": [
    "{A} spacca un tronco con un colpo d'ascia: l'ultimo rivale applaude e scappa a casa. Vittoria!",
    "L'ultimo rivale si ripara dietro una palizzata: {A} ne fa legna con l'ascia. Resa immediata!"
   ]
  },
  "Il Martello di Thor": {
   "tag": "",
   "ingresso": {
    "ok": [
     "I gladiatori di casa provano a rubare il martello di {A} e restano piegati in due: non si alza!",
     "{A} lancia il martello: fa il giro dell'arena, fa cadere tutti gli elmi e torna in mano."
    ],
    "perde": [
     "Il martello di {A} vola in alto e non torna: un fabbro di passaggio lo acchiappa e se lo tiene in bottega."
    ],
    "ferito": [
     "Il martello torna un po' troppo forte: {A} fa tre giri su se stesso e ora ha il capogiro."
    ]
   },
   "campione": {
    "ok": [
     "Il campione posa il piede sul martello di {A}, che torna in mano e lo manda gambe all'aria.",
     "Il campione vuole sollevare il martello di {A} per farsi bello: ci prova fino a sera e rinuncia."
    ],
    "perde": [
     "Il martello di {A} manca il campione, sfonda il pavimento e sparisce nelle cantine dell'arena."
    ],
    "ferito": [
     "{A} acchiappa al volo il martello con troppo slancio: ora il braccio resta su e sembra salutare tutti."
    ],
    "male": [
     "Il martello torna indietro e butta giù il palco dell'imperatore: {A} finisce a pulire le stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale vede il martello tornare indietro da solo e scappa oltre il cancello. Vince {A}!",
    "{A} appoggia il martello sul mantello dell'ultimo rivale: il rivale non riesce più a muoversi e si arrende."
   ]
  },
  "La Lancia con la Molla": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Parte la corsa dei rivali, la lancia di {A} fa boing e sfila gli elmi a tutta la prima fila.",
     "La lancia con la molla rimbalza per terra: {A} salta come un canguro sopra le teste dei rivali."
    ],
    "perde": [
     "La molla della lancia di {A} parte per conto suo, vola sul tetto e la lancia resta un bastone."
    ],
    "ferito": [
     "La molla della lancia spara in aria anche {A}, che atterra di sedere e oggi si siede di lato."
    ]
   },
   "campione": {
    "ok": [
     "La lancia di {A} fa boing e appende l'elmo del campione in cima a un palo: lui va a riprenderlo.",
     "La lancia di {A} fa boing proprio sotto il campione: salta per lo spavento e chiede una pausa."
    ],
    "perde": [
     "La lancia di {A} si allunga, si incastra nel cancello e resta lì a fare da stanga."
    ],
    "ferito": [
     "La molla scatta mentre {A} la carica: ora il braccio continua a tremare come una gelatina."
    ],
    "male": [
     "La lancia fa boing sulla coppa dell'imperatore: {A} va a saltellare tra le mucche, col secchio."
    ]
   },
   "finale": [
    "Un boing della lancia e l'ultimo rivale rimbalza fino al cancello. Trionfo di {A}!",
    "La lancia scatta, l'ultimo rivale salta dallo spavento oltre il muro: vince {A}!"
   ]
  },
  "Il Lanciareti a Ripetizione": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Tre gladiatori caricano, {A} li impacchetta con tre reti come salami e passa nel mezzo.",
     "Il lanciareti di {A} prende i rivali tutti insieme: litigano nella rete per chi ha pestato chi."
    ],
    "perde": [
     "Il lanciareti di {A} si inceppa: un pescatore in tribuna giura di ripararlo e se lo porta al mare."
    ],
    "ferito": [
     "Il lanciareti parte al contrario: {A} si libera, ma ha i quadretti della rete stampati in faccia."
    ]
   },
   "campione": {
    "ok": [
     "La rete di {A} avvolge il campione in corsa come un arrosto: resta lì a chiedere forbici.",
     "Tre reti di fila dal lanciareti: il campione ci mette un'ora a uscirne e rimanda la sfida a {A}."
    ],
    "perde": [
     "Il campione è troppo grosso per la rete: il lanciareti di {A} fa «crac» e sputa tutte le molle."
    ],
    "ferito": [
     "Una rete torna indietro e si annoda ai piedi di {A}, che ora va avanti a saltelli come un canguro."
    ],
    "male": [
     "La rete manca il campione e pesca l'imperatore: {A} passa dall'arena direttamente alle stalle."
    ]
   },
   "finale": [
    "Ultimo colpo di rete: l'ultimo rivale dondola appeso al cancello e dice «basta». Vince {A}!",
    "L'ultimo rivale, infagottato nella rete, chiede di arrendersi: l'arena porta {A} in trionfo."
   ]
  },
  "La Sciabola del Pirata": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} taglia la corda del tendone: cala giù sui rivali, che si azzuffano sotto il telo.",
     "Con la sciabola del pirata {A} affetta mele al volo: i rivali, affamati, si fermano a mangiarle."
    ],
    "perde": [
     "Un vecchio pirata in tribuna grida «la mia sciabola!» e scende a riprendersela da {A}."
    ],
    "ferito": [
     "{A} si mette la sciabola del pirata tra i denti: ora ha le labbra che non si chiudono."
    ]
   },
   "campione": {
    "ok": [
     "La sciabola di {A} taglia i lacci dei sandali del campione: lui inciampa e va a cercarne nuovi.",
     "{A} incide con la sciabola il segno dei pirati sullo scudo del campione, che corre a riverniciarlo."
    ],
    "perde": [
     "La sciabola di {A} si pianta in cima a un palo altissimo: in tutta l'arena non c'è una scala."
    ],
    "ferito": [
     "La sciabola taglia la tunica di {A} per sbaglio: tutto il giorno con un fianco al fresco."
    ],
    "male": [
     "La sciabola taglia la tenda dell'imperatore che faceva la siesta: {A} va a spazzare le stalle."
    ]
   },
   "finale": [
    "Con la sciabola {A} fa camminare l'ultimo rivale sull'asse fin fuori dall'arena. Vittoria!",
    "La sciabola fa cadere la tunica all'ultimo rivale, che corre via rosso di vergogna. Vince {A}!"
   ]
  },
  "Il Bastone che si Allunga": {
   "tag": "",
   "ingresso": {
    "ok": [
     "I rivali non fanno in tempo ad arrivare: il bastone di {A} si allunga e fa il solletico a tutti.",
     "{A} usa il bastone per il salto con l'asta e scavalca tutti i gladiatori di casa, salutando."
    ],
    "perde": [
     "Il bastone di {A} cresce fino in tribuna e una signora ci stende il bucato. Non torna più."
    ],
    "ferito": [
     "Il bastone si richiude di colpo sul mignolo di {A}, che ora sta alzato come per bere il tè."
    ]
   },
   "campione": {
    "ok": [
     "Il bastone di {A} tiene il campione a venti passi: mena colpi a vuoto, si stufa e rimanda.",
     "{A} tocca il campione sulla spalla col bastone lunghissimo: lui si gira a cercare chi è per mezz'ora."
    ],
    "perde": [
     "Il bastone di {A} si allunga fino alle nuvole: nessuno riesce più a richiuderlo, resta lassù."
    ],
    "ferito": [
     "Salto col bastone sopra il campione: {A} atterra di sedere e oggi si siede solo in punta."
    ],
    "male": [
     "Il bastone di {A} si allunga dritto nel piatto dell'imperatore: punizione, spazzare le stalle."
    ]
   },
   "finale": [
    "{A} allunga il bastone e accompagna l'ultimo rivale, passo dopo passo, fuori dal cancello!",
    "L'ultimo rivale scappa in fondo all'arena, ma il bastone lo solletica finché si arrende. Vince {A}!"
   ]
  },
  "Il Trabucco da Viaggio": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} apre la valigia: è un trabucco. Il primo rivale ci si siede e finisce in tribuna.",
     "Il trabucco di {A} lancia il secchio di sabbia sui rivali, che si fermano a ripulirsi."
    ],
    "perde": [
     "Un facchino scambia il trabucco di {A} per un bagaglio e lo carica sul carro di un turista."
    ],
    "ferito": [
     "{A} prova di persona il trabucco: atterraggio in piedi, ma ora le gambe sono di ricotta."
    ]
   },
   "campione": {
    "ok": [
     "Il campione si siede sulla valigia di {A}, che è un trabucco: parte e atterra nell'orto.",
     "{A} carica il trabucco con un sacco di farina: il campione diventa bianco come un fantasma."
    ],
    "perde": [
     "Il campione, pesante come un bue, si siede sul trabucco di {A}: la molla esplode in pezzi."
    ],
    "ferito": [
     "{A} si siede per sbaglio sulla leva del trabucco: volo breve, e ora un ginocchio fa cilecca."
    ],
    "male": [
     "Il trabucco lancia il campione sul palco dell'imperatore: {A} finisce a pulire le stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale si siede sulla valigia di {A} per riposare: clic, e vola fino a casa. Vittoria!",
    "{A} carica il trabucco e prende la mira: l'ultimo rivale si arrende prima del lancio. Vittoria!"
   ]
  },
  "La Mazza d'Oro Massiccio": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Il sole batte sulla mazza d'oro di {A}: i rivali, abbagliati, sbattono uno contro l'altro.",
     "{A} posa a terra la mazza d'oro: i rivali si azzuffano per decidere chi se la porta a casa."
    ],
    "perde": [
     "Il museo dell'arena vede la mazza d'oro di {A} e la chiude in una teca con due guardie."
    ],
    "ferito": [
     "La mazza d'oro pesa una tonnellata: {A} la solleva una volta e ora ha il braccio di pasta."
    ]
   },
   "campione": {
    "ok": [
     "Il campione vede il riflesso della mazza d'oro di {A} e si incanta a fare facce: rimanda.",
     "Il campione prova a sollevare la mazza d'oro di {A}: gli parte la schiena e va dal massaggiatore."
    ],
    "perde": [
     "La mazza d'oro di {A} affonda nella sabbia come un sasso: servirà una squadra di minatori."
    ],
    "ferito": [
     "{A} rotea la mazza d'oro davanti al campione e gira con lei: la testa non si è ancora fermata."
    ],
    "male": [
     "La mazza d'oro abbaglia pure l'imperatore, che rovescia la coppa: {A} va a lucidare le stalle."
    ]
   },
   "finale": [
    "Un bagliore della mazza d'oro e l'ultimo rivale, accecato, cammina dritto fuori. Vince {A}!",
    "L'ultimo rivale si arrende, pur di toccare una volta la mazza d'oro di {A}. Vittoria!"
   ]
  },
  "L'Arco di Cupido": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} tende l'arco di Cupido: i rivali si innamorano tra loro e vanno a comprare fiori.",
     "Freccia di piuma di {A}: il primo rivale si innamora del cancello, lo abbraccia e non lo molla."
    ],
    "perde": [
     "Un angioletto offeso scende dalle nuvole e riprende l'arco di {A}: era in prestito."
    ],
    "ferito": [
     "Una freccia di piuma torna indietro: {A} si innamora di un palo e sospira tutto il giorno."
    ]
   },
   "campione": {
    "ok": [
     "La freccia dell'arco di {A} fa innamorare il campione del proprio elmo: lo porta a cena.",
     "La freccia di {A} arriva mentre il campione guarda il suo sandalo: ora gli fa la serenata."
    ],
    "perde": [
     "La corda dell'arco di {A} fa «pìng» e si spezza: di archi così non ne fabbrica più nessuno."
    ],
    "ferito": [
     "{A} si distrae mirando il campione e inciampa nell'arco: ginocchio sbucciato con cerotto a cuore."
    ],
    "male": [
     "La freccia fa innamorare l'imperatore di un mulo: {A} va a pulire la stalla degli sposi."
    ]
   },
   "finale": [
    "La freccia di {A} fa innamorare l'ultimo rivale di una venditrice di olive: scappa con lei. Vittoria!",
    "Freccia di piuma: l'ultimo rivale si innamora di {A} e, per amore, si ritira dai Giochi."
   ]
  },
  "La Katana del Samurai": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Un colpo della katana di {A} e gli scudi dei rivali si aprono a spicchi come arance.",
     "La katana di {A} fischia una volta: i rivali si guardano, hanno i sandali slacciati e inciampano."
    ],
    "perde": [
     "Inchino troppo profondo: la katana di {A} si pianta nel suolo e nessuno la tira più fuori."
    ],
    "ferito": [
     "{A} si inchina con la katana per tre minuti di fila: ora la schiena non si raddrizza."
    ]
   },
   "campione": {
    "ok": [
     "{A} fa un inchino, il campione ricambia: la katana intanto taglia il suo cinturone. Braghe a terra!",
     "La katana di {A} taglia il pennacchio del campione, che se ne va offeso a comprarne uno nuovo."
    ],
    "perde": [
     "Il campione fa l'inchino per primo e calpesta la katana di {A}, che si spezza in due."
    ],
    "ferito": [
     "La katana taglia il cordino dell'elmo di {A}, che casca giù: naso schiacciato come una patata."
    ],
    "male": [
     "La katana slaccia la tenda dell'imperatore, che resta al sole: {A} va a strigliare i cavalli."
    ]
   },
   "finale": [
    "Un colpo di katana e l'ultimo rivale resta in mutande: scappa dalla vergogna. Vince {A}!",
    "La katana affetta la spada dell'ultimo rivale come un salame: resta solo da arrendersi. Vince {A}!"
   ]
  },
  "La Palla di Ferro Gigante": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "{A} spinge la palla di ferro: fa strike e i rivali restano per terra come birilli.",
     "La palla di ferro di {A} rotola piano: i rivali saltellano per non farsela finire sui piedi."
    ],
    "perde": [
     "La palla di ferro di {A} imbocca la discesa, esce dal cancello e va a visitare la città."
    ],
    "ferito": [
     "La palla di ferro rotola indietro: {A} scappa fin sulle gradinate e ora ha il fiatone."
    ]
   },
   "campione": {
    "ok": [
     "Il campione prova a fermare la palla di {A} col piede: ci sale sopra e fa tre giri dell'arena.",
     "{A} lancia la palla di ferro verso il campione, che si ricorda di un appuntamento dal dentista."
    ],
    "perde": [
     "La palla di ferro di {A} sfonda un tombino e sparisce nelle fogne con un gran «plof»."
    ],
    "ferito": [
     "{A} spinge la palla di ferro per tutto il duello: ora le braccia sono lunghe fino ai piedi."
    ],
    "male": [
     "{A} rincorre la palla di ferro fin dentro le stalle: visto che è lì, ecco il forcone."
    ]
   },
   "finale": [
    "La palla di ferro insegue l'ultimo rivale fuori dalle mura e resta lì di guardia. Vince {A}!",
    "Strike finale: la palla di ferro sfiora l'ultimo rivale, che scappa sul muro. Vince {A}!"
   ]
  },
  "La Testa della Medusa": {
   "tag": "",
   "ingresso": {
    "ok": [
     "I rivali corrono incontro, {A} alza la testa di Medusa: restano di sasso in posa da ballerini.",
     "{A} fa girare la testa di Medusa: tre gladiatori diventano statue col dito nel naso."
    ],
    "perde": [
     "Uno scultore vede la testa di Medusa di {A} e la requisisce: ha un sacco di statue da fare."
    ],
    "ferito": [
     "{A} sbircia la testa di Medusa un secondo di troppo: ora una gamba resta dura come marmo."
    ]
   },
   "campione": {
    "ok": [
     "Il campione fa la faccia feroce, {A} alza la Medusa: resta così, con la bocca aperta, per un'ora.",
     "{A} mostra la Medusa al campione, che diventa statua con le mani a cuore. I tifosi fanno le foto."
    ],
    "perde": [
     "Il campione mette uno specchio davanti alla Medusa di {A}: la testa si guarda e diventa di sasso."
    ],
    "ferito": [
     "La Medusa sbuffa e i suoi serpentelli fanno il solletico a {A}: risatine nervose tutto il giorno."
    ],
    "male": [
     "La Medusa di {A} impietrisce l'arbitro invece del campione: squalifica e cavalli da spazzolare."
    ]
   },
   "finale": [
    "L'ultimo rivale diventa di sasso davanti alla Medusa: ora fa da attaccapanni a {A}, che ha vinto!",
    "{A} alza la Medusa: l'ultimo rivale resta di sasso in posa di resa. Vittoria!"
   ]
  },
  "Il Forcone del Contadino": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} solleva col forcone il primo gladiatore per la tunica, come un covone, e lo posa sugli spalti.",
     "I gladiatori vedono il forcone e pensano sia ora del raccolto: si mettono a fare i covoni. {A} passa."
    ],
    "perde": [
     "Un contadino urla «Quel forcone è mio!», scende in campo e se lo riprende dalle mani di {A}."
    ],
    "ferito": [
     "Sollevando un gladiatore pesante col forcone, {A} si blocca la schiena a forma di punto di domanda."
    ]
   },
   "campione": {
    "ok": [
     "{A} infila il forcone sotto la tunica del campione e lo alza: ora agita i piedi e chiede di scendere.",
     "Col forcone {A} lancia sabbia come fieno, dritta nel pranzo del campione, che se ne va offeso."
    ],
    "perde": [
     "Il campione strappa il forcone a {A}, ci arrostisce una pannocchia e non lo restituisce più."
    ],
    "ferito": [
     "{A} fa roteare il forcone nel fieno dell'arena e ora starnutisce senza fermarsi."
    ],
    "male": [
     "Il forcone torna al suo vero lavoro: il campione indica le stalle e ci manda {A} a smuovere paglia."
    ]
   },
   "finale": [
    "Il forcone solleva l'ultimo rivale per la tunica e lo deposita nel fienile. L'arena esplode per {A}.",
    "In cima al forcone sventola il pennacchio dell'ultimo rivale: l'arena acclama {A} campione."
   ]
  },
  "Il Remo della Nave": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} usa il remo come asta, salta sopra tutta la prima fila di gladiatori e atterra dall'altra parte.",
     "Col remo {A} voga nell'aria gridando «Uno, due!»: i gladiatori di casa vogano con lui e si scordano tutto."
    ],
    "perde": [
     "Il capitano toglie il remo a {A}: senza, la sua nave gira in tondo da ieri."
    ],
    "ferito": [
     "{A} salta col remo, lo manca e atterra sulle ginocchia: ora cammina a papera."
    ]
   },
   "campione": {
    "ok": [
     "{A} rema nell'aria così forte che il vento spinge il campione fino in tribuna.",
     "{A} tende il remo tra i piedi del campione, che inciampa e rotola come un tronco sul fiume."
    ],
    "perde": [
     "Il campione spezza il remo di {A}, ci batte il tempo per una canzone, poi lo butta."
    ],
    "ferito": [
     "Il remo urta la testa di un palo e rimbalza: a {A} trema la mano per un giorno intero."
    ],
    "male": [
     "Il remo finisce nell'abbeveratoio: lo stalliere vuole un rematore per mescolare la zuppa, e {A} resta."
    ]
   },
   "finale": [
    "Un colpo di remo e l'ultimo rivale scivola come una barca fino al molo dei perdenti. {A} vince.",
    "{A} posa il remo di traverso: l'ultimo rivale ci si siede come in barca e salpa per casa. Vittoria!"
   ]
  },
  "La Fionda da Ragazzi": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} colpisce il gong con un nocciolo: i gladiatori credono i Giochi finiti e tornano a casa.",
     "{A} centra con la fionda una brocca: doccia gelata, i gladiatori cercano gli asciugamani."
    ],
    "perde": [
     "Un nonno severo scende dalla tribuna e requisisce la fionda a {A}: «Fai i compiti!»."
    ],
    "ferito": [
     "L'elastico della fionda schiocca sul naso di {A}: per un po' si parla col naso tappato."
    ]
   },
   "campione": {
    "ok": [
     "Il nocciolo di {A} suona sull'elmo del campione: lui cerca chi bussa e gira in tondo.",
     "La fionda di {A} spara una bacca che gli macchia la tunica bianca: corre a cambiarsi."
    ],
    "perde": [
     "Il campione si mette a tirare sassolini agli amici con la fionda di {A} e non la restituisce."
    ],
    "ferito": [
     "La fionda torna indietro: {A} ha sulla fronte un bernoccolo a forma di oliva."
    ],
    "male": [
     "Il colpo centra la lanterna dell'imperatore: {A} va a raccogliere cocci e poi a spalare stalle."
    ]
   },
   "finale": [
    "Un sassolino stacca la fibbia dell'ultimo rivale: scappa tenendosi i calzoni. Vince {A}!",
    "Un nocciolo di {A} stacca il pennacchio del rivale, che corre a cercarlo fuori dal campo. Vittoria!"
   ]
  },
  "Il Bastone da Pastore": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Il bastone di {A} aggancia una caviglia: il primo gladiatore cade e gli altri gli finiscono sopra.",
     "{A} agita il bastone e fischia: i gladiatori di casa, senza volerlo, si mettono in fila come pecore."
    ],
    "perde": [
     "Arriva un gregge vero, segue il bastone di {A} e se lo porta in campagna. Nuovo pastore: una capra."
    ],
    "ferito": [
     "{A} aggancia col bastone la propria caviglia e va giù: ora cammina zoppicando e belando."
    ]
   },
   "campione": {
    "ok": [
     "Il bastone di {A} pesca il campione per il sandalo: cade seduto e chiede una pausa lunghissima.",
     "Il campione russa dietro una colonna: {A} lo aggancia col bastone e lo riporta a dormire a casa."
    ],
    "perde": [
     "Il campione spezza il bastone di {A} sul ginocchio e ci fa due stecchini da denti giganti."
    ],
    "ferito": [
     "Il campione tira il bastone, {A} non molla: gira come una giostra e scende col mal di mare."
    ],
    "male": [
     "Il bastone richiama le pecore dell'arena: seguono {A} fino alle stalle, e lì tocca pulire dietro tutte."
    ]
   },
   "finale": [
    "{A} aggancia l'ultimo rivale per la caviglia e lo porta a spasso sulla sabbia. Vittoria!",
    "{A} fa sfilare col bastone cento pecore: l'ultimo rivale le conta, si addormenta e perde. Boato!"
   ]
  },
  "La Padella di Ghisa": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "GONG! La padella para il colpo del primo gladiatore, che resta a vibrare mentre {A} passa.",
     "Il sole scalda la padella: {A} frigge un uovo e i gladiatori di casa si siedono a chiedere il loro."
    ],
    "perde": [
     "La cuoca di corte strappa la padella a {A} e scappa: la frittata non aspetta."
    ],
    "ferito": [
     "La padella rovente tocca la mano di {A}: ora soffia sulle dita a ogni frase."
    ]
   },
   "campione": {
    "ok": [
     "GONG! La padella di {A} respinge la spada, che vola in tribuna: il campione va a cercarla.",
     "{A} serve un uovo al tegamino sotto il naso del campione, che a pancia piena non combatte più."
    ],
    "perde": [
     "Il campione morde la padella di {A} per fare paura e ci lascia un buco a forma di dentiera."
    ],
    "ferito": [
     "Il rimbombo del GONG fa ondeggiare {A} come una campana: le orecchie ronzano fino a sera."
    ],
    "male": [
     "Un uovo scivola dalla padella e {A} lo insegue fino alle stalle: là c'è da fare per tutta la vita."
    ]
   },
   "finale": [
    "GONG sull'elmo dell'ultimo rivale: lui crede che il turno sia finito e va a casa. {A} ha vinto.",
    "La padella frigge la frittata più grande di Roma: l'arena sfila a mangiare e incorona {A}."
   ]
  },
  "Il Mattarello della Mensa": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} fa rotolare il mattarello tra i piedi dei gladiatori: vanno giù come birilli in coda.",
     "Con il mattarello {A} stende un impasto davanti ai rivali, che si fermano per sapere cosa cuoce."
    ],
    "perde": [
     "La cuoca toglie il mattarello a {A}: senza, niente tagliatelle."
    ],
    "ferito": [
     "{A} scivola sul mattarello che gira da sé e atterra col sedere nella farina."
    ]
   },
   "campione": {
    "ok": [
     "Il mattarello di {A} finisce tra i piedi del campione, che corre sul posto senza avanzare.",
     "{A} stende l'impasto sotto i piedi del campione, che resta appiccicato e chiede pietà."
    ],
    "perde": [
     "Il campione sente odore di gnocchi, prende il mattarello a {A} e va a finire di impastare."
    ],
    "ferito": [
     "Un colpo di mattarello sbagliato e il mignolo di {A} diventa uno gnocco."
    ],
    "male": [
     "La sfoglia si incolla dappertutto: {A} raschia il pavimento della mensa dei cavalli."
    ]
   },
   "finale": [
    "Il mattarello rotola fino al rivale, che finisce a gambe all'aria: la corona va a {A}.",
    "{A} spiana la sabbia col mattarello sotto i piedi del rivale, che scivola fuori dal campo."
   ]
  },
  "Lo Spiedo da Porchetta": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Lo spiedo profuma di rosmarino: i gladiatori di casa mollano le armi e seguono {A} chiedendo una fetta.",
     "Il profumo dello spiedo sveglia i leoni, che seguono {A} come cuccioli. I gladiatori si arrampicano."
    ],
    "perde": [
     "L'imperatore annusa lo spiedo di {A}, lo sequestra «per controlli» e si chiude nel palazzo."
    ],
    "ferito": [
     "Tutti si accalcano sul profumo dello spiedo: {A} ne esce con una macchia di unto sulla faccia."
    ]
   },
   "campione": {
    "ok": [
     "Il campione è a dieta: annusa lo spiedo di {A}, scoppia a piangere e corre in cucina.",
     "{A} agita lo spiedo sotto il naso del campione, che lo segue fino alla porta d'uscita a bocca aperta."
    ],
    "perde": [
     "Il campione divora la porchetta di {A} e pure lo spiedo, che scambia per un grissino gigante."
    ],
    "ferito": [
     "Il pubblico affamato segue lo spiedo fin sul campo: {A} ne esce con la tunica piena di morsi."
    ],
    "male": [
     "Lo spiedo di {A} unge l'intera arena: tocca lavarla fino alle stalle, e restarci."
    ]
   },
   "finale": [
    "L'ultimo rivale segue lo spiedo a naso in su e inciampa nel tavolo del banchetto. Vince {A}!",
    "{A} affetta la porchetta per tutti: l'ultimo rivale si mette in fila col piattino e si arrende."
   ]
  },
  "La Pala del Fornaio": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} infila la pala sotto i sandali del primo gladiatore e lo sforna dritto sulle gradinate.",
     "Con la pala {A} scambia l'elmo di un rivale con una focaccia: tutti litigano per la crosta."
    ],
    "perde": [
     "La pala di {A} si spezza sotto il gladiatore più grosso: resta un cucchiaio corto."
    ],
    "ferito": [
     "{A} alza la pala troppo in fretta e la schiena si piega in due: passo da panettiere anziano."
    ]
   },
   "campione": {
    "ok": [
     "La pala si infila sotto il campione che si vanta: {A} lo sforna come una pizza fuori dal campo.",
     "{A} offre al campione una pagnotta calda sulla pala: lui la mangia e si dimentica di sfidare."
    ],
    "perde": [
     "La pala resta infilata sotto il campione, che si siede e non si alza più. {A} la lascia."
    ],
    "ferito": [
     "La pala scivola dalle mani e finisce sul piede di {A}: ora si saltella cantando."
    ],
    "male": [
     "Il campione indica il letame: «Con quella pala fai presto». {A} comincia subito, nelle stalle."
    ]
   },
   "finale": [
    "La pala solleva l'ultimo rivale e lo posa sul tavolo del banchetto, come un arrosto. {A} trionfa.",
    "{A} sforna una corona di pane: l'ultimo rivale, affamatissimo, la accetta in cambio della resa."
   ]
  },
  "La Rete da Pesca": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} lancia la rete con dentro un pesce vivo: i gladiatori di casa scappano dall'odore di mare.",
     "La rete di {A} piomba sulla prima fila: i gladiatori sbattono come sardine e chiedono acqua."
    ],
    "perde": [
     "Il pescatore reclama la rete: deve tirare su la cena, e {A} non ha il coraggio di dire di no."
    ],
    "ferito": [
     "Nella rete c'è un granchio che pizzica il dito di {A}: si tiene stretto fino a sera."
    ]
   },
   "campione": {
    "ok": [
     "La rete di {A} si chiude sul campione insieme a un polpo, che gli si incolla alla guancia.",
     "Il campione annusa la rete di {A}, pensa alla frittura e corre a friggere il pesce."
    ],
    "perde": [
     "Il pesce nella rete di {A} si divincola, strappa le maglie e torna al mare."
    ],
    "ferito": [
     "{A} inciampa nei sugheri della rete: ora si saltella su un piede solo."
    ],
    "male": [
     "La puzza di pesce svuota le gradinate: per punizione {A} va a lavare i cavalli, uno per uno."
    ]
   },
   "finale": [
    "L'ultimo rivale resta impacchettato come un tonno e sventola il fazzoletto bianco. {A} trionfa.",
    "La rete di {A} pesca al volo tutte le armi del rivale, che resta a mani vuote e si arrende."
   ]
  },
  "L'Ancora della Galea": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "{A} lascia cadere l'ancora: la sabbia trema e i gladiatori rotolano giù come birilli.",
     "I gladiatori provano a sollevare l'ancora di {A} per rubarla: restano tutti lì con la schiena piegata."
    ],
    "perde": [
     "L'ancora di {A} sprofonda fino alla cantina sotto l'arena e non risale. I topi ringraziano."
    ],
    "ferito": [
     "{A} lancia l'ancora e la catena si porta dietro il sandalo: ora si saltella su un piede solo."
    ]
   },
   "campione": {
    "ok": [
     "{A} aggancia la catena dell'ancora al mantello del campione, che ora gira in tondo come una capretta.",
     "Il campione vuole sollevare l'ancora di {A} per vantarsi: non si muove, e lui ci passa la giornata."
    ],
    "perde": [
     "Il campione butta l'ancora di {A} nella fontana e dichiara che è una nave parcheggiata."
    ],
    "ferito": [
     "A forza di trascinare l'ancora, a {A} si allungano le braccia: ora le mani toccano le ginocchia."
    ],
    "male": [
     "L'ancora di {A} si pianta nelle stalle e non si muove più: per compagnia, si fa amicizia coi muli."
    ]
   },
   "finale": [
    "{A} fa oscillare l'ancora come un'altalena gigante: l'ultimo rivale scappa sugli spalti. Boato!",
    "L'ancora cade sul mantello dell'ultimo rivale, che non riesce più a muoversi. Vince {A}!"
   ]
  },
  "La Catena del Cancello": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} passa la catena attorno al cancello dei rivali: restano dentro a protestare dalle sbarre.",
     "La catena stesa a terra fa inciampare la prima fila: si fa il mucchio, {A} gira al largo."
    ],
    "perde": [
     "Il guardiano del cancello vuole la catena indietro: senza, escono le pecore. {A} gliela dà."
    ],
    "ferito": [
     "{A} si chiude un dito nel lucchetto della catena: ora è gonfio come una salsiccia."
    ]
   },
   "campione": {
    "ok": [
     "{A} chiude con la catena lo spogliatoio mentre il campione si allaccia i sandali: rimandata.",
     "{A} dondola la catena come un pendolo: il campione lo segue con gli occhi e si ipnotizza."
    ],
    "perde": [
     "Il campione spezza la catena di {A} come una collana di pasta e la butta via ridendo."
    ],
    "ferito": [
     "La catena si attorciglia sul polso di {A}: ci vuole un fabbro, e intanto si gesticola con un braccio."
    ],
    "male": [
     "La catena si annoda intorno a {A} come un guinzaglio: il campione consegna il pacco allo stalliere."
    ]
   },
   "finale": [
    "La catena chiude l'ultimo rivale in un angolo dell'arena con un solo giro. Il resto è festa per {A}.",
    "{A} apre il cancello con un giro di catena: l'ultimo rivale ne approfitta e se ne va. Vittoria!"
   ]
  },
  "Il Compasso dell'Architetto": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} disegna un cerchio perfetto sulla sabbia: nessun gladiatore osa entrare senza permesso.",
     "I gladiatori guardano il cerchio di {A} e litigano su quanto è tondo: passa l'intera mattina."
    ],
    "perde": [
     "L'architetto di corte toglie il compasso a {A}: ha un tempio da disegnare."
    ],
    "ferito": [
     "{A} si punge il tallone con la punta del compasso: ora cammina in punta di piedi."
    ]
   },
   "campione": {
    "ok": [
     "{A} si mette dentro al cerchio e il campione, rispettoso delle regole, resta fuori fino a buio.",
     "{A} traccia un cerchio intorno ai piedi del campione, che teme un incantesimo e non si muove."
    ],
    "perde": [
     "Il campione prende il compasso di {A} per giocare a biglie e non lo ridà."
    ],
    "ferito": [
     "Girando col compasso, {A} fa la trottola e si ritrova con la testa piena di stelline."
    ],
    "male": [
     "Il cerchio viene un uovo storto: l'architetto manda {A} a misurare a passi le stalle."
    ]
   },
   "finale": [
    "Il cerchio si stringe e l'ultimo rivale, per non pestarlo, esce dal campo. Vince {A}!",
    "L'ultimo rivale sfida {A} a fare un cerchio perfetto: a mano libera gli viene una patata. Vittoria!"
   ]
  },
  "Il Sacco di Farina": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} rovescia la farina: nuvola bianca, i gladiatori si credono fantasmi a vicenda e scappano.",
     "Il sacco di {A} scoppia: i gladiatori paiono statue di gesso, e l'imperatore ne compra due."
    ],
    "perde": [
     "Un fornaio grida «La mia farina!», toglie il sacco a {A} e corre a fare le pagnotte."
    ],
    "ferito": [
     "La farina torna indietro col vento: {A} ha le ciglia bianche e starnutisce a ripetizione."
    ]
   },
   "campione": {
    "ok": [
     "Nella nuvola di farina il campione abbraccia una colonna, convinto che sia {A}. La stringe e si commuove.",
     "La farina di {A} imbianca il campione: si vede allo specchio, urla «un fantasma!» E scappa."
    ],
    "perde": [
     "Il campione prende il sacco di {A}, ci impasta una pizza gigante e usa la tela come grembiule."
    ],
    "ferito": [
     "La farina e il sudore fanno una crosta su {A}: per muoversi bisogna spaccarla a pezzetti."
    ],
    "male": [
     "La farina fa una gran nebbia: {A} sbuca nelle stalle, e i cavalli chiedono se c'è anche la torta."
    ]
   },
   "finale": [
    "Nuvola bianca: quando si posa, l'ultimo rivale è sugli spalti a tossire. L'arena acclama {A} campione.",
    "{A} infarina l'ultimo rivale da capo a piedi: il fornaio lo crede un impasto e se lo porta via."
   ]
  },
  "Il Secchio di Pece": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} versa la pece davanti al cancello: i gladiatori escono e restano incollati a metà passo.",
     "La pece di {A} incolla i sandali alla prima fila, che corre scalza a comprarne di nuovi."
    ],
    "perde": [
     "Il secchio si incolla alla sabbia e non si stacca più: {A} lo saluta come monumento."
    ],
    "ferito": [
     "{A} pesta la propria pece e lascia un sandalo: un piede calzato, l'altro no."
    ]
   },
   "campione": {
    "ok": [
     "Il campione mette un piede nella pece e resta piantato come un albero: {A} gli gira intorno.",
     "La pece di {A} cattura il mantello del campione: per non strapparlo si siede ad aspettare."
    ],
    "perde": [
     "Il campione si porta a casa il secchio di {A} per calafatare la sua barchetta."
    ],
    "ferito": [
     "Uno schizzo di pece finisce tra le dita di {A}: tutto quello che tocca resta attaccato."
    ],
    "male": [
     "{A} si incolla al secchio di pece: il campione solleva tutto quanto e lo deposita nelle stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale resta incollato davanti al palco: {A} sale sul podio passandogli accanto.",
    "Per salvare i sandali nuovi l'ultimo rivale si arrende: la pece di {A} non perdona."
   ]
  },
  "Il Candelabro d'Argento": {
   "tag": "",
   "ingresso": {
    "ok": [
     "La spada del primo gladiatore si incastra nel candelabro: {A} lo gira e gliela porta via.",
     "{A} accende le candele del candelabro: i rivali, commossi, abbassano le armi per una cena romantica."
    ],
    "perde": [
     "La cameriera dell'imperatrice conta l'argenteria e viene a riprendersi il candelabro da {A}."
    ],
    "ferito": [
     "La cera cola sulle dita di {A}: ora sono incollate tutte insieme come una paletta."
    ]
   },
   "campione": {
    "ok": [
     "Il candelabro di {A} imprigiona la spada del campione, che tira e si strappa il mantello.",
     "{A} avanza con le candele accese: il campione crede sia una cerimonia e si inginocchia."
    ],
    "perde": [
     "Il campione regala il candelabro di {A} alla moglie per l'anniversario."
    ],
    "ferito": [
     "Le candele soffiano fumo in faccia a {A}: starnuti a catena che fanno ridere gli spalti."
    ],
    "male": [
     "Una candela accende il pagliericcio: {A} lo spegne a secchiate e resta a presidiare le stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale lascia la spada tra i bracci e si siede a cena: la corona va a {A}.",
    "{A} avanza tra le candele: il rivale si commuove, piange e si arrende. L'arena sospira."
   ]
  },
  "Lo Stendardo della Legione": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} alza lo stendardo: i gladiatori si mettono tutti sull'attenti e non si muovono più.",
     "{A} sventola lo stendardo in faccia a tre gladiatori: non vedono più nulla e si scontrano."
    ],
    "perde": [
     "Arriva la Decima in persona e pretende il suo stendardo: {A} lo consegna con un saluto militare."
    ],
    "ferito": [
     "Il vento gonfia lo stendardo come una vela: {A} viene trascinato e perde un sandalo per strada."
    ]
   },
   "campione": {
    "ok": [
     "Il campione legge sullo stendardo di {A} il nome della sua vecchia caserma e va a scrivere a casa.",
     "{A} avvolge il campione nello stendardo come una piadina: deve uscire a piccoli passi."
    ],
    "perde": [
     "Il campione si soffia il naso nello stendardo di {A}: va in lavanderia per un mese intero."
    ],
    "ferito": [
     "Sventolando lo stendardo senza sosta, {A} si ritrova col polso che gira da solo."
    ],
    "male": [
     "Il vento passa dall'altra parte e lo stendardo avvolge {A}. Il campione accompagna il fagotto alle stalle."
    ]
   },
   "finale": [
    "{A} pianta lo stendardo davanti all'ultimo rivale, che si inchina e se ne va. Vittoria!",
    "{A} fa cadere lo stendardo sull'ultimo rivale, che cerca l'uscita sotto la stoffa e la trova."
   ]
  },
  "La Tromba di Bronzo": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "{A} suona la tromba nell'orecchio del primo gladiatore: molla lancia, scudo e panino in un colpo.",
     "Allo squillo di {A} il pubblico scatta in piedi e copre la vista ai rivali con i cappelli."
    ],
    "perde": [
     "La banda di corte ha perso la tromba del capo e si prende quella di {A}."
    ],
    "ferito": [
     "{A} soffia così forte che le guance restano gonfie tutto il giorno, come due palloncini."
    ]
   },
   "campione": {
    "ok": [
     "Squillo di {A}! Il campione crede sia passato l'imperatore e si inchina per mezz'ora.",
     "La tromba di {A} fa volare i piccioni sulla testa del campione, che scappa agitando le braccia."
    ],
    "perde": [
     "Il campione strappa la tromba a {A} per suonare alla fidanzata sotto il balcone."
    ],
    "ferito": [
     "Il campione urla nella tromba mentre {A} la suona: per un bel po' si sente solo il rimbombo."
    ],
    "male": [
     "La tromba sveglia anche gli asini: scappano tutti e tocca a {A} riportarli, box per box."
    ]
   },
   "finale": [
    "Lo squillo finale fa cadere lo scudo all'ultimo rivale, che si arrende: l'araldo grida {A}!",
    "{A} suona la carica nell'orecchio dell'ultimo rivale, che carica da solo verso l'uscita. Vittoria!"
   ]
  },
  "Il Tamburo da Guerra": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "{A} batte il tamburo a tempo di marcia sbagliato: i gladiatori escono marciando dai cancelli.",
     "Bum bum: i rivali, per abitudine, si mettono in colonna e girano dietro a {A}."
    ],
    "perde": [
     "La pelle del tamburo si sfonda con un colpo solo: {A} resta col mazzuolo in mano."
    ],
    "ferito": [
     "Il tamburo di {A} rimbomba tanto che per ore si parla urlando."
    ]
   },
   "campione": {
    "ok": [
     "{A} suona un ballo in tondo: il campione non resiste e si mette a saltellare fino all'uscita.",
     "Bum! Il campione crede che {A} suoni il rompete le righe e se ne va con la squadra."
    ],
    "perde": [
     "Il campione prende il tamburo di {A} per la festa del rione e promette di ridarlo l'anno prossimo."
    ],
    "ferito": [
     "Picchiando troppo forte, a {A} si addormenta il braccio: ciondola come una salsiccia."
    ],
    "male": [
     "Il rimbombo fa scappare i cavalli dalle stalle: {A} passa il resto dei Giochi a riprenderli."
    ]
   },
   "finale": [
    "Il tamburo trascina l'ultimo rivale fuori dall'arena a passo di danza, e {A} fa ciao con la mano.",
    "{A} fa rullare il tamburo: il rivale crede sia la sua condanna e scappa senza voltarsi."
   ]
  },
  "La Leva di Ferro": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Con la leva {A} solleva il coperchio della botola: tre gladiatori in agguato ci cascano dentro.",
     "{A} dà un colpo di leva al cancello sbagliato: escono le oche e rincorrono i gladiatori per tutto il campo."
    ],
    "perde": [
     "La leva di {A} si incastra nel portone principale: ora è la maniglia ufficiale dell'arena."
    ],
    "ferito": [
     "La leva scappa di mano e rimbalza sull'elmo di {A}: un campanello in testa fino a sera."
    ]
   },
   "campione": {
    "ok": [
     "Il campione arriva sul carro: con la leva {A} stacca una ruota e lui deve andare a cercarla.",
     "{A} fa saltare la leva sotto lo sgabello del campione, che vola in braccio a un venditore di olive."
    ],
    "perde": [
     "Il campione piega la leva di {A} a ciambella e se la mette al collo come medaglia."
    ],
    "ferito": [
     "Sforzandosi sulla leva sotto il campione, a {A} viene un torcicollo: ora guarda solo a destra."
    ],
    "male": [
     "La leva apre per sbaglio il portone delle stalle: ci scappano tutti i cavalli e {A} li deve pulire."
    ]
   },
   "finale": [
    "La leva di {A} alza la pedana dell'ultimo rivale, che scivola fuori dall'arena. Boato!",
    "L'ultimo rivale si siede già sul posto di chi vince: {A} fa leva, lo fa ruzzolare giù e si accomoda."
   ]
  },
  "La Zappa dell'Orto": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} scava un solco davanti al cancello: i gladiatori di casa ci inciampano uno alla volta.",
     "{A} semina basilico con la zappa: i rivali non osano pestare un orto e girano al largo."
    ],
    "perde": [
     "La zappa di {A} becca un sasso e il manico vola via: resta un ferro per terra."
    ],
    "ferito": [
     "{A} zappa tutta la mattina con entusiasmo: ora la schiena non si raddrizza più."
    ]
   },
   "campione": {
    "ok": [
     "Il campione corre verso {A}, finisce nel solco fino alle ginocchia e chiede una scala.",
     "{A} scopre una patata zappando: il campione, affamato, la cuoce e rimanda il duello."
    ],
    "perde": [
     "Un ortolano si fa prestare la zappa per cinque minuti: {A} è ancora lì che aspetta."
    ],
    "ferito": [
     "{A} zappa dentro una pozzanghera: ora ha il fango fin dentro il naso."
    ],
    "male": [
     "La zappa di {A} scopre un mucchio di letame antico: chi lo trova lo spala, fino alle stalle."
    ]
   },
   "finale": [
    "Un solco a forma di freccia porta l'ultimo rivale fuori dall'arena. {A} si gode il raccolto.",
    "Dalla terra zappata spunta una zucca enorme: il rivale la porta a casa di corsa. Vince {A}!"
   ]
  },
  "Il Rastrello di Ferro": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} lascia il rastrello a terra: il primo gladiatore ci sale sopra e il manico gli dà un bacio sul naso.",
     "Con il rastrello {A} raccoglie elmi e sandali sparsi: i rivali restano scalzi a protestare."
    ],
    "perde": [
     "Un giardiniere di corte pretende il rastrello per le aiuole: {A} lo consegna."
    ],
    "ferito": [
     "{A} rastrella mezza arena per fare bella figura: ora le braccia non si piegano più."
    ]
   },
   "campione": {
    "ok": [
     "Il campione marcia sul rastrello di {A}, che gli aggancia il mantello: resta lì a tirare.",
     "{A} pettina il mantello del campione col rastrello: lui, tutto contento, fa la ruota e rimanda."
    ],
    "perde": [
     "Il campione spezza i denti al rastrello di {A} uno a uno, contando ad alta voce. Resta il manico."
    ],
    "ferito": [
     "Un dente del rastrello si aggancia al sandalo di {A}: si saltella per tutta la prova."
    ],
    "male": [
     "L'arbitro dice che un rastrello così serve proprio nelle stalle: {A} comincia subito."
    ]
   },
   "finale": [
    "{A} aggancia col rastrello il mantello del rivale e lo porta fuori come un mucchio di foglie.",
    "{A} rastrella via elmo, scudo e spada al rivale in un solo mucchietto: lui si arrende."
   ]
  },
  "La Spada di Legno da Allenamento": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} fa l'esercizio della spada di legno, uno-due: i gladiatori finiscono col sedere per terra.",
     "I gladiatori vedono la spada di legno, ridono, e {A} approfitta per far volare l'elmo al più grosso."
    ],
    "perde": [
     "Un bambino reclama la spada di legno: «È mia, ci ho scritto il nome». {A} la restituisce."
    ],
    "ferito": [
     "{A} ripete con la spada di legno tutte le mosse davanti ai cancelli: ora non alza più le braccia."
    ]
   },
   "campione": {
    "ok": [
     "{A} fa con la spada di legno la mossa della prima lezione: il campione l'ha saltata e resta di stucco.",
     "Il campione morde la spada di legno di {A} e ci lascia un dente finto. Corre dal dentista."
    ],
    "perde": [
     "Il campione butta la spada di legno di {A} nel fuoco per la cena. Era stagionata benissimo."
    ],
    "ferito": [
     "Piena di tacche, la spada di legno lascia una scheggia nel dito di {A}. Lamento generale."
    ],
    "male": [
     "«Torna quando avrai imparato», dice il campione alla spada di legno. Intanto {A} spazza le stalle."
    ]
   },
   "finale": [
    "La spada di legno, con la mossa della prima lezione, fa volare quella vera dell'ultimo rivale: vince {A}!",
    "L'ultimo rivale scopre di aver perso contro una spada di legno e si ritira per la vergogna: vince {A}!"
   ]
  },
  "Il Giogo dei Buoi": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} infila il giogo al collo di due gladiatori: tirano da parti opposte e girano in tondo.",
     "Aggiogati da {A}, due rivali sono costretti a camminare insieme e scoprono di odiarsi."
    ],
    "perde": [
     "Due buoi veri vedono il giogo, se lo infilano e se ne vanno a lavorare. {A} li saluta."
    ],
    "ferito": [
     "{A} si mette il giogo per sbaglio: per tutto il giorno passa le porte di traverso."
    ]
   },
   "campione": {
    "ok": [
     "Il giogo di {A} prende campione e scudiero insieme: litigano su chi deve andare a destra.",
     "{A} posa il giogo sulle spalle del campione, che si sente utile e va ad arare il campo vicino."
    ],
    "perde": [
     "Il campione rompe il giogo di {A} a metà e tiene la parte buona come collana da allenamento."
    ],
    "ferito": [
     "Il giogo pesa sul collo di {A}: ne esce con la testa piegata, a guardare i sandali."
    ],
    "male": [
     "Il campione mette {A} al giogo con un bue: oggi si ara il prato, domani si spala la stalla."
    ]
   },
   "finale": [
    "L'ultimo rivale finisce nel giogo con un caprone testardo: trascinato via, saluta. {A} trionfa.",
    "L'ultimo rivale, stanco di girare in tondo nel giogo di {A}, si siede e si arrende. L'arena esplode."
   ]
  },
  "Le Tre Palle con la Corda": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} lancia le tre palle: tre gladiatori si ritrovano con le gambe in un solo nodo.",
     "Le palle volano in tondo e acchiappano un elmo, un sandalo e una brocca: {A} fa il giocoliere."
    ],
    "perde": [
     "Un saltimbanco dice che le palle sono sue, le strappa a {A} e corre in piazza."
    ],
    "ferito": [
     "Le palle si attorcigliano alle gambe di {A}: per liberarsi serve un'ora e due amici."
    ]
   },
   "campione": {
    "ok": [
     "La corda di {A} si avvolge alle ginocchia del campione, che saltella come un coniglio.",
     "{A} fa vorticare le tre palle: il campione le segue con gli occhi e gli gira la testa."
    ],
    "perde": [
     "Il campione taglia coi denti la corda di {A} e si tiene le palle per giocare a bocce."
    ],
    "ferito": [
     "Una palla torna indietro e rimbalza sul piede di {A}: ora si balla su una gamba sola."
    ],
    "male": [
     "Tre palle, tre nodi e tutti sulle gambe di {A}: il campione spinge il pacchetto verso le stalle."
    ]
   },
   "finale": [
    "Le palle girano tre volte e il rivale si trova a terra, legato. {A} passeggia a braccia alzate.",
    "Le tre palle di {A} legano in un solo pacco spada, scudo e rivale: l'arbitro porta via tutto."
   ]
  },
  "Il Palo della Vigna": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} fa dondolare il grappolo in faccia al primo gladiatore: si ferma a mangiarlo e passano tutti.",
     "Un acino cade dal palo di {A}: il gladiatore di testa ci scivola e porta giù tutta la squadra."
    ],
    "perde": [
     "Il vignaiolo si riprende il palo da {A}: senza quello gli sta crollando mezza vigna."
    ],
    "ferito": [
     "Il grappolo si spiaccica sulla testa di {A}: ora gira con i capelli appiccicosi e le api dietro."
    ]
   },
   "campione": {
    "ok": [
     "Il campione scatta per afferrare l'uva: {A} tira il palo e lui finisce a faccia in giù.",
     "{A} fa girare il palo e gli acini volano come sassolini: il campione scivola e rimanda a domani."
    ],
    "perde": [
     "Il campione mangia il grappolo di {A} e usa il palo per grattarsi la schiena. Se lo tiene."
    ],
    "ferito": [
     "{A} rotea il palo e l'uva schizza in faccia: ora ha le sopracciglia appiccicose."
    ],
    "male": [
     "Finiti gli acini resta un palo: il campione ride e manda {A} a usarlo per girare il fieno in stalla."
    ]
   },
   "finale": [
    "L'ultimo rivale scivola sugli acini e finisce nella tinozza da pigiare. L'arena acclama {A}.",
    "{A} fa dondolare il grappolo oltre il cancello: l'ultimo rivale lo insegue fino a uscire. Boato!"
   ]
  },
  "La Rete per Farfalle Gigante": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} infila la rete sulla testa del primo gladiatore: cammina alla cieca e travolge gli altri.",
     "La rete di {A} acchiappa un elmo dopo l'altro: in un attimo ha una collezione da museo."
    ],
    "perde": [
     "Un naturalista si fa dare la rete da {A} per una farfalla rara e scappa nei campi."
    ],
    "ferito": [
     "{A} rincorre una farfalla con la rete per due giri: ora ha il fiatone e le gambe di budino."
    ]
   },
   "campione": {
    "ok": [
     "La rete cala sulle spalle del campione: {A} lo porta in giro come la farfalla più grossa del mondo.",
     "Dentro la rete di {A} il campione vede una farfalla vera, si intenerisce e la insegue fuori."
    ],
    "perde": [
     "Il campione strappa la rete di {A} come un collant e ne fa degli stracci."
    ],
    "ferito": [
     "Una vespa entra nella rete insieme a {A}: ne esce con il naso gonfio come un pomodoro."
    ],
    "male": [
     "Il campione non ci entra, la rete gli sta come un cappellino. {A} finisce a cambiare la paglia."
    ]
   },
   "finale": [
    "L'ultimo rivale con la rete fino alle ginocchia saltella fino all'uscita. {A} ha il trofeo.",
    "La rete pesca al volo la corona che l'imperatore lancia: {A} la infila e fa l'inchino."
   ]
  },
  "Il Cesto di Ricci di Mare": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} sparge i ricci a terra: i gladiatori di casa saltellano come capre fino ai cancelli.",
     "Il primo gladiatore si siede per riposare sul cesto di {A}: scatta in piedi e non torna più."
    ],
    "perde": [
     "I ricci, stufi del caldo, rotolano in fila verso il mare e {A} li vede partire."
    ],
    "ferito": [
     "{A} inciampa nel cesto e si trova uno spillo di riccio nel sandalo: passo zoppo."
    ]
   },
   "campione": {
    "ok": [
     "{A} apre il cesto: il campione, allergico ai ricci, scappa in tribuna a gambe lunghe.",
     "Un riccio di {A} rotola sotto il sandalo del campione, che fa un balzo e rimanda la sfida."
    ],
    "perde": [
     "Il campione mangia i ricci uno a uno con il limone e restituisce a {A} solo il cesto."
    ],
    "ferito": [
     "Sistemando i ricci, {A} si punge il pollice e lo succhia per tutta la prova."
    ],
    "male": [
     "L'arbitro dice che i ricci sono vietati: per multa {A} lava tutte le mangiatoie delle stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale resta su un piede tra i ricci, chiede pietà e la ottiene. Vince {A}.",
    "{A} posa il cesto ai piedi dell'imperatore, che assaggia un riccio e dà la corona."
   ]
  },
  "Il Gong dell'Arena": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "Il primo gladiatore carica: {A} suona il gong, pausa! Lui torna indietro a bere e scivola.",
     "{A} suona il gong: i gladiatori di casa credono sia ora di pranzo e corrono tutti alle cucine."
    ],
    "perde": [
     "Il presentatore toglie il gong a {A} per annunciare la merenda e non lo riporta più."
    ],
    "ferito": [
     "{A} si appoggia al gong mentre qualcuno lo suona: tutto il corpo vibra e balbetta."
    ]
   },
   "campione": {
    "ok": [
     "Il campione alza il braccione: DONG! «Fine ripresa» dice {A}. Lui, ligio, va a riposarsi.",
     "DONG! {A} suona il gong nell'orecchio del campione che dormiva: salta dritto in tribuna."
    ],
    "perde": [
     "Il campione usa il gong di {A} come campanello di casa e se lo porta via."
    ],
    "ferito": [
     "A furia di battere il gong contro il campione, {A} ha un fischio nelle orecchie che non smette."
    ],
    "male": [
     "{A} suona il gong per chiedere pausa: l'arbitro capisce «mi ritiro» e consegna subito la scopa."
    ]
   },
   "finale": [
    "DONG! «Fine dei Giochi», dice {A}. L'ultimo rivale si arrende per rispetto del gong. Vittoria!",
    "{A} suona il gong mentre l'ultimo rivale dorme: al risveglio la festa per chi ha vinto è già iniziata."
   ]
  },
  "L'Anfora Piena": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} rovescia l'anfora: un fiume porta via i gladiatori di casa, che galleggiano sugli scudi.",
     "Nel caldo {A} offre un sorso dall'anfora ai rivali: fanno la fila e lasciano le armi a terra."
    ],
    "perde": [
     "L'anfora scivola e si rompe in mille cocci: {A} raccoglie un manico come ricordo."
    ],
    "ferito": [
     "{A} porta l'anfora sulla testa per farsi vedere: ora ha il collo tre dita più corto."
    ]
   },
   "campione": {
    "ok": [
     "Il campione accaldato scola l'anfora di {A}, gli viene il singhiozzo e rimanda la sfida.",
     "{A} allaga il terreno: il campione pesta il fango, perde un sandalo e va a cercarlo a quattro zampe."
    ],
    "perde": [
     "Il campione si fa la doccia con l'anfora di {A}, ringrazia e la tiene per l'estate."
    ],
    "ferito": [
     "L'anfora si rovescia sulla tunica di {A}: al sole si asciuga e si restringe addosso."
    ],
    "male": [
     "L'anfora finisce nell'abbeveratoio dei buoi e il padrone assume {A} per riempirlo ogni mattina."
    ]
   },
   "finale": [
    "L'ultimo rivale scivola sull'acqua fino ai piedi del palco: {A} brinda alzando l'anfora.",
    "Con l'ultima goccia l'anfora spegne la sete dell'imperatore, che si alza e incorona {A}."
   ]
  },
  "Il Carretto a Mano": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} spinge il carretto sotto il primo gladiatore: ci casca dentro e si fa un giretto.",
     "Il carretto di {A} carica tre gladiatori stanchi, che chiedono di essere portati a pranzo."
    ],
    "perde": [
     "La ruota del carretto salta e il resto si sfascia: {A} raccoglie una maniglia."
    ],
    "ferito": [
     "Il carretto di {A} in salita torna indietro e passa sui sandali: ora si cammina da pinguino."
    ]
   },
   "campione": {
    "ok": [
     "{A} infila il campione nel carretto e lo spinge fino ai cancelli: lui urla «più piano!».",
     "Il carretto di {A} passa sul mantello del campione, che resta a tirare e brontolare."
    ],
    "perde": [
     "Il campione monta sul carretto di {A} e si fa spingere da un bambino fino a casa."
    ],
    "ferito": [
     "Il carretto rincula e schiaccia il mignolo di {A}: si fischietta per il dolore."
    ],
    "male": [
     "Il carretto va benissimo per il letame: il campione lo indica e {A} parte per le stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale finisce a ruzzoloni nel carretto: {A} lo porta fuori e chiude il cancello.",
    "{A} si lancia in discesa col carretto e arriva al palco mentre il rivale sale ancora le scale."
   ]
  },
  "La Corda con l'Uncino": {
   "tag": "",
   "ingresso": {
    "ok": [
     "La corda di {A} ruba l'elmo al primo gladiatore dall'alto: senza, si vergogna e torna indietro.",
     "{A} aggancia l'uncino al palco e con un'altalena vola sopra i gladiatori, dall'altra parte."
    ],
    "perde": [
     "L'uncino di {A} si impiglia nella parrucca di un senatore, che scappa via con corda e tutto."
    ],
    "ferito": [
     "{A} scivola giù dalla corda troppo in fretta: ora le mani bruciano e non riesce a chiuderle."
    ]
   },
   "campione": {
    "ok": [
     "L'uncino di {A} pesca l'elmo del campione: sotto ci sono i bigodini. Scappa rosso di vergogna.",
     "Con la corda {A} tira il mantello del campione al palco: ora sventola come una bandiera e protesta."
    ],
    "perde": [
     "Il campione prende la corda di {A} per stendere le mutande e non la restituisce più."
    ],
    "ferito": [
     "L'uncino torna indietro e si aggancia alla cintura di {A}, che resta a penzoloni per un quarto d'ora."
    ],
    "male": [
     "La corda si annoda intorno a {A}: il campione tira e lo scarica alle stalle come un sacco di fieno."
    ]
   },
   "finale": [
    "{A} si lancia con la corda dal palco, strappa l'elmo all'ultimo rivale e atterra: boato.",
    "L'uncino di {A} aggancia l'ultimo rivale per la cintura e lo lascia a dondolare dal palco. Boato!"
   ]
  },
  "Gli Stivali Chiodati": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} pesta forte accanto al primo gladiatore: i chiodi fanno scintille e tutta la fila scappa.",
     "Con gli stivali chiodati {A} scala la palizzata e passa sopra i rivali senza guardare giù."
    ],
    "perde": [
     "I chiodi degli stivali si piantano nella trave: {A} esce dalle scarpe e le lascia lì."
    ],
    "ferito": [
     "Gli stivali sono di due numeri diversi: {A} cammina con il passo di un'anatra."
    ]
   },
   "campione": {
    "ok": [
     "{A} pesta coi chiodi il mantello del campione: lui tira, lo perde e corre a cercarne un altro.",
     "{A} fa tintinnare i chiodi sul marmo: il campione sente un branco in arrivo e sale su una colonna."
    ],
    "perde": [
     "Il campione prova gli stivali di {A}, non riesce più a toglierli e se li porta a casa."
    ],
    "ferito": [
     "Uno stivale scivola sul marmo: {A} finisce con le gambe all'aria e il bacino dolente."
    ],
    "male": [
     "I chiodi bucano il cesto della merenda del campione: {A} paga in turni alla stalla dei muli."
    ]
   },
   "finale": [
    "Con gli stivali chiodati {A} scala il palo della vittoria: il rivale scivola giù e si arrende.",
    "Uno sguardo agli stivali e l'ultimo rivale ritira i piedi e la sfida. {A} è in cima al mondo."
   ]
  },
  "Il Bastone col Pomo d'Avorio": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Toc toc sull'elmo: il gladiatore di testa risponde «avanti» e {A} passa senza complimenti.",
     "{A} cammina col bastone da gran signore: i gladiatori si scansano a fare l'inchino."
    ],
    "perde": [
     "Un vecchio senatore dice che il bastone è suo, e sa a memoria il nome inciso. {A} lo ridà."
    ],
    "ferito": [
     "{A} si appoggia al bastone su una fessura: va giù di colpo e resta storto da un lato."
    ]
   },
   "campione": {
    "ok": [
     "Toc toc: il campione si toglie l'elmo per vedere chi è, e {A} gli mette il cappello d'un tifoso.",
     "{A} indica con il pomo d'avorio: il campione guarda dall'altra parte e inciampa nella panca."
    ],
    "perde": [
     "Il campione trova elegante il bastone di {A} e va a farci la passeggiata al foro."
    ],
    "ferito": [
     "Il pomo d'avorio scappa di mano e rimbalza sul piede di {A}: un urlo da soprano."
    ],
    "male": [
     "Toc toc sbagliato sulla porta delle stalle: aprono, chiamano {A} e gli danno il forcone."
    ]
   },
   "finale": [
    "{A} bussa per tre volte sull'elmo dell'ultimo rivale, che si congeda con garbo. Vittoria!",
    "{A} alza il pomo d'avorio da gran signore: il rivale si sente un servitore e va a preparare la cena."
   ]
  },
  "Il Barattolo di Pepe": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "{A} svita il barattolo: una nuvola di pepe, i gladiatori starnutiscono e gli elmi partono come tappi.",
     "Il primo gladiatore starnutisce per il pepe e soffia via il secondo, che soffia via il terzo. {A} passa."
    ],
    "perde": [
     "Il cuoco dell'imperatore vede il pepe, lo prende per la cena e {A} non lo rivede più."
    ],
    "ferito": [
     "Il vento rimanda il pepe indietro: {A} ha il naso rosso e starnuti a raffica."
    ]
   },
   "campione": {
    "ok": [
     "Il pepe di {A} fa starnutire il campione così forte che vola in bagno e si chiude dentro.",
     "Pepe di {A} in faccia: il campione starnutisce, perde il pennacchio, piange e rimanda."
    ],
    "perde": [
     "Il campione ama il piccante: si beve tutto il pepe di {A}, ringrazia e butta il barattolo."
    ],
    "ferito": [
     "Un granello di pepe va negli occhi di {A}: per tutta la gara si vede a fessure."
    ],
    "male": [
     "Il barattolo si apre in tasca: starnuti senza fine, e {A} va a finirli nelle stalle coi cavalli."
    ]
   },
   "finale": [
    "Il pepe fa starnutire l'ultimo rivale fin sugli spalti: l'arena acclama {A} campione.",
    "{A} lancia il pepe in aria: l'ultimo rivale starnutisce via elmo, spada e voglia di combattere."
   ]
  },
  "Il Piccone del Minatore": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} scava una galleria col piccone e spunta dietro ai rivali facendo «cucù»: scappano urlando.",
     "Il piccone di {A} scava una buca: tre gladiatori ci cadono dentro e chiedono una scala."
    ],
    "perde": [
     "Il piccone di {A} trova una pentola di monete: un tifoso si prende le monete e anche il piccone."
    ],
    "ferito": [
     "{A} scava col piccone tutta la mattina: ora ha la terra fin nelle orecchie e tossisce polvere."
    ]
   },
   "campione": {
    "ok": [
     "Il campione fa il bullo, il piccone di {A} scava sotto di lui: sparisce fino al collo e rimanda.",
     "{A} trova sottoterra col piccone il vecchio elmo del campione: lui si commuove e se ne va."
    ],
    "perde": [
     "Il piccone di {A} urta la tubatura della fontana: l'idraulico lo trattiene come prova."
    ],
    "ferito": [
     "La galleria del piccone crolla a metà: {A} ne esce con la sabbia perfino nei denti."
    ],
    "male": [
     "Il piccone di {A} scava una galleria che sbuca nelle stalle: il guardiano ringrazia e porge la pala."
    ]
   },
   "finale": [
    "Il piccone apre una buca sotto l'ultimo rivale, che da là sotto si arrende. Vince {A}!",
    "{A} scava col piccone e l'ultimo rivale cade nella galleria che porta fuori dall'arena. Vittoria!"
   ]
  },
  "La Scala di Legno": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} gira di colpo con la scala sulla spalla: la prima fila dei rivali finisce gambe all'aria.",
     "{A} appoggia la scala al muro, sale e fa merenda lassù: i rivali si stufano di aspettare."
    ],
    "perde": [
     "Un muratore in ritardo si riprende la scala di {A}: ha un tetto che piove."
    ],
    "ferito": [
     "Un piolo rotto della scala cede: {A} resta a cavallo e ora cammina da cowboy."
    ]
   },
   "campione": {
    "ok": [
     "Il campione sale sulla scala di {A} per fare il bello: un piolo si rompe e resta appeso.",
     "{A} stende la scala per terra: il campione infila i piedi tra i pioli e ci passa la giornata."
    ],
    "perde": [
     "Il campione ha più chili della scala di {A}: ci sale in cima e restano due paletti."
    ],
    "ferito": [
     "La scala scivola e {A} resta col naso tra due pioli: ora ha una riga in faccia."
    ],
    "male": [
     "La scala, appoggiata male, ribalta il palco dell'imperatore: {A} va a spazzare il fienile."
    ]
   },
   "finale": [
    "L'ultimo rivale passa sotto la scala di {A}, teme la sfortuna e se ne torna a casa. Vittoria!",
    "L'ultimo rivale sale sulla scala di {A} per prendere la mira, ha le vertigini e si arrende!"
   ]
  },
  "Le Pinze del Fabbro": {
   "tag": "",
   "ingresso": {
    "ok": [
     "I rivali avanzano e le pinze di {A} sfilano loro gli elmi uno a uno, come chiodi.",
     "{A} stringe insieme con le pinze due spade: i padroni tirano tutto il giorno e non combattono più."
    ],
    "perde": [
     "Un fabbro in tribuna riconosce le pinze di {A}: erano in prestito dal secolo scorso e le riprende."
    ],
    "ferito": [
     "Le pinze mordono il sandalo di {A} e non mollano: ora un passo è normale e l'altro fa clang."
    ]
   },
   "campione": {
    "ok": [
     "Le pinze di {A} sfilano la corazza al campione, che in canottiera corre a rivestirsi.",
     "{A} con le pinze gira al contrario l'elmo del campione, che non vede più niente e rimanda."
    ],
    "perde": [
     "Il campione ha un elmo di ferro durissimo: le pinze di {A} si spezzano a metà come grissini."
    ],
    "ferito": [
     "Sfida al campione: le pinze scattano sul lobo di {A}, che ora porta un orecchino dolorante."
    ],
    "male": [
     "Le pinze sfilano il chiodo sbagliato e crolla il palco d'onore: {A} va a ferrare i cavalli."
    ]
   },
   "finale": [
    "Le pinze sfilano l'elmo all'ultimo rivale, che scappa per non mostrare la pettinatura. Vince {A}!",
    "{A} tiene con le pinze il mantello dell'ultimo rivale e lo porta fino al cancello. Trionfo!"
   ]
  },
  "L'Attizzatoio del Camino": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} agita l'attizzatoio con la punta calda: i rivali fanno tre passi indietro e si sventolano.",
     "Con l'attizzatoio {A} cuoce le castagne a bordo arena: i rivali fanno la fila col cartoccio."
    ],
    "perde": [
     "La nonna dell'imperatrice ha il camino spento: si porta via l'attizzatoio di {A}."
    ],
    "ferito": [
     "{A} si siede accanto all'attizzatoio caldo e la tunica fuma: ora dietro c'è un bel buco."
    ]
   },
   "campione": {
    "ok": [
     "{A} avvicina l'attizzatoio caldo al mantello del campione, che scappa prima che fumi.",
     "{A} batte l'attizzatoio sullo scudo del campione: lui lo crede il gong del pranzo e se ne va."
    ],
    "perde": [
     "Il campione si offende per l'attizzatoio di {A} e lo piega a ferro di cavallo."
    ],
    "ferito": [
     "{A} tiene l'attizzatoio dal lato caldo per un secondo: ora soffia sulle dita."
    ],
    "male": [
     "La fuliggine dell'attizzatoio sporca la toga dell'imperatore: {A} va a lucidare selle in stalla."
    ]
   },
   "finale": [
    "L'attizzatoio caldo fa correre l'ultimo rivale in tondo, fino all'uscita. Vince {A}!",
    "{A} appende le castagne all'attizzatoio: l'ultimo rivale posa la spada e si arrende per mangiare."
   ]
  },
  "Il Girarrosto a Manovella": {
   "tag": "",
   "ingresso": {
    "ok": [
     "I rivali partono all'attacco, {A} gira il girarrosto: si fermano in fila col piatto in mano.",
     "Il girarrosto di {A} cigola e profuma: i gladiatori di casa si siedono e chiedono il menù."
    ],
    "perde": [
     "Il cuoco dell'arena sente il profumo e si porta il girarrosto di {A} in cucina, chiuso a chiave."
    ],
    "ferito": [
     "{A} gira la manovella del girarrosto per un'ora: ora il braccio gira da solo anche quando dorme."
    ]
   },
   "campione": {
    "ok": [
     "Il campione carica, sente l'arrosto, cambia strada e va a tavola: {A} passa il turno.",
     "{A} fa girare il girarrosto davanti al campione: lui si mette a girare la manovella e scorda tutto."
    ],
    "perde": [
     "Il campione inciampa sul girarrosto di {A}: la manovella vola sul tetto e non scende più."
    ],
    "ferito": [
     "Il girarrosto unge le mani di {A}: ora qualsiasi cosa scivola via come un'anguilla."
    ],
    "male": [
     "Il fumo del girarrosto sale sull'imperatore, che tossisce: la multa di {A} è pulire le stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale sente il profumo, lascia la spada per la coscia di pollo e si arrende. Vince {A}!",
    "{A} porta il girarrosto fuori dal cancello e l'ultimo rivale gli va dietro a naso. Vittoria!"
   ]
  },
  "La Cesta di Serpenti Finti": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} apre la cesta: cadono i serpenti di stoffa, i rivali salgono sulle spalle l'uno dell'altro.",
     "I serpenti finti di {A} volano tra i rivali: nessuno guarda se hanno le cuciture, tutti scappano."
    ],
    "perde": [
     "Una sarta riconosce nei serpenti di {A} le sue calze vecchie e si porta via la cesta."
    ],
    "ferito": [
     "{A} apre la cesta, se li vede addosso e si spaventa: ora ha il singhiozzo."
    ]
   },
   "campione": {
    "ok": [
     "Il campione vede la cesta di {A} e, da eroe, sale su un palo e non scende fino a stasera.",
     "{A} fa dondolare un serpente di stoffa: il campione strilla come una campanella e rimanda."
    ],
    "perde": [
     "Un cane dell'arena prende i serpenti di {A} per giocattoli e ne fa coriandoli."
    ],
    "ferito": [
     "{A} inciampa nei serpenti di stoffa aggrovigliati e cade: adesso zoppica come un pirata."
    ],
    "male": [
     "Un serpente di stoffa cade in grembo all'imperatore, che strilla: {A} va a spazzolare i cavalli."
    ]
   },
   "finale": [
    "Un solo serpente di pezza e l'ultimo rivale scappa fuori dalle mura. L'arena urla il nome di {A}!",
    "{A} scuote la cesta: l'ultimo rivale salta sul muro e da lì dichiara di aver perso."
   ]
  },
  "Il Sacco di Noci": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} rovescia il sacco di noci davanti ai rivali, che pattinano come sul ghiaccio e cadono.",
     "Il sacco di noci di {A} si apre: trenta scoiattoli saltano addosso ai rivali, che mollano le armi."
    ],
    "perde": [
     "Gli scoiattoli dell'arena si portano via tutto il sacco di noci di {A}, sacco compreso."
    ],
    "ferito": [
     "{A} scivola sulle proprie noci e atterra di sedere: ora ha dei lividi a forma di noce."
    ]
   },
   "campione": {
    "ok": [
     "Il campione marcia fiero sulle noci di {A}: due spaccate di fila e chiede di rimandare.",
     "{A} lancia le noci ai piedi del campione, che si mette a schiacciarle e non combatte più."
    ],
    "perde": [
     "Il campione pesta tutto il sacco di noci di {A} coi sandaloni: resta solo farina di gusci."
    ],
    "ferito": [
     "Un guscio si infila nel sandalo di {A}: per tutto il giorno si saltella urlando «ahi»."
    ],
    "male": [
     "Le noci di {A} rotolano sotto l'imperatore, che fa la spaccata: per punizione, forcone e letame."
    ]
   },
   "finale": [
    "L'ultimo rivale pattina sulle noci fino all'uscita, inchino e sparisce. Vince {A}!",
    "L'ultima noce fa fare la piroetta all'ultimo rivale, che resta per terra. Vittoria di {A}!"
   ]
  },
  "La Canna da Pesca": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} lancia la canna da pesca e tira su la parrucca del primo rivale: scappa per la vergogna.",
     "L'amo di {A} aggancia i sandali della fila dei rivali: un tiro e restano tutti scalzi."
    ],
    "perde": [
     "Un pescatore in tribuna riconosce la sua canna da pesca e se la riprende da {A}."
    ],
    "ferito": [
     "L'amo si impiglia nella tunica di {A} e tira in su: per tutto il giorno si cammina sulle punte."
    ]
   },
   "campione": {
    "ok": [
     "{A} pesca l'elmo del campione e lo tiene sospeso: lui salta per riprenderlo fino a sera.",
     "Con la canna da pesca {A} tira giù il mantello del campione: lui si copre e rimanda."
    ],
    "perde": [
     "Il campione tira la lenza come un tonno: la canna di {A} si spezza in due con un «crac»."
    ],
    "ferito": [
     "La lenza si avvolge intorno a {A}: ora per liberarsi ci vogliono le forbici e un pomeriggio."
    ],
    "male": [
     "La canna di {A} tira su la corona dell'imperatore: punizione, pescare ferri di cavallo in stalla."
    ]
   },
   "finale": [
    "{A} aggancia la cintura dell'ultimo rivale e lo porta oltre il cancello. Pesca da record!",
    "Un tiro di canna e l'ultimo rivale resta appeso al palo come un tonno. Vince {A}!"
   ]
  },
  "Il Bastone da Montagna": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} avanza col bastone da montagna gridando «permesso!» e i gladiatori si spostano educati.",
     "{A} col bastone risale di corsa la gradinata: i rivali inseguono e si fermano a metà senza fiato."
    ],
    "perde": [
     "Un escursionista in tribuna dice che senza bastone non torna a casa: {A} glielo cede."
    ],
    "ferito": [
     "{A} si appoggia al bastone, che sprofonda: faccia nella sabbia, impanata come una cotoletta."
    ]
   },
   "campione": {
    "ok": [
     "Il campione carica, {A} appoggia il bastone tra i suoi piedi: vola e rimanda la sfida.",
     "{A} marcia col bastone e il campione, che odia le gite, scappa per paura della salita."
    ],
    "perde": [
     "Il bastone di {A} si impiglia nella grata dei sotterranei e resta lì come un cancello."
    ],
    "ferito": [
     "A forza di marciare col bastone, {A} ha le vesciche e cammina a piedi larghi."
    ],
    "male": [
     "{A} aggancia col bastone il mantello dell'arbitro, che rotola: squalifica e forcone in stalla."
    ]
   },
   "finale": [
    "{A} dà una spintina col bastone: l'ultimo rivale rotola giù per tutta la gradinata. Vittoria!",
    "{A} aggancia col bastone la caviglia dell'ultimo rivale e lo deposita fuori dal cancello. Vittoria!"
   ]
  },
  "La Carrucola del Muratore": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Con la carrucola {A} tira su il primo rivale per la cintura: resta a dondolare in alto.",
     "La carrucola di {A} solleva un sacco di sabbia sopra i rivali, che filano via di corsa."
    ],
    "perde": [
     "Un muratore fischia dal tetto: la carrucola di {A} è sua, e risale con la fune."
    ],
    "ferito": [
     "La fune corre nella carrucola e scalda le mani a {A}: ora soffia sulle dita."
    ]
   },
   "campione": {
    "ok": [
     "{A} aggancia il campione alla carrucola: sale fino al tetto e da lassù rimanda la sfida.",
     "La carrucola di {A} tira su il campione per un piede: a testa in giù preferisce rimandare."
    ],
    "perde": [
     "Il campione pesa troppo: la fune di {A} si rompe e la carrucola finisce in un fosso."
    ],
    "ferito": [
     "Alla carrucola il campione tira più forte: {A} fa su e giù e ora ha il mal di mare."
    ],
    "male": [
     "La carrucola solleva in aria l'imperatore col trono: appena atterra, {A} va a spalare letame."
    ]
   },
   "finale": [
    "L'ultimo rivale sventola appeso alla carrucola e grida «basta»: vittoria per {A}!",
    "{A} tira la fune: l'ultimo rivale finisce sul tetto e da lassù ammette di aver perso."
   ]
  },
  "Il Mantice del Fabbro": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Il mantice di {A} soffia sabbia in faccia ai rivali, che corrono a occhi chiusi dritti contro il muro.",
     "Un soffio di mantice alza i mantelli sopra le teste: i rivali vanno a sbattere in fila. {A} passa."
    ],
    "perde": [
     "Il fabbro dell'arena ha il fuoco spento: corre giù, prende il mantice di {A} e non torna."
    ],
    "ferito": [
     "Il mantice soffia al contrario e riempie di polvere {A}: ora ha le ciglia incollate."
    ]
   },
   "campione": {
    "ok": [
     "Il campione si mette in posa, il mantice di {A} gli sbatte il mantello in faccia: va a sbrogliarsi.",
     "Il mantice di {A} fa volare l'elmo del campione fino in tribuna: lo va a cercare e rimanda."
    ],
    "perde": [
     "Il campione soffia per scherzo dentro il mantice di {A}, che si gonfia e scoppia come un palloncino."
    ],
    "ferito": [
     "A furia di soffiare col mantice, {A} resta senza fiato e parla solo a sussurri."
    ],
    "male": [
     "Il mantice alza un polverone sull'imperatore: {A} va a soffiare la polvere dalle stalle."
    ]
   },
   "finale": [
    "Il mantice di {A} soffia sotto il mantello dell'ultimo rivale, che vola oltre il muro. Vittoria!",
    "Il mantice di {A} alza un polverone: l'ultimo rivale esce per sbaglio dal cancello. Vittoria!"
   ]
  },
  "Le Forbici da Siepe": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} apre le forbici da siepe e i pennacchi dei rivali cadono: tutti vanno dal barbiere.",
     "Con le forbici {A} pota un cespuglio a forma di leone: i rivali lo credono vero e scappano."
    ],
    "perde": [
     "Il giardiniere in tribuna fischia: le forbici di {A} sono le sue e le rivuole subito."
    ],
    "ferito": [
     "Le forbici da siepe scattano sulla tunica di {A}, che ora è corta come un grembiulino."
    ]
   },
   "campione": {
    "ok": [
     "{A} taglia il cinturone del campione con le forbici: lui si regge le braghe e se ne va.",
     "Con due colpi di forbici {A} rifà il ciuffo al campione, che si guarda nello scudo e rimanda."
    ],
    "perde": [
     "L'elmo del campione è di bronzo: le forbici di {A} si spezzano e volano via a pezzi."
    ],
    "ferito": [
     "A furia di aprire e chiudere le forbici, {A} ha i polsi molli come tagliatelle."
    ],
    "male": [
     "Le forbici di {A} tosano il mantello dell'imperatore: il nuovo lavoro è tosare in stalla."
    ]
   },
   "finale": [
    "{A} taglia la cintura dell'ultimo rivale, che con le braghe alle caviglie si arrende. Vittoria!",
    "Zac: il pennacchio dell'ultimo rivale cade ai piedi di {A} e la tribuna fa la ola!"
   ]
  },
  "Il Barile di Miele": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} rovescia il barile di miele sull'ingresso: i rivali restano incollati al pavimento.",
     "Il barile di miele di {A} attira le api: i gladiatori di casa scappano in tondo agitando le braccia."
    ],
    "perde": [
     "Arriva un orso goloso, abbraccia il barile di miele di {A} e se lo porta a casa."
    ],
    "ferito": [
     "{A} si siede sul barile di miele aperto: adesso si porta dietro foglie e coriandoli."
    ]
   },
   "campione": {
    "ok": [
     "Il campione carica, scivola nel miele e resta incollato come una mosca. {A} saluta e va.",
     "{A} versa il miele sull'armatura del campione: arrivano le api e lui corre a farsi il bagno."
    ],
    "perde": [
     "L'apicoltore dell'arena dice che il miele è suo e si riporta via il barile di {A}."
    ],
    "ferito": [
     "Un'ape del barile di miele pizzica il naso di {A}, che ora sembra una fragola matura."
    ],
    "male": [
     "Il miele cola sul trono e incolla l'imperatore: {A} pulisce le stalle finché non si stacca."
    ]
   },
   "finale": [
    "L'ultimo rivale si appiccica al cancello col miele e implora di arrendersi. Vince {A}!",
    "{A} apre il barile e l'ultimo rivale, goloso, ci entra dentro: il coperchio si chiude. Vittoria!"
   ]
  },
  "Il Corno da Caccia": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "{A} suona il corno da caccia: arrivano dieci cani e i rivali vengono leccati fino a terra.",
     "Il corno di {A} suona lungo: i rivali credono che sia finita la giornata e vanno a casa."
    ],
    "perde": [
     "Un cacciatore chiama dalla tribuna: il corno di {A} è il suo, e i cani sono con lui."
    ],
    "ferito": [
     "{A} soffia nel corno da caccia fino a diventare viola: ora fischia parlando."
    ]
   },
   "campione": {
    "ok": [
     "{A} suona il corno: per il campione è l'intervallo e va a mangiare un gelato.",
     "{A} suona il corno in faccia al campione, che chiede silenzio e un'ora di riposo."
    ],
    "perde": [
     "Il campione ci soffia dentro col suo fiatone: il corno di {A} si apre come un fiore."
    ],
    "ferito": [
     "Un cane arriva al suono del corno, azzanna un sandalo di {A} e non lo molla: ora ogni passo pesa il doppio."
    ],
    "male": [
     "Il corno di {A} porta i cani al pranzo dell'imperatore: punizione, lavarli tutti nelle stalle."
    ]
   },
   "finale": [
    "Dieci cani e l'ultimo rivale scappa sul muro, implorando pietà. L'arena acclama {A}!",
    "Il corno suona la fine: l'ultimo rivale posa la spada e saluta. I Giochi sono di {A}!"
   ]
  },
  "La Sedia Pieghevole": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Un rivale carica, la sedia di {A} si apre a scatto: lui ci finisce seduto e si gode il riposo.",
     "{A} apre la sedia pieghevole e si mette a sedere: i rivali, offesi, tornano nello spogliatoio."
    ],
    "perde": [
     "Una signora in fila da stamattina chiede la sedia pieghevole di {A}: non la restituisce più."
    ],
    "ferito": [
     "La sedia pieghevole si richiude con {A} dentro: ora la schiena resta piegata come una squadra."
    ]
   },
   "campione": {
    "ok": [
     "Il campione ha le gambe stanche, vede la sedia di {A}, si accomoda e russa. Sfida rinviata.",
     "Il campione si siede sulla sedia di {A}, che si richiude e se lo tiene stretto per un'ora."
    ],
    "perde": [
     "Il campione si siede pesante sulla sedia pieghevole di {A}: resta una pizza di legno."
    ],
    "ferito": [
     "La sedia pieghevole pizzica le dita di {A}, che da adesso saluta solo col gomito."
    ],
    "male": [
     "{A} si siede sulla sedia pieghevole proprio davanti all'imperatore: punizione, turni di forcone."
    ]
   },
   "finale": [
    "La sedia si chiude sulle caviglie dell'ultimo rivale, che saltella fuori dal campo. Vince {A}!",
    "L'ultimo rivale prova la sedia, si addormenta: l'arbitro lo dichiara ritirato. Trionfo di {A}!"
   ]
  },
  "L'Alveare in un Sacco": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} apre un pochino il sacco: ronza, e i rivali si tuffano dietro i muretti.",
     "Le api dell'alveare di {A} seguono il primo rivale profumato: corre via agitando le braccia."
    ],
    "perde": [
     "Le api dell'alveare di {A} decidono di traslocare sul tetto del tempio, sacco compreso."
    ],
    "ferito": [
     "Un'ape del sacco punzecchia il labbro di {A}: ora parla come una paperella."
    ]
   },
   "campione": {
    "ok": [
     "{A} mostra al campione il sacco che ronza: lui si ricorda di essere allergico e rimanda.",
     "{A} apre il sacco accanto al campione: le api lo coprono e resta immobile come una statua."
    ],
    "perde": [
     "Il campione, apicoltore nel tempo libero, vuota il sacco di {A} nel suo giardino."
    ],
    "ferito": [
     "Il sacco si apre addosso a {A}, che corre a zig zag tutta la prova e resta senza fiato."
    ],
    "male": [
     "Le api volano tutte sul palco dell'imperatore: {A} va a pulire le stalle, senza miele."
    ]
   },
   "finale": [
    "Basta un ronzio e l'ultimo rivale salta nel pozzo asciutto a nascondersi. Vince {A}!",
    "{A} apre il sacco delle api e l'ultimo rivale corre fino al paese vicino. Vittoria!"
   ]
  },
  "Il Cucchiaio di Legno": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} bussa col cucchiaio sull'elmo del primo gladiatore: «Chi è?». Si gira e inciampa sugli altri.",
     "Un gladiatore ha il pranzo al sacco: {A} assaggia col cucchiaio e dice «manca sale». Discutono per ore. ¦ Vinto a tavola."
    ],
    "perde": [
     "La mamma di un gladiatore confisca il cucchiaio di {A}: le serve per il ragù."
    ],
    "ferito": [
     "{A} assaggia col cucchiaio il minestrone bollente dei rivali: ora parla a gesti per la lingua."
    ]
   },
   "campione": {
    "ok": [
     "{A} bussa sull'elmo del campione col cucchiaio a tempo di tarantella: lui si mette a ballare.",
     "{A} alza il cucchiaio e il campione, ricordando la nonna, chiede perdono e va a mangiare."
    ],
    "perde": [
     "Il campione si prende il cucchiaio di {A} per finire un budino grande come una ruota."
    ],
    "ferito": [
     "Il campione ruba il cucchiaio e bussa sull'elmo di {A}: ora sente le campane fino a sera."
    ],
    "male": [
     "La zuppa girata col cucchiaio piace troppo ai cavalli: {A} va a cucinare per loro, nelle stalle."
    ]
   },
   "finale": [
    "Toc toc sull'elmo dell'ultimo rivale: si toglie l'elmo per rispondere e scappa. Vince {A}!",
    "{A} rimesta il minestrone e l'ultimo rivale molla la spada per assaggiarlo: vittoria al cucchiaio!"
   ]
  },
  "Il Ramo Secco": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Il ramo di {A} si spezza: un cane felice rincorre i gladiatori, convinto che il pezzo l'abbiano loro.",
     "{A} fa crac col ramo: i gladiatori credono sia il loro ginocchio e si siedono a controllare."
    ],
    "perde": [
     "Un uccellino arriva, si prende il ramo di {A} per il nido e vola via."
    ],
    "ferito": [
     "Il ramo lascia una scheggia nel pollice di {A}, che lo tiene alzato tutto il giorno."
    ]
   },
   "campione": {
    "ok": [
     "{A} lancia il ramo lontano: il campione, per riflesso, corre a riportarlo scodinzolando.",
     "Con il ramo secco {A} disegna sulla sabbia un campione col naso a patata. Lui si offende e va via."
    ],
    "perde": [
     "Il campione brucia il ramo di {A} per scaldarsi le mani. Era tutto quello che c'era."
    ],
    "ferito": [
     "Il ramo si spezza e il pezzo più lungo finisce tra i capelli di {A}: un nido temporaneo."
    ],
    "male": [
     "Il ramo di {A} si spezza due volte: il campione offre un forcone vero e una stalla intera."
    ]
   },
   "finale": [
    "L'ultimo rivale inciampa sul ramo secco di {A} e non si rialza più dal ridere. Leggenda.",
    "Un cane riporta il ramo a {A}, il pubblico impazzisce e pure l'ultimo rivale batte le mani."
   ]
  },
  "La Spada di Cartapesta": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} recita la battaglia con la spada di cartapesta: i gladiatori piangono e dimenticano di combattere.",
     "La spada si piega a ogni colpo, {A} urla come un attore e i rivali si buttano a terra per finta."
    ],
    "perde": [
     "Un po' d'acqua dalla tribuna e la spada di cartapesta si scioglie: {A} resta col manico."
    ],
    "ferito": [
     "{A} recita la sua caduta con troppo realismo e si fa un bernoccolo vero."
    ]
   },
   "campione": {
    "ok": [
     "Il campione, attore mancato, risponde alla recita di {A} e si inchina per gli applausi.",
     "La spada di {A} si piega a punto interrogativo: il campione ci riflette fino a buio."
    ],
    "perde": [
     "Il campione afferra la spada per usarla a carnevale e {A} non la rivede."
    ],
    "ferito": [
     "La cartapesta si incolla al palmo di {A}: per staccarla si tira per un'ora."
    ],
    "male": [
     "Il campione non ama il teatro. I cavalli sì: {A} recita per loro nelle stalle, due volte al giorno."
    ]
   },
   "finale": [
    "L'ultimo rivale, commosso dalla recita, si lascia cadere sul palco: applausi per {A}!",
    "{A} alza la spada storta: il rivale crede si sia piegata a forza di vincere e si arrende."
   ]
  },
  "La Piuma di Struzzo": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} infila la piuma sotto l'armatura del primo gladiatore: ride così tanto che gli cade tutto di mano.",
     "Il solletico passa di fila in fila: i gladiatori si rotolano dal ridere e {A} passa in punta di piedi."
    ],
    "perde": [
     "Arriva uno struzzo offeso e strappa la piuma a {A} col becco: era la sua."
    ],
    "ferito": [
     "{A} si solletica il naso con la piuma per sbaglio e starnutisce tanto da farsi venire il singhiozzo."
    ]
   },
   "campione": {
    "ok": [
     "{A} passa la piuma sotto il mento del campione: scappa ridendo come una gallina.",
     "La piuma di {A} finisce nell'armatura del campione, che ride fino alle lacrime e chiede tregua."
    ],
    "perde": [
     "Il campione si mette la piuma di {A} sull'elmo e va a fare il figo. Ormai è sua."
    ],
    "ferito": [
     "La piuma resta dentro la tunica di {A}: risatine senza motivo per tutto il giorno."
    ],
    "male": [
     "Il campione non soffre il solletico, i cavalli sì: {A} va a farli ridere, e poi a calmarli tutti."
    ]
   },
   "finale": [
    "L'ultimo rivale, solleticato dalla piuma, ride troppo per alzarsi. L'arena acclama {A} campione.",
    "{A} rincorre l'ultimo rivale con la piuma fino a farlo uscire dal cancello. L'arena esplode."
   ]
  },
  "Un Pesce Fresco": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} sventola il pesce sotto il naso del primo gladiatore, che corre a lavarsi la faccia.",
     "Il pesce scivola di mano a {A} e salta tra i sandali: i gladiatori lo inseguono in ginocchio."
    ],
    "perde": [
     "Un gabbiano scende dal cielo e ruba il pesce dalle mani di {A}. Era il suo pranzo."
    ],
    "ferito": [
     "{A} dorme col pesce sotto il braccio: ora odora di porto e non se ne libera."
    ]
   },
   "campione": {
    "ok": [
     "Il campione ha il terrore dei pesci: vede quello di {A} e sale sul palco urlando.",
     "Il pesce di {A} guizza nell'armatura del campione, che fa la danza del freddo fino all'uscita."
    ],
    "perde": [
     "Il campione mette sulla griglia il pesce di {A}: cena servita, arma finita."
    ],
    "ferito": [
     "Una pinna punge il dito di {A}: lo tiene alzato come un piccolo faro."
    ],
    "male": [
     "Il pesce puzza tanto che l'arbitro manda {A} a lavarsi nel trogolo dei buoi, e a restarci."
    ]
   },
   "finale": [
    "L'ultimo rivale pesta il pesce di {A} e fa un capitombolo così buffo che ride pure lui. Vittoria!",
    "Il pesce salta in bocca a un leone, che si sdraia ai piedi di {A}. L'arena impazzisce."
   ]
  },
  "Il Pane di Ieri": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} batte il pane duro sullo scudo: il primo gladiatore crede sia la campana del pranzo.",
     "Il pane di {A} rotola come un sasso: i gladiatori di casa ci finiscono sopra coi sandali."
    ],
    "perde": [
     "Un piccione coraggioso fa a pezzi il pane di {A}. Briciole per tutti."
    ],
    "ferito": [
     "{A} prova a mordere il pane per scena: un dente dondola e il sorriso è a mezz'asta."
    ]
   },
   "campione": {
    "ok": [
     "Il pane di {A} cade a terra con un tonfo: il campione pensa a un tuono e corre al riparo.",
     "{A} porge il pane: il campione lo morde, non riesce a staccarlo e resta lì coi denti."
    ],
    "perde": [
     "Il campione inzuppa nel latte il pane di {A}, lo trova ottimo e se lo mangia intero."
    ],
    "ferito": [
     "Il pane, duro come il marmo, cade sul piede di {A}: si saltella di dolore."
    ],
    "male": [
     "Il pane di ieri finisce nella mangiatoia: i muli ringraziano e assumono {A} per la merenda."
    ]
   },
   "finale": [
    "L'ultimo rivale, affamatissimo, si arrende in cambio del pane di {A}. L'arena esplode.",
    "{A} spezza il pane duro sul ginocchio: il rivale vede quella forza e si arrende subito."
   ]
  },
  "Il Sandalo Sinistro": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} lancia il sandalo come una mamma arrabbiata: i gladiatori, per istinto, scappano tutti a casa.",
     "Il sandalo colpisce l'elmo del primo e rimbalza sugli altri: come un flipper. {A} avanza saltellando."
    ],
    "perde": [
     "Il sandalo di {A} vola in tribuna, in testa a un turista, che lo tiene come souvenir."
    ],
    "ferito": [
     "{A} combatte con un piede scalzo sulla sabbia bollente: ora balla la tarantella senza musica."
    ]
   },
   "campione": {
    "ok": [
     "{A} alza il sandalo e il campione ritorna bambino: «Scusa mamma!». Si mette in castigo da solo.",
     "{A} scambia i sandali col campione: lui si ritrova con due sinistri, gira in tondo e rimanda."
    ],
    "perde": [
     "Il cane dell'arena prende il sandalo di {A} e corre via scodinzolando. Contento lui."
    ],
    "ferito": [
     "Dopo il lancio {A} saltella a lungo su un piede solo: ora nel polpaccio c'è un crampo."
    ],
    "male": [
     "Il sandalo manca il campione e cade nel letame: {A} lo cerca con due dita, per il resto dei Giochi."
    ]
   },
   "finale": [
    "Il sandalo fa il giro dell'arena e torna: l'ultimo rivale scappa a gambe levate. Vince {A}!",
    "{A} alza il sandalo e l'ultimo rivale alza le mani: le mamme in tribuna piangono di gioia."
   ]
  },
  "Il Cuscino di Piume": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} scuote il cuscino: piume ovunque, i gladiatori starnutiscono e si cercano a tentoni.",
     "Vedendo il cuscino di {A} il primo gladiatore sbadiglia e si appisola: gli altri a catena."
    ],
    "perde": [
     "Il cuscino scoppia e le piume vanno ognuna per conto suo: a {A} resta la federa."
    ],
    "ferito": [
     "Una piuma entra nell'orecchio di {A}: per un'ora gira la testa come un cane bagnato."
    ]
   },
   "campione": {
    "ok": [
     "Il campione posa la testa sul cuscino di {A} «un secondo» e russa fino a sera.",
     "{A} fa la battaglia di cuscini: il campione, ex bambino, si diverte e scorda la sfida."
    ],
    "perde": [
     "Il campione si prende il cuscino di {A} e se lo porta a letto: il suo è troppo duro."
    ],
    "ferito": [
     "Nella nuvola di piume {A} ne inala una e starnutisce con la testa all'indietro: collo storto."
    ],
    "male": [
     "Una bufera di piume finisce nelle stalle: {A} le raccoglie una per una tra le zampe dei cavalli."
    ]
   },
   "finale": [
    "L'arena si riempie di piume e l'ultimo rivale cade addormentato sul mucchio. Il titolo è di {A}.",
    "L'ultimo rivale si perde nella nevicata di piume di {A} ed esce dal campo. L'imperatore applaude."
   ]
  },
  "Il Ventaglio": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} dà un colpo di ventaglio e la sabbia finisce negli occhi ai gladiatori di casa.",
     "Il gladiatore accaldato si ferma sotto il ventaglio di {A} e si fa fare aria fino a sera."
    ],
    "perde": [
     "Una dama in tribuna reclama il ventaglio: senza, sviene dal caldo. {A} lo lancia su."
    ],
    "ferito": [
     "{A} fa aria a se stesso con troppa furia e si prende un colpo d'aria al collo."
    ]
   },
   "campione": {
    "ok": [
     "Il campione, rosso come una mela, gradisce tanto l'aria di {A} che resta lì fino a domani.",
     "{A} fa aria così forte che il mantello copre la faccia al campione: va a tentoni fino all'uscita."
    ],
    "perde": [
     "Il campione schiaccia il ventaglio di {A} con un dito e ci fa un origami."
    ],
    "ferito": [
     "Il ventaglio si chiude sul dito di {A}: per un bel po' lo tiene alzato come una candela."
    ],
    "male": [
     "Il vento del ventaglio solleva il fieno delle stalle: {A} va a raccattarlo, filo per filo."
    ]
   },
   "finale": [
    "Un colpo di ventaglio e l'ultimo rivale perde il pennacchio, l'onore e la voglia. {A} vince!",
    "{A} apre il ventaglio sul podio: c'è scritto «Vittoria» e l'imperatore ci crede."
   ]
  },
  "La Spugna da Bagno": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} strizza la spugna in faccia al primo gladiatore: si lava per la prima volta da mesi e si commuove.",
     "{A} strizza la spugna sulla sabbia: fango ovunque e i gladiatori scivolano uno dopo l'altro."
    ],
    "perde": [
     "Un gladiatore chiede la spugna a {A}, sparisce dietro un paravento e non esce più dal bagno."
    ],
    "ferito": [
     "{A} scivola sull'acqua della spugna e cade di sedere: tunica bagnata per tutto il giorno."
    ]
   },
   "campione": {
    "ok": [
     "{A} lava la faccia al campione con la spugna: via il trucco da cattivo, nessuno lo riconosce più.",
     "Il campione vede la spugna insaponata di {A} e scappa urlando «Il bagno no, il bagno no!»."
    ],
    "perde": [
     "Il campione si porta la spugna di {A} nella vasca, insieme alla paperella."
    ],
    "ferito": [
     "La spugna piena di sapone finisce nell'occhio di {A}: bruciore e lacrimoni per tutta la prova."
    ],
    "male": [
     "La spugna si secca e il campione ride. I cavalli, invece, vogliono tutti il bagnetto: {A} comincia."
    ]
   },
   "finale": [
    "La spugna lascia l'ultimo rivale così pulito e profumato che si addormenta. Vince {A}!",
    "{A} strizza la spugna sull'ultimo rivale, che per paura del raffreddore torna a casa. Boato!"
   ]
  },
  "Un Grappolo d'Uva": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} schiaccia un acino sotto il sandalo del primo gladiatore: capitombolo e tutti dietro.",
     "{A} offre un acino al gladiatore più grosso, che chiede se ne ha altri e diventa amico."
    ],
    "perde": [
     "Un bimbo delle prime file mangia l'uva un chicco per volta davanti a {A}. Finita."
    ],
    "ferito": [
     "Il succo dell'uva cola dentro la tunica di {A}: per tutto il giorno ci si appiccica."
    ]
   },
   "campione": {
    "ok": [
     "Il campione è ghiottissimo: {A} gli lancia un chicco per volta fino all'uscita.",
     "Un acino di {A} schizza nell'occhio del campione, che strizza e chiede tempo per lavarsi."
    ],
    "perde": [
     "Il campione spreme in bocca tutto il grappolo di {A} in un colpo. Resta il raspo."
    ],
    "ferito": [
     "Sotto il sandalo di {A} c'è l'acino sbagliato: spaccata improvvisa, e gambe doloranti."
    ],
    "male": [
     "Finito il grappolo di {A}, il campione offre altra uva: quella calpestata dai muli, da pulire."
    ]
   },
   "finale": [
    "L'ultimo rivale scivola sull'ultimo chicco: capriola e applausi per {A}.",
    "{A} infila il grappolo in bocca all'imperatore, che dalla gioia proclama il nuovo campione."
   ]
  },
  "Un Cavolo Cappuccio": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} fa rotolare il cavolo: i gladiatori di casa vi inciampano come in una partita di bocce.",
     "I gladiatori, a dieta da un mese, vedono il cavolo di {A} e scappano per non doverlo mangiare."
    ],
    "perde": [
     "Il cavolo rotola fuori dal cancello, scende giù per la via e {A} non lo ritrova."
    ],
    "ferito": [
     "{A} calcia il cavolo come una palla e si sloga l'alluce: ora saltella su un piede."
    ]
   },
   "campione": {
    "ok": [
     "Il campione odia il cavolo: {A} glielo fa annusare e lui corre a lavarsi il naso.",
     "Il cavolo di {A} passa tra le gambe del campione: l'arbitro fischia il tunnel e lui si offende."
    ],
    "perde": [
     "Il campione taglia a striscioline il cavolo di {A}, fa un'insalata e la finisce."
    ],
    "ferito": [
     "Il cavolo cade sulla testa di {A}: foglie ovunque e un mal di capo verde."
    ],
    "male": [
     "Il campione calcia il cavolo nel trogolo: {A} va a recuperarlo e resta lì coi maiali."
    ]
   },
   "finale": [
    "Il cavolo si infila sull'elmo dell'ultimo rivale, che non vede più nulla. Vince {A}!",
    "{A} mostra il cavolo al rivale, che da piccolo ha giurato di non vederne più: scappa. Vittoria!"
   ]
  },
  "Il Flauto Dolce": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "{A} suona il flauto malissimo: i gladiatori si tappano le orecchie e mollano le armi per farlo.",
     "{A} suona una nota: le colombe atterrano sugli elmi e i gladiatori non osano più muoversi."
    ],
    "perde": [
     "Il direttore della banda confisca il flauto a {A} «per il bene di tutti»."
    ],
    "ferito": [
     "{A} soffia nel flauto così a lungo che finisce senza fiato: ora fischia a ogni respiro."
    ]
   },
   "campione": {
    "ok": [
     "Il flauto di {A} stona: il campione, orecchio fino, scappa a studiare solfeggio.",
     "{A} suona una ninna nanna col flauto: il campione fa gli occhi dolci, si sdraia e russa."
    ],
    "perde": [
     "Il campione prende il flauto di {A} e ci spara palline di carta agli amici."
    ],
    "ferito": [
     "{A} sfida il campione a chi fischia più a lungo nel flauto: labbra gonfie fino a domani."
    ],
    "male": [
     "La stonatura sveglia il campione di pessimo umore: {A} va a suonare ai cavalli, per punizione."
    ]
   },
   "finale": [
    "Una nota acutissima del flauto fa scappare l'ultimo rivale: l'arena, sorda, acclama {A} campione.",
    "{A} suona il flauto e l'ultimo rivale va dietro alla musica fin fuori dall'arena. Vittoria!"
   ]
  },
  "La Forchettina da Lumache": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} fa tintinnare la forchettina su un elmo: il gladiatore pensa al pranzo e porta via la squadra.",
     "La forchettina di {A} stana una lumaca dall'elmo di un rivale, che la riporta a casa piangendo."
    ],
    "perde": [
     "La forchettina cade tra le fessure delle assi: {A} saluta quel luccichio per l'ultima volta."
    ],
    "ferito": [
     "{A} si punge con la forchettina per sbaglio e saltella dicendo «ahi» in tutte le lingue."
    ]
   },
   "campione": {
    "ok": [
     "Con la forchettina {A} scioglie il laccio del sandalo al campione, che si china per un'ora.",
     "{A} alza la forchettina piccolissima: il campione ride così tanto che si siede e rinvia."
    ],
    "perde": [
     "Il campione piega la forchettina di {A} ad anello e se la infila al dito."
    ],
    "ferito": [
     "La forchettina resta impigliata nella tunica di {A}: a ogni passo un puntino di solletico."
    ],
    "male": [
     "La forchettina al campione non fa niente: {A} va a raccogliere lumache nell'orto delle stalle."
    ]
   },
   "finale": [
    "{A} pesca una lumaca con la forchettina: l'ultimo rivale, che ne ha il terrore, scappa urlando.",
    "Con la forchettina {A} pesca una ciliegia e la offre all'imperatore: trionfo gastronomico."
   ]
  },
  "Un Mazzo di Fiori": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} offre i fiori al gladiatore di testa: arrossisce, lascia cadere la spada e va a cercare un vaso.",
     "Il polline fa starnutire la prima fila: i gladiatori si spostano in blocco lontano da {A}."
    ],
    "perde": [
     "Una sposa passa di corsa, prende il mazzo di {A} e corre al suo matrimonio."
    ],
    "ferito": [
     "Un'ape uscita dai fiori dà un pizzico al naso di {A}: per un po' somiglia a una fragola."
    ]
   },
   "campione": {
    "ok": [
     "Il campione riceve il mazzo da {A}, si commuove e chiama la zia perché lo ammiri.",
     "{A} porge i fiori e il campione, allergico, starnutisce fino a doversi sedere."
    ],
    "perde": [
     "Il campione mangia i fiori per sfida e restituisce a {A} solo i gambi."
    ],
    "ferito": [
     "Un petalo entra nell'occhio di {A}: si lacrima come al teatro per tutta la prova."
    ],
    "male": [
     "Un bue affamato mastica il mazzo: {A} va a chiederlo indietro e resta nella stalla."
    ]
   },
   "finale": [
    "L'ultimo rivale, con i fiori in braccio, si arrende pur di non sciuparli. Vince {A}.",
    "{A} lancia il mazzo in tribuna, lo prende l'imperatrice e, felice, fa incoronare chi l'ha lanciato."
   ]
  },
  "Una Pergamena Arrotolata": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} srotola la pergamena: «Capitolo uno…». Al capitolo tre i gladiatori di casa russano in piedi.",
     "La pergamena di {A} si srotola fino in mezzo all'arena: i gladiatori ci inciampano in fila."
    ],
    "perde": [
     "Un bibliotecario in ritardo di tre anni riprende la pergamena: {A} deve anche pagare la multa."
    ],
    "ferito": [
     "{A} legge la pergamena ad alta voce senza pause: ora parla solo con un filo di voce."
    ]
   },
   "campione": {
    "ok": [
     "{A} legge al campione il regolamento: lunghissimo. Al punto 208 si scopre che oggi non si combatte.",
     "Il campione piange sul finale letto da {A} e corre a casa a scrivere poesie."
    ],
    "perde": [
     "Il campione arrotola la pergamena di {A} come un cannocchiale e va a fare il pirata."
    ],
    "ferito": [
     "A furia di srotolare la pergamena, {A} si avvolge dentro come un involtino."
    ],
    "male": [
     "La pergamena di {A} parla di pulizie: il campione dice «mostraci come si fa» e apre le stalle."
    ]
   },
   "finale": [
    "Al millesimo paragrafo l'ultimo rivale si arrende pur di non sentire la fine. Vince {A}!",
    "{A} legge l'ultima riga: «E il rivale tornò a casa». Lui, ubbidiente, ci va davvero. Vittoria!"
   ]
  },
  "Lo Stuzzicadenti": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} brandisce lo stuzzicadenti con aria feroce: i gladiatori pensano sia una lancia vista da lontano.",
     "Lo stecchino di {A} libera il cavolo dai denti del gladiatore più grosso, che ringrazia."
    ],
    "perde": [
     "Un colpo di vento porta via lo stuzzicadenti: {A} lo cerca e trova solo sabbia."
    ],
    "ferito": [
     "{A} si punge la gengiva con lo stuzzicadenti e parla a metà bocca fino a sera."
    ]
   },
   "campione": {
    "ok": [
     "Il campione ha il prezzemolo fra i denti: {A} gli presta lo stecchino e nasce un'amicizia.",
     "{A} punta lo stuzzicadenti con sguardo da eroe: il campione chiede l'arbitro e rimanda."
    ],
    "perde": [
     "Il campione si pulisce le orecchie con lo stecchino di {A}: nessuno lo rivuole."
    ],
    "ferito": [
     "{A} si pulisce l'unghia col suo stecchino al momento sbagliato: una schegginaccia nel dito."
    ],
    "male": [
     "Il campione soffia e lo stecchino vola: {A} passa il pomeriggio a cercarlo nel fieno."
    ]
   },
   "finale": [
    "Lo stecchino solletica il naso dell'ultimo rivale, che starnutisce fuori dal cerchio. Vince {A}.",
    "{A} offre un'oliva sullo stecchino: l'ultimo rivale posa le armi per mangiarla. Vittoria!"
   ]
  },
  "Un Sasso Qualunque": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} fa scivolare il sasso nel sandalo del primo gladiatore: si ferma e blocca tutta la fila.",
     "{A} mostra il sasso con aria misteriosa: i rivali credono sia magico e arretrano."
    ],
    "perde": [
     "Il sasso cade tra altri sassi e {A} non lo distingue più: sono tutti uguali."
    ],
    "ferito": [
     "{A} stringe il sasso troppo forte: la mano resta piegata come un artiglio."
    ]
   },
   "campione": {
    "ok": [
     "Il sasso di {A} finisce nel sandalo del campione, che si siede a slacciarlo e chiede tempo.",
     "{A} fa rotolare il sasso: il campione, ex giocatore di biglie, corre a giocarci e rimanda."
    ],
    "perde": [
     "Il campione lancia il sasso di {A} oltre il muro, dove non si ritroverà mai."
    ],
    "ferito": [
     "Il sasso scappa e finisce nel sandalo di {A}: si cammina zoppi fino a sera."
    ],
    "male": [
     "Il sasso non ha poteri: il campione ride e {A} finisce a togliere ciottoli dalla stalla."
    ]
   },
   "finale": [
    "L'ultimo rivale pesta il sasso di {A}, saltella, cade e si arrende. Gloria al sasso!",
    "{A} posa il sasso sul podio: l'imperatore lo mette in mostra e incorona chi l'ha portato."
   ]
  },
  "Il Secchiello da Spiaggia": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} scava una buca col secchiello: il primo gladiatore ci casca dentro, gli altri dietro.",
     "Col secchiello {A} fa un castello di sabbia: i gladiatori si fermano a fare le torri insieme."
    ],
    "perde": [
     "Un bambino in tribuna piange per il secchiello: {A} glielo regala. Cuore d'oro."
    ],
    "ferito": [
     "{A} si mette il secchiello in testa come elmo e ora non si sfila più: sente solo eco."
    ]
   },
   "campione": {
    "ok": [
     "{A} rovescia il secchiello di sabbia nei calzoni del campione: passa il pomeriggio a sgrullarsi.",
     "Il campione, grande e grosso, adora i castelli di sabbia: {A} gli presta il secchiello e lui rimanda."
    ],
    "perde": [
     "Il campione calpesta il secchiello di {A}: ne resta una frittella schiacciata."
    ],
    "ferito": [
     "Una buca troppo profonda scavata col secchiello: ci finisce {A} e ne esce con la sabbia in bocca."
    ],
    "male": [
     "{A} rovescia il secchiello di sabbia sull'imperatore: per punizione va a riempirlo nelle stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale sprofonda fino al collo nella buca di {A}, che gli mette il secchiello in testa. Boato!",
    "{A} finisce il castello e l'ultimo rivale, commosso dalle torri, si arrende. Boato!"
   ]
  },
  "L'Ombrellino da Sole": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} apre l'ombrellino di scatto davanti ai gladiatori: credono sia un mostro e indietreggiano.",
     "Sotto l'ombrellino {A} passa al fresco: i rivali sudati lo seguono per stare in ombra."
    ],
    "perde": [
     "Un colpo di vento porta l'ombrellino sopra le mura: {A} saluta la sua ombra che vola."
    ],
    "ferito": [
     "L'ombrellino si chiude sulla testa di {A} come un cappuccio e per un po' si va alla cieca."
    ]
   },
   "campione": {
    "ok": [
     "{A} apre l'ombrellino in faccia al campione, che inciampa e resta a gambe all'aria.",
     "Il campione, scottato dal sole, chiede di stare sotto l'ombrellino di {A} e si addormenta lì."
    ],
    "perde": [
     "Il campione chiude l'ombrellino di {A}, lo usa da bastone e se ne va elegante."
    ],
    "ferito": [
     "Il vento strattona l'ombrellino: a {A} resta il braccio teso in alto, come a chiamare un carro."
    ],
    "male": [
     "Il vento trascina {A} in volo col suo ombrellino e la discesa finisce nel recinto dei maiali."
    ]
   },
   "finale": [
    "Il riflesso dell'ombrellino abbaglia l'ultimo rivale, che finisce fuori campo. {A} fa la sfilata.",
    "{A} fa girare l'ombrellino a strisce: l'ultimo rivale lo fissa, si imbambola e cede il podio."
   ]
  },
  "La Cetra Scordata": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "Una nota di {A} sulla cetra: i gladiatori di casa si gettano a terra gridando «pietà».",
     "La cetra di {A} fa ululare i cani: i rivali non sentono più gli ordini e girano in tondo."
    ],
    "perde": [
     "L'imperatore si crede un musicista, prende la cetra di {A} e non la molla più."
    ],
    "ferito": [
     "Una corda si spezza e schiocca sul dito di {A}: la nota dopo è un «ahi»."
    ]
   },
   "campione": {
    "ok": [
     "Il campione ha l'orecchio fino: al primo «dleng» di {A} si arrende per salvare i timpani.",
     "{A} canta accompagnandosi: il campione, per non offendere, batte le mani e perde il turno."
    ],
    "perde": [
     "Il campione strappa le corde alla cetra di {A} e ci fa lacci per i sandali."
    ],
    "ferito": [
     "A furia di pizzicare la cetra, {A} ha i polpastrelli rossi come ciliegie."
    ],
    "male": [
     "La stonatura sveglia il capo stalliere, che recluta {A} per cantare ninne nanne ai muli."
    ]
   },
   "finale": [
    "L'ultimo rivale scappa con le mani sulle orecchie: il popolo, ormai sordo, acclama {A}.",
    "{A} strimpella senza fine: il rivale, pur di far smettere quella cetra, si arrende."
   ]
  },
  "Una Manciata di Ceci": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} butta i ceci per terra: i gladiatori di casa fanno pattinaggio artistico e cadono tutti.",
     "I ceci di {A} rotolano sotto i sandali: i gladiatori si reggono a vicenda e cadono a trenino."
    ],
    "perde": [
     "Un piccione mangia i ceci uno a uno davanti a tutti. {A} guarda l'ultimo sparire."
    ],
    "ferito": [
     "{A} scivola sui propri ceci e finisce col sedere a terra: ora si siede solo sul cuscino."
    ]
   },
   "campione": {
    "ok": [
     "Il campione marcia pomposo sui ceci di {A}: spaccata, e chiede un medico per l'orgoglio.",
     "{A} lancia l'ultima manciata di ceci: il campione si mette a contarli e a sera sta ancora contando."
    ],
    "perde": [
     "Il campione raccoglie i ceci di {A}, li mette a bagno e ci fa il passato."
    ],
    "ferito": [
     "Un cece rimbalza dritto nel naso di {A}: per tutto il giorno ne parla con la voce nasale."
    ],
    "male": [
     "I ceci di {A} rotolano fin nelle stalle: tocca raccoglierli tutti, uno a uno, e i Giochi sono finiti."
    ]
   },
   "finale": [
    "L'ultimo cece rotola sotto il sandalo del rivale: capitombolo storico. L'arena acclama {A}.",
    "I ceci fanno scivolare l'ultimo rivale fino ai piedi dell'imperatore, che incorona {A}."
   ]
  },
  "Il Pettine d'Osso": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} pettina il ciuffo al gladiatore più vanitoso: resta a specchiarsi e blocca gli altri.",
     "{A} fa la riga in mezzo a un rivale col pettine: lui corre a farsi fare un ritratto."
    ],
    "perde": [
     "Un barbiere strappa il pettine a {A}: era il suo, e non vuole discutere."
    ],
    "ferito": [
     "{A} si pettina con troppa foga e il pettine resta tra i capelli: ora fa da fermaglio."
    ]
   },
   "campione": {
    "ok": [
     "{A} mostra il pettine: il campione, con la chioma spettinata, corre a sistemarsi e rimanda.",
     "Una passata del pettine di {A} e il campione si innamora della propria frangia."
    ],
    "perde": [
     "Il pettine di {A} si spezza sui riccioli duri del campione. Restano solo i denti."
    ],
    "ferito": [
     "Il campione ricambia e pettina {A} contropelo: la testa prude per ore."
    ],
    "male": [
     "Il campione non si pettina da anni e non comincia oggi: {A} va a pettinare i cavalli nelle stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale, pettinato da festa, non vuole rovinarsi il ciuffo e si ritira. {A} vince.",
    "L'ultimo rivale chiede il pettine di {A}: si specchia, si sistema e non esce più. Vittoria!"
   ]
  },
  "Il Campanellino": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} suona il campanellino: i gladiatori di casa corrono in mensa con il tovagliolo al collo.",
     "Al tintinnio di {A} un gatto dell'arena si presenta e fa inciampare il primo gladiatore."
    ],
    "perde": [
     "Il guardiano delle oche si prende il campanellino di {A}: serve per la sfilata dei polli."
    ],
    "ferito": [
     "{A} suona il campanellino troppo vicino all'orecchio: tutto il giorno si sente tin tin."
    ]
   },
   "campione": {
    "ok": [
     "Il campione crede che il tin tin di {A} sia la merenda e corre a cercare le polpette.",
     "{A} suona: il campione, addestrato a svegliarsi col campanellino, si stira e va a fare colazione."
    ],
    "perde": [
     "Il campione lega il campanellino di {A} al collo del proprio cane, che scappa suonando."
    ],
    "ferito": [
     "Il campanellino si impiglia nella tunica di {A}: ogni passo annuncia l'arrivo."
    ],
    "male": [
     "Le capre rispondono al tin tin in cinquanta: {A} le porta tutte nella stalla e ci resta."
    ]
   },
   "finale": [
    "Tin tin: il rivale crede sia il suo gatto scappato, corre a cercarlo e non torna. Vince {A}!",
    "{A} suona il campanellino: tutte le capre di Roma circondano il rivale, che si arrende."
   ]
  },
  "Il Bambolotto di Pezza": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Il gladiatore più grosso vede il bambolotto, gli trema il labbro e abbraccia {A} piangendo.",
     "{A} mostra il bambolotto: i gladiatori di casa lo cullano a turno e si scordano di combattere."
    ],
    "perde": [
     "Un gladiatore enorme chiede il bambolotto in adozione: {A} non ha il cuore di dire di no."
    ],
    "ferito": [
     "Il gladiatore commosso stritola {A} e il bambolotto in un abbraccio: viene il singhiozzo."
    ]
   },
   "campione": {
    "ok": [
     "Il campione ne aveva uno uguale da piccolo: vede il bambolotto di {A} e va a chiamare la mamma.",
     "{A} fa fare «ciao» al bambolotto: il campione risponde «ciao ciao» con la manina e perde il filo."
    ],
    "perde": [
     "Il campione si addormenta abbracciando il bambolotto di {A}: nessuno osa svegliarlo."
    ],
    "ferito": [
     "Il bambolotto perde un bottone e {A} si butta a cercarlo: ne esce con le ginocchia sbucciate."
    ],
    "male": [
     "Il bambolotto finisce nella paglia: {A} lo cerca stalla per stalla e i Giochi vanno avanti senza."
    ]
   },
   "finale": [
    "L'ultimo rivale scoppia in lacrime davanti al bambolotto e si arrende. L'arena piange e acclama {A}.",
    "{A} lancia in alto il bambolotto: l'ultimo rivale corre a prenderlo al volo fin fuori dal campo."
   ]
  },
  "La Corona d'Alloro Finta": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} si mette la corona: il primo gladiatore crede di vedere il vincitore e si inchina.",
     "Con la corona in testa {A} sfila salutando: i gladiatori, confusi, fanno la fila per l'autografo."
    ],
    "perde": [
     "Le foglie finte della corona di {A} cadono una a una: resta un cerchio di ferro."
    ],
    "ferito": [
     "La corona di {A} è troppo stretta: un segno sulla fronte e un bel mal di testa."
    ]
   },
   "campione": {
    "ok": [
     "Il campione vede l'alloro di {A}, crede che i Giochi siano già finiti e va a casa.",
     "{A} mette la corona in testa al campione: lui si crede già in pensione e va a godersela."
    ],
    "perde": [
     "Il campione morde la corona di {A} per provarla: carta. La accartoccia e la butta."
    ],
    "ferito": [
     "Un filo della corona finta si attorciglia a un ricciolo di {A}: a tirare fa male."
    ],
    "male": [
     "L'arbitro scopre che l'alloro è di carta: {A} paga la bugia spalando il fieno fino a sera."
    ]
   },
   "finale": [
    "L'imperatore guarda la corona finta, sbadiglia e la scambia per quella vera. {A} non obietta.",
    "{A} lancia la corona al vento, ricade sull'ultimo rivale che la riporta inchinandosi."
   ]
  },
  "Il Gomitolo di Lana": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} lancia il gomitolo: i gatti dell'arena si aggrovigliano tra i piedi dei gladiatori.",
     "Il filo di {A} fa un giro intorno alle caviglie di tre gladiatori: capitombolo a tre."
    ],
    "perde": [
     "La nonna di un tifoso chiede il gomitolo a {A} per un calzino e se lo porta via."
    ],
    "ferito": [
     "{A} si annoda nella lana come un pacco: si muove a piccoli salti."
    ]
   },
   "campione": {
    "ok": [
     "I leoni fiutano il gomitolo di {A}: invadono il campo e il campione sale su una colonna.",
     "{A} fa girare il filo intorno al campione, che si trova con le gambe unite come un bambino."
    ],
    "perde": [
     "Il campione ci fa un gilè con la lana di {A} e lo indossa. Caldo ma elegante."
    ],
    "ferito": [
     "Il filo si arrotola al pollice di {A}, che diventa viola come una melanzana."
    ],
    "male": [
     "Il gomitolo rotola fino alle stalle: i muli hanno freddo, e {A} si mette a fare calzini per tutti."
    ]
   },
   "finale": [
    "L'ultimo rivale avvolto come un salame di lana si arrende: {A} ha la corona.",
    "Il gomitolo di {A} finisce tra i leoni: il rivale, che teme i gattoni, scappa in tribuna."
   ]
  },
  "Il Mestolo Bucato": {
   "tag": "",
   "ingresso": {
    "ok": [
     "La spada del primo gladiatore entra nel buco del mestolo e resta lì: {A} gira il polso e gliela sfila.",
     "{A} fa colare brodo dal mestolo bucato sui gladiatori: scappano perché scotta e macchia."
    ],
    "perde": [
     "La cuoca strappa il mestolo a {A}: era quello per gli gnocchi."
    ],
    "ferito": [
     "{A} para un colpo col buco del mestolo: il colpo passa e fa cadere l'elmo sul naso."
    ]
   },
   "campione": {
    "ok": [
     "Il campione spia dal buco del mestolo di {A}, vede il mondo in miniatura e resta lì incantato.",
     "{A} fa da colino col mestolo: trattiene la sabbia e manda i sassolini nei sandali del campione."
    ],
    "perde": [
     "Il campione si mette il mestolo di {A} come occhiale da un occhio solo. Ora si sente elegante."
    ],
    "ferito": [
     "Il brodo caldo scende dal buco del mestolo sulla mano di {A}: ora soffia sul dito di continuo."
    ],
    "male": [
     "{A} sfida il campione a mangiare minestra, ma col mestolo bucato perde: va a lavare pentole in stalla."
    ]
   },
   "finale": [
    "L'ultimo rivale infila la spada nel buco del mestolo: non esce più. L'arena acclama {A} campione.",
    "{A} sgocciola minestra dal mestolo sulla sabbia: l'ultimo rivale scivola fino al cancello ed esce."
   ]
  },
  "Una Fila di Salsicce": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} lancia la fila di salsicce come un lazo: i gladiatori, affamati, ci si legano da soli.",
     "Le salsicce di {A} chiamano tutti i cani di Roma, che travolgono i gladiatori scodinzolando."
    ],
    "perde": [
     "Un cagnolino determinato strappa a {A} la prima salsiccia e scappa con tutta la fila."
    ],
    "ferito": [
     "{A} si arrotola nelle salsicce e finisce con la tunica profumata di grigliata per giorni."
    ]
   },
   "campione": {
    "ok": [
     "Il campione, senza colazione, vede le salsicce di {A} e si arrende in cambio di tre.",
     "{A} fa volare le salsicce e il cane del campione porta il padrone dietro al guinzaglio."
    ],
    "perde": [
     "Il campione si mette le salsicce di {A} al collo come una sciarpa e va a cena."
    ],
    "ferito": [
     "Un bulldog salta per la salsiccia e prende per sbaglio la tunica di {A}: orlo a brandelli."
    ],
    "male": [
     "I cani di corte seguono {A} fino alle stalle: là restano tutti, con la paletta in mano."
    ]
   },
   "finale": [
    "L'ultimo rivale segue le salsicce a naso in su e inciampa. {A} le alza come una coppa.",
    "Le salsicce si attorcigliano al collo dell'imperatore, che ride e dà a {A} corona e pranzo."
   ]
  },
  "Una Cipolla": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} taglia la cipolla: i gladiatori di casa scoppiano a piangere e si abbracciano.",
     "Il primo gladiatore in lacrime racconta a {A} della sua ex, e il resto della squadra ascolta."
    ],
    "perde": [
     "La cuoca del campo sequestra la cipolla a {A}: manca il soffritto."
    ],
    "ferito": [
     "La cipolla pizzica gli occhi di {A}: per un quarto d'ora si combatte a occhi chiusi."
    ]
   },
   "campione": {
    "ok": [
     "Il campione annusa la cipolla di {A}, pensa al padre e rimanda la sfida tra i singhiozzi.",
     "{A} porge una fetta: il campione lacrima, chiede un fazzoletto e va dalla mamma."
    ],
    "perde": [
     "Il campione morde la cipolla di {A} come una mela, ringrazia e butta la buccia."
    ],
    "ferito": [
     "Il succo di cipolla sulle mani di {A}: ogni carezza al naso è un pianto."
    ],
    "male": [
     "Il campione è raffreddato e la cipolla non la sente: {A} va a tagliare carote per quaranta cavalli."
    ]
   },
   "finale": [
    "L'ultimo rivale piange tanto che non vede dove va, esce dal campo e perde: vince {A}!",
    "{A} alza la cipolla: il rivale, per non piangere davanti a tutti, preferisce arrendersi."
   ]
  },
  "Il Formaggio Stagionato": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} scarta il formaggio: la puzza arriva al primo cancello e i gladiatori scappano dal secondo.",
     "{A} lancia il formaggio in discesa: la forma rotola e fa strike tra i gladiatori."
    ],
    "perde": [
     "Un topo grosso come un cane ruba il formaggio a {A} e se lo trascina nel buco."
    ],
    "ferito": [
     "{A} porta il formaggio sotto l'ascella tutta la mattina: ora nessuno si siede vicino."
    ]
   },
   "campione": {
    "ok": [
     "Il formaggio di {A} puzza tanto che il campione molla l'arma per tapparsi il naso e fugge.",
     "{A} fa rotolare il formaggio: il campione ci salta sopra come su una botte e finisce nella fontana."
    ],
    "perde": [
     "Il campione, gente di montagna, divora il formaggio di {A} in due bocconi e ringrazia."
    ],
    "ferito": [
     "La forma di formaggio torna indietro e passa sull'alluce di {A}: ora si cammina zoppicando."
    ],
    "male": [
     "L'arbitro dice che il formaggio puzza troppo per l'arena: {A} va a stagionarsi nelle stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale scappa dall'odore tra le risate: l'arena, a naso tappato, acclama {A} campione.",
    "Il formaggio di {A} rotola fuori dal cancello e l'ultimo rivale, ghiottissimo, lo insegue. Vittoria!"
   ]
  },
  "Lo Strofinaccio Bagnato": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "{A} rotea lo strofinaccio con aria da spogliatoio: la squadra di casa scappa a gambe levate.",
     "{A} schiocca lo strofinaccio: lo scudo del rivale scivola e lui resta lì a guardarlo."
    ],
    "perde": [
     "L'oste cerca lo straccio per asciugare i boccali: {A} glielo consegna senza fiatare."
    ],
    "ferito": [
     "Lo strofinaccio torna indietro e schiocca su {A}: ora ci si siede di lato."
    ]
   },
   "campione": {
    "ok": [
     "{A} strizza lo straccio sopra il campione, che non vuole bagnarsi e si rifugia dall'imperatrice.",
     "{A} schiocca lo straccio e il campione, memore dello spogliatoio, alza le braccia."
    ],
    "perde": [
     "Il campione annoda al collo lo strofinaccio di {A} per il caldo e non lo ridà."
    ],
    "ferito": [
     "{A} scivola sull'acqua che cola dallo straccio e fa la spaccata più dolorosa di Roma."
    ],
    "male": [
     "Il campione ha uno straccio più grosso e più bagnato: {A} finisce a lucidare le selle."
    ]
   },
   "finale": [
    "Uno schiocco così forte che l'ultimo rivale scatta verso casa senza voltarsi. {A} ha la corona.",
    "{A} sventola lo strofinaccio: il popolo lo imita coi fazzoletti e la festa esplode."
   ]
  },
  "L'Uovo Sodo": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} finge che l'uovo sia crudo e lo agita: i gladiatori fanno spazio per non sporcarsi.",
     "L'uovo di {A} rotola: il primo gladiatore fa il funambolo per non schiacciarlo."
    ],
    "perde": [
     "Un gladiatore affamato ingoia l'uovo di {A} in un boccone e si scusa a bocca piena."
    ],
    "ferito": [
     "{A} si siede per sbaglio sull'uovo: un quarto d'ora a togliere i gusci dalla tunica."
    ]
   },
   "campione": {
    "ok": [
     "{A} finge di lanciare l'uovo crudo: il campione, vanitoso, fugge per salvare il pettine.",
     "Il campione inciampa sull'uovo di {A}, che resiste benissimo. Lui no."
    ],
    "perde": [
     "Il campione sbuccia l'uovo di {A}, mette un pizzico di sale e lo mangia."
    ],
    "ferito": [
     "L'uovo rimbalza sul naso di {A}, che diventa rosso e tondo come un pomodorino."
    ],
    "male": [
     "Il campione scopre che l'uovo è sodo e manda {A} a contare le altre uova nel pollaio."
    ]
   },
   "finale": [
    "L'ultimo rivale scivola sul guscio e {A} vince senza fare altro. Gloria all'uovo!",
    "Il rivale crede che l'uovo sia crudo: si arrende pur di non sporcarsi l'elmo. Vince {A}!"
   ]
  },
  "Un Cetriolo": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} punta il cetriolo ai rivali: «Un pugnale verde!», urlano, e scappano tutti.",
     "{A} affetta il cetriolo e lo offre ai rivali sudati: si mettono le fette sugli occhi e riposano."
    ],
    "perde": [
     "Un gladiatore affamato morde il cetriolo di {A} in un colpo solo: resta il picciolo."
    ],
    "ferito": [
     "{A} stringe il cetriolo così forte che schizza via: ora ha il polso storto e tutto verde."
    ]
   },
   "campione": {
    "ok": [
     "Il campione mette il piede sul cetriolo di {A}, fa un volo da circo e rimanda per il mal di sedere.",
     "{A} usa il cetriolo come microfono e intervista il campione, che parla di sé fino a sera."
    ],
    "perde": [
     "Il campione, a dieta da un mese, divora il cetriolo di {A} e chiede pure il sale."
    ],
    "ferito": [
     "Il cetriolo scivola di mano e casca sul piede di {A}: alluce gonfio e pure verde."
    ],
    "male": [
     "Il cetriolo di {A} vola nel gelato dell'imperatore: punizione, pelare verdure nelle stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale scivola sul cetriolo e atterra ai piedi di {A}. Vittoria a base di verdura!",
    "{A} offre il cetriolo all'ultimo rivale, che odia la verdura e scappa dall'arena. Boato!"
   ]
  },
  "Il Tappo di Sughero": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} fa saltare il tappo: pop! I rivali credono sia un cannone e restano a terra fino a sera.",
     "Il tappo di sughero di {A} rimbalza sull'elmo del primo rivale, che grida all'assedio e scappa."
    ],
    "perde": [
     "Un bambino raccoglie il tappo di {A} e lo aggiunge alla sua collezione. Non lo ridà."
    ],
    "ferito": [
     "{A} stappa e ritappa per fare «pop» tutta la mattina: ora il pollice è gonfio come un fico."
    ]
   },
   "campione": {
    "ok": [
     "Pop! Il campione si butta a terra di paura e {A} fa merenda mentre lui controlla il cielo.",
     "{A} fa saltare il tappo dentro l'elmo del campione, che passa il giorno a scuoterlo per farlo uscire."
    ],
    "perde": [
     "Il campione pesta il tappo di sughero di {A} coi sandaloni: resta una briciola."
    ],
    "ferito": [
     "Il tappo rimbalza e finisce sul naso di {A}: ora è un naso a palla, rosso."
    ],
    "male": [
     "Pop: il tappo vola nel bicchiere dell'imperatore, che manda {A} a spalare nelle stalle."
    ]
   },
   "finale": [
    "Pop! L'ultimo rivale pensa a un tuono e scappa a chiudere le finestre. Vince {A}!",
    "Il tappo di {A} colpisce il gong: l'ultimo rivale crede sia finita e va a casa. Vittoria!"
   ]
  },
  "La Molletta da Bucato": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} mette la molletta sul naso del primo rivale: parla da paperino e i compagni ridono fino a cadere.",
     "La molletta di {A} appende due mantelli insieme: i due rivali si tirano a vicenda tutta la giornata."
    ],
    "perde": [
     "Una lavandaia in tribuna chiama a gran voce: la molletta di {A} le serve per le lenzuola."
    ],
    "ferito": [
     "La molletta scatta sull'indice di {A}, che per tutto il giorno indica le cose col mignolo."
    ]
   },
   "campione": {
    "ok": [
     "{A} appende la molletta ai baffi del campione, che corre dal barbiere e rimanda la sfida.",
     "{A} appende con la molletta il mantello del campione al suo elmo: non vede più e rimanda."
    ],
    "perde": [
     "La molletta di {A} stringe troppo: il campione se la strappa e la butta nel pozzo."
    ],
    "ferito": [
     "La molletta si attacca alla tunica di {A} proprio dietro: tutti ridono e nessuno avvisa."
    ],
    "male": [
     "La molletta di {A} finisce sul naso dell'imperatore, che parla da paperino: ora c'è da spalare."
    ]
   },
   "finale": [
    "Con la molletta sul naso l'ultimo rivale minaccia da paperino, si vergogna e si arrende. Vince {A}!",
    "{A} attacca la molletta al mantello dell'ultimo rivale, che resta appeso al cancello. Vittoria!"
   ]
  },
  "Il Sapone": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} lancia il sapone sulla sabbia: i rivali pattinano e finiscono insieme nel fossato vuoto.",
     "{A} insapona le spade dei rivali in fila: nessuna sta più in mano e giocano a rincorrerle."
    ],
    "perde": [
     "Un gladiatore pulito chiede il sapone a {A} e se lo porta nella vasca: mai più visto."
    ],
    "ferito": [
     "{A} mette il piede sul proprio sapone: atterraggio di sedere, ora si siede su due cuscini."
    ]
   },
   "campione": {
    "ok": [
     "Il sapone di {A} scivola sotto il campione, che fa un giro di valzer e rimanda.",
     "{A} passa il sapone sull'elsa del campione: la spada gli sfugge dalle mani fino in tribuna."
    ],
    "perde": [
     "Il sapone di {A} si scioglie tutto in una pozzanghera: resta solo una bolla."
    ],
    "ferito": [
     "Una bolla di sapone finisce nell'occhio di {A}, che ora fa l'occhiolino a chiunque passi."
    ],
    "male": [
     "Il sapone fa scivolare l'imperatore dal trono: {A} va a insaponare i maiali."
    ]
   },
   "finale": [
    "L'ultimo rivale scivola sul sapone fino fuori dal cancello, salutando. Vince {A}!",
    "Il sapone fa cadere all'ultimo rivale spada, scudo e orgoglio. L'arena acclama {A}!"
   ]
  },
  "Il Nastro per Capelli": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Durante i saluti {A} lega tra loro i sandali dei rivali col nastro: al via cadono a catena.",
     "{A} mette un nastro rosa sull'elmo del primo rivale: gli altri fanno la fila per averne uno."
    ],
    "perde": [
     "Una bambina in prima fila piange per il nastro: {A} glielo annoda nei codini."
    ],
    "ferito": [
     "{A} si lega il nastro troppo stretto in testa: ora gli occhi restano sempre stupiti."
    ]
   },
   "campione": {
    "ok": [
     "{A} fa un fiocco sul campione: si guarda allo specchio, si trova bellissimo e va a farsi fotografare.",
     "{A} fa dondolare il nastro davanti al campione: lui lo segue con gli occhi e si incanta."
    ],
    "perde": [
     "Il nastro di {A} si sfilaccia sui sandali enormi del campione: ne restano solo tanti filini."
    ],
    "ferito": [
     "Il nastro si aggroviglia ai capelli di {A}: ora c'è un nido pronto per le rondini."
    ],
    "male": [
     "Il nastro si impiglia tra la veste dell'imperatore e un carretto, che parte: {A} va alle stalle."
    ]
   },
   "finale": [
    "Un fiocco ai sandali dell'ultimo rivale: inciampa e si arrende in bellezza. Vince {A}!",
    "{A} regala il nastro all'ultimo rivale, che si commuove, abbraccia tutti e lascia i Giochi."
   ]
  },
  "La Candela": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} accende la candela in mezzo all'arena: i rivali abbassano la voce e vanno in punta di piedi.",
     "La cera calda della candela di {A} gocciola a terra: i rivali saltellano e restano indietro."
    ],
    "perde": [
     "Si alza un vento e spegne la candela di {A}: il custode del tempio se la prende."
    ],
    "ferito": [
     "{A} tiene la candela storta: la cera cola sulle dita, che ora sono tutte lisce e rigide."
    ]
   },
   "campione": {
    "ok": [
     "{A} soffia sulla candela e dice «esprimi un desiderio»: il campione ci pensa fino a domani.",
     "La candela di {A} gocciola cera sui sandali del campione, che resta incollato al suolo."
    ],
    "perde": [
     "Il campione soffia così forte che la candela di {A} vola oltre le mura."
    ],
    "ferito": [
     "La fiamma della candela si avvicina al ciuffo di {A}: ora sembra un cespuglio arricciato."
    ],
    "male": [
     "La candela affumica il baldacchino dell'imperatore: {A} finisce a ripulire le stalle."
    ]
   },
   "finale": [
    "Scende la sera e la candela ce l'ha solo {A}: l'ultimo rivale inciampa al buio e si arrende.",
    "{A} accende la candela come a una cena romantica: l'ultimo rivale, commosso, posa la spada."
   ]
  },
  "Un Calzino Spaiato": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} sventola il calzino spaiato e i gladiatori di casa scappano dall'odore.",
     "{A} mostra il calzino spaiato e i rivali, che hanno tutti un calzino solo, si mettono a cercare il compagno."
    ],
    "perde": [
     "Il lavandaio dell'arena vede il calzino di {A}: «È il mio!», e se lo porta via felice."
    ],
    "ferito": [
     "{A} annusa il calzino per prova: ora ha il naso tappato fino a domani."
    ]
   },
   "campione": {
    "ok": [
     "{A} lancia il calzino sull'elmo del campione: l'odore lo stende come un sacco di patate.",
     "Il campione vede il calzino di {A}: è il gemello del suo. Piange di gioia e rimanda."
    ],
    "perde": [
     "Il cane del campione prende il calzino di {A} e lo seppellisce in giardino. Non si ritrova più."
    ],
    "ferito": [
     "{A} infila il calzino come un guanto per duellare: ora la mano pizzica da matti."
    ],
    "male": [
     "Il calzino di {A} finisce nella minestra dell'imperatore: stasera cena in stalla, col secchio."
    ]
   },
   "finale": [
    "Il calzino passa sotto il naso all'ultimo rivale, che alza bandiera bianca. Vince {A}!",
    "{A} regala il calzino all'ultimo rivale, che corre a casa a rimettere insieme la coppia. Vittoria!"
   ]
  },
  "Il Rotolo di Spago": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} tende lo spago all'altezza delle caviglie: i rivali vengono avanti e cadono a domino.",
     "Lo spago di {A} gira intorno alle gambe dei rivali: partono insieme, finiscono in un mucchio."
    ],
    "perde": [
     "Un gatto dell'arena porta via il rotolo di spago di {A}, con il filo che si srotola dietro."
    ],
    "ferito": [
     "{A} si aggroviglia nel proprio spago: ora cammina a saltelli come un salame."
    ]
   },
   "campione": {
    "ok": [
     "Il campione avanza fiero: lo spago di {A} lo ferma alle caviglie e rovina tutta la posa.",
     "{A} annoda con lo spago i due sandali del campione, che parte e va giù: rimanda."
    ],
    "perde": [
     "Il campione spezza lo spago di {A} come uno spaghetto e ne restano solo pezzettini."
    ],
    "ferito": [
     "{A} tira lo spago con troppa forza: ora ha le dita come salsicce legate."
    ],
    "male": [
     "Lo spago di {A} fa volare la cena dell'imperatore: punizione, forcone e stalla."
    ]
   },
   "finale": [
    "Un giro di spago e l'ultimo rivale sta legato come un arrosto: chiede pietà. Vince {A}!",
    "L'ultimo rivale inciampa nello spago e rotola fuori dal cancello. L'arena acclama {A}!"
   ]
  },
  "La Conchiglia": {
   "tag": "",
   "ingresso": {
    "ok": [
     "Il primo rivale attacca, {A} gli porge la conchiglia: lui sente il mare e va in vacanza.",
     "{A} soffia nella conchiglia come in un corno: i rivali credono al diluvio e salgono sulle tribune."
    ],
    "perde": [
     "Un bambino in tribuna non ha mai visto il mare: {A} gli regala la conchiglia."
    ],
    "ferito": [
     "{A} tiene la conchiglia all'orecchio troppo a lungo: ora sente le onde anche nel silenzio."
    ]
   },
   "campione": {
    "ok": [
     "La conchiglia di {A} culla il campione col rumore del mare: russa in piedi, sfida rinviata.",
     "Il campione ascolta la conchiglia, sente la voce della mamma e corre a casa: {A} saluta."
    ],
    "perde": [
     "Il campione ci mette sopra il piede: la conchiglia di {A} fa crac e diventa sabbia."
    ],
    "ferito": [
     "Dalla conchiglia esce un granchio che pizzica {A}: l'orecchio ora sembra un peperone."
    ],
    "male": [
     "Il campione se ne va al mare con la conchiglia: l'arbitro grida al trucco e {A} spazza le stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale sente il mare, si toglie i sandali e va a farsi il bagno: vince {A}!",
    "{A} passa la conchiglia all'ultimo rivale: ne esce un granchio e lui scappa urlando. Vittoria!"
   ]
  },
  "Un Limone": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} spreme il limone in aria: i rivali fanno le smorfie e non vedono più dove vanno.",
     "Il profumo del limone di {A} fa venire voglia di pesce fritto: i rivali corrono al chiosco."
    ],
    "perde": [
     "Il friggitore in tribuna prende il limone di {A} per il calamaro. Spremuto e finito."
    ],
    "ferito": [
     "{A} si spreme il limone in bocca per coraggio: ora la faccia resta tutta strizzata."
    ]
   },
   "campione": {
    "ok": [
     "{A} spruzza limone sul campione, che passa mezza giornata a cercare un fazzoletto.",
     "{A} addenta il limone senza fare una smorfia: il campione, impressionato, si inchina e va."
    ],
    "perde": [
     "Il campione morde il limone di {A}, fa una smorfia e lo getta oltre le mura."
    ],
    "ferito": [
     "Un seme di limone si incastra tra i denti di {A}, che ora parla fischiando."
    ],
    "male": [
     "Il limone di {A} schizza in faccia all'imperatore, che fa una smorfia storica: forcone e stalla."
    ]
   },
   "finale": [
    "L'ultimo rivale lecca il limone per scommessa, fa la smorfia e rinuncia. Vince {A}!",
    "{A} spreme tutto il limone in bocca all'ultimo rivale, che corre fuori a cercare acqua. Vittoria!"
   ]
  },
  "Il Dado Truccato": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} propone una partita a dadi ai rivali: esce sempre sei e restano tutti scalzi.",
     "{A} tira sei tre volte col dado truccato: i rivali si danno la colpa e litigano tra loro."
    ],
    "perde": [
     "Un arbitro con la lente scopre il dado truccato di {A} e se lo mette in tasca."
    ],
    "ferito": [
     "{A} tira il dado così tante volte che il polso si blocca: ora la mano resta a forma di bicchiere."
    ]
   },
   "campione": {
    "ok": [
     "Il campione perde a dadi con {A} anche l'elmo e la cintura: va a casa a cambiarsi.",
     "{A} fa uscire sempre sei: il campione vuole la rivincita e continua a tirare fino a notte."
    ],
    "perde": [
     "Il campione, furioso, lancia il dado truccato di {A} così lontano che finisce oltre le mura."
    ],
    "ferito": [
     "Il campione rovescia il tavolo e il dado rimbalza sul sopracciglio di {A}: che bernoccolino!"
    ],
    "male": [
     "Il dado fa sei anche contro l'imperatore, che perde la toga: {A} paga il conto spalando le stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale scommette l'uscita su un tiro di dado: esce sei, ciao ciao. Vince {A}!",
    "{A} vince al dado i sandali dell'ultimo rivale, che sulla sabbia rovente saltella fuori. Boato!"
   ]
  },
  "La Cannuccia": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} soffia palline di carta dalla cannuccia: i rivali si girano litigando su chi è stato.",
     "Una pallina bagnata dalla cannuccia di {A} fa centro sull'elmo: il rivale scappa schifato."
    ],
    "perde": [
     "Un bambino in tribuna ha la bibita senza cannuccia: {A} gli cede la sua."
    ],
    "ferito": [
     "{A} soffia troppo nella cannuccia: ora la testa gira come una trottola."
    ]
   },
   "campione": {
    "ok": [
     "{A} centra il campione con una pallina di carta: lui cerca il colpevole in tribuna fino a sera.",
     "{A} soffia con la cannuccia nell'orecchio del campione, che ride e non riesce più a combattere."
    ],
    "perde": [
     "Il campione scambia la cannuccia di {A} per un filo di paglia e se la mastica tutto il giorno."
    ],
    "ferito": [
     "{A} aspira invece di soffiare, manda giù la pallina di carta e tossisce fino a sera."
    ],
    "male": [
     "La pallina bagnata finisce nella corona dell'imperatore: {A} va a riempire secchi nelle stalle."
    ]
   },
   "finale": [
    "Una raffica di palline dalla cannuccia: l'ultimo rivale scappa in tribuna. Vince {A}!",
    "Con la cannuccia {A} si beve l'acqua dell'ultimo rivale, che senza un goccio si arrende."
   ]
  },
  "Il Fischietto Stonato": {
   "tag": "r",
   "ingresso": {
    "ok": [
     "{A} fischia e i rivali, pronti a caricare, si bloccano: credono che sia l'arbitro.",
     "Il fischietto di {A} stona tanto che i rivali si tappano le orecchie e lasciano cadere le armi."
    ],
    "perde": [
     "L'arbitro vero, offeso, toglie il fischietto a {A}: qui fischia solo lui."
    ],
    "ferito": [
     "{A} fischia troppo forte e gli si gonfiano le guance: ora sembra un criceto."
    ]
   },
   "campione": {
    "ok": [
     "Il campione carica, {A} fischia il fuorigioco: lui protesta un'ora e si scorda di combattere.",
     "{A} fischia la pausa merenda: il campione corre al panino e non torna più fino a domani."
    ],
    "perde": [
     "Il campione si tappa le orecchie e pesta il fischietto di {A}: esce l'ultimo «pìì» e basta."
    ],
    "ferito": [
     "{A} fischia senza sosta contro il campione: alla fine dalla bocca esce solo un sibilo."
    ],
    "male": [
     "{A} fischia mentre parla l'imperatore: silenzio in tribuna, poi due guardie e un forcone."
    ]
   },
   "finale": [
    "Un fischio stonatissimo: l'ultimo rivale crede la partita finita e saluta. Vince {A}!",
    "{A} fischia tre volte, come allo stadio: l'ultimo rivale esce dal campo. Fine dei Giochi!"
   ]
  },
  "L'Aquilone": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} fa volare l'aquilone: i rivali guardano in su e si scontrano tutti in mezzo.",
     "L'aquilone di {A} fa ombra ai rivali accaldati, che si siedono sotto a godersela."
    ],
    "perde": [
     "Una raffica si porta via l'aquilone di {A}: vola sul tetto del tempio e resta lì."
    ],
    "ferito": [
     "{A} guarda troppo a lungo l'aquilone: ora il collo resta piegato all'insù."
    ]
   },
   "campione": {
    "ok": [
     "Il campione fissa l'aquilone di {A}, fa un passo indietro di troppo e finisce nel cespuglio.",
     "{A} passa il filo al campione, che si innamora dell'aquilone e non combatte più."
    ],
    "perde": [
     "Un colpo di vento strappa il filo: l'aquilone di {A} se ne va oltre le mura."
    ],
    "ferito": [
     "L'aquilone trascina {A} in giro per l'arena: ora ha le ginocchia sbucciate."
    ],
    "male": [
     "L'aquilone di {A} copre la vista all'imperatore, che ordina: subito a pulire le stalle!"
    ]
   },
   "finale": [
    "L'ultimo rivale guarda l'aquilone, inciampa e non si rialza per la figuraccia. Vince {A}!",
    "Il vento gonfia l'aquilone, che porta l'ultimo rivale, aggrappato, oltre il muro. Vince {A}!"
   ]
  },
  "Un Cubetto di Ghiaccio": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} infila il cubetto di ghiaccio nel collo del primo rivale, che balla il twist e molla la spada.",
     "Il cubetto di {A} passa di schiena in schiena: tutta la fila dei rivali salta come sulle molle."
    ],
    "perde": [
     "È mezzogiorno: il cubetto di ghiaccio di {A} si scioglie in mano prima ancora di muoversi."
    ],
    "ferito": [
     "{A} stringe il cubetto di ghiaccio per caricarlo: ora le dita sono blu e restano rigide."
    ]
   },
   "campione": {
    "ok": [
     "{A} mette il cubetto sulla fronte del campione: gli si gela il pensiero e scorda la sfida.",
     "{A} porge il cubetto al campione accaldato: che sollievo, si siede all'ombra a godersela."
    ],
    "perde": [
     "Il campione ha la fronte bollente: il cubetto di {A} si scioglie in un attimo, resta una pozza."
    ],
    "ferito": [
     "{A} tiene il cubetto in bocca per non farlo sciogliere: ora la lingua è un ghiacciolo."
    ],
    "male": [
     "Il cubetto finisce nella coppa dell'imperatore, che strilla: {A} va a fare aria ai cavalli."
    ]
   },
   "finale": [
    "L'ultimo rivale saltella col ghiaccio nella schiena fino al cancello. Vince {A}!",
    "{A} fa scivolare il cubetto sulla sabbia: l'ultimo rivale pattina fuori dai Giochi. Boato!"
   ]
  },
  "Il Pennello Spelacchiato": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} disegna baffi al primo rivale: i compagni ridono e nessuno si prende più sul serio.",
     "Il pennello di {A} fa il solletico sotto le ascelle della prima fila: si piegano tutti."
    ],
    "perde": [
     "Gli ultimi tre peli del pennello di {A} si staccano: resta un manico da buttare."
    ],
    "ferito": [
     "{A} si gratta il naso col pennello: per tutto il giorno ha la punta verde."
    ]
   },
   "campione": {
    "ok": [
     "{A} dipinge un fiore sulla corazza del campione, che per non sporcarlo rimanda la sfida.",
     "Il pennello di {A} fa il solletico al campione, che ride fino a sedersi per terra e rimanda."
    ],
    "perde": [
     "Il campione spezza il pennello spelacchiato di {A} come uno stecchino."
    ],
    "ferito": [
     "{A} mastica il pennello mentre pensa: ora ha peli tra i denti."
    ],
    "male": [
     "Il pennello di {A} dipinge un baffo all'imperatore: la punizione è imbiancare le stalle."
    ]
   },
   "finale": [
    "L'ultimo rivale si vergogna dei baffi disegnati e lascia i Giochi. Vince {A}!",
    "{A} fa il solletico all'ultimo rivale col pennello finché non alza le mani: trionfo!"
   ]
  },
  "Il Bigliettino d'Amore": {
   "tag": "",
   "ingresso": {
    "ok": [
     "{A} porge un bigliettino d'amore al primo rivale, che arrossisce fino ai sandali e scappa.",
     "{A} legge il bigliettino ad alta voce: i gladiatori di casa sospirano e posano le armi."
    ],
    "perde": [
     "Il piccione postino si porta via il bigliettino di {A}: era già in ritardo di tre giorni."
    ],
    "ferito": [
     "{A} scrive il bigliettino troppo in fretta: ora ha un crampo e la mano a uncino."
    ]
   },
   "campione": {
    "ok": [
     "{A} consegna il bigliettino al campione, che arrossisce e corre a cercare chi l'ha scritto.",
     "Il campione legge il bigliettino di {A}: «Sei il mio eroe». Si scioglie e rimanda la sfida."
    ],
    "perde": [
     "La moglie del campione confisca il bigliettino di {A}: ora ne devono parlare a casa."
    ],
    "ferito": [
     "{A} scivola mentre porge il bigliettino al campione: ginocchia sbucciate come da piccoli."
    ],
    "male": [
     "L'imperatrice legge il bigliettino di {A}: l'imperatore, geloso, ha già pronti scopa e stalla."
    ]
   },
   "finale": [
    "L'ultimo rivale legge il bigliettino e lascia l'arena per cercare il suo amore. Vince {A}!",
    "{A} legge il bigliettino: l'ultimo rivale scoppia a piangere e ammette la sconfitta. Vittoria!"
   ]
  },
  "Lo Scudo di Achille": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone ruggisce, poi vede i disegni sullo scudo di Achille e si siede: {A} gli spiega le figure. ¦ Alla terza mucca è già commosso.",
     "Sullo scudo di Achille c'è scolpito un leone bellissimo: quello vero va in posa accanto e scorda {A}."
    ],
    "perde": [
     "Un pittore vede i leoni incantati dallo scudo di Achille, lo porta al museo e saluta {A}. ¦ Si guarda ma non si tocca."
    ],
    "ferito": [
     "I leoni vogliono vedere lo scudo di Achille da ogni lato: {A} lo gira per un'ora e ora ha il torcicollo."
    ],
    "male": [
     "Guardando i disegni dello scudo di Achille, {A} entra nel recinto sbagliato: è la stalla, forcone incluso."
    ]
   },
   "navale": {
    "ok": [
     "Una nave nemica frena di colpo per non graffiare i disegni d'oro sullo scudo di Achille: {A} passa.",
     "I rivali vedono la tempesta dipinta sullo scudo di Achille, virano spaventati e {A} non si bagna."
    ],
    "perde": [
     "Un'ondata sfila lo scudo di Achille dal braccio di {A}: affonda, e i pesci aprono subito una mostra."
    ],
    "ferito": [
     "Per non bagnare lo scudo di Achille, {A} lo regge in alto tutta la battaglia: braccia molli come spaghetti."
    ],
    "male": [
     "{A} lucida lo scudo di Achille mentre la barca affonda: ora nelle stalle ci sono i cavalli da lucidare."
    ]
   }
  },
  "L'Armatura del Generale": {
   "tag": "r",
   "leoni": {
    "ok": [
     "I leoni caricano, {A} batte sull'armatura: le medaglie suonano la ritirata e loro obbediscono. ¦ Sono ben addestrati.",
     "Sole a picco: l'armatura lucida abbaglia le belve, che girano alla cieca mentre {A} si sposta di lato."
    ],
    "perde": [
     "Un vecchio generale riconosce la sua armatura, la reclama con la ricevuta e {A} deve restituirla."
    ],
    "ferito": [
     "Sotto i leoni l'armatura pesa: {A} resta in piedi, ma cammina come un armadio con il mal di schiena."
    ],
    "male": [
     "Le medaglie dell'armatura tintinnano e i leoni trovano {A}, che salta il muro: squalifica e stalle."
    ]
   },
   "navale": {
    "ok": [
     "La nave nemica vede l'armatura lucida a prua, crede arrivi un generale e saluta: {A} passa tra gli onori.",
     "Le medaglie scintillano così tanto che i rivali remano a occhi chiusi e mancano {A} di parecchio."
    ],
    "perde": [
     "Per non colare a picco {A} si toglie l'armatura, che va giù con tutte le medaglie. ¦ Al mare, con onore."
    ],
    "ferito": [
     "Il sole scalda l'armatura del generale come una padella: {A} fuma dalle spalle fino a sera."
    ],
    "male": [
     "L'armatura pesa più della barca: si affonda insieme, e il regolamento manda {A} a spalare letame."
    ]
   }
  },
  "Il Cavallo di Troia Tascabile": {
   "tag": "",
   "leoni": {
    "ok": [
     "Ruggiti vicini: {A} si infila nel cavallo di legno e il branco, credendolo un giocattolo, passa oltre.",
     "Dal finestrino del cavallo di legno {A} lancia due salsicce: il branco scorda la caccia."
    ],
    "perde": [
     "Un bambino sugli spalti vuole il cavallino di Troia: l'imperatore ordina di consegnarglielo, e {A} esegue."
    ],
    "ferito": [
     "Il cavallo è tascabile davvero: {A} ci sta a metà e ne esce con le ginocchia al mento."
    ],
    "male": [
     "Il cavallo di legno passa per una mascotte e finisce in scuderia: {A}, lì dentro, fa il turno della biada."
    ]
   },
   "navale": {
    "ok": [
     "La nave cola a picco, il cavallo di legno galleggia: {A} lo cavalca come un puledro fino al traguardo.",
     "I rivali issano a bordo il cavallino come un regalo: sbuca {A}, urla «sorpresa!» e loro si tuffano."
    ],
    "perde": [
     "Il cavallo di Troia beve dal portello e va a fondo: {A} esce in tempo e gli fa il saluto militare."
    ],
    "ferito": [
     "Nel cavallo di legno si beccheggia: {A} scende verde come un'oliva e barcolla."
    ],
    "male": [
     "Il cavallo si arena sulla sabbia delle stalle: i cavalli veri lo annusano e {A} deve strigliarli tutti."
    ]
   }
  },
  "La Testuggine della Legione": {
   "tag": "",
   "leoni": {
    "ok": [
     "Dieci scudi si chiudono intorno a {A}: la testuggine avanza e i leoni, scambiandola per un tram, si spostano.",
     "I leoni bussano sugli scudi e da dentro dieci voci gridano «Al completo!». {A} è lì in mezzo, al sicuro."
    ],
    "perde": [
     "Mezzogiorno: la testuggine della legione va a pranzo e non torna più. {A} resta senza tetto."
    ],
    "ferito": [
     "Nella testuggine sono in undici e c'è posto per dieci: {A} esce con la forma di uno scudo sulla guancia."
    ],
    "male": [
     "La testuggine marcia a sinistra, {A} va a destra e inciampa sui leoni: la scopa delle stalle è già pronta."
    ]
   },
   "navale": {
    "ok": [
     "La testuggine si capovolge sull'acqua e diventa un isolotto di scudi: {A} ci sta sopra senza una goccia.",
     "Arrivano gli speroni: la testuggine si chiude, le barche rimbalzano e {A} dentro mangia un panino."
    ],
    "perde": [
     "I dieci legionari della testuggine soffrono il mal di mare: salutano {A} e tornano a riva a nuoto."
    ],
    "ferito": [
     "Dentro la testuggine si rema tutti a tempo tranne {A}: a fine battaglia un remo è incastrato nell'elmo."
    ],
    "male": [
     "La testuggine va tutta a poppa, la barca si impenna e affonda: a {A} tocca pulire le stalle. ¦ Colpa di tutti."
    ]
   }
  },
  "L'Armatura a Scaglie di Drago": {
   "tag": "r",
   "leoni": {
    "ok": [
     "Il leone più grosso vede le scaglie di drago, fa un inchino e accompagna {A} fuori dalla mischia.",
     "Basta un passo: l'armatura a scaglie scricchiola come un drago che si sveglia e i leoni fanno largo a {A}."
    ],
    "perde": [
     "Un mercante offre denaro per le scaglie e stacca tutta l'armatura, pezzo a pezzo: {A} resta in tunica."
    ],
    "ferito": [
     "Le scaglie dell'armatura fanno cigolare ogni gesto: {A} ora cammina a scatti come un cancello."
    ],
    "male": [
     "Il leone lecca l'armatura, scopre che il drago è vernice e insegue {A} fino alle stalle, dove si resta."
    ]
   },
   "navale": {
    "ok": [
     "Un rematore vede le scaglie di drago e urla «mostro!»: le barche cambiano rotta e {A} passa in pace.",
     "Le scaglie fanno scorrere l'acqua via: {A} attraversa la tempesta di schizzi con la tunica secca."
    ],
    "perde": [
     "L'armatura a scaglie viene presa per un vero drago marino: la portano allo zoo, e {A} ne resta senza."
    ],
    "ferito": [
     "Le scaglie dell'armatura si impigliano in una rete: {A} si libera e zoppica come un granchio."
    ],
    "male": [
     "L'armatura a scaglie fa acqua da ogni squama: {A} affonda piano e va a strigliare i muli."
    ]
   }
  },
  "La Torre d'Assedio con le Ruote": {
   "tag": "r",
   "leoni": {
    "ok": [
     "Dalla cima della torre il branco sembra una cucciolata: {A} lancia un gomitolo e li guarda giocare.",
     "La torre cigola come una porta di cantina: le belve scappano dal rumore e {A} saluta dall'alto."
    ],
    "perde": [
     "Una ruota si stacca, la torre si inclina e va a fare il faro al porto. {A} scende dalla scaletta."
    ],
    "ferito": [
     "{A} scende dalla torre per la scala a pioli, salta un gradino e adesso cammina a paperella."
    ],
    "male": [
     "La torre rotola giù dal pendio e sfonda il fienile: {A} paga il danno con una settimana di letame."
    ]
   },
   "navale": {
    "ok": [
     "Su due scafi la torre guarda tutti dall'alto: {A} vede ogni sperone e sposta i remi in tempo.",
     "La torre sporge sopra la nave nemica: {A} fa piovere coriandoli e l'equipaggio, confuso, si ferma."
    ],
    "perde": [
     "Una ruota si stacca e la torre rotola in acqua da sola: {A} salta giù in tempo e la guarda andare."
    ],
    "ferito": [
     "In cima alla torre ogni onda si sente il doppio: {A} ha il mal di mare da primato."
    ],
    "male": [
     "Le ruote rotolano dal ponte, la torre si porta via la barca e {A} finisce a spalare accanto ai buoi."
    ]
   }
  },
  "Il Mantello di Pelle di Leone": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone annusa il mantello di pelle di leone, crede di vedere sua zia e porta a {A} un osso in regalo.",
     "{A} fa «roar» sotto il mantello di pelle di leone: il leone pensa che il turno sia coperto e rincasa."
    ],
    "perde": [
     "Le tarme aspettavano da anni: il mantello di pelle di leone diventa un colino e {A} lo lascia lì."
    ],
    "ferito": [
     "Una leonessa saluta il mantello di pelle di leone con una leccata: a {A} restano i capelli tutti ritti."
    ],
    "male": [
     "Per i leoni il mantello di pelle di leone è un cugino: lo tengono a pranzo, {A} fa tardi e va a spalare."
    ]
   },
   "navale": {
    "ok": [
     "Il mantello di pelle di leone fa da vela: la barca di {A} sfila davanti a tutti senza uno spruzzo.",
     "I rivali vedono un leone a prua: è {A} sotto il mantello. Virano tutti e fanno il giro lungo."
    ],
    "perde": [
     "Zuppo, il mantello di pelle di leone pesa come un bue: {A} lo cede ai pesci per non affondare."
    ],
    "ferito": [
     "Il mantello di leone zuppo si asciuga al sole e si arriccia: a {A} resta un ricciolo ostinato in fronte."
    ],
    "male": [
     "Il mantello di leone spaventa i rematori di {A}, che saltano giù: senza ciurma si finisce alle stalle."
    ]
   }
  },
  "La Corazza d'Oro dell'Imperatore": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone allunga la zampa, poi legge «proprietà imperiale» sulla corazza e la ritira: {A} saluta.",
     "Chi graffia la corazza d'oro paga: il domatore richiama subito le belve e {A} passa."
    ],
    "perde": [
     "L'imperatore rivuole la sua corazza d'oro per la cena: due guardie la sfilano a {A} davanti a tutti."
    ],
    "ferito": [
     "{A} si guarda nella corazza d'oro, si acceca da sé e sbatte contro il palo: vede stelline."
    ],
    "male": [
     "Un graffio sulla corazza! L'imperatore si infuria e condanna {A} a lucidare cavalli nelle stalle."
    ]
   },
   "navale": {
    "ok": [
     "Guai a graffiare l'oro dell'imperatore: i timonieri rivali fanno manovra lontano da {A}.",
     "La corazza d'oro acceca i rematori nemici, che sbandano: {A} fila dritto a prua."
    ],
    "perde": [
     "La corazza d'oro affonda subito: {A} la sfila appena in tempo e la saluta con la mano."
    ],
    "ferito": [
     "Il peso della corazza d'oro piega {A} in avanti: per tutta la giornata guarda i propri sandali."
    ],
    "male": [
     "La corazza d'oro porta {A} sul fondo: il ripescaggio si paga spazzando le stalle dell'imperatore."
    ]
   }
  },
  "Lo Scudo a Specchio": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone vede un altro leone nello scudo a specchio, lo invita a pranzo e si scorda di {A}.",
     "Il sole rimbalza dallo specchio dritto negli occhi delle belve: {A} passa mentre cercano gli occhiali."
    ],
    "perde": [
     "La leonessa si innamora del proprio riflesso e si porta via lo scudo a specchio: {A} glielo lascia."
    ],
    "ferito": [
     "{A} si sistema i capelli nello scudo a specchio e sbatte contro il palo: un bernoccolo lucente."
    ],
    "male": [
     "Il leone allo specchio si vede brutto e se la prende: {A} fugge e trova rifugio tra i somari."
    ]
   },
   "navale": {
    "ok": [
     "{A} manda il riflesso dello scudo nell'occhio del timoniere nemico, che sbaglia rotta di un miglio.",
     "I rivali vedono la propria nave nello specchio, pensano sia una seconda flotta e {A} scivola via."
    ],
    "perde": [
     "Lo scudo a specchio scivola in acqua: ora ci si guardano i pesci e {A} non ha cuore di disturbarli."
    ],
    "ferito": [
     "Il sole riflesso sullo scudo scotta: {A} ha il naso rosso come un pomodoro."
    ],
    "male": [
     "Il riflesso acceca anche i compagni, la nave si schianta sul molo e {A} paga spazzando il paddock."
    ]
   }
  },
  "La Gabbia da Domatore": {
   "tag": "",
   "leoni": {
    "ok": [
     "Dalla gabbia da domatore, {A} fa ciao ai leoni: girano due volte, poi si annoiano e tornano a casa.",
     "I leoni spingono la gabbia da domatore come una carrozzina: {A} fa il giro dell'arena e saluta le zie."
    ],
    "perde": [
     "I leoni trovano la porta della gabbia aperta, entrano e si sistemano: ormai è casa loro, e {A} trasloca."
    ],
    "ferito": [
     "{A} infila la testa tra le sbarre della gabbia da domatore per vedere meglio: esce con le orecchie rosse."
    ],
    "male": [
     "{A} chiude la gabbia e butta via la chiave: il fabbro arriva a giochi finiti, e resta solo da spalare."
    ]
   },
   "navale": {
    "ok": [
     "Su due botti vuote la gabbia da domatore galleggia: gli speroni rimbalzano sulle sbarre e {A} ride.",
     "Quando le barche arrivano, {A} chiude la gabbia da domatore: nessuno ha la chiave, quindi nessuno entra."
    ],
    "perde": [
     "La gabbia da domatore è di ferro e va a fondo: {A} esce in tempo e la saluta con la manina."
    ],
    "ferito": [
     "La gabbia sbatte su ogni barca come un campanaccio: {A} scende con le orecchie che suonano ancora."
    ],
    "male": [
     "La gabbia da domatore pesa tanto che la barca di {A} affonda: il danno si ripaga spalando nelle stalle."
    ]
   }
  },
  "Il Carro Blindato": {
   "tag": "r",
   "leoni": {
    "ok": [
     "Dalle feritoie del carro {A} lancia polpette: i leoni fanno la fila come alla finestrella del panino.",
     "Il carro ha poco sterzo e va sempre dritto: il branco si scansa e {A} fa il giro d'onore."
    ],
    "perde": [
     "Il carro blindato prende la discesa, sfonda il cancello e va per conto suo. {A} salta giù in tempo."
    ],
    "ferito": [
     "Buche sulla pista: {A} dentro il carro picchia il gomito a ogni sobbalzo e ora lo tiene alto."
    ],
    "male": [
     "Senza sterzo il carro finisce nel fienile: la porta non si apre più e {A} riceve un rastrello."
    ]
   },
   "navale": {
    "ok": [
     "Sulle tavole di due barche il carro fa da fortino: {A} guarda la battaglia dalla feritoia.",
     "Speronata in vista: il carro fa da zavorra e la nave di {A} non si muove di un dito."
    ],
    "perde": [
     "Il carro rotola in acqua come un sasso: {A} scende al volo e il carro resta ai granchi."
    ],
    "ferito": [
     "Onda dentro le feritoie del carro: {A} ne esce con l'acqua nelle orecchie e sente ovattato."
    ],
    "male": [
     "Il carro fa affondare la nave amica: il capitano presenta il conto e {A} paga lavando asini."
    ]
   }
  },
  "La Zattera Corazzata": {
   "tag": "",
   "leoni": {
    "ok": [
     "Sulla sabbia la zattera fa da muretto: {A} ci si siede dietro e aspetta che il branco si annoi.",
     "{A} spinge la zattera come uno slittino e passa in mezzo alle belve, più veloce del pensiero."
    ],
    "perde": [
     "Trascinata sulla sabbia, la zattera perde un tronco al metro: di lei restano due chiodi per {A}."
    ],
    "ferito": [
     "Spingere la zattera sulla sabbia è un lavoraccio: {A} ha la schiena a fisarmonica."
    ],
    "male": [
     "La zattera sulla sabbia non si muove di un dito: {A} lascia perdere e va a portare il fieno."
    ]
   },
   "navale": {
    "ok": [
     "La zattera corazzata è fatta per questo: {A} la guida tra le navi come una papera in uno stagno.",
     "Speronata sulla zattera: la nave nemica si rompe il naso e {A} non versa una goccia dal bicchiere."
    ],
    "perde": [
     "La corazza della zattera pesa: affonda un pezzo alla volta, {A} salta su un barile vicino."
    ],
    "ferito": [
     "La zattera dondola senza sosta: {A} scende e cammina come un marinaio dopo un anno di mare."
    ],
    "male": [
     "La zattera si incastra nel canale di scolo delle stalle: visto che è già lì, {A} pulisce."
    ]
   }
  },
  "Lo Scudo di Capitan America": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} lancia lo scudo di Capitan America, che torna sempre: i leoni lo rincorrono tutto il giorno.",
     "Il leone conta i giri dello scudo di Capitan America, arriva a dodici e si addormenta davanti a {A}."
    ],
    "perde": [
     "Lo scudo di Capitan America rimbalza sui gradoni, esce dall'arena e non torna: {A} aspetta ancora."
    ],
    "ferito": [
     "Lo scudo di Capitan America torna troppo in fretta: {A} para col naso e ora parla col naso chiuso."
    ],
    "male": [
     "Lo scudo rimbalza su tutto e centra il secchio dell'arbitro: {A} paga i danni spalando nelle stalle."
    ]
   },
   "navale": {
    "ok": [
     "Con un solo lancio lo scudo di Capitan America taglia le funi di tre vele, torna e {A} non si bagna.",
     "Lo scudo di Capitan America saltella sull'acqua tutto intorno a {A}: ogni nave che arriva cambia rotta."
    ],
    "perde": [
     "Lo scudo rimbalza sull'onda, poi sull'onda dopo, e sparisce all'orizzonte. {A} fa ciao."
    ],
    "ferito": [
     "Per riprendere lo scudo al volo {A} fa un tuffo storto: mal di schiena e un'alga in testa."
    ],
    "male": [
     "{A} si scansa dallo scudo che torna e quello buca la barca: per ripagarla, si strigliano cavalli."
    ]
   }
  },
  "L'Elmo del Dio della Guerra": {
   "tag": "r",
   "leoni": {
    "ok": [
     "{A} urla «Seduti!» dentro l'elmo: la voce rimbomba così tanto che tutto il branco si accuccia.",
     "I leoni vedono la cresta altissima, pensano sia il capobranco e portano a {A} la fetta migliore."
    ],
    "perde": [
     "La cresta dell'elmo si aggancia al tendone e resta lì appesa: {A} saluta a capo nudo."
    ],
    "ferito": [
     "{A} parla dentro l'elmo e la sua stessa voce fa eco: ora ha un ronzio che non se ne va."
    ],
    "male": [
     "L'elmo rimbomba e sveglia tutti i leoni: {A} scappa nelle stalle e ci resta a strigliare."
    ]
   },
   "navale": {
    "ok": [
     "{A} grida «virare!» dentro l'elmo: obbediscono anche le navi nemiche e la sua non la tocca nessuno.",
     "La cresta dell'elmo fa da bandiera: {A} raduna i compagni e la flotta amica fa muro."
    ],
    "perde": [
     "Il vento prende la cresta e l'elmo vola via come un cappello, giù fra le onde: {A} si pettina."
    ],
    "ferito": [
     "A furia di rimbombare nell'elmo, {A} perde la voce e fino a sera può solo gesticolare."
    ],
    "male": [
     "La cresta dell'elmo si incastra sotto il ponte: a sganciare {A} arriva lo stalliere, con una scopa."
    ]
   }
  },
  "La Palizzata Pieghevole": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il branco arriva di corsa: {A} apre la palizzata in un attimo e i leoni frenano a un pelo dai pali.",
     "{A} chiude il leone in un cerchio di palizzata: lì dentro non ha niente da fare e si addormenta."
    ],
    "perde": [
     "La palizzata si richiude da sola, diventa un pacchetto e rotola in un tombino davanti a {A}."
    ],
    "ferito": [
     "{A} apre la palizzata troppo in fretta e si pizzica il dito: il pollice pare una melanzana."
    ],
    "male": [
     "La palizzata si chiude intorno a {A} come un pacco: un facchino consegna il tutto alle stalle."
    ]
   },
   "navale": {
    "ok": [
     "{A} apre la palizzata lungo il bordo della barca: gli spruzzi si fermano lì e il tè resta asciutto.",
     "{A} spalanca la palizzata davanti al rostro nemico: si pianta tra i pali e la nave resta bloccata."
    ],
    "perde": [
     "Un'onda porta via la palizzata a pezzi: {A} raccoglie un solo palo, buono come stuzzicadenti."
    ],
    "ferito": [
     "{A} si siede un attimo sulla palizzata pieghevole: una stecca pizzica e il sedere protesta."
    ],
    "male": [
     "La palizzata si ripiega sull'albero, la vela cade addosso a {A} e la punizione è lavare le selle."
    ]
   }
  },
  "La Rete Elastica Gigante": {
   "tag": "r",
   "leoni": {
    "ok": [
     "Un leone si lancia contro {A}, sbatte nella rete elastica gigante e torna al punto di partenza. ¦ Vuole rifarlo.",
     "I leoni scoprono che sulla rete elastica gigante si salta: si scordano di {A} e fanno le capriole."
    ],
    "perde": [
     "I leoni saltano così tanto sulla rete elastica che la bucano: {A} raccoglie solo un elastico molle."
    ],
    "ferito": [
     "Per provare la rete elastica {A} fa un salto solo, rimbalza fino ai piccioni e scende con un sandalo in meno."
    ],
    "male": [
     "{A} inciampa sulla propria rete elastica e rimbalza oltre il muro. Atterraggio: letamaio delle stalle. ¦ Morbido."
    ]
   },
   "navale": {
    "ok": [
     "Le barche rivali finiscono nella rete elastica gigante di {A} e vengono rispedite dall'altra parte.",
     "Uno spintone butta giù {A}: la rete elastica rilancia subito a bordo, con un pesce in braccio."
    ],
    "perde": [
     "La rete elastica lancia via una barca con tanto slancio che parte pure la rete. {A} la vede volare."
    ],
    "ferito": [
     "{A} rimbalza sulla rete elastica ogni volta che passa un'onda: ora ha il mal di mare anche da fermi."
    ],
    "male": [
     "La rete elastica si impiglia nell'ancora e rovescia la barca: {A} nuota a riva e va a spalare stalle."
    ]
   }
  },
  "L'Armatura Leggera del Campione": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone rincorre, ma con l'armatura leggera {A} fila così veloce che la belva si ferma a fare una pausa.",
     "Sugli spalti gridano: «Il campione!» e i leoni, in soggezione, fanno posto a {A} e alla sua armatura."
    ],
    "perde": [
     "Cento tifosi vogliono un pezzo dell'armatura del campione: {A} resta con la sola tunica."
    ],
    "ferito": [
     "Tutti chiedono l'autografo: {A} firma mentre scappa e ha il crampo alla mano."
    ],
    "male": [
     "{A} si ferma a firmare e il leone arriva: l'arbitro segna il ritiro, e si va a fare le lettiere."
    ]
   },
   "navale": {
    "ok": [
     "Con l'armatura leggera {A} salta di ponte in ponte prima che la nave nemica finisca la manovra.",
     "I nemici vedono l'armatura del campione, chiedono un autografo e lasciano passare {A}."
    ],
    "perde": [
     "Un tifoso si tuffa, sfila l'armatura leggera a {A} e se la porta a casa come ricordo."
    ],
    "ferito": [
     "A forza di correre sul ponte l'armatura sfrega: {A} ha un'irritazione che prude da matti."
    ],
    "male": [
     "{A} si distrae a firmare la vela e la barca va sugli scogli finti: l'arbitro consegna il secchio."
    ]
   }
  },
  "Il Muro di Scudi degli Amici": {
   "tag": "r",
   "leoni": {
    "ok": [
     "Venti amici in fila, scudi alzati: il branco vede un muro che canta e se ne va via, lontano da {A}.",
     "Gli amici litigano così forte su chi sta davanti che le belve, imbarazzate, lasciano passare {A}."
    ],
    "perde": [
     "Gli amici del muro di scudi trovano una festa sugli spalti e ci vanno tutti. {A} li saluta."
    ],
    "ferito": [
     "Venti amici stringono il muro tutti insieme: il naso di {A} resta piatto fino a sera."
    ],
    "male": [
     "Gli amici litigano su chi sta dietro e se ne vanno: senza muro, {A} scappa fino al fienile."
    ]
   },
   "navale": {
    "ok": [
     "Venti amici remano e venti scudi fanno da tetto: {A} al centro non vede nemmeno uno schizzo.",
     "La flotta nemica vede il muro di scudi galleggiante, lo crede una fortezza e aggira {A}."
    ],
    "perde": [
     "Gli amici litigano sull'ordine di salita, sbagliano barca e partono per Ostia. {A} fa ciao."
    ],
    "ferito": [
     "Stretti tutti dalla stessa parte la barca si inclina: {A} finisce con il gomito di qualcuno in bocca."
    ],
    "male": [
     "Venti amici sulla stessa barca: affonda. Tutti a pulire le stalle, e {A} porta il secchio."
    ]
   }
  },
  "La Botte Rinforzata": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} si chiude nella botte rinforzata e rotola: il leone insegue il gioco per un'ora, poi crolla dal sonno.",
     "Il leone bussa sulla botte rinforzata, dentro {A} fa l'eco: il leone crede di aver svegliato un gigante."
    ],
    "perde": [
     "La botte rinforzata rotola giù per la discesa, {A} salta fuori in tempo e la botte va a cercar fortuna."
    ],
    "ferito": [
     "I leoni fanno rotolare la botte rinforzata come un gomitolo: {A} esce e vede tre arene insieme."
    ],
    "male": [
     "La botte rinforzata rotola fino alle stalle con {A} dentro: un cavallo apre e passa la pala."
    ]
   },
   "navale": {
    "ok": [
     "La botte rinforzata galleggia tra gli speroni: {A} fa capolino solo per salutare i naufraghi.",
     "La nave nemica sperona la botte rinforzata e si rompe il becco: dentro, {A} non sente nemmeno il colpo."
    ],
    "perde": [
     "Un marinaio assetato scambia la botte rinforzata per il barile dell'acqua e la porta via. {A} nuota."
    ],
    "ferito": [
     "La botte rinforzata gira su se stessa per tutta la battaglia: {A} scende e cammina di traverso."
    ],
    "male": [
     "La botte rinforzata si incastra sotto il molo: {A} ne esce a giochi finiti, giusto per spalare le stalle."
    ]
   }
  },
  "Il Mantello Ignifugo": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il domatore agita le torce, {A} le spegne a mantellate e le belve, deluse, tornano a casa.",
     "Cerchio di fuoco: {A} ci passa dentro col mantello, il leone ci ripensa e resta dall'altra parte."
    ],
    "perde": [
     "Il mantello ignifugo serve ai cuochi dell'imperatore: se lo portano in cucina e {A} non insiste."
    ],
    "ferito": [
     "Col mantello chiuso sotto il sole {A} cuoce come un arrosto e ne esce con la faccia rossa."
    ],
    "male": [
     "Il mantello non brucia, ma sventolato rovescia le torce sul fieno: a {A} tocca spalare la cenere."
    ]
   },
   "navale": {
    "ok": [
     "Piovono frecce infuocate finte: {A} le spegne tutte con una mantellata e la nave resta intera.",
     "Il mantello ignifugo è anche cerato: le secchiate scorrono via e {A} resta a prua senza una goccia."
    ],
    "perde": [
     "Un marinaio prende il mantello per spegnere la sua vela e scappa con vela e mantello: {A} fa spallucce."
    ],
    "ferito": [
     "{A} spegne frecce col mantello per un'ora e ha le braccia che non scendono più."
    ],
    "male": [
     "Contro il fuoco va bene, in acqua no: il mantello inzuppato tira giù {A}, che finisce alle stalle."
    ]
   }
  },
  "La Torretta di Marmo": {
   "tag": "",
   "leoni": {
    "ok": [
     "Dalla torretta di marmo il leone sembra un micetto: {A} gli fa «pss pss» e lui fa le fusa.",
     "Le unghie scivolano sul marmo liscio: il leone ci prova tre volte e {A} applaude dalla finestrella."
    ],
    "perde": [
     "Arrivano quelli dei monumenti, dichiarano la torretta un reperto e la recintano: {A} deve uscire."
    ],
    "ferito": [
     "{A} scende dalla torretta di marmo liscio con un tuffo involontario: gomito verde di muschio."
    ],
    "male": [
     "La torretta di marmo si inclina come la torre di Pisa: {A} scivola fino nel secchio della stalla."
    ]
   },
   "navale": {
    "ok": [
     "La torretta di marmo fa da zavorra alla nave: mentre tutte ondeggiano, {A} beve un succo senza versarlo.",
     "La nave nemica sbatte sul marmo e si accartoccia come carta: {A} dentro legge il giornale del giorno."
    ],
    "perde": [
     "Il marmo pesa come un tempio: la torretta sfonda il ponte e va a fondo, {A} salta sulla barca accanto."
    ],
    "ferito": [
     "La nave sbanda sotto il peso del marmo: {A} rotola tre volte e si alza con la testa che gira."
    ],
    "male": [
     "Il marmo affonda la barca e l'arena vuole il conto: {A} lo paga rastrellando paglia."
    ]
   }
  },
  "Il Guscio di Tartaruga Gigante": {
   "tag": "",
   "leoni": {
    "ok": [
     "I leoni bussano sul guscio di tartaruga gigante: da dentro {A} grida «Non compro niente!» E se ne vanno.",
     "Ritirata nel guscio di tartaruga gigante: {A} fa un pisolino e il leone, di guardia, scaccia i colleghi."
    ],
    "perde": [
     "Una tartaruga gigante riconosce il suo guscio: ci si infila, ringrazia {A} e se ne va piano piano."
    ],
    "ferito": [
     "Il guscio di tartaruga gigante è pesantissimo: {A} avanza a passettini e finisce con la schiena curva."
    ],
    "male": [
     "Nel guscio si sta così bene che {A} russa per ore: ci si risveglia nelle stalle, con la pala accanto."
    ]
   },
   "navale": {
    "ok": [
     "Il guscio di tartaruga gigante fa da scialuppa: {A} rema coi piedi mentre gli speroni scivolano via.",
     "Il guscio di tartaruga gigante si capovolge e diventa una vasca asciutta: {A} si stende e guarda le navi."
    ],
    "perde": [
     "Il guscio di tartaruga gigante sente il richiamo del mare: scivola via da sotto {A} e torna a casa."
    ],
    "ferito": [
     "Un'onda rovescia il guscio a testa in giù e {A} ci gira dentro come una trottola: singhiozzo assicurato."
    ],
    "male": [
     "Il guscio di tartaruga gigante si incaglia davanti alle stalle: il capostalliere ha già il secchio per {A}."
    ]
   }
  },
  "La Tuta Imbottita da Capo a Piedi": {
   "tag": "",
   "leoni": {
    "ok": [
     "Un leone stanco vede la tuta morbida, ci appoggia il muso e crolla: {A} avanza in punta di piedi.",
     "Zampate a raffica sulla tuta imbottita: {A} le sente come carezze e prosegue come niente."
    ],
    "perde": [
     "Le leonesse vogliono un guanciale per i cuccioli: aprono la tuta e {A} resta in mutande da gara."
    ],
    "ferito": [
     "Nella tuta imbottita fa un caldo terribile: {A} esce con la testa che gira."
    ],
    "male": [
     "Con la tuta {A} si muove come un materasso: non fa in tempo a scansarsi e finisce a ramazzare i box."
    ]
   },
   "navale": {
    "ok": [
     "La barca urta tutto, ma nella tuta imbottita {A} non sente niente e continua a remare.",
     "Nella tuta imbottita {A} ha così tanta aria cucita dentro che galleggia a mezzo metro dall'acqua."
    ],
    "perde": [
     "La tuta imbottita beve l'arena come una spugna: {A} ne esce con un salto e la tuta resta a fondo."
    ],
    "ferito": [
     "La tuta bagnata pesa come un bue: {A} cammina a gambe larghe e ha le ginocchia molli."
    ],
    "male": [
     "Zuppa d'acqua, la tuta tira {A} a fondo: la ripescano con un gancio e tocca asciugare i muli."
    ]
   }
  },
  "Il Fossato Portatile": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} stende il telo, lo riempie d'acqua: i leoni, che odiano bagnarsi, restano sull'altra riva.",
     "Il leone mette una zampa nel fossato, la ritira schifato e se la asciuga per mezz'ora, via da {A}."
    ],
    "perde": [
     "Il telo del fossato si buca, l'acqua scappa nella sabbia e {A} resta davanti a una pozza di fango."
    ],
    "ferito": [
     "{A} riempie il fossato con trenta secchi d'acqua: le braccia adesso toccano terra."
    ],
    "male": [
     "{A} scivola nel proprio fossato e ne esce color fango: l'arbitro assegna le mangiatoie da lavare."
    ]
   },
   "navale": {
    "ok": [
     "Intorno c'è già acqua: {A} usa il telo del fossato come un sacco e ci raccoglie i remi nemici.",
     "{A} stende il telo del fossato sul ponte: raccoglie ogni spruzzo e la barca resta asciutta."
    ],
    "perde": [
     "Il telo si gonfia al vento e se ne va a vela per conto suo. {A} resta a guardare l'orizzonte."
    ],
    "ferito": [
     "Il telo del fossato si attorciglia alle gambe: {A} cade di sedere e il ponte è durissimo."
    ],
    "male": [
     "Più acqua nel fossato, più acqua in barca: si affonda, e {A} finisce al lavatoio dei cavalli."
    ]
   }
  },
  "L'Armatura del Gladiatore Invisibile": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} si stende nella sabbia con l'armatura del gladiatore invisibile: il leone cerca e rinuncia.",
     "Il leone vede due sandali che camminano da soli e scappa: nell'armatura invisibile c'è {A}."
    ],
    "perde": [
     "{A} posa l'armatura del gladiatore invisibile sulla sabbia un momento: nessuno la ritrova più."
    ],
    "ferito": [
     "Nell'armatura invisibile nessuno vede {A}, nemmeno il leone, che ci si siede sopra: gamba addormentata."
    ],
    "male": [
     "L'arbitro non trova {A} dentro l'armatura invisibile, segna «assente» e manda il nome alle stalle."
    ]
   },
   "navale": {
    "ok": [
     "Sul ponte color sabbia l'armatura del gladiatore invisibile sparisce: la flotta passa e non sperona {A}.",
     "Nell'armatura invisibile {A} fa «buu!» ai marinai nemici: credono a un fantasma e scappano a remi."
    ],
    "perde": [
     "L'armatura invisibile finisce in acqua: la cercano in venti con le reti, invano. {A} resta in tunica."
    ],
    "ferito": [
     "I compagni non vedono {A} nell'armatura invisibile e lanciano la cima a caso: spunta un bernoccolo."
    ],
    "male": [
     "La ciurma non vede {A} nell'armatura invisibile e salpa senza: chi resta a terra pulisce le stalle."
    ]
   }
  },
  "Il Ponte Levatoio": {
   "tag": "r",
   "leoni": {
    "ok": [
     "Le belve partono di corsa, {A} tira le catene: il ponte si alza al momento giusto e loro restano giù.",
     "Il ponte levatoio cigola così forte che il branco si tappa le orecchie e {A} può passare in pace."
    ],
    "perde": [
     "Le catene arrugginite si spezzano: il ponte crolla e diventa la nuova passerella dell'arena. {A} saluta."
    ],
    "ferito": [
     "{A} tira la catena del ponte con tutte le forze: ora ha le mani piene di ruggine e di calli."
    ],
    "male": [
     "Il ponte si alza dalla parte sbagliata e scaraventa {A} nel fieno, dove aspetta un forcone."
    ]
   },
   "navale": {
    "ok": [
     "{A} abbassa il ponte levatoio: la nave nemica ci sale come su uno scivolo e vola dall'altra parte.",
     "Il rostro nemico arriva: {A} alza il ponte e la nave nemica ci sbatte, tornando indietro."
    ],
    "perde": [
     "Il ponte levatoio pesa troppo per la nave: va giù in acqua e lì resta, mentre {A} salta su un'altra."
    ],
    "ferito": [
     "Il ponte si alza di colpo con {A} sopra: un salto che lascia il mal di mare per tutta la gara."
    ],
    "male": [
     "La manovella del ponte si inceppa e la nave di {A} esce dall'arena: subito secchio e cavalli."
    ]
   }
  },
  "L'Aquila Imperiale sull'Elmo": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il branco vede l'aquila dell'impero, si mette sull'attenti e {A} passa come un generale.",
     "L'aquila sull'elmo fissa il leone capo senza battere ciglio: lui abbassa lo sguardo e {A} va avanti."
    ],
    "perde": [
     "L'aquila si stacca dall'elmo di {A}, rotola nella sabbia e un collezionista la mette in vetrina."
    ],
    "ferito": [
     "L'aquila imperiale è in bronzo pieno: {A} ha il collo da tartaruga per tutta la giornata."
    ],
    "male": [
     "L'aquila di bronzo pesa tanto che {A} guarda solo per terra e cammina dritto fino alla stalla."
    ]
   },
   "navale": {
    "ok": [
     "La nave nemica vede l'aquila sull'elmo, crede sia la flotta imperiale e ammaina la vela davanti a {A}.",
     "{A} si alza a prua con l'aquila che luccica: i rematori rivali si inchinano e perdono il ritmo."
    ],
    "perde": [
     "Un gabbiano scambia l'aquila per un rivale, la stacca dall'elmo e la porta via. {A} saluta."
    ],
    "ferito": [
     "Il vento prende le ali dell'aquila e tira l'elmo: {A} ha il collo che fa crac."
    ],
    "male": [
     "L'aquila si impiglia alla vela e trascina {A} in mare: ripescaggio e una vita da stalle."
    ]
   }
  },
  "Gli Schinieri Alati di Mercurio": {
   "tag": "",
   "leoni": {
    "ok": [
     "Con gli schinieri alati di Mercurio {A} schizza qua e là: al leone gira la testa e si sdraia.",
     "Un balzo con gli schinieri alati e {A} atterra in braccio a una zia: il leone non osa disturbarla."
    ],
    "perde": [
     "Gli schinieri alati di Mercurio si staccano e volano via da soli: {A} resta a piedi nudi a guardare il cielo."
    ],
    "ferito": [
     "Gli schinieri alati non hanno il freno: {A} atterra di pancia nella sabbia e ne sputa ancora."
    ],
    "male": [
     "Un salto troppo lungo: gli schinieri alati portano {A} nelle stalle, e lo stalliere offre un secchio."
    ]
   },
   "navale": {
    "ok": [
     "Gli schinieri alati di Mercurio fanno saltare {A} di barca in barca, senza bagnare nemmeno un alluce.",
     "La nave affonda, {A} apre le alette degli schinieri e scende piano sulla nave accanto, con un inchino."
    ],
    "perde": [
     "Gli schinieri alati prendono un colpo d'acqua, si offendono e tornano da Mercurio senza {A}."
    ],
    "ferito": [
     "Gli schinieri alati fanno tre capriole di troppo: {A} atterra sul ponte con le gambe di gelatina."
    ],
    "male": [
     "Il salto degli schinieri alati va lungo, lungo: {A} atterra nel cortile delle stalle, e lì resta."
    ]
   }
  },
  "Lo Scudo Grande come una Porta": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} guarda dallo spioncino, aspetta che le belve passino, poi esce da dietro lo scudo fischiettando.",
     "Un leone annusa lo scudo grande, lo crede un muro e se ne va: dietro, {A} trattiene le risate."
    ],
    "perde": [
     "Il falegname riconosce lo scudo: era la porta di casa sua. {A} deve restituirla con le scuse."
    ],
    "ferito": [
     "Lo scudo pesa e {A} lo tiene su con la schiena: ora cammina come una nonnina."
    ],
    "male": [
     "Lo scudo cade e fa da scivolo: il branco sale, {A} scappa alle stalle e trova lavoro tra gli asini."
    ]
   },
   "navale": {
    "ok": [
     "La barca cede, lo scudo grande fa da zattera: {A} ci sta in piedi e rema con un bastone.",
     "Dallo spioncino {A} vede arrivare gli speroni e sposta la nave prima di tutti."
    ],
    "perde": [
     "Lo scudo galleggiante diventa la casa di un'anatra con prole: {A} glielo lascia volentieri."
    ],
    "ferito": [
     "Una raffica gonfia lo scudo come una vela e trascina {A}: ora ha le braccia più lunghe di prima."
    ],
    "male": [
     "Lo spioncino dello scudo fa acqua e {A} va giù: nuota fino al canale che passa dietro le stalle."
    ]
   }
  },
  "La Nave Rompighiaccio": {
   "tag": "r",
   "leoni": {
    "ok": [
     "Sulla sabbia la rompighiaccio non va, ma fa da casa: {A} chiude il portellone e legge il giornale.",
     "Dal ponte della rompighiaccio {A} fa ululare la sirena: il branco scappa a orecchie basse."
    ],
    "perde": [
     "La nave rompighiaccio si impantana e un oste ci apre una trattoria: {A} resta senza."
    ],
    "ferito": [
     "Sulla sabbia la nave si inclina e la scaletta crolla: {A} scende di sedere e zoppica."
    ],
    "male": [
     "La nave ferma sulla sabbia diventa un fienile: a bordo {A} si ritrova col forcone in mano."
    ]
   },
   "navale": {
    "ok": [
     "Arena allagata: la rompighiaccio avanza, le barche si aprono come il mare e {A} passa suonando la sirena.",
     "Nessuno speronamento riesce a graffiare la prua: {A} dal timone fa ciao alle barchette."
    ],
    "perde": [
     "La nave è troppo grande: si incastra tra due spalti e resta lì come un ponte. {A} scende a nuoto."
    ],
    "ferito": [
     "La sirena della nave suona accanto all'orecchio di {A}: ronzio fino a sera."
    ],
    "male": [
     "La nave rompe il muro dell'arena e va dritta nelle stalle: {A} al timone paga il danno a colpi di pala."
    ]
   }
  },
  "La Cotta di Maglia Doppia": {
   "tag": "r",
   "leoni": {
    "ok": [
     "Tin tin fa la cotta di maglia doppia: i leoni credono al gelataio e fanno la fila, lontani da {A}.",
     "Un leone prova a mordicchiare la cotta di maglia doppia, sente il ferro e va a chiedere il pane. {A} saluta."
    ],
    "perde": [
     "Un leone tira un anello della cotta di maglia doppia e la disfa come un maglione. {A} raccoglie il filo."
    ],
    "ferito": [
     "{A} regge la cotta di maglia doppia sotto il sole, coi leoni intorno: ora ha le ginocchia di ricotta."
    ],
    "male": [
     "Il tin tin della cotta di maglia sveglia tutti i leoni insieme. {A} scappa fino alle stalle e lì resta."
    ]
   },
   "navale": {
    "ok": [
     "Il tintinnio della cotta di maglia doppia stordisce i timonieri rivali: mancano {A} di un miglio.",
     "Il rampone nemico aggancia la cotta di maglia doppia: {A} passa gratis sulla nave più grande."
    ],
    "perde": [
     "Un anello della cotta di maglia si aggancia a una nave rivale, che parte e la sfila tutta da {A}."
    ],
    "ferito": [
     "La cotta si arrugginisce sul posto: {A} cammina scricchiolando come un cancello e non gira il collo."
    ],
    "male": [
     "La cotta di maglia porta {A} a fondo come un'ancora: ripescaggio, asciugamano e forcone nelle stalle."
    ]
   }
  },
  "La Pelle di Coccodrillo": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone vede la pelle di coccodrillo, ricorda una brutta gita al fiume e gira alla larga da {A}.",
     "Tra la sabbia, {A} striscia con la pelle di coccodrillo: il branco fugge sugli spalti."
    ],
    "perde": [
     "Un sarto dell'imperatrice adocchia la pelle di coccodrillo per le borsette: la porta via, {A} non discute."
    ],
    "ferito": [
     "Strisciare nella pelle di coccodrillo scotta: {A} si alza con le ginocchia arrossate."
    ],
    "male": [
     "I leoni capiscono il trucco della pelle di coccodrillo: {A} scappa nel porcile, che ora va pulito."
    ]
   },
   "navale": {
    "ok": [
     "I marinai gridano «coccodrillo!» e remano lontano: {A} nuota in pace fino al traguardo.",
     "Un coccodrillo vero saluta {A} come un parente e fa da scorta fino a riva."
    ],
    "perde": [
     "Il coccodrillo vero vuole la pelle del cugino: la sfila, nuota via e {A} rimane a braccia vuote."
    ],
    "ferito": [
     "Con la pelle di coccodrillo {A} nuota a serpente per un'ora e ora ha il mal di schiena."
    ],
    "male": [
     "Il domatore crede davvero che sia un coccodrillo e chiude {A} nel recinto accanto alle stalle."
    ]
   }
  },
  "Il Bunker di Sabbia Bagnata": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il branco arriva: {A} è già nel bunker di sabbia e i leoni camminano sopra senza sospettare niente.",
     "Il leone annusa il bunker, sente solo sabbia bagnata e va a cercare qualcosa di più buono di {A}."
    ],
    "perde": [
     "Il sole asciuga il bunker e crolla in un mucchietto: {A} esce dalla sabbia a testa alta."
    ],
    "ferito": [
     "{A} scava il bunker in fretta senza paletta e ora ha le unghie che fanno male."
    ],
    "male": [
     "Il bunker crolla con un leone sopra: {A} fugge tra i sacchi di avena e resta a spostarli."
    ]
   },
   "navale": {
    "ok": [
     "La marea sale piano: il bunker resiste, {A} ci sta in cima come su un'isola e nessuna nave arriva.",
     "Speroni contro il bunker: si piantano nella sabbia bagnata come chiodi e {A} saluta."
    ],
    "perde": [
     "La marea scioglie il bunker come un castello di bambini: {A} sale su una barca di passaggio."
    ],
    "ferito": [
     "{A} si risveglia nel bunker con l'acqua al naso e la sabbia in ogni piega."
    ],
    "male": [
     "L'acqua riempie il bunker: {A} sbuca dallo scarico, che finisce nelle stalle. Benvenuti."
    ]
   }
  },
  "L'Armatura del Cavaliere": {
   "tag": "",
   "leoni": {
    "ok": [
     "Un leone si avvicina, la visiera dell'armatura cade di botto: clang! Il leone si spaventa e lascia stare {A}.",
     "I leoni annusano l'armatura del cavaliere, sentono solo ferro vecchio e lasciano in pace {A}."
    ],
    "perde": [
     "Per scappare dai leoni {A} sguscia fuori dall'armatura, che resta in piedi a fare la guardia da sola."
    ],
    "ferito": [
     "Davanti ai leoni cade la visiera: {A} cammina alla cieca e sbatte il naso dentro l'armatura."
    ],
    "male": [
     "Davanti ai leoni l'armatura si blocca tutta: {A} non muove un passo. Ritiro dalla gara e scopa in mano."
    ]
   },
   "navale": {
    "ok": [
     "L'armatura cigola a ogni urto: i rivali credono di aver spaccato la barca e scappano. {A} resta a galla.",
     "Arriva un'ondata: {A} chiude la visiera dell'armatura come una finestra e l'acqua resta fuori."
    ],
    "perde": [
     "L'armatura del cavaliere fa colare a picco la barca: {A} la sfila, e quella resta sul fondo ad arrugginire."
    ],
    "ferito": [
     "Uno schizzo basta: l'armatura si arrugginisce e {A} resta a braccia aperte, come uno spaventapasseri."
    ],
    "male": [
     "L'armatura si inchioda a metà remata: la barca di {A} va alla deriva fino alle stalle, e lì resta."
    ]
   }
  },
  "La Sfera di Vetro Infrangibile": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} rotola nella sfera di vetro come un criceto: i leoni inseguono la palla finché hanno il fiatone.",
     "Il leone lecca la sfera di vetro e ci lascia un bacione: da dentro {A} saluta con la manina."
    ],
    "perde": [
     "Un mago riconosce la sua sfera di vetro, la lucida, se la mette sotto braccio e saluta {A}."
    ],
    "ferito": [
     "Il leone spinge la sfera di vetro giù per la discesa: {A} esce con la testa che gira come una lavatrice."
    ],
    "male": [
     "La sfera di vetro rotola fuori dall'arena e si apre nel letame: {A} esce e trova subito un forcone."
    ]
   },
   "navale": {
    "ok": [
     "La sfera di vetro galleggia come una boa: le navi si scontrano intorno e {A} si gode lo spettacolo.",
     "{A} rotola sull'acqua nella sfera di vetro e passa tra le navi come un pallone: nemmeno una goccia."
    ],
    "perde": [
     "Una nave centra la sfera di vetro, che si apre in due e va a fondo: {A} finisce la battaglia a nuoto."
    ],
    "ferito": [
     "Il sole picchia sulla sfera di vetro in mezzo all'acqua: {A} esce con l'abbronzatura a righe."
    ],
    "male": [
     "La sfera si appanna e {A} rotola fuori dal campo di gara: squalifica, con un porcile da lucidare."
    ]
   }
  },
  "Lo Scudo Magnetico": {
   "tag": "r",
   "leoni": {
    "ok": [
     "Lo scudo magnetico attira il cancello di ferro, che si chiude in faccia ai leoni: {A} saluta di là.",
     "Volano sullo scudo magnetico padelle e coperchi dalle bancarelle: che baccano, i leoni scappano da {A}."
    ],
    "perde": [
     "Lo scudo magnetico si incolla al cancello e non viene più via: {A} lo lascia lì a fermare i leoni."
    ],
    "ferito": [
     "Il collare del leone resta attaccato allo scudo magnetico: {A} fa un'ora di tira e molla. Addio braccia."
    ],
    "male": [
     "Lo scudo magnetico attira in arena tutti i forconi delle stalle: {A} deve riportarli, e resta lì a usarli."
    ]
   },
   "navale": {
    "ok": [
     "Lo scudo magnetico sfila i chiodi alla nave nemica, che diventa un mucchio di assi: {A} rema oltre.",
     "Con lo scudo magnetico {A} aggancia l'ancora dei rivali: girano in tondo come sulla giostra."
    ],
    "perde": [
     "Lo scudo magnetico si incolla alla chiglia di una nave nemica, che se ne va: {A} resta senza scudo."
    ],
    "ferito": [
     "In piena battaglia lo scudo magnetico strappa le fibbie a tutta la flotta: {A} ne esce col naso ammaccato."
    ],
    "male": [
     "Lo scudo magnetico di {A} si attacca al cancello delle stalle e tira lì la barca: si scende e si spala."
    ]
   }
  },
  "Il Mantello dell'Invisibilità": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} sparisce nel mantello dell'invisibilità: il leone annusa l'aria, non trova nessuno e se ne va.",
     "Spuntano solo i piedi dal mantello dell'invisibilità di {A}: il leone ci fa amicizia e li segue docile."
    ],
    "perde": [
     "{A} appoggia il mantello dell'invisibilità un attimo: adesso non lo trova più nessuno."
    ],
    "ferito": [
     "Il leone non vede il mantello dell'invisibilità e ci si siede sopra con {A} sotto: che formicolio."
    ],
    "male": [
     "Uno stalliere inciampa nel mantello dell'invisibilità: {A} paga il secchio rotto con un mese di stalle."
    ]
   },
   "navale": {
    "ok": [
     "I rivali vedono una barca vuota che rema da sola, gridano al fantasma e {A} la porta in porto.",
     "Col mantello dell'invisibilità {A} sposta il timone nemico: le due navi si speronano tra loro."
    ],
    "perde": [
     "Un colpo di vento porta via il mantello dell'invisibilità di {A}: dove sia finito, non si vede."
    ],
    "ferito": [
     "Il mantello dell'invisibilità lascia fuori i piedi: un rematore pesta quelli di {A}. Ahi le dita."
    ],
    "male": [
     "Col mantello nessuno vede {A}, neanche i giudici: gara persa per assenza, e c'è da mungere le capre."
    ]
   }
  },
  "L'Armatura del Samurai": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} esce con l'armatura del samurai e la maschera coi baffi: il leone si ferma, fa retromarcia e si nasconde.",
     "Il leone vede l'armatura del samurai, gli tremano le zampe e offre a {A} il suo osso preferito."
    ],
    "perde": [
     "Un regista vuole l'armatura del samurai, la compra al volo e {A} se la toglie davanti ai leoni."
    ],
    "ferito": [
     "{A} fa l'inchino ai leoni con l'armatura del samurai e la schiena resta piegata come una L."
    ],
    "male": [
     "Per allacciare l'armatura del samurai ci vogliono due ore: {A} salta il turno e va a strigliare gli asini."
    ]
   },
   "navale": {
    "ok": [
     "La nave nemica vede l'armatura del samurai a prua e fa dietrofront: {A} attraversa l'arena senza una goccia.",
     "{A} fa un grido da samurai, i rivali lasciano i remi e si buttano in acqua da soli. ¦ Che armatura."
    ],
    "perde": [
     "L'armatura del samurai pesa troppo e la barca va giù: {A} la butta in acqua un pezzo alla volta."
    ],
    "ferito": [
     "Un'ondata riempie l'armatura del samurai: {A} scende dalla barca facendo ciaf a ogni passo."
    ],
    "male": [
     "L'armatura del samurai si impiglia in tutti i remi della barca: squalifica, e {A} va a spalare."
    ]
   }
  },
  "Il Castello Gonfiabile": {
   "tag": "r",
   "leoni": {
    "ok": [
     "I leoni saltano sul castello gonfiabile e scoprono il gioco più bello del mondo: {A} guarda dalla torre.",
     "Il leone carica il castello gonfiabile, rimbalza fino in tribuna e {A} applaude dalla finestrella."
    ],
    "perde": [
     "I bambini in tribuna invadono il castello gonfiabile e il sindaco lo sposta in piazza: {A} scende."
    ],
    "ferito": [
     "{A} salta sul castello gonfiabile per scappare dai leoni e rimbalza così tanto che ha il mal di mare."
    ],
    "male": [
     "Il leone mette un'unghia nel castello gonfiabile: psss, {A} vola dritto in stalla e riceve la scopa."
    ]
   },
   "navale": {
    "ok": [
     "Le navi speronano il castello gonfiabile, rimbalzano indietro come palline e {A} mangia lo zucchero filato.",
     "Il castello gonfiabile galleggia con le torri in alto: {A} ci sta sopra come a una festa e non si bagna."
    ],
    "perde": [
     "Una prua appuntita buca il castello gonfiabile, che si affloscia e va a fondo: {A} nuota."
    ],
    "ferito": [
     "A forza di rimbalzi sul castello gonfiabile, {A} continua a saltellare anche sulla terraferma."
    ],
    "male": [
     "Il castello si sgonfia e avvolge {A} come un calzone: la giuria scarica il fagotto nelle stalle."
    ]
   }
  },
  "Il Carapace del Granchio Gigante": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} si chiude nel carapace e cammina di lato: i leoni non capiscono dove vada e si arrendono.",
     "Il leone dà una zampata al carapace, si spunta un'unghia e corre a farsela limare: {A} passa."
    ],
    "perde": [
     "Un cuoco riconosce il carapace del granchio gigante: lo porta in cucina per la zuppa e saluta {A}."
    ],
    "ferito": [
     "A forza di camminare di lato nel carapace, {A} ora non sa più andare dritto."
    ],
    "male": [
     "{A} si incastra nel carapace coi leoni intorno: la giuria fa rotolare tutto fino alle stalle. Turno di notte."
    ]
   },
   "navale": {
    "ok": [
     "Il carapace si ribalta e diventa una barchetta: {A} ci sta dentro e galleggia tra le navi che si scontrano.",
     "Una nave sperona il carapace del granchio: la prua si ammacca, {A} nemmeno se ne accorge."
    ],
    "perde": [
     "Il carapace sente aria di casa: alla prima onda scivola in acqua, e {A} fa ciao con la mano."
    ],
    "ferito": [
     "Il carapace galleggia rovesciato e {A} ci gira sopra come una trottola: ora ha un bel mal di mare."
    ],
    "male": [
     "Il carapace pesa come un armadio e la barca di {A} va giù: fuori dai Giochi, benvenute stalle."
    ]
   }
  },
  "La Cupola di Bronzo": {
   "tag": "r",
   "leoni": {
    "ok": [
     "{A} si chiude sotto la cupola di bronzo: il leone la colpisce, fa DONG e scappa con le orecchie basse.",
     "Il leone si sdraia sulla cupola di bronzo calda di sole e schiaccia un pisolino: {A} esce piano."
    ],
    "perde": [
     "Un campanaro scambia la cupola di bronzo di {A} per la sua campana e la issa in cima alla torre."
    ],
    "ferito": [
     "Il leone suona la cupola di bronzo come un gong: a {A} fischiano le orecchie fino a sera."
    ],
    "male": [
     "La cupola di bronzo rotola nel letame: per riaverla {A} spala tutta la stalla, e la gara va avanti."
    ]
   },
   "navale": {
    "ok": [
     "La cupola di bronzo capovolta fa da barca: {A} ci si accomoda dentro e respinge le navi a colpi di DONG.",
     "La cupola di bronzo fa DONG quando un rivale la sperona: i suoi rematori mollano tutto e {A} passa."
    ],
    "perde": [
     "La cupola di bronzo è pesantissima: {A} esce da sotto e la vede scendere fino in fondo."
    ],
    "ferito": [
     "Al sole la cupola di bronzo diventa un forno: {A} esce che sembra un pollo arrosto."
    ],
    "male": [
     "La cupola di bronzo affonda la barca: {A} risale, riceve uno strofinaccio e va a lucidare i secchi."
    ]
   }
  },
  "Il Sottomarino di Legno": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} si chiude nel sottomarino di legno: i leoni ci giocano come con un barile e poi si annoiano.",
     "Il periscopio del sottomarino spunta davanti al leone, che si mette a guardarci dentro: {A} fa cucù."
    ],
    "perde": [
     "Il leone fa rotolare il sottomarino di legno fin dentro la sua tana e ci fa il nido: {A} esce a piedi."
    ],
    "ferito": [
     "I leoni fanno rotolare il sottomarino per tutta l'arena: {A} ne esce e cammina ancora a cerchi."
    ],
    "male": [
     "Il sottomarino rotola giù per il corridoio e si ferma nel letame: {A} apre il portello, e c'è il forcone."
    ]
   },
   "navale": {
    "ok": [
     "Le navi si speronano in alto, {A} passa sotto nel sottomarino di legno e beve un'aranciata. ¦ Che pace.",
     "Il sottomarino di legno spunta dietro i rivali: si spaventano, si scontrano tra loro e {A} rientra in porto."
    ],
    "perde": [
     "Un polpo abbraccia il sottomarino di legno e non lo molla: {A} esce dal portello e torna su a nuoto."
    ],
    "ferito": [
     "{A} si scorda di chiudere il portello: il sottomarino si riempie e ora ha le dita da uvetta."
    ],
    "male": [
     "Il sottomarino sale nel punto sbagliato: {A} apre il portello nell'abbeveratoio e resta lì a lavarlo."
    ]
   }
  },
  "La Tuta da Palombaro": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} esce in tuta da palombaro: il leone crede sia un marziano e corre a nascondersi dietro la mamma.",
     "I leoni bussano sul casco della tuta da palombaro: da dentro {A} non risponde, e vanno a fare merenda."
    ],
    "perde": [
     "Un pescatore offre tutto il pesce per la tuta da palombaro: {A} la sfila e resta con le sardine."
    ],
    "ferito": [
     "Con la tuta da palombaro sulla sabbia {A} scappa al rallentatore e si stira una coscia."
    ],
    "male": [
     "Con la tuta da palombaro {A} è così lento che il cancello si chiude: resta aperto solo quello delle stalle."
    ]
   },
   "navale": {
    "ok": [
     "La barca affonda: {A} in tuta da palombaro passeggia sul fondo ed esce dall'altra parte fischiettando.",
     "Con la tuta da palombaro {A} fa il solletico da sotto alle barche nemiche: si rovesciano dal ridere."
    ],
    "perde": [
     "La tuta da palombaro si gonfia d'aria e parte verso il cielo: {A} ne esce giusto in tempo."
    ],
    "ferito": [
     "Il casco del palombaro si appanna e si riempie d'acqua: {A} esce con le orecchie tappate."
    ],
    "male": [
     "{A} cammina sul fondo in tuta da palombaro e riemerge a sera: gara finita, restano i secchi."
    ]
   }
  },
  "L'Elmo col Pennacchio Infuocato": {
   "tag": "r",
   "leoni": {
    "ok": [
     "{A} scuote l'elmo col pennacchio in fiamme: i leoni fanno un passo indietro, poi dieci, poi tornano a casa.",
     "Fa fresco: i leoni si stendono al calduccio intorno al pennacchio infuocato, e {A} se ne va in punta di piedi."
    ],
    "perde": [
     "Un ambulante vede il pennacchio infuocato, si prende l'elmo per cuocere le salsicce e {A} lo saluta."
    ],
    "ferito": [
     "Il pennacchio affumica {A} mentre scappa: ora ha una tosse da camino e l'elmo ancora acceso."
    ],
    "male": [
     "Il pennacchio dà fuoco alla paglia dei leoni: {A} finisce alle stalle a portare paglia nuova, a mano."
    ]
   },
   "navale": {
    "ok": [
     "Il pennacchio infuocato fa da faro: i rivali credono sia il porto, virano via e {A} non si bagna.",
     "I rivali vedono le fiamme sulla barca di {A}, pensano che stia per scoppiare e remano via di gran carriera."
    ],
    "perde": [
     "Un'onda spegne il pennacchio con un grande psss, e l'elmo di {A} va giù in mezzo al vapore."
    ],
    "ferito": [
     "L'acqua spegne il pennacchio e il fumo nero va tutto in faccia a {A}: occhi che lacrimano."
    ],
    "male": [
     "Col pennacchio {A} dà fuoco alla vela della propria barca: per punizione, lucidare le lanterne delle stalle."
    ]
   }
  },
  "Il Carro a Forma di Drago": {
   "tag": "r",
   "leoni": {
    "ok": [
     "{A} accende il carro a forma di drago: i leoni vedono il fumo, fanno i gattini e scappano in cantina.",
     "{A} fa ruggire il carro a forma di drago: i leoni si mettono in fila per fare un giro."
    ],
    "perde": [
     "Un collezionista di draghi arriva col carretto e si porta via il carro: {A} fa ciao con la manina."
    ],
    "ferito": [
     "Il carro a forma di drago sbuffa in faccia a {A}, che esce nero come un comignolo."
    ],
    "male": [
     "Il carro a forma di drago sbuffa e scoperchia la stalla: {A} lascia la gara e rimette le tegole."
    ]
   },
   "navale": {
    "ok": [
     "{A} guida il carro a forma di drago che galleggia: le navi vedono il fumo e fanno marcia indietro.",
     "{A} punta il carro contro i rivali: il drago sbuffa, e quelli saltano tutti in acqua."
    ],
    "perde": [
     "L'acqua spegne il carro a forma di drago, che fa un ultimo sbuffo e affonda: {A} nuota."
    ],
    "ferito": [
     "Il carro a forma di drago beccheggia come un cammello: {A} scende verde dal mal di mare."
    ],
    "male": [
     "Il drago sbuffa al contrario: la barca di {A} esce dall'arena all'indietro. Chi esce, striglia i muli."
    ]
   }
  },
  "La Corazza di Ercole": {
   "tag": "",
   "leoni": {
    "ok": [
     "I leoni contano i muscoli sulla corazza di Ercole di {A}, si guardano e decidono di mettersi a dieta.",
     "Il leone tasta la corazza di Ercole, crede che {A} sia in palestra da anni e gli chiede consigli."
    ],
    "perde": [
     "Un atleta nota i muscoli della corazza di Ercole e la porta in palestra: {A} non la rivede."
    ],
    "ferito": [
     "La corazza di Ercole è enorme: {A} si gira e lei no. A forza di guardare indietro, ecco il torcicollo."
    ],
    "male": [
     "La corazza di Ercole scivola fino ai piedi: {A} saltella come in un sacco fino al secchio della stalla."
    ]
   },
   "navale": {
    "ok": [
     "La corazza di Ercole è così grande che {A} ci sta dentro come in una barchetta e naviga senza schizzi.",
     "Davanti ai pettorali della corazza di Ercole, i rivali lasciano i remi e passano dalla parte di {A}."
    ],
    "perde": [
     "Un'onda entra dal collo della corazza di Ercole, la gonfia e se la porta via: {A} resta in canottiera."
    ],
    "ferito": [
     "Reggendo la corazza di Ercole per non bagnarla, {A} ha le braccia che tremano come un budino."
    ],
    "male": [
     "La corazza di Ercole si riempie d'acqua e trascina la barca giù: {A} va a pulire le stalle, gocciolando."
    ]
   }
  },
  "Lo Scudo Girevole": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} fa girare lo scudo girevole: il leone lo segue con gli occhi e si siede, ipnotizzato.",
     "Il leone sale sullo scudo di {A}, che gira come una giostra: scende felice e vuole un altro giro."
    ],
    "perde": [
     "Lo scudo girevole di {A} prende velocità, si alza come un frisbee e sparisce oltre gli spalti."
    ],
    "ferito": [
     "{A} fissa lo scudo girevole per tutta la prova: ora l'arena gira e le gambe vanno a spasso."
    ],
    "male": [
     "Lo scudo girevole trascina {A} come una trottola fino in fondo alla stalla, tra i somari che ragliano."
    ]
   },
   "navale": {
    "ok": [
     "Lo scudo girevole frulla l'acqua come un'elica: la barca di {A} scappa da tutti gli speroni.",
     "Un nemico sperona lo scudo girevole di {A}, gira su se stesso tre volte e torna da dove era venuto."
    ],
    "perde": [
     "Lo scudo girevole gira così forte che scava un vortice e ci finisce dentro: {A} lo saluta."
    ],
    "ferito": [
     "Lo scudo girevole non si ferma più e {A} gira con lui: adesso vede doppio, e saluta tutti due volte."
    ],
    "male": [
     "Lo scudo girevole schizza i giudici dalla testa ai piedi: {A} paga con una settimana di letame."
    ]
   }
  },
  "La Mongolfiera": {
   "tag": "r",
   "leoni": {
    "ok": [
     "I leoni caricano, la mongolfiera si alza e {A} saluta dall'alto: loro restano lì a bocca aperta.",
     "La mongolfiera sale e la corda penzola: i leoni ci giocano tutto il pomeriggio, {A} guarda dalla cesta."
    ],
    "perde": [
     "{A} salta giù dalla mongolfiera troppo presto: il pallone, leggero, risale e si perde tra le nuvole."
    ],
    "ferito": [
     "La mongolfiera parte di colpo col sandalo di {A} nella corda: ora cammina con un piede scalzo."
    ],
    "male": [
     "Il vento porta la mongolfiera proprio nel recinto dei somari: {A} atterra lì e prende la striglia."
    ]
   },
   "navale": {
    "ok": [
     "Sotto si speronano, sopra {A} mangia un panino in mongolfiera. ¦ Che si affondino pure.",
     "La mongolfiera scende un attimo, {A} fa solletico ai rivali con una piuma e risale: si scontrano ridendo."
    ],
    "perde": [
     "Un albatro buca la mongolfiera, che scende piano piano e sparisce in acqua: {A} nuota a riva."
    ],
    "ferito": [
     "La mongolfiera gira col vento per un'ora: {A} scende e vede l'arena che balla la tarantella."
    ],
    "male": [
     "La mongolfiera atterra sul tetto delle stalle e sfonda le tegole: {A} resta lì con la cazzuola."
    ]
   }
  },
  "Il Vello d'Oro": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone tocca il vello d'oro, è sofficissimo: ci si strofina contro e {A} fa da parrucchiere.",
     "{A} avvolge il leone nel vello d'oro: sembra un re, si sdraia e si fa guardare da tutti."
    ],
    "perde": [
     "Un eroe di nome Giasone si presenta con la ricevuta e si riprende il vello d'oro: {A} lo saluta."
    ],
    "ferito": [
     "Il vello d'oro dà la scossa a ogni passo: {A} scappa dai leoni e ora ha i capelli dritti."
    ],
    "male": [
     "I cavalli delle stalle si innamorano del vello d'oro e non mollano più {A}, che ora li striglia."
    ]
   },
   "navale": {
    "ok": [
     "Il vello d'oro di {A} brilla al sole: i rivali si distraggono a guardarlo e si speronano tra di loro.",
     "La lana del vello d'oro fa da cuscinetto: la nave nemica ci sbatte dolcemente e {A} non se ne accorge."
    ],
    "perde": [
     "Il vello d'oro zuppo d'acqua scivola dalle spalle di {A} e va giù come un'ancora."
    ],
    "ferito": [
     "Il vello d'oro bagnato pesa come una pecora intera: {A} cammina piegando le ginocchia fino a sera."
    ],
    "male": [
     "{A} si tuffa a salvare il vello d'oro e la barca se ne va: resta da asciugarlo, in stalla."
    ]
   }
  },
  "La Muraglia di Mattoni": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} tira su la muraglia di mattoni in un lampo: i leoni si siedono sul bordo a guardare il panorama.",
     "La muraglia è senza porta: i leoni fanno il giro, fanno il giro, fanno il giro, e {A} fa merenda."
    ],
    "perde": [
     "Un muratore vede la muraglia e la compra mattone per mattone: {A} resta col secchio della malta."
    ],
    "ferito": [
     "{A} tira su la muraglia in fretta e ci mura dentro anche il mantello: brividi per tutto il giorno."
    ],
    "male": [
     "{A} si mura dentro insieme a un leone: la giuria deve abbattere tutto. Squalifica e scopa in mano."
    ]
   },
   "navale": {
    "ok": [
     "La muraglia spunta in mezzo all'acqua come una diga: le navi nemiche si fermano in coda e {A} passa.",
     "{A} si arrampica in cima alla muraglia e guarda le barche sbattere sui mattoni. ¦ Vista mare."
    ],
    "perde": [
     "L'onda scioglie la calce fresca: la muraglia scende in acqua mattone dopo mattone, {A} nuota via."
    ],
    "ferito": [
     "Per alzare la muraglia sulla barca, {A} porta mille mattoni: ora ha le braccia come spaghetti."
    ],
    "male": [
     "La muraglia è troppo pesante per la barca: affondano insieme, e {A} rattoppa il muro delle stalle."
    ]
   }
  },
  "Lo Scudo di Legno": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone ci pianta le unghie e resta appeso allo scudo di legno: {A} porta tutti e due a spasso.",
     "Il leone si fa le unghie sullo scudo di legno, soddisfatto: poi ringrazia con una leccata a {A}."
    ],
    "perde": [
     "Dentro lo scudo di legno abitava un tarlo: proprio adesso finisce il pranzo, e a {A} resta la segatura."
    ],
    "ferito": [
     "Il leone sale sullo scudo di legno come su un albero: {A} regge, e ora ha le braccia lunghe un metro."
    ],
    "male": [
     "Il leone riduce lo scudo di legno in stuzzicadenti: {A} resta senza riparo e finisce in stalla a spazzare."
    ]
   },
   "navale": {
    "ok": [
     "La barca cola a picco, ma lo scudo di legno galleggia: {A} ci si siede sopra e rema con le mani.",
     "Lo scudo di legno fa da remo e da tettuccio: {A} scivola tra le barche senza una goccia."
    ],
    "perde": [
     "Un cormorano fa il nido sullo scudo di legno che galleggia e {A} non ha il coraggio di sfrattarlo."
    ],
    "ferito": [
     "{A} rema con lo scudo di legno sempre con la stessa mano: ora ha un braccio grosso il doppio."
    ],
    "male": [
     "Lo scudo di legno galleggia benissimo, da solo. {A} invece affonda e riemerge nel canale delle stalle."
    ]
   }
  },
  "L'Elmo a Pentola": {
   "tag": "r",
   "leoni": {
    "ok": [
     "{A} cuoce il minestrone nell'elmo a pentola: il branco si siede a tavola e scorda la battaglia.",
     "Testate a pentola! Rimbomba tutto, i leoni credono arrivi il tuono e {A} passa in mezzo a loro."
    ],
    "perde": [
     "L'elmo a pentola si incastra in cima a una colonna e un piccione ci fa il nido: {A} fa senza."
    ],
    "ferito": [
     "Un leone dà un colpetto sull'elmo a pentola: {A} ha il rintocco in testa per tutto il giorno."
    ],
    "male": [
     "L'elmo scivola sugli occhi, {A} va a tentoni e finisce nella mangiatoia: tocca lavorare in stalla."
    ]
   },
   "navale": {
    "ok": [
     "Ondata in arrivo: {A} butta fuori l'acqua a secchiate con l'elmo a pentola e la nave resta asciutta.",
     "{A} batte sull'elmo a pentola a ritmo: i rematori amici volano e la nave scappa da tutti."
    ],
    "perde": [
     "L'elmo a pentola cade in mare e torna su pieno di pesci: se lo tiene un pescatore, {A} saluta."
    ],
    "ferito": [
     "L'elmo a pentola si riempie d'acqua e {A} la beve per liberarsi: pancia che fa glu glu."
    ],
    "male": [
     "{A} non vede niente dall'elmo a pentola e rema fino al canale di scolo delle stalle."
    ]
   }
  },
  "Il Mantello Rosso": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} sventola il mantello rosso e si scansa: il leone passa sotto e finisce nel mucchio di sabbia.",
     "Il branco insegue il mantello rosso in tondo come in una giostra: {A} sta al centro e fischietta."
    ],
    "perde": [
     "Il mantello rosso era in lavatrice coi calzini bianchi dell'imperatore: sequestrato, e {A} fa senza."
    ],
    "ferito": [
     "{A} fa il torero col mantello rosso e gira troppo: ora cammina con le gambe annodate."
    ],
    "male": [
     "Il rosso attira anche un toro dall'ingresso: {A} scappa dritto nel box accanto, e lì c'è lavoro."
    ]
   },
   "navale": {
    "ok": [
     "{A} appende il mantello rosso all'albero: fa da vela e la barca fila davanti a tutti.",
     "I rivali vedono il rosso, lo credono il segnale di resa e festeggiano mentre {A} sfila."
    ],
    "perde": [
     "Il vento strappa il mantello rosso a {A} e lo porta sul palco: l'imperatore ci fa una tovaglia."
    ],
    "ferito": [
     "Il mantello rosso inzuppato stinge: {A} è color peperone fino a domani."
    ],
    "male": [
     "La nave nemica vede il mantello rosso e punta dritta: splash, e {A} finisce a strigliare asini."
    ]
   }
  },
  "Il Corpetto di Cuoio": {
   "tag": "",
   "leoni": {
    "ok": [
     "A ogni passo di {A} il corpetto di cuoio cigola: il leone crede a una porta e va a chiuderla.",
     "Il leone mastica un laccio del corpetto di cuoio come una gomma: è contentissimo e lascia stare {A}."
    ],
    "perde": [
     "Il corpetto di cuoio si scuce da cima a fondo proprio davanti al leone: {A} resta in gara in tunica."
    ],
    "ferito": [
     "Dopo la leccata dei leoni il corpetto di cuoio si restringe: {A} respira a sorsettini."
    ],
    "male": [
     "Per i leoni il corpetto di cuoio profuma di bistecca: {A} corre fino alle stalle e ci resta a spalare."
    ]
   },
   "navale": {
    "ok": [
     "Il corpetto di cuoio unto fa scivolare via l'acqua: i gavettoni nemici colano giù e {A} resta di buon umore.",
     "Le barche si urtano e {A} rimbalza sul corpetto di cuoio contro la fiancata: nemmeno un piede in acqua."
    ],
    "perde": [
     "Un'onda allarga il corpetto di cuoio come una vela e il vento se lo porta via. {A} lo saluta."
    ],
    "ferito": [
     "Il corpetto di cuoio asciuga al sole addosso e diventa duro: {A} cammina come un armadio."
    ],
    "male": [
     "Il corpetto di cuoio bagnato pesa una tonnellata: {A} affonda piano e si ritrova a strigliare muli."
    ]
   }
  },
  "Il Coperchio del Tombino": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} fa girare il coperchio come una ruota: le belve lo rincorrono per tutta l'arena.",
     "Il leone prova a morderlo, sente il ferro del tombino e si offende: {A} resta in piedi senza un graffio."
    ],
    "perde": [
     "Un passante caduto nel tombino aperto reclama il coperchio: {A} glielo consegna."
    ],
    "ferito": [
     "Il coperchio del tombino è pesantissimo: {A} lo regge un'ora e le braccia non si piegano più."
    ],
    "male": [
     "Il coperchio rotola sul carretto del domatore e lo sfascia: {A} lo ripaga spalando nelle stalle."
    ]
   },
   "navale": {
    "ok": [
     "{A} cala il coperchio del tombino come un'ancora: la sua barca si ferma e le altre si scontrano tra loro.",
     "Schizzi e speroni, ma {A} dietro il coperchio tondo resta a ridosso e senza una goccia."
    ],
    "perde": [
     "La barca affonda per il peso del coperchio: {A} lo butta in acqua e la barca torna su."
    ],
    "ferito": [
     "Per reggere il coperchio del tombino in barca {A} si siede di lato e si addormenta una gamba."
    ],
    "male": [
     "Il coperchio sfonda lo scafo: {A} nuota a riva, dove il capostalliere consegna gli stivali."
    ]
   }
  },
  "Il Tavolo della Taverna": {
   "tag": "r",
   "leoni": {
    "ok": [
     "{A} rovescia il tavolo, si mette dietro e serve al leone un piatto di salsicce: pace fatta.",
     "I bicchieri sul tavolo tintinnano, il branco crede sia pranzo e si siede composto: {A} se la svigna."
    ],
    "perde": [
     "L'oste arriva a chiedere il conto e si riprende il tavolo con tutti i bicchieri. {A} resta a secco."
    ],
    "ferito": [
     "{A} si nasconde sotto il tavolo e si alza di scatto: un bernoccolo a forma di spigolo."
    ],
    "male": [
     "Il tavolo si ribalta sui bicchieri, il frastuono sveglia il branco e {A} scappa al recinto dei maiali."
    ]
   },
   "navale": {
    "ok": [
     "Gambe in aria, il tavolo diventa una zattera: {A} ci sta in mezzo e i bicchieri nemmeno cadono.",
     "Il tavolo alzato a prua fa da muro: gli schizzi vanno nei bicchieri e {A} brinda all'acqua."
    ],
    "perde": [
     "Il tavolo se ne va alla deriva con tutte le ordinazioni, seguito dai pesci. {A} salta sulla nave."
    ],
    "ferito": [
     "Sulla zattera-tavolo si scivola: {A} sbatte il mento sul bordo e parla con la voce a fischietto."
    ],
    "male": [
     "Il tavolo affonda e l'oste chiede i danni: {A} li paga lavando boccali e poi mangiatoie."
    ]
   }
  },
  "La Porta dello Spogliatoio": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone bussa alla porta dello spogliatoio: {A} grida «Occupato!» E lui aspetta educato per ore.",
     "Il leone gira la maniglia della porta dello spogliatoio, sente cantare {A} e richiude imbarazzato."
    ],
    "perde": [
     "Il custode vuole indietro la porta dello spogliatoio: la rimette sui cardini e saluta {A}. ¦ Si sta in mutande."
    ],
    "ferito": [
     "La porta dello spogliatoio si chiude sul dito di {A} proprio davanti al leone: pollice gonfio come un fico."
    ],
    "male": [
     "{A} dimentica di chiudere la porta dello spogliatoio: entra il leone, e si esce verso le stalle."
    ]
   },
   "navale": {
    "ok": [
     "La porta dello spogliatoio fa da zattera: {A} ci si sdraia sopra e passa tra le navi col pomello in mano.",
     "Davanti agli spruzzi {A} alza la porta dello spogliatoio: l'onda bussa, ma non entra."
    ],
    "perde": [
     "La porta dello spogliatoio si stacca e galleggia fino in mare: sulla maniglia c'è già un gabbiano. {A} saluta."
    ],
    "ferito": [
     "Il vento fa sbattere la porta dello spogliatoio: {A} si ritrova la maniglia stampata in fronte."
    ],
    "male": [
     "{A} apre la porta dello spogliatoio in mezzo alla battaglia e cade in acqua: poi asciuga i cavalli."
    ]
   }
  },
  "Il Barile Vuoto": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il branco passa, annusa il barile, non sente niente e se ne va: dentro {A} trattiene il respiro.",
     "{A} si cala nel barile e fa la voce del tuono: le belve si ritirano in fretta."
    ],
    "perde": [
     "Il barile vuoto rotola giù dai gradoni e si sfascia in dieci doghe: {A} raccoglie un cerchio."
    ],
    "ferito": [
     "{A} esce dal barile con la forma di un punto di domanda e il collo storto."
    ],
    "male": [
     "Il barile rotola fino alle stalle con {A} dentro: si apre il coperchio e c'è già un secchio."
    ]
   },
   "navale": {
    "ok": [
     "La nave si capovolge e {A} si infila nel barile: fa da barchetta fino al traguardo.",
     "Speronata sul barile: fa solo «toc», e {A} dentro continua a spuntare per salutare."
    ],
    "perde": [
     "Il barile si riempie d'acqua e si inabissa: {A} salta fuori all'ultimo secondo."
    ],
    "ferito": [
     "Il barile gira su se stesso in mezzo alle onde: {A} scende e sbaglia tutte le direzioni."
    ],
    "male": [
     "Il barile si incaglia sul pontile delle stalle: qualcuno apre, vede {A} e passa la spazzola."
    ]
   }
  },
  "Le Balle di Fieno": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} alza un muro di balle di fieno: il leone ci si sdraia contro, si gode il profumo e scorda la caccia.",
     "Le balle di fieno rotolano giù e il branco le insegue come gomitoli: {A} si siede a guardare."
    ],
    "perde": [
     "Arrivano i cavalli dell'arena e si mangiano le balle di fieno una a una: {A} resta con un filo."
    ],
    "ferito": [
     "Il fieno punge ovunque: {A} si gratta per un'ora, anche davanti al palco."
    ],
    "male": [
     "Il fieno è la merenda dei cavalli: {A} prova a difenderlo e finisce a servirlo nelle stalle."
    ]
   },
   "navale": {
    "ok": [
     "Le balle di fieno buttate a mare fanno da boe: la nave nemica gira in tondo, {A} no.",
     "{A} si fa un muretto di balle sul ponte: gli schizzi finiscono nel fieno e basta."
    ],
    "perde": [
     "Il fieno si inzuppa, le balle vanno giù e i pesci ne fanno un materasso. {A} saluta."
    ],
    "ferito": [
     "Fieno bagnato addosso: {A} sembra un covone e nessuno vuole sedersi vicino."
    ],
    "male": [
     "La barca affonda sotto il fieno fradicio: si asciuga tutto nelle stalle, e {A} con il forcone."
    ]
   }
  },
  "Il Sacco di Sabbia": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} apre un angolino del sacco di sabbia e nasce una lettiera: il leone la prova e va a riposare contento.",
     "Il leone abbraccia il sacco di sabbia, lo crede un cuscino e si addormenta addosso a {A}, al caldo."
    ],
    "perde": [
     "Il leone morde il sacco di sabbia, che si svuota tutto: ne resta lo straccio, e {A} lo sventola."
    ],
    "ferito": [
     "Il sacco di sabbia cade sul piede di {A}: ora si cammina a saltelli, col leone che imita."
    ],
    "male": [
     "{A} non molla il sacco di sabbia mentre scappa: arriva per ultimo, e l'ultimo posto è tra i forconi."
    ]
   },
   "navale": {
    "ok": [
     "Il sacco di sabbia tiene dritta la barca mentre le altre ondeggiano: {A} non si rovescia mai.",
     "{A} lancia manciate dal sacco di sabbia contro chi arriva: i rivali starnutiscono e cambiano rotta."
    ],
    "perde": [
     "Per non affondare {A} butta in acqua il sacco di sabbia: diventa l'isola preferita dei pesci."
    ],
    "ferito": [
     "Il sacco di sabbia si apre al vento: {A} ha sabbia nelle orecchie, nel naso e tra i denti."
    ],
    "male": [
     "Il sacco di sabbia sfonda il fondo della barca: {A} ripaga il danno spalando nelle stalle."
    ]
   }
  },
  "La Maschera Paurosa": {
   "tag": "r",
   "leoni": {
    "ok": [
     "Il leone si avvicina, {A} si gira con la maschera paurosa: lui soffia come un gatto e scappa.",
     "Branco a muso duro, poi arriva la maschera: {A} fa «buh» e i leoni si nascondono dietro il domatore."
    ],
    "perde": [
     "{A} vede la maschera paurosa in uno specchio, prende uno spavento e la lancia oltre il muro."
    ],
    "ferito": [
     "La maschera è stretta: {A} si sfila e resta col segno del ghigno stampato sulle guance."
    ],
    "male": [
     "{A} si spaventa da sé nello specchio d'acqua, inciampa e finisce tra le bestie da soma."
    ]
   },
   "navale": {
    "ok": [
     "I rivali vedono la maschera paurosa spuntare a prua e remano all'indietro: {A} passa.",
     "{A} fa le boccacce con la maschera: il timoniere nemico chiude gli occhi e sbaglia rotta."
    ],
    "perde": [
     "Un gabbiano scambia il ghigno per un rivale, lo afferra e vola via con la maschera di {A}."
    ],
    "ferito": [
     "Sotto la maschera l'acqua ristagna: {A} beve e starnazza come un'anatra."
    ],
    "male": [
     "La maschera spaventa pure i compagni, che scaricano {A} a riva, dritto davanti alle stalle."
    ]
   }
  },
  "Il Mantello Antipioggia": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone sbadiglia sbavando, il mantello antipioggia scola tutto: {A} passa senza una macchia.",
     "Il mantello antipioggia scricchiola come patatine: {A} lo sventola a lato e i leoni corrono là."
    ],
    "perde": [
     "Per una volta che non piove, il vento si offende e strappa via il mantello antipioggia: {A} fa senza."
    ],
    "ferito": [
     "Sotto il mantello antipioggia al sole {A} fa la sauna: esce color aragosta."
    ],
    "male": [
     "Col mantello antipioggia {A} suda, scivola sul proprio sudore e finisce tra le carriole del letame."
    ]
   },
   "navale": {
    "ok": [
     "Gavettoni da ogni parte: scivolano sul mantello antipioggia e {A} resta col panino intatto.",
     "Le ondate colano giù dal mantello come da una grondaia: {A} rema senza un brivido."
    ],
    "perde": [
     "Il vento gonfia il mantello antipioggia come un pallone e lo porta verso il cielo. {A} no."
    ],
    "ferito": [
     "Dal mantello antipioggia l'acqua scola tutta nei sandali di {A}: piedi come spugne."
    ],
    "male": [
     "Il cappuccio del mantello copre gli occhi, la barca va fuori e a {A} restano i cavalli da lavare."
    ]
   }
  },
  "La Vela della Nave": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} butta la vela della nave sui leoni: al buio credono sia notte e si mettono a russare.",
     "La vela della nave si gonfia: i leoni vedono un fantasma gigante e girano al largo di {A}."
    ],
    "perde": [
     "I leoni si infilano sotto la vela della nave e ci fanno una tenda da campeggio: {A} non la rivede."
    ],
    "ferito": [
     "{A} inciampa nella vela della nave e ci si arrotola come un involtino: un'ora per srotolarsi."
    ],
    "male": [
     "La vela della nave si gonfia e solleva {A} fino al tetto delle stalle. Di lì si scende solo per spalare."
    ]
   },
   "navale": {
    "ok": [
     "La vela della nave prende il vento e {A} sfreccia via da tutti, con le zie che salutano dal molo.",
     "Piovono secchiate dalle navi nemiche: {A} si copre con la vela della nave come con un ombrellone."
    ],
    "perde": [
     "Una raffica ruba la vela della nave: vola sul palco imperiale e diventa la tovaglia. {A} rema."
    ],
    "ferito": [
     "La vela della nave sbatte in faccia a {A} a ogni raffica: ora strizza l'occhio a tutti."
    ],
    "male": [
     "La vela della nave porta {A} fuori dall'arena a gran velocità: si ferma contro il portone delle stalle."
    ]
   }
  },
  "Il Tappeto Persiano": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} si arrotola nel tappeto come un involtino: il branco non trova niente da mangiare e va a pranzo.",
     "I leoni si fanno le unghie sul tappeto persiano per tutto il pomeriggio: {A} sorride lì accanto."
    ],
    "perde": [
     "Il tappeto persiano prende il volo come nelle favole e sparisce oltre le mura: {A} fa ciao."
    ],
    "ferito": [
     "Dal tappeto si esce srotolandosi: {A} fa venti giri e cammina di traverso."
    ],
    "male": [
     "Il tappeto si srotola sotto le zampe e {A} ruzzola in mezzo al pagliaio: c'è pure il forcone."
    ]
   },
   "navale": {
    "ok": [
     "Ponte bagnato: {A} ci stende il tappeto persiano e cammina dritto mentre i rivali volano.",
     "Il tappeto appeso alla balaustra para tutti gli schizzi: {A} dietro beve una limonata."
    ],
    "perde": [
     "Il tappeto zuppo pesa come un elefante: {A} molla la presa e il tappeto va tra i pesci."
    ],
    "ferito": [
     "Il tappeto zuppo finisce sulle spalle di {A}: ora il collo pende tutto da una parte."
    ],
    "male": [
     "Il tappeto si apre in acqua e inghiotte il remo: {A} va a riva a nuoto e poi a spazzare i box."
    ]
   }
  },
  "La Vasca da Bagno": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} si chiude nella vasca con la schiuma fino al naso: il branco odia il sapone e va via.",
     "La vasca ha i piedini e {A} la fa camminare: il leone crede sia un bufalo bianco e si scansa."
    ],
    "perde": [
     "{A} dimentica il tappo della vasca aperto, poi pure la vasca: due idraulici la portano a riparare."
    ],
    "ferito": [
     "Scappando con la vasca in testa {A} inciampa: il rubinetto lascia un bernoccolo."
    ],
    "male": [
     "La vasca sfugge sui piedini fino all'abbeveratoio: {A} la rincorre e i muli chiedono di essere lavati."
    ]
   },
   "navale": {
    "ok": [
     "Nell'arena allagata la vasca è una nave di lusso: {A} si stende e rema con la spazzola.",
     "{A} stappa la vasca, la riempie e la svuota a ritmo: avanza a spinta e sorpassa tutti."
    ],
    "perde": [
     "Il tappo della vasca salta: acqua dentro e vasca giù, {A} scende con l'asciugamano."
    ],
    "ferito": [
     "In mezzo alle onde {A} batte la testa contro il rubinetto e vede due rubinetti."
    ],
    "male": [
     "La vasca va dritta nel canale delle stalle: {A} trova una spazzola e un mucchio di asini."
    ]
   }
  },
  "Il Materasso di Paglia": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone salta addosso, {A} alza il materasso di paglia: il leone ci atterra, sbadiglia e non si muove più.",
     "Sul materasso di paglia si stende il leone capo: gli altri fanno piano e passano lontano da {A}."
    ],
    "perde": [
     "Tre leoni si sistemano sul materasso di paglia e non si scollano: {A} non osa svegliarli."
    ],
    "ferito": [
     "La paglia del materasso di paglia punge dappertutto: {A} si gratta per mezz'ora davanti al leone."
    ],
    "male": [
     "{A} si stende un attimo sul materasso di paglia e si sveglia a sera: squalifica, domani si spala."
    ]
   },
   "navale": {
    "ok": [
     "Il materasso di paglia galleggia: {A} ci fa la nanna sopra mentre le navi si speronano senza pietà.",
     "Uno sperone si pianta nel materasso di paglia e non esce più: la nave rivale resta lì, {A} saluta."
    ],
    "perde": [
     "Il materasso di paglia si inzuppa e affonda come un biscotto nel latte. {A} torna a galla."
    ],
    "ferito": [
     "La paglia bagnata del materasso finisce nella tunica: {A} prude fino alla fine della settimana."
    ],
    "male": [
     "Il materasso di paglia si disfa e {A} affonda: a giochi finiti c'è da cambiare la paglia ai cavalli."
    ]
   }
  },
  "La Tenda da Campo": {
   "tag": "",
   "leoni": {
    "ok": [
     "La tenda si chiude da sola attorno a {A}: le belve cercano la porta, sbadigliano e lasciano perdere.",
     "{A} mette la tenda da campo sopra il leone come un cappuccio: lui crede sia notte e dorme."
    ],
    "perde": [
     "Il vento gonfia la tenda, la porta sopra il muro e sparisce. {A} resta sotto il sole, ma in gara."
    ],
    "ferito": [
     "Un'ora a montare la tenda, con il leone che guarda: {A} ha i pollici gonfi dal martello."
    ],
    "male": [
     "La tenda da campo si sgonfia su {A}: lo stalliere la carica sul carro e scarica tutto in stalla."
    ]
   },
   "navale": {
    "ok": [
     "Secchiate dalle navi nemiche: {A} si infila nella tenda sul ponte e beve un tè senza una goccia.",
     "La tenda montata a prua fa da vela e la nave di {A} scappa da tutti."
    ],
    "perde": [
     "La tenda cade in mare aperta, si richiude come una cozza e affonda: {A} fa ciao."
    ],
    "ferito": [
     "Picchetti sul ponte: {A} ne calpesta uno e ora zoppica su un sandalo solo."
    ],
    "male": [
     "La tenda impiglia remi, vele e {A}: la nave è fuori gara e tocca il turno ai cavalli."
    ]
   }
  },
  "Lo Scudo da Parata": {
   "tag": "",
   "leoni": {
    "ok": [
     "Lo scudo da parata è così bello che il branco si ferma ad ammirarlo: {A} passa dietro di loro.",
     "{A} inclina lo scudo da parata, il sole si accende sull'oro e il leone, abbagliato, frena."
    ],
    "perde": [
     "La prima zampata buca lo scudo da parata come un foglio: {A} ne tiene solo il manico."
    ],
    "ferito": [
     "Per non graffiare lo scudo da parata {A} lo tiene a braccia tese per un'ora: non si piegano più."
    ],
    "male": [
     "Lo scudo sottilissimo si piega in due, il leone guarda attraverso e {A} scappa nel pagliaio."
    ]
   },
   "navale": {
    "ok": [
     "I rivali vedono lo scudo da parata, credono sia una parata vera e si tolgono il cappello: {A} passa.",
     "Lo scudo luccicante fa da faro: la flotta amica trova {A} e gli si stringe attorno come un muro."
    ],
    "perde": [
     "Lo scudo da parata si accartoccia al primo schizzo e affonda come stagnola. {A} fa ciao."
    ],
    "ferito": [
     "Lo scudo da parata vola col vento e tira il braccio: {A} ha il gomito indolenzito."
    ],
    "male": [
     "In acqua la doratura si scrosta, l'arbitro vede lo scudo finto e squalifica {A}: pala e carriola."
    ]
   }
  },
  "Le Ginocchiere di Bronzo": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} scivola sulle ginocchiere di bronzo sotto il leone, che si gira a cercare chi fa solletico.",
     "Le ginocchiere di bronzo luccicano al sole: il leone ci si specchia, si sistema la criniera e si scorda {A}."
    ],
    "perde": [
     "Le ginocchiere di bronzo si incollano alla sabbia rovente: {A} le lascia lì e continua senza."
    ],
    "ferito": [
     "{A} scivola sulle ginocchiere di bronzo fino al muro opposto e si rialza con le gambe a X."
    ],
    "male": [
     "Le ginocchiere di bronzo suonano come campane: i leoni arrivano in blocco e {A} finisce alle stalle."
    ]
   },
   "navale": {
    "ok": [
     "Sul ponte bagnato {A} pattina in ginocchio sulle ginocchiere di bronzo e schiva ogni sperone.",
     "Il ponte si inclina: tutti volano in acqua, ma {A} frena sulle ginocchiere di bronzo e resta lì."
    ],
    "perde": [
     "Le ginocchiere di bronzo si slacciano e cadono in acqua: un pesce se le prova. {A} non ci litiga."
    ],
    "ferito": [
     "{A} scivola sulle ginocchiere da prua a poppa dieci volte: la schiena ora protesta."
    ],
    "male": [
     "{A} frena tardi sulle ginocchiere di bronzo, vola oltre il bordo e riemerge tra le stalle."
    ]
   }
  },
  "L'Armatura di Due Taglie in Più": {
   "tag": "",
   "leoni": {
    "ok": [
     "La zampata arriva, ma nell'armatura larga {A} è da un'altra parte: la belva prende il vuoto.",
     "{A} fa entrare anche il domatore nell'armatura larga: le belve vedono due teste e scappano."
    ],
    "perde": [
     "L'armatura di due taglie in più scivola giù al primo passo e si pianta nella sabbia: {A} la lascia."
    ],
    "ferito": [
     "Nell'armatura due taglie in più {A} inciampa nella manica e resta a saltelli."
    ],
    "male": [
     "{A} si perde dentro l'armatura, gira in tondo e sbuca direttamente nella stalla."
    ]
   },
   "navale": {
    "ok": [
     "L'armatura larga fa da botte e tiene l'aria: {A} galleggia con la testa fuori.",
     "La nave si inclina, ma l'armatura resta incastrata in piedi e {A} dentro non si muove di un passo."
    ],
    "perde": [
     "L'armatura si riempie d'acqua: {A} sguscia dal collo e l'armatura va giù, molto comoda."
    ],
    "ferito": [
     "Dentro l'armatura larga l'acqua ci gira per ore: {A} ha le dita a prugna."
    ],
    "male": [
     "L'armatura fa da secchio, beve l'arena intera e {A} va sotto: ripescaggio e turno di striglia."
    ]
   }
  },
  "Il Cappotto di Lana Grossa": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone vede il cappotto di lana, crede sia una pecora anziana, e per rispetto lascia passare {A}.",
     "{A} avanza nel cappotto di lana grossa: le belve vedono una pecora e vanno a cercare il pastore."
    ],
    "perde": [
     "La prima unghiata disfa il cappotto punto dopo punto: a {A} resta in mano un gomitolo."
    ],
    "ferito": [
     "Con la lana che punge {A} si gratta come un cane: rossore fino a domani."
    ],
    "male": [
     "Il cappotto di lana fa girare la testa: {A} si stende sulla paglia delle stalle e lì prende servizio."
    ]
   },
   "navale": {
    "ok": [
     "La lana grossa e unta non beve l'acqua: gli spruzzi scivolano via e {A} passa come niente fosse.",
     "Gli speroni si impigliano nella lana e non tagliano niente: {A} tira e la nave nemica gira."
    ],
    "perde": [
     "Il cappotto beve un mare intero: {A} lo sfila al volo e lui va giù come un sasso."
    ],
    "ferito": [
     "Il cappotto bagnato si restringe e stringe: {A} respira a sorsi piccoli."
    ],
    "male": [
     "La lana zuppa porta {A} dritto sul fondo: ripescaggio e asciugatura nella paglia dei cavalli."
    ]
   }
  },
  "La Canoa": {
   "tag": "",
   "leoni": {
    "ok": [
     "La canoa in testa a {A} sembra un coccodrillo enorme: il leone ci pensa e cambia strada.",
     "{A} si nasconde sotto la canoa capovolta: il leone ci si siede sopra a fare il guardiano."
    ],
    "perde": [
     "{A} pianta la canoa in verticale per fare da muro: resta incastrata nel cancello, e lì rimane."
    ],
    "ferito": [
     "{A} si gira di scatto con la canoa in testa e picchia contro un palo: fronte con bernoccolo."
    ],
    "male": [
     "{A} tenta la fuga remando con la canoa sulla sabbia: l'arbitro ride e indica le stalle."
    ]
   },
   "navale": {
    "ok": [
     "Nell'arena allagata la canoa è la regina: {A} sfila tra le navi grandi come in gita domenicale.",
     "Gli speroni passano sopra la canoa, troppo bassa per loro: {A} rema fischiettando."
    ],
    "perde": [
     "La canoa trova una papera innamorata e le va dietro. {A} salta su una barca vicina."
    ],
    "ferito": [
     "{A} rema sulla canoa sempre dalla stessa parte e gira in tondo: ora vede tutto doppio."
    ],
    "male": [
     "La canoa imbarca acqua: {A} svuota col secchio così bene che il capostalliere offre un posto."
    ]
   }
  },
  "Il Carro del Fieno": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} si tuffa nel fieno e sparisce: il branco cerca, non trova e va a dormire sul lato opposto.",
     "Il carro del fieno rotola in mezzo al branco: le belve ci saltano dentro e lasciano stare {A}."
    ],
    "perde": [
     "Un mulo affamato segue il carro del fieno e lo svuota fino all'ultima paglia: {A} fa senza."
    ],
    "ferito": [
     "Il fieno è pieno di spine: {A} ne esce con paglia nei capelli e nella tunica."
    ],
    "male": [
     "Il carro va dritto alla stalla, che è il suo posto: {A} scende e si trova un rastrello in mano."
    ]
   },
   "navale": {
    "ok": [
     "La nave nemica sperona, ma si ferma in un mucchio di paglia: {A} non sente un colpo.",
     "{A} butta balle di fieno in acqua: diventano isolette e si passa da una all'altra."
    ],
    "perde": [
     "Il fieno si inzuppa, il carro va a fondo e i pesci fanno merenda. {A} si scansa."
    ],
    "ferito": [
     "Il fieno del carro è fradicio: {A} ne esce con un odore di stalla che non va via."
    ],
    "male": [
     "La paglia bagnata porta il carro giù: {A} finisce in stalla a stenderla ad asciugare filo per filo."
    ]
   }
  },
  "La Colonna Finta": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} si infila nella colonna finta da teatro: il branco la prende per arredamento e passa oltre.",
     "Un leone si appoggia alla colonna finta, che fa un passo: lui cade e {A} se la svigna."
    ],
    "perde": [
     "La colonna di cartapesta si sfascia sotto una zampata: di lei restano due riccioli di gesso per {A}."
    ],
    "ferito": [
     "Un cane dell'arena fa pipì sulla colonna finta: {A} esce e nessuno si avvicina."
    ],
    "male": [
     "Il regista di un teatro carica la colonna sul carro: {A} dentro finisce a pulire le stalle degli attori."
    ]
   },
   "navale": {
    "ok": [
     "La colonna vuota galleggia come un tronco: {A} ci sta a cavalcioni e arriva al traguardo.",
     "La colonna piantata a prua sembra un tempio: la flotta rivale non osa toccarla e {A} passa."
    ],
    "perde": [
     "La cartapesta si ammolla e la colonna si disfa come un biscotto. {A} resta con il capitello."
    ],
    "ferito": [
     "La colonna finta rotola in acqua con {A} dentro: capogiro e passo incerto."
    ],
    "male": [
     "La colonna finta va a fondo, la compagnia teatrale pretende il conto e {A} lo salda con la pala."
    ]
   }
  },
  "Il Salvagente di Sughero": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} infila il salvagente di sughero sulla testa del leone: ora ha una bella collana e va a mostrarla.",
     "Il leone prova a sedersi su {A}, rimbalza sul salvagente di sughero e decide di non insistere."
    ],
    "perde": [
     "Il salvagente di sughero si buca su un artiglio e si sbriciola tutto: {A} raccoglie i tappi."
    ],
    "ferito": [
     "Il salvagente di sughero si incastra sotto le ascelle: {A} resta a braccia in su tutto il giorno."
    ],
    "male": [
     "Il salvagente di sughero fa rimbalzare {A} come una palla fino in stalla: là si ferma, e là si spala."
    ]
   },
   "navale": {
    "ok": [
     "La barca si ribalta, ma col salvagente di sughero {A} galleggia come un tappo e saluta le zie.",
     "Gli speroni toccano il salvagente di sughero e rimbalzano via: {A} fa solo un bel giro di valzer."
    ],
    "perde": [
     "Un bambino in tribuna vuole il salvagente di sughero per il bagnetto: {A} glielo lancia."
    ],
    "ferito": [
     "Il salvagente di sughero scivola fino alle caviglie: {A} galleggia a testa in giù e beve mezza arena."
    ],
    "male": [
     "Il salvagente di sughero porta {A} alla deriva nel canale di scarico, che sbuca dritto nelle stalle."
    ]
   }
  },
  "La Cassa del Sarto": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} si veste da domatore con gli abiti della cassa: le belve si siedono ad aspettare il comando.",
     "Un leoncino ha il pupazzo scucito: {A} lo ripara col filo del sarto e mamma leonessa fa la scorta."
    ],
    "perde": [
     "Il sarto torna di fretta, chiude la cassa e la porta a un matrimonio: {A} non fa storie."
    ],
    "ferito": [
     "Cercando il vestito giusto nella cassa, {A} si punge: il dito ora sembra un cetriolo."
    ],
    "male": [
     "{A} si veste da stalliere per confondere i leoni, e il capostalliere ci casca: assunzione."
    ]
   },
   "navale": {
    "ok": [
     "{A} si cambia in marinaio nemico con gli abiti della cassa: nessuno sperona la sua barca.",
     "Buco nella vela: {A} lo rammenda col filo del sarto e la nave riparte prima degli altri."
    ],
    "perde": [
     "La cassa scivola in acqua, gli abiti escono in fila e i rivali se li mettono. {A} resta senza cassa."
    ],
    "ferito": [
     "{A} cuce la vela in mezzo alle onde: si punge sei volte e ha le mani bendate."
    ],
    "male": [
     "Il filo si impiglia al timone, la barca gira in tondo ed esce dall'arena: a {A} tocca la scopa."
    ]
   }
  },
  "Il Paravento": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} fa l'ombra di un leone gigantesco dietro il paravento: il branco, rispettoso, si allontana.",
     "Il leone gira dietro il paravento, ma {A} è già dall'altra parte: gioco a nascondino finché cede."
    ],
    "perde": [
     "Il leone ci soffia sopra e il paravento vola a pezzi: {A} resta in piedi senza riparo."
    ],
    "ferito": [
     "Il paravento si richiude a fisarmonica sulle dita di {A}: pollice a forma di salsiccia."
    ],
    "male": [
     "Dietro il paravento si vede l'ombra di {A} che trema: il branco capisce e insegue fino alle stalle."
    ]
   },
   "navale": {
    "ok": [
     "La nave nemica vede dieci ombre dietro il paravento, conta male e scappa: {A} passa.",
     "Il paravento sulla poppa para il vento e gli schizzi: {A} si pettina senza fretta."
    ],
    "perde": [
     "Il paravento prende vento, si apre come una vela e vola via sopra gli spalti. {A} no."
    ],
    "ferito": [
     "Il paravento sbatte per tutto il tempo sul naso di {A}: naso rosso come un peperone."
    ],
    "male": [
     "Il paravento copre la vista, la barca si schianta contro il molo dei muli: {A} paga il conto in paglia."
    ]
   }
  },
  "L'Armatura del Nonno": {
   "tag": "",
   "leoni": {
    "ok": [
     "L'armatura del nonno puzza di canfora: il leone arriccia il naso e gira al largo di {A}.",
     "{A} apre lo sportello dell'armatura del nonno e racconta le sue guerre: i leoni ascoltano e sbadigliano."
    ],
    "perde": [
     "L'armatura del nonno si sfascia al primo passo: restano le viti e l'odore di canfora. {A} fa un inchino."
    ],
    "ferito": [
     "L'armatura del nonno ha le giunture dure: {A} resta col braccio alzato a salutare per tutta la sera."
    ],
    "male": [
     "Dalla tribuna gridano di non rovinare l'armatura del nonno: {A} si ferma, i leoni no, e si va alle stalle."
    ]
   },
   "navale": {
    "ok": [
     "Dentro l'armatura del nonno c'è tanta aria che {A} galleggia e racconta storie ai pesci.",
     "I rivali riconoscono l'armatura del nonno, si alzano per rispetto e cedono la precedenza a {A}."
    ],
    "perde": [
     "L'armatura del nonno imbarca acqua e va a fondo: {A} sguscia fuori e la saluta come un parente."
    ],
    "ferito": [
     "L'armatura del nonno si bagna e tira fuori l'odore di tre generazioni: {A} gira col naso tappato."
    ],
    "male": [
     "L'armatura del nonno si inceppa e {A} non sale in barca: intanto c'è la stalla da spazzare."
    ]
   }
  },
  "La Cesta del Bucato": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il branco sfila davanti al bucato pulito: {A} è sotto le lenzuola e non ha nessun odore.",
     "{A} chiude il coperchio della cesta e aspetta tra le lenzuola profumate che le belve se ne vadano."
    ],
    "perde": [
     "La cesta del bucato si sfonda al primo salto: le lenzuola volano e {A} resta con una molletta."
    ],
    "ferito": [
     "{A} esce dalla cesta con un lenzuolo annodato al piede e saltella come un sacco."
    ],
    "male": [
     "La lavandaia consegna la cesta alla stalla con {A} dentro: c'è da lavare le coperte dei cavalli."
    ]
   },
   "navale": {
    "ok": [
     "La cesta intrecciata galleggia: {A} ci siede sopra e usa un lenzuolo come vela.",
     "{A} stende le lenzuola della cesta sul ponte: gli spruzzi finiscono nel bucato."
    ],
    "perde": [
     "La cesta fa acqua come un colabrodo: affonda con tutte le lenzuola e {A} salta via."
    ],
    "ferito": [
     "Il lenzuolo bagnato si avvolge intorno a {A}, che cammina come una mummia."
    ],
    "male": [
     "La corrente porta la cesta nel lavatoio delle stalle: lì c'è la spugna pronta per {A}."
    ]
   }
  },
  "Il Ritratto dell'Imperatore": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} alza il ritratto dell'imperatore: il domatore si inchina e le belve sono richiamate di corsa.",
     "Il leone si fa serio davanti al ritratto, come davanti al capo: si siede e {A} passa in punta di piedi."
    ],
    "perde": [
     "Il pittore vuole correggere il naso del ritratto: lo riporta in bottega e {A} resta allo scoperto."
    ],
    "ferito": [
     "Per tenere il ritratto dritto in faccia a tutti {A} ha le braccia che tremano come foglie."
    ],
    "male": [
     "Il leone graffia l'imperatore dipinto: la colpa va a {A}, che passa la notte a pulire stalle."
    ]
   },
   "navale": {
    "ok": [
     "La nave nemica vede il ritratto, i marinai fanno il saluto e si fermano: {A} passa in parata.",
     "Il ritratto appeso a prua ferma ogni sperone: nessuno vuole ammaccare l'imperatore, e {A} avanza."
    ],
    "perde": [
     "Il ritratto cade in mare: tre marinai lo ripescano, lo portano a corte e {A} non lo rivede."
    ],
    "ferito": [
     "La cornice del ritratto si impiglia al braccio di {A}: per liberarsi, un polso storto."
    ],
    "male": [
     "Il ritratto si bagna, l'imperatore si offende e {A} va ad asciugare le code dei cavalli."
    ]
   }
  },
  "La Rete da Tennis": {
   "tag": "",
   "leoni": {
    "ok": [
     "La rete da tennis divide l'arena a metà: i leoni si annoiano a guardarla e {A} dalla sua parte fa merenda.",
     "Il leone tira un sassolino oltre la rete da tennis, {A} lo rimanda: parte un lunghissimo set."
    ],
    "perde": [
     "La rete da tennis è vecchia: al primo tiro del leone si strappa in due e {A} ne resta senza."
    ],
    "ferito": [
     "{A} scavalca la rete da tennis come un campione, ci resta impigliato un piede: ora zoppica a saltelli."
    ],
    "male": [
     "La rete da tennis cade su {A} invece che sui leoni: un bel pacco, che il fattorino porta alle stalle."
    ]
   },
   "navale": {
    "ok": [
     "{A} tende la rete da tennis tra due pali: le barche ci si impigliano e il resto della flotta fa la coda.",
     "Lanciano pesci dalle navi nemiche: {A} li ferma con la rete da tennis e li restituisce al mare."
    ],
    "perde": [
     "La rete da tennis finisce sott'acqua e si riempie di pesci: un pescatore se la porta via e ringrazia {A}."
    ],
    "ferito": [
     "La rete da tennis si attorciglia alle gambe di {A}: cammina ora a passetti da pinguino."
    ],
    "male": [
     "{A} lancia la rete da tennis, aggancia la propria barca e la rovescia: bagno, poi stalle da pulire."
    ]
   }
  },
  "Lo Scudo di Ghiaccio": {
   "tag": "",
   "leoni": {
    "ok": [
     "Che caldo: le belve leccano lo scudo di ghiaccio come un gelato e {A} passa dietro.",
     "La zampa tocca lo scudo gelido, il leone la ritira in fretta e {A} sorride al fresco."
    ],
    "perde": [
     "Sotto il sole lo scudo di ghiaccio diventa una pozzanghera: {A} guarda l'ultima goccia."
    ],
    "ferito": [
     "Tenendo lo scudo ghiacciato {A} ha le dita viola e non riesce a chiuderle."
    ],
    "male": [
     "Lo scudo si scioglie davanti al branco: {A} scivola sulla pozza e fino al fieno delle stalle."
    ]
   },
   "navale": {
    "ok": [
     "{A} scivola in piedi sullo scudo di ghiaccio come su una slitta e passa tra le navi.",
     "Lo scudo gela l'acqua intorno alla nave nemica, che resta incollata: {A} saluta."
    ],
    "perde": [
     "In acqua lo scudo di ghiaccio si scioglie come una zolletta: {A} rimane con l'impugnatura."
    ],
    "ferito": [
     "Sdraiarsi sullo scudo di ghiaccio non era un'idea: {A} si ritrova col mal di pancia."
    ],
    "male": [
     "Lo scudo di ghiaccio si rompe, {A} si bagna fino al collo e gli arbitri consegnano una ramazza."
    ]
   }
  },
  "La Barca a Remi Bucata": {
   "tag": "",
   "leoni": {
    "ok": [
     "La barca capovolta fa da guscio: {A} sta sotto, i leoni guardano dal buco e si annoiano.",
     "{A} si siede nella barca e rema sulla sabbia facendo il verso del mare: il branco, stupito, se ne va."
    ],
    "perde": [
     "Il leone infila la testa nel buco e la barca resta a fargli da collare. {A} gliela lascia."
    ],
    "ferito": [
     "Remare sulla sabbia è un brutto affare: {A} ha i palmi a vesciche."
    ],
    "male": [
     "La barca si sfalda, i leoni ci si fanno le unghie e {A} raccoglie i trucioli nel fienile."
    ]
   },
   "navale": {
    "ok": [
     "La barca affonda piano: {A} svuota col secchiello a ritmo e arriva prima che l'acqua arrivi alla panca.",
     "Dal buco entra l'acqua, {A} ci ficca il dito e rema con l'altra mano fino al traguardo."
    ],
    "perde": [
     "La barca bucata si arrende: scende con calma come un biscotto, {A} passa su quella di un amico."
    ],
    "ferito": [
     "{A} svuota col secchiello per un'ora intera: ora ha le spalle come due pagnotte."
    ],
    "male": [
     "Il buco vince sul secchiello: barca a fondo, e {A} va a lavorare al lavatoio delle stalle."
    ]
   }
  },
  "Il Profumo che Tiene Lontane le Belve": {
   "tag": "",
   "leoni": {
    "ok": [
     "Due spruzzi di profumo antibelve: i leoni si tappano il muso e girano al largo di {A}.",
     "Il profumo antibelve è così forte che il leone apre il cancello e indica a {A} l'aria buona."
    ],
    "perde": [
     "{A} spruzza come in piena estate e il profumo antibelve finisce: resta la boccetta vuota."
    ],
    "ferito": [
     "Il profumo antibelve finisce negli occhi: {A} piange e il leone porge un fazzoletto."
    ],
    "male": [
     "{A} si versa addosso tutto il profumo antibelve: le mucche si innamorano e portano tutto in stalla."
    ]
   },
   "navale": {
    "ok": [
     "Due gocce di profumo antibelve in acqua e persino le navi girano al largo di {A}.",
     "I rematori nemici annusano il profumo antibelve e mollano i remi per tapparsi il naso: {A} sfila."
    ],
    "perde": [
     "La boccetta di profumo antibelve cade in acqua: ora l'arena profuma e {A} non la trova più."
    ],
    "ferito": [
     "Il profumo antibelve allontana pure gli amici: {A} passa la battaglia a parlare coi gabbiani."
    ],
    "male": [
     "Il vento rimanda il profumo addosso a {A}: un capogiro, un tuffo e poi le stalle da profumare."
    ]
   }
  },
  "Il Gilet Imbottito": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il gilet imbottito è morbidissimo: il leone ci appoggia la testa e {A} fa da cuscino, al calduccio.",
     "Dalle tasche del gilet imbottito {A} tira fuori biscotti per tutti: i leoni si mettono in fila educati."
    ],
    "perde": [
     "Un leone anziano ha freddo: {A} gli mette il gilet imbottito addosso e non ha il coraggio di riprenderlo."
    ],
    "ferito": [
     "Col gilet imbottito {A} scappa dai leoni e suda come una pentola: ora ha la faccia color pomodoro."
    ],
    "male": [
     "In tasca al gilet c'è una salsiccia: {A} scappa dal leone fino in stalla, chiude la porta e ci resta."
    ]
   },
   "navale": {
    "ok": [
     "{A} galleggia a pancia in su col gilet imbottito e saluta le barche che passano. ¦ Comodissimo.",
     "Una nave urta {A} di striscio: il gilet fa boing e rimanda il rivale dall'altra parte dell'arena."
    ],
    "perde": [
     "Come una spugna, il gilet imbottito beve tutta l'acqua: {A} lo sfila per restare a galla."
    ],
    "ferito": [
     "Il gilet imbottito bagnato pesa come un sacco: a fine battaglia {A} ha un mal di schiena da record."
    ],
    "male": [
     "Il gilet si gonfia e incastra {A} nella barca: si libera a battaglia finita. Punizione, le stalle."
    ]
   }
  },
  "L'Elmo da Minatore": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} accende la candela dell'elmo da minatore in faccia al leone, che strizza gli occhi e si gira.",
     "Il leone si mette a seguire la candela dell'elmo da minatore come una falena: {A} lo porta al recinto."
    ],
    "perde": [
     "Un minatore scende in arena: «È il mio elmo!». Lo sfila a {A} e torna al lavoro."
    ],
    "ferito": [
     "La candela dell'elmo da minatore cola cera sul naso di {A}, che scappa dai leoni strizzando gli occhi."
    ],
    "male": [
     "La candela si spegne, {A} infila il corridoio sbagliato e finisce al buio tra i somari, con la brusca."
    ]
   },
   "navale": {
    "ok": [
     "Col lumino dell'elmo da minatore {A} trova il varco tra le navi e passa senza toccare nessuno.",
     "I rivali vedono una lucina in arrivo, credono sia il faro e girano al largo: {A} li ringrazia."
    ],
    "perde": [
     "Un'onda spegne la candela e si porta via l'elmo da minatore: {A} lo vede affondare."
    ],
    "ferito": [
     "L'elmo da minatore si riempie d'acqua come un secchio: per tutto il turno a {A} piove sul naso."
    ],
    "male": [
     "Al buio della candela spenta, {A} rema contro il muro delle stalle: tocca riparare le assi."
    ]
   }
  },
  "Il Paraurti della Biga": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone salta addosso a {A}, rimbalza sul paraurti della biga, fa due capriole e ne vuole ancora.",
     "Nel paraurti lucido il leone vede la sua criniera, se la sistema a lungo e di {A} si scorda."
    ],
    "perde": [
     "Il padrone della biga viene a riprendere il paraurti con la multa in mano: {A} glielo ridà."
    ],
    "ferito": [
     "Il leone spinge sul paraurti e {A} fa dieci metri di scivolone: il fondoschiena brucia ancora."
    ],
    "male": [
     "Il leone rimbalza sul paraurti e sfonda le stalle: chi ripara tutto? {A}, che lascia la gara."
    ]
   },
   "navale": {
    "ok": [
     "La nave nemica sperona il paraurti della biga, rimbalza indietro e finisce contro i suoi amici: {A} applaude.",
     "{A} mette il paraurti sul fianco della barca: ogni urto rimbalza e a bordo non entra una goccia."
    ],
    "perde": [
     "Al terzo urto il paraurti si stacca e va a fondo: {A} resta con due viti in mano."
    ],
    "ferito": [
     "Ogni rimbalzo sul paraurti fa saltare {A} come una frittata: ora ha il singhiozzo."
    ],
    "male": [
     "Il paraurti rimbalza troppo: la barca di {A} vola oltre il muro tra i somari. Gara finita, striglia in mano."
    ]
   }
  },
  "Il Baule di Viaggio": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} si chiude nel baule di viaggio: il leone ci si sdraia sopra, si scalda al sole e poi va a bere.",
     "Il leone apre il baule di viaggio, vede {A} tra i calzini da lavare e richiude subito."
    ],
    "perde": [
     "Un facchino carica il baule di viaggio sul carro per le vacanze: {A} salta giù giusto in tempo."
    ],
    "ferito": [
     "Il baule di viaggio scatta sul mantello di {A}, che resta a tirare a strattoni per un'ora."
    ],
    "male": [
     "La serratura del baule scatta con {A} dentro: il baule viene scaricato dritto in stalla."
    ]
   },
   "navale": {
    "ok": [
     "La barca affonda, il baule di viaggio galleggia: {A} ci si siede e si fa portare a riva dall'onda.",
     "Da dentro il baule di viaggio {A} spunta con un ombrellino: i rivali ridono e si scordano di speronare."
    ],
    "perde": [
     "Il baule di viaggio di {A} parte per conto suo sulla corrente, con tutti i ricambi dentro."
    ],
    "ferito": [
     "{A} sta a fisarmonica nel baule per tutta la battaglia: ora cammina a zig zag."
    ],
    "male": [
     "Il baule si riempie d'acqua e {A} va a fondo con i vestiti: poi stende tutto nelle stalle."
    ]
   }
  },
  "Lo Scudo di Vimini": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone si fa le unghie sullo scudo di vimini, contentissimo: finisce la manicure e saluta {A}.",
     "{A} fa scricchiolare lo scudo di vimini: il leone ci sente la cesta del veterinario e se la squaglia."
    ],
    "perde": [
     "Il leone si prende lo scudo di vimini come cuccia, ci gira dentro tre volte e a {A} non resta niente."
    ],
    "ferito": [
     "Per non farsi vedere {A} passa un'ora dietro lo scudo di vimini, a fare la rana: ora cammina a saltelli."
    ],
    "male": [
     "Lo scudo di vimini si sfilaccia: in mano a {A} resta un mazzo di rametti, giusto per spazzare le stalle."
    ]
   },
   "navale": {
    "ok": [
     "Lo scudo di vimini galleggia come un cesto di frutta: {A} ci si siede e naviga tra i rivali.",
     "I rivali credono sia il cesto della merenda, si fermano a guardare e {A} li supera fischiettando."
    ],
    "perde": [
     "Una papera sale sullo scudo di vimini e parte con lui come su una zattera: {A} la saluta."
    ],
    "ferito": [
     "L'acqua passa tra i vimini e {A} si siede in mezzo alla fontanella: pantaloni zuppi e freddo al sedere."
    ],
    "male": [
     "Lo scudo di vimini fa acqua da mille buchi: {A} affonda, e adesso lava i secchi nelle stalle."
    ]
   }
  },
  "La Zattera di Barili": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} rotola un barile della zattera tra i leoni: ci giocano come i gatti col gomitolo, tutto il giorno.",
     "I leoni salgono sulla zattera di barili, che rotola: cadono, ci riprovano e si dimenticano di {A}."
    ],
    "perde": [
     "Si sgancia la corda: la zattera di {A} rotola a pezzi dentro la cantina e non torna."
    ],
    "ferito": [
     "{A} corre sui barili della zattera per scappare: patatrac, ora ha un ginocchio color prugna."
    ],
    "male": [
     "La zattera di barili rotola fino alle stalle con {A} sopra: là serve chi svuota i secchi."
    ]
   },
   "navale": {
    "ok": [
     "La zattera di barili galleggia meglio di tutte le navi: {A} ci si stende a prendere il sole.",
     "Le navi si speronano e finiscono in mille pezzi: la zattera di barili assorbe l'urto e {A} ci ride sopra."
    ],
    "perde": [
     "Un mercante riconosce i suoi barili, slega la zattera e se li porta via: {A} cambia barca."
    ],
    "ferito": [
     "La zattera di barili rotola sotto i piedi: {A} fa il salto in lungo e ora ha la schiena a pezzi."
    ],
    "male": [
     "Un barile della zattera perde salamoia su tutta la flotta: squalifica, e {A} va a lavare le stalle."
    ]
   }
  },
  "Il Mantello di Piume": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} scuote il mantello di piume sotto il naso dei leoni: ridono di solletico e scappano.",
     "I leoni credono che sia arrivato un pavone reale, si mettono in posa e lasciano passare {A}."
    ],
    "perde": [
     "Un leone acchiappa il mantello di piume di {A} e ci gioca come un gattone: ne resta una piuma sola."
    ],
    "ferito": [
     "Il mantello di piume solletica il collo di {A} mentre scappa: ora ride senza motivo e non smette."
    ],
    "male": [
     "Scappando, {A} semina tutte le piume del mantello per l'arena: per punizione, scopa e stalle."
    ]
   },
   "navale": {
    "ok": [
     "{A} sventola il mantello di piume, i rivali si fermano a guardare che bello e sbattono tra loro.",
     "Le piume del mantello sono impermeabili come quelle di un'anatra: a {A} l'acqua scivola addosso."
    ],
    "perde": [
     "Il vento strappa a {A} il mantello di piume, che si allontana sull'acqua insieme alle anatre."
    ],
    "ferito": [
     "Le piume bagnate si appiccicano addosso a {A}: per tutto il giorno sembra un pollo sotto la pioggia."
    ],
    "male": [
     "{A} prova a volare col mantello di piume, cade in acqua e va a finire dai polli delle stalle."
    ]
   }
  },
  "La Gondola": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} canta dalla gondola con tutto il fiato: il leone si siede commosso e batte le zampe a tempo.",
     "{A} porta il leone in gondola per un giro romantico: cullato, il leone si addormenta."
    ],
    "perde": [
     "Un turista paga il biglietto e sale: la gondola parte con lui e {A} resta sulla sabbia."
    ],
    "ferito": [
     "Sulla sabbia {A} spinge la gondola per scappare dai leoni: ora ha le braccia che non rispondono."
    ],
    "male": [
     "La gondola di {A} si pianta nel letame: per tirarla fuori serve un mese intero nelle stalle."
    ]
   },
   "navale": {
    "ok": [
     "{A} passa tra le navi in gondola cantando: i rivali si fermano ad applaudire e si urtano tra loro.",
     "La gondola sguscia tra due navi che si scontrano: {A} si aggiusta il cappello e saluta."
    ],
    "perde": [
     "Due navi stringono la gondola, che diventa una fisarmonica: a {A} resta in mano solo il remo."
    ],
    "ferito": [
     "{A} rema in piedi sulla gondola, prende una trave in fronte e ora ha un bel bernoccolo."
    ],
    "male": [
     "{A} rema in gondola senza guardare e attracca tra i somari: gara finita, ecco la scopa."
    ]
   }
  },
  "Lo Sgabello della Taverna": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} punta le quattro gambe dello sgabello come al circo: il leone si siede e aspetta il prossimo numero.",
     "{A} offre lo sgabello al leone anziano: quello si siede, sospira e di rincorrere gente non ha più voglia."
    ],
    "perde": [
     "L'oste arriva in arena: «Lo sgabello è mio!». Lo riprende e {A} resta a mani vuote davanti ai leoni."
    ],
    "ferito": [
     "Il leone tira una gamba dello sgabello e {A} fa un tiro alla fune: ora le braccia non si alzano."
    ],
    "male": [
     "Lo sgabello perde una gamba e {A} va giù: fuori gara. Con tre gambe è buono giusto per mungere in stalla."
    ]
   },
   "navale": {
    "ok": [
     "La barca affonda, lo sgabello galleggia: {A} ci si siede sopra e aspetta comodamente la fine.",
     "{A} punta le gambe dello sgabello contro la prua nemica e la tiene a distanza tutto il giro."
    ],
    "perde": [
     "Un pescatore prende all'amo lo sgabello, tutto contento, e se lo porta a casa: {A} resta in barca."
    ],
    "ferito": [
     "Seduto sullo sgabello che galleggia, {A} dondola per un'ora e ora ha il mal di mare."
    ],
    "male": [
     "Lo sgabello gira su se stesso e butta {A} fuori dalla barca: gara finita, comincia il forcone."
    ]
   }
  },
  "La Grata della Finestra": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone appoggia il muso alla grata della finestra e guarda {A} come un gatto davanti ai pesci: non entra.",
     "{A} passa i biscotti tra le sbarre della grata: il leone li prende educato e fa la coda."
    ],
    "perde": [
     "Il padrone di casa riconosce la sua grata e la rimonta sulla finestra: {A} dà pure una mano."
    ],
    "ferito": [
     "{A} infila la testa nella grata per salutare il leone: per uscirne, un'ora di tira e molla."
    ],
    "male": [
     "La grata arrugginita si sbriciola davanti ai leoni: {A} perde la faccia, i Giochi e il pomeriggio, a spalare."
    ]
   },
   "navale": {
    "ok": [
     "{A} infila i remi nemici tra le sbarre della grata: le barche restano ferme lì, in coda.",
     "La nave nemica sperona la grata della finestra: la prua si incastra e {A} saluta con comodo."
    ],
    "perde": [
     "La grata di ferro non galleggia: {A} la vede scendere dritta dritta fino in fondo."
    ],
    "ferito": [
     "L'acqua passa tra le sbarre della grata: {A} si prende tutte le onde in faccia, una per una."
    ],
    "male": [
     "{A} usa la grata come barca e scopre i buchi: giù a picco, e poi a fare il bagno ai cavalli."
    ]
   }
  },
  "Il Corsetto Rigido": {
   "tag": "",
   "leoni": {
    "ok": [
     "Col corsetto rigido {A} non muove un dito: il leone crede sia una statua e passa oltre.",
     "Il leone prova a mordicchiare il corsetto di {A}, duro come una panca: sbuffa e se ne va."
    ],
    "perde": [
     "Scappando dai leoni i lacci del corsetto scoppiano: il corsetto vola via e {A} finalmente respira."
    ],
    "ferito": [
     "Il corsetto stringe così tanto che {A} corre dai leoni senza fiato e ora parla con la vocina."
    ],
    "male": [
     "Col corsetto {A} non riesce a piegarsi per schivare: alle stalle serve uno spaventapasseri, eccolo."
    ]
   },
   "navale": {
    "ok": [
     "La barca si rompe e {A} col corsetto fa la tavola: galleggia come un'asse fino a riva.",
     "Col corsetto {A} non si piega di un dito: i rivali lo scambiano per l'albero maestro e passano lontano."
    ],
    "perde": [
     "Il corsetto bagnato si stringe troppo: {A} lo slaccia al volo e quello se ne va a fondo."
    ],
    "ferito": [
     "Il corsetto bagnato diventa di legno: per un giorno intero {A} non riesce più a sedersi."
    ],
    "male": [
     "Col corsetto {A} non riesce a remare: la barca va alla deriva. Gara finita, ci sono somari da strigliare."
    ]
   }
  },
  "La Statua di Cartongesso": {
   "tag": "",
   "leoni": {
    "ok": [
     "Nella statua di cartongesso {A} resta in posa: il leone la crede un monumento e gira al largo.",
     "Il leone si inchina davanti alla statua di cartongesso dell'eroe, e {A} dentro ringrazia con la voce grossa."
    ],
    "perde": [
     "Il leone ci si strofina troppo: la statua di cartongesso va in briciole e {A} esce sotto la polvere."
    ],
    "ferito": [
     "{A} sta immobile nella statua di cartongesso per due ore: ora ha il torcicollo da eroe."
    ],
    "male": [
     "{A} si nasconde nella statua di cartongesso e i facchini la scaricano in stalla, forcone al fianco."
    ]
   },
   "navale": {
    "ok": [
     "I rivali vedono un gigante in piedi sulla barca, fanno dietrofront e {A} dentro ride piano.",
     "La statua di cartongesso di {A} fa ombra sulla barca: i nemici la credono un tempio e girano al largo."
    ],
    "perde": [
     "Il primo schizzo basta: la statua di cartongesso di {A} si scioglie in una pappetta bianca."
    ],
    "ferito": [
     "Il cartongesso bagnato si incolla a {A}, che ora sembra un fornaio dopo il turno."
    ],
    "male": [
     "La statua si scioglie e impasta i remi: la barca di {A} non va più, e tocca grattare le stalle."
    ]
   }
  },
  "La Giacca da Apicoltore": {
   "tag": "",
   "leoni": {
    "ok": [
     "I leoni vedono la retina sul viso di {A}, pensano all'ape e scappano: si sa, pungono.",
     "La giacca da apicoltore sa di miele: il leone la lecca tutta, sbadiglia e lascia in pace {A}."
    ],
    "perde": [
     "Le api si riprendono la giacca da apicoltore e ci fanno il nido: {A} la lascia lì e scappa."
    ],
    "ferito": [
     "Sotto la giacca da apicoltore {A} non vede bene, inciampa nella retina e perde un sandalo."
    ],
    "male": [
     "La retina si impiglia al cancello: per una scala il capo stalliere vuole da {A} un mese di stalle."
    ]
   },
   "navale": {
    "ok": [
     "La giacca da apicoltore è gonfia d'aria: {A} galleggia come un palloncino e nessuno si avvicina.",
     "Arriva {A} con la retina, i rivali gridano «Api!» e si tuffano tutti: la barca resta all'asciutto."
    ],
    "perde": [
     "Un'ondata riempie la giacca da apicoltore e la porta via: {A} resta a braccia nude."
    ],
    "ferito": [
     "La retina si riempie d'acqua: {A} beve tutta la battaglia e ora fa glu glu quando parla."
    ],
    "male": [
     "Uno sciame segue la giacca fin dentro la barca: {A} scappa e si chiude in stalla, da oggi casa sua."
    ]
   }
  },
  "I Parastinchi": {
   "tag": "",
   "leoni": {
    "ok": [
     "I leoni annusano i parastinchi di {A}, sentono odore di fine partita e se ne vanno schifati.",
     "Il leone lecca i parastinchi lucidi di {A}, ci si specchia e si scorda del resto."
    ],
    "perde": [
     "Un calciatore in tribuna ha la partita tra poco: si fa ridare i parastinchi e {A} resta a gambe nude."
    ],
    "ferito": [
     "Il leone tira la fibbia di un parastinco e {A} gira come un compasso: ora il polpaccio è indolenzito."
    ],
    "male": [
     "I parastinchi coprono solo gli stinchi: il leone lecca il resto e {A} si arrende dal solletico. Alle stalle."
    ]
   },
   "navale": {
    "ok": [
     "Un rivale tira un calcio alla barca di {A}, trova i parastinchi e torna a casa zoppicando.",
     "{A} batte i parastinchi come nacchere, i rivali si mettono a ballare e la loro nave va alla deriva."
    ],
    "perde": [
     "I parastinchi di {A} si sfibbiano e vanno a galla da soli: se li pesca un rematore nemico."
    ],
    "ferito": [
     "{A} sta a mollo fino alle ginocchia tutta la battaglia: i parastinchi fanno ruggine e le gambe prudono."
    ],
    "male": [
     "I parastinchi di ferro non aiutano a nuotare: {A} esce dalla gara e si ritrova una pala in mano."
    ]
   }
  },
  "La Casetta del Cane": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} entra a quattro zampe nella casetta: il leone legge «Cane» e gira alla larga.",
     "Il leone infila il muso nella casetta, trova {A} che ringhia e si scusa di aver disturbato."
    ],
    "perde": [
     "Il cane arriva e rivuole la casetta: {A} esce, lui entra e chiude la porta col naso."
    ],
    "ferito": [
     "{A} si ficca nella casetta del cane, che calza stretta: per uscire serve un'ora e la schiena protesta."
    ],
    "male": [
     "La casetta rotola con {A} dentro fino alla stalla, e il cane resta a controllare che pulisca."
    ]
   },
   "navale": {
    "ok": [
     "La casetta del cane galleggia e {A} ci sta a gattoni al timone: le navi la scansano.",
     "Una cuccia in mare? I rivali temono un mastino e invertono la rotta: {A} sorride."
    ],
    "perde": [
     "Il cane nuota fin lì, si riprende la casetta e la spinge a riva: {A} salta su un'altra barca."
    ],
    "ferito": [
     "La casetta si rovescia: {A} esce gocciolando e si scuote come un cane per mezz'ora."
    ],
    "male": [
     "La casetta del cane si riempie d'acqua e affonda: {A} ora lava i cani delle stalle, uno a uno."
    ]
   }
  },
  "Il Fenicottero Gonfiabile": {
   "tag": "r",
   "leoni": {
    "ok": [
     "{A} alza il fenicottero gonfiabile: il leone vede un uccello rosa di tre metri e va sotto una panca.",
     "Il leone abbraccia il fenicottero gonfiabile, se ne innamora e {A} li lascia a tubare in pace."
    ],
    "perde": [
     "Il leone mordicchia il fenicottero di {A}: psss, l'aria finisce e resta un calzino rosa."
    ],
    "ferito": [
     "Il fenicottero gonfiabile parte come un razzo e trascina {A}: ora ha sabbia pure nelle orecchie."
    ],
    "male": [
     "Il fenicottero si sgonfia facendo psss e {A} vola nel letamaio: il lavoro è subito trovato."
    ]
   },
   "navale": {
    "ok": [
     "{A} galleggia sul fenicottero gonfiabile con un bicchiere di succo, mentre le navi si distruggono.",
     "{A} fa allungare il collo al fenicottero gonfiabile: i rivali ridono così tanto che si scontrano."
    ],
    "perde": [
     "Una prua buca il fenicottero di {A}, che schizza via a zigzag oltre gli spalti."
    ],
    "ferito": [
     "{A} si arrampica sul fenicottero gonfiabile, scivola tre volte e ora ha il fiatone."
    ],
    "male": [
     "Psss: il fenicottero molla {A} a metà battaglia. Fuori dai Giochi, c'è tanto fieno da spostare."
    ]
   }
  },
  "Il Coperchio della Pentola": {
   "tag": "r",
   "leoni": {
    "ok": [
     "{A} picchia sul coperchio della pentola: GONG! I leoni credono sia pronto e corrono in cucina.",
     "Sul coperchio della pentola {A} serve due polpette: il leone si siede composto e aspetta il bis."
    ],
    "perde": [
     "La pentola bolle, fischia e rivuole il suo coperchio: il cuoco arriva di corsa e {A} lo consegna."
    ],
    "ferito": [
     "{A} suona il coperchio della pentola troppo forte: ora ha le orecchie che fanno ancora gong."
    ],
    "male": [
     "GONG! Il coperchio fa capire ai leoni che è ora di pranzo, e l'ospite è {A}: si scappa nelle stalle."
    ]
   },
   "navale": {
    "ok": [
     "{A} usa il coperchio della pentola come remo tondo: la barca gira come un ballerino e schiva tutto.",
     "Uno spruzzo gigante arriva: {A} alza il coperchio della pentola e l'acqua fa solo «tlin»."
    ],
    "perde": [
     "Il coperchio della pentola vola in acqua e un polpo se lo mette per cappello: {A} non insiste."
    ],
    "ferito": [
     "{A} resta col coperchio della pentola in testa e la vista gira: nessuno riesce a sfilarlo."
    ],
    "male": [
     "Col coperchio della pentola {A} prova a tappare il buco nella barca: troppo piccolo, si va alle stalle."
    ]
   }
  },
  "L'Accappatoio": {
   "tag": "",
   "leoni": {
    "ok": [
     "L'imperatore vede l'accappatoio, crede di essere alle terme e fa portare via le belve: {A} si rilassa.",
     "Il leone vede {A} in accappatoio, aspetta il suo bagno e si mette in fila con l'asciugamano."
    ],
    "perde": [
     "L'accappatoio si impiglia al chiodo del cancello e resta lì appeso: {A} continua in tunica."
    ],
    "ferito": [
     "{A} scappa in accappatoio, la cintura si impiglia e la caviglia si gira."
    ],
    "male": [
     "In accappatoio non si combatte: il giudice squalifica {A} e consegna guanti e secchio."
    ]
   },
   "navale": {
    "ok": [
     "La nave nemica vede l'accappatoio, crede sia l'ora del bagno e va a cambiarsi: {A} passa.",
     "Secchiate dappertutto: l'accappatoio beve tutto e sotto {A} resta al caldo."
    ],
    "perde": [
     "L'accappatoio si inzuppa e pesa come una coperta: {A} se lo sfila e saluta mentre va a fondo."
    ],
    "ferito": [
     "L'accappatoio zuppo pesa sul collo: {A} ha la testa di lato per tutta la sera."
    ],
    "male": [
     "L'accappatoio aperto al vento porta {A} via dall'arena: fuori c'è solo la stalla, con la pala."
    ]
   }
  },
  "Il Cappello di Paglia": {
   "tag": "",
   "leoni": {
    "ok": [
     "Caldo feroce: {A} mette il cappello di paglia sul muso del leone, che si gode l'ombra e si stende.",
     "Il leone annusa il cappello di paglia, lo crede un nido e resta fermo a guardarlo: {A} va avanti."
    ],
    "perde": [
     "Un cavallo sporge la testa e si mangia il cappello di paglia in due bocconi. {A} saluta il nastro."
    ],
    "ferito": [
     "Il cappello di paglia ha un buco in cima: il sole lascia un bollo rosso sulla testa di {A}."
    ],
    "male": [
     "Il cappello di paglia scivola sugli occhi: {A} cammina alla cieca fino alla mangiatoia dei cavalli."
    ]
   },
   "navale": {
    "ok": [
     "Con il cappello di paglia {A} svuota la barca un cappello alla volta, con calma da contadino.",
     "Il cappello di paglia ripara dal sole e dagli spruzzi: {A} si fa vedere elegante e la flotta saluta."
    ],
    "perde": [
     "Il cappello di paglia di {A} vola in acqua e una papera se lo mette in testa: non lo molla più."
    ],
    "ferito": [
     "Il cappello inzuppato pesa sulla testa di {A} come un cocomero: collo stanco fino a sera."
    ],
    "male": [
     "Il cappello vola, {A} si tuffa a riprenderlo e sbuca dal canale delle stalle, con il forcone."
    ]
   }
  },
  "Il Costume da Pecora": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il cane pastore dell'arena crede alla pecora e fa la guardia a {A}: nel costume da pecora è intoccabile.",
     "Il leone pieno come un uovo vede {A} nel costume da pecora, sospira «no grazie» e si volta dall'altra."
    ],
    "perde": [
     "Il costume da pecora è così morbido che il leone ci fa la cuccia: {A} ci rinuncia e resta in tunica."
    ],
    "ferito": [
     "{A} suda nel costume da pecora e la lana si incolla: ora prude dappertutto e bela."
    ],
    "male": [
     "Il pastore vede il costume da pecora e riporta {A} all'ovile, dentro le stalle: c'è da pulire."
    ]
   },
   "navale": {
    "ok": [
     "I marinai vedono una pecora in mare, si commuovono e issano a bordo {A} col costume da pecora.",
     "Il costume da pecora ha tanta lana che {A} galleggia come un batuffolo e bela ai rivali."
    ],
    "perde": [
     "Il costume da pecora si inzuppa: {A} sguscia fuori, e il costume affonda belando."
    ],
    "ferito": [
     "Il costume da pecora, asciugato al sole, si restringe di tre taglie: {A} cammina a braccia aperte."
    ],
    "male": [
     "La lana del costume da pecora beve mezza arena: {A} va giù piano e il turno dopo è alle stalle."
    ]
   }
  },
  "La Coperta della Nonna": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} stende la coperta della nonna: il branco la vede, si commuove e si sdraia a ronfare.",
     "Un leone nervoso vede i fiori cuciti a mano sulla coperta, si calma e accompagna {A} all'uscita."
    ],
    "perde": [
     "La nonna di qualcuno in tribuna riconosce il punto: la coperta è sua e {A} gliela rende."
    ],
    "ferito": [
     "Sotto la coperta di lana a mezzogiorno {A} suda così tanto che vede doppio."
    ],
    "male": [
     "La coperta della nonna fa così caldo che {A} si assopisce in campo: risveglio nella mangiatoia."
    ]
   },
   "navale": {
    "ok": [
     "I marinai nemici vedono la coperta della nonna, si commuovono e fanno largo a {A}.",
     "La coperta fatta a mano è fitta fitta: {A} se la tiene sulla testa e gli schizzi non passano."
    ],
    "perde": [
     "Un'onda si porta via la coperta: la raccoglie un pescatore che la stende al sole. {A} saluta."
    ],
    "ferito": [
     "La coperta bagnata pesa come un materasso: {A} ha le spalle a pezzi."
    ],
    "male": [
     "La coperta fa da sacco e {A} ci finisce dentro fino a riva, dove qualcuno consegna il forcone."
    ]
   }
  },
  "Un Vassoio da Taverna": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} para il leone col vassoio e gli posa davanti una costoletta: cliente soddisfatto.",
     "Il leone ordina con la zampa, {A} segna sul vassoio: il leone si mette comodo ad aspettare."
    ],
    "perde": [
     "Il vassoio si piega in due alla prima zampata: {A} resta con mezzo piatto in mano."
    ],
    "ferito": [
     "Portare il vassoio pieno correndo: {A} inciampa e si ritrova coperto di sugo."
    ],
    "male": [
     "Il vassoio cade con un gran fracasso, il branco accorre e {A} scappa in stalla a lavare le mangiatoie."
    ]
   },
   "navale": {
    "ok": [
     "{A} regge il vassoio sopra la testa: i nemici ordinano due limonate invece di speronare.",
     "Il vassoio fa da remo piatto: una palata e {A} schizza via lasciando i rivali senza parole."
    ],
    "perde": [
     "Un'onda ruba a {A} il vassoio coi bicchieri: ora fa il cameriere tra i pesci."
    ],
    "ferito": [
     "{A} tiene in equilibrio il vassoio sulle onde e ha le braccia che ora non scendono."
    ],
    "male": [
     "{A} vuole servire da bere alla nave nemica, cade in acqua e l'oste assegna i piatti e la stalla."
    ]
   }
  },
  "La Foglia di Palma": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone ha caldo: {A} gli fa vento con la foglia di palma e lui resta lì con gli occhi chiusi.",
     "{A} si nasconde dietro la foglia di palma facendo l'albero: il leone ci riposa all'ombra e basta."
    ],
    "perde": [
     "L'imperatore ha caldo e chiede un ventaglio: due servi prendono la foglia di palma a {A} e sventolano."
    ],
    "ferito": [
     "{A} sventola la foglia di palma per tutto il duello: ora ha il polso molle come un budino."
    ],
    "male": [
     "La foglia di palma non ferma un leone: {A} scappa fino alle stalle e un rastrello si presenta."
    ]
   },
   "navale": {
    "ok": [
     "{A} sale sulla foglia di palma, una zattera piccolissima, e le navi grandi non la notano nemmeno.",
     "La foglia di palma fa da vela mignon: {A} avanza a passo di lumaca, ma senza una goccia."
    ],
    "perde": [
     "Una rana sale sulla foglia di palma, la trova perfetta e salpa senza {A}."
    ],
    "ferito": [
     "Sulla foglia di palma {A} sta in punta di piedi tutta la battaglia: crampo ai polpacci."
    ],
    "male": [
     "La foglia di palma regge un topo, non una persona: {A} fa il bagno e poi spala nelle stalle."
    ]
   }
  },
  "Lo Scudo di Pane": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone mangia solo carne: vede lo scudo di pane, sbuffa e se ne va a cercare un arrosto, via da {A}.",
     "{A} offre una fetta dello scudo di pane: i piccioni si alzano a nuvola e il leone non vede più niente."
    ],
    "perde": [
     "Mille piccioni calano sullo scudo di pane e lasciano solo le briciole in mano a {A}."
    ],
    "ferito": [
     "Sotto i piccioni affamati {A} si ritrova piume in bocca e il solletico dietro le orecchie."
    ],
    "male": [
     "I piccioni mangiano tutto lo scudo di pane e {A} fugge nella stalla, dove spunta una scopa."
    ]
   },
   "navale": {
    "ok": [
     "{A} lancia bocconi di pane ai pesci: saltano in faccia ai rematori nemici e la barca si ferma.",
     "La pagnotta a scudo è ben cotta: {A} ci si siede sopra come su un canotto e rema."
    ],
    "perde": [
     "Lo scudo di pane si fa zuppa: i pesci ringraziano e {A} resta con un pezzetto di crosta."
    ],
    "ferito": [
     "{A} assaggia lo scudo in mezzo alle onde: pane salato e un brutto mal di mare."
    ],
    "male": [
     "Il pane bagnato si sfalda e {A} cade fuori bordo: a riva aspettano i muli, che volevano la merenda."
    ]
   }
  },
  "Le Pantofole Imbottite": {
   "tag": "",
   "leoni": {
    "ok": [
     "In punta di pantofole {A} attraversa la tana senza un rumore: il branco continua a ronfare.",
     "Il leone vede le pantofole di peluche, pensa al divano di casa e si accuccia: {A} saluta."
    ],
    "perde": [
     "Il nonno in terza fila cercava le sue pantofole da un mese: {A} le restituisce ancora calde."
    ],
    "ferito": [
     "Le pantofole imbottite sulla sabbia scottano: {A} saltella come sui carboni."
    ],
    "male": [
     "In pantofole si corre poco: {A} viene raggiunto e mandato a ripulire il recinto."
    ]
   },
   "navale": {
    "ok": [
     "Le pantofole imbottite si gonfiano d'acqua come due spugne: {A} le usa per asciugare il ponte.",
     "Passi muti: {A} sale sulla nave nemica senza far rumore e porta via il timone."
    ],
    "perde": [
     "Le pantofole scivolano fuori bordo e galleggiano come due anatre. {A} le saluta con il dito."
    ],
    "ferito": [
     "Camminare con le pantofole zuppe: {A} fa squish squish e ha i piedi a prugna."
    ],
    "male": [
     "Con le pantofole bagnate {A} scivola oltre il bordo del ponte e finisce in stalla a mungere capre."
    ]
   }
  },
  "Il Grembiule del Macellaio": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il grembiule del macellaio odora di salsiccia: i leoni seguono {A} in fila indiana, felici e innocui.",
     "Il leone annusa il grembiule del macellaio, si strofina sulle gambe di {A} e miagola come un micio."
    ],
    "perde": [
     "La moglie del macellaio riconosce il grembiule sporco, lo vuole da lavare e lo strappa a {A}."
    ],
    "ferito": [
     "Sei leoni fanno le feste al grembiule del macellaio: {A} ne esce con la bava fino ai capelli."
    ],
    "male": [
     "I leoni inseguono il grembiule del macellaio tanto che {A} si chiude nelle stalle: c'è già la scopa."
    ]
   },
   "navale": {
    "ok": [
     "Il grembiule del macellaio è cerato: gli spruzzi scivolano via e {A} resta con la tunica stirata.",
     "Il grembiule del macellaio attira i gabbiani: fanno nuvola intorno a {A} e nessuna nave vede niente."
    ],
    "perde": [
     "Il cuoco della nave rivale riconosce il grembiule del macellaio e {A} glielo deve restituire."
    ],
    "ferito": [
     "Il grembiule del macellaio si gonfia d'acqua: {A} rotola sul ponte e ora ha la nausea."
    ],
    "male": [
     "I gabbiani del grembiule del macellaio trascinano {A} fuori dall'arena e lo posano sul letame."
    ]
   }
  },
  "Il Secchio in Testa": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} non vede niente dal secchio e cammina dritto tra i leoni: stupiti, si scansano.",
     "Un leone guarda nel secchio, vede solo il naso di {A} e starnutisce dal ridere, poi se ne va."
    ],
    "perde": [
     "Il secchio si sfonda contro un palo: {A} torna a vederci, ma resta a testa nuda."
    ],
    "ferito": [
     "Col secchio in testa {A} va contro il muro: un bernoccolo a forma di manico."
    ],
    "male": [
     "Senza vedere niente {A} segue il rumore dei mangimi e arriva nelle stalle: c'è il turno del mattino."
    ]
   },
   "navale": {
    "ok": [
     "Col secchio in testa {A} non vede le navi nemiche e va avanti: loro, spiazzate, fanno largo.",
     "Quando l'onda arriva, {A} toglie il secchio dalla testa e svuota la barca."
    ],
    "perde": [
     "Il secchio vola in acqua, si riempie e cola a picco: {A} torna finalmente a vederci."
    ],
    "ferito": [
     "Il secchio si incastra sulle orecchie: {A} rema per ore e sente il mare in testa."
    ],
    "male": [
     "Alla cieca, {A} rema verso il molo delle stalle: il capostalliere ha giusto un secchio in più."
    ]
   }
  },
  "L'Ombrello da Spiaggia": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} apre di colpo l'ombrello in faccia al leone: lui fa un salto indietro e si ritira all'ombra.",
     "Il leone ha caldo: {A} pianta l'ombrello nella sabbia e lui ci si accuccia sotto, buono."
    ],
    "perde": [
     "Una folata apre l'ombrello di {A} al contrario e lo spedisce verso il mare: lì, almeno, serve."
    ],
    "ferito": [
     "L'ombrello si richiude di scatto sulla testa di {A}: acconciatura a punta fino a sera."
    ],
    "male": [
     "L'ombrello si gonfia e solleva {A} oltre il muro: atterraggio nel carro del letame."
    ]
   },
   "navale": {
    "ok": [
     "Rovesciato, l'ombrello diventa una barchetta: {A} ci si siede dentro e gira intorno alle navi.",
     "{A} punta l'ombrello come uno scudo: le secchiate rimbalzano sul telo e la nave resta secca."
    ],
    "perde": [
     "Il vento gonfia l'ombrello, che si rovescia e parte per il mare aperto. {A} resta."
    ],
    "ferito": [
     "L'ombrello rovesciato gira come una trottola: {A} scende e va a sbattere sull'albero."
    ],
    "male": [
     "L'ombrello-barchetta imbarca acqua: {A} nuota fino al canale dove bevono i cavalli, e resta lì."
    ]
   }
  },
  "Il Foglio di Papiro": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} scrive «torno subito» sul foglio di papiro e lo attacca al muro: i leoni aspettano con pazienza.",
     "Sul foglio di papiro {A} disegna un leone bellissimo: quello vero si commuove e lo appende nella tana."
    ],
    "perde": [
     "Il leone si mangia il foglio di papiro pensando a una sfoglia. {A} non lo reclama."
    ],
    "ferito": [
     "{A} si ripara gli occhi col foglio di papiro per non vedere il leone e va a sbattere contro il palo."
    ],
    "male": [
     "{A} scrive sul foglio di papiro «vado alle stalle» per scherzo: l'arbitro lo legge ed esegue."
    ]
   },
   "navale": {
    "ok": [
     "{A} piega il foglio di papiro a cappello: gli spruzzi scivolano giù e la testa resta asciutta.",
     "Sul foglio di papiro {A} scrive «mare mosso, restate a casa»: i rivali leggono e tornano indietro."
    ],
    "perde": [
     "Il foglio di papiro si bagna, diventa una pappetta e finisce tra i pesciolini. {A} non lo recupera."
    ],
    "ferito": [
     "Il foglio di papiro inzuppato si appiccica alla fronte di {A} e non si stacca fino a sera."
    ],
    "male": [
     "{A} si ripara col foglio di papiro, non vede l'albero della nave e finisce in mare, poi in stalla."
    ]
   }
  },
  "Il Cespuglio Finto": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} avanza dentro il cespuglio un passo alla volta: il branco guarda altrove e non nota niente.",
     "Un uccellino fa il nido sul cespuglio finto e canta: le belve si incantano e {A} sguscia via."
    ],
    "perde": [
     "Il giardiniere vede il cespuglio fuori posto, lo ripianta in giardino e {A} resta senza riparo."
    ],
    "ferito": [
     "Stare in ginocchio nel cespuglio per un'ora: {A} si rialza con le gambe addormentate."
    ],
    "male": [
     "Il cespuglio è di un verde così finto che il branco ci ride e {A} scappa dritto alle stalle."
    ]
   },
   "navale": {
    "ok": [
     "Il cespuglio finto galleggia piano: i marinai lo credono un'isola e girano al largo di {A}.",
     "Dal cespuglio sul ponte {A} fa il verso del gufo: i rivali credono sia notte e vanno a dormire."
    ],
    "perde": [
     "Il cespuglio finto va alla deriva e i rivali se lo tengono come pianta da arredo: {A} fa senza."
    ],
    "ferito": [
     "Le foglie finte bagnate si appiccicano alla pelle: {A} sembra un cespo di basilico e prude."
    ],
    "male": [
     "Il cespuglio si impiglia al remo, la barca va fuori e a {A} tocca potare le siepi delle stalle."
    ]
   }
  },
  "La Toga Bagnata": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} fa schioccare la toga come una frusta: il branco fa due passi indietro.",
     "Un leone accaldato si fa gocciolare la toga fresca sul muso e poi fa la guardia a {A}."
    ],
    "perde": [
     "La toga bagnata si incolla al muso di un leone, che se la porta in testa: {A} resta in tunica."
    ],
    "ferito": [
     "Con la toga fredda addosso {A} trema e batte i denti fino a mezzanotte."
    ],
    "male": [
     "La toga pesa un quintale: {A} avanza di un passo ogni minuto e l'arbitro assegna il forcone."
    ]
   },
   "navale": {
    "ok": [
     "La toga gronda già acqua: nessuno schizzo può fare di peggio e {A} rema di buon umore.",
     "{A} agita la toga e sventaglia gocce gelate sul timoniere nemico, che si ferma."
    ],
    "perde": [
     "In mare la toga di {A} sembra un'alga gigante e un polpo se la prende."
    ],
    "ferito": [
     "La toga bagnata e fredda lascia a {A} un raffreddore con la voce da trombone."
    ],
    "male": [
     "La toga gonfia d'acqua porta {A} a fondo: ripescaggio e poi ad asciugarsi nelle stalle."
    ]
   }
  },
  "Il Cuscino Legato sulla Pancia": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone dà una testata al cuscino legato sulla pancia di {A}, rimbalza e torna dalla mamma.",
     "Una leonessa vede il cuscino sulla pancia, chiede «quando nasce?» e scorta {A} fino all'uscita."
    ],
    "perde": [
     "I leoni bucano il cuscino legato sulla pancia: piume ovunque e addio pancione, {A} saluta le zie."
    ],
    "ferito": [
     "Con il cuscino sulla pancia {A} non si vede i piedi: inciampa, e il sandalo resta nel dente di un leone."
    ],
    "male": [
     "Le zie vedono il cuscino sulla pancia e portano {A} a riposare nelle stalle: c'è giusto un forcone."
    ]
   },
   "navale": {
    "ok": [
     "Il cuscino legato sulla pancia fa da boa: {A} galleggia a pancia in su e saluta le navi.",
     "Le navi rivali vedono il pancione e rallentano con garbo: {A} passa e saluta."
    ],
    "perde": [
     "Il cuscino legato sulla pancia si gonfia d'acqua: {A} lo slaccia e lo saluta che affonda."
    ],
    "ferito": [
     "Il cuscino bagnato pesa sulla pancia: {A} cammina all'indietro con la schiena in fuori."
    ],
    "male": [
     "Il cuscino sul ventre si impiglia al remo: {A} cade fuori bordo e finisce a pulire le stalle."
    ]
   }
  },
  "Lo Scolapasta": {
   "tag": "",
   "leoni": {
    "ok": [
     "Dai buchi dello scolapasta {A} vede le zampate arrivare e si sposta sempre un attimo prima.",
     "Il leone prova a guardare nei buchi, {A} fa l'occhiolino: imbarazzo generale e tutti a casa."
    ],
    "perde": [
     "Il cuoco ha gli ospiti e la pasta è pronta: sfila lo scolapasta a {A} e corre in cucina."
    ],
    "ferito": [
     "Il sole passa dai buchi dello scolapasta: {A} ha la faccia a pois fino a sera."
    ],
    "male": [
     "Lo scolapasta si incastra davanti agli occhi e {A} ruzzola nella stalla, dove offrono un forcone."
    ]
   },
   "navale": {
    "ok": [
     "Lo scolapasta lascia passare gli spruzzi e li sgocciola via: {A} vede la rotta come sempre.",
     "{A} pesca un pesce con lo scolapasta e lo lancia in faccia al capitano nemico, che si ferma."
    ],
    "perde": [
     "{A} prova a svuotare la barca con lo scolapasta: non serve, e lo butta a mare per la rabbia."
    ],
    "ferito": [
     "L'acqua che cola dai buchi finisce sul collo: {A} ha un raffreddore che fischia."
    ],
    "male": [
     "{A} mette lo scolapasta sul buco della barca: l'acqua passa allegra, poi si va in stalla a sgocciolare."
    ]
   }
  },
  "Il Cartello «Attenti al Cane»": {
   "tag": "r",
   "leoni": {
    "ok": [
     "I leoni non sanno leggere, ma il domatore sì: vede il cartello e li richiama, e {A} passa.",
     "{A} abbaia da dietro il cartello: il branco, per sicurezza, si arrampica sugli spalti."
    ],
    "perde": [
     "Un cane vero arriva, legge il cartello come fosse il suo nome e se lo porta a casa: {A} non discute."
    ],
    "ferito": [
     "{A} abbaia per un'ora intera dietro il cartello e ora non ha più voce."
    ],
    "male": [
     "{A} si volta a controllare che il cartello sia dritto e il leone ringhia: fuga fino al canile delle stalle."
    ]
   },
   "navale": {
    "ok": [
     "La nave nemica legge il cartello, immagina un mastino a bordo e vira: {A} fila liscio.",
     "{A} usa il cartello come remo: ogni palata è una scritta al rovescio e la barca avanza."
    ],
    "perde": [
     "Il cartello di {A} finisce in acqua e ci sale sopra un'anatra: ora è lei la guardiana."
    ],
    "ferito": [
     "Il palo del cartello si pianta nel fondo e {A} ci rimane a penzolare: braccia doloranti."
    ],
    "male": [
     "Il capitano nemico ama i cani: si accosta, non trova nessuno e spedisce {A} a lavarne le cucce."
    ]
   }
  },
  "La Barchetta di Papiro": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} fa correre la barchetta di papiro nella pozza: il leone la segue con la zampa, incantato.",
     "{A} mette in testa al leone la barchetta di papiro: ora fa il capitano e non vuole più muoversi."
    ],
    "perde": [
     "Il leone ci soffia sopra e la barchetta di papiro vola in tribuna: {A} la cede a un bambino."
    ],
    "ferito": [
     "{A} soffia sulla barchetta di papiro per distrarre il leone fino a diventare viola e senza fiato."
    ],
    "male": [
     "Il leone calpesta la barchetta di papiro senza vederla: {A} scappa alle stalle, dove c'è da pulire."
    ]
   },
   "navale": {
    "ok": [
     "Per non schiacciare la barchetta di papiro, così bella, le navi rivali scansano {A}.",
     "{A} regala la barchetta di papiro al capitano rivale, che si commuove e si ferma a guardarla."
    ],
    "perde": [
     "La barchetta di papiro dura quattro secondi, poi si sfalda in acqua. {A} salta su una nave."
    ],
    "ferito": [
     "{A} si sporge a salvare la barchetta di papiro e ci rimette un sandalo."
    ],
    "male": [
     "{A} sale a bordo della barchetta di papiro: affonda subito e si va a fare il bagno ai cavalli."
    ]
   }
  },
  "Il Cerotto Gigante": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} si presenta con un cerotto enorme: le belve, impietosite, fanno piano e lasciano passare.",
     "{A} attacca il cerotto gigante sulla zampa di un leone dolorante: diventa suo amico e fa la guardia."
    ],
    "perde": [
     "Il cerotto resta attaccato alla criniera di un leone che se ne va trotterellando. {A} saluta."
    ],
    "ferito": [
     "Staccare il cerotto gigante è un'impresa: {A} rimane senza metà dei peli del braccio."
    ],
    "male": [
     "Col cerotto {A} si incolla al carro del letame che parte: destinazione stalle."
    ]
   },
   "navale": {
    "ok": [
     "Falla nella barca: {A} la chiude col cerotto gigante e la nave resta a galla come nuova.",
     "{A} incolla il remo del timoniere nemico col cerotto: quello rema in tondo e non arriva mai."
    ],
    "perde": [
     "L'acqua scioglie la colla: il cerotto saluta la barca e se ne va con la corrente. {A} resta."
    ],
    "ferito": [
     "Il cerotto si attacca ai capelli di {A}: per staccarlo, un ciuffo in meno."
    ],
    "male": [
     "Il cerotto incolla {A} al palo dell'ormeggio mentre la nave parte: restano solo i lavori in stalla."
    ]
   }
  },
  "Il Paio di Guanti da Forno": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone ha la criniera rovente dal sole: con i guanti da forno {A} la accarezza e diventano amici.",
     "{A} para le zampate con i guanti da forno: il leone crede a due zampe enormi e si arrende."
    ],
    "perde": [
     "Il cuoco dell'arena viene a riprendersi i guanti da forno: c'è l'arrosto. {A} li cede."
    ],
    "ferito": [
     "Con i guanti da forno le dita non si muovono: {A} si gratta il naso col gomito."
    ],
    "male": [
     "I guanti odorano di arrosto: i leoni inseguono {A} fino in cucina, da dove si passa al letame."
    ]
   },
   "navale": {
    "ok": [
     "{A} afferra il rostro rovente della nave nemica con i guanti e lo gira: l'intera flotta va storta.",
     "Con i guanti da forno {A} acchiappa i secchi d'acqua al volo e li rimanda ai mittenti."
    ],
    "perde": [
     "I guanti da forno cadono in mare uno dopo l'altro e li indossa un granchio. {A} non insiste."
    ],
    "ferito": [
     "Guanti bagnati sulle mani: {A} ha le dita grinze come uvetta."
    ],
    "male": [
     "Coi guanti bagnati il remo scappa: la barca va al molo e {A} finisce a spalare."
    ]
   }
  },
  "Il Sacchetto di Croccantini": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} scuote il sacchetto di croccantini e tutti i leoni si siedono in fila, con la zampa alzata.",
     "Un croccantino per volta, il leone impara a dare la zampa: {A} raccoglie le mance degli spettatori."
    ],
    "perde": [
     "Il leone ingoia il sacchetto di croccantini intero, carta compresa: {A} resta a mani vuote."
    ],
    "ferito": [
     "Un leone cerca i croccantini nella tasca di {A}: un solletico che dà il singhiozzo per ore."
    ],
    "male": [
     "I croccantini finiscono al terzo leone; il quarto insegue {A} fino alle stalle, dove c'è il forcone."
    ]
   },
   "navale": {
    "ok": [
     "{A} lancia croccantini in acqua: i pesci si mettono in mezzo e le barche nemiche si fermano.",
     "I rematori nemici sentono i croccantini e mollano i remi per chiederne uno: {A} scivola via."
    ],
    "perde": [
     "Il sacchetto di croccantini si riempie d'acqua: diventa zuppa e i pesci si mettono a tavola. {A} saluta."
    ],
    "ferito": [
     "{A} mangia un croccantino per sbaglio in mezzo alle onde: mal di mare doppio."
    ],
    "male": [
     "I gabbiani assaltano il sacchetto di croccantini e {A} finisce in mare, poi a spazzare le stalle."
    ]
   }
  },
  "Lo Zerbino «Salve»": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone arriva, vede «Salve», si pulisce le zampe per bene e saluta {A} con educazione.",
     "{A} stende lo zerbino davanti a sé: il branco si ferma a pulirsi e perde la voglia di attaccare."
    ],
    "perde": [
     "Mille gladiatori si puliscono i piedi sullo zerbino: a {A} restano solo le lettere «S» e «e»."
    ],
    "ferito": [
     "Il leone pulisce le zampe sullo zerbino mentre {A} lo tiene: braccia molli e polvere negli occhi."
    ],
    "male": [
     "Lo zerbino scivola sotto i piedi e {A} vola nel fieno: e dove c'è fieno, c'è da lavorare."
    ]
   },
   "navale": {
    "ok": [
     "La nave nemica si accosta, legge «Salve», i marinai salutano e restano a chiacchierare: {A} passa.",
     "Sul ponte bagnato {A} sta sullo zerbino e non scivola, mentre gli altri fanno le capriole."
    ],
    "perde": [
     "Lo zerbino cade in acqua col «Salve» in su: un pesce lo legge e se lo porta. {A} saluta."
    ],
    "ferito": [
     "{A} si siede sullo zerbino ispido per tutta la battaglia: ora preferisce stare in piedi."
    ],
    "male": [
     "Lo zerbino finisce sul timone, la barca si incaglia e {A} sbarca davanti alle stalle, con un «Salve»."
    ]
   }
  },
  "Il Cappuccio di Lana": {
   "tag": "",
   "leoni": {
    "ok": [
     "Col cappuccio di lana {A} pare un peluche: il leone crede sia un cucciolo e fa da balia.",
     "Il leone vede {A} col cappuccio di lana ad agosto, pensa a un raffreddore e si tiene alla larga."
    ],
    "perde": [
     "Il cappuccio di lana si impiglia a un chiodo e si disfa tutto: a {A} resta un filo in mano."
    ],
    "ferito": [
     "Il cappuccio di lana sotto il sole di agosto: {A} esce con i capelli a nido."
    ],
    "male": [
     "La lana pizzica così tanto che {A} si gratta invece di scappare: e tocca il turno in stalla."
    ]
   },
   "navale": {
    "ok": [
     "La lana fitta del cappuccio para gli schizzi: {A} non sente nemmeno l'aria del mare.",
     "{A} toglie il cappuccio, lo riempie d'acqua e lo svuota sul timoniere nemico, che abbandona."
    ],
    "perde": [
     "Il vento porta il cappuccio di lana in mare: diventa il cappotto di un polpo. {A} applaude."
    ],
    "ferito": [
     "Il cappuccio bagnato copre gli occhi a {A}: un colpo di naso contro l'albero."
    ],
    "male": [
     "Il cappuccio si impiglia alla carrucola, {A} finisce a testa in giù e poi a lavare le stalle."
    ]
   }
  },
  "La Tenda della Doccia": {
   "tag": "r",
   "leoni": {
    "ok": [
     "{A} tira la tenda della doccia e canta a squarciagola: i leoni aspettano il loro turno per il bagno.",
     "Il leone sposta la tenda della doccia, {A} grida «Sto lavandomi!» E lui richiude rosso di vergogna."
    ],
    "perde": [
     "La tenda della doccia si strappa al primo ruggito: {A} resta in gara con gli anelli in mano."
    ],
    "ferito": [
     "La tenda della doccia si avvolge intorno a {A} come un salame: esce senza fiato e senza un sandalo."
    ],
    "male": [
     "I leoni non amano le canzoni di {A} dietro la tenda della doccia: fischiano, e si va alle stalle."
    ]
   },
   "navale": {
    "ok": [
     "La tenda della doccia è impermeabile: {A} ci si avvolge e gli spruzzi scivolano via mentre canta.",
     "{A} apre la tenda della doccia a vela e solca l'arena cantando: i nemici si tappano le orecchie."
    ],
    "perde": [
     "La tenda della doccia si gonfia e vola sul palco imperiale: l'imperatore se la tiene. {A} si scansa."
    ],
    "ferito": [
     "{A} canta sotto la tenda della doccia mentre piove acqua di mare: ora ha il mal di gola."
    ],
    "male": [
     "La tenda della doccia resta impigliata nel remo, trascina {A} fuori bordo e poi fin nelle stalle."
    ]
   }
  },
  "Il Piumino da Cipria": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} batte il piumino: nuvola bianca, i leoni non vedono più niente e tornano indietro a tentoni.",
     "Una cipria profumata sul naso del leone: ora si guarda nello specchio e non pensa più a {A}."
    ],
    "perde": [
     "L'imperatrice sente il profumo dalla tribuna, pretende il piumino e {A} glielo cede."
    ],
    "ferito": [
     "La cipria finisce negli occhi di {A}: per ore vede il mondo bianco come un sacco di farina."
    ],
    "male": [
     "La cipria finisce e i leoni tornano a vederci: {A} scappa nel fienile, e lì si resta a lavorare."
    ]
   },
   "navale": {
    "ok": [
     "Una nuvola di cipria sul mare: la nave nemica si perde nella nebbia e {A} passa fischiettando.",
     "Col piumino {A} incipria il timoniere nemico, che corre a lavarsi e lascia il timone."
    ],
    "perde": [
     "Il piumino da cipria cade in acqua, si gonfia e affonda come un biscotto: {A} lo saluta."
    ],
    "ferito": [
     "La cipria bagnata fa una pastella sulla faccia di {A}, che non riesce più a sorridere."
    ],
    "male": [
     "Il vento rimanda la nuvola: la barca di {A} va a sbattere fuori dall'arena, tra i muli."
    ]
   }
  },
  "La Zanzariera": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone si impiglia nella zanzariera cercando {A}: ora si fa dondolare come in un'amaca.",
     "{A} si chiude dentro la zanzariera: il branco la prende per la gabbia di un domatore e si ritira."
    ],
    "perde": [
     "Basta un artiglio e la zanzariera di {A} si apre come una tendina per non richiudersi mai più."
    ],
    "ferito": [
     "Le zanzare restano dentro la zanzariera con {A}: venti punture e una faccia a pallini."
    ],
    "male": [
     "La zanzariera non ferma un leone: {A} la molla e si ripara nel granaio dei cavalli."
    ]
   },
   "navale": {
    "ok": [
     "{A} lancia la zanzariera sul remo nemico: si aggroviglia tutto e la nave rivale si ferma.",
     "La zanzariera a prua cattura i pesci volanti e {A} li offre ai rivali, che fanno pace."
    ],
    "perde": [
     "La zanzariera di {A} cade in mare e si riempie di pesci: un pescatore la tira su e se la tiene."
    ],
    "ferito": [
     "Dentro la zanzariera {A} inciampa in ogni angolo: esce con due dita storte."
    ],
    "male": [
     "La zanzariera non para l'acqua: si affonda, e {A} va a cacciare le mosche nelle stalle."
    ]
   }
  },
  "Il Paio di Zoccoli": {
   "tag": "r",
   "leoni": {
    "ok": [
     "Clop clop sul marmo: il leone crede arrivi un cavallo gigante e cede il passo al paio di zoccoli di {A}.",
     "{A} balla il tip tap con il paio di zoccoli: il leone batte la zampa a tempo e scorda la fame."
    ],
    "perde": [
     "Uno zoccolo del paio vola tra le zie, che non lo restituiscono: {A} butta via anche l'altro."
    ],
    "ferito": [
     "{A} corre con il paio di zoccoli sul marmo: caviglia storta e un clop che ora fa solo «clo»."
    ],
    "male": [
     "Il clop clop degli zoccoli tradisce ogni nascondiglio: i leoni trovano {A}, che scappa nelle stalle."
    ]
   },
   "navale": {
    "ok": [
     "La barca affonda ma il paio di zoccoli galleggia: {A} si fa gli sci d'acqua tra le navi.",
     "Il paio di zoccoli fa da scarponcini sul ponte bagnato: mentre gli altri scivolano, {A} no."
    ],
    "perde": [
     "Uno zoccolo del paio va a galla verso nord, l'altro verso sud: {A} non sa quale inseguire."
    ],
    "ferito": [
     "Un'onda riempie il paio di zoccoli: {A} cammina cik-ciak e ha il raffreddore."
    ],
    "male": [
     "Gli zoccoli galleggiano ma chi li porta no: il paio arriva a riva per primo e {A} va alle stalle."
    ]
   }
  },
  "Un Guscio di Noce": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} si mette il guscio sulla punta del naso: il leone ride tanto che rinuncia a mangiare.",
     "{A} fa il gioco delle tre noci col guscio: il leone perde sempre e scappa dai debiti."
    ],
    "perde": [
     "Un topo reclama il suo guscio di noce: lo porta via e {A} non osa contraddire."
    ],
    "ferito": [
     "{A} si infila il guscio di noce sul pollice e non viene più via: ora pare che faccia l'autostop."
    ],
    "male": [
     "Un guscio non nasconde nessuno: {A} scappa dietro la mangiatoia e riceve un grembiule."
    ]
   },
   "navale": {
    "ok": [
     "Un topo naviga sul guscio di noce e guida {A} tra gli scogli finti fino al traguardo.",
     "{A} fa salire sul guscio il topo del capitano nemico: in cambio la flotta lascia passare."
    ],
    "perde": [
     "Il guscio di noce parte con il topo al timone e non torna più. {A} resta a guardare."
    ],
    "ferito": [
     "{A} cerca di salire sul guscio di noce: un piede dentro, l'altro a mollo, spaccata involontaria."
    ],
    "male": [
     "Il guscio non regge: {A} cade, nuota fino al canale e sbuca nell'abbeveratoio dei cavalli."
    ]
   }
  },
  "La Scatola di Cartone": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone vede la scatola di cartone, ci entra come un gattone e non esce più: {A} fischietta.",
     "{A} avanza nella scatola a passetti: il branco segue la scatola per curiosità, poi si annoia."
    ],
    "perde": [
     "Sei leoni litigano per entrare nella scatola di cartone di {A} e la riducono a coriandoli."
    ],
    "ferito": [
     "{A} passa un'ora dentro la scatola a ginocchia in bocca: ora cammina a quattro zampe."
    ],
    "male": [
     "Il leone si siede nella scatola con {A} dentro: la squalifica arriva insieme alla ramazza."
    ]
   },
   "navale": {
    "ok": [
     "{A} fa della scatola una barchetta a remi di cartone e arriva un attimo prima che si sfaldi.",
     "La nave nemica vede una scatola galleggiante, la crede un pacco e la raccoglie: {A} arriva a bordo."
    ],
    "perde": [
     "Il cartone si ammolla e diventa una sfoglia: {A} resta con il nastro adesivo."
    ],
    "ferito": [
     "La scatola si chiude a sorpresa e {A} ci sbatte il naso, dentro il buio."
    ],
    "male": [
     "La scatola si sfonda e la corrente trascina {A} dritto alle greppie dei somari."
    ]
   }
  },
  "L'Asciugamano al Collo": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} sventola l'asciugamano al collo come un torero tranquillo: il leone ci passa sotto e si annoia.",
     "Il leone è accaldato: {A} gli mette l'asciugamano al collo e lui fa la faccia da pugile in pensione."
    ],
    "perde": [
     "L'asciugamano al collo si impiglia nel cancello e un inserviente lo butta tra i panni: {A} fa senza."
    ],
    "ferito": [
     "L'asciugamano al collo si impiglia al collare di un leone: {A} fa tre giri d'arena e vede le stelle."
    ],
    "male": [
     "{A} si toglie l'asciugamano per arrendersi e lo getta sui leoni, che dicono no: si va alle stalle."
    ]
   },
   "navale": {
    "ok": [
     "Arrivano spruzzi da tutte le parti: {A} si tampona con l'asciugamano al collo, fresco di bucato.",
     "{A} agita l'asciugamano al collo come una bandiera di pace: i rivali fermano le barche per ascoltare."
    ],
    "perde": [
     "L'asciugamano al collo finisce in acqua e una foca ci si asciuga il muso e non lo molla più: {A} ride."
    ],
    "ferito": [
     "L'asciugamano bagnato stringe il collo come una sciarpa: {A} ha la voce da papera."
    ],
    "male": [
     "{A} si asciuga la faccia e non vede lo sperone: splash, fine gara, e via a pulire le stalle."
    ]
   }
  },
  "La Muta di Foglie d'Insalata": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone annusa la muta di insalata, fa una smorfia da bambino e gira intorno a {A}.",
     "Le capre dell'arena seguono l'insalata e fanno scudo: il branco non trova più {A}."
    ],
    "perde": [
     "Arrivano dieci capre affamate e divorano la muta: a {A} resta un torsolo in mano."
    ],
    "ferito": [
     "La muta di insalata è già condita: le formiche si invitano in massa e {A} si gratta fino a sera."
    ],
    "male": [
     "Le capre inseguono la muta fino alla stalla: dentro, {A} riceve subito un forcone e un nome nuovo."
    ]
   },
   "navale": {
    "ok": [
     "La muta di insalata è verde come l'acqua: i nemici non vedono {A} e passano dritti.",
     "Gli schizzi scivolano sulle foglie di insalata: {A} passa la battaglia al fresco come un cetriolo."
    ],
    "perde": [
     "La muta si disfa in acqua: i pesci fanno un'insalatona e {A} resta in tunica."
    ],
    "ferito": [
     "La muta appassita puzza di orto: {A} gira col naso storto fino a sera."
    ],
    "male": [
     "La muta di insalata si appiccica al timone, la barca gira in tondo e {A} finisce a lavare le stalle."
    ]
   }
  },
  "L'Orsacchiotto Portafortuna": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone vede l'orsacchiotto, lo adotta, lo culla e scorda completamente {A}.",
     "{A} agita l'orsacchiotto come una marionetta: la leonessa si commuove e scorta tutti e due all'uscita."
    ],
    "perde": [
     "Un cucciolo di leone si attacca all'orsacchiotto e la mamma ringrazia {A}: non c'è verso di riaverlo."
    ],
    "ferito": [
     "{A} stringe l'orsacchiotto così forte per la paura che ha un crampo al braccio."
    ],
    "male": [
     "L'orsacchiotto cade tra i leoni: {A} corre a salvarlo, la gara va avanti senza e restano le stalle."
    ]
   },
   "navale": {
    "ok": [
     "{A} mette l'orsacchiotto a fare il capitano: la nave nemica si intenerisce e lascia passare.",
     "L'orsacchiotto legato a prua porta fortuna davvero: ogni sperone manca {A} di un soffio."
    ],
    "perde": [
     "L'orsacchiotto cade in mare e una foca lo adotta come figlio. {A} manda un bacio."
    ],
    "ferito": [
     "Per non bagnare l'orsacchiotto {A} lo tiene alto tutta la battaglia: spalle di marmo."
    ],
    "male": [
     "L'orsacchiotto va a fondo, {A} dietro: ripescaggio e, per asciugare il peluche, turno di stalla."
    ]
   }
  },
  "Il Tovagliolo al Collo": {
   "tag": "",
   "leoni": {
    "ok": [
     "Col tovagliolo al collo {A} batte le posate: i leoni si mettono a tavola e aspettano composti.",
     "Il leone ha il muso sporco di sugo: {A} glielo pulisce col tovagliolo e nasce una grande amicizia."
    ],
    "perde": [
     "Il leone sfila il tovagliolo a {A}, se lo annoda al collo e va a cena: di restituirlo non se ne parla."
    ],
    "ferito": [
     "{A} scappa dai leoni col tovagliolo al collo, lo pesta e va giù: ora ha il naso pieno di sabbia."
    ],
    "male": [
     "I leoni vedono il tovagliolo e reclamano la cena: {A} scappa e finisce a servire fieno ai cavalli."
    ]
   },
   "navale": {
    "ok": [
     "Arriva uno schizzo: {A} lo asciuga al volo col tovagliolo, poi strizza il tovagliolo in testa ai rivali.",
     "{A} sventola il tovagliolo bianco: i rivali credono sia la resa, si rilassano e sbattono contro il muro."
    ],
    "perde": [
     "Il vento sfila il tovagliolo a {A} e lo appiccica sul naso di un rematore, che se lo tiene."
    ],
    "ferito": [
     "{A} asciuga tutta la barca col tovagliolo: ora ha le dita a grinze e il braccio stanco."
    ],
    "male": [
     "Il tovagliolo copre gli occhi a {A} proprio nell'urto: splash, e poi striglia in mano tra i cavalli."
    ]
   }
  },
  "La Vestaglia": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} esce in vestaglia con lo sbadiglio pronto: i leoni si scusano del disturbo e tornano a dormire.",
     "Il leone si accoccola nel lembo della vestaglia di {A} come sul divano di casa e non si muove più."
    ],
    "perde": [
     "Il leone si infila la vestaglia di {A}, gli sta benissimo e va a fare colazione così."
    ],
    "ferito": [
     "La cintura della vestaglia si impiglia: {A} gira come una trottola e ora vede doppio."
    ],
    "male": [
     "La vestaglia resta nella zampa del leone, {A} fugge in mutande fino alle stalle."
    ]
   },
   "navale": {
    "ok": [
     "{A} tiene la vestaglia aperta al vento: vela lenta ma comoda, e gli speroni passano lontano.",
     "I rivali vedono {A} in vestaglia e chiedono se è ora di dormire: sbadigliano e si fermano tutti."
    ],
    "perde": [
     "La vestaglia si inzuppa, pesa come un cinghiale e {A} la lascia affondare."
    ],
    "ferito": [
     "La vestaglia bagnata si incolla alle gambe: {A} cammina a passettini come un pinguino."
    ],
    "male": [
     "La vestaglia si gonfia e trascina {A} nel recinto dei maiali, dove c'è da fare il bagno a tutti."
    ]
   }
  },
  "Il Puntaspilli": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone si siede sul puntaspilli, fa un salto fino in tribuna e da lì non scende più: {A} respira.",
     "{A} si mette il puntaspilli in testa: il leone voleva dare una leccatina, ma ci ripensa subito."
    ],
    "perde": [
     "Una sarta riconosce il puntaspilli, se lo riporta in bottega e ringrazia {A} con una pacca."
    ],
    "ferito": [
     "{A} si siede sul puntaspilli per riposare: ora di sedersi non se ne parla più."
    ],
    "male": [
     "Il puntaspilli cade nella paglia: gli stallieri vogliono che {A} rivolti tutta la stalla. Addio Giochi."
    ]
   },
   "navale": {
    "ok": [
     "Un rivale salta sulla barca di {A}, atterra sul puntaspilli e torna indietro con un balzo da record.",
     "Il puntaspilli buca il salvagente dei rivali, che scendono sgonfiandosi: {A} non si bagna."
    ],
    "perde": [
     "Il puntaspilli scappa di mano a {A}: un pesce palla lo adotta come fratello e se lo porta via."
    ],
    "ferito": [
     "La barca dondola e il puntaspilli finisce nella tunica di {A}, che ora cammina come sulle uova."
    ],
    "male": [
     "Il puntaspilli buca il fondo della barca: {A} va a tappare buchi nel tetto delle stalle."
    ]
   }
  },
  "La Borsa dell'Acqua Calda": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone ha il mal di pancia: {A} gli appoggia la borsa dell'acqua calda e nasce un'amicizia.",
     "Il leone si addormenta sulla borsa dell'acqua calda con un sorriso: {A} si allontana in punta di piedi."
    ],
    "perde": [
     "Il leone si porta la borsa dell'acqua calda di {A} nella tana: gli serve per le notti fredde."
    ],
    "ferito": [
     "La borsa dell'acqua calda scoppia sulla pancia di {A}: ora cammina con i pantaloni fumanti."
    ],
    "male": [
     "La borsa dell'acqua calda si raffredda, il leone si offende e insegue {A} fino al fienile: scopa e secchio."
    ]
   },
   "navale": {
    "ok": [
     "{A} si sdraia sulla borsa dell'acqua calda, galleggia appena e resta al calduccio tra le onde.",
     "Il nemico ha freddo: {A} gli lancia la borsa dell'acqua calda e quello smette di speronare."
    ],
    "perde": [
     "La borsa dell'acqua calda di {A} si buca, fa uno zampillo e va giù con un sospiro."
    ],
    "ferito": [
     "La borsa bollente e l'acqua gelata dell'arena: {A} esce con la voce da papera."
    ],
    "male": [
     "La borsa dell'acqua calda non tiene a galla: {A} esce dalla gara e va a scaldare il latte ai vitelli."
    ]
   }
  },
  "Il Cappello da Cuoco": {
   "tag": "",
   "leoni": {
    "ok": [
     "I leoni vedono il cappello da cuoco e si mettono in fila per la pappa: {A} serve e se la svigna.",
     "I leoni vedono il cappello da cuoco di {A}, hanno paura di diventare spezzatino e si nascondono."
    ],
    "perde": [
     "Il leone si mette in testa il cappello da cuoco e va ad aprire un ristorante: {A} resta senza."
    ],
    "ferito": [
     "Il cappello da cuoco cala sugli occhi di {A}, che scappa a caso e torna con un bernoccolo."
    ],
    "male": [
     "I leoni aspettano la pappa e {A} non ha niente: deve andare a mescolare il mangime nelle stalle."
    ]
   },
   "navale": {
    "ok": [
     "Il cappello da cuoco è alto come una vela: prende il vento e porta {A} lontano dagli urti.",
     "Dal cappello da cuoco {A} tira fuori un mestolo: i rivali vengono in fila per la zuppa, senza speronare."
    ],
    "perde": [
     "Un gabbiano ruba il cappello da cuoco a {A} e ci fa il nido sull'albero più alto."
    ],
    "ferito": [
     "Il cappello da cuoco si inzuppa e pesa come un pentolone: {A} ora ha il collo storto."
    ],
    "male": [
     "Il cappello zuppo cala sugli occhi e {A} rema fin dentro le stalle: ai muli mancava un cuoco."
    ]
   }
  },
  "La Retina per Capelli": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} mette la retina per capelli, i leoni vedono un barbiere e si nascondono per non farsi pettinare.",
     "Il leone ha la criniera in disordine: {A} gli presta la retina per capelli e diventano amici."
    ],
    "perde": [
     "Il leone si prova la retina di {A}, si piace tantissimo e non la restituisce."
    ],
    "ferito": [
     "Il leone tira la retina per capelli di {A}, che parte come un elastico: ora ha i capelli a fontana."
    ],
    "male": [
     "La retina scivola sugli occhi di {A}, che infila la porta sbagliata: stalle, secchio e arrivederci."
    ]
   },
   "navale": {
    "ok": [
     "La retina per capelli tiene tutto in ordine: {A} vede benissimo e sterza via da ogni sperone.",
     "{A} usa la retina per capelli come rete da pesca: il nemico si ferma per vedere il pesciolino."
    ],
    "perde": [
     "Un pesciolino si impiglia nella retina di {A} e se la porta a casa a nuoto."
    ],
    "ferito": [
     "La retina per capelli si impiglia al remo: {A} rema tirandosi la testa e ora ha il collo rigido."
    ],
    "male": [
     "{A} si sistema la retina per capelli e molla il timone: la barca finisce tra le capre da mungere."
    ]
   }
  },
  "Il Pigiama a Righe": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} esce in pigiama a righe: i leoni vedono una zebra e litigano su chi l'ha vista prima.",
     "{A} sbadiglia nel pigiama a righe: sbadiglia il leone, sbadigliano tutti, e giù a ronfare."
    ],
    "perde": [
     "Un leone si infila nel pigiama a righe per dormire comodo: {A} non ha cuore di svegliarlo."
    ],
    "ferito": [
     "I leoni inseguono quella che credono una zebra: {A} corre così tanto che ha i crampi a tutte e due le gambe."
    ],
    "male": [
     "La guardia vede il pigiama a righe e scambia {A} per un evaso: condanna ai lavori forzati nelle stalle."
    ]
   },
   "navale": {
    "ok": [
     "A guardare le righe di {A} che vanno e vengono, ai rivali gira la testa: si scontrano tra loro.",
     "Il pigiama a righe si gonfia al vento come una vela: {A} naviga lontano dagli urti, in pantofole."
    ],
    "perde": [
     "Il pigiama di {A} si scuce in acqua e le righe se ne vanno ognuna per conto suo."
    ],
    "ferito": [
     "Il pigiama bagnato si restringe: {A} ora gira con le maniche al gomito e le caviglie al vento."
    ],
    "male": [
     "{A} si addormenta in pigiama sulla barca e si sveglia nella mangiatoia, con i cavalli intorno."
    ]
   }
  },
  "Una Fetta di Anguria": {
   "tag": "",
   "leoni": {
    "ok": [
     "Fa un caldo pazzesco: il leone vede la fetta di anguria, la mangia di gusto e abbraccia {A}.",
     "{A} sfida il leone a sputare semini d'anguria: il leone perde e va ad allenarsi."
    ],
    "perde": [
     "Un tifoso affamato scende dagli spalti e si divora la fetta di anguria: {A} resta con la buccia."
    ],
    "ferito": [
     "{A} mangia la fetta di anguria mentre scappa dai leoni: ora ha il singhiozzo e un semino nel naso."
    ],
    "male": [
     "{A} scivola sulla buccia dell'anguria e finisce nel letame, con la pala che aspettava da un po'."
    ]
   },
   "navale": {
    "ok": [
     "La fetta di anguria galleggia: {A} ci si siede a cavallo e la spinge via dalle navi coi piedi.",
     "{A} sputa i semini dell'anguria sui remi nemici: quelli si scansano e finiscono uno sull'altro."
    ],
    "perde": [
     "Un gabbiano plana e strappa a {A} la fetta di anguria, con tutta la buccia."
    ],
    "ferito": [
     "La fetta di anguria cola sul sedile: {A} scivola e ora ha il fondoschiena dolorante."
    ],
    "male": [
     "La buccia finisce sotto i piedi del giudice, che vola in acqua: {A} paga spalando fieno."
    ]
   }
  },
  "Il Sombrero": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone ha caldo e si stende all'ombra del sombrero di {A}, che se ne va in punta di piedi.",
     "{A} si rannicchia sotto il sombrero: i leoni vedono un grande piatto vuoto e se ne vanno delusi."
    ],
    "perde": [
     "Il leone si mette in testa il sombrero di {A}, che gli sta benissimo, e parte per le ferie."
    ],
    "ferito": [
     "Il sombrero cala fino al mento: {A} scappa alla cieca girando in tondo e ora ha il capogiro."
    ],
    "male": [
     "Il sombrero vola nel letame, {A} va a riprenderlo e il capo stalliere porge subito un forcone."
    ]
   },
   "navale": {
    "ok": [
     "La barca affonda, {A} salta nel sombrero rovesciato e va a vela fino a riva. ¦ Olé.",
     "Arrivano gli schizzi: {A} inclina il sombrero e li rimanda tutti addosso ai rivali."
    ],
    "perde": [
     "Una raffica strappa il sombrero a {A}: gira sull'acqua come una trottola e sparisce."
    ],
    "ferito": [
     "Il sombrero pieno d'acqua pesa sulla testa: {A} cammina per tutto il giorno col collo storto."
    ],
    "male": [
     "Il sombrero si riempie d'acqua e rovescia la barca: {A} finisce a portare secchi ai cavalli."
    ]
   }
  },
  "La Bolla di Sapone": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} fa una bolla di sapone: il leone ci si specchia, trattiene il fiato e non muove più un baffo.",
     "{A} soffia la bolla di sapone e il leone la insegue saltando come un cucciolo per tutta l'arena."
    ],
    "perde": [
     "Il leone tocca col naso la bolla di sapone di {A}: pop! Il leone ci rimane malissimo, e addio bolla."
    ],
    "ferito": [
     "La bolla di sapone scoppia in faccia a {A}: schiuma negli occhi e sandali persi nella corsa."
    ],
    "male": [
     "Pop, la bolla finisce proprio davanti ai leoni: {A} scappa e si ferma solo in stalla, col secchio."
    ]
   },
   "navale": {
    "ok": [
     "Tutti si fermano a guardare la bolla di sapone che vola: nessuno sperona più e {A} rema in pace.",
     "{A} viaggia dentro la bolla di sapone sopra le onde e arriva a riva prima che scoppi."
    ],
    "perde": [
     "Un rematore nemico punta un dito: pop, e la bolla di sapone di {A} non c'è più."
    ],
    "ferito": [
     "La bolla scoppia e {A} atterra di pancia: splash! Ora fa bolle ogni volta che parla."
    ],
    "male": [
     "La schiuma copre tutta la barca: {A} non vede più niente e sbarca tra i muli, da lavare."
    ]
   }
  },
  "Gli Occhialini da Nuoto": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} spunta con gli occhialini: il leone vede due occhioni da mostro marino e si nasconde.",
     "Negli occhialini da nuoto il leone si vede riflesso, si fa le boccacce e si scorda di {A}."
    ],
    "perde": [
     "Il leone tira l'elastico degli occhialini di {A}: partono come una fionda oltre le mura."
    ],
    "ferito": [
     "Gli occhialini si appannano: {A} scappa dal leone, centra un palo e ora ha un bernoccolo."
    ],
    "male": [
     "Con gli occhialini appannati {A} scambia la porta della stalla per l'uscita, ed entra col secchio."
    ]
   },
   "navale": {
    "ok": [
     "La barca affonda ma {A}, con gli occhialini, trova la riva sott'acqua ed esce con un pesce in tasca.",
     "Con gli occhialini {A} vede le navi nemiche da sotto, sposta la barca un metro e loro si scontrano."
    ],
    "perde": [
     "{A} si tuffa a guardare i pesci: gli occhialini si sfilano e uno di loro se li mette."
    ],
    "ferito": [
     "Gli occhialini stretti lasciano due cerchi rossi intorno agli occhi: {A} sembra un panda."
    ],
    "male": [
     "{A} si incanta a guardare i pesci con gli occhialini e perde la gara: c'è un abbeveratoio da lavare."
    ]
   }
  },
  "I Tappi per le Orecchie": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone ruggisce a tutto volume, {A} coi tappi sorride e fa ciao: il leone si sente un fallito.",
     "I leoni litigano a tutto volume, {A} coi tappi non sente niente e ci passa in mezzo fischiettando."
    ],
    "perde": [
     "Il leone sbuffa fortissimo e i tappi per le orecchie di {A} saltano e spariscono nella sabbia."
    ],
    "ferito": [
     "Coi tappi {A} non sente chi grida «dietro!» e inciampa nella coda del leone: ginocchio a pois."
    ],
    "male": [
     "Coi tappi {A} non sente «fermo lì», passa la porta delle stalle e riceve una scopa."
    ]
   },
   "navale": {
    "ok": [
     "I rivali cantano forte per confondere i remi: {A} coi tappi non sente e tiene il ritmo.",
     "Il capitano nemico suona il corno per spaventare: {A} coi tappi non fa una piega e passa."
    ],
    "perde": [
     "Un'onda si porta via i tappi di {A}: due puntini che galleggiano lontano."
    ],
    "ferito": [
     "Coi tappi {A} non sente «giù la testa!» e passa dritto sotto una vela bassa: bernoccolo."
    ],
    "male": [
     "Coi tappi {A} rema verso il recinto mentre tutti urlano: ora c'è da badare alle oche."
    ]
   }
  },
  "Il Berretto col Pompon": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il pompon dondola e il leone lo segue come un gattino, facendo il giro dell'arena dietro a {A}.",
     "{A} lancia il berretto col pompon e il leone lo riporta, orgoglioso: è il gioco dell'estate."
    ],
    "perde": [
     "Il leone si innamora del pompon, ruba il berretto a {A} e ci dorme abbracciato."
    ],
    "ferito": [
     "Il leone tira il pompon mentre {A} ha il berretto in testa: ora le orecchie sono lunghe il doppio."
    ],
    "male": [
     "Il leone insegue il pompon fin dentro le stalle: la porta si chiude, e {A} ci trova scopa e lavoro."
    ]
   },
   "navale": {
    "ok": [
     "Il pompon spunta sopra la barca: i rivali lo credono una boa, girano al largo e {A} non si bagna.",
     "{A} agita il pompon e i rivali si mettono a ridere, mollano i remi e vanno alla deriva."
    ],
    "perde": [
     "Il berretto di {A} vola in acqua e un rivale se lo pesca col remo: lo regala alla fidanzata."
    ],
    "ferito": [
     "Il berretto col pompon si inzuppa e schiaccia il naso di {A}: ora parla come col raffreddore."
    ],
    "male": [
     "{A} si tuffa a ripescare il berretto col pompon e molla la barca: è ritiro. Destinazione, i muli."
    ]
   }
  },
  "La Ciambella della Colazione": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} lancia la ciambella della colazione: il leone la prende al volo come un anello e fa il giro d'onore.",
     "Il leone ha saltato la colazione: {A} gli offre la ciambella e diventano compagni di tavola."
    ],
    "perde": [
     "Il leone sente lo zucchero e si mangia in un boccone la ciambella di {A}."
    ],
    "ferito": [
     "{A} scappa dai leoni con la ciambella in bocca, va di traverso e adesso tossisce."
    ],
    "male": [
     "La ciambella unta fa scivolare {A} dritto nel fienile, dove il capo stalliere porge il forcone."
    ]
   },
   "navale": {
    "ok": [
     "La barca affonda e {A} alza la ciambella: i rivali offrono un passaggio in cambio di un morso.",
     "{A} offre la ciambella al capitano nemico: si mettono a fare merenda e la battaglia si ferma."
    ],
    "perde": [
     "La ciambella di {A} si scioglie in una nuvola di briciole: le papere ringraziano."
    ],
    "ferito": [
     "{A} si infila la ciambella come salvagente: è piccolissima e adesso ha il fiato corto."
    ],
    "male": [
     "La ciambella non tiene a galla: {A} va a fondo, riemerge e finisce a impastare il pastone ai maiali."
    ]
   }
  },
  "La Federa del Cuscino": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} si infila la federa coi due buchi e fa «uuuh»: i leoni credono al fantasma e scappano.",
     "{A} porge la federa al leone: sa di bucato, quello ci appoggia la testa e ronfa."
    ],
    "perde": [
     "Al leone la federa piace troppo: se la infila e corre a spaventare gli amici. {A} resta senza."
    ],
    "ferito": [
     "La federa si gira e i buchi vanno sulla nuca: {A} corre al buio e sbatte il ginocchio."
    ],
    "male": [
     "{A} scappa con la federa in testa, non vede nulla e piomba nel pollaio: c'è da spazzare fino a sera."
    ]
   },
   "navale": {
    "ok": [
     "{A} appende la federa a un remo: la minuscola vela basta per scansare tutti gli speroni.",
     "La federa di {A} si gonfia in un fantasma: i rivali si tuffano urlando e restano in acqua."
    ],
    "perde": [
     "La federa si stacca dal remo di {A}, vola in tribuna e una zia la stende col suo bucato."
    ],
    "ferito": [
     "La federa bagnata si incolla alla faccia di {A}, che esce con la forma delle cuciture."
    ],
    "male": [
     "La vela di federa porta la barca dritta nel recinto dei maiali: {A} scende e trova la carriola."
    ]
   }
  },
  "Il Portauovo": {
   "tag": "",
   "leoni": {
    "ok": [
     "{A} offre al leone un uovo nel portauovo: il leone si accuccia a covarlo e non si alza più.",
     "{A} si infila il portauovo sul dito e lo agita come un guerriero: il leone ride fino alle lacrime."
    ],
    "perde": [
     "Il leone frega il portauovo a {A}, ci mette dentro un sassolino e lo porta nella tana."
    ],
    "ferito": [
     "{A} si protegge il naso col portauovo, inciampa e adesso ha il dito incastrato dentro."
    ],
    "male": [
     "Il portauovo protegge l'uovo e basta: {A} scappa fin dentro il pollaio delle stalle e ci resta."
    ]
   },
   "navale": {
    "ok": [
     "La barca fa acqua: {A} la vuota col portauovo, goccia dopo goccia, e resta a galla fino all'arrivo.",
     "{A} alza il portauovo al cielo: il nemico pensa sia la coppa del vincitore e si arrende."
    ],
    "perde": [
     "Il portauovo di {A} cade in acqua: un pesciolino ci si sistema come in poltrona."
    ],
    "ferito": [
     "A forza di svuotare la barca col portauovo, {A} ha un crampo alla mano."
    ],
    "male": [
     "Col portauovo non si svuota niente: barca giù, e {A} ora raccoglie le uova nel pollaio delle stalle."
    ]
   }
  },
  "Le Ciabatte Spaiate": {
   "tag": "",
   "leoni": {
    "ok": [
     "Il leone si prende una ciabatta e la rosicchia felice tutto il giorno: {A} se ne va con l'altra.",
     "{A} batte le ciabatte spaiate, fa un ciac ciac ridicolo e il leone si rotola dal ridere."
    ],
    "perde": [
     "Il leone porta le ciabatte di {A} nella tana: che siano spaiate, a lui non importa niente."
    ],
    "ferito": [
     "Con una ciabatta sola, {A} scappa zoppicando: ora ha il piede scalzo pieno di sabbia."
    ],
    "male": [
     "La ciabatta vola nella zuppa del capo stalliere: per ripagarla a {A} tocca un mese di stalle."
    ]
   },
   "navale": {
    "ok": [
     "{A} usa una ciabatta come barchetta e l'altra come remo: i rivali ridono e si scordano di speronare.",
     "{A} dà due schiaffi all'acqua con le ciabatte spaiate: si bagnano solo i rivali, che si ritirano."
    ],
    "perde": [
     "La ciabatta buona affonda, l'altra parte da sola a cercarla: {A} resta a piedi nudi."
    ],
    "ferito": [
     "{A} scivola sul ponte con le ciabatte bagnate: patatrac, e ora cammina come un granchio."
    ],
    "male": [
     "{A} si sporge a ripescare la ciabatta e cade fuori gara: nelle stalle servono stivali, non ciabatte."
    ]
   }
  },
  "Il Leone Ammaestrato": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Via alle bighe: a comando il leone ruggisce, i cavalli rivali inchiodano e {A} passa tranquillamente. ¦ Ha detto solo «permesso».",
     "Curva stretta: il leone si ravvia la criniera, i rivali si incantano a guardare e {A} sfila all'interno."
    ],
    "scappa": [
     "A metà corsa il leone vede un barbiere con la fila corta, saluta {A} e va a farsi la permanente."
    ],
    "ferito": [
     "Il leone frena di colpo per specchiarsi in uno scudo: {A} finisce nella criniera e ne esce con la lacca."
    ],
    "male": [
     "Il leone non vuole spettinarsi e sfila a passettini: la gara finisce e {A} va dritto alle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Cella gelida: il leone apre la criniera a mo' di coperta e {A} dorme fino a tardi. ¦ Profumo di balsamo compreso.",
     "Strani rumori nei sotterranei: il leone ruggisce a comando, poi silenzio. {A} russa beatamente."
    ],
    "scappa": [
     "Nel cuore della notte il leone sente miagolare una leonessa: un inchino a {A} e via, pettinatissimo."
    ],
    "ferito": [
     "Il leone ripassa il ruggito a comando alle tre di notte: {A} si sveglia col fischio nelle orecchie."
    ],
    "male": [
     "In cella il leone vuole cento colpi di spazzola: all'alba {A} dorme in piedi e passa a spazzare le stalle."
    ]
   }
  },
  "La Tigre del Bengala": {
   "tag": "",
   "bighe": {
    "ok": [
     "Nuvolone di polvere in arrivo: la tigre non vuole sporcarsi, raddoppia il passo e {A} passa in testa.",
     "Il rivale di fianco allunga la frusta: la tigre alza un sopracciglio, lui la ritira e {A} sfila. ¦ Con classe."
    ],
    "scappa": [
     "La tigre guarda la sabbia sulle zampe, inorridisce e torna in India a farsi un bagno. Addio, {A}."
    ],
    "ferito": [
     "La tigre scarta per non bagnarsi: la biga la segue, {A} no e finisce in pieno nella pozzanghera."
    ],
    "male": [
     "La tigre si ferma a metà pista a leccarsi le zampe, una per una: {A} passa alla paletta, in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "La tigre insegna a {A} a stirarsi come i gatti: tre allungamenti e al mattino la schiena è di gomma.",
     "La tigre lustra la cella con la coda, poi fa posto sul pavimento pulito: {A} dorme di lusso."
    ],
    "scappa": [
     "La tigre trova la cella indecorosa, chiede il trasferimento a un palazzo e saluta {A} con la coda."
    ],
    "ferito": [
     "La tigre decide che {A} puzza di arena e dà una lavata con la lingua ruvida: faccia paonazza."
    ],
    "male": [
     "La tigre pretende un tappeto e {A} prende quello del guardiano: punizione, si va a strigliare muli."
    ]
   }
  },
  "L'Elefante da Guerra": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Pista rovente: l'elefante aspira la fontana e lava la strada, le bighe dietro slittano e {A} fila.",
     "L'elefante si ricorda che due anni fa quella curva era scivolosa: la prende larga e {A} passa."
    ],
    "scappa": [
     "L'elefante riconosce in tribuna il suo vecchio guardiano, scavalca tutto per abbracciarlo. Addio, {A}."
    ],
    "ferito": [
     "L'elefante fa la doccia a {A} con la proboscide per rinfrescare: tunica che gocciola fino a sera."
    ],
    "male": [
     "Il cancello è piccolo: l'elefante non passa, la corsa parte senza. {A} finisce tra mangiatoie e fieno."
    ]
   },
   "sotterranei": {
    "ok": [
     "Con la proboscide l'elefante prepara una doccia calda: {A} esce dal vapore in forma smagliante.",
     "L'elefante racconta a gesti tutte le vittorie viste in vita sua: {A} prende coraggio e dorme."
    ],
    "scappa": [
     "L'elefante sfonda la porta troppo stretta e, già che c'è, continua fino al fiume. Ciao, {A}."
    ],
    "ferito": [
     "L'elefante non ha scordato lo scherzo del calzare: in piena notte {A} si prende una doccia gelata."
    ],
    "male": [
     "L'elefante resta incastrato nella cella: {A} passa la settimana a tirarlo fuori, poi il letame."
    ]
   }
  },
  "L'Orso Bruno": {
   "tag": "",
   "bighe": {
    "ok": [
     "Davanti alla biga di {A}, l'orso annusa un carretto di miele oltre il traguardo e parte a razzo. ¦ Motore a favo.",
     "Un rivale tenta il sorpasso: l'orso si gira e lo abbraccia forte forte. La biga di {A} intanto arriva."
    ],
    "scappa": [
     "L'orso molla le redini, abbraccia {A} e se ne va ad assaggiare tutti gli alveari dell'impero."
    ],
    "ferito": [
     "Festa dopo il giro: l'orso abbraccia {A} con tanto affetto che l'elmo si incastra sulle orecchie."
    ],
    "male": [
     "Partenza! L'orso decide che è inverno e si mette a dormire in pista: {A} finisce a fare il letto ai cavalli."
    ]
   },
   "sotterranei": {
    "ok": [
     "Freddo in cella: l'orso abbraccia {A} e fa un letargo di una notte sola. Che dormita per tutti e due.",
     "L'orso divide il suo barattolo di miele con {A}: un cucchiaio e il mal di gola se ne va."
    ],
    "scappa": [
     "L'orso trova il passaggio per la dispensa del miele, si scusa con un abbraccio a {A} e non torna più."
    ],
    "ferito": [
     "L'orso si gira nel sonno e usa {A} come cuscino: al mattino il collo guarda solo a sinistra."
    ],
    "male": [
     "L'orso russa tanto da far franare la cella: {A} non chiude occhio e la mattina è già di turno alle stalle."
    ]
   }
  },
  "Il Rinoceronte": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Al via il rinoceronte parte dritto e non curva: taglia in mezzo al circuito e {A} si trova in testa.",
     "Un carro rovesciato blocca la pista: il rinoceronte non ci fa caso, lo sposta e {A} fila."
    ],
    "scappa": [
     "Il rinoceronte non riesce a frenare, stacca la biga e tira dritto fino al confine. Ciao, {A}."
    ],
    "ferito": [
     "Il rinoceronte frena tardissimo contro il muro: {A} rimbalza e adesso cammina a molla."
    ],
    "male": [
     "Il rinoceronte tira dritto fino alle stalle. Il forcone è lì: {A} ha appena cambiato mestiere. ¦ Senza curve."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il rinoceronte gratta la schiena di {A} col corno, piano piano: il prurito di una settimana se ne va.",
     "Il rinoceronte fa da muro davanti allo spiffero: {A} dorme al riparo e si sveglia in gran forma."
    ],
    "scappa": [
     "Il rinoceronte sogna la savana, sfonda tre pareti e continua a camminare. Dal buco, {A} fa ciao."
    ],
    "ferito": [
     "Il rinoceronte si gira di colpo per la zanzara e {A} finisce nella brocca: raffreddore."
    ],
    "male": [
     "Il rinoceronte sogna di correre e sfonda la cella del capo: {A} paga i mattoni raschiando le mangiatoie."
    ]
   }
  },
  "La Pantera Nera": {
   "tag": "",
   "bighe": {
    "ok": [
     "Nel tunnel buio si vedono solo due occhi gialli: i cavalli rivali inchiodano e {A} passa.",
     "La pantera scivola tra due bighe senza fare rumore e {A} esce dal mucchio davanti a tutti."
    ],
    "scappa": [
     "Cala il sole, la pantera nera si confonde col buio e nessuno la trova più. Neanche {A}."
    ],
    "ferito": [
     "La pantera salta giù dalla biga sul più bello: {A} resta a tirare le redini e si spella le mani."
    ],
    "male": [
     "La pantera fa la preziosa e si siede a lisciarsi in pista: {A} finisce a pulire le stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Nel buio gli occhi della pantera fanno da lucine: {A} non ha più paura e dorme a meraviglia.",
     "La pantera cammina in punta di zampa e zittisce le guardie con uno sguardo: {A} dorme di lusso."
    ],
    "scappa": [
     "La pantera chiude gli occhi gialli, sparisce nel buio della cella e non torna. {A} saluta il vuoto."
    ],
    "ferito": [
     "La pantera fissa {A} al buio tutta la notte: due lucine gialle e nessuno chiude occhio."
    ],
    "male": [
     "La pantera si nasconde nell'armadio del guardiano: lui urla, {A} paga col badile in mano."
    ]
   }
  },
  "Il Toro da Corsa": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il toro vede il cartello rosso del traguardo e carica sbuffando: la biga di {A} arriva prima di tutti.",
     "Un rivale frusta troppo vicino: il toro sbuffa così forte che gli vola via il mantello e {A} passa."
    ],
    "scappa": [
     "Il toro vede un tendone rosso fuori dall'arena, sfonda il cancello e saluta {A} agitando la coda."
    ],
    "ferito": [
     "Il toro inchioda davanti a un cartello rosso: {A} decolla, atterra in piedi ma senza un sandalo."
    ],
    "male": [
     "Il cartello della partenza è rosso: il toro ci si butta contro e non riparte più. {A} va alle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Notte d'inverno: il toro sbuffa aria calda come una stufa e {A} si scongela fino alle punte dei piedi.",
     "I topi fanno festa in cella: il toro dà uno sbuffo, li spedisce al piano di sotto e {A} può dormire."
    ],
    "scappa": [
     "Il toro nota una coperta rossa al piano di sopra, parte alla carica e {A} non riceve neanche un saluto."
    ],
    "ferito": [
     "Il toro carica la tunica rossa stesa ad asciugare: ora {A} ne ha una con due finestrelle."
    ],
    "male": [
     "Il toro carica il lumino rosso fino a sfondare la cella: {A} ripaga i danni spalando le stalle."
    ]
   }
  },
  "Il Lupo Capobranco": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Il lupo ulula in curva e dal pubblico rispondono in dieci cani: i cavalli rivali scartano, {A} no.",
     "Il lupo chiama il branco: sei cani randagi spingono la biga di {A} fino in testa."
    ],
    "scappa": [
     "Il lupo sente ululare dai monti: elezioni del branco. Saluta {A} e parte a fare campagna."
    ],
    "ferito": [
     "Il lupo ulula nell'orecchio di {A} in piena corsa: fischio continuo fino a sera."
    ],
    "male": [
     "Il lupo si ferma in pista a dirigere il coro dei cani del pubblico: {A} finisce alle stalle col badile."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il lupo fa la guardia alla porta e ringhia ai topi: {A} dorme senza pensieri e si alza col sorriso.",
     "Il lupo conduce un coretto di cani dalle celle vicine: {A} si commuove e passa ogni mal di pancia."
    ],
    "scappa": [
     "Il lupo riceve un ululato urgente dal branco, fa un cenno a {A} e se ne va sotto la luna."
    ],
    "ferito": [
     "Il lupo ulula alla finestrella e i cani rispondono fino all'alba: {A} ha le borse sotto gli occhi."
    ],
    "male": [
     "Dieci cani rispondono al lupo dal cortile del guardiano: {A} paga il baccano con la scopa, in stalla."
    ]
   }
  },
  "Il Coccodrillo del Nilo": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il coccodrillo si sdraia in pista come un tronco: i rivali ci inciampano e la biga di {A} passa.",
     "Qualcuno vuole spingere la biga di {A}: il coccodrillo gli sorride a sessanta denti e la mano si ritira."
    ],
    "scappa": [
     "Il coccodrillo sente il Nilo in una pozzanghera, si ci butta e galleggia via. {A} saluta."
    ],
    "ferito": [
     "Il coccodrillo dà un colpo di coda per l'entusiasmo: {A} atterra nella fontana col raffreddore."
    ],
    "male": [
     "Il coccodrillo fa il tronco anche quando c'è da correre: per {A} la gara finisce tra i secchi."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il coccodrillo si stende davanti alla porta come un tronco: chi entra inciampa e {A} dorme.",
     "Il coccodrillo sfoggia il suo sorriso ogni volta che {A} si sveglia: si ride e passa il magone."
    ],
    "scappa": [
     "Il coccodrillo piange una lacrima finta, saluta {A} e si trasferisce nelle terme."
    ],
    "ferito": [
     "{A} scambia il coccodrillo per una panca e si siede: sulla tunica resta un bel buco a denti."
    ],
    "male": [
     "Il coccodrillo sorride al capo guardiano: lui sviene e per {A} scatta un turno nel letamaio."
    ]
   }
  },
  "L'Aquila Reale": {
   "tag": "",
   "bighe": {
    "ok": [
     "Dall'alto l'aquila vede il buco in pista e grida in tempo: {A} scansa, i rivali ci finiscono dentro.",
     "L'aquila sfila la coroncina al guidatore in testa: quello la rincorre a piedi e {A} lo supera."
    ],
    "scappa": [
     "In piena corsa l'aquila adocchia la corona dell'imperatore, la prende e va a regnare sui monti. {A} saluta."
    ],
    "ferito": [
     "L'aquila scambia i capelli di {A} per un nido e ci si posa: ne esce una pettinatura da gallina."
    ],
    "male": [
     "L'aquila indica una scorciatoia ottima per chi vola: {A} finisce con la biga nel letamaio delle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "L'aquila torna con la coperta di porpora presa al piano di sopra: {A} dorme nel lusso.",
     "L'aquila fa la guardia alle sbarre con lo sguardo fisso: nessun topo osa passare e {A} dorme beatamente."
    ],
    "scappa": [
     "L'aquila infila la finestrella della cella, guarda {A} un'ultima volta e torna a fare l'aquila sui monti."
    ],
    "ferito": [
     "L'aquila sbatte le ali per tutta la cella: la corrente d'aria lascia a {A} un bel raffreddore."
    ],
    "male": [
     "L'aquila porta a {A} la corona dell'imperatore in persona: arrivano le guardie, ed ecco secchio e stalle."
    ]
   }
  },
  "Il Cavallo Bianco dell'Imperatore": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il cavallo bianco dell'imperatore vede il traguardo e accelera per pura abitudine: {A} va in testa.",
     "I cavalli rivali riconoscono il cavallo dell'imperatore, si inchinano e la biga di {A} passa."
    ],
    "scappa": [
     "Il cavallo dell'imperatore scorge il suo cuscino di seta in tribuna, scavalca tutto e lascia {A}."
    ],
    "ferito": [
     "Il cavallo imperiale si ferma a farsi ammirare: {A} parte in avanti e si sbuccia un ginocchio."
    ],
    "male": [
     "Il cavallo dell'imperatore rifiuta di partire senza cuscino: {A} finisce a imbottirne uno, in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il cavallo bianco fa portare in cella cuscini di seta per due: {A} dorme come non aveva mai dormito.",
     "Il cavallo imperiale fa servire a {A} la colazione su un vassoio: fichi, pane, buonumore."
    ],
    "scappa": [
     "Il cavallo dell'imperatore non accetta il pagliericcio, fa i bagagli e torna a palazzo. Ciao, {A}."
    ],
    "ferito": [
     "Il cavallo bianco si tiene tutti i cuscini: {A} dorme sul sasso e ha il collo di marmo."
    ],
    "male": [
     "Il cavallo dell'imperatore si lamenta col guardiano: {A} finisce in stalla a spazzolargli la coda."
    ]
   }
  },
  "Il Gorilla di Montagna": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il gorilla si batte il petto: i cavalli rivali credono al temporale e scappano. {A} passa.",
     "Si stacca una ruota: il gorilla regge l'asse a braccia e {A} arriva davanti senza scendere."
    ],
    "scappa": [
     "Il gorilla vede un campo di margherite oltre il muro e va a farne ghirlande. {A} resta."
    ],
    "ferito": [
     "Il gorilla spulcia i capelli di {A} in piena curva: uno strappo e un ciuffo in meno."
    ],
    "male": [
     "Il gorilla si ferma a raccogliere un fiore in pista, con cura infinita: {A} arriva a notte e spala."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il gorilla porge a {A} un fiore di muschio, delicatissimo: la tristezza se ne va in un attimo.",
     "Il gorilla culla {A} tra le braccia come un bambino: mai dormito così bene."
    ],
    "scappa": [
     "Il gorilla sfoglia il calendario, batte il petto e parte: vacanze in montagna. {A} saluta."
    ],
    "ferito": [
     "Il gorilla si batte il petto alle tre di notte: {A} si sveglia con un sussulto e il singhiozzo."
    ],
    "male": [
     "Il gorilla piega le sbarre per cogliere un fiore: la colpa va a {A}, che finisce a pulire le stalle."
    ]
   }
  },
  "Il Bisonte": {
   "tag": "",
   "bighe": {
    "ok": [
     "Ingorgo alla curva: il bisonte non frena, sposta gentilmente tre bighe e apre un'autostrada a {A}.",
     "Erba oltre il traguardo: il bisonte la vede, si ricorda di avere fame e trascina {A} come un treno."
    ],
    "scappa": [
     "Il bisonte scopre un prato nell'aiuola imperiale: stacca la biga di {A} e va in pensione a brucare."
    ],
    "ferito": [
     "Il bisonte si ferma a brucare in pista e {A} lo tira per le corna: resta un gran mal di schiena."
    ],
    "male": [
     "Al via il bisonte trova un ciuffo d'erba e lo mastica per ore: {A} finisce a portare fieno nelle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il bisonte occupa tutta la cella e lascia un angolino caldo nel pelo: {A} si sveglia in piena forma.",
     "Il bisonte rumina piano tutta la notte: un tic-tac che fa dormire {A} meglio di una ninna nanna."
    ],
    "scappa": [
     "Il bisonte si alza, porta via la porta con le corna e va al pascolo. {A} ora dorme con vista."
    ],
    "ferito": [
     "Il bisonte si stende sul piede di {A} e non si sposta fino all'alba: piede tutto informicolato."
    ],
    "male": [
     "Il bisonte ha mangiato il pagliericcio di tutta la cella: tocca a {A} rifornire le stalle, a vita."
    ]
   }
  },
  "La Leopardessa": {
   "tag": "",
   "bighe": {
    "ok": [
     "La leopardessa ha uno scatto solo, ma lo usa bene: {A} passa tutti prima del suo pisolino.",
     "La leopardessa punta un panino oltre il traguardo, scatta e porta {A} davanti a tutti."
    ],
    "scappa": [
     "Sugli spalti c'è una cuccia al sole: la leopardessa la raggiunge in due balzi e addio {A}."
    ],
    "ferito": [
     "La leopardessa scatta di botto al via: {A} resta a mezz'aria e atterra sulla pancia."
    ],
    "male": [
     "La leopardessa si addormenta proprio al via: {A} finisce a scopare la paglia. ¦ Zzz."
    ]
   },
   "sotterranei": {
    "ok": [
     "La leopardessa fa un pisolino così bello che attacca: {A} dorme dodici ore di fila.",
     "La leopardessa arriva in cucina in un lampo e torna con la cena calda: {A} si sente un fiore."
    ],
    "scappa": [
     "La leopardessa fa uno scatto dietro a un topo, poi un altro, poi la porta. Di {A} neanche si ricorda."
    ],
    "ferito": [
     "La leopardessa fa il pisolino sulla gamba di {A}: la gamba dorme ancora adesso."
    ],
    "male": [
     "La leopardessa ruba l'arrosto del guardiano in un lampo: {A} paga pulendo le stalle."
    ]
   }
  },
  "L'Ippopotamo": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Tutti ridono dell'ippopotamo lento, poi l'ippopotamo parte: la biga di {A} li supera in un soffio.",
     "Pozzanghera enorme: l'ippopotamo ci si tuffa di pancia e l'onda spazza via i rivali. {A} no."
    ],
    "scappa": [
     "L'ippopotamo trova una pozza fangosa da sogno e ci si immerge fino agli occhi. {A} saluta."
    ],
    "ferito": [
     "L'ippopotamo sbadiglia in piena corsa: {A} ci finisce quasi dentro e perde l'elmo."
    ],
    "male": [
     "L'ippopotamo si tuffa in una fontana e non esce: {A} aspetta, aspetta, poi prende il forcone."
    ]
   },
   "sotterranei": {
    "ok": [
     "Caldo tremendo: l'ippopotamo porta {A} a mollo nella cisterna, e al mattino che freschezza.",
     "L'ippopotamo sbadiglia così bene che contagia la cella: {A} dorme otto ore filate."
    ],
    "scappa": [
     "L'ippopotamo segue il rumore dell'acqua fino al fiume, fa un tuffo e ciao, {A}."
    ],
    "ferito": [
     "L'ippopotamo scodinzola fango nella notte: {A} si sveglia con le orecchie tappate."
    ],
    "male": [
     "L'ippopotamo allaga le celle di fango: {A} asciuga e poi passa alle stalle. ¦ Auguri."
    ]
   }
  },
  "Il Serpente Gigante": {
   "tag": "",
   "bighe": {
    "ok": [
     "Si stacca una ruota: il serpente gigante si arrotola al suo posto e la biga di {A} va avanti. ¦ Ruota di scorta.",
     "Il serpente sibila nell'orecchio dei cavalli rivali: quelli inchiodano e {A} passa salutando."
    ],
    "scappa": [
     "Il serpente si infila in un'anfora fresca al bordo pista e decide che è casa sua. {A} chiude la corsa a piedi."
    ],
    "ferito": [
     "Il serpente si arrotola attorno a {A} per non cadere: a fine corsa ha ancora le braccia incollate ai fianchi."
    ],
    "male": [
     "Il serpente si arrotola attorno alle ruote, tutte e due: la biga non si muove e {A} va a pulire le stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il serpente si avvolge attorno a {A} e stringe piano: un massaggio completo, schiena come nuova.",
     "Il serpente sibila una ninna nanna sulla soglia: i rumori scappano e {A} dorme fino al gallo."
    ],
    "scappa": [
     "Il serpente cambia pelle, lascia quella vecchia a {A} come ricordo e scivola via dal tombino."
    ],
    "ferito": [
     "Freddo cane: il serpente si scalda stretto attorno alla pancia di {A} e al mattino c'è il singhiozzo."
    ],
    "male": [
     "Il serpente si è annodato alle sbarre: {A} non riesce a uscire, salta l'appello e va alle stalle."
    ]
   }
  },
  "Il Drago di Komodo": {
   "tag": "",
   "bighe": {
    "ok": [
     "Dagli spalti qualcuno vede il Komodo e grida «un drago!»: i rivali si buttano nella sabbia e {A} passa.",
     "Il drago di Komodo sbadiglia con la lingua biforcuta: i cavalli rivali si fermano. {A} no."
    ],
    "scappa": [
     "Curiosi in fila per vedere il drago: lui apre un banchetto col biglietto e saluta {A}."
    ],
    "ferito": [
     "Il drago di Komodo prende il sole in mezzo alla pista: la biga salta e {A} atterra di sedere."
    ],
    "male": [
     "Il drago di Komodo si sdraia sulla biga e ci si addormenta: {A} finisce a raccogliere fieno in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "Voce che gira: in quella cella c'è un drago. Nessuno bussa e {A} dorme dieci ore.",
     "Il dorso del drago di Komodo è caldo di sole: un impacco perfetto e {A} è come una rosa."
    ],
    "scappa": [
     "Il drago di Komodo scambia la guardia per un fan e la segue fino al museo. {A} saluta."
    ],
    "ferito": [
     "Il drago di Komodo lecca la faccia di {A} per sapere che ora è: alito di pesce fino a sera."
    ],
    "male": [
     "Le guardie credono che il drago di Komodo sputi fuoco: multano {A}, che va a lavare abbeveratoi."
    ]
   }
  },
  "Il Levriero Campione": {
   "tag": "",
   "bighe": {
    "ok": [
     "Passa un gatto davanti: il levriero parte come una freccia e la biga di {A} va in testa.",
     "Un mantello svolazza in testa alla corsa: il levriero lo insegue, lo supera e {A} con lui."
    ],
    "scappa": [
     "Il levriero vede una lepre di marzapane su un banco, la insegue fino in città. Addio, {A}."
    ],
    "ferito": [
     "Una foglia vola e il levriero gira di colpo: {A} fa un tuffo nella sabbia e ne mangia un po'."
    ],
    "male": [
     "Il levriero corre così veloce che esce da Roma: {A} torna a piedi e trova tutti già a cena."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il levriero corre su e giù per scaldarsi e poi si accuccia bollente sui piedi di {A}: che sonno.",
     "Caccia ai ratti per tutta la notte: il levriero ripulisce la cella e {A} dorme come in vacanza."
    ],
    "scappa": [
     "Il levriero insegue la sua stessa ombra fuori dalla porta e continua per miglia. Ciao, {A}."
    ],
    "ferito": [
     "Il levriero sogna di correre e scalcia {A} giù dalla branda: gomito sbucciato."
    ],
    "male": [
     "Il levriero insegue il guardiano in mutande: chi paga il conto è {A}, a pulire il letame."
    ]
   }
  },
  "Il Falco Addestrato": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il falco consegna ai guidatori in testa un messaggio: «Pausa pranzo». Si fermano tutti e {A} sfreccia.",
     "Il falco sfila la chiavetta dal mozzo del rivale davanti e la porta a {A}: la ruota saluta tutti."
    ],
    "scappa": [
     "Il falco riceve un'offerta dalle poste imperiali, lascia a {A} una piuma e parte con la borsa a tracolla."
    ],
    "ferito": [
     "Il falco consegna a {A} un messaggio in piena curva, dritto in faccia: occhi storti fino a cena."
    ],
    "male": [
     "Il falco porta l'ordine sbagliato: «Fermati». {A} si ferma, e i muli trovano chi porta la colazione."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il falco torna all'alba con un biglietto della mamma e una focaccia: {A} si alza col sorriso.",
     "La cella è chiusa e gelida: il falco porta la chiave della stanza col camino e {A} ci dorme beatamente."
    ],
    "scappa": [
     "Il falco riceve un messaggio urgente di una falchetta, lascia un'ultima occhiata a {A} e vola via."
    ],
    "ferito": [
     "Il falco sveglia {A} ogni ora per consegnare la posta di tutti: occhiaie che arrivano al mento."
    ],
    "male": [
     "Il falco consegna alle guardie il biglietto «{A} dorme fino a tardi»: sveglia alle quattro e stalle."
    ]
   }
  },
  "Il Cavallo Nero Imbizzarrito": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Nessuno doma il cavallo nero, tranne una mela legata davanti al naso: {A} vola in testa.",
     "Calci a destra e calci a sinistra: i rivali si tengono alla larga dal cavallo nero di {A}."
    ],
    "scappa": [
     "Un frutteto oltre le mura: il cavallo nero spezza le redini e lascia a {A} il torsolo."
    ],
    "ferito": [
     "Passa un piccione e il cavallo nero si impenna: {A} scivola giù e ora zoppica con eleganza."
    ],
    "male": [
     "Retromarcia del cavallo nero fino alle stalle: lì ci sono due secchi ad aspettare {A}."
    ]
   },
   "sotterranei": {
    "ok": [
     "Per la prima volta nella storia il cavallo nero si fa accarezzare: {A} si commuove e dorme beatamente.",
     "Il cavallo nero soffia caldo sulla schiena di {A} con calma inattesa: il mal di schiena passa."
    ],
    "scappa": [
     "Nessuno tiene il cavallo nero in cella: scalcia la porta, nitrisce un saluto a {A} e via."
    ],
    "ferito": [
     "Il cavallo nero cerca mele nelle tasche di {A} tutta la notte: al mattino la tunica è a buchi."
    ],
    "male": [
     "Il cavallo nero mangia le mele del capo guardiano: la punizione tocca a {A}, col secchio tra i muli."
    ]
   }
  },
  "L'Orso Polare": {
   "tag": "",
   "bighe": {
    "ok": [
     "Trenta gradi: i rivali sudano e rallentano, l'orso polare fa da ventaglio e {A} passa.",
     "L'orso polare sbuffa gelo sulle ruote rivali, che restano bloccate nel ghiaccio. La biga di {A} va."
    ],
    "scappa": [
     "L'orso polare sente un venditore di ghiaccio, lo segue in montagna e saluta {A}."
    ],
    "ferito": [
     "Per il caldo l'orso polare si siede in braccio a {A} in cerca di fresco: gambe piatte come sogliole."
    ],
    "male": [
     "L'orso polare si tuffa nella fontana al secondo giro: {A} passa al rastrello, tra i muli."
    ]
   },
   "sotterranei": {
    "ok": [
     "Notte afosa in cella: l'orso polare abbraccia {A} e fa da ghiacciaia. Sonno di prim'ordine.",
     "L'orso polare mette la zampa gelata sul bernoccolo di {A}: al mattino è sparito."
    ],
    "scappa": [
     "Per il gran caldo l'orso polare sfonda la porta e cerca il mare. Dal corridoio, {A} saluta."
    ],
    "ferito": [
     "L'orso polare abbraccia {A} un po' troppo: raffreddore da orso, starnuti fino a sera."
    ],
    "male": [
     "L'orso polare si infila nella ghiacciaia del guardiano: per il danno, {A} raschia le mangiatoie."
    ]
   }
  },
  "Il Cinghiale delle Foreste": {
   "tag": "",
   "bighe": {
    "ok": [
     "Muro di bighe davanti: il cinghiale non chiede permesso, ci passa in mezzo e {A} sbuca a razzo.",
     "Il cinghiale annusa un tartufo proprio sotto il traguardo e corre a grugnito spiegato, con {A} dietro."
    ],
    "scappa": [
     "Il cinghiale sfonda il muro dell'arena, sente odore di bosco e lascia {A} con le redini in mano."
    ],
    "ferito": [
     "Il cinghiale scava per tartufi a tutta velocità: {A} esce dal polverone con la sabbia nei calzari."
    ],
    "male": [
     "Il cinghiale trova un tartufo alla seconda curva e non si muove più: {A} passa alle stalle, con la carriola."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il cinghiale scava e scova un tartufo nella cella: colazione di lusso per {A}, il pancino ringrazia.",
     "La porta non si apre e c'è aria di calzini: il cinghiale la sfonda e {A} torna a respirare."
    ],
    "scappa": [
     "Il cinghiale sfonda la parete verso i boschi, grugnisce un addio a {A} e non si volta più."
    ],
    "ferito": [
     "Il cinghiale sogna di caricare e corre nel sonno addosso al letto: {A} si sveglia con il torcicollo."
    ],
    "male": [
     "Il cinghiale sfonda la cella del capo guardiano: per ripagare il muro {A} va a pulire le stalle."
    ]
   }
  },
  "Il Condor delle Montagne": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il condor spalanca le ali e mezza pista va in ombra: i rivali non ci vedono, {A} sì. ¦ È notte.",
     "Il condor batte le ali una volta: la ventata spinge la biga di {A} avanti di un bel pezzo."
    ],
    "scappa": [
     "Il condor prende una corrente calda, sale, sale, e da lassù fa ciao a {A} con un'ala."
    ],
    "ferito": [
     "Il condor si posa sulla testa di {A} per riposare: il collo resta schiacciato come una focaccia."
    ],
    "male": [
     "Il condor copre il sole: {A} sbaglia strada al buio e sbuca dentro la stalla, dove c'è il forcone."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il condor apre le ali a tenda sul letto: buio perfetto, {A} dorme fino a mezzogiorno.",
     "Il condor fa arieggiare la cella con due colpi d'ala: niente muffa, {A} respira benissimo."
    ],
    "scappa": [
     "Il condor non ci sta largo: sfonda il lucernario, lascia una penna a {A} e vola sulle montagne."
    ],
    "ferito": [
     "Il condor apre le ali nel sonno e sbatte {A} contro la parete: un bel bernoccolo."
    ],
    "male": [
     "Il condor si incastra nella porta: {A} salta l'appello per tirarlo fuori e finisce alle stalle."
    ]
   }
  },
  "I Tre Cani da Guardia": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Una palla rotola davanti ai cavalli rivali e i tre cani ci litigano: tutti fermi, {A} no.",
     "Ognuno tira dalla sua parte, ma per puro caso i tre cani portano la biga di {A} in testa."
    ],
    "scappa": [
     "Volo di una palla sugli spalti: i tre cani partono per tre strade diverse. Ciao, {A}."
    ],
    "ferito": [
     "Zuffa per la palla sotto la biga: i tre cani fanno saltare {A}, che perde un calzare."
    ],
    "male": [
     "I tre cani litigano sulla linea di partenza fino a sera: a {A} restano il secchio e le mangiatoie."
    ]
   },
   "sotterranei": {
    "ok": [
     "Guardia a turno con qualche zuffa: con i tre cani alla porta {A} dorme benissimo.",
     "Uno ai piedi, uno sul pancino e uno alla testa: coi tre cani {A} al mattino è in gran forma."
    ],
    "scappa": [
     "Il capo del canile offre ai tre cani tre ciotole grandi: accettano in coro e salutano {A}."
    ],
    "ferito": [
     "I tre cani litigano sopra la branda: {A} ne esce con la tunica in tre pezzi."
    ],
    "male": [
     "I tre cani entrano insieme nella stanza del guardiano e gli rovesciano il letto: {A} paga con le stalle."
    ]
   }
  },
  "Il Cavallo di Pegaso": {
   "tag": "",
   "bighe": {
    "ok": [
     "Tamponamento in curva: il cavallo di Pegaso spalanca le ali, scavalca il mucchio e {A} saluta dall'alto.",
     "Ultimo rettilineo: il cavallo di Pegaso solleva la biga di un palmo e {A} sfreccia senza toccare terra."
    ],
    "scappa": [
     "A mezz'aria il cavallo di Pegaso si ricorda dell'Olimpo, posa {A} piano e sparisce tra le nuvole."
    ],
    "ferito": [
     "Piume ovunque: il cavallo di Pegaso fa la muta in piena corsa e {A} starnutisce fino a sera."
    ],
    "male": [
     "Il cavallo di Pegaso decolla e fa il giro del mondo: quando atterra {A} ha perso, e va alle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Pagliericcio durissimo: il cavallo di Pegaso stende un'ala a materasso e {A} dorme sulle piume.",
     "Nella cella buia il cavallo di Pegaso sventola piano le ali: aria buona, muffa via, {A} sta benone."
    ],
    "scappa": [
     "Il cavallo di Pegaso trova la finestrella aperta, lascia a {A} una piuma d'oro e va a brucare le nuvole."
    ],
    "ferito": [
     "Nella notte il cavallo di Pegaso si scrolla le ali: {A} si ritrova in bocca mezzo cuscino di piume."
    ],
    "male": [
     "Il cavallo di Pegaso si sgranchisce le ali e butta giù il soffitto: {A} ripaga il tetto in stalla."
    ]
   }
  },
  "Il Canguro Pugile": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il rivale tende il piede tra le ruote: il canguro gli allunga un guantone sotto il naso e {A} passa.",
     "Il canguro salta la biga rovesciata con {A} nella tasca: arrivo davanti, senza un graffio."
    ],
    "scappa": [
     "Il canguro riceve una proposta di combattimento a pagamento, saluta {A} coi guantoni e va."
    ],
    "ferito": [
     "Il canguro infila {A} nella tasca e salta: ora ha il mal di mare anche da fermo."
    ],
    "male": [
     "Il canguro molla la biga per boxare con un manichino: {A} passa a rifare le lettiere."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il canguro offre la tasca come sacco a pelo: {A} dorme al calduccio, fuori solo la testa.",
     "Ginnastica da pugile al mattino, saltelli e colpi nel vuoto: {A} col canguro si sente in gran forma."
    ],
    "scappa": [
     "Il canguro salta, salta, salta: l'ultimo salto lo porta fuori dalla grata. Saluti a {A}."
    ],
    "ferito": [
     "Il canguro sogna il titolo e rifila un guantone al cuscino di {A}: piume ovunque e starnuti."
    ],
    "male": [
     "Il canguro sfida il guardiano a un incontro: la cauzione la paga {A}, a forza di spalare."
    ]
   }
  },
  "La Coppia di Ghepardi": {
   "tag": "",
   "bighe": {
    "ok": [
     "I due ghepardi si fanno un dispetto e scattano per superarsi: la biga di {A} vola in testa.",
     "I ghepardi si scambiano il posto a metà curva: il rivale confuso sbanda e {A} passa."
    ],
    "scappa": [
     "I due ghepardi litigano su chi sia il più veloce e vanno a deciderlo nel deserto. Ciao, {A}."
    ],
    "ferito": [
     "Un ghepardo morde la coda all'altro, la biga fa un giro su se stessa: {A} ha le vertigini."
    ],
    "male": [
     "I ghepardi si fanno i dispetti sulla linea di partenza: {A} aspetta che facciano pace, poi va in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "I due ghepardi si stendono ai due lati di {A} e gareggiano a chi scalda di più: sudata e gran sonno.",
     "I ghepardi fanno le fusa in coppia, a due voci, come a teatro: {A} dorme beatamente."
    ],
    "scappa": [
     "Uno dei due ghepardi se ne va offeso, l'altro gli corre dietro per fare pace. {A} fa ciao."
    ],
    "ferito": [
     "I ghepardi giocano a rincorrersi sul letto: {A} si ritrova con un bernoccolo in fronte."
    ],
    "male": [
     "I ghepardi fanno un disastro nella dispensa: per punizione {A} va a spalare nelle stalle."
    ]
   }
  },
  "Il Granchio Gigante": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il granchio gigante corre di lato, taglia la strada ai rivali e {A} li sorpassa tutti di fianco.",
     "Un rivale infila la frusta nelle ruote: il granchio la taglia con una chela e {A} riparte di sbieco."
    ],
    "scappa": [
     "Il granchio sente profumo di mare, fa tre passi di lato e sparisce dal cancello. {A} saluta a bocca aperta."
    ],
    "ferito": [
     "Il granchio va di lato, la biga di {A} anche: a fine corsa resta il mal di mare."
    ],
    "male": [
     "Il granchio corre fortissimo, ma di lato: la biga di {A} entra dritta nelle stalle e parcheggia."
    ]
   },
   "sotterranei": {
    "ok": [
     "Un nodo alla schiena: il granchio gigante lo scioglie con le chele delicatissime e {A} si sente a meraviglia.",
     "Le guardie bussano ogni ora: il granchio esce a pizzicare le loro caviglie e {A} dorme fino a tardi."
    ],
    "scappa": [
     "Il granchio trova la cisterna allagata sotto le celle, fa ciao con la chela a {A} e si trasferisce."
    ],
    "ferito": [
     "Il granchio stringe la chela nel sonno sul naso di {A}: naso rosso come un pomodoro."
    ],
    "male": [
     "Il granchio ha tagliato tutti i pagliericci della cella: {A} passa a raccogliere paglia nelle stalle."
    ]
   }
  },
  "La Lince della Foresta": {
   "tag": "",
   "bighe": {
    "ok": [
     "La lince sente con le orecchie a punta il trucco del rivale e soffia in tempo: {A} scarta.",
     "La lince salta sul carro accanto, slaccia una briglia e torna al suo posto. {A} passa avanti."
    ],
    "scappa": [
     "La lince vede una farfalla oltre le sbarre, ci passa in mezzo e la insegue fino al bosco. {A} resta."
    ],
    "ferito": [
     "La lince salta sul cappello di {A} per vedere meglio: ora ci sono due graffi e un buco."
    ],
    "male": [
     "La lince vede un topolino a un chilometro: sterzata, e la biga di {A} attraversa il muro della stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "La lince scova l'unico angolo asciutto e caldo della cella: {A} ci dorme come in un letto di piume.",
     "La lince intrattiene {A} facendo ombre cinesi con le orecchie a punta: risate e malanni spariti."
    ],
    "scappa": [
     "La lince trova un passaggio che nessuno conosceva, fa l'occhiolino a {A} e sparisce nel buio."
    ],
    "ferito": [
     "La lince fissa {A} con gli occhi gialli tutta la notte: chi dorme così? Sbadigli fino a pranzo."
    ],
    "male": [
     "La lince fa uno scherzo al guardiano e sparisce: la colpa ricade su {A}, via al letame."
    ]
   }
  },
  "Il Caimano in Guinzaglio": {
   "tag": "",
   "bighe": {
    "ok": [
     "Passeggiata al guinzaglio in mezzo alla pista: i rivali salutano da lontano e {A} passa.",
     "Il caimano tira il guinzaglio verso il traguardo, goloso di un panino lasciato lì: {A} segue."
    ],
    "scappa": [
     "Il caimano nota il laghetto dei cigni, tira il guinzaglio e {A} molla la presa. Ciao ciao."
    ],
    "ferito": [
     "Il guinzaglio del caimano si attorciglia alle caviglie di {A}: si arriva a salti."
    ],
    "male": [
     "Il caimano passeggia piano e si ferma a ogni colonna: {A} arriva al tramonto, in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "Passeggiatina serale nel corridoio: tutti si chiudono in cella e {A} si gode un sonno di lusso.",
     "Il caimano si mette di traverso davanti alla branda: nessuno disturba {A} fino al mattino."
    ],
    "scappa": [
     "Il caimano annusa la cisterna, si sfila il guinzaglio e scende in vacanza. {A} saluta."
    ],
    "ferito": [
     "Il caimano sbadiglia sul sandalo di {A} e lo tiene in bocca: si cammina zoppicando."
    ],
    "male": [
     "Il guardiano vede il caimano senza museruola e lancia l'allarme: {A} paga con un turno di letame."
    ]
   }
  },
  "Il Tricheco": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il tricheco scivola sulla pancia come su ghiaccio: la biga di {A} schizza avanti e supera tutti.",
     "Arrivo in volata: il tricheco sporge i baffi e la biga di {A} passa il filo per un pelo."
    ],
    "scappa": [
     "Il tricheco vede la fontana dei giardini imperiali, ci scivola dentro e lascia a {A} un applauso."
    ],
    "ferito": [
     "Il tricheco applaude a se stesso con le pinne in piena corsa: la biga sbanda e {A} perde l'elmo nella sabbia."
    ],
    "male": [
     "Il tricheco vuole il pesce prima di partire: {A} va a pescarlo, e la corsa finisce senza di loro."
    ]
   },
   "sotterranei": {
    "ok": [
     "Caldo afoso in cella: il tricheco arriva dal gelo e fa da ghiacciaia, {A} dorme al fresco.",
     "Il tricheco fa il giocoliere col secchio delle guardie: {A} ride tanto che ogni acciacco passa."
    ],
    "scappa": [
     "Il tricheco scopre lo scolo che porta al fiume, si mette i baffi a posto e saluta {A} con la pinna."
    ],
    "ferito": [
     "Il tricheco scambia {A} per uno scoglio e ci si appoggia: al mattino le gambe sono di burro."
    ],
    "male": [
     "Il tricheco applaude per tutta la notte: le guardie puniscono {A}, che va a pulire le stalle."
    ]
   }
  },
  "L'Alce del Grande Nord": {
   "tag": "",
   "bighe": {
    "ok": [
     "Le corna dell'alce sono larghe quanto la pista: nessuno sorpassa e {A} resta davanti.",
     "Un tratto allagato: l'alce si mette a nuotare e trascina la biga di {A} come una zattera."
    ],
    "scappa": [
     "L'alce vede la neve dipinta su un fondale, si emoziona e torna al Grande Nord. Saluti a {A}."
    ],
    "ferito": [
     "Le corna dell'alce si incastrano sotto l'arco: la biga inchioda e {A} fa una capriola."
    ],
    "male": [
     "L'alce non passa dal cancello di partenza: {A} aspetta il falegname e intanto spazza in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "L'alce regge la tunica di {A} sulle corna per farla asciugare: al mattino è calda e profumata.",
     "L'alce nuota nella cisterna allagata con {A} sul dorso: un bagno rilassante e sonno d'oro."
    ],
    "scappa": [
     "L'alce infila le corna nel muro, se lo porta via e torna a nuotare nei fiumi. {A} saluta."
    ],
    "ferito": [
     "L'alce starnutisce nel cuore della notte: {A} finisce giù dal letto e si prende il singhiozzo."
    ],
    "male": [
     "L'alce incastra le corna nella porta delle guardie: {A} paga il danno lavando i secchi."
    ]
   }
  },
  "La Piovra Gigante": {
   "tag": "",
   "bighe": {
    "ok": [
     "La piovra allunga un tentacolo e tira le redini del rivale dalla parte sbagliata: {A} passa.",
     "La piovra sguscia tra le ruote e le gira a mano con otto braccia: la biga di {A} fila."
    ],
    "scappa": [
     "La piovra trova l'acquedotto, si sfila come un calzino e torna in mare. Ciao, {A}."
    ],
    "ferito": [
     "La piovra si aggrappa a {A} con le ventose: per tutta sera restano otto cerchi sul viso."
    ],
    "male": [
     "La piovra vuole l'acqua e la biga non si muove: {A} passa a riempire i secchi in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "La piovra massaggia {A} con otto braccia insieme: la fatica sparisce tutta.",
     "La piovra regge otto torce tutta la notte: caldo, luce e {A} si sveglia in gran forma."
    ],
    "scappa": [
     "La piovra scopre lo scarico, si stringe fino a passare e saluta {A} con un tentacolo."
    ],
    "ferito": [
     "La piovra schizza inchiostro nel sonno: {A} si sveglia con la faccia blu."
    ],
    "male": [
     "La piovra allaga la cella per stare comoda: il conto arriva a {A}, che lo paga in stalla."
    ]
   }
  },
  "Il Minotauro Addomesticato": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il minotauro, cercando l'uscita, imbocca ogni varco: la biga di {A} schiva così tutto il mucchio. ¦ Fiuto da labirinto.",
     "Il minotauro perde la strada e fa il giro largo: così {A} evita il grande tamponamento in curva."
    ],
    "scappa": [
     "Il minotauro vede finalmente un cartello «Uscita», lascia le stanghe e saluta {A} con le lacrime. ¦ Tutta la vita che lo cercava."
    ],
    "ferito": [
     "Il minotauro cerca l'uscita girando in tondo: {A} scende dalla biga e cammina ancora a spirale."
    ],
    "male": [
     "Il minotauro trova finalmente un'uscita: dà sulle stalle, e {A} ci resta col forcone in mano."
    ]
   },
   "sotterranei": {
    "ok": [
     "Cella buia: il minotauro russa piano come un mantice e scalda le spalle di {A}. Al mattino, gran forma. ¦ Il mantice migliore dell'impero.",
     "Il minotauro conta i mattoni per orientarsi, a bassa voce: {A} crolla al numero venti e dorme benissimo."
    ],
    "scappa": [
     "Il minotauro trova nel muro un passaggio segreto: era quella l'uscita! Abbraccia {A} e va."
    ],
    "ferito": [
     "Il minotauro cerca l'uscita al buio e passa dieci volte sul piede di {A}: piede gonfio."
    ],
    "male": [
     "Il minotauro si perde, chiama a muggiti e sveglia il guardiano: per punizione {A} va a strigliare i muli."
    ]
   }
  },
  "La Fenice": {
   "tag": "r",
   "bighe": {
    "ok": [
     "La fenice accende la coda in curva: i rivali si fanno da parte per non scottarsi e {A} passa.",
     "Buio pesto nella galleria dell'arena: la fenice fa da fiaccola e solo {A} vede dove curvare."
    ],
    "scappa": [
     "Sul rettilineo la fenice prende quota e sparisce verso il sole. A {A} resta una piuma calda. ¦ Ferie bruciate."
    ],
    "ferito": [
     "La fenice starnutisce scintille: la frangia si bruciacchia e {A} sa di pollo arrosto."
    ],
    "male": [
     "La fenice diventa cenere al via, per rinascere con calma: {A} aspetta troppo e passa alle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Freddo in cella: la fenice si accuccia accanto a {A} come un braciere gentile. Che dormita.",
     "Dalla cenere sul pavimento rispunta la fenice, tutta nuova: {A} ride e si sente rinascere. ¦ Garanzia a vita."
    ],
    "scappa": [
     "La fenice si brucia, rinasce più bella e vola via dalla grata. {A} resta a spazzare la cenere."
    ],
    "ferito": [
     "La fenice si riaccende di colpo nel cuore della notte: {A} si sveglia con le sopracciglia strinate."
    ],
    "male": [
     "La fenice incendia il pagliericcio delle guardie: {A} paga con un turno di secchiate ai cavalli."
    ]
   }
  },
  "Il Centauro": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il centauro tira la biga e conosce già la strada: {A} si siede, mangia un fico e arriva al traguardo. ¦ Praticamente un taxi.",
     "Curva affollata: il centauro alza la mano come un vigile, i rivali frenano per educazione e {A} passa."
    ],
    "scappa": [
     "Il centauro si sfila le stanghe della biga e saluta {A}: va a fare il cavallo e il cavaliere in un circo."
    ],
    "ferito": [
     "Il centauro si ferma ogni cento passi a sistemare la sella: {A} sbatte il mento sul bordo ogni volta."
    ],
    "male": [
     "Il centauro pretende la paga prima di partire: {A} non ha un soldo e finisce a lavorare nelle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Notte in cella: il centauro stende la sua coperta da sella su {A}. Sa di cavallo, ma che calduccio.",
     "Il centauro, esperto di mal di schiena, fa stirare {A} per bene: all'alba non c'è più un dolore. ¦ Parla per esperienza."
    ],
    "scappa": [
     "Il centauro non riesce a girarsi nella cella stretta: esce al trotto e saluta {A} dal cortile."
    ],
    "ferito": [
     "Il centauro dorme in piedi, poi crolla sul letto: al mattino {A} ha un fianco che scricchiola a ogni passo."
    ],
    "male": [
     "Il centauro trova la paglia ruvida e pretende di meglio: {A} finisce a rifare i letti di tutti i cavalli."
    ]
   }
  },
  "Il Drago Sputafuoco": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Il drago sbuffa una fiammata davanti alla biga: i rivali fanno inversione e {A} avanza tranquillamente.",
     "Il drago scalda i sassi dietro di sé: chi insegue salta come un grillo e {A} resta davanti."
    ],
    "scappa": [
     "Il drago sente odore di castagne al mercato, scioglie le redini e va a fare il caldarrostaio. {A} saluta. ¦ Vocazione trovata."
    ],
    "ferito": [
     "Il drago brucia le redini in corsa: {A} frena coi talloni e si consuma le suole."
    ],
    "male": [
     "Il drago tosta tutto il fieno della pista: gara sospesa e {A} va a portarne altro col forcone."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il drago accende il camino della cella con un soffio e {A} dorme al calduccio come un ghiro.",
     "Il drago tosta il pane raffermo per {A}: colazione croccante, pancia felice e forma al massimo."
    ],
    "scappa": [
     "Il drago scova una grotta calda sotto le celle, ci si acciambella e saluta {A} con uno sbuffo."
    ],
    "ferito": [
     "Il drago russa fumo tutta la notte: {A} si sveglia affumicato come un prosciutto. ¦ Stagionatura gratis."
    ],
    "male": [
     "Il drago arrostisce la porta della cella: {A} deve ripagarla spalando le stalle."
    ]
   }
  },
  "Il Puma": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il puma salta di biga in biga davanti ai rivali: quelli inchiodano per lo spavento e {A} sfila. ¦ Gatto sì, ma che gatto.",
     "Muro di carri in mezzo alla pista: il puma fa un balzo e porta la biga di {A} dall'altra parte."
    ],
    "scappa": [
     "Il puma spicca un salto verso il tetto dell'arena, si apposta lassù e non scende più. {A} chiama invano."
    ],
    "ferito": [
     "Il puma salta alto, la biga lo segue: {A} atterra di sedere e da allora cammina a papera."
    ],
    "male": [
     "Il puma salta nel recinto dei muli e li fa scappare tutti: per punizione {A} va a riprenderli e a strigliarli."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il puma si apposta sulla trave: i topi non osano scendere e {A} fa un sonno di dieci ore.",
     "Freddo in cella: il puma si sdraia sui piedi di {A} come una boule dell'acqua calda. Che meraviglia. ¦ Con le fusa incluse."
    ],
    "scappa": [
     "Il puma passa dalla grata sul soffitto, muove la coda in segno di saluto a {A} e sparisce sui tetti."
    ],
    "ferito": [
     "Il puma salta dalla trave sulla pancia di {A} nel cuore della notte: singhiozzo fino all'appello."
    ],
    "male": [
     "Il puma scambia il cappello del guardiano per un topo: {A} deve ripagarlo spazzando le stalle."
    ]
   }
  },
  "Il Giaguaro": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il giaguaro scatta e gli altri sembrano fermi: {A} arriva coi capelli all'indietro.",
     "Convinto di essere invisibile, il giaguaro striscia tra i carri rivali e si porta dietro {A} senza intoppi."
    ],
    "scappa": [
     "Il giaguaro vede una foresta dipinta sul muro, parte a cercare quella vera e saluta {A} con la coda."
    ],
    "ferito": [
     "Al via il giaguaro parte come una fionda: {A} si ritrova col collo indietro, a guardare il cielo. ¦ Partenza col botto."
    ],
    "male": [
     "Il giaguaro si mette in agguato dietro un palo e non riparte più: {A} aspetta invano e va tra il letame."
    ]
   },
   "sotterranei": {
    "ok": [
     "Accucciato sulla soglia, il giaguaro sta immobile: nessuno si avvicina e {A} dorme benissimo.",
     "Sulle gambe di {A} il giaguaro si arrotola e fa da coperta a macchie: all'alba gambe nuove. ¦ Macchie comprese."
    ],
    "scappa": [
     "Il giaguaro aspetta il cambio della guardia, sguscia dalla porta socchiusa e lascia lì {A}."
    ],
    "ferito": [
     "Il giaguaro salta sul cuscino all'improvviso: {A} si alza di scatto e batte la testa sul soffitto."
    ],
    "male": [
     "Il giaguaro si apposta e salta sul capo guardiano: per punizione {A} porta la carriola in stalla."
    ]
   }
  },
  "L'Orca in Vasca": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Spinta sulle rotelle, l'orca sbatte la coda: un'onda lava i rivali e la biga di {A} passa liscia.",
     "L'orca spruzza in faccia al guidatore in testa: quello si asciuga gli occhi e {A} lo sorpassa."
    ],
    "scappa": [
     "La vasca prende la discesa verso il porto: l'orca saluta {A} con uno schizzo e va al mare. ¦ Ferie."
    ],
    "ferito": [
     "In curva la vasca trabocca addosso a {A}: parte un raffreddore da record. ¦ Di quelli da balena."
    ],
    "male": [
     "La vasca perde una ruota e allaga le stalle: indovina chi le asciuga? {A}, con uno straccio."
    ]
   },
   "sotterranei": {
    "ok": [
     "Cella soffocante: l'orca rinfresca {A} con uno spruzzo leggero. Una notte fresca come in riviera.",
     "Con le gambe a pezzi, {A} immerge i piedi nella vasca e l'orca li massaggia col muso: al mattino, gambe nuove. ¦ Spa sotterranea."
    ],
    "scappa": [
     "Sotto le celle passa un canale: l'orca fa un tuffo, saluta {A} con un fischio e nuota via."
    ],
    "ferito": [
     "L'orca sbatte la coda nel sonno: {A} si sveglia in un letto a mollo, con le dita tutte raggrinzite."
    ],
    "male": [
     "L'orca schizza in faccia il carceriere: la punizione per {A} è portare acqua ai cavalli, secchio su secchio."
    ]
   }
  },
  "Lo Squalo in Vasca": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Lo squalo entra in pista con la pinna fuori dalla vasca: i rivali scappano a gambe levate e {A} va avanti.",
     "Un rivale si avvicina troppo, la pinna dello squalo gira in tondo e quello frena: {A} passa. ¦ Basta la pinna."
    ],
    "scappa": [
     "La vasca si ribalta sul canale: lo squalo saluta {A} con la pinna e va verso il mare."
    ],
    "ferito": [
     "La vasca sbanda e lo squalo manda mezza acqua in faccia a {A}: orecchie tappate fino a sera."
    ],
    "male": [
     "La pinna spaventa anche i cavalli di {A}: la biga scappa dentro le stalle, e lì servono braccia. Gara finita."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il guardiano cerca di rubare la coperta, vede la pinna e scappa: {A} dorme al caldo e beato.",
     "Lo squalo nuota in tondo per ore, ipnotico: {A} lo fissa, crolla e dorme come un bambino."
    ],
    "scappa": [
     "Lo squalo trova il tombino che porta al mare, saluta {A} con la pinna e si tuffa."
    ],
    "ferito": [
     "La pinna che gira in tondo fa girare la testa a {A}: mal di mare senza nemmeno il mare."
    ],
    "male": [
     "Lo squalo fa strillare le guardie fin nel palazzo dell'imperatore: {A} si ritrova con la carriola in mano."
    ]
   }
  },
  "Il Dromedario da Corsa": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il dromedario sputa nell'occhio al rivale in testa, poi allunga il passo: {A} arriva tra i primi.",
     "Sole a picco: i cavalli si fermano sfiniti, il dromedario nemmeno sbuffa e tira avanti la biga di {A}."
    ],
    "scappa": [
     "Il dromedario vede un miraggio d'oasi e parte a cercarlo senza biga: {A} resta a salutare la coda."
    ],
    "ferito": [
     "Il dromedario sputa controvento: lo schizzo torna indietro negli occhi di {A}. Che bruciore."
    ],
    "male": [
     "Il dromedario si siede a metà pista con un sospiro: {A} taglia il traguardo dopo tutti e va a spalare. ¦ Sciopero sindacale."
    ]
   },
   "sotterranei": {
    "ok": [
     "Gelo di notte in cella: {A} si appoggia alla gobba del dromedario, che è un termosifone. Che sonno!",
     "In cella manca l'acqua ma il dromedario non ha sete: {A} beve tutto il suo secchio e rifiorisce."
    ],
    "scappa": [
     "Il dromedario si alza, fiuta aria di deserto e passa per la porta di traverso: {A} non lo vede più."
    ],
    "ferito": [
     "Il dromedario russa sputacchiando: {A} dorme con la testa girata per schivare e si sveglia col torcicollo."
    ],
    "male": [
     "Il dromedario sputa sull'elmo del guardiano: a {A} tocca lucidare l'elmo e poi pure le stalle."
    ]
   }
  },
  "Il Lupo Bianco": {
   "tag": "",
   "bighe": {
    "ok": [
     "Zampe felpate: i rivali non sentono arrivare il lupo bianco, e {A} li passa a fianco.",
     "Un ululato in curva: i cavalli rivali si bloccano a orecchie tese e {A} sfila."
    ],
    "scappa": [
     "Spunta la luna dietro le mura: il lupo bianco saluta {A} con un'occhiata e va a ululare sui colli."
    ],
    "ferito": [
     "Il lupo bianco ulula dritto nell'orecchio di {A}, che fino a sera sente solo campane. ¦ Din don, ripetuto."
    ],
    "male": [
     "Il lupo bianco si siede in pista a ululare alla luna di giorno: corsa persa, e {A} va alle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Notte di gelo: il lupo bianco si stende addosso a {A} col suo pelo caldissimo. All'alba, forma perfetta.",
     "Due occhi gialli sulla porta: il lupo bianco veglia zitto, e {A} dorme come in una culla."
    ],
    "scappa": [
     "La luna entra dalla grata, il lupo bianco spinge la porta col muso e {A} lo vede correre via."
    ],
    "ferito": [
     "Tre ululati alla luna, tutti sopra il letto di {A}: notte in bianco e occhiaie."
    ],
    "male": [
     "Il lupo ulula e tutta la prigione risponde: {A} sconta lo schiamazzo col rastrello in mano."
    ]
   }
  },
  "L'Unicorno": {
   "tag": "",
   "bighe": {
    "ok": [
     "L'unicorno fa un arcobaleno con la criniera bagnata: i rivali lo ammirano a bocca aperta e {A} passa.",
     "L'unicorno infila col corno la ruota che scappa, come una ciambella, e la rimette alla biga di {A}. ¦ Meccanico magico."
    ],
    "scappa": [
     "L'unicorno vede un arcobaleno vero oltre le mura, fa un inchino a {A} e ci galoppa sopra."
    ],
    "ferito": [
     "L'unicorno scrolla la criniera in faccia a {A}: solletico e risate fino al mal di pancia."
    ],
    "male": [
     "L'unicorno non vuole sporcarsi gli zoccoli nel fango e torna indietro: {A} finisce a pulirgli la stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "Cella buia: il corno dell'unicorno fa da lumino, e {A} dorme senza più paura delle ombre.",
     "All'alba l'unicorno porta a {A} una ciambella infilata sul corno: colazione a letto, umore al massimo. ¦ Servizio cinque stelle."
    ],
    "scappa": [
     "L'unicorno trova la cella poco elegante, sbuffa glitter e va a cercare un castello. {A} resta a guardare."
    ],
    "ferito": [
     "L'unicorno si gira nel sonno e aggancia col corno la tunica di {A}, che ora ha un finestrino sul sedere."
    ],
    "male": [
     "L'unicorno buca il materasso di tutte le celle: {A} paga il danno cambiando la lettiera ai somari."
    ]
   }
  },
  "Il Mammut": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il mammut occupa tre quarti di pista: nessuno riesce a sorpassare e {A} resta davanti.",
     "Il mammut soffia con la proboscide la polvere in faccia agli inseguitori: {A} va avanti."
    ],
    "scappa": [
     "Il mammut soffre il caldo, vede passare il carro del ghiaccio, gli corre dietro e saluta {A}."
    ],
    "ferito": [
     "Il mammut frena di colpo: {A} finisce nel pelo bollente e ne esce con la faccia rossa come un'aragosta."
    ],
    "male": [
     "Il mammut si sdraia all'ombra del palco e non si alza più: {A} va a rastrellare il fieno."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il mammut ha sempre caldo, e cede a {A} tutte le coperte: notte da principi. ¦ Ha il termostato interno.",
     "Gelo sottoterra: {A} si fa un letto nel pelo del mammut e si sveglia con la schiena nuova."
    ],
    "scappa": [
     "Il mammut sfonda il muro in cerca di un ghiacciaio: {A} sente le zampe allontanarsi nella notte."
    ],
    "ferito": [
     "Il mammut russa con la proboscide nell'orecchio di {A}: tre giorni di fischi nella testa. ¦ Sinfonia in proboscide."
    ],
    "male": [
     "Il mammut ha troppo caldo e abbatte il muro della cella: {A} risarcisce tra il letame."
    ]
   }
  },
  "L'Orso con gli Occhiali": {
   "tag": "",
   "bighe": {
    "ok": [
     "Pista piena di buche: l'orso con gli occhiali le studia da professore e {A} arriva intero.",
     "Il rivale tenta il sorpasso, ma l'orso dagli occhialoni lo fissa serio: quello si blocca, {A} passa."
    ],
    "scappa": [
     "C'è un fico maturo oltre le mura: l'orso con gli occhiali ci si arrampica e lascia {A} giù in pista."
    ],
    "ferito": [
     "L'orso con gli occhiali inchioda per rileggere un cartello: {A} stampa il naso sul bordo della biga."
    ],
    "male": [
     "L'orso con gli occhiali legge il cartello d'arrivo per mezz'ora: gara persa, e {A} finisce a spazzare le stalle. ¦ Studiava l'ortografia."
    ]
   },
   "sotterranei": {
    "ok": [
     "Freddo in cella: l'orso dagli occhiali fa un nido di paglia e ci ficca dentro {A}. Che calduccio.",
     "L'orso con gli occhiali srotola piano un vecchio papiro: quel fruscio culla {A} fino all'alba."
    ],
    "scappa": [
     "Arrampicata fino alla grata, ultimo sguardo serio a {A}, e l'orso con gli occhiali parte per le Ande."
    ],
    "ferito": [
     "Nel sonno l'orso con gli occhiali fa il nido sul braccio di {A}: al mattino il braccio dorme ancora."
    ],
    "male": [
     "Curioso come un professore, l'orso con gli occhiali smonta la porta: {A} la ripaga col forcone tra le mucche."
    ]
   }
  },
  "Il Dinosauro": {
   "tag": "r",
   "bighe": {
    "ok": [
     "I passi del dinosauro fanno tremare la pista: le bighe rivali saltano sul posto e {A} passa.",
     "Il dinosauro prova a grattarsi con le braccine e sbanda: chi stava sorpassando frena e {A} resta avanti."
    ],
    "scappa": [
     "Il dinosauro scorge un museo col ritratto del nonno, corre a salutarlo e lascia {A} a bordo pista."
    ],
    "ferito": [
     "Il dinosauro fa un passo, la biga salta: {A} ricade di sedere e cammina come un anatroccolo. ¦ Passo da terremoto."
    ],
    "male": [
     "Il dinosauro non riesce a tenere le redini con le braccine: la biga si ferma e {A} va tra gli asini."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il dinosauro tenta di rimboccare la coperta a {A} con le braccine corte: che ridere, e che dormita.",
     "Nella cella il dinosauro respira caldo e grande: {A} dorme contro il suo fianco come contro un forno."
    ],
    "scappa": [
     "Il dinosauro vede una felce oltre il muro, ci passa attraverso e se ne va. {A} saluta. ¦ La porta era un'opinione."
    ],
    "ferito": [
     "Il dinosauro fa un passo nel sonno e il letto salta: {A} batte il soffitto e spunta un bernoccolo."
    ],
    "male": [
     "Il dinosauro fa cadere il rancio delle guardie: {A} ora serve la cena ai cavalli."
    ]
   }
  },
  "Lo Yak": {
   "tag": "",
   "bighe": {
    "ok": [
     "Lo yak non vede la curva e la tira dritta: taglia il prato centrale e {A} si trova davanti a tutti. ¦ Il navigatore non serve.",
     "I rivali frustano e gridano, lo yak trotta calmo: loro si incastrano tra loro e {A} ci passa accanto."
    ],
    "scappa": [
     "Lo yak, col pelo sugli occhi, segue una strada che vede solo lui fino ai monti. {A} saluta la coda."
    ],
    "ferito": [
     "Lo yak si scuote in piena corsa: una montagna di pelo copre {A}, che ne esce col prurito."
    ],
    "male": [
     "Lo yak, che non vede niente, entra nelle stalle e si sdraia: gara finita, e {A} resta lì col secchio."
    ]
   },
   "sotterranei": {
    "ok": [
     "Cella gelida: {A} si infila nel pelo dello yak fino al naso e dorme meglio che nel letto di casa. ¦ Materasso, coperta e cuscino.",
     "Lo yak rumina calmissimo per ore: {A} si lascia contagiare, respira piano e al mattino è in gran forma."
    ],
    "scappa": [
     "Lo yak sente l'aria fresca dalla grata, fa due passi ciechi e butta giù il muro. {A} lo vede partire."
    ],
    "ferito": [
     "Lo yak si stende sulla tunica di {A}, che tira e tira per alzarsi: ora la schiena è bloccata."
    ],
    "male": [
     "Lo yak perde pelo tutta la notte e riempie la prigione: per punizione {A} va a spazzare le stalle."
    ]
   }
  },
  "La Giumenta Velocissima": {
   "tag": "",
   "bighe": {
    "ok": [
     "La giumenta velocissima scatta prima del via: i rivali la inseguono e la biga di {A} non la prendono più.",
     "La giumenta fiuta uno zuccherino in fondo alla pista e vola: {A} arriva con i capelli dritti."
    ],
    "scappa": [
     "La giumenta velocissima adocchia un carretto di zucchero che parte, e gli corre dietro. {A} saluta."
    ],
    "ferito": [
     "La giumenta parte prima del via: {A} non fa in tempo a sedersi e perde un sandalo."
    ],
    "male": [
     "La giumenta si ferma a metà per uno zuccherino e non riparte più: {A} la accompagna in stalla e ci resta."
    ]
   },
   "sotterranei": {
    "ok": [
     "La giumenta offre a {A} il suo fianco caldo e un pezzetto di zucchero: si dorme da re. ¦ Zuccherino in omaggio.",
     "All'alba la giumenta sveglia {A} con un soffio sul naso, e insieme fanno due passi: che energia."
    ],
    "scappa": [
     "La giumenta non sopporta di stare ferma, fa un salto oltre il portone e {A} vede solo polvere."
    ],
    "ferito": [
     "La giumenta scalcia nel sonno il secchio, che finisce in testa a {A} e non si sfila più."
    ],
    "male": [
     "La giumenta svuota di notte la dispensa dello zucchero: {A} paga il conto col forcone."
    ]
   }
  },
  "Il Grifone": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il grifone non decide se correre o volare: fa saltelli giganti e la biga di {A} scavalca il groviglio.",
     "Un rivale tenta di sorpassare: il grifone gli lancia uno strillo da aquila, quello si sposta e {A} fila."
    ],
    "scappa": [
     "Il grifone decide finalmente: si vola! Molla le stanghe a {A} e va a farsi un nido sulle Alpi."
    ],
    "ferito": [
     "Il grifone prova a decollare e poi ci ripensa: {A} ricade sulla biga di sedere e ora cammina storto."
    ],
    "male": [
     "Il grifone metà vola e metà corre: la biga gira in tondo, e {A} scende e va a pulire le mangiatoie."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il grifone apre le ali a tetto sopra {A}: gocce e spifferi restano fuori, sonno d'oro.",
     "Il grifone spazza il pavimento con la coda di leone e rifà il giaciglio di {A}: una notte da re."
    ],
    "scappa": [
     "Il grifone non sa se uscire dalla porta o dalla finestra, poi prova il soffitto e lascia {A} lì."
    ],
    "ferito": [
     "Il grifone si liscia le piume tutta la notte: una finisce nel naso di {A} e il solletico non passa."
    ],
    "male": [
     "Il grifone apre le ali e sfonda il soffitto: {A} ripaga il tetto lavando tutti i muli."
    ]
   }
  },
  "Lo Struzzo da Corsa": {
   "tag": "",
   "bighe": {
    "ok": [
     "Lo struzzo parte a razzo, le ruote fumano e la biga di {A} lascia tutti a mangiare sabbia.",
     "Davanti c'è una buca: lo struzzo la scavalca a falcate e {A} passa come su un ponte."
    ],
    "scappa": [
     "Lo struzzo vede una spiaggia tutta sabbia oltre il muro, molla {A} e corre a infilarci la testa."
    ],
    "ferito": [
     "Lo struzzo inchioda per mettere la testa sotto la sabbia: {A} vola e atterra con un ginocchio a ciambella."
    ],
    "male": [
     "Lo struzzo ha infilato la testa nella sabbia in partenza: {A} aspetta, aspetta, poi va alle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Lo struzzo cova tutta la notte i piedi gelati di {A}: al mattino sono caldi come panini.",
     "Lo struzzo depone un uovo enorme: frittata per tutta la cella e {A} si alza con energie da vendere."
    ],
    "scappa": [
     "Un rumore nel buio: lo struzzo scappa a tutta velocità e non si ferma più. {A} trova solo due piume."
    ],
    "ferito": [
     "Lo struzzo, spaventato dal buio, nasconde la testa sotto la tunica di {A}: tunica tutta sformata."
    ],
    "male": [
     "Lo struzzo corre in cerchio tutta la notte e sveglia il guardiano: {A} paga con un anno di stalle."
    ]
   }
  },
  "Il Cammello": {
   "tag": "",
   "bighe": {
    "ok": [
     "Tutti i cavalli hanno sete, il cammello no: avanza tranquillo e {A} li passa uno per uno.",
     "Il rivale si avvicina per spingere: il cammello gli sputa sul naso e {A} passa. ¦ Mira olimpica."
    ],
    "scappa": [
     "Il cammello decide di attraversare il deserto proprio adesso e si incammina. Ciao, {A}."
    ],
    "ferito": [
     "Il cammello si inginocchia per riposare in piena corsa: {A} si fa un capitombolo dalla gobba."
    ],
    "male": [
     "Il cammello si siede in pista per la siesta: {A} intanto va a riempire abbeveratoi nelle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Gola secca a mezzanotte: il cammello offre la sua scorta d'acqua e {A} si sente un fiore.",
     "Il cammello si accuccia e fa da poltrona con schienale: {A} dorme benissimo, gobba inclusa."
    ],
    "scappa": [
     "Il cammello trova la porta aperta sul deserto, sputa un saluto a {A} e va per la sua strada."
    ],
    "ferito": [
     "Il cammello rumina accanto al letto tutta la notte: al mattino {A} mastica a vuoto e non smette."
    ],
    "male": [
     "Il cammello sputa sul registro del guardiano: {A} passa al turno di secchio e spugna."
    ]
   }
  },
  "Il Cinghialetto": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il cinghialetto corre tra le ruote rivali grugnendo: i guidatori alzano i piedi, {A} scatta.",
     "Il cinghialetto fiuta un panino caldo oltre il traguardo e corre a più non posso: {A} passa."
    ],
    "scappa": [
     "Il cinghialetto segue per chilometri un carretto di ghiande che lascia l'arena. Ciao, {A}."
    ],
    "ferito": [
     "Il cinghialetto si infila tra i piedi di {A} sulla biga: capitombolo col naso in giù."
    ],
    "male": [
     "Il cinghialetto fiuta il pranzo di un ambulante e si porta la biga là: {A} chiude tra i secchi."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il cinghialetto trova il pranzo nascosto dalle guardie: {A} divide la cena e dorme benissimo.",
     "Il cinghialetto si raggomitola nella piega del braccio di {A}: tanta tenerezza e stanchezza via."
    ],
    "scappa": [
     "Il cinghialetto segue l'odore di minestra fino in cucina e ci resta come aiuto. Ciao, {A}."
    ],
    "ferito": [
     "Il cinghialetto russa e scalcia tutta la notte sulla pancia di {A}: sobbalzi a ripetizione."
    ],
    "male": [
     "Il cinghialetto mangia la zuppa del guardiano: a {A} tocca ripagare con la pala."
    ]
   }
  },
  "L'Asino Testardo": {
   "tag": "",
   "bighe": {
    "ok": [
     "Tutti si ribaltano alla curva. L'asino si era fermato a pensarci: poi passa calmo e {A} è in testa.",
     "L'asino parte quando gli pare, cioè al momento giusto: i rivali sono già sfiniti e {A} li supera."
    ],
    "scappa": [
     "L'asino trova un prato all'ombra, ci si corica e chiede il congedo. {A} continua a piedi. ¦ Coi suoi tempi."
    ],
    "ferito": [
     "L'asino si siede di colpo: {A} vola oltre le orecchie e si rialza con la tunica a brandelli."
    ],
    "male": [
     "Al via l'asino non si muove. Dopo un'ora, {A} smonta e va a spalare letame in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "L'asino si piazza davanti alla porta e non si smuove: nessuna guardia sveglia {A}, che dorme di lusso.",
     "Nel buio l'asino raglia al momento sbagliato, poi si corica di fianco a {A}: un fornelletto peloso."
    ],
    "scappa": [
     "L'asino decide che è ora di andare: {A} tira, spinge, supplica, e lui se ne va con le carote."
    ],
    "ferito": [
     "L'asino raglia ogni volta che {A} chiude gli occhi: stamattina c'è il tic all'occhio."
    ],
    "male": [
     "L'asino mangia il registro delle guardie e non lo molla: {A} va a risarcire spalando le stalle."
    ]
   }
  },
  "L'Oca da Guardia": {
   "tag": "r",
   "bighe": {
    "ok": [
     "L'oca starnazza all'imbroglio del rivale: l'arbitro lo ferma e {A} passa in testa.",
     "Il cavallo rivale si avvicina troppo: l'oca gli becca la coda, lui scatta altrove e {A} fila."
    ],
    "scappa": [
     "Sul Campidoglio cercano un'oca di guardia con esperienza: la nostra accetta e saluta {A}."
    ],
    "ferito": [
     "L'oca becca il mantello di {A} mentre corre: la tunica finisce corta come un gonnellino."
    ],
    "male": [
     "L'oca salta dalla biga per litigare con un piccione: {A} va a cercarla e finisce a raccogliere fieno."
    ]
   },
   "sotterranei": {
    "ok": [
     "Passi sospetti nel buio: l'oca starnazza, i ladri scappano e {A} dorme come in cassaforte.",
     "L'oca si accomoda sul pancino di {A} e cova: il mal di pancia sparisce nel giro di un'ora."
    ],
    "scappa": [
     "L'oca va di ronda in cucina, trova il pane e ci si stabilisce. Dalla grata, {A} saluta."
    ],
    "ferito": [
     "L'oca starnazza alle tre per un'ombra: {A} sbatte la testa sul soffitto, bernoccolo."
    ],
    "male": [
     "L'oca sveglia tutta Roma e il guardiano: {A} paga il disturbo tra mangiatoie e letame."
    ]
   }
  },
  "La Volpe": {
   "tag": "",
   "bighe": {
    "ok": [
     "La volpe conosce un passaggio dietro le tende degli ambulanti: {A} sbuca davanti a tutti.",
     "La volpe si finge ferma in pista, i rivali frenano per soccorrerla, poi lei salta su. {A} va."
    ],
    "scappa": [
     "La volpe scopre che a palazzo cercano una guardia per il pollaio. Si candida subito e saluta {A}."
    ],
    "ferito": [
     "La scorciatoia della volpe passa in mezzo alle ortiche: {A} si gratta fino a sera."
    ],
    "male": [
     "La volpe conosce la scorciatoia migliore: porta dritta alle stalle, dove {A} resta col forcone."
    ]
   },
   "sotterranei": {
    "ok": [
     "La volpe fa vedere a {A} dove le guardie tengono i cuscini buoni: notte da sogno.",
     "La volpe racconta di galline astute e furbizie varie: {A} si distrae e il male passa."
    ],
    "scappa": [
     "La volpe trova l'uscita segreta, ci si infila e si guarda bene dal dirlo a {A}."
    ],
    "ferito": [
     "La volpe si acciambella sulla faccia di {A} con la coda: pelo in bocca e starnuti."
    ],
    "male": [
     "La volpe imbroglia il guardiano in tre mosse, lui la scopre e {A} finisce con la ramazza."
    ]
   }
  },
  "Il Babbuino": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Il babbuino ruba il cappello al guidatore in testa: quello si volta a protestare e {A} lo infila a destra.",
     "Il babbuino imita {A} che tiene le redini: in due le tirano meglio e la biga fila dritta."
    ],
    "scappa": [
     "Il babbuino salta sulla biga di una signora col cappello di frutta e se ne va con lei. {A} non protesta."
    ],
    "ferito": [
     "Il babbuino si siede sull'elmo di {A} e lo spinge fino al naso: ora non viene più via."
    ],
    "male": [
     "Il babbuino prende la frusta e fa il cocchiere al contrario: la biga di {A} va in retromarcia in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il babbuino spulcia con cura la testa di {A}: mai stato tanto rilassante, tutta la tensione via.",
     "Nella cella triste il babbuino imita il guardiano: {A} ride così tanto che il mal di pancia passa."
    ],
    "scappa": [
     "Il babbuino ruba il mazzo di chiavi, saluta {A} imitando il suo modo di salutare e sparisce."
    ],
    "ferito": [
     "Il babbuino imita {A} che russa, ma molto più forte: stanotte niente sonno, solo sbadigli."
    ],
    "male": [
     "Il babbuino nasconde i sandali del guardiano sotto il cuscino di {A}: punizione, stalle e secchio."
    ]
   }
  },
  "Il Montone": {
   "tag": "",
   "bighe": {
    "ok": [
     "Un cancello si chiude davanti: il montone prende la rincorsa, lo sfonda e {A} passa.",
     "Il rivale taglia la strada: il montone lo sfiora con una testata d'avviso e {A} recupera."
    ],
    "scappa": [
     "Il montone trova una porta che regge al primo colpo: deve batterla a ogni costo. Addio, {A}."
    ],
    "ferito": [
     "Il montone fa marcia indietro per la rincorsa: {A} cade sul fondo della biga, col bernoccolo."
    ],
    "male": [
     "Il montone sfonda il muro anziché girare: {A} resta tra le macerie, poi col forcone in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "La porta del bagno caldo è chiusa: il montone la apre a testate e {A} si gode un bagno.",
     "Il montone si fa usare da cuscino tra i riccioli di lana: {A} dorme profondamente e sta benone."
    ],
    "scappa": [
     "Il montone parte a testate contro tutte le porte, fino all'uscita. {A} applaude da lontano."
    ],
    "ferito": [
     "Il montone fa la testata della buonanotte: ora {A} ha due bernoccoli gemelli."
    ],
    "male": [
     "Il montone sfonda la porta del guardiano mentre si cambia: {A} finisce a strigliare muli."
    ]
   }
  },
  "Il Cane da Pastore": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il cane da pastore raduna le bighe rivali in un angolo, come pecore, e lascia passare {A}.",
     "Un latrato e i cavalli rivali si rimettono in fila dietro a {A}: il cane da pastore è soddisfatto."
    ],
    "scappa": [
     "Il cane da pastore sente un belato in lontananza: il dovere chiama. {A} saluta."
    ],
    "ferito": [
     "Il cane da pastore raduna pure {A}, a musate sulle caviglie: si zoppica fino a sera."
    ],
    "male": [
     "A fine giro il cane da pastore porta {A} e la biga nel recinto delle stalle e chiude il cancello."
    ]
   },
   "sotterranei": {
    "ok": [
     "Topi e rumori finiscono tutti in un angolo lontano: col cane da pastore {A} dorme a meraviglia.",
     "Il cane da pastore rimbocca le coperte a {A} due volte col muso: sonno d'oro."
    ],
    "scappa": [
     "Un gregge di galeotti senza guida: il cane da pastore va a organizzarli. Ciao, {A}."
    ],
    "ferito": [
     "Il cane da pastore spinge {A} contro il muro per radunare il gregge: al mattino il naso è schiacciato."
    ],
    "male": [
     "Il cane da pastore raduna le guardie nella cella: per {A} è subito punizione in stalla."
    ]
   }
  },
  "Il Pavone": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Il pavone apre la ruota sul retro della biga: i rivali restano a fissarla e {A} scappa via.",
     "Il pavone fa da vela: ruota aperta, vento in poppa e la biga di {A} vola oltre il traguardo."
    ],
    "scappa": [
     "Il pavone riceve un applauso, scende dalla biga e va a posare per i mosaici. {A} continua senza."
    ],
    "ferito": [
     "Il pavone apre la ruota davanti agli occhi di {A}: un tuffo nella sabbia, sabbia anche nelle orecchie."
    ],
    "male": [
     "Il pavone pretende di sfilare piano per farsi guardare: {A} arriva a notte fonda, direzione stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il pavone fa la ruota nel buio come un paravento: niente spifferi, {A} dorme al calduccio.",
     "Il pavone si mette a sfilare in cella: la scena è così buffa che {A} si scorda tutti i dolori."
    ],
    "scappa": [
     "Il pavone non sopporta i sotterranei senza specchi: sbuffa, lascia una penna a {A} e se ne va."
    ],
    "ferito": [
     "Il pavone grida alle tre di notte per farsi ammirare: {A} si sveglia con un singhiozzo ostinato."
    ],
    "male": [
     "Il pavone apre la ruota e spegne tutte le torce: {A}, che doveva sorvegliarle, va alle stalle."
    ]
   }
  },
  "Il Gufo": {
   "tag": "",
   "bighe": {
    "ok": [
     "Nube di polvere nera: il gufo ci vede benissimo e indica la strada, {A} esce in testa.",
     "Il gufo gira la testa all'indietro, avvisa in tempo del sorpasso e {A} chiude il varco."
    ],
    "scappa": [
     "È mezzogiorno: il gufo sbadiglia, saluta {A} con un occhio e se ne va a dormire in un campanile."
    ],
    "ferito": [
     "Il gufo si addormenta appollaiato sul naso di {A}: corsa alla cieca e una gomitata al palo."
    ],
    "male": [
     "Di giorno il gufo dorme e la biga resta ferma: {A} finisce a rastrellare letame in attesa della notte."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il gufo legge a {A} le scritte sui muri nel buio: barzellette antiche, risate e malanni via.",
     "Il gufo fa la veglia mentre {A} dorme: nessun rumore passa e la mattina va tutto a meraviglia."
    ],
    "scappa": [
     "Il gufo trova la finestrella sul cielo stellato, fa uh-uh a {A} e se ne va a caccia per conto suo."
    ],
    "ferito": [
     "Il gufo sussurra «uh-uh» ogni minuto: {A} si sveglia con gli occhi tondi anche di giorno."
    ],
    "male": [
     "Il gufo fissa {A} negli occhi tutta la notte: ipnosi, appello saltato e turno di stalla."
    ]
   }
  },
  "La Giraffa": {
   "tag": "",
   "bighe": {
    "ok": [
     "La giraffa vede la curva sopra le teste di tutti: {A} frena in tempo, gli altri sbandano.",
     "Arrivo serrato: la giraffa allunga il collo oltre il filo e la biga di {A} è davanti."
    ],
    "scappa": [
     "La giraffa scorge una palma altissima fuori dall'arena e ci si trasferisce. Addio, {A}."
    ],
    "ferito": [
     "L'arco d'ingresso è basso per la giraffa: la biga si blocca e {A} fa la capriola."
    ],
    "male": [
     "La giraffa non passa sotto l'arco, né piegata né in ginocchio: {A} va a spalare tra i muli."
    ]
   },
   "sotterranei": {
    "ok": [
     "La giraffa fa da attaccapanni in alto: la tunica di {A} si asciuga e il sonno è perfetto.",
     "La giraffa dalla grata porta a {A} foglie fresche e un soffio d'aria: notte beata."
    ],
    "scappa": [
     "La giraffa infila il collo dal lucernario, vede il panorama e decide di seguirlo. {A} saluta."
    ],
    "ferito": [
     "La giraffa appoggia il collo su {A} per dormire: al mattino la spalla è indolenzita."
    ],
    "male": [
     "La giraffa infila la testa nella stanza del guardiano e lo sveglia: {A} paga col rastrello."
    ]
   }
  },
  "Il Lama": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il guidatore accanto fa lo spiritoso: il lama gli sputa sugli occhi con mira perfetta e {A} allunga.",
     "Il lama guarda il rivale con tale disprezzo che quello rallenta per giustificarsi. {A} passa."
    ],
    "scappa": [
     "Una ruota rivale sfiora il lama: lui se la lega al dito e torna sui monti senza salutare {A}."
    ],
    "ferito": [
     "Il lama sputa controvento: {A} si prende tutto in faccia e un occhio non si riapre fino a sera."
    ],
    "male": [
     "Il lama si offende alla partenza e volta il didietro al traguardo: {A} finisce a pulire le stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Un ratto si avvicina al pagliericcio: il lama sputa una volta, quello non torna più. {A} dorme.",
     "Il lama offre a {A} il suo fianco lanoso e uno sguardo di sopportazione: il mal di schiena sparisce."
    ],
    "scappa": [
     "Il lama non sopporta la paglia umida: guarda {A} con sdegno e se ne va a diventare un maglione."
    ],
    "ferito": [
     "Il lama si offende perché {A} russa e sputa a tradimento: al mattino i capelli sono incollati."
    ],
    "male": [
     "Il lama sputa sul capoguardia che passa: la colpa è di chi l'ha portato, {A} va alle stalle."
    ]
   }
  },
  "Il Bufalo da Latte": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il bufalo lascia una scia di latte sulla pista: le bighe rivali scivolano, {A} passa piano.",
     "Caduta di massa alla curva: il bufalo, ultimo e lentissimo, arriva e porta {A} oltre tutti."
    ],
    "scappa": [
     "Un caseificio offre al bufalo vitto e alloggio a tempo indeterminato: firma, e {A} resta a piedi."
    ],
    "ferito": [
     "Il bufalo scuote la coda in faccia a {A} a ogni curva: occhio lacrimante fino a sera."
    ],
    "male": [
     "Il bufalo si ferma a metà pista a fare la mozzarella: {A} finisce alla stalla, a mungere."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il bufalo prepara una mozzarella fresca per cena: {A} mangia, ride e torna in perfetta forma.",
     "Il bufalo offre a {A} una tazza di latte caldo col miele: sonno filato e acciacchi spariti."
    ],
    "scappa": [
     "Il bufalo sente l'odore di un pascolo umido, si alza piano, saluta {A} e se ne va con calma."
    ],
    "ferito": [
     "Il bufalo si siede sulla tunica di {A} e non si muove più: al mattino si esce in mutandoni."
    ],
    "male": [
     "Il bufalo allaga la cella di latte: {A} resta ad asciugare e poi passa ai secchi della stalla."
    ]
   }
  },
  "Il Pellicano": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il pellicano sorvola e scarica nel carro del rivale il pranzo di dieci: lui si ferma a mangiare, {A} no.",
     "Il pellicano raccoglie la sabbia nel becco e la rovescia sulla pista dietro: rivali fermi, {A} via."
    ],
    "scappa": [
     "Il pellicano trova il mercato del pesce e si fa assumere come borsa della spesa. Ciao, {A}."
    ],
    "ferito": [
     "Il pellicano infila l'elmo di {A} nel becco insieme alla testa: si corre al buio."
    ],
    "male": [
     "Il pellicano mette la frusta nel becco e la ingoia per sbaglio: {A} passa tra mangiatoie e fieno."
    ]
   },
   "sotterranei": {
    "ok": [
     "Dal becco il pellicano tira fuori la cena per due: pane, fichi e buonumore per {A}.",
     "Il pellicano offre il suo becco capiente come bacinella calda: {A} fa il pediluvio e sta benissimo."
    ],
    "scappa": [
     "Il pellicano sente odore di sardine, vola dalla grata e non si volta. {A} resta a bocca aperta."
    ],
    "ferito": [
     "Il pellicano sgocciola acqua di mare dal becco sul pagliericcio: {A} si sveglia col raffreddore."
    ],
    "male": [
     "Il pellicano ingoia il mazzo delle chiavi del guardiano: la colpa va a {A}, che pulisce le stalle."
    ]
   }
  },
  "Il Bulldog": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il bulldog addenta l'asse della biga rivale e non molla: quello gira in tondo e {A} se ne va.",
     "Il bulldog tiene le redini tra i denti con la forza di dieci: in curva la biga di {A} non sbanda."
    ],
    "scappa": [
     "Il bulldog addenta un salame lanciato dagli spalti, segue il salame e saluta {A} con la coda."
    ],
    "ferito": [
     "Il bulldog morde il mantello di {A} e non lo molla più: si corre col cane appeso e il collo tirato."
    ],
    "male": [
     "Via! Il bulldog si addormenta russando sul timone e la biga non parte: {A} va a lavare secchi in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il bulldog russa come un tamburo: le paure della notte non si sentono più e {A} dorme di gusto.",
     "Il bulldog chiude la porta coi denti e non la molla: nemmeno uno spiffero arriva a {A}."
    ],
    "scappa": [
     "Il bulldog morde la fune del montacarichi e sale su con la fune in bocca. {A} lo vede sparire."
    ],
    "ferito": [
     "Il bulldog si siede sul petto di {A} e russa: al mattino restano il fiatone e una tunica stropicciata."
    ],
    "male": [
     "Il bulldog si è mangiato il timbro del capo guardiano: {A} paga con un turno eterno alle stalle."
    ]
   }
  },
  "La Zebra": {
   "tag": "",
   "bighe": {
    "ok": [
     "La zebra corre a zig zag: i rivali si perdono a seguire le righe e {A} li passa.",
     "I rivali scambiano la zebra per un cancello a sbarre, inchiodano di botto e la biga di {A} sfila."
    ],
    "scappa": [
     "La zebra vede una staccionata a righe, si convince che è la mamma e resta lì. Ciao, {A}."
    ],
    "ferito": [
     "La zebra si offende perché la chiamano cavallo e sgroppa: {A} perde un sandalo nella sabbia."
    ],
    "male": [
     "La zebra si ferma a contarsi le righe: ci mette un'ora. {A} intanto va a ripulire le mangiatoie."
    ]
   },
   "sotterranei": {
    "ok": [
     "Contare le righe della zebra è meglio di contare le pecore: {A} crolla alla dodicesima.",
     "La zebra si sdraia e le righe al buio sembrano un massaggio per gli occhi: {A} sta a meraviglia."
    ],
    "scappa": [
     "La zebra confonde le guardie con le righe, passa la porta e sparisce. {A} non ha visto niente."
    ],
    "ferito": [
     "La zebra dorme di traverso su {A} e al mattino ha lasciato le righe sulla guancia."
    ],
    "male": [
     "Le guardie credono che sotto la coperta ci sia la zebra: in stalla ci portano {A}, con un secchio."
    ]
   }
  },
  "Il Tacchino Gonfio": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Il tacchino si gonfia e si crede un'aquila: i cavalli rivali, per prudenza, si scansano. {A} va.",
     "Il tacchino sbatte le ali per decollare: non decolla, ma la spinta porta {A} avanti."
    ],
    "scappa": [
     "Il tacchino si lancia dalla biga per volare come un'aquila, atterra in un orto e ci resta. Ciao, {A}."
    ],
    "ferito": [
     "Il tacchino gonfia il petto in faccia a {A}: si corre alla cieca tra le penne."
    ],
    "male": [
     "Il tacchino insiste a volare invece di correre: la biga resta ferma e {A} va a rastrellare."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il tacchino gonfio fa da cuscino a molle: {A} dorme profondamente e sta una meraviglia.",
     "Il tacchino racconta le sue imprese da aquila: {A} ride così tanto che il mal di schiena passa."
    ],
    "scappa": [
     "Il tacchino decide che è ora di migrare come le aquile, sale le scale e sparisce. Ciao, {A}."
    ],
    "ferito": [
     "Il tacchino fa glu glu nell'orecchio di {A} fino all'alba: occhiaie a mezza faccia."
    ],
    "male": [
     "Il tacchino si crede aquila, plana sulla testa del guardiano: per {A} c'è la pala."
    ]
   }
  },
  "La Lontra": {
   "tag": "",
   "bighe": {
    "ok": [
     "La lontra lancia il suo sasso preferito nel mozzo rivale: ruota bloccata, {A} passa. Poi lo riprende.",
     "La lontra unge i mozzi con la pancia: le ruote di {A} girano così lisce che nessuno sta dietro."
    ],
    "scappa": [
     "La lontra vede una fontana, saluta stringendo la mano a {A} e ci si tuffa a tempo pieno."
    ],
    "ferito": [
     "La lontra si aggrappa alla mano di {A} in piena curva: resta il polso slogato a forma di zampa."
    ],
    "male": [
     "La lontra scivola giù dalla biga: {A} si ferma a cercarla, gli altri se ne vanno e restano le stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "La lontra tiene la mano a {A} tutta la notte: nessun brutto sogno, sveglia col sorriso.",
     "La lontra porta a {A} il suo sasso preferito: caldo di pancia, va benissimo sul mal di schiena."
    ],
    "scappa": [
     "La lontra scopre il canale di scolo, si mette a pancia in su, saluta {A} con la zampa e parte."
    ],
    "ferito": [
     "La lontra fa il bagno nella brocca e inonda il pagliericcio: {A} si sveglia con un bel raffreddore."
    ],
    "male": [
     "La lontra apre le noci col sasso sulla porta del guardiano: la multa per {A} è pulire le stalle."
    ]
   }
  },
  "Il Pony": {
   "tag": "",
   "bighe": {
    "ok": [
     "Un cavallo gigante ride del pony: il pony gli passa sotto la pancia e {A} è già avanti.",
     "Il pony non accetta di essere secondo: trotta a mille sulle zampette e trascina {A} in testa."
    ],
    "scappa": [
     "Qualcuno chiama il pony «carino»: offesissimo, se ne va sbattendo la coda. Niente saluti a {A}."
    ],
    "ferito": [
     "Il pony punta i piedi per orgoglio: {A} vola oltre il bordo, col naso nella sabbia."
    ],
    "male": [
     "Il pony pretende le treccine prima di correre: {A} ne fa quaranta, e intanto gli altri hanno finito."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il pony si fa fare le treccine in criniera e {A} si rilassa tanto da dormire fino all'alba.",
     "Il pony, piccolo com'è, sta sul letto accanto ai piedi: {A} li ha caldi e sta benissimo."
    ],
    "scappa": [
     "Il pony scopre che la porta gli arriva al garrese, la passa sotto a testa alta e saluta {A}."
    ],
    "ferito": [
     "Il pony pretende il letto e {A} finisce a dormire per terra: schiena a forma di sasso."
    ],
    "male": [
     "Il pony si offende per la paglia scadente: {A} va a cercarne di migliore in stalla, e ci resta."
    ]
   }
  },
  "Il Tasso": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il tasso brontola, scava una buchetta proprio dove passano i rivali e {A} va dritto in testa.",
     "Brontolii dal fondo: il tasso spaventa i cavalli rivali, che si fanno da parte. {A} passa."
    ],
    "scappa": [
     "Il tasso scava una galleria sotto la pista, ci entra, brontola e non riemerge. Ciao, {A}."
    ],
    "ferito": [
     "Il tasso brontola e scava nel fondo della biga: {A} finisce con un piede nel buco."
    ],
    "male": [
     "La biga di {A} sprofonda nella buca del tasso e riemerge direttamente nelle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il tasso scava un nido caldo sotto il pavimento: {A} ci dorme come in una tana e sta benone.",
     "Il tasso brontola contro i rumori del corridoio finché tacciono: {A} dorme a meraviglia."
    ],
    "scappa": [
     "Il tasso brontola che qui c'è troppa gente, prende le sue cose e va nel bosco. {A} fa ciao."
    ],
    "ferito": [
     "Il tasso brontola nel sonno per ore: {A} si sveglia con un tic al sopracciglio."
    ],
    "male": [
     "Il tasso scava dritto nella cella del capo guardiano: per {A} si aprono le porte delle stalle."
    ]
   }
  },
  "Il Gatto Selvatico": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il gatto selvatico salta sulla biga avanti, graffia le redini e torna a fare le fusa da {A}.",
     "Il gatto soffia ai cavalli che affiancano: quelli si scansano di scatto e {A} passa al centro."
    ],
    "scappa": [
     "Il gatto vede un uccellino sugli spalti, balza in tribuna e dice addio a {A} con la coda."
    ],
    "ferito": [
     "Il gatto si spaventa del rumore e si arrampica sulla testa di {A}: capelli da porcospino."
    ],
    "male": [
     "Il gatto si fa le unghie sulle redini e le spezza: la biga se ne va da sola e {A} finisce alle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Un graffio di prova, poi fusa a non finire: il gatto si stende sul petto di {A} e passa il malumore.",
     "Il gatto spaventa i topi a uno a uno: la cella è tutta per {A}, che dorme alla grande."
    ],
    "scappa": [
     "Il gatto si sente rinchiuso, lancia un'ultima carezza a {A} con l'artiglio e sparisce dalle sbarre."
    ],
    "ferito": [
     "Il gatto fa la pasta con le unghie sulla schiena di {A} tutta la notte: al mattino che prurito."
    ],
    "male": [
     "Il gatto ha fatto a strisce la tunica del capo: a {A} tocca ripagarla pulendo le stalle. ¦ A lungo."
    ]
   }
  },
  "Il Corvo Parlante": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Il corvo grida al rivale un pettegolezzo sulla sua biga: lui si volta a controllare e {A} lo supera.",
     "«Frena!» grida il corvo con la voce del capo avversario: la biga di quello inchioda, {A} no."
    ],
    "scappa": [
     "Il corvo scopre che al mercato pagano per i pettegolezzi, apre bottega e saluta {A}."
    ],
    "ferito": [
     "Il corvo urla «destra!» a caso: {A} sterza, sbatte il gomito e ora non lo stende più."
    ],
    "male": [
     "Il corvo grida che {A} ha barato: nessuno controlla, e arriva subito la pala della stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il corvo racconta i pettegolezzi di tutte le celle: {A} ride, dimentica i dolori e dorme.",
     "Il corvo ripete a {A} le parole gentili della nonna: un magone, poi una dormita di quelle buone."
    ],
    "scappa": [
     "Il corvo ripete «guardia, apri» così bene che la porta si apre: esce e non si volta per {A}."
    ],
    "ferito": [
     "Il corvo imita il russare di {A} fino all'alba: mal di testa e figuraccia."
    ],
    "male": [
     "Il corvo spiffera al guardiano cosa {A} pensa dei suoi baffi: punizione, stalle e spazzolone."
    ]
   }
  },
  "La Foca": {
   "tag": "",
   "bighe": {
    "ok": [
     "La foca lancia l'elmo dal naso sulla ruota rivale: quella si inceppa e {A} passa.",
     "La foca tiene la frusta sul naso e la passa a {A} proprio nel momento del sorpasso. ¦ Stile."
    ],
    "scappa": [
     "La foca vede un numero da circo itinerante, batte le pinne e si arruola. {A} saluta."
    ],
    "ferito": [
     "La foca lascia cadere l'elmo dal naso sulla testa di {A}: orecchie schiacciate."
    ],
    "male": [
     "La foca si mette a fare l'equilibrista a metà corsa: {A} passa al giro dei secchi nelle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "La foca fa l'equilibrista con l'elmo delle guardie: {A} applaude, ride e poi dorme di gusto.",
     "La foca fa da cuscino liscio e fresco: {A} non ha mai dormito così comodamente."
    ],
    "scappa": [
     "La foca annusa il fiume, scivola per le scale e saluta {A} dall'ultimo gradino."
    ],
    "ferito": [
     "La foca applaude con le pinne a ogni russata di {A}: notte in bianco."
    ],
    "male": [
     "La foca usa il cappello del guardiano come palla: il conto va a {A}, che pulisce le stalle."
    ]
   }
  },
  "Il Cervo": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il cervo passa tra due bighe con un colpo di palco: restano impigliate tra loro e {A} le saluta.",
     "Il cervo salta un carro rovesciato con eleganza e {A} atterra dall'altra parte senza un granello."
    ],
    "scappa": [
     "Il cervo scambia gli stendardi per un bosco, ci si infila e non ne esce più: {A} continua a piedi."
    ],
    "ferito": [
     "Sulle corna del cervo si impiglia la tunica di {A}: la corsa finisce con mezza tunica al vento."
    ],
    "male": [
     "Il cervo cammina impettito per farsi ammirare il palco: la biga di {A} è in coda, poi le stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il cervo offre le corna da attaccapanni: tunica asciutta al mattino e {A} si sveglia di lusso.",
     "Il cervo appoggia il musone sulle ginocchia di {A}: tanta calma che il mal di testa svanisce."
    ],
    "scappa": [
     "All'alba il cervo sente un richiamo dal bosco, fa un inchino a {A} e se ne va elegantissimo."
    ],
    "ferito": [
     "Il cervo si gratta le corna contro il letto: {A} rotola giù e adesso cammina un po' storto."
    ],
    "male": [
     "Il cervo incastra le corna nella porta: {A} salta l'appello e va a spalare in stalla."
    ]
   }
  },
  "Il Bracco da Caccia": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il bracco fiuta la scorciatoia giusta dietro un tendone: {A} rientra in pista davanti a tutti.",
     "C'è un salame sotto il traguardo: il bracco corre a muso basso e la biga di {A} passa in testa."
    ],
    "scappa": [
     "Il bracco fiuta un arrosto in una villa a tre miglia, parte col naso e non si gira per {A}."
    ],
    "ferito": [
     "Il bracco trascina la biga dietro un odore: {A} finisce in un banco di cipolle, occhi lucidi."
    ],
    "male": [
     "Il bracco sente odore di salsiccia e cambia strada: la biga di {A} vince, ma alla sagra del paese."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il bracco trova la cena nascosta dalle guardie: {A} mangia a sazietà e dorme come in un palazzo.",
     "Il bracco fiuta un acciacco e mette il muso caldo proprio lì: al mattino è sparito. {A} ringrazia."
    ],
    "scappa": [
     "Dalla porta arriva odore di bosco: il bracco la infila e sparisce. A {A} resta un latrato."
    ],
    "ferito": [
     "Il bracco fiuta tutta la notte i calzari di {A}: naso umido sui piedi, sonno a zero."
    ],
    "male": [
     "Il bracco scova il formaggio segreto del capo guardiano: {A} paga con badile e letame."
    ]
   }
  },
  "La Scimmietta col Gilet": {
   "tag": "",
   "bighe": {
    "ok": [
     "La scimmietta chiede monete agli spalti e le sparge in pista: i rivali si chinano, {A} no.",
     "La scimmietta col gilet apre il lucchetto del cancello laterale: {A} taglia e sbuca davanti."
    ],
    "scappa": [
     "La scimmietta incassa tante monete da comprarsi una villa: saluta {A} col gilet nuovo."
    ],
    "ferito": [
     "La scimmietta chiede monete anche a {A} e tira la tunica finché si strappa."
    ],
    "male": [
     "La scimmietta smonta col grimaldello il perno della ruota: {A} finisce la corsa in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "La scimmietta apre il lucchetto della dispensa: {A} fa uno spuntino di mezzanotte e sta benissimo.",
     "La scimmietta spulcia {A} con dolcezza e il fastidio della giornata sparisce."
    ],
    "scappa": [
     "La scimmietta apre il lucchetto della porta, saluta {A} col cappellino e va a chiedere monete fuori."
    ],
    "ferito": [
     "La scimmietta conta le monete nell'orecchio di {A} fino all'alba: si conta anche di giorno."
    ],
    "male": [
     "La scimmietta chiede monete al guardiano addormentato: per {A} scatta la punizione col forcone."
    ]
   }
  },
  "Il Porcospino": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il porcospino si arrotola e rotola in pista: i rivali lo schivano di botto e {A} li infila tutti.",
     "Un rivale salta sulla biga di {A}, si siede sul porcospino e scende di corsa urlando."
    ],
    "scappa": [
     "Il porcospino rotola via a palla fino ai giardini e ci resta, in pensione. {A} agita la mano."
    ],
    "ferito": [
     "In curva {A} si siede un attimo sul porcospino: adesso cammina a gambe larghe."
    ],
    "male": [
     "Il porcospino rotola sotto la ruota di {A}: ruota sgonfia, corsa finita, stalle in attesa."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il porcospino passeggia sulla schiena di {A}: agopuntura gratis, ogni dolore sparito.",
     "Il porcospino difende il pagliericcio: chi prova a rubarlo si punge e {A} dorme come un sasso."
    ],
    "scappa": [
     "Il porcospino si appisola in un cesto di paglia e parte col carretto per la campagna. Addio, {A}."
    ],
    "ferito": [
     "Nel buio {A} calpesta il porcospino a piedi nudi: al mattino ogni passo è un saltello."
    ],
    "male": [
     "Il porcospino si è infilato negli stivali del guardiano: {A} paga con la pala alle stalle."
    ]
   }
  },
  "La Capra di Montagna": {
   "tag": "",
   "bighe": {
    "ok": [
     "La capra salta sul carro rivale, gli mangia le redini e torna: la biga di {A} passa avanti.",
     "Pista interrotta da un muretto: la capra lo scala e tira su la biga di {A} come niente."
    ],
    "scappa": [
     "In cima alla colonna più alta si sta benissimo: la capra ci sale e saluta {A} da lassù."
    ],
    "ferito": [
     "Merenda in corsa: la capra si mangia la cintura di {A}, tunica al vento e mutandoni in vista."
    ],
    "male": [
     "La capra mangia il freno, le ruote e il regolamento: {A} finisce fuori, a rastrellare paglia."
    ]
   },
   "sotterranei": {
    "ok": [
     "La capra bruca il muschio che faceva starnutire: aria pulita e {A} dorme a meraviglia.",
     "La capra sale sulla schiena di {A} e passeggia piano: un massaggio di montagna, tutto sciolto."
    ],
    "scappa": [
     "La capra si arrampica su per il camino, esce dal tetto e saluta {A} con un belato."
    ],
    "ferito": [
     "La capra si mangia il sandalo sinistro di {A}: al mattino si cammina a zoppetto."
    ],
    "male": [
     "La capra divora l'elenco degli appelli: il guardiano dà la colpa a {A}, che pulisce le stalle."
    ]
   }
  },
  "Il Fenicottero": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il fenicottero si mette in posa su una zampa: il rivale si chiede come fa, sbanda e {A} passa.",
     "Il fenicottero usa la zampa lunga come remo nella sabbia: la biga di {A} scatta in avanti."
    ],
    "scappa": [
     "Il fenicottero vede un laghetto rosa di petali e ci atterra, in piedi su una zampa. Ciao, {A}."
    ],
    "ferito": [
     "Il fenicottero sceglie il piede di {A} per dormirci su: piede in formicolio."
    ],
    "male": [
     "Il fenicottero chiude gli occhi al via, su una zampa sola: {A} finisce tra le mangiatoie."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il fenicottero fa la nanna su una zampa accanto alla branda: a guardarlo {A} si rilassa di gusto.",
     "Il fenicottero insegna a {A} a stare su una zampa: a forza di equilibrio passa il torcicollo."
    ],
    "scappa": [
     "Il fenicottero trova il soffitto troppo basso, piega il collo, esce dalla grata. Ciao, {A}."
    ],
    "ferito": [
     "Il fenicottero cade dal suo equilibrio addosso a {A}: un ginocchio a bozzo."
    ],
    "male": [
     "Il fenicottero becca le chiavi appese al muro, che cadono sul guardiano: {A} paga con la pala."
    ]
   }
  },
  "Il Pappagallo": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Il pappagallo grida «alt!» con la voce dell'arbitro: i rivali frenano tutti, {A} invece no.",
     "Il pappagallo imita il nitrito di una cavalla: i cavalli rivali virano a cercarla e {A} scappa."
    ],
    "scappa": [
     "Il pappagallo scopre un banco di semi al mercato, urla «addio!» a {A} e ci va a fare il venditore."
    ],
    "ferito": [
     "Il pappagallo grida «destra!» invece di «sinistra!»: {A} si incarta e il collo resta torto."
    ],
    "male": [
     "Il pappagallo urla «alt!» per scherzo e {A} si ferma: i cavalli delle stalle ridono ancora adesso."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il pappagallo fa il verso al guardiano, tosse compresa: {A} ride e il singhiozzo passa.",
     "Il pappagallo canta la ninna nanna di mamma di {A} senza sbagliare una parola: che sonno perfetto."
    ],
    "scappa": [
     "Il pappagallo scappa imitando il guardiano che ordina «aprite»: la porta si apre, {A} saluta."
    ],
    "ferito": [
     "Il pappagallo grida «sveglia!» tutta la notte: {A} scatta ogni volta e ora ha il torcicollo."
    ],
    "male": [
     "Il pappagallo ripete ad alta voce cosa pensa {A} del guardiano: punizione immediata in stalla."
    ]
   }
  },
  "Il Procione": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il procione pesca la frusta del rivale e la va a lavare nel secchio: {A} passa senza disturbi.",
     "Il procione lava i mozzi col sapone preso al volo: le ruote di {A} girano come trottole."
    ],
    "scappa": [
     "Il procione trova una lavanderia piena di tuniche da lavare: un sogno. Saluta {A} e si mette all'opera."
    ],
    "ferito": [
     "Il procione lava il sandalo di {A} in corsa: ci si arriva con un piede gocciolante."
    ],
    "male": [
     "Il procione lava le redini, poi le stende: {A} aspetta che asciughino. ¦ Domani mette pioggia."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il procione lava la tunica di {A} nella notte: al mattino profuma di lavanda e il morale è alto.",
     "Il procione ruba dai secchi una focaccia, la lava e la porta a {A}: un po' molle, ma che festa."
    ],
    "scappa": [
     "Il procione saccheggia tutti i secchi e se ne va col malloppo sulla schiena. Ciao, {A}."
    ],
    "ferito": [
     "Il procione tenta di lavare la faccia di {A} nel sonno: orecchie piene d'acqua."
    ],
    "male": [
     "Il procione ruba il formaggio dal secchio del guardiano: {A} sconta con lo straccio in stalla."
    ]
   }
  },
  "Il Mulo": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il mulo non corre mai, ma porta: i cavalli si stancano, lui arriva al passo e {A} passa.",
     "Il mulo si carica in groppa la ruota di scorta del rivale: quando quello la cerca, {A} è avanti."
    ],
    "scappa": [
     "Un mercante offre al mulo fieno di prima scelta e il lunedì libero: firma e parte. Ciao, {A}."
    ],
    "ferito": [
     "Il mulo si ferma di colpo, da mulo: {A} vola avanti, atterra in piedi e perde un sandalo."
    ],
    "male": [
     "Il mulo si siede e non si alza nemmeno per l'imperatore: {A} gli porta il cuscino e perde la corsa."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il mulo porta giù in cella un materasso vero e proprio: {A} dorme comodamente.",
     "Il mulo raccoglie da tutte le celle le coperte dimenticate: {A} sta al caldo fino all'alba."
    ],
    "scappa": [
     "Il mulo si carica le sue cose in groppa, guarda {A} e va a fare il mulo altrove."
    ],
    "ferito": [
     "Il mulo appoggia tutto il peso sul piede di {A}: piede formato pagnotta."
    ],
    "male": [
     "Il mulo si mangia il fieno del capo guardiano: a {A} tocca rifarne la scorta, per giorni."
    ]
   }
  },
  "Il Bassotto": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Il bassotto abbaia con un vocione da leone: i cavalli rivali scartano e la biga di {A} passa.",
     "Arrivo in volata: il bassotto si allunga come un elastico e il muso taglia il traguardo per {A}. ¦ Vale."
    ],
    "scappa": [
     "Il bassotto trova una tana lunga come lui, ci si infila e mette il campanello. {A} continua a piedi."
    ],
    "ferito": [
     "Il bassotto si avvolge attorno alle gambe di {A}: un capitombolo e il ginocchio fa cric."
    ],
    "male": [
     "Il bassotto ha le zampe corte corte: quando arriva al traguardo, {A} è già in stalla col secchio."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il bassotto si stende lungo tutta la schiena di {A}, da spalla a piedi: che borsa calda.",
     "Un rumore enorme nel buio: il bassotto abbaia più forte ancora e tutto tace. {A} torna a dormire."
    ],
    "scappa": [
     "Il bassotto passa tra le sbarre, si allunga, si allunga... e {A} saluta le ultime zampe."
    ],
    "ferito": [
     "Il bassotto abbaia a un'eco tutta la notte: al mattino {A} ha un fischio nelle orecchie."
    ],
    "male": [
     "Il bassotto ringhia al guardiano: chi paga è {A}, che da oggi pulisce le stalle."
    ]
   }
  },
  "L'Emù": {
   "tag": "",
   "bighe": {
    "ok": [
     "L'emù corre a zigzag: i rivali non capiscono dove va, si scontrano tra loro e {A} passa in mezzo.",
     "L'emù fissa negli occhi il cavallo in testa: quello si ferma imbarazzato e la biga di {A} scappa avanti."
    ],
    "scappa": [
     "L'emù parte a zigzag, zig, zag, ed esce dal cancello senza voltarsi: {A} resta a bordo pista."
    ],
    "ferito": [
     "Tra uno zig e uno zag dell'emù, {A} finisce col mal di mare senza aver visto un'onda."
    ],
    "male": [
     "L'emù fa zigzag fino alle stalle e ci si ferma: {A} scende e prende la scopa."
    ]
   },
   "sotterranei": {
    "ok": [
     "L'emù resta in piedi accanto al letto, fisso come un palo: nessuno osa entrare e {A} dorme benissimo. ¦ Guardia del corpo a due zampe.",
     "Cella fredda: l'emù si accuccia e le sue piume soffici diventano il cuscino di {A}. Che dormita."
    ],
    "scappa": [
     "L'emù infila la testa tra le sbarre, poi tutto il resto, e zigzaga via. {A} agita la mano."
    ],
    "ferito": [
     "L'emù fissa {A} tutta la notte senza battere ciglio: occhiaie enormi, sonno zero."
    ],
    "male": [
     "L'emù corre a zigzag nel corridoio e butta giù le guardie: {A} va a spalare per risarcire."
    ]
   }
  },
  "La Mucca da Latte": {
   "tag": "",
   "bighe": {
    "ok": [
     "Al suono della campana della mucca i cavalli rivali vanno a mangiare: {A} arriva al traguardo.",
     "La mucca trotta lenta in mezzo alla pista e nessuno riesce a passare: la biga di {A} resta davanti."
    ],
    "scappa": [
     "La mucca sente i campanacci di un pascolo oltre le mura, fa muu a {A} e va con le compagne. ¦ Muu, e tanti saluti."
    ],
    "ferito": [
     "La mucca sbatte la coda in faccia a {A} per scacciare una mosca: occhio gonfio e offeso."
    ],
    "male": [
     "La mucca si ferma a brucare l'erba del palco imperiale: {A} va a mungere le sue colleghe in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "Prima di dormire la mucca regala a {A} una tazza di latte caldo: crollo dolce, sveglia in forma. ¦ La mamma a quattro zampe.",
     "Nella cella fredda {A} si accoccola contro la mucca che rumina piano: un calore da fienile."
    ],
    "scappa": [
     "La mucca trova la porta aperta, segue l'odore di erba fresca e {A} resta con la tazza vuota."
    ],
    "ferito": [
     "La campana della mucca suona a ogni respiro: {A} non chiude occhio e si alza col mal di testa."
    ],
    "male": [
     "La mucca allaga la cella di latte: {A} va di straccio fino alle stalle."
    ]
   }
  },
  "Il Koala": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il koala si aggrappa alla ruota del rivale davanti e non la molla: biga ferma e {A} sfila. ¦ La morsa più tenera del mondo.",
     "Il koala dorme sul timone e fa da peso: la biga fila dritta e {A} non sbanda mai."
    ],
    "scappa": [
     "Passa un carretto di foglie: il koala ci salta sopra e parte con quello. {A} lo saluta."
    ],
    "ferito": [
     "In curva il koala si butta sul braccio di {A} e non molla: braccio addormentato fino a sera."
    ],
    "male": [
     "Il koala si addormenta sulle redini al via: nessuno parte e {A} passa al turno di notte nelle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Sulla schiena di {A} il koala fa da zainetto tiepido: notte calda e serena.",
     "Il koala si abbraccia a {A} e russa piano tutta la notte: sonno profondo, e al mattino gambe da atleta."
    ],
    "scappa": [
     "Una sbarra che pare un eucalipto: il koala ci si arrampica fin fuori. {A} resta di sotto."
    ],
    "ferito": [
     "Il koala si aggrappa al collo di {A} per tutta la notte: torcicollo da primato. ¦ Abbraccio di ventiquattr'ore."
    ],
    "male": [
     "Il koala non molla la gamba di {A}, che arriva tardi all'appello: punizione, un turno fisso tra i muli."
    ]
   }
  },
  "Il Panda": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il panda si rotola in mezzo alla pista: i rivali si fermano a fare «oooh» e {A} passa. ¦ Effetto tenerezza.",
     "Il panda abbraccia il timone come un tronco di bambù: la biga non sbanda più e {A} arriva fino in fondo."
    ],
    "scappa": [
     "Il panda vede un boschetto di bambù oltre il muro, rotola fin lì e non torna. {A} saluta."
    ],
    "ferito": [
     "Il panda si rotola proprio sui piedi di {A} in corsa: dita schiacciate e tanti salti."
    ],
    "male": [
     "Il panda si mette a sgranocchiare le redini credendole bambù: {A} finisce a fare il fieno."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il panda si rotola sul pavimento finché {A} scoppia a ridere: la stanchezza sparisce nel sonno.",
     "Freddo in cella: il panda si accuccia addosso a {A} come un cuscino gigante. Che dormita."
    ],
    "scappa": [
     "Il panda trova un buco nel muro, ci si incastra, spinge, passa e rotola via: {A} saluta."
    ],
    "ferito": [
     "Il panda mastica bambù tutta la notte, crac crac: {A} si sveglia con due occhiaie da panda."
    ],
    "male": [
     "Il panda sgranocchia lo sgabello del carceriere: {A} paga col turno nelle stalle."
    ]
   }
  },
  "L'Armadillo": {
   "tag": "",
   "bighe": {
    "ok": [
     "L'armadillo si chiude a palla, rotola davanti ai cavalli rivali e li fa inciampare: {A} passa.",
     "Buca enorme: l'armadillo diventa una palla e la riempie giusto in tempo. La biga di {A} ci passa sopra."
    ],
    "scappa": [
     "L'armadillo rotola giù per la gradinata, esce dal cancello e continua a rotolare. {A} lo guarda sparire."
    ],
    "ferito": [
     "L'armadillo rotola tra i piedi di {A}, che fa una capriola e perde un sandalo."
    ],
    "male": [
     "Al via l'armadillo si chiude a palla e non si apre più: {A} lo porta in braccio fino alle stalle. ¦ Borsa nuova, gratis."
    ]
   },
   "sotterranei": {
    "ok": [
     "L'armadillo si chiude a palla sotto i piedi di {A}: un massaggio plantare che scioglie tutto. ¦ Il piede ringrazia.",
     "Sassi e calcinacci dal soffitto: {A} dorme al riparo dietro l'armadillo arrotolato. Al mattino, in forma."
    ],
    "scappa": [
     "L'armadillo scava un buco sotto il muro, saluta {A} con la coda e ci sparisce dentro."
    ],
    "ferito": [
     "L'armadillo si infila nel letto di {A} nel sonno: la corazza gratta e al mattino la pelle è a strisce rosse."
    ],
    "male": [
     "L'armadillo scava tutta la notte e sbuca nell'ufficio delle guardie: {A} finisce a pulire le stalle."
    ]
   }
  },
  "Il Castoro": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il castoro rosicchia un raggio alla ruota del rivale davanti: quello sbanda e {A} passa.",
     "Si rompe il timone: il castoro ne fa uno nuovo al volo, a morsi, e la biga di {A} riparte. ¦ Falegname d'urgenza."
    ],
    "scappa": [
     "Il castoro adocchia il laghetto dietro l'arena, fa ciao a {A} con la coda e va a fare una diga."
    ],
    "ferito": [
     "Il castoro sbatte la coda piatta sul piede di {A} come uno schiaffo: piede rosso e fumante. ¦ Schiaffo di coda, marca castoro."
    ],
    "male": [
     "Il castoro, per abitudine, rosicchia la ruota di {A}: la biga crolla e tocca portare paglia ai muli."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il castoro monta con i ceppi della cella un letto perfetto: {A} ci dorme come un sasso fino all'alba.",
     "Il castoro rosicchia la finestra stretta finché entra l'aria fresca: {A} respira e si rimette."
    ],
    "scappa": [
     "Il castoro rosicchia una sbarra di legno, si fa il passaggio e saluta {A} dal cortile."
    ],
    "ferito": [
     "Il castoro scambia un sandalo di {A} per un legnetto e lo rosicchia: resta un piede scalzo."
    ],
    "male": [
     "Il castoro rosicchia lo sgabello del guardiano, che cade giù: {A} finisce a strigliare i muli."
    ]
   }
  },
  "La Puzzola": {
   "tag": "r",
   "bighe": {
    "ok": [
     "La puzzola alza la coda: tutti i rivali frenano di colpo e {A} si ritrova con la pista libera.",
     "Il rivale affianca e la puzzola solleva appena la coda: quello sterza fino al muro e {A} va avanti. ¦ Un centimetro basta."
    ],
    "scappa": [
     "La puzzola vede un campo di lavanda, decide di cambiare profumo e lascia {A} senza voltarsi."
    ],
    "ferito": [
     "La puzzola alza la coda col vento contro: {A} si stringe il naso così forte che resta rosso fino a domani."
    ],
    "male": [
     "La puzzola alza la coda sotto il palco imperiale: {A} viene spedito dove la puzza non si nota, le stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "La puzzola fa solo il gesto di alzare la coda: i vicini di cella smettono di russare e {A} dorme.",
     "La puzzola si raggomitola sul collo di {A} come una sciarpa morbida e profuma solo di bosco. Che sonno."
    ],
    "scappa": [
     "La puzzola annusa la cella, fa una faccia schifata e se ne va, lasciando lì {A}. ¦ Pure lei ha limiti."
    ],
    "ferito": [
     "La puzzola si spaventa nel cuore della notte: {A} si sveglia con gli occhi che lacrimano."
    ],
    "male": [
     "La puzzola profuma la stanza del carceriere: la condanna per {A} è strofinare i cavalli con l'aceto."
    ]
   }
  },
  "Il Cigno": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il cigno allunga il collo al cavallo in testa e soffia: quello si scosta subito e {A} passa. ¦ Maleducato ma elegante.",
     "Il cigno corre ad ali aperte sfoggiando tutta la sua eleganza: i rivali lo ammirano e {A} va."
    ],
    "scappa": [
     "Il cigno vede la fontana dell'imperatore, si offende di non esserci già e ci si trasferisce. {A} saluta."
    ],
    "ferito": [
     "Il cigno si offende per la frusta e becca {A} sul polpaccio: andatura da trampoli fino a sera. ¦ Aveva il suo orgoglio."
    ],
    "male": [
     "Il cigno si rifiuta di correre nel fango: {A} lo porta in braccio e tira dritto fino alle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il cigno apre le ali come un ombrello sopra {A}: niente spifferi e una notte da signori.",
     "Un topo si affaccia, il cigno soffia permaloso e quello scappa: {A} dorme a pancia in su."
    ],
    "scappa": [
     "Il cigno trova la cella indegna di un re, esce ad ali aperte e va al lago. {A} resta."
    ],
    "ferito": [
     "Il cigno si offende perché {A} russa e lo becca sull'alluce: piede a mollo tutto il giorno."
    ],
    "male": [
     "Il cigno offeso soffia al guardiano, e la punizione per {A} è lavare gli asini."
    ]
   }
  },
  "La Cicogna": {
   "tag": "",
   "bighe": {
    "ok": [
     "La cicogna passa col fagotto: i rivali si fermano tutti a controllare se è per loro. Intanto {A} li supera.",
     "La cicogna corre accanto alla biga e spalanca le ali: i cavalli rivali si scansano e {A} passa."
    ],
    "scappa": [
     "La cicogna riceve un fagotto urgente da consegnare, fa ciao a {A} col becco e decolla. ¦ Turno doppio."
    ],
    "ferito": [
     "La cicogna batte le ali in faccia a {A}, che arriva in fondo con gli occhi pieni di piume."
    ],
    "male": [
     "La cicogna posa il suo fagotto sulla biga: {A} deve andare piano per non svegliarlo e finisce alle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "La cicogna avvolge {A} in un fagotto di panni caldi e lo dondola col becco: notte da neonati. ¦ Manca solo il ciuccio.",
     "La cicogna resta su una zampa a fare la guardia: ogni ladro di coperte batte in ritirata e {A} dorme."
    ],
    "scappa": [
     "La cicogna vede un nido libero su una torre, fa ciao a {A} col becco e ci trasloca."
    ],
    "ferito": [
     "La cicogna sbatte il becco tutta la notte come nacchere: {A} si alza col mal di testa."
    ],
    "male": [
     "La cicogna porta in cella un capretto: il carceriere spedisce {A} a fargli da balia nella stalla."
    ]
   }
  },
  "Il Delfino": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il delfino nella vasca fa un salto nel cerchio davanti alla biga: i rivali applaudono e {A} passa.",
     "Il delfino ride sotto il naso del rivale davanti, che si distrae a ridere: {A} lo supera. ¦ Il riso è contagioso."
    ],
    "scappa": [
     "Il delfino fa il salto più alto di sempre, atterra nel canale e saluta {A} dalla corrente."
    ],
    "ferito": [
     "Il delfino salta e ricade nella vasca: un'ondata addosso a {A}, che starnutisce fino a domani."
    ],
    "male": [
     "Il delfino fa acrobazie per il pubblico e la biga si ferma: {A} passa a lavare i somari."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il delfino fa un fischio allegro e un salto nel cerchio: {A} ride così tanto che dimentica i dolori.",
     "Il delfino sfiora la mano di {A} col muso e sorride: calma totale, sonno profondo, forma ritrovata."
    ],
    "scappa": [
     "Il delfino sente il richiamo del mare, fa un balzo dalla vasca al canale e {A} resta sul bordo."
    ],
    "ferito": [
     "Il delfino ride nel cuore della notte senza motivo: {A} si sveglia di colpo col singhiozzo."
    ],
    "male": [
     "Il delfino allaga la cella a colpi di coda: per punizione {A} va ad asciugare le stalle."
    ]
   }
  },
  "L'Iguana": {
   "tag": "",
   "bighe": {
    "ok": [
     "L'iguana prende il sole immobile in mezzo alla pista: i rivali la scambiano per un sasso e sbandano. {A} no.",
     "L'iguana, sul timone della biga di {A}, non muove un muscolo: i cavalli sfilano lisci fino in fondo."
    ],
    "scappa": [
     "L'iguana scopre un muretto al sole, ci si stende e non si muove più: {A} riparte senza."
    ],
    "ferito": [
     "L'iguana pareva finta: poi scatta di colpo, {A} fa un salto e prende una storta."
    ],
    "male": [
     "L'iguana resta immobile sulla pista come un sasso: la biga non parte e {A} passa al letame."
    ]
   },
   "sotterranei": {
    "ok": [
     "L'iguana fa da pezza bagnata sulla fronte di {A}: al mattino niente più caldo e gran forma. ¦ La borsa del ghiaccio con le zampe.",
     "Nessuno sa se l'iguana è viva, quindi i topi stanno alla larga: {A} dorme otto ore filate. ¦ La mossa del sasso."
    ],
    "scappa": [
     "L'iguana trova l'unico raggio di sole che entra, lo segue fuori dalla grata e lascia {A}."
    ],
    "ferito": [
     "L'iguana è immobile, {A} la scuote per controllare se è viva: un colpo di coda e polso gonfio."
    ],
    "male": [
     "L'iguana si incastra nella serratura e resta ferma: {A} manca l'appello e va al turno degli asini."
    ]
   }
  },
  "Il Cobra Ballerino": {
   "tag": "",
   "bighe": {
    "ok": [
     "{A} fischietta, il cobra si alza e balla sulla biga: i cavalli rivali si incantano e frenano.",
     "Il cobra balla dondolando davanti al rivale in testa: quello ondeggia a tempo e finisce nel fosso. {A} passa."
    ],
    "scappa": [
     "Il cobra sente un flauto lontano, si mette a ballare verso la musica e {A} lo perde in strada."
    ],
    "ferito": [
     "Il cobra balla sempre più veloce e {A} si mette a imitarlo: schiena storta in mezzo alla pista."
    ],
    "male": [
     "Parte la banda: il cobra balla e i cavalli restano lì a guardare. {A} finisce a spazzare fieno."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il cobra dondola piano sul ritmo del gocciolio: {A} lo guarda, sbadiglia e dorme benissimo.",
     "Il cobra fa per {A} una danza lentissima, meglio di una ninna nanna: al mattino, testa leggera."
    ],
    "scappa": [
     "Il cobra si infila in un cesto di un musicista di passaggio e va in tournée. {A} resta."
    ],
    "ferito": [
     "Il cobra si ostina a ballare sulla pancia di {A}: al mattino c'è il mal di stomaco."
    ],
    "male": [
     "Il cobra incanta il guardiano, che lascia bruciare la zuppa: {A} paga pulendo le stalle."
    ]
   }
  },
  "Il Formichiere": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il formichiere allunga la lingua, acchiappa la frusta del rivale e la butta via: {A} passa senza fastidi. ¦ Lingua prensile, frusta sequestrata.",
     "Il formichiere lecca il gelato dalla mano di un guidatore, che si arrabbia e frena. {A} fila."
    ],
    "scappa": [
     "Il formichiere annusa un formicaio oltre il muro, segue il naso e saluta {A} agitando la coda."
    ],
    "ferito": [
     "Il formichiere ringrazia {A} con una leccata lunga: capelli incollati in una cresta per giorni. ¦ Gel naturale."
    ],
    "male": [
     "Il formichiere si ferma in pista a mangiare formiche: i rivali arrivano e {A} passa alle carriole."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il formichiere aspira con la lingua tutte le formiche dal giaciglio: {A} dorme senza pizzicori.",
     "Il formichiere copre {A} con la sua coda a pennacchio, meglio di un piumone: notte da pascià."
    ],
    "scappa": [
     "Il formichiere segue una fila di formiche sotto la porta, il muso avanti, e {A} non lo rivede più."
    ],
    "ferito": [
     "Il formichiere scambia il piede di {A} per un formicaio e lo lecca per ore: al mattino è tutto lesso."
    ],
    "male": [
     "Il formichiere svuota la dispensa delle guardie con la lingua: {A} salda il conto rastrellando il fieno."
    ]
   }
  },
  "Il Dalmata": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il dalmata corre dietro al carro rivale abbaiando: quello accelera a caso, sbanda e {A} passa. ¦ Un cane, mille guai.",
     "I rivali contano le macchie del dalmata che corre accanto: arrivati a cinquanta, {A} è già davanti."
    ],
    "scappa": [
     "Il dalmata vede una carrozza rossa dei pompieri dell'impero e le corre dietro. {A} saluta."
    ],
    "ferito": [
     "Il dalmata corre in cerchio e le redini si avvolgono al braccio di {A}: dita informicolate fino a sera."
    ],
    "male": [
     "Il dalmata si butta dietro a un carro di salsicce: la biga di {A} ci va dietro e finisce tra il letame."
    ]
   },
   "sotterranei": {
    "ok": [
     "{A} si mette a contare le macchie del dalmata, arriva a trenta e crolla in un sonno da favola. ¦ Meglio delle pecore.",
     "Il dalmata si accuccia sui piedi di {A}, caldo e macchiato: all'alba l'energia è al massimo."
    ],
    "scappa": [
     "Il dalmata sente passare un carro in strada, gratta la porta finché si apre e via. {A} resta."
    ],
    "ferito": [
     "Il dalmata insegue la sua coda tutta la notte: a {A} resta un gran capogiro."
    ],
    "male": [
     "Il dalmata abbaia dietro a ogni carriola che passa: il guardiano spedisce {A} a spingerla."
    ]
   }
  },
  "Il San Bernardo": {
   "tag": "",
   "bighe": {
    "ok": [
     "Lento ma forte come un armadio, il San Bernardo travolge il mucchio di rivali e porta {A} dall'altra parte.",
     "Un rivale si impantana, il San Bernardo lo tira fuori: per riconoscenza quello cede il passo a {A}."
    ],
    "scappa": [
     "Un turista trema di freddo sugli spalti: il San Bernardo corre a soccorrerlo e saluta {A}."
    ],
    "ferito": [
     "Festa a fine giro: il San Bernardo salta addosso a {A} e un sandalo sparisce in tutto quel pelo."
    ],
    "male": [
     "A metà giro il San Bernardo salva un passante che stava benissimo: {A} finisce a portare secchi ai cavalli."
    ]
   },
   "sotterranei": {
    "ok": [
     "Gelo in cella: sopra {A} si sdraia il San Bernardo come un divano caldo e gli acciacchi spariscono. ¦ Divano riscaldato di serie.",
     "All'alba il cagnone San Bernardo lecca la faccia di {A}: sveglia umida, sorriso stampato e forma perfetta. ¦ Sveglia bagnata."
    ],
    "scappa": [
     "Un lamento dal piano di sopra: il San Bernardo parte per il salvataggio e a {A} resta la cuccia vuota."
    ],
    "ferito": [
     "La testona del San Bernardo dorme sul petto di {A}: un peso da sacco di patate, fiato corto."
    ],
    "male": [
     "Bava a secchiate dal San Bernardo per tutta la cella: {A} passa ad asciugare anche gli abbeveratoi."
    ]
   }
  },
  "L'Avvoltoio": {
   "tag": "",
   "bighe": {
    "ok": [
     "L'avvoltoio gira in tondo sopra il rivale in testa: quello, superstizioso, frena subito e {A} passa.",
     "L'avvoltoio si piazza sul timone rivale e fissa il guidatore: quello scende, offeso, e {A} fila."
    ],
    "scappa": [
     "L'avvoltoio adocchia il banco del pesce al mercato, fa due giri e saluta {A} con un'ala."
    ],
    "ferito": [
     "L'avvoltoio gira in tondo sopra {A} che lo segue con lo sguardo: capogiro e passi a zigzag."
    ],
    "male": [
     "L'avvoltoio si posa sulla biga di {A} e porta male: salta una ruota e la corsa finisce tra secchi e stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "L'avvoltoio scaccia i topi con un solo sguardo torvo e {A} dorme senza zampette sul naso.",
     "L'avvoltoio apre le ali come una tenda scura e {A} dorme al buio perfetto, senza torce."
    ],
    "scappa": [
     "L'avvoltoio fa due giri sotto il soffitto, non trova niente di interessante e se ne va. {A} resta."
    ],
    "ferito": [
     "L'avvoltoio fissa {A} tutta la notte senza muoversi: nessuno dormirebbe, e le occhiaie arrivano al mento."
    ],
    "male": [
     "L'avvoltoio si appollaia sul letto del capo guardiano, che non gradisce: {A} va a lavare tutti i muli."
    ]
   }
  },
  "La Tartaruga": {
   "tag": "",
   "bighe": {
    "ok": [
     "Dieci bighe si scontrano alla curva: la tartaruga arriva con calma e porta {A} oltre il mucchio.",
     "La tartaruga sta in fondo alla biga come zavorra: in curva nessuno si ribalta, tranne gli altri. {A} passa."
    ],
    "scappa": [
     "La tartaruga se ne va a passo lentissimo: {A} fa in tempo a fare un discorso e un pranzo d'addio."
    ],
    "ferito": [
     "La tartaruga scivola dalla biga e {A} la riporta su in braccio a ogni curva: che mal di schiena."
    ],
    "male": [
     "La tartaruga parte subito, a modo suo: a sera è al primo metro e {A} impugna il forcone in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "In cella non c'è una sedia: la tartaruga fa da sgabello, {A} si riposa le gambe e torna al meglio.",
     "La tartaruga passa la notte a fare due passi: a guardarla {A} si rilassa tanto da dormire di gusto."
    ],
    "scappa": [
     "La tartaruga va verso la porta da mezzanotte: all'alba esce, saluta {A} e non torna."
    ],
    "ferito": [
     "{A} usa il guscio della tartaruga come cuscino: stamattina il collo è fatto a esagoni."
    ],
    "male": [
     "La tartaruga dorme sulla soglia: parte l'appello, {A} non riesce a uscire e finisce alle stalle."
    ]
   }
  },
  "Il Criceto": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il criceto corre nella sua ruotina sulla biga: il rivale si ferma a tifare e {A} lo passa.",
     "Il criceto si infila nella tunica del rivale: lui balla, scende dalla biga e {A} tira dritto."
    ],
    "scappa": [
     "Il criceto trova nella sabbia un sacco di semi grande come una casa e ci trasloca. Ciao, {A}."
    ],
    "ferito": [
     "Il criceto salta fuori dalla ruota e {A} si china a cercarlo: colpo della strega in piena corsa."
    ],
    "male": [
     "La ruota del criceto si incastra in quella della biga: tutto fermo, {A} passa al letame."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il criceto corre tutta la notte nella ruotina: quel fruscio culla {A} meglio di una ninna nanna.",
     "Il criceto svuota le guance piene di noci sul cuscino di {A}: spuntino di mezzanotte e forze nuove."
    ],
    "scappa": [
     "Il criceto fa rotolare la ruota fino alla porta, ci corre dentro e se ne va. {A} saluta."
    ],
    "ferito": [
     "Il criceto si nasconde in punta allo stivale di {A}: al mattino, morsetto all'alluce."
    ],
    "male": [
     "Il criceto rosicchia il registro delle guardie: la colpa è di {A}, via a pulire con lo straccio."
    ]
   }
  },
  "Il Gatto Grasso": {
   "tag": "",
   "bighe": {
    "ok": [
     "Pancia in alto in mezzo alla pista: il gatto grasso fa sterzare i rivali e la biga di {A} passa.",
     "Al centro della biga il gatto grasso fa da zavorra: tutti si ribaltano in curva, {A} no."
    ],
    "scappa": [
     "Un carretto di salsicce passa a tiro: il gatto grasso ci salta su e sparisce. Ciao, {A}."
    ],
    "ferito": [
     "Per tutta la corsa il gatto grasso sta sulle ginocchia di {A}: le gambe non si piegano più."
    ],
    "male": [
     "Il gatto grasso rotola pancia all'aria in cerca di coccole: {A} si ferma, poi tocca al letame."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il gatto grasso porta a {A} un topo di pezza in regalo e gli occhi dolci: malinconia passata.",
     "La pancia calda del gatto grasso sulle gambe stanche di {A}: al mattino corrono da sole."
    ],
    "scappa": [
     "La dispensa delle sardine è aperta: il gatto grasso ci entra di pancia e non ne esce. Addio, {A}."
    ],
    "ferito": [
     "Il gatto grasso si sdraia sulla faccia di {A}: si parla col naso tappato."
    ],
    "male": [
     "Nel letto del guardiano spuntano i topi del gatto grasso: paga {A}, col badile."
    ]
   }
  },
  "La Lumaca": {
   "tag": "",
   "bighe": {
    "ok": [
     "La lumaca lascia una scia lucida in curva: le bighe dietro scivolano come birilli e {A} scappa.",
     "La lumaca è sul cerchione: a ogni giro schizza bava alle ruote rivali, che pattinano. {A} no."
    ],
    "scappa": [
     "La lumaca incontra un cespo di insalata, se ne innamora e scende. {A} fa gli auguri agli sposi."
    ],
    "ferito": [
     "{A} scivola sulla bava della lumaca mentre sale sulla biga: ora cammina a piccoli passi."
    ],
    "male": [
     "La lumaca tira la biga: smontano il traguardo prima che arrivi. {A} dà una mano a caricare le assi."
    ]
   },
   "sotterranei": {
    "ok": [
     "La lumaca striscia sulla fronte di {A}: fresca come una pezza bagnata, il mal di testa passa.",
     "La lumaca scrive «notte» col suo filo di bava: {A} sorride e dorme di gusto."
    ],
    "scappa": [
     "La lumaca si trasferisce su una pianta di muschio, con casa sulle spalle. {A} le augura buon viaggio."
    ],
    "ferito": [
     "La lumaca dorme sul naso di {A}: al mattino è appiccicoso e partono starnuti a raffica."
    ],
    "male": [
     "La lumaca lascia una scia sulle scale del guardiano, che scivola: {A} va a pulire le stalle."
    ]
   }
  },
  "La Gallina": {
   "tag": "r",
   "bighe": {
    "ok": [
     "La gallina fa l'uovo in piena curva: il rivale dietro ci slitta sopra e {A} si allontana.",
     "La gallina vola sulla testa del cavallo rivale: lui scappa a sinistra e {A} passa a destra."
    ],
    "scappa": [
     "La gallina vede un campo di grano oltre il muro, salta giù e va a fare la contadina. Ciao, {A}."
    ],
    "ferito": [
     "La gallina depone l'uovo nell'elmo di {A} proprio al via: frittata in testa e capelli incollati."
    ],
    "male": [
     "La gallina si siede a covare sulla linea di partenza: {A} aspetta, poi va a pulire le stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "All'alba la gallina fa un uovo caldo accanto al cuscino: colazione a letto e {A} in forze.",
     "La gallina si accovaccia sui piedi ghiacciati di {A} come su un uovo: una notte al calduccio."
    ],
    "scappa": [
     "La gallina trova un nido di paglia nella cella accanto, ci si installa e non riconosce più {A}."
    ],
    "ferito": [
     "La gallina fa coccodè a mezzanotte per l'uovo: {A} si sveglia e batte la testa sulla branda."
    ],
    "male": [
     "La gallina depone l'uovo nel cappello del guardiano: {A} paga con un turno tra gli abbeveratoi."
    ]
   }
  },
  "Il Coniglio": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il coniglio salta davanti ai cavalli rivali: si impennano, le bighe si fermano e {A} passa.",
     "Il coniglio vede una carota appesa oltre il traguardo e tira a balzi: la biga di {A} vola."
    ],
    "scappa": [
     "Il coniglio trova un orto intero oltre le mura, saltella via e non saluta nemmeno {A}."
    ],
    "ferito": [
     "Il coniglio salta in braccio a {A} e lì resta: si guida con una mano sola e si sbanda."
    ],
    "male": [
     "Il coniglio scava una buca sulla linea di partenza e ci sparisce: {A} finisce a rifare lettiere."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il coniglio si affeziona e non si stacca più dal petto di {A}: calduccio e sorriso al mattino.",
     "Il coniglio divide con {A} la sua ultima carota: un gesto così, e passa tutta la stanchezza."
    ],
    "scappa": [
     "Il coniglio trova un passaggio stretto, saluta {A} col musetto e va a fare famiglia in campagna."
    ],
    "ferito": [
     "Il coniglio tira un calcio nel sogno: {A} si sveglia con il naso all'insù."
    ],
    "male": [
     "Il coniglio rosicchia la cintura del guardiano: a lui cadono i calzoni e a {A} tocca la stalla."
    ]
   }
  },
  "Il Barboncino Appena Pettinato": {
   "tag": "",
   "bighe": {
    "ok": [
     "Una pozzanghera in pista: il barboncino appena pettinato la salta intera, biga di {A} compresa.",
     "Il barboncino odia la polvere, quindi corre davanti a tutti, e la biga di {A} gli va dietro."
    ],
    "scappa": [
     "Il barboncino appena pettinato adocchia una toeletta in marmo, saluta {A} col fiocco e va."
    ],
    "ferito": [
     "Il barboncino scappa da una zolla di fango e tira le redini: {A} finisce nella zolla al posto suo."
    ],
    "male": [
     "Il barboncino si rifiuta di correre nella polvere: la biga resta ferma e {A} va alle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il barboncino appena pettinato fa da cuscino profumato: {A} dorme come in una profumeria.",
     "Il barboncino passa la notte a spazzolarsi col muso: {A} ride di cuore e passa ogni malumore."
    ],
    "scappa": [
     "Il barboncino vede la muffa sul muro, inorridisce e se ne va su per le scale. {A} resta in cella."
    ],
    "ferito": [
     "Il barboncino si pettina sul petto di {A}: riccioli in bocca e starnuti fino a sera."
    ],
    "male": [
     "Il barboncino rifiuta di toccare terra: {A} lo tiene in braccio fino all'alba e crolla alle stalle."
    ]
   }
  },
  "Il Piccione": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il piccione prende la mira dall'alto e centra l'elmo del capofila: lui si ferma a pulire, {A} passa.",
     "Il piccione si posa sulla leva del cancello, che si apre in anticipo: la biga di {A} scatta."
    ],
    "scappa": [
     "Il piccione vede le briciole del foro, saluta {A} tubando e non torna più."
    ],
    "ferito": [
     "Il piccione sbaglia mira e centra {A} sulla spalla: si corre col naso arricciato."
    ],
    "male": [
     "Il piccione centra l'arbitro proprio in fronte: squalifica, e a {A} tocca lavargli la toga."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il piccione porta nel becco un rametto di lavanda: profumo, pace e {A} dorme benissimo.",
     "Il piccione tuba piano sul davanzale: {A} fa sogni di colombe e si sveglia a meraviglia."
    ],
    "scappa": [
     "Il piccione trova una statua libera, comoda e tutta per lui. Lascia la cella e anche {A}."
    ],
    "ferito": [
     "Il piccione tuba nell'orecchio di {A} tutta la notte: si parla in «gru-gru» fino a pranzo."
    ],
    "male": [
     "Il piccione centra la testa del capo guardiano: a pagare è {A}, col secchio e la spugna."
    ]
   }
  },
  "Il Topolino": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il topolino salta sulla biga accanto: il guidatore si arrampica sul timone urlando e {A} passa.",
     "Il topolino corre lungo il timone e si siede sulla testa del cavallo rivale: che panico. {A} va."
    ],
    "scappa": [
     "Un profumo di formaggio stagionato arriva dal mercato: il topolino salta giù. Ciao, {A}."
    ],
    "ferito": [
     "Il topolino corre dentro la manica di {A}: balli e contorsioni, poi il collo storto."
    ],
    "male": [
     "Il topolino spaventa anche i cavalli di {A}: fanno dietrofront e rientrano nelle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il topolino porta a {A} un pezzetto del suo formaggio: piccolo, ma la fame e la tristezza passano.",
     "Il topolino si acciambella nel palmo di {A}: tenero com'è, fa dormire come un sasso."
    ],
    "scappa": [
     "Il topolino trova un buchetto nel muro, con dentro una famiglia e un formaggio. Ciao, {A}."
    ],
    "ferito": [
     "Il topolino passeggia sul naso di {A} tutta la notte: starnuti e occhi gonfi."
    ],
    "male": [
     "Il topolino finisce nello stivale del guardiano: urla, sveglie e per {A} il secchio in stalla."
    ]
   }
  },
  "Il Pesce Rosso": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il pesce rosso, nella boccia, fissa il guidatore accanto: quello si sente osservato e sbanda. {A} passa.",
     "Curva in vista: il pesce rosso nella boccia vira a sinistra e {A} prende la piega prima di tutti."
    ],
    "scappa": [
     "La boccia vola in una fontana: il pesce rosso trova amici, fa due bolle a {A} e resta lì."
    ],
    "ferito": [
     "{A} tiene la boccia del pesce rosso in equilibrio per tutta la corsa: braccia tremanti a fine gara."
    ],
    "male": [
     "{A} va al passo per non versare l'acqua al pesce rosso: traguardo al buio e turno alle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il pesce rosso nuota lento nella boccia alla luce di una torcia: {A} si ipnotizza e dorme a meraviglia.",
     "Il pesce rosso guarda {A} con aria comprensiva: dopo un'ora di confidenze va molto meglio."
    ],
    "scappa": [
     "Sotto la cella scorre un canale: il pesce rosso fa un salto, un ciao a {A} e nuota via."
    ],
    "ferito": [
     "{A} rovescia la boccia del pesce rosso sul letto: pesce salvo, tunica ristretta."
    ],
    "male": [
     "{A} passa la notte a portare secchi d'acqua pulita al pesce rosso e lo assumono alle stalle."
    ]
   }
  },
  "La Papera": {
   "tag": "",
   "bighe": {
    "ok": [
     "La papera fa quack: tutte le papere di Roma entrano in pista in fila, i rivali si fermano, {A} no.",
     "La papera guida i cavalli rivali in una bella fila ordinata dietro di sé, e {A} è davanti."
    ],
    "scappa": [
     "La papera vede uno stagno oltre le mura e parte, con tre anatroccoli in fila. Quack, {A}."
    ],
    "ferito": [
     "La papera si tuffa nella fontana e {A} la segue: arrivo a piedi, tunica fradicia e raffreddore."
    ],
    "male": [
     "La papera porta la fila in giro per l'arena: {A} chiude il corteo, dritto alle stalle. ¦ Quack."
    ]
   },
   "sotterranei": {
    "ok": [
     "La papera guida una fila di topi fuori dalla cella, poi chiude la porta: {A} dorme beatamente.",
     "La papera fa quack nel modo più buffo del mondo: {A} ride fino alle lacrime e sta benone."
    ],
    "scappa": [
     "La papera trova la vasca delle terme, organizza un corteo e saluta {A} dall'acqua calda."
    ],
    "ferito": [
     "La papera nuota nel secchio e schizza {A} per tutta la notte: orecchie tappate."
    ],
    "male": [
     "La papera ruba le ciabatte al guardiano e gli sfila davanti: {A} paga a colpi di spazzolone."
    ]
   }
  },
  "Il Bradipo": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il bradipo si appende ai cancelli dei rivali: si aprono con mezz'ora di ritardo e {A} scappa.",
     "Il bradipo abbraccia le redini e non le muove: i cavalli vanno da soli per la via giusta, {A} passa."
    ],
    "scappa": [
     "Il bradipo vede un albero in cortile e ci si avvia. {A} ha tempo per tutti i saluti."
    ],
    "ferito": [
     "Il bradipo abbraccia il braccio di {A} e non lo molla: si guida con un braccio e mezzo."
    ],
    "male": [
     "Il bradipo fa il primo passo tre giorni dopo il via: {A} è già tra la paglia."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il bradipo abbraccia {A} per tutta la notte, senza fretta: al mattino che meraviglia.",
     "Il bradipo si muove così piano che a {A} basta guardarlo per dormire dodici ore."
    ],
    "scappa": [
     "Il bradipo parte alle dieci di sera, all'alba è alla porta. {A} lo saluta con calma."
    ],
    "ferito": [
     "Il bradipo non ha finito l'abbraccio nemmeno al mattino: {A} si libera con la schiena curva."
    ],
    "male": [
     "Il bradipo è appeso al guardiano e non lo lascia: per scusarsi {A} pulisce tutto il letame."
    ]
   }
  },
  "La Rana": {
   "tag": "",
   "bighe": {
    "ok": [
     "La rana salta sul naso del guidatore davanti: lui urla e molla le redini. {A} sfila.",
     "La rana gracida ritmicamente all'orecchio di {A}: il tempo è perfetto, ogni curva viene liscia."
    ],
    "scappa": [
     "La rana vede una pozza, fa un salto da record e non torna. {A} applaude e prosegue."
    ],
    "ferito": [
     "La rana si infila nella tunica di {A} a metà corsa: salti incontrollati e caviglia storta."
    ],
    "male": [
     "La rana salta dentro un secchio d'acqua, {A} dietro a cercarla: corsa persa, secchio e stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "La rana gracida una ninna nanna bassa bassa: {A} si assopisce e si alza una meraviglia.",
     "Le zanzare ronzano attorno alla branda: la rana le acchiappa a una a una e {A} dorme di gusto."
    ],
    "scappa": [
     "La rana riceve un gracidio d'amore dalla cisterna, fa tre salti e saluta {A} dall'acqua."
    ],
    "ferito": [
     "La rana gracida nell'orecchio tutta la notte: {A} si sveglia che ripete «cra» senza volerlo."
    ],
    "male": [
     "La rana sveglia a gracidi il guardiano: la multa è per {A}, che la paga pulendo le stalle."
    ]
   }
  },
  "La Pecora che Bela": {
   "tag": "",
   "bighe": {
    "ok": [
     "La pecora bela così forte che il rivale cerca un gregge: finisce fuori strada e {A} passa.",
     "I rivali provano a contare la pecora in corsa e si appisolano: la biga di {A} li supera."
    ],
    "scappa": [
     "La pecora vede un gregge sulle colline, lo raggiunge belando e non saluta {A}."
    ],
    "ferito": [
     "La pecora frena per brucare: {A} si tuffa nella sua lana e si rialza coi pizzicori."
    ],
    "male": [
     "La pecora si sdraia sulla linea di partenza: {A} la tira, la spinge, poi va a rifare la paglia."
    ]
   },
   "sotterranei": {
    "ok": [
     "{A} conta la pecora una volta, due, tre: al quarto giro è nel mondo dei sogni.",
     "La pecora si fa abbracciare come un cuscino morbido: {A} si sveglia con la pelle di pesca."
    ],
    "scappa": [
     "La pecora vede la sua ombra, la crede un'amica e la segue fuori dalla porta. {A} fa ciao."
    ],
    "ferito": [
     "La pecora bela ogni ora: {A} si sveglia rispondendo «beee» e non riesce a smettere."
    ],
    "male": [
     "La pecora bela fino a svegliare il guardiano: {A} paga con un mese di forcone in stalla."
    ]
   }
  },
  "Il Maialino": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il maialino unto scappa tra le ruote rivali: tutti provano ad acchiapparlo, {A} passa.",
     "Il maialino scivola sotto la biga davanti, che sbanda per non investirlo: {A} infila il varco."
    ],
    "scappa": [
     "Il maialino sente odore di una fattoria con fango buono, sguscia e via. Ciao, {A}."
    ],
    "ferito": [
     "{A} cerca di tenere il maialino unto in braccio: capriola e tunica tutta macchiata."
    ],
    "male": [
     "Il maialino sguscia fuori pista e {A} lo rincorre fino al porcile, dove resta a pulire."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il maialino vuole le coccole tutta la notte: a forza di grattargli la pancia {A} si calma e dorme.",
     "Il maialino si mette accanto a {A} e grugnisce pianino: che tepore, che buon risveglio."
    ],
    "scappa": [
     "Il maialino, unto com'è, scivola tra le sbarre. {A} saluta un ricciolo di coda."
    ],
    "ferito": [
     "Il maialino si rotola sulla branda: {A} scivola giù e sbatte il sedere."
    ],
    "male": [
     "Il maialino scappa nella stanza del capo guardiano: {A} paga con un mese di stalle."
    ]
   }
  },
  "Il Pulcino": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il pulcino pigola davanti alle ruote: i rivali frenano per non spaventarlo e {A} guadagna strada.",
     "Il pulcino segue {A} in pista zampettando: i cavalli rivali si fermano tutti a guardarlo."
    ],
    "scappa": [
     "Il pulcino trova una gallina sugli spalti e la chiama mamma: saluta {A} e si sistema sotto l'ala."
    ],
    "ferito": [
     "Il pulcino si infila nel calzare di {A}: per non schiacciarlo, si corre sulla punta del piede."
    ],
    "male": [
     "La biga di {A} va al passo del pulcino: si arriva al tramonto, quando sono aperte solo le stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il pulcino si sistema sotto il mento di {A} e pigola piano: paura del buio sparita.",
     "Il pulcino becca le briciole nella cella e le porta in regalo a {A}: un gesto che guarisce tutto."
    ],
    "scappa": [
     "Il pulcino si accoda al guardiano convinto sia la sua mamma: {A} lo vede sparire in corridoio."
    ],
    "ferito": [
     "{A} non si muove tutta la notte per non schiacciare il pulcino: al mattino, crampi ovunque."
    ],
    "male": [
     "{A} cerca il pulcino per tutte le celle, arriva tardi all'appello e va a pulire le stalle."
    ]
   }
  },
  "La Farfalla": {
   "tag": "",
   "bighe": {
    "ok": [
     "La farfalla si posa sul naso del rivale davanti: starnuti a raffica e {A} passa.",
     "La farfalla svolazza davanti alla biga: {A} segue quelle ali e imbocca la curva alla perfezione."
    ],
    "scappa": [
     "La farfalla trova il cespuglio più fiorito di Roma, ci si posa e non riparte più. Addio, {A}."
    ],
    "ferito": [
     "La farfalla si posa sul naso di {A} in piena curva: occhi incrociati e un colpo di torcicollo."
    ],
    "male": [
     "{A} rallenta per non far cadere la farfalla dalla spalla: ultima posizione, poi il letame."
    ]
   },
   "sotterranei": {
    "ok": [
     "La farfalla sfiora con le ali la fronte di {A}: una carezza leggerissima, e il mal di testa vola via.",
     "La farfalla volteggia piano sopra la branda: {A} segue i giri, sbadiglia e dorme di gusto."
    ],
    "scappa": [
     "La farfalla esce dalla grata inseguendo un profumo di gelsomino. {A} le manda un bacio."
    ],
    "ferito": [
     "La farfalla batte le ali sul naso di {A} fino all'alba: starnuti a raffica."
    ],
    "male": [
     "La farfalla va a posarsi sul naso del guardiano che dorme: {A} la acchiappa e va a lavar secchi."
    ]
   }
  },
  "Il Lombrico": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il lombrico scava la sabbia sotto la biga rivale: si apre un buco e {A} passa sopra.",
     "Il lombrico spunta davanti al cavallo di testa, che si ferma a guardare cos'è. {A} passa."
    ],
    "scappa": [
     "Il lombrico si infila nella sabbia e torna a casa sua, sotto l'arena. Ciao piccolo, dice {A}."
    ],
    "ferito": [
     "{A} si china a cercare il lombrico nella sabbia: un colpo di sole e il collo arrossato."
    ],
    "male": [
     "{A} si ferma per non calpestare il lombrico: corsa persa, e alle stalle il lombrico è felice."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il lombrico smuove la terra sotto il pagliericcio e lo rende morbidissimo: {A} dorme di gusto.",
     "Il lombrico fa compagnia in silenzio nel palmo di {A}: un amico piccolo, e passa ogni paura."
    ],
    "scappa": [
     "Il lombrico trova una crepa di terra umida e ci si infila a tutta la sua velocità. Ciao, {A}."
    ],
    "ferito": [
     "{A} passa la notte in ginocchio a cercare il lombrico: crampi alle gambe."
    ],
    "male": [
     "Il guardiano trova il lombrico nel suo piatto: {A} finisce a rivoltare il letame."
    ]
   }
  },
  "L'Ape Solitaria": {
   "tag": "",
   "bighe": {
    "ok": [
     "L'ape solitaria ronza sul naso del capofila: quello molla tutto e scappa. {A} sorpassa ringraziando.",
     "L'ape fa un giro davanti ai cavalli rivali: scartano tutti a sinistra e {A} passa a destra."
    ],
    "scappa": [
     "L'ape trova un fioraio a bordo pista, saluta {A} con un ronzio e si sistema tra le rose."
    ],
    "ferito": [
     "L'ape si posa sull'orecchio di {A}: si corre a testa piegata e il collo si blocca così."
    ],
    "male": [
     "L'ape si mette a ronzare sul timone: {A} salta giù dalla biga e corre a chiudersi nelle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "L'ape porta a {A} una goccia di miele: la gola smette di pizzicare in un secondo.",
     "L'ape fa la sentinella alla porta: nessuna guardia osa entrare e {A} dorme fino a tardi."
    ],
    "scappa": [
     "L'ape parte dalla grata verso un campo di lavanda e lascia a {A} una goccia di miele ricordo."
    ],
    "ferito": [
     "L'ape ronza tutta la notte attorno al naso di {A}: al mattino occhi incrociati."
    ],
    "male": [
     "L'ape punge il naso del guardiano e vola via: a {A} restano la colpa e un secchio da stalla."
    ]
   }
  },
  "La Medusa in un Secchio": {
   "tag": "",
   "bighe": {
    "ok": [
     "{A} solleva il secchio con la medusa: i rivali si allargano di dieci passi e la pista è libera.",
     "La medusa schizza acqua dal secchio nella curva: quello dietro si tira via e {A} allunga."
    ],
    "scappa": [
     "Il secchio cade in una fontana: la medusa si gode lo spazio e non torna. Ciao ciao, {A}."
    ],
    "ferito": [
     "La medusa sciaborda fuori dal secchio e {A} si tuffa a salvarla: ginocchia a mollo."
    ],
    "male": [
     "La medusa vuole acqua di mare: {A} va a prenderla a piedi e al ritorno trova solo le stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "La medusa brilla nel buio come una lampada: {A} non ha più paura e dorme fino al mattino.",
     "Fuori è tutto nero, ma la medusa luccica nel secchio: {A} si incanta, si rilassa e sta benissimo."
    ],
    "scappa": [
     "La medusa trova lo scarico che porta al mare, fa un ultimo lampo per {A} e via."
    ],
    "ferito": [
     "La medusa schizza fuori nella notte: {A} si sveglia con le ciabatte piene d'acqua salata."
    ],
    "male": [
     "La medusa abbaglia il guardiano che dorme: {A} finisce alle stalle a svuotare secchi."
    ]
   }
  },
  "Il Pipistrello": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il pipistrello appeso all'elmo sente le curve al buio e squittisce al momento giusto: {A} passa.",
     "Il pipistrello si butta davanti al viso del guidatore accanto: lui molla tutto e {A} passa."
    ],
    "scappa": [
     "Al tramonto il pipistrello si stacca dall'elmo, fa un giro e raggiunge gli amici. Ciao, {A}."
    ],
    "ferito": [
     "Il pipistrello si appende sugli occhi di {A}: si corre alla cieca e ci si sbuccia."
    ],
    "male": [
     "Il pipistrello dorme sul naso del cavallo di {A}: la biga non parte, il rastrello sì."
    ]
   },
   "sotterranei": {
    "ok": [
     "Buio totale: il pipistrello guida {A} fino al pagliericcio migliore. Che notte.",
     "Il pipistrello fa la guardia appeso al soffitto e mangia le zanzare: {A} dorme beatamente."
    ],
    "scappa": [
     "Il pipistrello trova una grotta nei sotterranei con la compagnia giusta. {A} saluta il buio."
    ],
    "ferito": [
     "Il pipistrello si impiglia nei capelli di {A}: al mattino è tutto un nodo."
    ],
    "male": [
     "Il pipistrello squittisce in faccia al guardiano: al risveglio la colpa è di {A}, via alle stalle."
    ]
   }
  },
  "Il Grillo": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il grillo tiene il tempo sulla spalla di {A}: cri, cri, i cavalli trottano a ritmo e volano.",
     "Il grillo salta nell'elmo del rivale davanti: un concerto a tutto volume e {A} lo supera."
    ],
    "scappa": [
     "Il grillo trova un'orchestra sugli spalti, si fa assumere e saluta {A} con un ultimo cri."
    ],
    "ferito": [
     "Il grillo canta nell'orecchio di {A} per tutta la corsa: a fine gara si sente solo «cri»."
    ],
    "male": [
     "Il grillo salta sotto il sedile: {A} si ferma a cercarlo, finisce in coda e poi alle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il grillo canta piano vicino a {A}: meglio di una ninna nanna, sonno profondo fino all'alba.",
     "Il grillo imita i passi del guardiano: tutti saltano in piedi, {A} si accaparra il pagliericcio buono."
    ],
    "scappa": [
     "Il grillo scopre una fessura che porta ai prati, frinisce un grazie a {A} e sparisce."
    ],
    "ferito": [
     "Il grillo canta a tutto volume fino all'alba: {A} sbadiglia talmente che la mascella si blocca."
    ],
    "male": [
     "Il grillo non smette: {A} gli dà la caccia col calzare, sveglia tutti e va a pulire le stalle."
    ]
   }
  },
  "Il Chihuahua": {
   "tag": "r",
   "bighe": {
    "ok": [
     "Il chihuahua ringhia come un lupo al cavallo di testa: quello scarta terrorizzato e {A} passa.",
     "Il chihuahua vibra tanto che la biga di {A} prende la spinta e sfreccia avanti. ¦ Motore a tremolio."
    ],
    "scappa": [
     "Il chihuahua decide di essere un lupo e va sui monti a fondare un branco. Ciao, {A}."
    ],
    "ferito": [
     "Il chihuahua si attacca coi dentini al pollice di {A} per tutta la corsa: dito a salsiccia."
    ],
    "male": [
     "Il chihuahua trema così forte che le ruote si allentano: {A} va a lavare i muli, con lo straccio."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il chihuahua trema tanto che fa da massaggiatore: {A} si ritrova le spalle sciolte.",
     "Il chihuahua ringhia a tutte le ombre fino all'ultima: {A} dorme con la guardia del corpo."
    ],
    "scappa": [
     "Il chihuahua sente ululare, risponde con la sua vocina e parte a cercare il branco. Saluti a {A}."
    ],
    "ferito": [
     "Il chihuahua trema sul petto di {A} tutta la notte: al mattino restano i brividi."
    ],
    "male": [
     "Il chihuahua attacca il guardiano alle caviglie: {A} sconta raschiando il pavimento della stalla."
    ]
   }
  },
  "La Coccinella": {
   "tag": "",
   "bighe": {
    "ok": [
     "La coccinella si posa sulla mano di {A}: subito il rivale davanti perde una ruota. Che fortuna.",
     "La coccinella cammina sul timone e la biga di {A} trova pista libera da cima a fondo."
    ],
    "scappa": [
     "La coccinella apre le ali e va a portare fortuna a un bambino in tribuna. Ciao, {A}."
    ],
    "ferito": [
     "{A} conta i puntini sulla coccinella in piena curva: un palo, un bernoccolo, sette punti."
    ],
    "male": [
     "La coccinella porta fortuna, ma all'avversario di fianco: la biga di {A} arriva a luci spente."
    ]
   },
   "sotterranei": {
    "ok": [
     "La coccinella si posa sul naso di {A}: porta fortuna, sparisce il mal di testa e la notte vola.",
     "La coccinella mostra i sette puntini: {A} li conta e prima di finire sta già nel mondo dei sogni."
    ],
    "scappa": [
     "La coccinella esce dalla grata col primo raggio di sole. {A} esprime un desiderio e saluta."
    ],
    "ferito": [
     "La coccinella cammina sul braccio di {A} per ore: solletico e niente riposo."
    ],
    "male": [
     "La coccinella si posa sul registro e l'appello salta una riga, quella di {A}: stalle."
    ]
   }
  },
  "Lo Scoiattolo": {
   "tag": "",
   "bighe": {
    "ok": [
     "Lo scoiattolo nasconde la frusta del rivale dietro un sandalo: lui cerca e {A} lo pianta in asso.",
     "Lo scoiattolo ruba la chiavetta di una ruota rivale e la seppellisce: ruota a spasso, {A} avanti."
    ],
    "scappa": [
     "Lo scoiattolo trova un nocciolo enorme, lo abbraccia e rotola via con lui. {A} resta in pista."
    ],
    "ferito": [
     "Lo scoiattolo nasconde una noce nel calzare di {A}: tutta la corsa zoppicando."
    ],
    "male": [
     "Lo scoiattolo ha nascosto le redini di {A}: la biga parte a caso e finisce alle stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Lo scoiattolo tira fuori il suo tesoro di noci: cenetta in cella e {A} si rimette in forze.",
     "Lo scoiattolo copre {A} con la coda soffice: un piumino in miniatura, sonno di lusso."
    ],
    "scappa": [
     "Lo scoiattolo seppellisce una ghianda in un angolo, ci riflette, va a cercare un albero. Ciao, {A}."
    ],
    "ferito": [
     "Lo scoiattolo ha nascosto i calzini di {A} in un muro: stamattina si va a piedi gelati."
    ],
    "male": [
     "Lo scoiattolo ha nascosto le chiavi delle celle nella tunica di {A}, che finisce a pulire le stalle."
    ]
   }
  },
  "Il Riccio Timido": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il riccio timido si chiude a palla e rotola in pista: i rivali sterzano per non pestarlo e {A} passa.",
     "Il rivale mette il piede per spingere: il riccio gli finisce nel sandalo, lui salta e {A} va."
    ],
    "scappa": [
     "Troppa gente sugli spalti: il riccio si vergogna, rotola fino a casa e non saluta {A}."
    ],
    "ferito": [
     "Il riccio per timidezza si nasconde nella tunica di {A}: prurito e ancheggiamenti."
    ],
    "male": [
     "Il riccio si chiude a palla sulla linea e non si apre: {A} aspetta una parola, poi la scopa."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il riccio si apre per la prima volta e offre il pancino: {A} si commuove e sta benissimo.",
     "Il riccio fa la ronda ai rumori nel buio, a palla: {A} russa fino all'alba."
    ],
    "scappa": [
     "Il riccio trova un mucchio di foglie fuori dalla cella e ci va in letargo. {A} non disturba."
    ],
    "ferito": [
     "Il riccio si accoccola sotto il collo di {A}: al mattino il collo è un puntaspilli."
    ],
    "male": [
     "Il riccio si nasconde nello stivale del guardiano: per {A} c'è subito il secchio delle stalle."
    ]
   }
  },
  "Il Gambero": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il gambero va all'indietro e tira la biga al contrario, proprio verso il traguardo. {A} passa.",
     "Il rivale segue il gambero a specchio, si confonde e finisce in retromarcia: {A} va avanti."
    ],
    "scappa": [
     "Il gambero cammina all'indietro fino al mare, senza nemmeno voltarsi a salutare {A}."
    ],
    "ferito": [
     "Il gambero afferra il sandalo di {A} con le chele e tira all'indietro: sedere nella sabbia."
    ],
    "male": [
     "Il gambero parte in retromarcia verso le stalle e lì {A} trova un forcone ad aspettare."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il gambero scioglie i nodi alla schiena di {A} con le chele, camminando all'indietro: che sollievo.",
     "Il gambero cammina all'indietro contando i passi e {A} ride tanto che le paure passano."
    ],
    "scappa": [
     "Il gambero, a ritroso, esce dalla porta e scompare verso lo scolo. {A} saluta le antenne."
    ],
    "ferito": [
     "Il gambero pizzica l'alluce di {A} nel sonno: zoppichio garantito."
    ],
    "male": [
     "Il gambero pizzica il naso del guardiano: a pagare è {A}, con un turno tra le mangiatoie."
    ]
   }
  },
  "Il Cucciolo di Labrador": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il cucciolo di labrador lecca il rivale che si affianca: quello ride, rallenta, {A} scatta.",
     "Il cucciolo abbaia felice alle ruote: i cavalli si girano a guardarlo e fanno strada a {A}."
    ],
    "scappa": [
     "A bordo pista una bambina lancia un bastone: il cucciolo di labrador va con lei e saluta {A}."
    ],
    "ferito": [
     "Il cucciolo lecca gli occhi di {A} in piena curva: per un po' si vede tutto sfocato."
    ],
    "male": [
     "Le redini sanno di salame: il cucciolo di labrador le mastica e {A} finisce la corsa in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il cucciolo di labrador si addormenta sulla pancia di {A}: che pace, niente più freddo.",
     "Che regalo! Il cucciolo porta a {A} un sandalo trovato chissà dove: morale alle stelle."
    ],
    "scappa": [
     "Il cucciolo sente il richiamo delle polpette in cucina, scodinzola a {A} e non torna più."
    ],
    "ferito": [
     "Il cucciolo ha masticato un calzare: {A} cammina con un sandalo solo, e zoppica."
    ],
    "male": [
     "Il cucciolo mastica il registro delle guardie: {A} paga con un turno lungo alle stalle."
    ]
   }
  },
  "Il Vecchio Cane Sordo": {
   "tag": "",
   "bighe": {
    "ok": [
     "Un ruggito dagli spalti fa scappare tutti i cavalli: il vecchio cane sordo non sente e {A} passa.",
     "Il vecchio cane trotta piano ma dritto, senza farsi distrarre da nessuno: {A} arriva avanti."
    ],
    "scappa": [
     "Per la prima volta il vecchio cane capisce una parola: «pensione». Se ne va, ciao {A}."
    ],
    "ferito": [
     "Il vecchio cane si ferma a fare la siesta sul piede di {A}: piede addormentato."
    ],
    "male": [
     "Il «via» non arriva alle orecchie del vecchio cane: {A} resta in partenza e finisce tra la paglia."
    ]
   },
   "sotterranei": {
    "ok": [
     "Ululati, catene, tuoni: il vecchio cane sordo dorme beato e {A} impara da lui.",
     "Sul ginocchio dolorante c'è il muso caldo del vecchio cane: al mattino {A} è in gran forma."
    ],
    "scappa": [
     "Il vecchio cane decide di andare a vivere col nipote del guardiano, che ha il camino. Ciao, {A}."
    ],
    "ferito": [
     "Il vecchio cane russa nell'orecchio di {A} fino all'alba: ora bisogna ripetere tutto due volte."
    ],
    "male": [
     "{A} urla al vecchio cane sordo di stare zitto: il guardiano si sveglia, e son turni di stalla."
    ]
   }
  },
  "Il Porcellino d'India": {
   "tag": "r",
   "bighe": {
    "ok": [
     "C'è una foglia d'insalata oltre il traguardo: il porcellino d'India fischia e la biga di {A} scatta.",
     "Il porcellino d'India fischia e i rivali credono allo stop: frenano tutti, {A} no."
    ],
    "scappa": [
     "Sul banco di un ortolano c'è una lattuga gigante: il porcellino d'India ci va. Addio, {A}."
    ],
    "ferito": [
     "Il porcellino d'India fischia nell'orecchio di {A} per tutta la corsa: la testa rimbomba."
    ],
    "male": [
     "L'insalata sta dietro: il porcellino d'India fischia, la biga torna indietro e {A} chiude in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "Un ciuffo caldo nel collo che fischietta piano: col porcellino d'India {A} passa una notte beata.",
     "Passa il carretto dei pasti e il porcellino d'India fischia in tempo: {A} mangia e torna in forze."
    ],
    "scappa": [
     "Nell'orto delle guardie il porcellino d'India si sistema e di {A} non ne vuole più sapere."
    ],
    "ferito": [
     "Alle quattro il porcellino d'India fischia per l'insalata: {A} scatta su e picchia la testa."
    ],
    "male": [
     "Un fischio del porcellino d'India sveglia il guardiano: per {A} si apre un turno di stalla."
    ]
   }
  },
  "La Mosca Dispettosa": {
   "tag": "",
   "bighe": {
    "ok": [
     "La mosca ronza dentro l'elmo del capofila: lui se lo toglie, ci guarda dentro e {A} lo sorpassa.",
     "La mosca si posa sul naso del cavallo rivale: starnuto, curva storta, {A} infila l'interno."
    ],
    "scappa": [
     "La mosca si accorge di un banco di fichi al mercato e saluta {A}, sempre senza farsi prendere."
    ],
    "ferito": [
     "La mosca punta {A}: per schivarla si sbanda, e il mantello resta appeso a un palo."
    ],
    "male": [
     "La mosca si posa sul cavallo di {A}: scatto all'indietro, biga nel letame, scopa in mano."
    ]
   },
   "sotterranei": {
    "ok": [
     "La mosca tormenta il guardiano che russa: quello scappa, e {A} dorme in silenzio perfetto.",
     "Nessuno prende la mosca, ma a inseguirla {A} fa tanta ginnastica: la schiena si raddrizza."
    ],
    "scappa": [
     "La mosca trova un buco nel muro, fa un ultimo ronzio sul naso di {A} e se ne va."
    ],
    "ferito": [
     "La mosca cammina sul naso di {A} tutta la notte: al mattino occhi a palla e sbadigli."
    ],
    "male": [
     "{A} insegue la mosca e rovescia il secchio sul capo guardiano: punizione, stalle e forcone."
    ]
   }
  },
  "La Formica": {
   "tag": "",
   "bighe": {
    "ok": [
     "La formica infila una briciola sotto la ruota del rivale: lui sobbalza e {A} lo supera.",
     "La formica sale sul cavallo di testa e gli fa il solletico: quello scarta e {A} sfila."
    ],
    "scappa": [
     "La formica sente il profumo di un picnic in tribuna, chiama le sorelle e saluta {A}."
    ],
    "ferito": [
     "La formica si arrampica nella tunica di {A} in curva: balletto involontario, caviglia storta."
    ],
    "male": [
     "La formica trascina la biga con forza da cento volte: avanti di un dito. {A} va in stalla."
    ]
   },
   "sotterranei": {
    "ok": [
     "La formica porta una briciola di pane grande cento volte lei: {A} cena e dorme contando le formiche.",
     "La formica cammina sulla schiena di {A} e scioglie il punto giusto: un massaggio di precisione."
    ],
    "scappa": [
     "La formica ritrova il suo formicaio dietro un sasso: casa dolce casa. {A} fa ciao col mignolo."
    ],
    "ferito": [
     "La formica sale nell'orecchio di {A}: tutta la notte un passettino nella testa."
    ],
    "male": [
     "La formica porta nella cella il dolce del guardiano, briciola per briciola: {A} paga in stalla."
    ]
   }
  },
  "Il Capretto Appena Nato": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il capretto traballa in pista e tutte le bighe rallentano per non toccarlo: {A} sfila piano.",
     "Il capretto bela e la sua mamma entra in pista a cercarlo, sbarrando i rivali. {A} passa."
    ],
    "scappa": [
     "La mamma capra lo richiama dagli spalti: il capretto traballa da lei. Ciao, {A}."
    ],
    "ferito": [
     "{A} tiene il capretto in braccio tutta la corsa: un braccio solo per le redini, spalla storta."
    ],
    "male": [
     "Il capretto crolla sulle redini e {A} non osa svegliarlo: il giro finisce tra la paglia."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il capretto si accuccia in braccio a {A}: a guardarlo passa la stanchezza e tutto il resto.",
     "Il capretto bela piano e lecca il mento di {A}: tenerezza tale che al mattino va tutto a meraviglia."
    ],
    "scappa": [
     "Il capretto traballa fino alla porta, dove la mamma capra lo aspetta. Saluti a {A}."
    ],
    "ferito": [
     "Il capretto bela ogni mezz'ora: {A} non chiude occhio e sbadiglia fino a sera."
    ],
    "male": [
     "Il capretto bela così forte nel corridoio che il guardiano manda {A} a mungere nelle stalle."
    ]
   }
  },
  "La Libellula": {
   "tag": "",
   "bighe": {
    "ok": [
     "La libellula resta ferma davanti al naso del cavallo in testa: quello diventa strabico e {A} passa. ¦ Occhi a chiocciola.",
     "La libellula scatta all'improvviso, i rivali si voltano a seguirla e la biga di {A} scivola avanti."
    ],
    "scappa": [
     "La libellula scatta verso un laghetto fresco, lampo blu, e {A} non la rivede più."
    ],
    "ferito": [
     "La libellula gira intorno alla testa di {A}, che la segue con gli occhi e si prende un capogiro."
    ],
    "male": [
     "La libellula resta ferma in aria e {A} la fissa a bocca aperta: la biga non parte e tocca mungere le capre."
    ]
   },
   "sotterranei": {
    "ok": [
     "Zanzare in cella: la libellula le scaccia tutte con due scatti e {A} dorme senza un solo pizzico.",
     "La libellula sbatte le ali vicino alla fronte di {A}: un ventaglio finissimo che regala sogni freschi. ¦ Aria condizionata di lusso."
    ],
    "scappa": [
     "La libellula infila una fessura nel muro, attirata dalla luna, e lascia {A} al buio."
    ],
    "ferito": [
     "La libellula si posa sul naso di {A}, che dorme a occhi storti e si sveglia con il mal di testa."
    ],
    "male": [
     "La libellula ronza nell'orecchio del carceriere: punizione per {A}, pulire le stalle."
    ]
   }
  },
  "Il Ragnetto": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il ragnetto tesse una ragnatela tra le ruote rivali: si incollano insieme e {A} passa.",
     "Il ragnetto si cala sul naso del gigante rivale: quello grida, molla le redini e {A} lo supera."
    ],
    "scappa": [
     "Il ragnetto trova una colonna perfetta per la tela, saluta {A} con una zampetta e ci resta."
    ],
    "ferito": [
     "Il ragnetto tesse sull'elmo di {A} senza fermarsi: a fine corsa la testa è chiusa in un bozzolo."
    ],
    "male": [
     "Il ragnetto incolla le redini di {A} con la tela: la biga tira dritto e finisce la gara tra le mangiatoie."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il ragnetto tesse un'amaca sottile sopra il letto: {A} dorme senza una mosca. Che notte.",
     "Il gigante della cella accanto scorge il ragnetto e scappa: {A} si gode tutto il silenzio."
    ],
    "scappa": [
     "Il ragnetto trova una crepa umida con tante mosche, saluta {A} e ci mette su casa."
    ],
    "ferito": [
     "Il ragnetto fa la tela proprio sul viso di {A}: sveglia con una maschera appiccicosa."
    ],
    "male": [
     "Il ragnetto si cala nell'orecchio del guardiano, che strilla fino all'alba: {A} va in punizione tra i muli."
    ]
   }
  },
  "Il Canarino": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il canarino sulla spalla fischia il segnale di partenza in anticipo: i rivali si confondono, {A} no.",
     "Il canarino cinguetta nell'orecchio del cavallo davanti, che si ferma a ballare: {A} lo sorpassa."
    ],
    "scappa": [
     "Il canarino vede un pergolato pieno di miglio, saluta la spalla di {A} e ci si trasferisce."
    ],
    "ferito": [
     "Il canarino fa i bisogni sulla spalla di {A} proprio sul più bello: tunica da cambiare e una gran vergogna. ¦ E porta pure fortuna, dicono."
    ],
    "male": [
     "Il canarino canta in curva e i cavalli lo seguono fin dentro le stalle: {A} ci resta, con la scopa."
    ]
   },
   "sotterranei": {
    "ok": [
     "All'alba il canarino canta piano sulla spalla di {A}: un risveglio dolce, fresco, forma al massimo. ¦ Gallo in formato tascabile.",
     "Nella cella nera il canarino fischia un motivetto allegro: il buio fa meno paura e {A} dorme."
    ],
    "scappa": [
     "Il canarino trova la finestrella aperta, fa un ultimo trillo a {A} e prende il volo."
    ],
    "ferito": [
     "Il canarino canta a tutta voce alle quattro di notte: {A} si alza con le orecchie che fischiano."
    ],
    "male": [
     "Il canarino intona l'inno dei rivali in faccia al guardiano: {A} finisce a spazzare la stalla degli asini."
    ]
   }
  },
  "La Talpa": {
   "tag": "",
   "bighe": {
    "ok": [
     "Un buco compare davanti al rivale, opera della talpa: quello sprofonda con la ruota e {A} gira largo.",
     "La talpa rispunta dal terreno davanti al cavallo di testa: quello si ferma, {A} passa."
    ],
    "scappa": [
     "Giù nella sabbia, su in un orto oltre le mura: la talpa ha traslocato e {A} saluta."
    ],
    "ferito": [
     "Ruota nel buco della talpa: {A} batte il mento e i denti tintinnano."
    ],
    "male": [
     "La talpa, che non ci vede, guida dritto nelle stalle: {A} non fa in tempo a sterzare e prende la scopa."
    ]
   },
   "sotterranei": {
    "ok": [
     "Nel pagliericcio la talpa prepara una buca soffice: {A} ci dorme come in un nido.",
     "Sotto la cella la talpa trova una fonte calda: {A} immerge i piedi e al mattino è in gran forma."
    ],
    "scappa": [
     "Un tunnel porta la talpa dritta nella cucina dell'imperatore, e non torna più. {A} resta."
    ],
    "ferito": [
     "Scava scava, la talpa fa crollare il letto a metà notte: {A} si sveglia col torcicollo."
    ],
    "male": [
     "La talpa rispunta dal pavimento delle guardie: {A} ripaga il buco spalando letame."
    ]
   }
  },
  "Il Geco": {
   "tag": "",
   "bighe": {
    "ok": [
     "La ruota traballa: il geco ci si incolla e la tiene insieme fino in fondo. La biga di {A} regge.",
     "Il geco si piazza sull'elmo del guidatore davanti, proprio sugli occhi: quello sbanda e {A} va avanti."
    ],
    "scappa": [
     "Il geco salta sul muro dell'arena, trova una crepa fresca e saluta {A} con la coda."
    ],
    "ferito": [
     "Il geco trova comodo il naso di {A} e non si stacca più: naso rosso per tre giorni."
    ],
    "male": [
     "Il geco si incolla alla mano di {A} e le redini pendono: la biga va dritta alle stalle e lì si ferma."
    ]
   },
   "sotterranei": {
    "ok": [
     "Soffitto pieno di zanzare: il geco le mangia a una a una e {A} dorme senza grattarsi. ¦ Cena a buffet.",
     "Sulla schiena dolorante di {A} il geco fa da cerotto fresco: la contrattura sparisce nella notte."
    ],
    "scappa": [
     "Il geco sale sul soffitto, scova un buco, fa un saluto a {A} e passa al piano di sopra."
    ],
    "ferito": [
     "Il geco cade dal soffitto dentro la tunica di {A}, che salta per la cella e batte il gomito."
    ],
    "male": [
     "Il geco fa cadere la lampada sul materasso del guardiano: per {A} è turno di forcone."
    ]
   }
  },
  "L'Ostrica": {
   "tag": "",
   "bighe": {
    "ok": [
     "L'ostrica si chiude di scatto sulle redini e le tiene strette: la biga di {A} non sbanda più.",
     "L'ostrica si apre, ne esce una perla che rotola: il rivale scende a raccoglierla e {A} passa."
    ],
    "scappa": [
     "L'ostrica rotola giù dalla biga, plop nel canale, e parte per il mare: {A} la saluta."
    ],
    "ferito": [
     "L'ostrica si chiude di colpo sul dito di {A}: dito gonfio e viola fino a sera."
    ],
    "male": [
     "{A} si ferma a spiare se dentro l'ostrica c'è la perla: la gara finisce, e il posto nuovo è tra i muli."
    ]
   },
   "sotterranei": {
    "ok": [
     "L'ostrica si schiude e regala a {A} una perla: la stanchezza passa e il sonno è da ricchi.",
     "{A} parla tutta la notte all'ostrica, che non risponde mai: crolla di noia e si sveglia in forma. ¦ Il miglior ascoltatore."
    ],
    "scappa": [
     "Un rivolo d'acqua entra in cella, l'ostrica ci si lascia portare verso il mare e {A} la saluta."
    ],
    "ferito": [
     "{A} dorme con l'ostrica sotto il fianco: al mattino un bel segno a conchiglia, che fa male."
    ],
    "male": [
     "Il guardiano cerca la perla dentro l'ostrica e si pizzica: {A} finisce ai secchi delle stalle."
    ]
   }
  },
  "Il Polpetto": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il polpetto tiene le redini con otto braccine: non ne scappa neanche una e {A} fa tutte le curve. ¦ Otto mani e nessuna in più.",
     "Il polpetto schizza inchiostro sugli occhiali del rivale davanti: quello sbanda e {A} passa."
    ],
    "scappa": [
     "Il polpetto vede il secchio d'acqua di un venditore di cozze, ci si tuffa e lascia {A} in pista."
    ],
    "ferito": [
     "Il polpetto si attacca con tutte le ventose al braccio di {A}: braccio pieno di cerchietti."
    ],
    "male": [
     "Il polpetto annoda le redini a fiocco: la biga non gira più e {A} va al deposito del letame."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il polpetto fa a {A} un massaggio con otto braccine: non resta un nodo in tutto il corpo. ¦ Otto mani, prezzo di uno.",
     "Il polpetto rimbocca la coperta di {A} con otto braccine: non passa un filo d'aria fino al mattino."
    ],
    "scappa": [
     "Il polpetto scende nel tombino dell'acqua piovana, saluta {A} con una braccina e va in mare."
    ],
    "ferito": [
     "Il polpetto dorme sulla faccia di {A} come una maschera: al mattino restano i segni delle ventose."
    ],
    "male": [
     "Il polpetto inchiostra la parete della cella: per ridipingerla {A} passa a lavare i cavalli."
    ]
   }
  },
  "La Zanzara": {
   "tag": "",
   "bighe": {
    "ok": [
     "La zanzara ronza nell'orecchio del rivale davanti: quello si schiaffeggia, molla le redini e {A} passa. ¦ Il nemico invisibile.",
     "La zanzara punge il naso del cavallo in testa, che si ferma a grattarsi su un palo: {A} fila."
    ],
    "scappa": [
     "La zanzara trova un pubblico intero sugli spalti, tutto da pungere, e lascia {A} senza salutare."
    ],
    "ferito": [
     "La zanzara ronza intorno alla testa di {A}, che si dà una manata sul naso in piena curva."
    ],
    "male": [
     "La zanzara punge l'imperatore in pieno naso: {A} paga il disturbo col secchio dei somari."
    ]
   },
   "sotterranei": {
    "ok": [
     "La zanzara va a tormentare la guardia che voleva svegliare tutti: {A} dorme fino a tardi.",
     "La zanzara si posa sul muro e aspetta l'alba: ronza piano una sola volta e {A} si sveglia in forma."
    ],
    "scappa": [
     "La zanzara esce dalla grata verso una festa di piazza, piena di caviglie, e {A} resta in pace."
    ],
    "ferito": [
     "La zanzara punge {A} sul naso nel cuore della notte: un naso rosso e gonfio come una patata."
    ],
    "male": [
     "La zanzara punge il capo guardiano su una palpebra: punizione per {A}, secchio nelle stalle."
    ]
   }
  },
  "La Cicala": {
   "tag": "r",
   "bighe": {
    "ok": [
     "La cicala frinisce così forte che i rivali non sentono il via: {A} parte e loro restano lì.",
     "La cicala suona a ritmo in mezzo alla biga: {A} sposta il peso a tempo e non sbanda mai."
    ],
    "scappa": [
     "La cicala sente un coro di cicale nel pino oltre le mura e va a fare la solista. {A} applaude. ¦ Carriera nel pino."
    ],
    "ferito": [
     "La cicala si mette a cantare dentro l'elmo di {A}: fischio nelle orecchie fino a domani."
    ],
    "male": [
     "Incantati dalla cicala, i cavalli si fermano ad ascoltare e la gara è persa: {A} passa tra i somari."
    ]
   },
   "sotterranei": {
    "ok": [
     "La cicala frinisce senza sosta e copre gli scricchiolii paurosi: {A} si addormenta come in campagna.",
     "Notte afosa, la cicala frinisce lenta: {A} sogna le vacanze e si sveglia col sorriso."
    ],
    "scappa": [
     "La cicala vede la luna dalla grata, vola fuori a cantare sotto un albero e {A} resta in pace."
    ],
    "ferito": [
     "A due dita dal cuscino la cicala strepita fino all'alba: {A} si alza con due occhiaie enormi. ¦ Il concerto non aveva il tasto stop."
    ],
    "male": [
     "Il carceriere non ne può più della cicala e punisce {A}: da domani forcone e stalle."
    ]
   }
  },
  "Il Ghiro": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il ghiro dorme così beato sulla biga che i cavalli rivali sbadigliano e rallentano: {A} passa.",
     "Il rivale vede il ghiro che dorme e rallenta per non svegliarlo: intanto {A} passa in punta di ruote."
    ],
    "scappa": [
     "Il ghiro si sveglia una volta sola, vede un tronco cavo e ci si va ad addormentare. {A} saluta."
    ],
    "ferito": [
     "Il ghiro insegna il suo mestiere: {A} si addormenta in corsa e batte il mento sul bordo."
    ],
    "male": [
     "Il ghiro sbadiglia in faccia a {A}: sonno fino a sera, gara persa e un risveglio col forcone in mano."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il ghiro dà una lezione di sonno profondo: {A} lo copia e al mattino è in forma perfetta. ¦ Maestro in materia.",
     "Il ghiro tiepido si arrotola sul collo di {A} come un cuscino: la migliore notte dell'anno."
    ],
    "scappa": [
     "Il ghiro trova una botte piena di nocciole, ci si infila per l'inverno e {A} non lo rivede."
    ],
    "ferito": [
     "Il ghiro nasconde le sue nocciole sotto la schiena di {A}: al mattino la schiena è tutta bozzi."
    ],
    "male": [
     "Il ghiro fa dormire anche {A} fino a mezzogiorno: l'appello è saltato e tocca la scopa. ¦ Allievo troppo diligente."
    ]
   }
  },
  "Il Girino": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il girino nel bicchiere fa da livella: {A} lo guarda, tiene la biga dritta e non si ribalta.",
     "Un rivale vede il girino nel bicchiere di {A}, si incuriosisce a guardare e finisce fuori pista."
    ],
    "scappa": [
     "Oggi il girino si ritrova una zampa: salta fuori dal bicchiere di {A} e va a farsi rana. ¦ Cresciuto in fretta."
    ],
    "ferito": [
     "In curva il bicchiere del girino si rovescia in faccia a {A}: occhi bagnati e naso che pizzica."
    ],
    "male": [
     "{A} rallenta per non far schizzare il girino: taglia il traguardo dopo tutti e va a riempire abbeveratoi."
    ]
   },
   "sotterranei": {
    "ok": [
     "{A} passa la notte a contare le zampe nuove del girino, ride di gioia e dimentica ogni acciacco. ¦ Puericultura notturna.",
     "Il girino fa piccole bollicine nel bicchiere: plop, plop, e {A} dorme senza pensare a niente."
    ],
    "scappa": [
     "All'alba il girino ha quattro zampe: saluta {A} con un gracidio e salta nel pozzo."
    ],
    "ferito": [
     "Il girino schizza nel buio e {A} passa la notte a riprenderlo col cucchiaio: schiena a pezzi."
    ],
    "male": [
     "{A} cerca il girino al buio e sveglia tutta la prigione: punizione, fieno ai muli."
    ]
   }
  },
  "Il Pinguino": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il pinguino scivola di pancia sulla pista, i rivali lo schivano sterzando e {A} va dritto.",
     "Il pinguino si siede sulla biga, elegantissimo, e i rivali si fermano per inchinarsi: {A} passa. ¦ Il frac non si discute."
    ],
    "scappa": [
     "Il pinguino, accaldato, vede il carretto dei sorbetti, ci scivola dentro e resta. {A} saluta. ¦ Gusto limone."
    ],
    "ferito": [
     "Il pinguino si tuffa di pancia tra i piedi di {A}: scivolone e sedere dolorante."
    ],
    "male": [
     "Il pinguino suda, si siede e si rifiuta di muoversi: gara persa, e {A} va a pulire la mangiatoia."
    ]
   },
   "sotterranei": {
    "ok": [
     "Caldo soffocante in cella: il pinguino si incolla fresco al fianco di {A}. Che sollievo.",
     "Il pinguino scivola di pancia avanti e indietro, serissimo: {A} ride, si rilassa e dorme come un sasso."
    ],
    "scappa": [
     "Il pinguino scova il deposito del ghiaccio sotto le celle, ci si infila e {A} resta al caldo."
    ],
    "ferito": [
     "Il pinguino si sdraia sul petto di {A} per cercare fresco: torace intorpidito e starnuto."
    ],
    "male": [
     "Il pinguino svuota la scorta di ghiaccio dell'imperatore: {A} paga il debito in stalla."
    ]
   }
  },
  "Il Carlino": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il carlino seduto sulla biga ansima così forte che i rivali si voltano preoccupati. {A} passa. ¦ Tranquilli, è solo un carlino.",
     "Il carlino fa la faccia offesa al guidatore in testa: quello si ferma a chiedere scusa e {A} fila."
    ],
    "scappa": [
     "Il carlino si offende per uno schiocco di frusta, lascia {A} e va a vivere da una signora."
    ],
    "ferito": [
     "Il carlino scambia il piede di {A} per un cuscino e ci si siede in corsa: piede informicolato."
    ],
    "male": [
     "Il carlino si siede sulle redini per riposare: la biga resta al via e {A} passa a pettinare la coda ai muli."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il carlino russa come un vecchio zio: {A} si sente a casa, ride e dorme fino al mattino. ¦ Zio a quattro zampe.",
     "Freddo in cella: il carlino si infila sotto la coperta di {A} e scalda i piedi come un mattone caldo."
    ],
    "scappa": [
     "Il carlino si offende per il cuscino duro, esce a testa alta e va a dormire dalla guardia. {A} resta."
    ],
    "ferito": [
     "Il carlino dorme sulla faccia di {A}: al mattino un gran raffreddore e peli in bocca."
    ],
    "male": [
     "Il carlino russa tanto da svegliare il capo: {A} finisce nelle stalle con la carriola."
    ]
   }
  },
  "La Stella Marina": {
   "tag": "",
   "bighe": {
    "ok": [
     "Sul naso del rivale davanti si appiccica la stella marina: quello si toglie l'elmo, sbanda, {A} passa.",
     "Il rivale vede la stella marina sulla biga di {A}, chiude gli occhi per un desiderio e finisce fuori."
    ],
    "scappa": [
     "Spinta dal vento, la stella marina rotola fino a un canale e saluta {A} con una punta."
    ],
    "ferito": [
     "Il braccio di {A} piace alla stella marina, che non si stacca più: ventose rosse per giorni."
    ],
    "male": [
     "Incollata al mozzo, la stella marina blocca la ruota: {A} passa il resto dei Giochi a strigliare."
    ]
   },
   "sotterranei": {
    "ok": [
     "{A} vede la stella marina brillare nel buio, esprime un desiderio e dorme beatamente. ¦ Il desiderio era dormire.",
     "La stella marina cammina piano sulla schiena di {A} con le sue ventose: al mattino, schiena nuova."
    ],
    "scappa": [
     "La stella marina sente gorgogliare il tombino e torna al mare: a {A} resta un'impronta sul cuscino."
    ],
    "ferito": [
     "Una guancia appiccicosa: la stella marina ha dormito su {A}, che si sveglia con un timbro. ¦ Cartolina dal mare."
    ],
    "male": [
     "La stella marina si incolla sul naso del capo guardiano: per punizione {A} va a strigliare i muli."
    ]
   }
  },
  "Il Gabbiano Affamato": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il panino del guidatore in testa sparisce nel becco del gabbiano: quello lo insegue a piedi e {A} passa. ¦ Pranzo al volo.",
     "Picchiata del gabbiano sulla merenda dei cavalli rivali: quelli si fermano e {A} sfila."
    ],
    "scappa": [
     "Reti piene giù al porto: il gabbiano molla {A} senza nemmeno un saluto. ¦ Priorità chiare."
    ],
    "ferito": [
     "Il gabbiano punta il panino di {A} e becca pure il dito: dito gonfio come un salsicciotto."
    ],
    "male": [
     "Il gabbiano si porta via lo spuntino dell'imperatore: {A} paga il conto spalando le stalle."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il gabbiano difende dai topi il pane di {A}, con molto interesse: notte tranquilla e sonno beato.",
     "All'alba arriva una frittella rubata dal gabbiano: colazione a letto per {A}, che rinasce."
    ],
    "scappa": [
     "Il gabbiano scopre che in cella non si mangia niente, lancia un grido a {A} e torna al porto."
    ],
    "ferito": [
     "Il gabbiano scambia i lacci di {A} per vermi e se li becca: sandalo sfasciato."
    ],
    "male": [
     "Dispensa del carcere spolpata dal gabbiano: {A} sconta il debito col secchio in stalla."
    ]
   }
  },
  "La Falena": {
   "tag": "",
   "bighe": {
    "ok": [
     "La falena vola verso la torcia in mano al rivale: quello si distrae a scacciarla e {A} passa.",
     "La falena punta la torcia del traguardo senza esitare: {A} la segue dritto, senza sbandare."
    ],
    "scappa": [
     "La falena vede tremare le mille torce del palco imperiale e va a vivere lì. {A} saluta. ¦ Vita notturna garantita."
    ],
    "ferito": [
     "La falena sbatte sul viso di {A} mentre cerca la torcia: starnuto e occhi storti."
    ],
    "male": [
     "La falena porta la biga dietro ogni torcia che vede: la gara finisce e {A} va in stalla con la paletta."
    ]
   },
   "sotterranei": {
    "ok": [
     "La falena batte le ali intorno al lumino, ritmica: {A} la segue con gli occhi e dorme benissimo.",
     "La falena fa la guardia al lumino tutta la notte: il buio non fa più paura e {A} riposa sodo."
    ],
    "scappa": [
     "La falena vede la torcia in fondo al corridoio, poi quella dopo, e {A} non la vede più."
    ],
    "ferito": [
     "La falena sbatte nel buio contro il naso di {A}: notte a occhi aperti e naso solleticato."
    ],
    "male": [
     "La falena svolazza sulla faccia del capo guardiano, che perde la conta dei prigionieri: {A} finisce ai muli."
    ]
   }
  },
  "Il Paguro": {
   "tag": "",
   "bighe": {
    "ok": [
     "Il paguro trova un'ottima casa: l'elmo del guidatore davanti. Quello lo rincorre e {A} passa.",
     "Il paguro si sistema nel mozzo della ruota di {A} come in una casetta: la ruota non sbanda più. ¦ Affitto gratis."
    ],
    "scappa": [
     "Il paguro trova un barattolo più bello sul carretto delle olive e trasloca. {A} lo saluta."
    ],
    "ferito": [
     "Il paguro cerca casa nel sandalo di {A} in piena corsa: dito pizzicato e zoppicata."
    ],
    "male": [
     "Il paguro prende casa nel mozzo e la ruota si blocca: gara persa, e {A} finisce a spalare letame."
    ]
   },
   "sotterranei": {
    "ok": [
     "Il paguro trova casa nel buco da cui entrava lo spiffero e lo tappa: {A} dorme al caldo.",
     "Il paguro trasloca di conchiglia sotto gli occhi di {A}, che ride così tanto da scordare i guai."
    ],
    "scappa": [
     "Il paguro trova una conchiglia di lusso nella bisaccia di un mercante e se ne va con quella. {A} resta."
    ],
    "ferito": [
     "Il paguro si sceglie come casa l'orecchio di {A}: tre ore a scrollare la testa. ¦ Bella zona, centrale."
    ],
    "male": [
     "Il paguro si trasferisce nel fischietto del carceriere, che per punizione manda {A} a badare ai somari."
    ]
   }
  },
  "L'Imperatrice": {
   "tag": "",
   "arsura": {
    "ok": [
     "Acqua finita: l'imperatrice manda giù la sua brocca personale, col limone. {A} rinasce al primo sorso.",
     "Sole a picco: l'imperatrice sussurra due parole al marito e il suo ombrellone si sposta sopra {A}. ¦ Il marito intanto si scotta."
    ],
    "perde": [
     "L'imperatrice scende a portare l'acqua a {A}, scopre le bancarelle e non torna più su."
    ],
    "ferito": [
     "Niente acqua? L'imperatrice lancia la brocca dal palco: atterra in testa a {A} e non viene più via."
    ],
    "male": [
     "L'imperatrice sussurra «acqua» al marito, lui capisce «stalla»: {A} parte col secchio in mano."
    ]
   },
   "pollice": {
    "ok": [
     "«Se abbassi quel dito stasera cucini tu», dice l'imperatrice: il pollice scatta su per {A}.",
     "L'imperatore esita: l'imperatrice gli prende il pollice, glielo gira in su e applaude per {A}."
    ],
    "perde": [
     "L'imperatrice ottiene il pollice su per {A}, ma in cambio deve seguire il marito in guerra: addio tifo."
    ],
    "ferito": [
     "Pollice in bilico: l'imperatrice bisbiglia tanto a lungo che {A}, col naso in su, ha il torcicollo."
    ],
    "male": [
     "L'imperatrice difende {A}, poi col marito passa a parlare di suocere: lui, nervoso, punta il dito a terra."
    ]
   }
  },
  "Il Senatore Più Anziano": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sotto il sole il senatore più anziano si alza per bere: per rispetto si alzano tutti e l'acqua arriva a {A}.",
     "Gli otri sono vuoti: il senatore più anziano sventola la sua toga immensa e fa vento fresco a {A}."
    ],
    "perde": [
     "Il senatore più anziano inizia un discorso sull'acqua di {A}: lo portano via ancora parlando."
    ],
    "ferito": [
     "Il senatore più anziano offre a {A} l'acqua che conserva da quando era giovane: singhiozzo fino a sera."
    ],
    "male": [
     "Il senatore più anziano spiega le virtù della sete per un'ora: {A} si arrende e va a pettinare i muli."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice sta per calare: il senatore più anziano attacca un discorso così lungo che {A} passa per noia.",
     "Si vota: il senatore si alza per {A}, tutti lo imitano e anche l'imperatore copia col pollice su."
    ],
    "perde": [
     "Il senatore più anziano strappa il sì per {A}, poi annuncia il suo pensionamento e parte per la campagna."
    ],
    "ferito": [
     "In attesa del verdetto il senatore parla a {A} per ore: orecchie calde e ginocchia molli."
    ],
    "male": [
     "Il senatore più anziano dimentica chi difende e loda il rivale: per {A} una carriola e tanta paglia."
    ]
   }
  },
  "Il Comandante della Guardia Imperiale": {
   "tag": "",
   "arsura": {
    "ok": [
     "La sete morde: il comandante della guardia fa aprire il cancello della fontana e lascia entrare {A}.",
     "Sotto il solleone dieci guardie, per ordine del comandante, tengono gli scudi a tettoia sopra {A}."
    ],
    "perde": [
     "Il comandante della guardia va a prendere l'acqua per {A}, lascia il posto e viene spedito al confine."
    ],
    "ferito": [
     "Il comandante spalanca di colpo il portone della fontana, proprio sul naso di {A}: beve e si tiene il naso."
    ],
    "male": [
     "Il comandante sbaglia cancello: dietro c'è la stalla e le guardie richiudono alle spalle di {A}."
    ]
   },
   "pollice": {
    "ok": [
     "Il comandante fa presentare le armi, l'imperatore risponde col dito in alto e {A} passa.",
     "Verdetto in corso: il comandante spalanca tutti i cancelli e {A} se ne va prima che il dito si muova."
    ],
    "perde": [
     "Il comandante difende {A} disobbedendo all'imperatore: degradato, va a fare la guardia a un faro."
    ],
    "ferito": [
     "Il comandante fa sbattere le lance per chiedere il sì: {A} ha le orecchie che cantano."
    ],
    "male": [
     "Il comandante ordina «arrestate quello!» indicando un ladro, ma le guardie portano {A} in stalla."
    ]
   }
  },
  "Il Banchiere di Roma": {
   "tag": "",
   "arsura": {
    "ok": [
     "Acqua finita: il banchiere compra al volo il carretto dell'ambulante e lo regala tutto a {A}.",
     "Sotto il sole il banchiere paga l'arbitro per una pausa: {A} beve all'ombra mentre gli altri sudano."
    ],
    "perde": [
     "Il banchiere paga da bere a {A}, poi vede quanto costa l'acqua all'arena e va ad aprire un chiosco."
    ],
    "ferito": [
     "Il banchiere butta un sacchetto di monete all'acquaiolo: atterra sul piede di {A}, che ora zoppica."
    ],
    "male": [
     "Il banchiere dà l'acqua a {A} con gli interessi: per pagarli tocca spalare nelle stalle da subito."
    ]
   },
   "pollice": {
    "ok": [
     "L'imperatore tiene il dito a mezz'aria: il banchiere gli condona un debito e il pollice va su per {A}.",
     "Momento del verdetto: il banchiere tossisce e sventola una cambiale imperiale. {A} passa il turno."
    ],
    "perde": [
     "Il banchiere compra il pollice su per {A}, resta senza un soldo e va a vendere olive in provincia."
    ],
    "ferito": [
     "Il banchiere lancia monete per comprare il pollice su: una rimbalza in fronte a {A}. Bernoccolo."
    ],
    "male": [
     "Sta per calare il pollice e il banchiere non paga: {A} non è un buon affare. Forcone e stalle."
    ]
   }
  },
  "L'Architetto dell'Arena": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sabbia rovente: l'architetto pesta una mattonella e sotto i piedi di {A} si apre una cantina fresca.",
     "Manca da bere: l'architetto svela un passaggio segreto e porta a {A} una brocca ghiacciata."
    ],
    "perde": [
     "L'architetto cerca un tubo d'acqua per {A}, si infila in una botola e non ne esce più: studierà i sotterranei."
    ],
    "ferito": [
     "Cercando acqua, l'architetto apre una botola sotto i piedi di {A}: trovato il pozzo, sbucciato il ginocchio."
    ],
    "male": [
     "L'architetto tira la leva sbagliata: una botola scarica {A} nella mangiatoia, con sete e tutto il resto."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito scende: l'architetto aziona il palco girevole e l'imperatore, voltato, dà il sì a {A}.",
     "Al momento del voto l'architetto fa salire dal pavimento il buffet: l'imperatore, a bocca piena, grazia {A}."
    ],
    "perde": [
     "L'architetto salva {A} promettendo all'imperatore una piscina in camera: chiude il cantiere e va a palazzo."
    ],
    "ferito": [
     "Si vota: l'architetto fa uscire {A} da una botola trionfale, ma la spinta fa sbattere il mento."
    ],
    "male": [
     "L'architetto fa salire il palco a molla, l'imperatore vola e si arrabbia: {A} alle stalle col forcone."
    ]
   }
  },
  "La Regina in Visita": {
   "tag": "",
   "arsura": {
    "ok": [
     "Fa caldo da svenire: la regina in visita chiede ghiaccio e, per non offenderla, ne arriva anche a {A}.",
     "La regina in visita presta il suo baldacchino di seta: ora è piantato sopra {A}."
    ],
    "perde": [
     "La regina cede a {A} la sua riserva d'acqua, poi si offende per il caldo e torna nel suo regno."
    ],
    "ferito": [
     "La regina rinfresca {A} col suo ventaglio di piume di pavone: piume nel naso."
    ],
    "male": [
     "La regina in visita chiede di vedere i suoi cavalli: {A} li porta a bere e resta a pulire le stalle."
    ]
   },
   "pollice": {
    "ok": [
     "«Per cortesia, no», dice la regina in visita al pollice che cala: nessuno osa. {A} resta.",
     "La regina posa la mano sul pollice dell'imperatore, con gran cortesia, e lo accompagna su per {A}."
    ],
    "perde": [
     "La regina strappa il sì per {A}, poi l'imperatore le offre un altro giro del regno: partono insieme."
    ],
    "ferito": [
     "La regina chiede a {A} un inchino solenne prima del voto: schiena bloccata a metà."
    ],
    "male": [
     "La regina trova il palco scomodo e lo dice: l'imperatore, offeso, boccia tutto e {A} va a lucidare secchi."
    ]
   }
  },
  "Il Governatore della Provincia": {
   "tag": "",
   "arsura": {
    "ok": [
     "Gole secche: il governatore timbra un «permesso di sete urgente» e a {A} arrivano tre anfore.",
     "Fa un caldo da forno: il governatore dichiara la sabbia di {A} «zona d'ombra» e arrivano sei teli."
    ],
    "perde": [
     "Il governatore va a prendere l'acqua per {A} nella sua provincia. È a tre mesi di cammino."
    ],
    "ferito": [
     "Manca l'acqua: il governatore sigilla l'anfora così bene che il dito di {A} resta nel tappo."
    ],
    "male": [
     "Per bere serve il modulo del governatore: {A} firma quello sbagliato e ora ha un posto alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito sta calando: il governatore sventola un divieto di pollici giù il giovedì. {A} si salva.",
     "Il governatore pretende il bollo sul pollice prima del voto: l'imperatore si stufa e fa passare {A}."
    ],
    "perde": [
     "Il governatore salva {A} con un decreto inventato: lo scoprono e lo spediscono a governare un'isola."
    ],
    "ferito": [
     "Prima del verdetto il governatore legge venti pergamene: {A}, in ginocchio, si prende un crampo."
    ],
    "male": [
     "Il governatore sventola la grazia per {A}, ma è scaduta ieri: subito un secchio e i cavalli da lavare."
    ]
   }
  },
  "La Vedova Ricchissima": {
   "tag": "",
   "arsura": {
    "ok": [
     "Caldo da forno: la vedova ricchissima compra l'intera bancarella e fa rotolare le anfore fino a {A}.",
     "Sete tremenda: la vedova apre il parasole tutto d'oro e lo cala con una fune sopra {A}."
    ],
    "perde": [
     "La vedova ricchissima compra da bere a {A}, poi compra pure l'ambulante e lo porta in crociera."
    ],
    "ferito": [
     "La vedova lancia a {A} un sacchetto di ghiaccio pieno di gioielli: bernoccolo di lusso."
    ],
    "male": [
     "La vedova si annoia del caldo, va via e porta con sé l'acqua: {A} finisce al secchio nelle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice ondeggia: la vedova ricchissima apre un forziere sotto il naso imperiale e il dito va su per {A}.",
     "Il verdetto è vicino: la vedova invita l'imperatore a cena, purché {A} resti. Affare concluso."
    ],
    "perde": [
     "La vedova paga un seggio d'oro per {A}, poi l'imperatore sposa lei e se la porta a palazzo."
    ],
    "ferito": [
     "Per il pollice su la vedova lancia una borsa d'oro: rimbalza sul piede di {A}, che zoppica."
    ],
    "male": [
     "La vedova offre all'imperatore uno sconto sul suo debito, troppo piccolo: offeso, manda {A} a fare la paglia."
    ]
   }
  },
  "Il Padrone dei Leoni": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Acqua finita: il padrone dei leoni cala la tinozza delle sue belve davanti a {A}. ¦ Loro aspettano.",
     "Il padrone dei leoni fa sedere un leone enorme fra il sole e {A}: ombra con criniera."
    ],
    "perde": [
     "Il padrone dei leoni porta a {A} l'acqua, i leoni ne approfittano per uscire: passerà l'anno a rincorrerli."
    ],
    "ferito": [
     "Contro il caldo un leone del padrone lecca {A} dalla testa ai piedi: capelli a ciuffo."
    ],
    "male": [
     "Il padrone dei leoni offre a {A} la carne secca salata: sete doppia, resa e secchio in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Prima del verdetto il padrone dei leoni socchiude la gabbia: l'imperatore, prudente, salva {A}.",
     "Il pollice vacilla: un ruggito a comando del padrone, l'imperatore alza le mani e {A} passa."
    ],
    "perde": [
     "Il padrone dei leoni minaccia l'imperatore per salvare {A}: bandito, apre un circo lontano."
    ],
    "ferito": [
     "Il leone del padrone sale sul palco a chiedere il sì e nella discesa schiaccia il sandalo di {A}."
    ],
    "male": [
     "Il leone del padrone si mangia la corona: il dito va giù e a lavare il leone, giù alle stalle, va {A}."
    ]
   }
  },
  "Il Generale Vittorioso": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Borracce vuote: il generale fischia e la sua legione passa le proprie di mano in mano fino a {A}.",
     "Mezzogiorno senza una goccia: a un cenno del generale cento scudi fanno da tettoia a {A}."
    ],
    "perde": [
     "Il generale manda la legione a cercare acqua per {A}: trova un fiume, fonda una città e resta là."
    ],
    "ferito": [
     "La legione del generale corre a dare da bere a {A} e frena tardi: cento borracce addosso, sandali allagati."
    ],
    "male": [
     "Il generale ordina «ritirata!» invece di «acqua!»: {A} obbedisce e marcia dritto fino alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "L'imperatore sta per dire no: il generale fa un cenno e tutta la legione urla «sì» per {A}.",
     "Il generale fa battere gli scudi, l'imperatore sobbalza e il pollice va su: {A} resta."
    ],
    "perde": [
     "Il generale garantisce che per {A} farà la guardia lui: il dito va su, e gli tocca un turno di dieci anni."
    ],
    "ferito": [
     "La legione del generale urla «pollice su» nelle orecchie di {A}: fischiano fino a domani."
    ],
    "male": [
     "Il generale alza il cartello al contrario: la legione urla «giù» e {A} marcia verso le stalle col forcone."
    ]
   }
  },
  "L'Ammiraglio della Flotta": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Sete da naufraghi: l'ammiraglio fischia e i marinai fanno rotolare una botte d'acqua fino a {A}.",
     "Il sole picchia: l'ammiraglio fa issare una vela sugli spalti e l'ombra copre soltanto {A}."
    ],
    "perde": [
     "L'ammiraglio dà a {A} l'ultima botte, poi salpa a caccia di acqua dolce e non fa ritorno."
    ],
    "ferito": [
     "L'ammiraglio ordina ai marinai di dissetare {A}: secchiate di mare aperto e starnuti."
    ],
    "male": [
     "L'ammiraglio ordina di imbarcare tutta l'acqua: la nave parte, {A} resta a secco e ripiega sulle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Momento del verdetto: l'ammiraglio fischia, i marinai urlano in coro e il pollice va su per {A}.",
     "Il dito scende, l'ammiraglio promette una gita in nave all'imperatore e lui fa subito sì a {A}."
    ],
    "perde": [
     "L'ammiraglio ottiene il sì per {A}, ma l'imperatore vuole imparare a nuotare: parte con lui come maestro."
    ],
    "ferito": [
     "L'ammiraglio festeggia il verdetto lanciando {A} in aria con i marinai: atterraggio su un'anca."
    ],
    "male": [
     "L'ammiraglio saluta a cannonate e copre di fuliggine l'imperatore, che ordina a {A} di spazzare le stalle."
    ]
   }
  },
  "Il Consigliere dell'Imperatore": {
   "tag": "",
   "arsura": {
    "ok": [
     "Gole arse: il consigliere dice all'imperatore che il sudore rovina la seta, scatta la pausa e {A} beve.",
     "Il consigliere dell'imperatore fa scivolare la sua coppa d'acqua sul muretto, dritta da {A}."
    ],
    "perde": [
     "Il consigliere ruba il secchiello dell'imperatore per {A}: scoperto, ora consiglia solo pescatori."
    ],
    "ferito": [
     "Contro la sete il consigliere consiglia di succhiare un sasso: {A} parla a bocca piena fino a sera."
    ],
    "male": [
     "Il consigliere dice «risparmiate il fiato»: {A} ubbidisce, si sdraia e si risveglia in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Un attimo prima del verdetto il consigliere sussurra «il popolo approva» e il dito va su per {A}.",
     "Col dito a metà il consigliere tossisce due volte, il segnale del sì, e {A} resta."
    ],
    "perde": [
     "Il consigliere salva {A} contraddicendo l'imperatore: licenziato, va a scrivere biscotti della fortuna."
    ],
    "ferito": [
     "Il consigliere urta l'imperatore per chiedere il sì: l'inchiostro vola e tinge di blu il naso di {A}."
    ],
    "male": [
     "Il consigliere suggerisce «una prova in più, per spettacolo»: {A} crolla a metà e va a spazzolare i muli."
    ]
   }
  },
  "La Sorella dell'Imperatore": {
   "tag": "",
   "arsura": {
    "ok": [
     "Niente da bere? La sorella ricorda all'imperatore chi gli rompeva i giochi: la caraffa passa subito a {A}.",
     "Sotto il sole la sorella strappa il ventaglio al fratello imperatore e lo passa a {A}. ¦ «Tanto non suda»."
    ],
    "perde": [
     "Manca l'acqua: la sorella ruba la brocca all'imperatore per {A} e finisce in castigo in campagna."
    ],
    "ferito": [
     "Per dissetare {A} la sorella dell'imperatore tira l'acqua come da piccola: in faccia. Singhiozzo."
    ],
    "male": [
     "La sorella litiga con l'imperatore proprio al voto: lui, per dispetto, manda {A} a lavare i muli."
    ]
   },
   "pollice": {
    "ok": [
     "«Racconto del peluche?», sussurra la sorella all'imperatore: il dito vola su per {A}.",
     "Al momento del voto la sorella fa il solletico all'imperatore: il pollice schizza in su per {A}."
    ],
    "perde": [
     "Per salvare {A} la sorella svela il soprannome da bambino dell'imperatore: esiliata su un'isola."
    ],
    "ferito": [
     "La sorella racconta per un'ora l'infanzia dell'imperatore: {A}, in piedi ad aspettare, ha le gambe dure."
    ],
    "male": [
     "La sorella sceglie il momento del voto per confessare chi ruppe il cavallino: l'offeso boccia {A}."
    ]
   }
  },
  "Il Mercante di Spezie": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il caldo stringe: il mercante di spezie chiama la carovana e un cammello porta una ghirba a {A}.",
     "Niente acqua: il mercante lancia a {A} un sacchetto di menta: in bocca è come una fontana."
    ],
    "perde": [
     "Il mercante di spezie regala l'acqua a {A}, poi la carovana riparte e lui ci salta sopra."
    ],
    "ferito": [
     "Contro la sete il mercante porge a {A} il suo tè speziato: lingua in fiamme."
    ],
    "male": [
     "Il mercante offre pepe come rinfresco: {A} starnutisce fino a farsi accompagnare tra i cavalli."
    ]
   },
   "pollice": {
    "ok": [
     "L'imperatore tentenna: il mercante di spezie gli apre un cofanetto profumato e il pollice va su per {A}.",
     "Col pollice a mezz'aria, il mercante versa zafferano sul palco: l'imperatore sorride e {A} resta."
    ],
    "perde": [
     "Il mercante cede tutte le scorte per il sì a {A} e riparte col cammello verso l'Oriente."
    ],
    "ferito": [
     "Il mercante agita un sacco di pepe davanti al verdetto: {A} starnutisce fino a storcersi la schiena."
    ],
    "male": [
     "Il mercante regala all'imperatore il peperoncino più forte: furia, dito giù e {A} va al letame."
    ]
   }
  },
  "Il Giudice Supremo": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il sole cuoce: il giudice supremo sfoglia il regolamento e ordina la pausa obbligatoria. {A} beve.",
     "Senza acqua non si gareggia: il giudice supremo batte il martelletto e ne fa portare a {A}."
    ],
    "perde": [
     "Il giudice dà a {A} la sua brocca, viene accusato di parzialità e finisce a giudicare galline."
    ],
    "ferito": [
     "Il giudice legge il paragrafo sulla sete mentre {A} aspetta: ginocchia addormentate."
    ],
    "male": [
     "Il giudice scopre che bere in gara è vietato proprio mentre {A} ha la brocca alle labbra: stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice sta calando: il giudice supremo annulla il voto per un vizio di forma. {A} resta.",
     "Il dito trema: il giudice sventola una legge del tempo dei nonni e il pollice resta su per {A}."
    ],
    "perde": [
     "Il giudice annulla il verdetto contro {A} e l'imperatore lo spedisce a giudicare un concorso di fichi."
    ],
    "ferito": [
     "Il giudice batte il martelletto per {A} con tanta foga che gli sfugge di mano e atterra sull'alluce."
    ],
    "male": [
     "Il giudice trova un cavillo al contrario: {A} è fuori squadra, forcone in mano tra i cavalli."
    ]
   }
  },
  "Il Padrone delle Terme": {
   "tag": "",
   "arsura": {
    "ok": [
     "La fontana è a secco: il padrone delle terme apre un tubo dalla tribuna e {A} si fa la doccia.",
     "Il padrone delle terme cala una tinozza fresca: {A} ci mette i piedi e guarda gli altri sudare."
    ],
    "perde": [
     "Il padrone delle terme svuota le vasche per {A}: i clienti rimasti a secco lo inseguono fuori città."
    ],
    "ferito": [
     "Manca l'acqua: il padrone delle terme manda quella bollente. {A} la beve e resta senza voce."
    ],
    "male": [
     "Il padrone delle terme offre a {A} un bagno caldo a mezzogiorno: gambe molli, resa e secchio alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice trema: il padrone grida «massaggio gratis!» e l'imperatore salva {A} per correre alle terme.",
     "L'imperatore storce il naso, il padrone delle terme gli mette i piedi a mollo: pollice su per {A}."
    ],
    "perde": [
     "Per il pollice su a {A} il padrone delle terme promette massaggi quotidiani: trasloca a palazzo."
    ],
    "ferito": [
     "Il vapore del padrone delle terme avvolge {A} fino al verdetto: tunica ristretta di tre taglie."
    ],
    "male": [
     "Il sapone del padrone delle terme fa scivolare l'imperatore col dito in giù: {A} passa a lavare i cavalli."
    ]
   }
  },
  "Il Medico di Corte": {
   "tag": "",
   "arsura": {
    "ok": [
     "Gole arse: il medico di corte firma un certificato «ha bisogno di ombra» e arriva un tendone per {A}.",
     "Il medico di corte scende con la borsa piena di spugne fresche e le posa sulla fronte di {A}."
    ],
    "perde": [
     "Il medico di corte dà a {A} la sua scorta d'acqua, poi lo chiamano a palazzo per un'indigestione."
    ],
    "ferito": [
     "Il medico prescrive a {A} un tonico amarissimo contro il sole: smorfia che resta fino a sera."
    ],
    "male": [
     "Il medico prescrive riposo assoluto a mezzogiorno: {A} esce dai Giochi e dorme tra le balle di paglia."
    ]
   },
   "pollice": {
    "ok": [
     "Il verdetto incombe: il medico di corte avvisa che il dito giù fa male al polso imperiale. {A} resta.",
     "Il medico di corte porta all'imperatore la tisana calmante proprio al voto: sì sereno per {A}."
    ],
    "perde": [
     "Il medico di corte firma un referto falso per salvare {A}: scoperto, va a curare gli asini in periferia."
    ],
    "ferito": [
     "Durante il verdetto il medico fa la riverenza, urta {A} e la borsa dei ferri cade sul sandalo."
    ],
    "male": [
     "Il medico ordina che {A} eviti le emozioni forti: l'imperatore obbedisce e manda alle stalle."
    ]
   }
  },
  "L'Astronoma di Corte": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sete feroce: l'astronoma prevede una nuvola e arriva davvero, ferma sopra la testa di {A}.",
     "L'astronoma di corte punta il telescopio di bronzo: trova un pozzo e l'acqua arriva a {A}."
    ],
    "perde": [
     "L'astronoma regala l'acqua a {A}, poi vede una cometa e parte per inseguirla sui monti."
    ],
    "ferito": [
     "L'astronoma copre {A} dal sole con una mappa del cielo vecchissima: polvere e starnuti a raffica."
    ],
    "male": [
     "L'astronoma promette una pioggia alle tre: {A} aspetta a bocca aperta e finisce in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "«Se scende il dito, eclisse!», avvisa l'astronoma: l'imperatore si spaventa, su per {A}.",
     "Il pollice vacilla: l'astronoma legge «sì» tra le stelle di mezzogiorno e {A} passa."
    ],
    "perde": [
     "L'astronoma salva {A} annunciando un'eclisse che non arriva: l'imperatore la manda a contare sassi al mare."
    ],
    "ferito": [
     "L'astronoma sventola l'astrolabio per farsi vedere al voto, le sfugge e rimbalza sul piede di {A}."
    ],
    "male": [
     "L'astronoma dice che Marte è contrario: l'imperatore fa giù e {A} va a strigliare muli."
    ]
   }
  },
  "Il Capo degli Acquedotti": {
   "tag": "",
   "arsura": {
    "ok": [
     "Acqua finita: il capo degli acquedotti gira una valvola e spunta una fontana accanto a {A}.",
     "Sfilato un tappo dal muro, il capo degli acquedotti fa piovere fresco solo sopra {A}. ¦ Gli altri guardano."
    ],
    "perde": [
     "Il capo degli acquedotti devia l'acqua di mezza città su {A}, poi sparisce sottoterra a riparare il disastro."
    ],
    "ferito": [
     "Il capo degli acquedotti apre tutto: il getto investe {A}, che beve benissimo ma starnutisce a raffica."
    ],
    "male": [
     "Il capo degli acquedotti sbaglia tubo e a {A} arriva lo scarico delle stalle: tanto vale andare a pulirle."
    ]
   },
   "pollice": {
    "ok": [
     "«Chiudo le terme imperiali!», avvisa il capo degli acquedotti: pollice su, {A} resta.",
     "Il capo degli acquedotti fa zampillare acqua sotto l'imperatore: lui salta col pollice in su e {A} passa."
    ],
    "perde": [
     "Per il pollice su a {A} il capo degli acquedotti allaga il palco: passerà un anno ad asciugarlo."
    ],
    "ferito": [
     "Durante il verdetto parte una cascata del capo degli acquedotti: l'elmo di {A} si riempie di pesci."
    ],
    "male": [
     "Al voto il capo degli acquedotti spiega ogni tubo: l'imperatore, stremato, boccia {A} pur di finire."
    ]
   }
  },
  "L'Ambasciatrice d'Egitto": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sete nel deserto dell'arena: l'ambasciatrice d'Egitto manda due uomini con ventagli giganti per {A}.",
     "L'ambasciatrice d'Egitto offre a {A} un'anfora d'acqua al profumo di rose, direttamente dal Nilo."
    ],
    "perde": [
     "L'ambasciatrice dà a {A} l'acqua, poi il suo gatto sacro scappa e lei lo insegue fino al porto."
    ],
    "ferito": [
     "Contro il caldo l'ambasciatrice fa ungere {A} con oli profumati: scivola tutto il giorno."
    ],
    "male": [
     "L'ambasciatrice presta i cammelli per l'acqua: si bevono tutto loro e {A} va a pulire il loro recinto."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice scende: l'ambasciatrice d'Egitto offre un micio in dono e l'imperatore, intenerito, salva {A}.",
     "Si vota: l'ambasciatrice minaccia di sospendere il grano. Il dito si alza subito per {A}."
    ],
    "perde": [
     "L'ambasciatrice scambia il sì di {A} con una piramide promessa: parte subito a costruirla."
    ],
    "ferito": [
     "L'ambasciatrice saluta {A} con un inchino solenne: per ricambiare si resta col collo bloccato."
    ],
    "male": [
     "L'ambasciatrice parla solo egizio: l'imperatore non capisce, fa giù e {A} prende secchio e spazzola."
    ]
   }
  },
  "Il Presentatore dei Giochi": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Il caldo picchia: il presentatore annuncia col corno «pausa rinfresco!» e l'acqua corre a {A}.",
     "Col corno il presentatore annuncia «brocca gratis per {A}»: l'ambulante non osa smentire."
    ],
    "perde": [
     "Il presentatore svuota la sua borraccia per {A}, poi perde la voce e si ritira in montagna."
    ],
    "ferito": [
     "Contro la sete il presentatore grida «acqua!» nell'orecchio di {A}: ronzio fino a sera."
    ],
    "male": [
     "Il presentatore annuncia per errore «{A} lascia l'arena»: la folla applaude e restano le stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito sta calando: il presentatore suona il corno e annuncia «l'imperatore dice sì!». {A} resta.",
     "Il presentatore presenta {A} con trenta titoli gloriosi: all'imperatore non viene il coraggio di dire no."
    ],
    "perde": [
     "Il presentatore annuncia un sì che non c'è per salvare {A}: scoperto, va a vendere biglietti."
    ],
    "ferito": [
     "Il presentatore fa fare a {A} un giro d'onore in anticipo: scivolone sulla sabbia."
    ],
    "male": [
     "Il presentatore dice «per noi è giù!», l'imperatore segue e a {A} non resta che il forcone."
    ]
   }
  },
  "Il Vecchio Campione Imbattuto": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Acqua finita: si alza il vecchio campione, l'arena si zittisce e tre ambulanti corrono da {A}.",
     "Il vecchio campione indica dalla tribuna a {A} dove cade l'ombra. ¦ Funziona da quarant'anni."
    ],
    "perde": [
     "Il vecchio campione porta giù l'acqua a {A}, i tifosi lo sommergono di autografi e sparisce nella folla."
    ],
    "ferito": [
     "Il vecchio campione insegna a {A} a bere dal cappello, come ai suoi tempi: mal di pancia garantito."
    ],
    "male": [
     "«Ai miei tempi non si beveva», dice il vecchio campione: {A} vuole imitarlo e sviene. Risveglio nel fieno."
    ]
   },
   "pollice": {
    "ok": [
     "Il vecchio campione si alza piano: l'imperatore, suo fan, cambia verso al pollice e salva {A}.",
     "Mentre il dito scende, il vecchio campione mostra il suo pollice su: tutti copiano e {A} resta."
    ],
    "perde": [
     "Pollice su per {A}: in cambio il vecchio campione promette una tournée e non si ferma più."
    ],
    "ferito": [
     "Aspettando il pollice, il vecchio campione dà a {A} una pacca d'incoraggiamento: spalla bloccata."
    ],
    "male": [
     "Il vecchio campione racconta una gara di tre ore: per farlo tacere l'imperatore chiude tutto e boccia {A}."
    ]
   }
  },
  "Il Proprietario dell'Arena": {
   "tag": "",
   "arsura": {
    "ok": [
     "Acqua esaurita: il proprietario dell'arena apre la cantina di casa e porta un'anfora a {A}.",
     "Mezzogiorno in fiamme: il proprietario fa stendere il telone dell'arena soltanto sopra {A}."
    ],
    "perde": [
     "Il proprietario dell'arena regala l'acqua a {A}, poi va a contare l'incasso in una villa lontana."
    ],
    "ferito": [
     "Il proprietario lancia a {A} la chiave della fontana: pesante, centra l'alluce."
    ],
    "male": [
     "Il proprietario fa pagare ogni sorso: {A} non ha monete e saldando il conto pulisce le stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice cala: il proprietario avverte che senza {A} chiude l'arena. L'imperatore fa subito su.",
     "Si vota: il proprietario offre all'imperatore il palco d'onore a vita, e il sì per {A} è fatto."
    ],
    "perde": [
     "Il proprietario salva {A} giocandosi l'arena a dadi con l'imperatore: perde e va a fare il contadino."
    ],
    "ferito": [
     "Il proprietario fa cadere il sipario sul palco per creare suspense: {A} ci resta impigliato."
    ],
    "male": [
     "Il proprietario ha bisogno di uno stalliere gratis: sussurra «giù» e {A} comincia domattina."
    ]
   }
  },
  "La Filosofa Famosa": {
   "tag": "",
   "arsura": {
    "ok": [
     "Gole secche: la filosofa chiede «e se l'acqua fosse già qui?». Qualcuno controlla e la porta a {A}.",
     "La filosofa famosa stende il mantello sopra {A} e spiega che l'ombra è un'idea molto concreta."
    ],
    "perde": [
     "La filosofa dà a {A} la borraccia, si chiede perché l'ha fatto e sparisce a meditare in un bosco."
    ],
    "ferito": [
     "La filosofa offre a {A} un'acqua «immaginaria»: a furia di berla arriva un singhiozzo verissimo."
    ],
    "male": [
     "La filosofa discute se la sete esista: {A} decide di sì, si arrende e va ai cavalli."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice scende: la filosofa chiede «cos'è il giù?» e l'imperatore ci pensa per tre ore. {A} passa.",
     "La filosofa chiede all'imperatore se è libero di scegliere il pollice: confuso, fa su per {A}."
    ],
    "perde": [
     "La filosofa salva {A} con una domanda troppo grande: l'imperatore se la porta a palazzo."
    ],
    "ferito": [
     "La filosofa gira intorno a {A} per spiegare la virtù: capogiro."
    ],
    "male": [
     "La filosofa conclude che anche le stalle sono una scuola di vita: {A} va subito a iscriversi."
    ]
   }
  },
  "Il Poeta di Corte": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il poeta declama una fontana così bene che l'imperatore ha sete e divide la sua brocca con {A}.",
     "Il poeta recita il dramma della sete di {A}: piangono tutti e qualcuno cala un otre pieno."
    ],
    "perde": [
     "Il poeta canta la sete di {A} così bene che un teatro lo scrittura all'istante: resta la brocca, lui no."
    ],
    "ferito": [
     "Il poeta passa a {A} la borraccia solo dopo trecento versi: la sete passa, il mal di testa resta."
    ],
    "male": [
     "Il poeta non dà l'acqua a {A} finché non trova la rima: a sera la cerca ancora, tra il fieno delle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice scende: il poeta attacca due versi su {A}, l'imperatore singhiozza e gira il dito in su.",
     "Il poeta paragona l'imperatore al sole: tutto lusingato, lui salva {A} e chiede il bis."
    ],
    "perde": [
     "I versi del poeta salvano {A} e l'imperatore porta il poeta a palazzo a scrivere solo per lui."
    ],
    "ferito": [
     "Ode davanti al verdetto: il poeta vuole {A} in posa da eroe e il braccio alzato non scende più."
    ],
    "male": [
     "Il poeta rima «{A}» con «stalla»: l'imperatore trova la rima perfetta e la mette subito in pratica."
    ]
   }
  },
  "Il Re dei Barbari in Vacanza": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Sete feroce: il re dei barbari scende in tunica da mare e offre a {A} il suo corno pieno d'acqua.",
     "Il re dei barbari si mette davanti al sole, tutto spalle e barba: un'ombra enorme su {A}."
    ],
    "perde": [
     "Il re dei barbari regala a {A} la sua borraccia e si accorge che le ferie sono finite: torna a casa."
    ],
    "ferito": [
     "Contro il caldo il re dei barbari soffia su {A} come un mantice: capelli ovunque."
    ],
    "male": [
     "Il re dei barbari rinfresca {A} tuffandosi nella fontana: l'onda trascina tutto fino alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito trema: il re dei barbari urla «forza!» dagli spalti e l'imperatore annuisce per {A}.",
     "«Su, vero?», chiede il re dei barbari con quel vocione: il pollice imperiale obbedisce subito per {A}."
    ],
    "perde": [
     "Il re dei barbari salva {A} invitando l'imperatore a una sagra lontana: partono in due su un carro."
    ],
    "ferito": [
     "Il re dei barbari esulta per il pollice su di {A} con una pacca sulla schiena: tosse fino a sera."
    ],
    "male": [
     "Il re dei barbari ruggisce un saluto, l'imperatore lo prende per una minaccia e {A} va a raccogliere paglia."
    ]
   }
  },
  "La Maestra dell'Imperatore": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sete tremenda: la maestra dell'imperatore dice «condividi la brocca!» e lui la passa a {A}.",
     "La maestra porge a {A} un thermos di acqua fredda, con sopra il voto in matematica."
    ],
    "perde": [
     "La maestra dà a {A} l'ultima sorsata, poi richiama l'imperatore per i compiti arretrati."
    ],
    "ferito": [
     "La maestra fa stare {A} a schiena dritta sotto il sole per meritarsi l'acqua: torcicollo."
    ],
    "male": [
     "La maestra scrive sul registro «{A} beve senza permesso»: nota e turno in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito cala: la maestra grida «composto!», l'imperatore si raddrizza e il pollice va su per {A}.",
     "La maestra fissa l'imperatore da sopra gli occhiali in pieno voto: il dito scatta su per {A}."
    ],
    "perde": [
     "La maestra salva {A} mettendo l'imperatore in punizione: lui la nomina preside lontano."
    ],
    "ferito": [
     "La maestra bacchetta il palco per difendere {A}: il colpo fa saltare l'elmo di traverso."
    ],
    "male": [
     "L'imperatore si vendica di un brutto voto e abbassa il dito: {A} va a pulire gli abbeveratoi."
    ]
   }
  },
  "Il Migliore Amico dell'Imperatore": {
   "tag": "",
   "arsura": {
    "ok": [
     "Gole secche: il migliore amico sfila all'imperatore il secchiello del ghiaccio e lo passa a {A}.",
     "L'amico dell'imperatore gli dà una gomitata: «Fa caldo, eh?». Subito pausa, ombra e acqua per {A}."
    ],
    "perde": [
     "L'amico dell'imperatore beve dalla brocca reale prima di passarla a {A}: bandito dal palco."
    ],
    "ferito": [
     "L'amico dell'imperatore lancia a {A} un fico fresco contro la sete: centra il naso, ora rosso."
    ],
    "male": [
     "L'amico dell'imperatore si distrae a parlare di bighe: {A} sviene dal caldo e riapre gli occhi alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il migliore amico sussurra «ti ricordi quella sera?» e l'imperatore salva {A} di corsa.",
     "Al momento giusto il migliore amico dà di gomito all'imperatore: il pollice scivola su per {A}."
    ],
    "perde": [
     "L'amico salva {A} minacciando di raccontare un segreto: l'imperatore gli toglie amicizia e posto."
    ],
    "ferito": [
     "«Guarda il pollice!», sbraccia il migliore amico, e urta il mento di {A}: parlata impastata."
    ],
    "male": [
     "Il migliore amico dell'imperatore svela per sbaglio che {A} tifa per gli altri: forcone e stalle."
    ]
   }
  },
  "La Capitana della Cavalleria": {
   "tag": "",
   "arsura": {
    "ok": [
     "Lingua secca: la capitana della cavalleria arriva al galoppo e lancia un otre colmo a {A}.",
     "La capitana schiera i cavalli davanti al sole, fianco a fianco: ombra lunga per {A}."
    ],
    "perde": [
     "La capitana porta da bere a {A}, poi il suo cavallo vede un prato e la trascina via al galoppo."
    ],
    "ferito": [
     "La capitana scarica l'otre senza fermarsi: {A} lo prende, ma finisce a gambe all'aria."
    ],
    "male": [
     "La capitana divide l'acqua prima tra i cavalli: {A} aspetta, sviene e riapre gli occhi nella stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Prima del verdetto la capitana fa impennare il cavallo, l'imperatore applaude e {A} passa.",
     "La capitana offre all'imperatore un giro in sella, a condizione di un sì per {A}. Galoppa felice."
    ],
    "perde": [
     "La capitana salva {A} promettendo di insegnare all'imperatore a cavalcare: passerà anni a rimetterlo in sella."
    ],
    "ferito": [
     "Al voto la capitana carica {A} sul cavallo per fare scena: il dito va su, il fondoschiena resta dolorante."
    ],
    "male": [
     "Il cavallo della capitana mangia la corona: l'imperatore abbassa il dito e {A} va a strigliare quello."
    ]
   }
  },
  "Il Sommo Cerimoniere": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il sole brucia: il sommo cerimoniere decreta l'intervallo del succo e {A} si disseta.",
     "Il sommo cerimoniere fa sfilare il corteo delle anfore e l'ultima si ferma davanti a {A}."
    ],
    "perde": [
     "Il cerimoniere regala l'acqua a {A}, dimentica il cerimoniale e viene esiliato a fare i compleanni."
    ],
    "ferito": [
     "Contro il caldo il cerimoniere fa fare a {A} una riverenza dentro la fontana: tunica incollata."
    ],
    "male": [
     "Il cerimoniere sbaglia corteo e scorta {A}, con trombe e inchini, fino alle stalle. La scopa è sul cuscino."
    ]
   },
   "pollice": {
    "ok": [
     "Il cerimoniere impone dieci inchini prima del verdetto: l'imperatore si stufa e salva {A}.",
     "Il pollice vacilla: il cerimoniere annuncia l'ora della merenda, il voto salta e {A} passa."
    ],
    "perde": [
     "Il cerimoniere salva {A} saltando il protocollo: cacciato, organizza banchetti di paese."
    ],
    "ferito": [
     "Il cerimoniere fa tre inchini accanto a {A} per chiedere il sì: capogiro."
    ],
    "male": [
     "Il cerimoniere dimentica la formula del perdono: il dito va giù e {A} impugna il forcone."
    ]
   }
  },
  "Il Mecenate Appassionato": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il mecenate vuole una statua di {A} senza rughe da sete: paga sei anfore e un ombrello.",
     "Fa un caldo da forno: il mecenate manda i suoi ventagli, nessuna statua di {A} può uscire sudata."
    ],
    "perde": [
     "Il mecenate dà da bere a {A}, poi vede un acquaiolo dal profilo perfetto e fa la statua a quello."
    ],
    "ferito": [
     "Il mecenate vuole {A} in posa mentre beve: mezz'ora con la brocca alzata e il braccio non torna giù."
    ],
    "male": [
     "Il mecenate fa ombra a {A} con la statua di marmo, ma crolla la base: trasloco alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il mecenate offre all'imperatore una statua gigante, ma solo se {A} resta. Il pollice va su!",
     "Il mecenate urla «non posso finire la statua!» e l'imperatore, amante dell'arte, risparmia {A}."
    ],
    "perde": [
     "Il mecenate paga il pollice su a {A} con tutta la collezione: senza statue va a vivere in campagna."
    ],
    "ferito": [
     "Il mecenate fa posare {A} da eroe durante il verdetto: la posa è splendida, la schiena no."
    ],
    "male": [
     "Il mecenate mostra al palco il bozzetto della statua: orrendo. Pollice giù, {A} va a spalare."
    ]
   }
  },
  "La Nipotina dell'Imperatore": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sole cocente: la nipotina dell'imperatore chiede «una bibita per favore» e la riceve subito {A}.",
     "La nipotina dell'imperatore rovescia il suo secchiello di ghiaccio giù dal palco, sui piedi di {A}."
    ],
    "perde": [
     "La nipotina dà a {A} la sua granita, poi scoppia a piangere e il nonno la porta a casa."
    ],
    "ferito": [
     "La nipotina tira a {A} il suo ventaglio di piume: centra il naso, starnuti."
    ],
    "male": [
     "La nipotina vuole un pony: per farla contenta mandano {A} nelle stalle a sellarlo, e ci resta."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice scende: la nipotina fa il broncio e l'imperatore, spaventato, lo rialza per {A}.",
     "Verdetto in corso: la nipotina dice «nonno, a me piace quello» indicando {A}. Fatta."
    ],
    "perde": [
     "La nipotina salva {A} promettendo di fare la brava: il nonno la iscrive a scuola in un'altra città."
    ],
    "ferito": [
     "La nipotina festeggia il pollice su di {A} con un salto in braccio: polso storto."
    ],
    "male": [
     "La nipotina si addormenta al voto: il nonno, piano, abbassa il dito e {A} va tra gli asini."
    ]
   }
  },
  "La Padrona delle Scuderie": {
   "tag": "",
   "arsura": {
    "ok": [
     "Caldo feroce: la padrona delle scuderie versa un secchio d'abbeveratoio pulito su {A}.",
     "La padrona delle scuderie manda un carro carico di fieno che fa da tettoia a {A}."
    ],
    "perde": [
     "La padrona porta acqua a {A}, ma un puledro scappa dal recinto e lei lo insegue via."
    ],
    "ferito": [
     "Per la sete la padrona porge a {A} il secchio dei cavalli: sapore di paglia in bocca."
    ],
    "male": [
     "La padrona delle scuderie offre a {A} un pisolino nel fieno: la gara finisce nel sonno, c'è da strigliare."
    ]
   },
   "pollice": {
    "ok": [
     "La padrona fa sfilare un puledro: l'imperatore corre ad accarezzarlo e del voto su {A} si scorda.",
     "La padrona fa nitrire il suo cavallo sul «giù»: l'imperatore lo prende per un no e alza il pollice per {A}."
    ],
    "perde": [
     "La padrona salva {A} promettendo di insegnare a nitrire all'imperatore: lezioni ogni giorno, addio tribuna."
    ],
    "ferito": [
     "La padrona fa salire {A} su un mulo per impietosire l'imperatore: fondoschiena dolorante."
    ],
    "male": [
     "La padrona delle scuderie cerca braccia: sussurra «giù» all'imperatore e {A} comincia dal letame."
    ]
   }
  },
  "L'Imperatore in Pensione": {
   "tag": "",
   "arsura": {
    "ok": [
     "Acqua finita: l'imperatore in pensione batte le mani e dieci guardie, per abitudine, corrono da {A}.",
     "Caldo feroce: l'imperatore in pensione proclama l'ombra obbligatoria e il tendone si sposta su {A}."
    ],
    "perde": [
     "L'imperatore in pensione manda l'acqua a {A}, poi si ricorda del pisolino e torna a casa a farlo."
    ],
    "ferito": [
     "«Acqua su quell'atleta!», ordina l'imperatore in pensione: cento secchiate e {A} ha l'acqua nelle orecchie."
    ],
    "male": [
     "«A bere coi cavalli!», ordina l'imperatore in pensione: {A} obbedisce, lascia l'arena e resta alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "L'imperatore sta per dire no, ma quello in pensione fa «ehm»: il dito, per abitudine, scatta su per {A}.",
     "«Io chi aveva bei sandali lo salvavo sempre», punge quello in pensione: l'imperatore copia, {A} passa."
    ],
    "perde": [
     "L'imperatore in pensione ottiene il sì per {A}, ci riprende gusto e parte a comandare un'altra arena."
    ],
    "ferito": [
     "L'imperatore in pensione pretende l'inchino di rito: {A} scende troppo e la schiena resta a squadra."
    ],
    "male": [
     "L'imperatore in pensione difende {A}, ma quello in carica fa il dispetto: dito giù, e c'è da spalare."
    ]
   }
  },
  "Il Figlio dell'Imperatore": {
   "tag": "r",
   "arsura": {
    "ok": [
     "«Voglio che quell'atleta beva!», strilla il figlio dell'imperatore battendo i piedi: e {A} beve.",
     "Sole a picco: il figlio dell'imperatore vuole giocare alla tenda, la montano in campo e ci entra pure {A}."
    ],
    "perde": [
     "Il figlio dell'imperatore manda l'acqua a {A}, poi vuole un cammello e parte col papà a cercarlo."
    ],
    "ferito": [
     "Il figlio dell'imperatore disseta {A} con la sua bibita appiccicosa: le dita non si staccano più."
    ],
    "male": [
     "«Voglio vedere {A} a cavallo!», frigna il figlio: il papà cede e ordina il trasferimento alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "«Se abbassi il dito trattengo il fiato», minaccia il figlio dell'imperatore, già viola: su per {A}.",
     "Il figlio dell'imperatore vuole giocare a «chi ha il pollice più alto»: il papà vince e {A} resta."
    ],
    "perde": [
     "Il figlio dell'imperatore fa salvare {A}, poi decide che da grande farà il marinaio e non torna in arena."
    ],
    "ferito": [
     "Il figlio dell'imperatore chiede a {A} di fare il cavalluccio prima del voto: ginocchia a pezzi."
    ],
    "male": [
     "Il figlio cambia capriccio sul più bello: «Voglio le stalle piene!». Il papà punta giù e {A} va a riempirle."
    ]
   }
  },
  "La Madre dell'Imperatore": {
   "tag": "",
   "arsura": {
    "ok": [
     "«Porta da bere a quella creatura!», strilla la madre dell'imperatore: il figlio scende con la brocca per {A}.",
     "Sole a picco: la madre dell'imperatore slaccia il mantello al figlio e ne fa una tenda per {A}. ¦ Lui tace."
    ],
    "perde": [
     "La madre dell'imperatore dà da bere a {A}, poi nota quanta sabbia c'è in giro e passa il mese a spazzare."
    ],
    "ferito": [
     "«Bevi e mettiti la maglia»: la madre dell'imperatore infila a {A} un maglione di lana. Prurito ovunque."
    ],
    "male": [
     "La madre dell'imperatore vieta l'acqua fredda: aspettando che si scaldi, {A} molla e va a pulire le stalle."
    ]
   },
   "pollice": {
    "ok": [
     "«Col dito non si indica per terra», dice la madre dell'imperatore: pollice su di corsa per {A}.",
     "Il dito sta per scendere: la madre chiama l'imperatore con tutti e tre i nomi. Su di scatto, {A} resta."
    ],
    "perde": [
     "La madre dell'imperatore salva {A}, poi nota le occhiaie del figlio e lo porta un anno alle terme."
    ],
    "ferito": [
     "La madre dell'imperatore pulisce col fazzoletto la guancia di {A}: strofina tanto che resta rossa fuoco."
    ],
    "male": [
     "La madre toglie la merenda all'imperatore finché non vota: lui, affamato, punta giù. Forcone per {A}."
    ]
   }
  },
  "Il Faraone in Visita": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il faraone in visita presta a {A} i suoi due uomini coi ventagli di piume. ¦ Lavorano in silenzio.",
     "Mezzogiorno: il faraone fa montare in quattro minuti una piccola piramide che ombreggia solo {A}."
    ],
    "perde": [
     "Il faraone dà da bere a {A}, poi la nostalgia del Nilo lo assale e si imbarca la sera stessa."
    ],
    "ferito": [
     "Il faraone, per cortesia, avvolge {A} in bende fresche: ne resta una che non si srotola più."
    ],
    "male": [
     "Il faraone offre a {A} un sarcofago fresco: coperchio incastrato fino a sera, poi stalle da spazzare."
    ]
   },
   "pollice": {
    "ok": [
     "Il faraone in visita mostra come si salva in Egitto, col dito su: l'imperatore imita l'ospite e {A} passa.",
     "«Chi boccia davanti a un ospite porta guai», dice il faraone: l'imperatore non rischia e salva {A}."
    ],
    "perde": [
     "Il faraone salva {A}, poi deve correre in Egitto: hanno montato la sua piramide al contrario."
    ],
    "ferito": [
     "Il faraone insegna a {A} il passo egizio per piacere al palco: ora si cammina solo di lato."
    ],
    "male": [
     "Il faraone, distratto dal ventaglio, fa «così» col dito in giù: l'imperatore copia e {A} va alle stalle."
    ]
   }
  },
  "Il Console": {
   "tag": "",
   "arsura": {
    "ok": [
     "Acqua finita: il console approva d'urgenza la «legge della borraccia» e tre guardie corrono da {A}.",
     "Mezzogiorno di fuoco: il console firma una pausa ufficiale, col timbro, e {A} si stende all'ombra."
    ],
    "perde": [
     "Il console procura l'acqua a {A}, poi mille ricorsi lo sommergono di pergamene e non riemerge più."
    ],
    "ferito": [
     "Il console timbra il permesso di bere direttamente in fronte a {A}: l'inchiostro non va più via."
    ],
    "male": [
     "Nel decreto il console scrive «stalla» invece di «sosta»: ormai è legge, e {A} deve andarci."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice scende: il console fa notare che manca il bollo. Verdetto rimandato, {A} resta.",
     "«È mercoledì», dice il console, «e di mercoledì il dito va solo in su»: l'imperatore obbedisce, {A} passa."
    ],
    "perde": [
     "Per salvare {A} il console inventa un decreto: lo scoprono e va a timbrare in capo al mondo."
    ],
    "ferito": [
     "Il console fa firmare a {A} la domanda di grazia in venti copie: la mano resta a uncino."
    ],
    "male": [
     "Il console spedisce la grazia di {A} per posta: arriva tra un mese, e intanto tocca spalare."
    ]
   }
  },
  "L'Inventore di Corte": {
   "tag": "",
   "arsura": {
    "ok": [
     "L'inventore di corte gira una manovella, tubi e secchielli si mettono in moto e l'acqua arriva a {A}.",
     "L'inventore di corte avvia un ventilatore a pedali, spinto da tre zie: e l'aria fresca è tutta per {A}."
    ],
    "perde": [
     "La macchina dell'inventore porta da bere a {A}, poi decolla con l'inventore sopra e sparisce."
    ],
    "ferito": [
     "La pompa dell'inventore parte troppo forte: {A} beve, ma l'elmo resta pieno e fa sciac sciac."
    ],
    "male": [
     "La macchina disseta-atleti afferra {A} per la tunica, gira la leva sbagliata e scarica nelle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "L'inventore di corte aziona una molla sotto il trono: il braccio imperiale scatta in su. {A} resta.",
     "L'inventore mostra l'alza-pollici a carrucole: l'imperatore lo prova subito, e il dito va su per {A}."
    ],
    "perde": [
     "L'inventore salva {A} con un aggeggio segreto: ora l'imperatore ne vuole cento e lo chiude in officina."
    ],
    "ferito": [
     "L'inventore mette a {A} delle molle ai sandali per impressionare il palco: non si smette più di saltare."
    ],
    "male": [
     "La macchina dell'inventore per fare «su» è montata al contrario: dito giù, {A} va a pulire le stalle."
    ]
   }
  },
  "Il Campione Olimpico": {
   "tag": "",
   "arsura": {
    "ok": [
     "Tutti assetati: il campione olimpico salta la gradinata e torna con un otre per {A} in sei secondi.",
     "«Respira col naso e segui l'ombra del palo», grida il campione olimpico: {A} resiste che è una meraviglia."
    ],
    "perde": [
     "Il campione olimpico porta l'acqua a {A} di corsa, ci prende gusto e non si ferma più: ora è al mare."
    ],
    "ferito": [
     "Prima di passare l'acqua il campione olimpico impone lo stretching: {A} ha il polpaccio di marmo."
    ],
    "male": [
     "«Corri e non senti la sete», consiglia il campione olimpico: al terzo giro {A} molla e prende la scopa."
    ]
   },
   "pollice": {
    "ok": [
     "«Non sai tenere il pollice su per un'ora», dice il campione olimpico: l'imperatore ci casca, {A} passa.",
     "«Ha una tecnica rara», dice di {A} il campione olimpico: l'imperatore finge di capire e alza il dito."
    ],
    "perde": [
     "Il campione olimpico fa salvare {A}, poi va ad allenarsi in cima a un monte e nessuno lo vede più."
    ],
    "ferito": [
     "Il campione olimpico insegna a {A} il saluto del vincitore: il braccio resta incastrato in alto."
    ],
    "male": [
     "Il campione olimpico batte l'imperatore a braccio di ferro in un secondo: offeso, manda {A} alle stalle."
    ]
   }
  },
  "La Comandante delle Amazzoni": {
   "tag": "",
   "arsura": {
    "ok": [
     "«Acqua. Subito.», dice la comandante delle amazzoni: tre ambulanti corrono da {A} senza farsi pagare.",
     "La comandante delle amazzoni schiera le sue ragazze con gli scudi in alto: ombra perfetta su {A}."
    ],
    "perde": [
     "La comandante disseta {A}, poi riceve un messaggio di guerra, monta a cavallo e parte."
    ],
    "ferito": [
     "La comandante ordina di bere l'anfora intera e {A} ubbidisce: la pancia ondeggia a ogni passo."
    ],
    "male": [
     "«Chi ha sete si arrenda», sbotta la comandante: nessuno osa contraddirla, e {A} va alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "La comandante delle amazzoni guarda fisso l'imperatore senza dire niente: su il dito per {A}.",
     "«Su», dice la comandante. L'imperatore chiede «perché?». «Perché sì». {A} resta."
    ],
    "perde": [
     "La comandante salva {A}, poi l'imperatore le propone le nozze: lei salta sul cavallo e non torna più."
    ],
    "ferito": [
     "La comandante dà a {A} una pacca di incoraggiamento prima del voto: spalla fuori squadra."
    ],
    "male": [
     "La comandante e l'imperatore litigano su chi decide: lui, per ripicca, punta giù e {A} impugna il forcone."
    ]
   }
  },
  "Il Re Mida": {
   "tag": "",
   "arsura": {
    "ok": [
     "Re Mida tocca il tendone: diventa d'oro, si piega sotto il peso e fa un'ombra enorme su {A}.",
     "Acqua finita: Re Mida compra l'intero carretto dell'acquaiolo con un sasso d'oro e lo manda a {A}."
    ],
    "perde": [
     "Re Mida dà da bere a {A}, poi esce: c'è la fila per le pentole d'oro, e il re non torna più."
    ],
    "ferito": [
     "Re Mida porge la coppa e l'acqua si fa d'oro sulle labbra: a {A} restano baffi dorati che tirano."
    ],
    "male": [
     "Re Mida passa l'anfora a {A}: dentro ormai c'è solo oro. A gola secca, si cambia mestiere: forcone."
    ]
   },
   "pollice": {
    "ok": [
     "Re Mida stringe la mano all'imperatore mentre il pollice è su: d'oro, bloccato così. {A} resta.",
     "Re Mida promette di non toccare il trono se {A} resta: l'imperatore alza il dito di corsa."
    ],
    "perde": [
     "Re Mida salva {A} dorando il trono, poi gli tocca dorare tutte le ville imperiali: anni di lavoro."
    ],
    "ferito": [
     "Re Mida dà un colpetto di fortuna all'elmo di {A}: ora è d'oro, pesantissimo. Torcicollo."
    ],
    "male": [
     "Re Mida, agitato, tocca il dito dell'imperatore mentre punta giù: fisso così. {A} va alle stalle."
    ]
   }
  },
  "L'Ingegnere dei Ponti": {
   "tag": "",
   "arsura": {
    "ok": [
     "L'ingegnere monta un ponticello dalla fontana del foro all'arena: ci passa un secchio per {A}.",
     "Sole a picco: l'ingegnere dei ponti tira un arco di legno sopra {A} e ci stende i teli."
    ],
    "perde": [
     "L'ingegnere porta l'acqua a {A}, poi vede un fiume senza ponte sulla mappa e parte di corsa."
    ],
    "ferito": [
     "Per acchiappare la brocca {A} si sporge dal ponticello dell'ingegnere: schiena bloccata."
    ],
    "male": [
     "L'ingegnere sbaglia i calcoli: il ponte dell'acqua finisce nelle stalle e {A}, seguendolo, ci resta."
    ]
   },
   "pollice": {
    "ok": [
     "L'ingegnere promette all'imperatore un ponte col suo nome se {A} resta: il dito scatta su.",
     "«Con {A} in gara il palco sta in piedi», spiega l'ingegnere: l'imperatore, che ci siede sopra, dice sì."
    ],
    "perde": [
     "L'ingegnere salva {A}, ma l'imperatore gli affida il ponte fino in Gallia: vent'anni di lavoro."
    ],
    "ferito": [
     "Al verdetto si arriva sul ponte dell'ingegnere, che dondola: {A} scende con le gambe di gelatina."
    ],
    "male": [
     "Il ponticello dell'ingegnere crolla sul voto: l'imperatore, spaventato, punta giù. {A} va alle stalle."
    ]
   }
  },
  "Il Tesoriere del Palazzo": {
   "tag": "",
   "arsura": {
    "ok": [
     "Caldo da forno: il tesoriere trova un'anfora in scadenza e, per non sprecarla, la manda a {A}.",
     "Il tesoriere calcola che raccogliere uno svenuto costa più di un ombrellone: e l'ombrellone va a {A}."
    ],
    "perde": [
     "Il tesoriere paga l'acqua a {A}, poi scopre quanto costa il ventaglio imperiale e corre a fare tagli."
    ],
    "ferito": [
     "Il tesoriere concede a {A} l'acqua col contagocce: lingua di cartone fino a sera."
    ],
    "male": [
     "Il tesoriere fa pagare ogni sorso: {A} non ha monete e salda il debito lavando i cavalli."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito scende: il tesoriere sussurra quanto costa trovare un altro gladiatore. L'imperatore salva {A}.",
     "«Le stalle hanno già troppo personale», avvisa il tesoriere: l'imperatore sbuffa e {A} resta in gara."
    ],
    "perde": [
     "Il tesoriere gonfia i conti per salvare {A}: scoperto, va a contare sassi in una miniera lontana."
    ],
    "ferito": [
     "Il tesoriere fa contare a {A} le monete fino al verdetto: occhi incrociati."
    ],
    "male": [
     "«Un gladiatore in più è un pasto in più», nota il tesoriere: dito giù, e {A} si guadagna il pane col forcone."
    ]
   }
  },
  "Il Capo dei Domatori": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il capo dei domatori fa un fischio: un elefante si avvicina e fa ombra a {A}.",
     "«Seduto, acquaiolo!», ordina il capo dei domatori: l'acquaiolo ubbidisce accanto a {A}."
    ],
    "perde": [
     "Il capo dei domatori disseta {A}, poi scappa una giraffa e va a inseguirla per mezza Italia."
    ],
    "ferito": [
     "Il capo dei domatori premia {A} col biscottino dei leoni per resistere: lingua che pizzica."
    ],
    "male": [
     "«Fermo!», grida il domatore a un leone: si blocca {A}, la gara va avanti senza e arriva il forcone."
    ]
   },
   "pollice": {
    "ok": [
     "Il capo dei domatori fischia il comando «su»: l'imperatore scatta col dito per abitudine. {A} resta.",
     "Il capo dei domatori posa uno zuccherino sul naso imperiale: fermo lì, col pollice su. {A} passa."
    ],
    "perde": [
     "Il domatore salva {A}, ma l'imperatore vuole imparare a farsi ubbidire: domatore chiuso a palazzo."
    ],
    "ferito": [
     "Il capo dei domatori insegna a {A} a fare il saltino per commuovere il palco: caviglia storta."
    ],
    "male": [
     "Il domatore grida «giù!» al suo leone: l'imperatore ubbidisce pure lui e {A} va a strigliare i cavalli."
    ]
   }
  },
  "La Principessa Annoiata": {
   "tag": "",
   "arsura": {
    "ok": [
     "«Che secco, qui», sbadiglia la principessa annoiata: dieci servi corrono a innaffiare {A}.",
     "«Questo sole mi stufa», sospira la principessa annoiata: il tendone si chiude proprio sopra {A}."
    ],
    "perde": [
     "La principessa annoiata passa l'acqua a {A}, poi si annoia anche di questo e se ne va a teatro."
    ],
    "ferito": [
     "La principessa annoiata sbadiglia e contagia {A}: uno sbadiglio così largo che la mascella fa cric."
    ],
    "male": [
     "«Chi suda mi annoia», dice la principessa: {A} sparisce dalla sua vista, cioè dentro le stalle."
    ]
   },
   "pollice": {
    "ok": [
     "L'imperatore tentenna e la principessa sbadiglia: «Su, che invecchio». Il dito scatta su per {A}.",
     "«Senza {A} mi annoio di più», dice la principessa: l'imperatore teme il broncio e dice sì."
    ],
    "perde": [
     "La principessa annoiata salva {A}, poi decide che i gladiatori sono roba vecchia e passa alle bighe."
    ],
    "ferito": [
     "La principessa annoiata vuole una capriola prima del voto: {A} esegue e si ritrova la tunica annodata."
    ],
    "male": [
     "«Fate presto», sbuffa la principessa: l'imperatore punta il dito a caso, giù, e {A} afferra il forcone."
    ]
   }
  },
  "Il Gemello dell'Imperatore": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il gemello dell'imperatore si siede sul trono e ordina acqua: le guardie la portano a {A}.",
     "Il gemello dell'imperatore si fa dare il baldacchino reale, lo trascina giù e lo pianta sopra {A}."
    ],
    "perde": [
     "Il gemello porta da bere a {A}, poi lo scambiano per il fratello e lo chiudono in senato per giorni."
    ],
    "ferito": [
     "Il gemello dà a {A} l'acqua di rose del fratello, profumatissima: ora ci sono le api intorno."
    ],
    "male": [
     "Il gemello ordina «acqua ai cavalli!» indicando {A}: le guardie non discutono e via alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il gemello si affaccia prima del fratello e alza il dito: la folla applaude, voto fatto. {A} resta.",
     "L'imperatore fa giù, il gemello su: le guardie non li distinguono e seguono il più simpatico. {A} resta."
    ],
    "perde": [
     "Il gemello salva {A} fingendosi il fratello: scoperto, finisce a fare il gemello in esilio."
    ],
    "ferito": [
     "Per confondere il palco il gemello presta a {A} la sua tunica, strettissima: si respira a metà."
    ],
    "male": [
     "Il gemello giura di fare il contrario del fratello, poi per abitudine lo copia: {A} va in stalla."
    ]
   }
  },
  "L'Allenatore dei Gladiatori": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Finita l'acqua, l'allenatore lancia a {A} la borraccia segreta, quella che negava di avere.",
     "«Dietro il gladiatore più grosso!», urla l'allenatore: {A} obbedisce e si gode un'ombra enorme."
    ],
    "perde": [
     "L'allenatore dà la borraccia a {A}, poi vede che un rivale corre meglio e va ad allenare quello."
    ],
    "ferito": [
     "«Bagna la testa!», urla l'allenatore: {A} infila l'elmo nel secchio e non lo sfila più."
    ],
    "male": [
     "«Riposo!», grida l'allenatore e indica una porta: è la stalla. {A} entra e ci trova la scopa."
    ]
   },
   "pollice": {
    "ok": [
     "«Su quel dito, forza!», grida l'allenatore: l'imperatore, suo ex allievo, scatta e {A} resta.",
     "«La mossa migliore di {A} è domani», giura l'allenatore: l'imperatore vuole vederla e alza il dito."
    ],
    "perde": [
     "L'allenatore salva {A} promettendo di allenare l'imperatore: si chiudono in palestra e addio."
    ],
    "ferito": [
     "Al verdetto l'allenatore impone a {A} cento flessioni: braccia molli come fichi."
    ],
    "male": [
     "«Giù! Giù!», grida l'allenatore per le flessioni: l'imperatore capisce il voto e {A} va alle stalle."
    ]
   }
  },
  "Il Costruttore di Bighe": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il costruttore di bighe cala a {A} un sedile imbottito col parasole incorporato. ¦ Full optional.",
     "Il costruttore fa rotolare in arena una ruota di ricambio con un otre legato al mozzo: arriva a {A}."
    ],
    "perde": [
     "Il costruttore di bighe disseta {A}, poi lo chiamano per una biga senza ruota e corre via."
    ],
    "ferito": [
     "Il costruttore di bighe unge di grasso la brocca per farla scivolare a {A}: le mani non prendono più niente."
    ],
    "male": [
     "Il costruttore carica {A} su una biga per andare all'ombra: senza freni, capolinea alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il costruttore di bighe offre all'imperatore un poggiabraccio per il pollice: su, e {A} resta.",
     "Il costruttore di bighe ricorda al palco chi aggiusta la biga imperiale: per {A} il dito va su."
    ],
    "perde": [
     "Il costruttore salva {A} regalando la biga migliore e ora deve ricominciare da zero in officina."
    ],
    "ferito": [
     "Il costruttore fa entrare {A} in biga per fare scena al voto: una buca, e il collo scricchiola."
    ],
    "male": [
     "La biga del costruttore investe il tavolo imperiale: dito giù, e {A} va in stalla a lavare ruote."
    ]
   }
  },
  "L'Oracolo dell'Isola": {
   "tag": "",
   "arsura": {
    "ok": [
     "«Pioverà su un elmo solo», predice l'oracolo: arriva una nuvoletta e si ferma proprio su {A}.",
     "«Sotto il terzo sasso si beve», dice l'oracolo: {A} scava e trova un otre fresco."
    ],
    "perde": [
     "L'oracolo trova l'acqua a {A}, poi prevede la coda al ritorno e parte subito per evitarla."
    ],
    "ferito": [
     "«Berrai molto», predice l'oracolo: arrivano sei brocche e la pancia di {A} fa rumore di acquario."
    ],
    "male": [
     "«Vedo ombra e un secchio pieno», dice l'oracolo sotto il sole. Aveva ragione: {A} va a lavare le stalle."
    ]
   },
   "pollice": {
    "ok": [
     "«Se quel dito va giù, domani piove sul palco», avverte l'oracolo: l'imperatore non rischia e salva {A}.",
     "«Chi salva qualcuno oggi vince a dadi», sussurra l'oracolo all'imperatore: dito su per {A}."
    ],
    "perde": [
     "L'oracolo salva {A} con un enigma: l'imperatore vuole la soluzione e si porta l'oracolo a palazzo."
    ],
    "ferito": [
     "L'oracolo annuncia un inciampo: da quel momento {A} cammina a passettini e non riesce più a smettere."
    ],
    "male": [
     "«{A} farà strada coi cavalli», annuncia l'oracolo: l'imperatore aiuta il destino e ordina: stalla!"
    ]
   }
  },
  "Il Cuoco dell'Imperatore": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il cuoco cala dalla tribuna la pentola del brodo freddo: {A} si disseta a mestolate.",
     "Sole a picco: il cuoco dell'imperatore lancia a {A} un'anguria gelata della cucina reale. ¦ Era il dessert."
    ],
    "perde": [
     "Il cuoco passa a {A} l'acqua del pranzo imperiale: l'imperatore resta a secco e il cuoco scappa."
    ],
    "ferito": [
     "Il cuoco giura che la zuppa piccante disseta: a {A} esce fumo dalle orecchie."
    ],
    "male": [
     "Il cuoco dell'imperatore sbaglia anfora e manda l'olio: {A} scivola senza sosta fin nelle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito sta per scendere: il cuoco grida «è pronto il dolce!» e l'imperatore salva {A} di fretta.",
     "Il cuoco avvisa che senza il sì a {A} niente lasagne: il pollice vola su."
    ],
    "perde": [
     "Il cuoco ottiene il sì per {A}, ma deve cucinare giorno e notte: non metterà più piede in tribuna."
    ],
    "ferito": [
     "Il cuoco porta il dolce durante il voto: il vassoio scivola e la crema piove tutta su {A}."
    ],
    "male": [
     "Il cuoco brucia l'arrosto proprio al voto: l'imperatore se la prende col mondo e {A} finisce a portare fieno."
    ]
   }
  },
  "La Zia Ricca": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Sete nera: la zia ricca apre la borsa, ne pesca una bottiglia gelata e la lancia a {A}.",
     "La zia ricca urla «acqua al mio tesoro!» così forte che tre ambulanti corrono da {A}."
    ],
    "perde": [
     "La zia ricca porta da bere a {A}, si accorge dei prezzi dell'arena e torna a casa offesa."
    ],
    "ferito": [
     "La zia ricca ricopre {A} col suo scialle per fare ombra: caldo doppio e prurito."
    ],
    "male": [
     "La zia ricca vuota sulla testa di {A} il flacone di profumo: svenimento, e risveglio tra i cavalli."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito cala: la zia ricca sventola la sua borsa come una bandiera e strappa il sì per {A}.",
     "Il pollice traballa: la zia ricca promette un banchetto a tutto il palco, purché resti {A}. Su."
    ],
    "perde": [
     "La zia ricca salva {A} dando del tirchio all'imperatore: per farsi perdonare deve sparire in montagna."
    ],
    "ferito": [
     "La zia ricca pizzica le guance a {A} davanti all'imperatore per intenerirlo: guance viola."
    ],
    "male": [
     "La zia ricca si siede sul cuscino preferito dell'imperatore: lui punta il dito a terra e {A} va a spalare."
    ]
   }
  },
  "L'Oste della Taverna di Fronte": {
   "tag": "",
   "arsura": {
    "ok": [
     "Gole secche: l'oste attraversa la strada con una botte d'acqua fresca e riempie l'elmo di {A}.",
     "L'oste della taverna manda una caraffa gelata sul conto di {A}. ¦ Si paga a fine mese."
    ],
    "perde": [
     "L'oste porta da bere a {A}, vede che la taverna è rimasta vuota e torna al bancone."
    ],
    "ferito": [
     "L'oste disseta {A} con la sua gazzosa agitata: getto nel naso."
    ],
    "male": [
     "L'oste presenta il conto aperto di {A}: per saldarlo si va a spalare nelle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "L'oste fa arrivare il profumo delle sue polpette: l'imperatore, per correre a tavola, approva {A}.",
     "L'oste giura che {A} è il suo miglior cliente: l'imperatore, che cena lì, alza il dito."
    ],
    "perde": [
     "L'oste salva {A} giurando che l'imperatore mangerà gratis: deve restare ai fornelli giorno e notte."
    ],
    "ferito": [
     "L'oste lancia un tappo di botte per richiamare l'imperatore: rimbalza in testa a {A}."
    ],
    "male": [
     "L'oste ricorda all'imperatore il conto da pagare proprio al voto: per ripicca {A} va a mungere in stalla."
    ]
   }
  },
  "Il Barbiere dell'Imperatore": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il barbiere ferma le forbici finché l'imperatore non cede a {A} la sua bacinella d'acqua fresca.",
     "Dalla tribuna il barbiere cala il telo da bottega e spruzza acqua di rose su {A}."
    ],
    "perde": [
     "Il barbiere pianta l'imperatore a metà taglio per dar da bere a {A}: poi scappa lontanissimo."
    ],
    "ferito": [
     "Il barbiere rinfresca {A} con litri di lozione profumata: uno starnuto via l'altro."
    ],
    "male": [
     "Il barbiere offre a {A} un taglio contro il caldo: viene così brutto che conviene vivere coi cavalli."
    ]
   },
   "pollice": {
    "ok": [
     "«Muova la testa, così», dice il barbiere: l'imperatore annuisce e quel sì tiene {A} in gara.",
     "Pollice giù in vista: il barbiere avvicina le forbici al ciuffo imperiale. Dito su, {A} resta."
    ],
    "perde": [
     "Il barbiere salva {A} tenendo fermo l'imperatore col rasoio in mano: poi gli tocca fuggire."
    ],
    "ferito": [
     "Prima del verdetto il barbiere pettina {A} con troppa cera: il ciuffo ora è duro come un corno."
    ],
    "male": [
     "Il barbiere si distrae per {A} e taglia il ricciolo preferito dell'imperatore: conto pagato a colpi di scopa."
    ]
   }
  },
  "Il Capo dei Tifosi": {
   "tag": "r",
   "arsura": {
    "ok": [
     "La gola brucia: il capo dei tifosi intona «da bere!» con tremila voci e l'acqua arriva a {A}.",
     "Il capo dei tifosi fa sventolare tutte le bandiere insieme: una brezza fresca investe {A}."
    ],
    "perde": [
     "Il capo dei tifosi manda l'ultima borraccia a {A}, poi il coro lo porta in trionfo fuori dall'arena."
    ],
    "ferito": [
     "Contro il caldo la curva lancia borracce in massa: {A} schiva male e ha un bernoccolo."
    ],
    "male": [
     "Il capo dei tifosi intona un coro così lungo che l'acqua non arriva: {A} crolla e va a spalare."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice vacilla: il capo dei tifosi fa esplodere il coro e il dito sale spinto da tremila voci per {A}.",
     "Il capo dei tifosi stende uno striscione col volto di {A}: l'imperatore, emozionato, dice sì."
    ],
    "perde": [
     "Il capo dei tifosi grida troppo per salvare {A}, resta afono e cambia squadra per sempre."
    ],
    "ferito": [
     "Il coro per {A} fa tremare il palco: con quelle vibrazioni l'elmo scende sul naso."
    ],
    "male": [
     "Il capo dei tifosi sbaglia inno e canta quello dei rivali: l'imperatore fa giù, a {A} resta il forcone."
    ]
   }
  },
  "Il Commerciante di Tappeti": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sole spietato: il commerciante di tappeti srotola un tappeto enorme come tenda sopra {A}.",
     "Il commerciante sventola un tappeto persiano: vento fresco e un po' di polvere per {A}."
    ],
    "perde": [
     "Il commerciante stende il tappeto migliore sopra {A}, si accorge che sbiadisce e scappa col rotolo."
    ],
    "ferito": [
     "Il commerciante avvolge {A} in un tappeto per riparare dal sole: caldo da involtino."
    ],
    "male": [
     "Il commerciante srotola il tappeto con {A} sopra: corsa giù per la scala, dritto in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il commerciante giura che il suo tappeto vola, ma solo se {A} resta: l'imperatore dice sì per provarlo.",
     "Il commerciante srotola un tappeto rosso ai piedi dell'imperatore al momento del voto: lusingato, salva {A}."
    ],
    "perde": [
     "Il commerciante salva {A} promettendo all'imperatore un tappeto lungo fino al mare: deve ancora tesserlo."
    ],
    "ferito": [
     "Il commerciante tira il tappeto sotto il palco per distrarre l'imperatore: {A} finisce a terra."
    ],
    "male": [
     "Il commerciante vende all'imperatore un tappeto bucato: inciampo, ira e {A} va a battere tappeti in stalla."
    ]
   }
  },
  "La Sarta delle Toghe": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sole a picco: la sarta cuce tre toghe insieme e cala una tenda enorme sopra {A}.",
     "Manca l'acqua: la sarta delle toghe cala un filo lunghissimo con in fondo un otre per {A}."
    ],
    "perde": [
     "La sarta fa ombra a {A} con la toga dell'imperatore: lui resta in mutande e lei cambia provincia."
    ],
    "ferito": [
     "Contro il sole la sarta cuce un turbante sulla testa di {A}: fatica a passare sotto ogni porta."
    ],
    "male": [
     "La sarta copre {A} con una toga di lana grossa contro il sole: una sudata tremenda, resa immediata e stalle."
    ]
   },
   "pollice": {
    "ok": [
     "La sarta minaccia di non allargare più la toga imperiale: il pollice scatta su per {A}.",
     "Mentre l'imperatore dorme un secondo, la sarta gli cuce il pollice all'insù: {A} passa."
    ],
    "perde": [
     "La sarta salva {A} e l'imperatore, colpito, la vuole a cucire solo per lui, in una villa lontana."
    ],
    "ferito": [
     "Per il verdetto la sarta veste {A} da angioletto: tenerezza sì, ma le ali non si staccano più."
    ],
    "male": [
     "La sarta punge l'imperatore per svegliarlo: lui urla, indica il pavimento e a {A} tocca pulirlo, alle stalle."
    ]
   }
  },
  "Lo Scultore": {
   "tag": "",
   "arsura": {
    "ok": [
     "Arsura tremenda: lo scultore porta a {A} il secchio d'acqua che usa per l'argilla.",
     "Lo scultore trascina in mezzo all'arena un busto gigante che fa ombra proprio a {A}."
    ],
    "perde": [
     "Lo scultore versa l'acqua del suo atelier a {A}, resta senza argilla e va a cercare una cava."
    ],
    "ferito": [
     "Lo scultore rinfresca {A} con acqua e argilla. Il sole la cuoce: ora i capelli suonano come un vaso."
    ],
    "male": [
     "Lo scultore offre ombra a {A} in cambio di una posa: la creta asciuga, la gara finisce e si va in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Lo scultore scopre una statua dell'imperatore che fa sì: lui, per somigliarle, alza il pollice per {A}.",
     "Il pollice scende: lo scultore mostra il busto imperiale ancora senza naso e chiede: «Finisco?». {A} passa."
    ],
    "perde": [
     "Lo scultore salva {A} promettendo all'imperatore una statua alta come una torre: resta a vita sui ponteggi."
    ],
    "ferito": [
     "Lo scultore esulta per {A} e dal martello parte una nuvola di marmo: starnuti fino a sera."
    ],
    "male": [
     "La statua dello scultore ha il naso lungo un braccio: l'imperatore si riconosce e {A} va a pulire i muli."
    ]
   }
  },
  "Il Venditore d'Acqua": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Sete per tutti: il venditore d'acqua lancia una brocca volante che {A} afferra al volo.",
     "Il venditore d'acqua fa il prezzo del giorno: «un sorso per un sorriso», e {A} sorride benissimo."
    ],
    "perde": [
     "Il venditore d'acqua regala la prima brocca a {A}, resta sbalordito di sé e cambia mestiere."
    ],
    "ferito": [
     "La brocca volante del venditore d'acqua atterra sull'elmo di {A}: ci resta calzata."
    ],
    "male": [
     "Il venditore d'acqua chiede a {A} cento monete a sorso: senza un soldo, si paga a secchiate di stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice vacilla: il venditore porta da bere all'imperatore assetato, che ringrazia salvando {A}.",
     "Il venditore d'acqua abbassa i prezzi a chi vota sì: l'imperatore, tirchio, dice sì a {A}."
    ],
    "perde": [
     "Il venditore salva {A} scommettendo di riempire la piscina imperiale: con una brocca alla volta."
    ],
    "ferito": [
     "Il venditore sbaglia mira con la brocca destinata all'imperatore: doccia e raffreddore per {A}."
    ],
    "male": [
     "Il venditore presenta all'imperatore il conto della brocca: risposta a pollice in giù, e {A} prende la pala."
    ]
   }
  },
  "La Guida Turistica": {
   "tag": "r",
   "arsura": {
    "ok": [
     "«Bagnate quell'atleta», ordina la guida turistica: cinquanta turisti passano le borracce a {A}.",
     "La guida turistica sposta il suo gruppo davanti al sole: cinquanta persone fanno ombra a {A}."
    ],
    "perde": [
     "La guida turistica regala a {A} l'acqua del gruppo: i turisti protestano e la trascinano altrove."
    ],
    "ferito": [
     "Contro il caldo la guida turistica fa spruzzare {A} da cinquanta turisti: raffreddore."
    ],
    "male": [
     "«Niente acqua? Visita alle stalle!», dice la guida turistica: il gruppo si porta {A} a spalare."
    ]
   },
   "pollice": {
    "ok": [
     "Cinquanta pollici su a comando della guida turistica: l'imperatore, confuso, alza il suo per {A}.",
     "La guida turistica chiede una foto ricordo col sì: l'imperatore si mette in posa e {A} resta."
    ],
    "perde": [
     "La guida turistica fa cantare il gruppo per {A}: l'imperatore ride, poi li rimanda tutti a casa."
    ],
    "ferito": [
     "Pollice su! I turisti della guida vogliono un ricordo di {A}: uno si porta via un sandalo."
    ],
    "male": [
     "La guida turistica giura che il pollice giù porta fortuna: cinquanta dita giù e {A} va a strigliare cavalli."
    ]
   }
  },
  "Il Suonatore di Tromba": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Il sole cuoce: il suonatore di tromba suona la pausa e tutti si fermano, con l'acqua per {A}.",
     "Il suonatore di tromba imita il richiamo dell'acquaiolo, e quello vero corre a vedere il rivale: {A} beve."
    ],
    "perde": [
     "Il suonatore di tromba dà la sua borraccia a {A}, resta a gola secca e va a cercarsi un pozzo."
    ],
    "ferito": [
     "Il suonatore soffia aria nella sua tromba per fare vento a {A}: orecchie che ronzano."
    ],
    "male": [
     "Il suonatore di tromba suona la ritirata invece della pausa: {A} obbedisce e si ritira in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito sta per calare: il suonatore di tromba squilla la fine della prova e {A} passa.",
     "Verdetto in corso: uno squillo del suonatore fa sobbalzare l'imperatore, il dito schizza in su e {A} passa."
    ],
    "perde": [
     "Il suonatore di tromba suona la grazia per {A} troppo presto: cacciato dalla banda dell'arena."
    ],
    "ferito": [
     "La tromba squilla all'orecchio di {A} proprio al verdetto: fischio in testa."
    ],
    "male": [
     "Il suonatore sbaglia segnale e suona la sconfitta: l'imperatore conferma e {A} va al letame."
    ]
   }
  },
  "L'Attrice di Teatro": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Il sole cuoce: l'attrice sviene benissimo, arrivano tre secchi d'acqua e uno finisce su {A}.",
     "L'attrice di teatro recita «la sete del deserto» così bene che l'imperatore manda una brocca a {A}."
    ],
    "perde": [
     "L'attrice porta acqua a {A}, un capocomico la nota e la scrittura sui due piedi: parte subito."
    ],
    "ferito": [
     "L'attrice abbraccia {A} recitando l'addio e rovescia brocca e trucco: faccia blu fino a sera."
    ],
    "male": [
     "L'attrice insegna a {A} a svenire: viene così bene che parte la barella, direzione stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito cala: l'attrice cade in ginocchio con lacrime vere e l'imperatore, commosso, salva {A}.",
     "L'attrice recita il lamento del cigno davanti all'imperatore: tutti incantati, {A} passa."
    ],
    "perde": [
     "L'attrice salva {A} con la scena madre: l'imperatore la vuole a palazzo ogni sera."
    ],
    "ferito": [
     "L'attrice si butta addosso a {A} piangendo per convincere l'imperatore: costole schiacciate."
    ],
    "male": [
     "L'attrice sbaglia copione e strilla «condannatelo!»: l'imperatore esegue e {A} esce con la ramazza."
    ]
   }
  },
  "Il Capo dei Pompieri": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il capo dei pompieri mette tutti in fila: un secchio dopo l'altro arriva l'acqua fino a {A}.",
     "Suona l'allarme sete e il capo dei pompieri versa un secchio fresco su {A}."
    ],
    "perde": [
     "Acqua finita: il capo dei pompieri versa a {A} l'ultima botte, poi corre a un incendio e non torna."
    ],
    "ferito": [
     "Contro la sete il capo dei pompieri fa volare dieci secchi insieme: {A} ha le orecchie tappate."
    ],
    "male": [
     "Il capo dei pompieri scambia il naso rosso di {A} per un incendio: getto, scivolone e arrivo tra le mucche."
    ]
   },
   "pollice": {
    "ok": [
     "La pompa del capo dei pompieri punta il palco: il pollice va su alla svelta e {A} resta.",
     "Il capo dei pompieri urla «brucia il buffet!»: l'imperatore scatta col pollice in su e {A} passa."
    ],
    "perde": [
     "Il capo dei pompieri lava l'imperatore per salvare {A}: finisce di turno nel deserto, senza acqua."
    ],
    "ferito": [
     "Per mettersi in mostra prima del voto {A} sale sulla scala del capo dei pompieri e scende con un piede storto."
    ],
    "male": [
     "Il capo dei pompieri inzuppa l'imperatore per salvare {A}: ordine immediato di asciugare tutte le stalle."
    ]
   }
  },
  "Il Professore di Latino": {
   "tag": "",
   "arsura": {
    "ok": [
     "Borracce a secco: il professore di latino ordina l'acqua con tanta grammatica che la portano a {A}.",
     "Il professore di latino apre il dizionario gigante e lo regge sopra {A} come un tetto."
    ],
    "perde": [
     "Il professore dà a {A} la sua borraccia, poi vede un errore su un muro e parte per correggerlo."
    ],
    "ferito": [
     "Contro il sole il professore fa ripetere a {A} le declinazioni: mal di testa garantito."
    ],
    "male": [
     "Il professore corregge la richiesta d'acqua di {A} per un'ora: collasso di noia e pala in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice scende: il professore di latino nota un errore nella sentenza e il voto salta. {A} resta.",
     "Il professore chiede all'imperatore di coniugare «condannare»: non ci riesce e fa passare {A}."
    ],
    "perde": [
     "Il professore corregge l'imperatore per salvare {A} e viene assegnato a insegnare in un'isola."
    ],
    "ferito": [
     "Il professore sgrida {A} per la postura proprio al verdetto: schiena rigida come un palo fino a sera."
    ],
    "male": [
     "Il professore corregge l'accento dell'imperatore: lui, furioso, abbassa il dito e {A} va ai muli."
    ]
   }
  },
  "La Fornaia": {
   "tag": "",
   "arsura": {
    "ok": [
     "Fa caldo come nel forno: la fornaia porge a {A} un panino freddo ripieno d'anguria.",
     "La fornaia cala una cesta con brocca e pane ancora fresco di giornata fino a {A}."
    ],
    "perde": [
     "La fornaia porta da bere a {A}, poi vede fumare il suo forno e scappa via."
    ],
    "ferito": [
     "La fornaia infila un cesto di vimini in testa a {A} per fare ombra: ci si impiglia."
    ],
    "male": [
     "La fornaia offre a {A} focaccia salatissima: sete al doppio, resa e ramazza in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito trema: la fornaia passa all'imperatore una ciambella calda, e lui con la bocca piena dice sì a {A}.",
     "La fornaia ricorda all'imperatore chi gli cuoce il pane, proprio sul pollice: su per {A}."
    ],
    "perde": [
     "La fornaia salva {A} promettendo pane fresco all'alba: si trasferisce a palazzo."
    ],
    "ferito": [
     "La fornaia lancia un filone all'imperatore per farsi notare: colpisce l'elmo di {A}."
    ],
    "male": [
     "La fornaia porge all'imperatore il pane di ieri: ci si rompe un dentino di bronzo e {A} va a fare la paglia."
    ]
   }
  },
  "Il Veterinario": {
   "tag": "",
   "arsura": {
    "ok": [
     "Niente da bere: il veterinario lancia a {A} la borsa d'acqua che portava per i leoni. ¦ Capiranno.",
     "Il veterinario chiama un elefante amico, che con la proboscide spruzza acqua fresca su {A}."
    ],
    "perde": [
     "Il veterinario dà a {A} l'acqua dei cammelli, poi li accompagna al pozzo e non fa ritorno."
    ],
    "ferito": [
     "Il veterinario cura la sete di {A} con la dose da cavallo: la pancia gorgoglia senza sosta."
    ],
    "male": [
     "Niente acqua: il veterinario visita {A}, prescrive riposo tra i cavalli e firma per le stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il veterinario mette un leoncino in braccio all'imperatore: intenerito, alza il pollice per {A}.",
     "Il veterinario avvisa che il dito imperiale è gonfio e va tenuto in alto: {A} resta."
    ],
    "perde": [
     "Il veterinario salva {A} promettendo di curare a vita il pappagallo imperiale: trasloca a palazzo."
    ],
    "ferito": [
     "Pollice in bilico: la scimmietta del veterinario tira l'orecchio a {A}, che ora ne ha uno più lungo."
    ],
    "male": [
     "Il veterinario consiglia per {A} aria di campagna: l'imperatore approva, secchio e stalle."
    ]
   }
  },
  "L'Indovina del Mercato": {
   "tag": "",
   "arsura": {
    "ok": [
     "Gole secche: l'indovina del mercato guarda nella palla, indica un mattone e c'è un pozzo per {A}.",
     "L'indovina prevede che {A} avrà sete e, per non sbagliare, si presenta con brocca e mantello."
    ],
    "perde": [
     "L'indovina porta a {A} l'acqua, poi legge la propria mano, si spaventa e scappa dall'arena."
    ],
    "ferito": [
     "L'indovina porge a {A} un tè di erbe contro la sete: piedi che formicolano."
    ],
    "male": [
     "L'indovina assicura che pioverà tra poco: {A} aspetta a bocca aperta e finisce a spalare."
    ]
   },
   "pollice": {
    "ok": [
     "L'indovina annuncia «le stelle vogliono il pollice su» e l'imperatore, superstizioso, obbedisce per {A}.",
     "L'indovina mostra le carte all'imperatore: se boccia {A} gli cadono i capelli. Sì immediato."
    ],
    "perde": [
     "L'indovina salva {A} promettendo oroscopi quotidiani: si trasferisce a corte e non torna."
    ],
    "ferito": [
     "L'indovina sparge sale attorno a {A} contro il pollice giù: scivolone."
    ],
    "male": [
     "L'indovina legge un futuro di fieno: l'imperatore vuole vederlo avverato e {A} va in stalla."
    ]
   }
  },
  "Il Notaio": {
   "tag": "",
   "arsura": {
    "ok": [
     "Acqua finita: il notaio trova in un vecchio atto il diritto di {A} a un otre gratis.",
     "Il notaio stende il suo pergamenone lunghissimo su due pali: una tenda perfetta per {A}."
    ],
    "perde": [
     "Il notaio scrive per {A} il diritto all'acqua, poi si perde tra le sue clausole e non ne esce."
    ],
    "ferito": [
     "Il notaio fa firmare a {A} trenta pagine prima di bere: crampo alla mano."
    ],
    "male": [
     "In piccolo il notaio aveva scritto «chi beve va in stalla»: {A} beve, e parte."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice scende: il notaio trova la clausola «pollice giù solo il lunedì». Oggi no, {A} resta.",
     "Il notaio fa firmare all'imperatore il sì prima del voto, tra le carte: niente da fare, {A} passa."
    ],
    "perde": [
     "Il notaio salva {A} con un contratto, ma ci ha messo se stesso in pegno: resta a corte."
    ],
    "ferito": [
     "Il notaio fa giurare {A} a mano alzata per tutto il verdetto: braccio di piombo."
    ],
    "male": [
     "In fondo al contratto del notaio c'è scritto «stalle»: l'imperatore firma e {A} parte."
    ]
   }
  },
  "Il Capitano della Nave da Carico": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sole a picco: il capitano della nave issa la vela in tribuna e l'ombra cade proprio su {A}.",
     "Il capitano della nave fa rotolare giù un barile preso dalla stiva: {A} beve fresco."
    ],
    "perde": [
     "Acqua finita: il capitano dà a {A} l'ultimo barile di bordo e salpa subito a cercarne altri."
    ],
    "ferito": [
     "La vela del capitano dondola sopra {A}: ombra sì, ma anche mal di mare in piena arena."
    ],
    "male": [
     "Il capitano manda a {A} acqua di mare: sete doppia, resa immediata e un secchio per le stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il capitano giura che senza {A} non salpa e il grano resta in porto: il dito risale.",
     "Il capitano grida «terra!», l'imperatore alza il dito per guardare lontano e {A} passa."
    ],
    "perde": [
     "Il capitano baratta la sua nave per il pollice su a {A} e riparte a piedi, chissà fino a dove."
    ],
    "ferito": [
     "Aspettando il pollice, il capitano abbraccia {A} con la corda in mano: nodo marinaro ai polsi."
    ],
    "male": [
     "Il capitano racconta tempeste: l'imperatore, col mal di mare, punta giù e {A} finisce a lavare le stalle."
    ]
   }
  },
  "Il Pescivendolo": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Fa caldo da morire: il pescivendolo rovescia il ghiaccio del suo banco addosso a {A}.",
     "Il pescivendolo urla «acqua fresca!» con quella voce, e l'acquaiolo corre da {A} a mani piene."
    ],
    "perde": [
     "Il pescivendolo presta il ghiaccio a {A}: il pesce si sta guastando e scappa al mercato."
    ],
    "ferito": [
     "Contro il sole il pescivendolo mette un merluzzo gelato in testa a {A}: capelli che sanno di mare."
    ],
    "male": [
     "Il pescivendolo passa a {A} il secchio dell'acqua dei pesci: nausea, resa e ramazza in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito cala: il pescivendolo sbatte sul palco un tonno che scodinzola ancora, e nello spavento va su per {A}.",
     "Il dito esita: il pescivendolo urla «sì!» da mercato e l'imperatore, confuso, lo ripete per {A}."
    ],
    "perde": [
     "Il pescivendolo regala tutto il banco per salvare {A} e parte per pescare da un'altra parte."
    ],
    "ferito": [
     "Il pescivendolo sventola un'aringa per farsi vedere dall'imperatore: {A} ne porta l'odore per giorni."
    ],
    "male": [
     "Il pescivendolo porge all'imperatore un pesce vecchio: dito giù e {A} va a pulire i cavalli."
    ]
   }
  },
  "La Fioraia": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il sole brucia: la fioraia spruzza {A} col suo annaffiatoio di rose, fresco e profumato.",
     "Col suo carretto di fiori la fioraia fa una pergola profumata, con l'ombra sopra {A}."
    ],
    "perde": [
     "La fioraia versa a {A} l'acqua dei gigli e corre a casa a prenderne altra, prima che appassiscano."
    ],
    "ferito": [
     "La fioraia porge a {A} un mazzo fresco contro il caldo: dentro c'è un'ape, naso gonfio."
    ],
    "male": [
     "La fioraia offre a {A} un bouquet pieno di polline: starnuti, resa e secchio in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito sta per calare: la fioraia lancia una rosa all'imperatore al momento giusto e {A} passa.",
     "La fioraia riempie il palco di petali mentre si decide: l'imperatore sorride e {A} resta."
    ],
    "perde": [
     "La fioraia salva {A} promettendo un giardino a palazzo: resta lì a piantare gerani."
    ],
    "ferito": [
     "La fioraia lancia a {A} il mazzo con tutto il vaso: la schivata riesce, il collo resta storto."
    ],
    "male": [
     "La fioraia lancia un'ortica per sbaglio: l'imperatore punta giù e {A} va ai muli."
    ]
   }
  },
  "Il Mago delle Feste": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il mago delle feste copre l'elmo di {A} col fazzoletto e voilà: è colmo d'acqua.",
     "Il mago fa sparire il sole dietro il suo mantello gigante: {A} sta all'ombra, gli altri no."
    ],
    "perde": [
     "Il mago fa apparire una fontana per {A}, poi fa sparire se stesso e non ricorda come tornare."
    ],
    "ferito": [
     "Il mago pesca l'acqua dall'orecchio di {A}: esce, ma l'udito continua a fare glu glu."
    ],
    "male": [
     "Il mago trasforma l'acqua di {A} in un coniglio: niente da bere, svenimento e risveglio nel fieno."
    ]
   },
   "pollice": {
    "ok": [
     "L'imperatore punta giù: il mago gli scambia il pollice con uno rivolto in su. {A} resta.",
     "Il mago estrae un coniglio dalla corona: l'imperatore batte le mani a pollici alti e {A} passa."
    ],
    "perde": [
     "Il mago salva {A} ipnotizzando l'imperatore, poi ipnotizza per sbaglio se stesso e se ne va a fare coccodè."
    ],
    "ferito": [
     "Per distrarre dal pollice il mago sega a metà la tunica di {A}: davanti c'è, dietro manca."
    ],
    "male": [
     "Il mago sfila la sedia da sotto l'imperatore: il tonfo gli gira il dito in giù e {A} va a spalare."
    ]
   }
  },
  "Il Giardiniere Imperiale": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sete terribile: il giardiniere imperiale cala l'annaffiatoio lunghissimo e disseta {A}.",
     "Il giardiniere imperiale spinge una palma in vaso fino a {A}: ombra vera, anche due datteri."
    ],
    "perde": [
     "Il giardiniere dà l'acqua delle rose a {A}: i fiori appassiscono e lui fugge in un altro orto."
    ],
    "ferito": [
     "Il giardiniere annaffia {A} con l'acqua del concime: fresco sì, ma puzza fino a sera."
    ],
    "male": [
     "Il giardiniere scambia {A} per una siepe e ci pianta attorno un recinto: gara finita, si va in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice scende: il giardiniere porta all'imperatore la rosa più bella e gli strappa il sì per {A}.",
     "Sul verdetto il giardiniere minaccia di non annaffiare più le aiuole: il dito si alza per {A}."
    ],
    "perde": [
     "Il giardiniere salva {A} promettendo un parco intero: non torna più, va a piantare alberi."
    ],
    "ferito": [
     "Il giardiniere offre un cactus come dono di pace proprio a {A}: dita piene di spine."
    ],
    "male": [
     "Il giardiniere taglia la siepe preferita dell'imperatore per sbaglio: per {A} zappa e stalle."
    ]
   }
  },
  "La Dentista": {
   "tag": "",
   "arsura": {
    "ok": [
     "Gole secche: la dentista porta a {A} il bicchiere che di solito usa per sciacquare. ¦ Pulito.",
     "La dentista con la sua pompetta rinfresca {A} goccia a goccia, precisa al millimetro."
    ],
    "perde": [
     "La dentista dà l'acqua a {A}, poi sente gridare «ho male a un molare» e corre via."
    ],
    "ferito": [
     "La dentista ispeziona la bocca di {A} prima di dare acqua: mascella bloccata aperta."
    ],
    "male": [
     "La dentista addormenta la lingua a {A} contro la sete: si addormenta tutto il resto e tocca andare in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito cala: la dentista ricorda all'imperatore l'appuntamento di domani. Subito su per {A}.",
     "La dentista agita il trapano durante il verdetto: l'imperatore diventa gentilissimo con {A}."
    ],
    "perde": [
     "La dentista salva {A} con la cura gratis a vita: l'imperatore la assume a tempo pieno."
    ],
    "ferito": [
     "La dentista esorta {A} a sorridere all'imperatore: crampo alle guance."
    ],
    "male": [
     "La dentista rimanda l'appuntamento dell'imperatore: festeggia bocciando il primo che vede, cioè {A}. Stalle."
    ]
   }
  },
  "Il Tassista col Carretto": {
   "tag": "",
   "arsura": {
    "ok": [
     "Tre scorciatoie e il tassista col carretto scarica un'anfora ai piedi di {A}. ¦ Senza tassametro.",
     "Il tassista parcheggia il carretto in doppia fila davanti a {A}: il tettuccio fa ombra."
    ],
    "perde": [
     "Il tassista porta l'acqua a {A}, poi prende un cliente per l'altra sponda del mare e sparisce."
    ],
    "ferito": [
     "Il tassista inchioda col carretto a un soffio da {A}: l'anfora vola in faccia, naso rosso."
    ],
    "male": [
     "«Ti porto a bere», dice il tassista: sbaglia strada e scarica {A} alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il tassista chiacchiera così tanto che l'imperatore dice sì a {A} pur di zittirlo.",
     "Il pollice scende: il tassista offre corse gratis a vita e il dito risale in fretta per {A}."
    ],
    "perde": [
     "Il tassista salva {A} regalando il carretto all'imperatore e se ne torna a piedi al suo paese."
    ],
    "ferito": [
     "Verdetto in arrivo: il tassista porta {A} sotto il palco di corsa, e la curva regala il torcicollo."
    ],
    "male": [
     "Proprio al voto il tassista chiede all'imperatore una vecchia corsa non pagata: per ripicca {A} va al letame."
    ]
   }
  },
  "La Cantante d'Opera": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Caldo feroce: la cantante d'opera fa un acuto, si spacca un otre in tribuna e l'acqua piove su {A}.",
     "La cantante d'opera tiene una nota così lunga che si apre il cancello del pozzo per {A}."
    ],
    "perde": [
     "La cantante porge a {A} la sua tisana, perde la voce e va a curarsi al mare."
    ],
    "ferito": [
     "La cantante rinfresca {A} con una ninna nanna: uno sbadiglio così grande che la mascella si incastra."
    ],
    "male": [
     "La cantante d'opera canta tanto che {A} si tappa le orecchie, perde la prova e va tra i cavalli."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito sta per calare: la cantante fa un acuto, tutti si bloccano e {A} passa il turno.",
     "La cantante intona la lode dell'imperatore al momento del voto: lui si commuove e salva {A}."
    ],
    "perde": [
     "La cantante salva {A} promettendo concerti ogni sera a palazzo: non la rivedranno più."
    ],
    "ferito": [
     "L'acuto della cantante per {A} fa crepare l'elmo: resta storto sulla testa."
    ],
    "male": [
     "La cantante stona proprio sul sì: l'imperatore fa giù per dispetto e {A} va al secchio."
    ]
   }
  },
  "Il Maestro di Ginnastica": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Sete feroce: il maestro di ginnastica fischia la pausa e passa a {A} la borraccia d'allenamento.",
     "Il maestro di ginnastica fa piegare i tifosi in fila: una schiera di schiene fa ombra a {A}."
    ],
    "perde": [
     "Il maestro dà la borraccia a {A}, poi vede dei tifosi pigri e se li porta a correre altrove."
    ],
    "ferito": [
     "Contro il caldo il maestro fa fare a {A} venti flessioni per meritare l'acqua: braccia molli."
    ],
    "male": [
     "Il maestro fischia «giro dell'arena!» con la sete addosso: {A} crolla e finisce in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice scende: il maestro fischia così forte che l'imperatore scatta col dito su per {A}.",
     "«Braccia in alto!», ordina il maestro di ginnastica: l'imperatore ubbidisce e il pollice salva {A}."
    ],
    "perde": [
     "Il maestro salva {A} promettendo di allenare l'imperatore ogni alba: non lo rivedono più."
    ],
    "ferito": [
     "Il maestro fa saltellare {A} per impressionare il palco: caviglia che protesta."
    ],
    "male": [
     "Il maestro ordina flessioni all'imperatore: offesa, dito giù, e {A} va a strigliare asini."
    ]
   }
  },
  "Il Gelataio": {
   "tag": "",
   "arsura": {
    "ok": [
     "Niente acqua? Il gelataio salta la coda e passa a {A} una coppa di neve di montagna al limone.",
     "Il gelataio lancia palline gelate dalla tribuna: {A} ne acchiappa tre al volo e rinasce."
    ],
    "perde": [
     "Il gelataio regala tutta la sua neve a {A}, resta senza merce e va a vendere castagne al nord."
    ],
    "ferito": [
     "Il gelataio porta tre coppe di neve: {A} le divora di corsa e resta col cervello congelato."
    ],
    "male": [
     "Il gelataio serve prima tutta la coda: quando tocca a {A}, neve sciolta e gambe pure. Stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice trema: il gelataio porge un cono gigante, l'imperatore lo regge col dito su e {A} passa.",
     "Il gelataio promette il gusto nuovo solo se {A} resta: l'imperatore firma subito."
    ],
    "perde": [
     "Il gelataio salva {A} e l'imperatore lo assume per fare gelati solo a lui, chiuso a palazzo."
    ],
    "ferito": [
     "Aspettando il pollice, il gelataio passa un cono a {A}: cola nell'armatura, che ora incolla."
    ],
    "male": [
     "Il gelataio dà all'imperatore il gusto carciofo: smorfia, dito giù e {A} saluta tutti col secchio in mano."
    ]
   }
  },
  "Il Cognato dell'Arbitro": {
   "tag": "",
   "arsura": {
    "ok": [
     "Acqua finita: il cognato dell'arbitro ricorda all'arbitro chi porta il dolce a Natale, e {A} riceve la brocca.",
     "Il cognato dell'arbitro fa un cenno: l'arbitro fischia la pausa proprio quando {A} è in ombra."
    ],
    "perde": [
     "Il cognato ottiene l'acqua per {A}, ma l'arbitro lo scarica dalla cena di famiglia e sparisce."
    ],
    "ferito": [
     "Il cognato dell'arbitro lancia a {A} la borraccia di famiglia, piena di tappi: mal di denti."
    ],
    "male": [
     "Il cognato litiga con l'arbitro su chi paga le anfore: {A} resta a secco e finisce in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice vacilla: il cognato fa gli occhi dolci all'arbitro, che consiglia il sì per {A}.",
     "Il dito è a metà: il cognato minaccia di raccontare del regalo di Natale. L'arbitro fa dire su per {A}."
    ],
    "perde": [
     "Il cognato strappa il sì per {A}, poi l'arbitro lo caccia dal parentado e sparisce."
    ],
    "ferito": [
     "Il cognato dà una gomitata all'arbitro per {A}, ma sbaglia e colpisce l'elmo: ronzio."
    ],
    "male": [
     "Il cognato chiede all'arbitro indietro un prestito proprio al voto: per ripicca {A} va a spalare paglia."
    ]
   }
  },
  "La Postina": {
   "tag": "",
   "arsura": {
    "ok": [
     "Fa un caldo da matti: la postina consegna a {A} un pacco con dentro un'anfora fresca.",
     "La postina apre la sua borsa piena di buste e la usa come parasole sopra {A}."
    ],
    "perde": [
     "La postina porta da bere a {A}, poi deve finire il giro delle consegne e non torna."
    ],
    "ferito": [
     "La postina lancia il pacco dell'acqua a {A}: centrata la pancia, fiato corto."
    ],
    "male": [
     "La postina consegna l'anfora di {A} allo stalliere: per riaverla tocca lavorare con lui."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito sta calando: la postina consegna all'imperatore un'urgente, lui la legge e {A} resta.",
     "La postina irrompe col pacco reale: l'imperatore firma di fretta e alza il dito per {A}."
    ],
    "perde": [
     "La postina salva {A} consegnando una lettera segreta: deve portare la risposta fino in Siria."
    ],
    "ferito": [
     "La postina urta {A} di corsa col sacco delle lettere: scivolata sulla busta."
    ],
    "male": [
     "La postina consegna la bolletta all'imperatore: rabbia, dito giù e {A} va a spalare letame."
    ]
   }
  },
  "Il Ragioniere dell'Arena": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il ragioniere trova nei registri un'anfora dimenticata e la assegna a {A}.",
     "Il ragioniere dell'arena rifà i conti e scopre una pausa mai goduta: {A} si siede all'ombra."
    ],
    "perde": [
     "Il ragioniere segna un sorso di troppo per {A}, si licenzia per l'errore e va a contare pecore."
    ],
    "ferito": [
     "Il ragioniere fa firmare a {A} dodici ricevute per un sorso: mano addormentata."
    ],
    "male": [
     "Il ragioniere conta le gocce bevute da {A}: debito di sete, da saldare spalando nelle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito scende: il ragioniere rifà i conti e scopre che manca una prova. Verdetto rinviato, {A} resta.",
     "Il ragioniere avvisa che ogni eliminazione costa una paghetta: l'imperatore, tirchio, salva {A}."
    ],
    "perde": [
     "Il ragioniere trucca i conti per il pollice su a {A}, si vergogna e va in pensione."
    ],
    "ferito": [
     "Il ragioniere recita il regolamento a {A} mentre il dito cala: emicrania assicurata."
    ],
    "male": [
     "Il ragioniere avvisa l'imperatore che {A} costa troppo: pollice giù, grembiule e forcone."
    ]
   }
  },
  "Il Pittore di Ritratti": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il sole brucia: il pittore di ritratti tiene la tela sopra {A} come un ombrellone colorato.",
     "Il pittore porge a {A} l'acqua pulita dei pennelli, prima che diventi blu."
    ],
    "perde": [
     "Il pittore dà a {A} l'acqua dei pennelli, non può più finire il ritratto e scappa dal committente."
    ],
    "ferito": [
     "Il pittore schizza {A} di azzurro per dargli frescura: faccia tinta fino a domani."
    ],
    "male": [
     "Il pittore vuole {A} in posa sotto il sole per il ritratto: svenimento e risveglio accanto a un mulo."
    ]
   },
   "pollice": {
    "ok": [
     "«Fermo così, col pollice in su!», ordina il pittore: l'imperatore resta in posa e {A} passa.",
     "Verdetto in arrivo: il pittore mostra un ritratto dell'imperatore generoso, e lui salva {A}."
    ],
    "perde": [
     "Il pittore salva {A} firmando un contratto per cento ritratti: scompare a palazzo."
    ],
    "ferito": [
     "Il pittore vuole disegnare {A} mentre aspetta il verdetto: posa impossibile, crampo."
    ],
    "male": [
     "Il pittore dipinge l'imperatore con le orecchie grandi: dito giù e {A} va a raccogliere fieno."
    ]
   }
  },
  "La Levatrice": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sete tremenda: la levatrice fa un cenno a mezza tribuna, e dieci mani passano acqua a {A}.",
     "La levatrice stende il suo grembiule enorme sopra {A} come una tenda."
    ],
    "perde": [
     "La levatrice dà da bere a {A}, poi qualcuno urla «ci siamo!» e scappa a far nascere un bimbo."
    ],
    "ferito": [
     "La levatrice fascia {A} come un neonato contro il sole: braccia bloccate."
    ],
    "male": [
     "La levatrice fa fare a {A} il riposino dopo il latte caldo a mezzogiorno: risveglio in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "«Ti ho visto nascere!», grida la levatrice all'imperatore: il dito torna su per {A}.",
     "La levatrice mostra al palco il sonaglio della culla imperiale: l'imperatore cede per {A}."
    ],
    "perde": [
     "La levatrice salva {A} raccontando della culla dell'imperatore: viene rinchiusa a corte per discrezione."
    ],
    "ferito": [
     "La levatrice prende {A} in braccio per intenerire il palco: schiena scricchiolante."
    ],
    "male": [
     "La levatrice racconta che l'imperatore piangeva sempre: lui si offende e {A} va ai cavalli."
    ]
   }
  },
  "Il Custode delle Chiavi": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il custode delle chiavi ne prova novanta, apre la dispensa fresca e fa entrare {A}.",
     "Acqua finita: il custode trova la chiave di un rubinetto dimenticato e {A} si mette sotto."
    ],
    "perde": [
     "Il custode apre il pozzo per dar da bere a {A}, ci perde il mazzo e scende a cercarlo, senza risalire."
    ],
    "ferito": [
     "Per aprire la fontana il custode lancia giù il mazzo delle chiavi: centra l'alluce di {A}."
    ],
    "male": [
     "Il custode apre la porta sbagliata in cerca d'acqua: è la stalla, e {A} ci resta chiuso dentro."
    ]
   },
   "pollice": {
    "ok": [
     "Il custode ricorda all'imperatore chi ha la chiave della dispensa: pollice su per {A}.",
     "Il custode tintinna il mazzo senza sosta: l'imperatore alza il dito per zittirlo e {A} resta."
    ],
    "perde": [
     "Il custode salva {A} aprendo la cantina segreta dell'imperatore davanti a tutti: fugge e non torna più."
    ],
    "ferito": [
     "Il custode agita il mazzo per farsi vedere da {A} durante il voto: le chiavi volano e gli ammaccano l'elmo."
    ],
    "male": [
     "Il custode chiude la grazia di {A} in un baule e non trova la chiave: nel frattempo, scopa e stalle."
    ]
   }
  },
  "Il Bagnino delle Terme": {
   "tag": "",
   "arsura": {
    "ok": [
     "Dalla tribuna il bagnino delle terme cala un secchio d'acqua fresca: {A} ci infila tutta la testa.",
     "Sole a picco: il bagnino pianta l'ombrellone del salvataggio e fischia via tutti, tranne {A}."
    ],
    "perde": [
     "Il bagnino rinfresca {A}, poi sente gridare «aiuto!» dalle terme e scappa via col salvagente."
    ],
    "ferito": [
     "Il bagnino avvisa che arriva l'acqua fischiando nell'orecchio di {A}: ronzio fino a domani."
    ],
    "male": [
     "Il bagnino vede {A} col fiatone e fischia «fuori tutti»: l'unica uscita aperta porta alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito scende: il bagnino fischia il fallo e l'imperatore, confuso, lo rigira in su. {A} resta.",
     "«Ricorda chi ti ha insegnato a nuotare», dice il bagnino all'imperatore: e quel dito va su per {A}."
    ],
    "perde": [
     "Il bagnino ottiene il sì per {A}, ma ora l'imperatore vuole il bagnino in vasca con sé tutti i giorni."
    ],
    "ferito": [
     "Il bagnino, nell'attesa, insegna a {A} a nuotare a secco sulla sabbia: granelli in ogni piega."
    ],
    "male": [
     "Il bagnino fischia mentre l'imperatore decide: il dito, per lo spavento, va giù. {A} va a lavare i cavalli."
    ]
   }
  },
  "Il Falegname": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il falegname inchioda tre assi al volo e nasce una tettoia sopra {A}. ¦ Senza istruzioni.",
     "Il falegname cala uno sgabello in legno di pino: {A} si siede, riprende fiato e sta benissimo."
    ],
    "perde": [
     "Il falegname porta da bere a {A}, poi vede il palco che scricchiola e va a puntellarlo per giorni."
    ],
    "ferito": [
     "Il falegname sega un'asse per la tettoia proprio sopra la testa di {A}: segatura negli occhi."
    ],
    "male": [
     "La tettoia del falegname crolla e chiude {A} nel recinto dei muli: la gara finisce lì."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito sta calando e il falegname dà un colpo di martello: l'imperatore sobbalza, pollice su per {A}.",
     "La sedia imperiale dondola e il falegname giura: senza {A} in gara non l'aggiusta. Pollice su."
    ],
    "perde": [
     "Il falegname salva {A} promettendo un trono intagliato: ora lavora rinchiuso, per anni."
    ],
    "ferito": [
     "Il falegname monta un podio per far notare {A} al verdetto: traballa tanto che gira la testa."
    ],
    "male": [
     "Il falegname martella sul più bello: il dito imperiale scappa in giù e {A} impugna la scopa."
    ]
   }
  },
  "La Parrucchiera dell'Imperatrice": {
   "tag": "",
   "arsura": {
    "ok": [
     "Non c'è più acqua: la parrucchiera tira fuori lo spruzzino e innaffia {A} come un basilico.",
     "La parrucchiera minaccia di raccontare chi si tinge a palazzo: arriva subito un'anfora per {A}."
    ],
    "perde": [
     "La parrucchiera disseta {A}, poi le arriva un pettegolezzo bomba: parte a raccontarlo per tutta Roma."
    ],
    "ferito": [
     "La parrucchiera rinfresca la testa di {A} con la lozione sbagliata: riccioli duri come chiodi."
    ],
    "male": [
     "Per il fresco la parrucchiera porta {A} nel suo salone, fuori dall'arena: squalifica, e ora si spala."
    ]
   },
   "pollice": {
    "ok": [
     "«So chi russa a palazzo», sussurra la parrucchiera: l'imperatore alza il dito e salva {A} in un lampo.",
     "«L'imperatrice tifa per {A}», butta lì la parrucchiera: l'imperatore vuole cenare in pace e dice sì."
    ],
    "perde": [
     "La parrucchiera salva {A} con un segreto, ma ora sa troppo: l'imperatore spedisce lei su un'isola."
    ],
    "ferito": [
     "Per il verdetto la parrucchiera cotona {A}: per passare dal cancello ora bisogna chinarsi."
    ],
    "male": [
     "La parrucchiera si lascia scappare che {A} parla male delle corone: dito giù e via alle stalle."
    ]
   }
  },
  "L'Orologiaio delle Meridiane": {
   "tag": "",
   "arsura": {
    "ok": [
     "L'orologiaio delle meridiane sposta un bastone e dichiara che è sera: pausa di riposo per {A}.",
     "L'orologiaio calcola dove l'ombra cadrà tra un minuto e fa spostare {A}: fresco garantito."
    ],
    "perde": [
     "L'orologiaio fa dare acqua a {A}, poi si accorge che è tardissimo e scappa al suo appuntamento."
    ],
    "ferito": [
     "L'orologiaio manda l'acqua a {A} solo allo scoccare dell'ora esatta: aspettando, il naso scotta."
    ],
    "male": [
     "«La gara è finita da un'ora», assicura l'orologiaio: {A} va a casa, non era vero. Ora si spala."
    ]
   },
   "pollice": {
    "ok": [
     "«È l'ora del pisolino», dice l'orologiaio: l'imperatore sbadiglia, rimanda il voto e {A} resta.",
     "L'orologiaio informa che alle tre il dito in giù porta sfortuna: l'imperatore guarda l'ombra e salva {A}."
    ],
    "perde": [
     "L'orologiaio salva {A} spostando l'ora del voto: l'imperatore vuole l'orologiaio a corte anche di notte."
    ],
    "ferito": [
     "Per il voto l'orologiaio mette {A} in posa come una meridiana, col braccio teso: non si piega più."
    ],
    "male": [
     "«È ora di pranzo», dice l'orologiaio: l'imperatore punta giù in fretta e {A} va a riempire i secchi."
    ]
   }
  },
  "Il Pizzaiolo": {
   "tag": "",
   "arsura": {
    "ok": [
     "Borracce vuote: il pizzaiolo fa consegna in tribuna, apre il cartone e dentro c'è una brocca per {A}.",
     "Il pizzaiolo fa volare la pasta fino a coprire il sole: {A} ci si ripara sotto. ¦ Margherita gigante."
    ],
    "perde": [
     "Il pizzaiolo porta l'acqua a {A}, poi arrivano cento ordini dagli spalti e torna di corsa al forno."
    ],
    "ferito": [
     "Il pizzaiolo rinfresca la testa di {A} con l'impasto crudo: resta un cappello che non si stacca."
    ],
    "male": [
     "Il pizzaiolo manda a {A} una pizza alle acciughe: sete tale da traslocare all'abbeveratoio delle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "«Chi ha ordinato la capricciosa?», grida il pizzaiolo: l'imperatore alza il pollice. E {A} resta.",
     "Il pizzaiolo fa roteare la pasta altissima: l'imperatore la indica estasiato col dito in su. {A} passa."
    ],
    "perde": [
     "Il pizzaiolo ottiene il sì per {A}, ma ora l'imperatore vuole il pizzaiolo a palazzo a impastare."
    ],
    "ferito": [
     "La pasta volante del pizzaiolo ricade sull'elmo di {A} e tappa le fessure: vista zero."
    ],
    "male": [
     "La pasta del pizzaiolo copre gli occhi all'imperatore, che vota a tentoni: giù. {A} va alle stalle."
    ]
   }
  },
  "La Lavandaia": {
   "tag": "",
   "arsura": {
    "ok": [
     "La lavandaia stende un lenzuolo bagnato sopra {A}: fresco come una cantina.",
     "La lavandaia strizza una tunica pulita in un secchio e porge l'acqua a {A}. ¦ Sa di lavanda."
    ],
    "perde": [
     "La lavandaia rinfresca {A} coi panni bagnati, poi si alza il vento e li insegue fino in Spagna."
    ],
    "ferito": [
     "La lavandaia mette un panno fradicio su {A}: quando si asciuga, la tunica è più corta di due dita."
    ],
    "male": [
     "La lavandaia scambia {A} per un mucchio di panni sporchi: cesta, carretto e scarico alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "«Quella macchia sulla toga non viene via da sola», dice la lavandaia: l'imperatore trema e salva {A}.",
     "La lavandaia stende un lenzuolo davanti all'imperatore: per scostarlo alza il dito. Voto fatto, {A} resta."
    ],
    "perde": [
     "La lavandaia salva {A} ma ora deve lavare a mano tutte le toghe del senato: addio gradinate."
    ],
    "ferito": [
     "La lavandaia vuole {A} in ordine davanti al palco e strofina col sapone: occhi che bruciano."
    ],
    "male": [
     "La lavandaia riporta al palco le mutande imperiali ristrette: dito giù, e {A} finisce in stalla."
    ]
   }
  },
  "Il Direttore del Coro": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Il direttore del coro fa cantare «acqua!» a tutta la gradinata: gli ambulanti corrono da {A}.",
     "Il direttore del coro ordina una nota lunghissima, a fine fiato tutti sbuffano: un bel venticello su {A}."
    ],
    "perde": [
     "Il direttore del coro fa dare da bere a {A}, poi sente un tenore fenomenale e lo segue in tournée."
    ],
    "ferito": [
     "Prima di bere si canta, ordina il direttore del coro: a {A} esce una voce da rana."
    ],
    "male": [
     "Il direttore del coro intona una ninna nanna: {A} si addormenta, gara persa e stalle da spazzare."
    ]
   },
   "pollice": {
    "ok": [
     "Il direttore del coro attacca «tanti auguri»: l'imperatore, commosso, alza il pollice e {A} passa.",
     "Il coro non molla un acuto: l'imperatore alza il dito per dire basta, ma vale come sì per {A}."
    ],
    "perde": [
     "Il direttore del coro salva {A} con un inno: l'imperatore vuole il direttore ogni mattina ai piedi del letto."
    ],
    "ferito": [
     "Il direttore fa strillare tutto il coro nell'orecchio di {A}: un fischio che dura fino a notte."
    ],
    "male": [
     "Il coro del direttore stecca proprio sul voto: l'imperatore, irritato, punta giù e {A} va alle stalle."
    ]
   }
  },
  "L'Allevatore di Api": {
   "tag": "",
   "arsura": {
    "ok": [
     "Dalla tribuna l'allevatore di api cala un vasetto di miele e acqua fresca: {A} rinasce.",
     "L'allevatore di api presta a {A} la sua tuta bianca col cappello a rete: il sole non passa."
    ],
    "perde": [
     "L'allevatore porta da bere a {A}, poi le sue api sciamano e corre dietro di loro in campagna."
    ],
    "ferito": [
     "L'allevatore versa miele sulla brocca per {A}: le dita restano incollate al manico."
    ],
    "male": [
     "L'allevatore porta a {A} l'alveare per errore: fuga a gambe levate, fino al rifugio delle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito scende e un'ape dell'allevatore ci ronza sotto: l'imperatore lo tira in su. {A} resta.",
     "L'allevatore di api promette che le sue bestiole impollineranno i fiori imperiali: pollice su per {A}."
    ],
    "perde": [
     "L'allevatore salva {A} offrendo le sue api all'imperatore: trasloca con loro nei giardini reali."
    ],
    "ferito": [
     "L'allevatore presenta {A} al verdetto con tutto lo sciame intorno: punture no, ma che prurito."
    ],
    "male": [
     "Le api dell'allevatore si posano sul trono: l'imperatore agita il dito in giù e {A} va alle stalle."
    ]
   }
  },
  "La Maestra d'Asilo": {
   "tag": "",
   "arsura": {
    "ok": [
     "Acqua finita: la maestra d'asilo mette gli acquaioli in fila per due e fa partire la fila da {A}.",
     "«Tutti a riposare all'ombra», decide la maestra d'asilo: i gladiatori di casa fanno subito posto a {A}."
    ],
    "perde": [
     "La maestra d'asilo dà da bere a {A}, poi vede i rivali che si spintonano e va a sistemare quelli."
    ],
    "ferito": [
     "La maestra d'asilo apre un succo per {A} e vuole che finisca in un fiato: singhiozzo fino a sera."
    ],
    "male": [
     "La maestra d'asilo sente chiedere acqua senza alzare la mano: per {A} c'è il castigo in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "La maestra d'asilo conta fino a tre fissando il dito imperiale: al due è già su, e {A} resta.",
     "«Chi ha il dito in su va in ricreazione», dice la maestra d'asilo: l'imperatore scatta e {A} passa."
    ],
    "perde": [
     "La maestra d'asilo salva {A}, poi guarda l'ora: deve ridare i bambini ai genitori e corre via."
    ],
    "ferito": [
     "La maestra d'asilo fa aspettare {A} a braccia conserte fino al voto: non si sciolgono più."
    ],
    "male": [
     "La maestra d'asilo mette l'imperatore dietro la lavagna: offeso, punta giù e {A} finisce dai cavalli."
    ]
   }
  },
  "Il Vigile dei Carri": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Il vigile dei carri ferma con la paletta il carretto dell'acqua e lo dirotta davanti a {A}.",
     "Il vigile dei carri multa il sole per eccesso di calore e gli mette davanti un carro: ombra su {A}."
    ],
    "perde": [
     "Il vigile disseta {A}, poi vede un carro in divieto di sosta e parte all'inseguimento."
    ],
    "ferito": [
     "«Alt!», fa il vigile mentre {A} beve: obbedire di scatto vuol dire rovesciarsi tutta l'acqua in faccia."
    ],
    "male": [
     "Il vigile fa la multa all'acquaiolo e sequestra l'acqua: {A} resta a secco e va alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "«Senso vietato verso il basso!», fischia il vigile: l'imperatore, ligio, gira il dito. {A} resta.",
     "Il vigile dei carri promette di cancellare la multa della biga imperiale: il pollice vola su per {A}."
    ],
    "perde": [
     "Il vigile salva {A} ma multa pure l'imperatore: finisce a dirigere il traffico in un deserto."
    ],
    "ferito": [
     "In attesa del voto il vigile mette {A} a dirigere i carri parcheggiati: spalle a pezzi."
    ],
    "male": [
     "Il vigile alza la paletta rossa per fermare tutto: l'imperatore copia il colore, dito giù. {A} è fuori."
    ]
   }
  },
  "Il Giocoliere": {
   "tag": "",
   "arsura": {
    "ok": [
     "Gole asciutte: il giocoliere lancia tre brocche in aria e la terza atterra in mano a {A}.",
     "Il giocoliere fa girare dieci piatti sopra {A}: un ombrellone che fa pure vento."
    ],
    "perde": [
     "Il giocoliere passa l'acqua a {A} volteggiando: un impresario vede il numero e scrittura il giocoliere."
    ],
    "ferito": [
     "Il giocoliere lancia a {A} quattro borracce insieme: prese tutte, ma le braccia restano annodate."
    ],
    "male": [
     "Il giocoliere palleggia fino a sera la brocca di {A}: niente da bere, niente gara, solo un forcone."
    ]
   },
   "pollice": {
    "ok": [
     "Il giocoliere sfila la corona, la fa roteare e la rimette a posto: l'imperatore, incantato, salva {A}.",
     "Il giocoliere fa rimbalzare un uovo sulle guardie: l'imperatore ride tanto che sbaglia verso. {A} resta."
    ],
    "perde": [
     "Il giocoliere salva {A} giocando con lo scettro imperiale, poi gli scivola e deve scappare lontano."
    ],
    "ferito": [
     "Il giocoliere fa roteare le clave in alto e {A} le segue con gli occhi fino al verdetto: torcicollo."
    ],
    "male": [
     "Il giocoliere sbaglia un lancio e la clava finisce nel piatto imperiale: dito giù, {A} va a spalare."
    ]
   }
  },
  "Il Bibliotecario": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il bibliotecario apre il regolamento a pagina 800: ogni atleta ha diritto a una brocca. {A} beve.",
     "«Shhh!», fa il bibliotecario: la folla tace, l'acquaiolo sente la voce di {A} e arriva."
    ],
    "perde": [
     "Il bibliotecario passa l'acqua a {A}, poi ricorda un libro in scadenza e corre a riprenderlo."
    ],
    "ferito": [
     "Il bibliotecario manda a {A} un librone per farsi ombra: il braccio non lo regge più."
    ],
    "male": [
     "«Prima si legge il manuale della sete», dice il bibliotecario: {A} dorme al capitolo due, poi stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il bibliotecario trova la legge: il dito giù vale solo se si è letto tutto. L'imperatore rinuncia. {A} resta.",
     "Il bibliotecario porta all'imperatore il libro che aspettava: pollice su dalla gioia, {A} passa."
    ],
    "perde": [
     "Il bibliotecario salva {A}, poi confessa di aver letto il diario imperiale e scappa lontanissimo."
    ],
    "ferito": [
     "Il bibliotecario fa promettere a {A} silenzio assoluto fino al verdetto: poi la voce non torna."
    ],
    "male": [
     "Il bibliotecario reclama un libro non restituito: l'imperatore, offeso, punta giù. {A} va a spalare."
    ]
   }
  },
  "L'Erborista": {
   "tag": "",
   "arsura": {
    "ok": [
     "Gola secca? L'erborista cala a {A} una foglia di menta grande come un lenzuolo. Fresco totale.",
     "L'erborista manda giù una tisana ghiacciata di radici segrete: {A} ricomincia a saltellare."
    ],
    "perde": [
     "L'erborista disseta {A}, poi vede un'erba rarissima sul tetto e resta lassù a studiarla."
    ],
    "ferito": [
     "L'erborista fa a {A} un impacco rinfrescante, ma sbaglia foglie: era ortica."
    ],
    "male": [
     "La tisana calmante dell'erborista funziona troppo: {A} saluta la gara e va serenamente a pulire le stalle."
    ]
   },
   "pollice": {
    "ok": [
     "L'erborista fa salire fumo di camomilla fino al palco: l'imperatore si placa e alza il dito per {A}.",
     "«Il pollice in giù fa male ai nervi», avverte l'erborista: l'imperatore lo raddrizza subito. {A} resta."
    ],
    "perde": [
     "L'erborista salva {A} curando il mal di testa imperiale: ora è medico di corte, chiuso a palazzo."
    ],
    "ferito": [
     "L'erborista dà a {A} un rimedio contro l'ansia da verdetto: lingua verde prato."
    ],
    "male": [
     "L'imperatore annusa l'intruglio dell'erborista proprio al voto: smorfia, dito giù. {A} va in stalla."
    ]
   }
  },
  "Il Traduttore": {
   "tag": "",
   "arsura": {
    "ok": [
     "Un mercante straniero urla, il traduttore capisce «acqua gratis!» e lo porta dritto da {A}.",
     "Il traduttore riferisce all'arbitro che {A} chiede una pausa sacra: ombra, sgabello e brocca."
    ],
    "perde": [
     "Il traduttore dà da bere a {A}, poi un ambasciatore assume il traduttore e parte per l'estero."
    ],
    "ferito": [
     "Il traduttore chiede per {A} «acqua piccante»: arriva davvero piccante, lingua in fiamme."
    ],
    "male": [
     "{A} chiede una pausa, il traduttore riferisce «mi arrendo»: e tocca prendere il forcone."
    ]
   },
   "pollice": {
    "ok": [
     "«Dice che lei è bellissimo», traduce il traduttore per {A}: il dito imperiale scatta su.",
     "L'imperatore borbotta «giù» in latino stretto, il traduttore annuncia «su!»: e {A} resta."
    ],
    "perde": [
     "Il traduttore salva {A} inventando, poi l'imperatore lo scopre e spedisce il traduttore a ripetizioni."
    ],
    "ferito": [
     "Il traduttore insegna a {A} una frase straniera da dire al voto: la lingua si annoda."
    ],
    "male": [
     "Il traduttore rende «pietà!» con «che noia!»: dito giù, e {A} prende il forcone."
    ]
   }
  },
  "La Calzolaia": {
   "tag": "",
   "arsura": {
    "ok": [
     "Acqua finita: la calzolaia riempie un sandalo nuovo e lo cala a {A} con lo spago. ¦ Numero 48.",
     "Sabbia rovente: la calzolaia lancia a {A} due suole alte un palmo e lassù si sta freschi."
    ],
    "perde": [
     "La calzolaia porta da bere a {A}, poi vede i sandali sfondati dell'imperatore e corre a palazzo a ripararli."
    ],
    "ferito": [
     "La calzolaia ripara al volo il sandalo di {A} con troppa colla: ora sandalo e piede sono un pezzo solo."
    ],
    "male": [
     "La calzolaia toglie i sandali a {A} per arieggiarli: sabbia rovente, fuga a saltelli fino in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "La calzolaia si sfila un sandalo e lo agita: l'imperatore ricorda la mamma e salva {A}.",
     "La calzolaia ricorda all'imperatore il tacco riparato gratis: un favore è un favore, dito su per {A}."
    ],
    "perde": [
     "La calzolaia salva {A} in cambio di cento paia di sandali per la corte: non si alza più dal banco."
    ],
    "ferito": [
     "Per fare figura al verdetto la calzolaia mette a {A} i tacchi: caviglia ballerina."
    ],
    "male": [
     "La calzolaia presenta all'imperatore il conto dei sandali di {A}: che cifra! Si paga spalando in stalla."
    ]
   }
  },
  "Il Traghettatore": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il traghettatore rema fino al bordo dell'arena e passa a {A} un secchio di fiume fresco.",
     "Il traghettatore capovolge la sua barca, la piazza sui remi e {A} sta all'ombra."
    ],
    "perde": [
     "Il traghettatore disseta {A}, poi suona il corno: passeggeri in attesa, e rema via."
    ],
    "ferito": [
     "Il traghettatore rinfresca {A} schizzando acqua col remo: un orecchio pieno fino a sera."
    ],
    "male": [
     "Il traghettatore offre a {A} un giro in barca per il fresco: sbarco diretto alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il traghettatore ricorda che solo lui porta a casa l'imperatore la sera: pollice su per {A}.",
     "«Dito su o a nuoto», dice il traghettatore: l'imperatore, che non sa nuotare, salva {A}."
    ],
    "perde": [
     "Il traghettatore salva {A}, ma ora deve portare l'imperatore su e giù per il fiume un mese intero."
    ],
    "ferito": [
     "Aspettando il pollice il traghettatore fa remare {A} a secco: braccia molli."
    ],
    "male": [
     "Il traghettatore dondola il palco come una barca: l'imperatore ha il mal di mare e punta giù. Stalle per {A}."
    ]
   }
  },
  "Il Cugino in Ultima Fila": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Dall'ultima fila il cugino urla «acqua!» così forte che l'ambulante corre da {A}.",
     "Il cugino in ultima fila non vede niente ma lancia la borraccia a caso: finisce in mano a {A}."
    ],
    "perde": [
     "Il cugino scende dall'ultima fila con l'acqua per {A}, si perde sulle scale e lo cercano ancora."
    ],
    "ferito": [
     "Il cugino lancia a {A} l'acqua senza vedere dove: centra l'orecchio, che resta tappato."
    ],
    "male": [
     "Niente acqua: il cugino urla «sdraiati!», {A} obbedisce e si risveglia nel fieno delle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Dal fondo il cugino urla «ha detto su!»: l'imperatore si confonde, obbedisce e {A} passa.",
     "Il cugino, che da lassù non vede il verdetto, esulta a caso: l'arena lo segue e {A} resta."
    ],
    "perde": [
     "Il cugino fischia contro il pollice giù finché va su per {A}: poi i guardiani lo portano fuori."
    ],
    "ferito": [
     "Il dito cala e il cugino chiama {A} dal fondo: girata di scatto, collo bloccato."
    ],
    "male": [
     "L'imperatore chiede «giù?», il cugino che non vede urla «sì!»: {A} va a spalare."
    ]
   }
  },
  "La Nonna col Cestino": {
   "tag": "",
   "arsura": {
    "ok": [
     "Neanche una goccia: la nonna col cestino cala la borraccia legata alla sciarpa fino a {A}.",
     "La nonna col cestino passa a {A} un panino al cetriolo fresco e un fiasco d'acqua."
    ],
    "perde": [
     "La nonna dà a {A} tutta la merenda, si accorge di aver lasciato il forno acceso e scappa."
    ],
    "ferito": [
     "La nonna avvolge {A} nella sua sciarpa di lana anche ad agosto: caldo doppio."
    ],
    "male": [
     "La nonna costringe {A} a mangiare tre panini al salame a mezzogiorno: pancia piena, fine in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito cala: la nonna porge all'imperatore un panino e lui, a bocca piena, fa sì a {A}.",
     "«Ma ha mangiato?», chiede la nonna all'imperatore indicando {A}: il dito si intenerisce e va su."
    ],
    "perde": [
     "La nonna salva {A} con la sua ricetta delle polpette: l'imperatore la tiene in cucina."
    ],
    "ferito": [
     "La nonna sistema il colletto a {A} durante il verdetto: nodo stretto, voce strozzata."
    ],
    "male": [
     "La nonna sgrida l'imperatore per la postura: lui, offeso, abbassa il dito e {A} va a spalare."
    ]
   }
  },
  "Il Venditore di Cuscini": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sabbia che scotta: il venditore di cuscini ne lancia uno sotto i piedi di {A}.",
     "Fa caldo: il venditore di cuscini impila la merce in un muro che regala ombra a {A}."
    ],
    "perde": [
     "Il venditore dà l'acqua a {A}, poi tutta la tribuna vuole un cuscino e se lo porta via a spalla."
    ],
    "ferito": [
     "Il venditore di cuscini ne tira uno per far vento a {A}: piume in bocca."
    ],
    "male": [
     "Il venditore di cuscini ne piazza tre sotto {A}: troppo comodo, si dorme fino al turno di stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito cala: il venditore infila un cuscino sotto il sedere imperiale. Che sollievo! {A} passa.",
     "Il venditore di cuscini ne lancia a decine: l'imperatore alza le braccia per ripararsi, {A} resta."
    ],
    "perde": [
     "Il venditore salva {A} promettendo di fare da poggiapiedi all'imperatore: dal palco non si alza più."
    ],
    "ferito": [
     "Il venditore lancia un cuscino di paglia all'imperatore, manca e colpisce {A}: elmo storto."
    ],
    "male": [
     "Il cuscino bucato del venditore riempie di piume il naso imperiale: tra gli starnuti {A} finisce nel pollaio."
    ]
   }
  },
  "Il Bambino sulle Spalle": {
   "tag": "",
   "arsura": {
    "ok": [
     "«Perché quello non beve?», chiede forte il bambino: tre mamme corrono con l'acqua da {A}.",
     "Acqua finita: il bambino sulle spalle del papà offre a {A} il suo succo, cannuccia compresa."
    ],
    "perde": [
     "Il bambino regala a {A} l'ultimo succo contro la sete, poi ha la pipì e va a casa col papà."
    ],
    "ferito": [
     "Il bambino versa la sua acqua col miele dall'alto: {A} beve, ma i capelli restano appiccicati."
    ],
    "male": [
     "Il bambino grida che {A} vuole vedere i cavallini: un arbitro gentile accompagna subito. Con la pala."
    ]
   },
   "pollice": {
    "ok": [
     "«Ma è cattivo?», chiede il bambino: l'imperatore, imbarazzato, alza il pollice per {A}.",
     "Il bambino sulle spalle grida «io voto sì!»: l'imperatore ride e alza il dito per {A}."
    ],
    "perde": [
     "Il bambino strappa un pollice su per {A}, poi vede i gattini del palco e sparisce a rincorrerli."
    ],
    "ferito": [
     "Prima del verdetto il bambino lancia a {A} il suo lecca-lecca portafortuna: incollato all'elmo."
    ],
    "male": [
     "«E se va giù cosa succede?», chiede il bambino: l'imperatore vuole mostrarlo e {A} va alle stalle."
    ]
   }
  },
  "Il Tifoso che ha Sbagliato Arena": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Sete di tutti: il tifoso che ha sbagliato arena apre il frigo portatile e lancia bibite a {A}.",
     "Convinto di tifare il suo eroe, il tifoso che ha sbagliato arena sventola uno striscione che fa ombra a {A}."
    ],
    "perde": [
     "Il tifoso dà da bere a {A}, poi scopre di aver sbagliato arena e corre a quella giusta."
    ],
    "ferito": [
     "Il tifoso che ha sbagliato arena lancia a {A} la sua bibita calda: macchia e singhiozzo."
    ],
    "male": [
     "Il tifoso trascina {A} al suo chiosco preferito, in un'altra città: squalifica e scopa al ritorno."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice scende: il tifoso urla il nome di un altro atleta, ma così forte che salva {A}.",
     "Il tifoso attacca il coro da trasferta durante il voto: l'imperatore lo scambia per un sì a {A}."
    ],
    "perde": [
     "Il tifoso che ha sbagliato arena difende {A} finché i guardiani lo riaccompagnano a casa sua."
    ],
    "ferito": [
     "Il tifoso abbraccia {A} scambiando persona: schiena scricchiolante."
    ],
    "male": [
     "Il tifoso fischia senza sosta durante il voto: l'imperatore si irrita, dito giù e {A} va a spalare."
    ]
   }
  },
  "Lo Zio che Dorme": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Acqua finita: lo zio che dorme ha un otre per cuscino, rotola e l'otre finisce da {A}.",
     "Lo zio che dorme russa così forte che il suo cappello vola e fa ombra proprio a {A}."
    ],
    "perde": [
     "Lo zio che dorme passa nel sonno la borraccia a {A}, poi rotola giù e va a dormire altrove."
    ],
    "ferito": [
     "Lo zio nel sonno versa la sua limonata addosso a {A}: appiccicume."
    ],
    "male": [
     "Lo zio russa e nessuno porta acqua: {A} si sdraia accanto e si sveglia tra le balle di fieno."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito sta calando: lo zio si sveglia, applaude fortissimo e l'imperatore copia. {A} passa.",
     "Lo zio russa così forte che l'imperatore, per non svegliarlo, fa un sì silenzioso a {A}."
    ],
    "perde": [
     "Lo zio salva {A} russando al momento giusto, poi i guardiani lo portano fuori in braccio."
    ],
    "ferito": [
     "Lo zio che dorme cade addosso a {A} al verdetto: spalla schiacciata."
    ],
    "male": [
     "Lo zio si sveglia e urla «abbasso!»: l'imperatore lo prende in parola e {A} va a pulire i muli."
    ]
   }
  },
  "Il Mimo di Strada": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il mimo finge di bere, tutta la folla lo imita e un acquaiolo serve per primo {A}.",
     "Il mimo di strada mima un tetto sopra {A}: la folla copia coi mantelli e l'ombra è vera."
    ],
    "perde": [
     "Il mimo porta acqua invisibile e acqua vera a {A}, poi resta chiuso nella sua scatola finta."
    ],
    "ferito": [
     "Il mimo mima una bevuta e {A} la imita: aria ingoiata, ora solo singhiozzi."
    ],
    "male": [
     "Il mimo mostra a {A} come si sviene dal caldo, fin troppo bene: risveglio tra i cavalli."
    ]
   },
   "pollice": {
    "ok": [
     "Il mimo alza il pollice come in uno specchio, l'imperatore lo imita senza pensarci e {A} passa.",
     "Il mimo recita in silenzio la tragedia di {A}: piange pure l'imperatore, che dice sì."
    ],
    "perde": [
     "Il mimo imita l'imperatore per salvare {A}: ridono tutti tranne uno, e il mimo finisce fuori città."
    ],
    "ferito": [
     "Il mimo tira una corda invisibile per sollevare il pollice: tira pure {A}, spalla stirata."
    ],
    "male": [
     "Il mimo recita una grazia che nessuno capisce: l'imperatore punta giù e {A} parte per le stalle."
    ]
   }
  },
  "Il Poeta Senza Talento": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sotto il solleone il poeta senza talento comincia un'ode: per farlo tacere danno l'acqua a {A}.",
     "Il poeta senza talento sventola i suoi quaderni sopra {A}: aria fresca e fogli ovunque."
    ],
    "perde": [
     "Il poeta senza talento dona la borraccia a {A}, poi fugge dagli spettatori che odiano le sue rime."
    ],
    "ferito": [
     "Il poeta legge a {A} la rima «sete, parete»: le risate fanno venire un crampo alla mascella."
    ],
    "male": [
     "Il poeta senza talento non finisce più: {A} si tappa le orecchie, si arrende e va a spalare."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito sta calando: il poeta minaccia altre venti strofe e l'imperatore dà subito il sì a {A}.",
     "Il poeta promette di non declamare mai più se {A} resta. L'imperatore firma subito."
    ],
    "perde": [
     "Il poeta salva {A} giurando di non scrivere più: lascia l'arena per fare il contabile."
    ],
    "ferito": [
     "Il poeta declama sopra la testa di {A} mentre si vota: emicrania."
    ],
    "male": [
     "Il poeta sbaglia e dedica l'ode al campione rivale: l'imperatore si offende e {A} va in stalla."
    ]
   }
  },
  "Il Vicino di Casa Pettegolo": {
   "tag": "",
   "arsura": {
    "ok": [
     "Gole asciutte: il vicino pettegolo sa dove l'arbitro nasconde l'acqua e la porta a {A}.",
     "Il vicino pettegolo racconta un segreto all'ambulante, che in cambio offre una brocca a {A}."
    ],
    "perde": [
     "Il vicino pettegolo dà da bere a {A}, poi sente una notizia fresca fuori e ci corre."
    ],
    "ferito": [
     "Il vicino bisbiglia per un'ora all'orecchio di {A} invece di dare l'acqua: ronzio."
    ],
    "male": [
     "Il vicino grida che {A} ha già bevuto a colazione: l'arbitro toglie la pausa e tocca andare alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il vicino pettegolo svela il segreto dell'arbitro e il verdetto si rifà da capo, a favore di {A}.",
     "Il vicino minaccia di dire dove l'imperatore nasconde i dolci: pollice su, di corsa, per {A}."
    ],
    "perde": [
     "Il vicino salva {A} spifferando ogni segreto: l'imperatore, offeso, lo spedisce su un'isola."
    ],
    "ferito": [
     "Il vicino pettegolo mostra a tutti un disegno di {A} in costume da pulcino: guance bollenti fino a sera."
    ],
    "male": [
     "Il vicino svela che {A} fischietta durante l'inno: l'imperatore punta giù, secchio in mano."
    ]
   }
  },
  "L'Ex Compagno di Scuola": {
   "tag": "",
   "arsura": {
    "ok": [
     "L'ex compagno ricorda a tutti quando {A} svenne in seconda: corrono in tre con l'acqua.",
     "Dall'alto l'ex compagno di scuola passa a {A} la vecchia borraccia col suo nome. ¦ Mai restituita."
    ],
    "perde": [
     "L'ex compagno dà a {A} l'acqua, poi scorge in tribuna la cotta del liceo e sparisce con lei."
    ],
    "ferito": [
     "L'ex compagno lancia un gavettone a {A}, come ai tempi: fresco sì, ma starnuti a raffica."
    ],
    "male": [
     "Niente acqua: l'ex compagno racconta che {A} saltava ginnastica. Pausa negata, dritto alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "L'ex compagno spiega che {A} gli passava i compiti: l'imperatore si commuove e alza il pollice.",
     "L'ex compagno di scuola racconta una figuraccia di {A} in seconda: l'imperatore ride e dice sì."
    ],
    "perde": [
     "L'ex compagno salva {A} raccontando una figuraccia dell'imperatore da scolaro: scappa e non torna."
    ],
    "ferito": [
     "Per il verdetto l'ex compagno sventola la foto di classe: guance rosse tutto il giorno per {A}."
    ],
    "male": [
     "L'ex compagno rivela che {A} copiava: l'imperatore, ex maestro, assegna un castigo nelle stalle."
    ]
   }
  },
  "Il Piccione Viaggiatore": {
   "tag": "",
   "arsura": {
    "ok": [
     "Gole asciutte: il piccione viaggiatore vola con un ditale d'acqua nel becco fino a {A}.",
     "Il piccione viaggiatore porta un biglietto all'acquaiolo, che arriva di corsa da {A}."
    ],
    "perde": [
     "Il piccione viaggiatore porta a {A} un sorso, vede le briciole del mercato e non ritorna."
    ],
    "ferito": [
     "Il piccione atterra in testa a {A} per fare ombra: e ci lascia il suo ricordino."
    ],
    "male": [
     "Il piccione porta il biglietto «acqua!» a uno stalliere: per {A} comincia il turno di stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice scende: il piccione viaggiatore consegna una lettera urgente, il voto è rinviato e {A} resta.",
     "Il piccione posa in testa all'imperatore un biglietto con scritto «pensaci»: lui ci pensa e salva {A}."
    ],
    "perde": [
     "Il piccione consegna la grazia per {A} e, sazio di applausi, parte per un altro incarico."
    ],
    "ferito": [
     "Il piccione porta la grazia e nel volo sbatte contro l'elmo di {A}: rintocco."
    ],
    "male": [
     "Il piccione lascia cadere la lettera nel letame: l'imperatore la legge, dito giù, e {A} spala."
    ]
   }
  },
  "Il Turista che Non Capisce": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il sole cuoce: {A} chiede l'ora, il turista capisce «acqua» e consegna la borraccia sorridendo.",
     "Il turista che non capisce apre il suo ombrello da pioggia e lo pianta sopra {A}."
    ],
    "perde": [
     "Il turista regala l'acqua a {A}, poi confonde l'arena con il museo e se ne va soddisfatto."
    ],
    "ferito": [
     "Il turista annuisce e lancia a {A} la sua crema solare: faccia bianca come un lenzuolo."
    ],
    "male": [
     "Il turista vuole vedere le stalle e porta con sé {A}, che ci resta a spazzare."
    ]
   },
   "pollice": {
    "ok": [
     "Il turista batte le mani felice, la folla lo imita e l'imperatore, travolto, salva {A}.",
     "Il turista alza il pollice per la foto ricordo, l'imperatore copia il gesto e {A} passa."
    ],
    "perde": [
     "Il turista salva {A} indicando l'imperatore come fosse un monumento: lui lo invita a posare a palazzo."
    ],
    "ferito": [
     "Il turista chiede una foto con {A} proprio al verdetto: flash, stelline negli occhi."
    ],
    "male": [
     "Il turista annuisce anche al «pollice giù»: l'imperatore ci crede e {A} va a strigliare asini."
    ]
   }
  },
  "La Signora col Cappello Enorme": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sole a picco: la signora col cappello enorme si sporge in avanti e {A} finisce all'ombra.",
     "La signora col cappello toglie la fontanella decorativa dalla tesa e versa l'acqua a {A}."
    ],
    "perde": [
     "Un colpo di vento porta via il cappello con la signora attaccata: ombra persa, ma {A} regge."
    ],
    "ferito": [
     "Il cappello della signora atterra su {A} per fare ombra: elmo e tesa restano incastrati."
    ],
    "male": [
     "La signora sposta il cappello e l'ombra va a finire sulle stalle: {A} la insegue e resta a spalare."
    ]
   },
   "pollice": {
    "ok": [
     "La signora col cappello si alza davanti al palco: l'imperatore non vede niente e dice sì a {A}.",
     "Le piume del cappello solleticano il braccio dell'imperatore: il pollice schizza su per {A}."
    ],
    "perde": [
     "La signora ficca il cappello sull'imperatore per salvare {A}: viene bandita con tutte le piume."
    ],
    "ferito": [
     "La signora saluta {A} col cappello durante il verdetto: la ventata fa volare un sandalo."
    ],
    "male": [
     "Il cappello della signora copre {A} al momento del voto: l'imperatore, non vedendo, dice no."
    ]
   }
  },
  "Il Lucidatore di Sandali": {
   "tag": "",
   "arsura": {
    "ok": [
     "Lucidando sandali, il lucidatore scopre dove il senatore nasconde l'acqua: la brocca passa a {A}.",
     "Il lucidatore di sandali bagna il suo panno e lo avvolge al collo di {A}."
    ],
    "perde": [
     "Il lucidatore ruba la brocca di un potente per {A}: lo cercano in tanti e cambia città."
    ],
    "ferito": [
     "Il lucidatore rinfresca i piedi a {A} con la cera: sandali scivolosi tutto il giorno."
    ],
    "male": [
     "Il lucidatore confonde acqua e lucido: {A} beve una tinta nera e va a finire in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito vacilla: il lucidatore dei sandali imperiali minaccia di lasciarli opachi e {A} passa.",
     "Il lucidatore sussurra all'imperatore che ha il sandalo slacciato: lui si china, il dito va su e {A} passa."
    ],
    "perde": [
     "Il lucidatore salva {A} promettendo sandali sempre lucidi: ora vive sotto la sedia dell'imperatore."
    ],
    "ferito": [
     "Il lucidatore lustra il sandalo di {A} per fare bella figura al voto: scivolata."
    ],
    "male": [
     "Il lucidatore rovina il sandalo imperiale col lucido: furia, dito giù e {A} va a raccogliere paglia."
    ]
   }
  },
  "Il Suonatore di Triangolo": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il caldo stringe: il suonatore fa ting, tutti la credono la campanella della pausa e {A} beve.",
     "Il suonatore di triangolo, con un ting, ferma l'acquaiolo: che corre proprio da {A}."
    ],
    "perde": [
     "Il suonatore di triangolo dà da bere a {A}, poi perde il suo ferretto e va a cercarlo."
    ],
    "ferito": [
     "Il suonatore fa tintinnare il triangolo accanto a {A} per combattere il caldo: ronzio."
    ],
    "male": [
     "Il suonatore fa ting troppo presto: l'arbitro chiude la prova e a {A} resta il forcone."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice scende: dopo ore d'attesa parte il ting, l'imperatore sobbalza col dito su per {A}.",
     "Un ting perfetto del triangolo sul più bello: l'imperatore, ammirato, dice sì a {A}."
    ],
    "perde": [
     "Il suonatore salva {A} con il suo ting e l'imperatore lo vuole nell'orchestra di corte."
    ],
    "ferito": [
     "Il ting del triangolo arriva all'orecchio di {A}: l'eco non se ne va."
    ],
    "male": [
     "Il triangolo del suonatore cade sul piede dell'imperatore: ira, dito giù e {A} va a spalare."
    ]
   }
  },
  "Lo Stagista del Senatore": {
   "tag": "",
   "arsura": {
    "ok": [
     "Lo stagista firma per errore il foglio delle ferie: a {A} toccano pausa e limonata.",
     "Consegna sbagliata: lo stagista del senatore porta a {A} la brocca fresca del suo capo."
    ],
    "perde": [
     "Lo stagista ordina dieci anfore per {A}, il senatore vede il conto e lo trasferisce lontano."
    ],
    "ferito": [
     "Contro il caldo lo stagista porta un caffè freddo e inciampa: macchia enorme sulla tunica di {A}."
    ],
    "male": [
     "Firmando il foglio dell'acqua lo stagista sbaglia: trasferimento di {A} alle stalle, col timbro."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito sta calando: lo stagista infila sotto la penna imperiale la grazia per {A}.",
     "Lo stagista confonde le pergamene e legge al palco un elogio di {A}: l'imperatore approva."
    ],
    "perde": [
     "Lo stagista fa firmare la grazia di {A} su un tovagliolo, poi il senatore lo licenzia in diretta."
    ],
    "ferito": [
     "Verdetto vicino: lo stagista lancia la cartella delle prove, che atterra sul piede di {A}."
    ],
    "male": [
     "Lo stagista consegna il foglio sbagliato: non è la grazia, è il turno di pulizia di {A}."
    ]
   }
  },
  "Il Nonno Sordo": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sete tremenda: il nonno sordo versa limonata dal cornetto acustico dritta in bocca a {A}.",
     "Il nonno sordo apre il suo ombrello nero e lo sventola sopra {A} finché gira l'aria."
    ],
    "perde": [
     "Il nonno sordo dà a {A} la borraccia, poi sente la banda di un corteo e lo segue via."
    ],
    "ferito": [
     "Il nonno sordo urla nell'orecchio di {A} «hai sete?»: fischio fino a sera."
    ],
    "male": [
     "Il nonno sordo racconta la sete del '49 e non sente che {A} chiede aiuto: ora spazza le stalle."
    ]
   },
   "pollice": {
    "ok": [
     "«Come? Su?», urla il nonno sordo mille volte: per zittirlo l'imperatore alza il pollice per {A}.",
     "Il nonno sordo applaude senza aver sentito il verdetto, tutti lo seguono e il pollice va su per {A}."
    ],
    "perde": [
     "Il nonno sordo salva {A} mostrando le foto di famiglia: l'imperatore lo adotta a palazzo."
    ],
    "ferito": [
     "Il nonno sordo agita il bastone per difendere {A} e centra il sandalo."
    ],
    "male": [
     "Il nonno sordo ferma il verdetto per chiedere l'ora all'imperatore: furia, dito giù e {A} va ai cavalli."
    ]
   }
  },
  "Il Venditore di Noccioline": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Sete per tutta l'arena: il venditore di noccioline vende pure le bibite e ne lancia una a {A}.",
     "Il venditore di noccioline svuota il suo sacco d'acqua di scorta nell'elmo di {A}."
    ],
    "perde": [
     "Il venditore di noccioline dà a {A} la sua scorta d'acqua, poi la folla lo assale per comprare."
    ],
    "ferito": [
     "Il venditore lancia a {A} un sacchetto salato contro la sete: granelli negli occhi."
    ],
    "male": [
     "Il venditore di noccioline offre una manciata salata a {A}: sete tripla, resa e ramazza."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito cala: il venditore fa atterrare un sacchetto in grembo all'imperatore, che ringrazia {A}.",
     "Noccioline a vita in cambio di un sì: il venditore convince l'imperatore goloso a salvare {A}."
    ],
    "perde": [
     "Il venditore salva {A} offrendo di sbucciare noccioline all'imperatore a vita: non uscirà mai più dal palco."
    ],
    "ferito": [
     "Il venditore sbaglia lancio, il sacchetto che doveva convincere l'imperatore centra {A}."
    ],
    "male": [
     "Al voto l'imperatore mastica una nocciolina amara: fa una smorfia, punta giù e {A} saluta col forcone."
    ]
   }
  },
  "La Fan Emozionata": {
   "tag": "r",
   "arsura": {
    "ok": [
     "La fan urla il nome di {A} finché un ambulante, per farla smettere, porta l'acqua.",
     "La fan emozionata piange di gioia e riempie un catino di lacrime fresche per i piedi di {A}."
    ],
    "perde": [
     "La fan passa la borraccia a {A}, ottiene un autografo, sviene di gioia e la portano a casa."
    ],
    "ferito": [
     "La fan lancia a {A} l'otre con tutto il mazzo di rose: l'acqua arriva, le spine restano nei sandali."
    ],
    "male": [
     "La fan si tiene la borraccia come ricordo di {A}: senza un sorso, tocca andare alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "La fan urla «pollice su» senza respirare e l'imperatore, assordato, obbedisce per {A}.",
     "Pollice in bilico: la fan mostra il nome di {A} scritto sulle braccia. Tanto amore merita un sì."
    ],
    "perde": [
     "La fan urla «pollice su» finché perde la voce: {A} passa, lei si offende e cambia tifoseria."
    ],
    "ferito": [
     "La fan festeggia il pollice in anticipo saltando addosso a {A}: fiato corto."
    ],
    "male": [
     "La fan litiga con un venditore e urla «giù le mani!»: l'imperatore sente solo «giù» e {A} va a spalare."
    ]
   }
  },
  "Il Lavapiatti dell'Imperatore": {
   "tag": "",
   "arsura": {
    "ok": [
     "Gole secche: il lavapiatti dell'imperatore passa a {A} un bicchiere di cristallo colmo d'acqua fresca.",
     "Il lavapiatti dell'imperatore costruisce sopra {A} una tettoia di vassoi: ombra d'argento."
    ],
    "perde": [
     "Il lavapiatti porta il calice imperiale a {A}, lo rompe e scappa prima che il capo lo trovi."
    ],
    "ferito": [
     "Il lavapiatti innaffia {A} con l'acqua dei piatti: fresco, ma sa di sugo."
    ],
    "male": [
     "Il lavapiatti passa a {A} il secchio dello sciacquo col sapone: scivolone e trasferta in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito cala: il lavapiatti porta un piatto lucidissimo, l'imperatore si specchia e fa sì a {A}.",
     "Il lavapiatti, ritirando i piatti, soffia all'imperatore «gente così va tenuta» e indica {A}."
    ],
    "perde": [
     "Il lavapiatti salva {A} rompendo l'intero servizio imperiale: fugge senza più lavoro."
    ],
    "ferito": [
     "Il lavapiatti si avvicina al voto con la pila di piatti: crolla e {A} si storce la caviglia."
    ],
    "male": [
     "Il lavapiatti consegna all'imperatore la coppa ancora unta: smorfia, dito giù e {A} va a spalare."
    ]
   }
  },
  "Il Ritardatario": {
   "tag": "",
   "arsura": {
    "ok": [
     "La prova sta finendo: il ritardatario arriva con la sua borraccia piena e la passa a {A}.",
     "Il ritardatario arriva tardi e fa ricominciare la pausa: stavolta l'acqua arriva a {A}."
    ],
    "perde": [
     "Il ritardatario porge a {A} l'acqua, guarda l'ora, ricorda un appuntamento e sparisce."
    ],
    "ferito": [
     "Il ritardatario entra di corsa con l'otre e travolge {A}: gambe all'aria."
    ],
    "male": [
     "Il ritardatario porta l'acqua a prova finita: {A} ha già mollato e spazza le stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice è già giù: entra il ritardatario, l'imperatore fa ricominciare tutto e {A} si salva.",
     "Il ritardatario spalanca la porta sul verdetto: l'imperatore lo sgrida così a lungo che si scorda di {A}."
    ],
    "perde": [
     "Il ritardatario salva {A} arrivando al momento giusto, poi l'imperatore lo bandisce per sempre."
    ],
    "ferito": [
     "Il ritardatario arriva in volata al voto e frana su {A}: fiato corto."
    ],
    "male": [
     "Il ritardatario arriva quando è tutto deciso: per {A} niente rinvio, solo la scopa."
    ]
   }
  },
  "La Coppia che Litiga": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Acqua finita: nella coppia che litiga vola un'anfora, lui schiva e la afferra {A}.",
     "La coppia che litiga si tira l'acqua addosso in tribuna e {A}, sotto, si gode la pioggia."
    ],
    "perde": [
     "Acqua finita: la coppia litiga e bagna {A}, poi fa pace e se ne va mano nella mano."
    ],
    "ferito": [
     "La coppia che litiga si lancia anguria: {A} si disseta, ma ha i semi nelle orecchie."
    ],
    "male": [
     "La coppia litiga su chi deve portare l'acqua a {A}: non la porta nessuno. Si va alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "La coppia si urla di tutto, l'imperatore alza il dito per zittirli e {A} passa.",
     "L'imperatore si appassiona alla lite della coppia e dimentica il verdetto: {A} passa."
    ],
    "perde": [
     "La coppia salva {A} litigando così bene che l'imperatore la assume a palazzo come spettacolo."
    ],
    "ferito": [
     "Durante il verdetto la coppia che litiga lancia un sandalo: lui schiva, {A} no. Occhio storto."
    ],
    "male": [
     "La coppia chiede all'imperatore chi ha ragione: lui si irrita, dito giù e {A} va a spalare."
    ]
   }
  },
  "Il Signore che Fa la Ola da Solo": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Il signore della ola insiste da un'ora: all'improvviso tutta l'arena si alza e il vento rinfresca {A}.",
     "Il signore che fa la ola da solo si alza e versa la sua bibita proprio su {A}: che frescura."
    ],
    "perde": [
     "Il signore della ola dona l'acqua a {A}, poi inciampa di gradino in gradino e va via ondeggiando."
    ],
    "ferito": [
     "La ola del signore trascina tutta la curva su {A}: elmo pieno di popcorn."
    ],
    "male": [
     "La ola del signore fa volare l'otre destinato a {A}: resa, secchio e stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice scende: il signore della ola la fa da solo, l'imperatore si alza pure lui e {A} passa.",
     "La ola arriva sul palco, tutti alzano le braccia e il dito dell'imperatore finisce su per {A}."
    ],
    "perde": [
     "Il signore della ola salva {A} e l'imperatore lo vuole sempre sul palco: non torna più tra la gente."
    ],
    "ferito": [
     "La ola ritarda così tanto il voto che {A} si addormenta in piedi: collo storto."
    ],
    "male": [
     "La ola del signore fa cadere la corona: l'imperatore, spettinato, manda {A} a pettinare i cavalli."
    ]
   }
  },
  "L'Apprendista Mago": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sete feroce: l'apprendista mago prova la pioggia, piovono rane, poi una nuvoletta su {A}.",
     "L'apprendista mago agita la bacchetta e la sua tazza si riempie: la porge a {A}."
    ],
    "perde": [
     "L'apprendista fa apparire una brocca per {A}, poi trasforma se stesso in rana e saltella via."
    ],
    "ferito": [
     "L'apprendista mago vuole piovere su {A}: cade ghiaccio tritato, orecchie gelate."
    ],
    "male": [
     "L'apprendista mago fa sparire l'acqua di {A} e non la ritrova: resa e stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito cala: l'apprendista mago fa piovere rane sul palco, l'imperatore scappa e {A} resta.",
     "L'apprendista mago spara scintille dalla bacchetta: l'imperatore, a bocca aperta, alza il pollice per {A}."
    ],
    "perde": [
     "L'apprendista salva {A} con un incantesimo all'imperatore, poi lo richiamano a scuola di magia."
    ],
    "ferito": [
     "L'apprendista mago scaglia un incantesimo per il sì: a {A} spuntano baffi blu."
    ],
    "male": [
     "L'apprendista trasforma la corona in rana: l'imperatore furibondo punta giù e {A} spala."
    ]
   }
  },
  "Il Gatto dell'Imperatore": {
   "tag": "",
   "arsura": {
    "ok": [
     "Manca l'acqua: il gatto dell'imperatore rovescia la sua ciotola dritta in bocca a {A}.",
     "Il gatto si allunga sul bordo del palco, pancia in fuori: una bella ombra tonda su {A}."
    ],
    "perde": [
     "Il gatto dell'imperatore divide il latte fresco con {A}, poi insegue un piccione e non torna."
    ],
    "ferito": [
     "Il gatto salta in testa a {A} per fare ombra: pelo nel naso e starnuti."
    ],
    "male": [
     "Il gatto beve tutta l'acqua destinata a {A} e si lecca i baffi: l'atleta a secco va alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "L'imperatore abbassa il pollice, il gatto ci si siede sotto e lo tiene su col sedere. {A} resta.",
     "Il gatto dell'imperatore si accomoda sul braccio al momento del voto: il dito resta su per {A}."
    ],
    "perde": [
     "Il gatto morde il pollice imperiale per salvare {A}: viene spedito in un'altra villa."
    ],
    "ferito": [
     "Il gatto dell'imperatore scende a strofinarsi su {A} per fare scena: peli ovunque e prurito."
    ],
    "male": [
     "Il gatto si siede sulla mano dell'imperatore e la spinge giù: {A} finisce a pulire le stalle."
    ]
   }
  },
  "Il Dottore che Sviene": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sete per tutti: il dottore che sviene vede un graffio di {A}, crolla e arrivano litri d'acqua.",
     "Il dottore che sviene cade addosso al parasole del palco, che ruota e copre {A}."
    ],
    "perde": [
     "Il dottore sviene mentre porge l'acqua a {A}: lo portano via in barella, ancora con la borraccia."
    ],
    "ferito": [
     "Il dottore che sviene casca su {A} con l'otre in mano: piedi a mollo e spalla storta."
    ],
    "male": [
     "Il dottore crolla sul vassoio dell'acqua: per {A} zero sorsi, si va a strigliare asini."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito scende: il dottore vede una sbucciatura di {A}, sviene addosso all'imperatore e il voto salta.",
     "Il verdetto è vicino: il dottore sviene in braccio all'imperatore, che dà il sì a {A} per liberarsene."
    ],
    "perde": [
     "Il dottore sviene per la tensione del verdetto di {A}: si sveglia in pensione e va in campagna."
    ],
    "ferito": [
     "Il dottore sviene sulla schiena di {A} al verdetto: passo da anziano."
    ],
    "male": [
     "Il dottore sviene mentre difende {A}: l'imperatore, stufo, fa giù e la stalla aspetta."
    ]
   }
  },
  "La Bambina che Vende Limonata": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il sole picchia: la bambina serve a {A} un bicchierino di limonata e segna il debito.",
     "La bambina che vende limonata chiede serissima «una moneta, grazie», poi fa credito a {A}."
    ],
    "perde": [
     "La bambina dà a {A} tutta la limonata, chiude il banchetto e va a fare i conti a casa."
    ],
    "ferito": [
     "La limonata della bambina è senza zucchero: {A} beve e resta con la faccia a strizzo."
    ],
    "male": [
     "La bambina segna sul conto di {A} ogni sorso, con gli interessi: per pagare si va a lavare i cavalli."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice scende: la bambina guarda l'imperatore con due occhioni e lui non ha il coraggio: {A} resta.",
     "La bambina porta all'imperatore un bicchiere ghiacciato nel verdetto: lui beve e salva {A}."
    ],
    "perde": [
     "La bambina salva {A} facendo un prezzo stracciato all'imperatore: tanta fila che nessuno la rivede."
    ],
    "ferito": [
     "La bambina porge a {A} un bicchiere in pieno voto: lo rovescia sul sandalo, piede appiccicoso."
    ],
    "male": [
     "La bambina presenta il conto all'imperatore durante il voto: dito giù e {A} va al secchio."
    ]
   }
  },
  "La Prozia che Manda Baci": {
   "tag": "r",
   "arsura": {
    "ok": [
     "La prozia manda un bacio così rumoroso che l'ambulante si gira e porta da bere a {A}.",
     "La prozia che manda baci lancia il thermos di limonata: {A} beve e riceve altri sette smack."
    ],
    "perde": [
     "La prozia porta da bere a {A}, incontra un vedovo in ultima fila e se ne va a braccetto."
    ],
    "ferito": [
     "La prozia scende a rinfrescare {A} con baci umidi: le guance restano appiccicate di rossetto."
    ],
    "male": [
     "La prozia manda baci invece dell'acqua: {A} crolla dal caldo e si risveglia accanto a un asino."
    ]
   },
   "pollice": {
    "ok": [
     "La prozia scocca un bacio enorme al palco: l'imperatore arrossisce e salva {A}.",
     "La prozia che manda baci urla «che bel nipotino l'imperatore!» e lui alza il dito per {A}."
    ],
    "perde": [
     "La prozia bacia l'imperatore per salvare {A}: funziona, ma lui la nomina zia di corte."
    ],
    "ferito": [
     "La prozia scavalca per abbracciare {A} prima del voto: costole strizzate e singhiozzo."
    ],
    "male": [
     "La prozia manda un bacio all'imperatore, che si pulisce la guancia col pollice in giù: {A} spala."
    ]
   }
  },
  "Il Tipo che Chiede l'Ora": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il sole cuoce: il tipo che chiede l'ora fa guardare la meridiana a tutti, è l'ora di bere per {A}.",
     "Il tipo che chiede l'ora ferma l'acquaiolo per domandargli l'ora: ne approfitta {A} per bere."
    ],
    "perde": [
     "Il tipo che chiede l'ora dà a {A} la borraccia, scopre che è tardi e corre a casa."
    ],
    "ferito": [
     "Il tipo chiede l'ora a {A} sotto il sole per la decima volta: nervo del collo tirato."
    ],
    "male": [
     "Il tipo dice all'acquaiolo che è ora di chiudere: {A} resta a secco e finisce a spalare."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice sta calando: il tipo chiede l'ora all'imperatore, che guarda la meridiana e salva {A}.",
     "Il tipo annuncia che è tardi per cena: l'imperatore scappa a tavola senza votare e {A} resta."
    ],
    "perde": [
     "Il tipo salva {A} regalando all'imperatore una clessidra, poi perde l'orientamento e sparisce."
    ],
    "ferito": [
     "Il tipo chiede l'ora a {A} proprio al verdetto: girata di scatto e torcicollo."
    ],
    "male": [
     "L'imperatore guarda la meridiana: tardissimo. Per fare in fretta punta giù, e {A} va in stalla."
    ]
   }
  },
  "La Comparsa in Terza Fila": {
   "tag": "",
   "arsura": {
    "ok": [
     "La comparsa in terza fila mima la sete così bene che l'ambulante corre, sbaglia e disseta {A}.",
     "La comparsa in terza fila alza il suo cartone di scena: una nuvola finta che fa ombra vera su {A}."
    ],
    "perde": [
     "La comparsa in terza fila porta da bere a {A}, poi la chiamano per una scena in un'altra arena."
    ],
    "ferito": [
     "La comparsa recita la pioggia lanciando coriandoli su {A}: uno finisce nel naso."
    ],
    "male": [
     "La comparsa sbaglia scena e porta a {A} un secchio vuoto: svenimento e stalle."
    ]
   },
   "pollice": {
    "ok": [
     "La comparsa applaude l'imperatore come mai nessuno: lui ci prende gusto, alza il pollice e {A} passa.",
     "La comparsa urla cento «urrà» a comando sul più bello: l'imperatore alza il dito per {A}."
    ],
    "perde": [
     "La comparsa salva {A} con un applauso da protagonista: la scritturano per un teatro lontano."
    ],
    "ferito": [
     "La comparsa recita uno svenimento addosso a {A} per intenerire l'imperatore: braccio indolenzito."
    ],
    "male": [
     "La comparsa batte le mani al cenno sbagliato, proprio sul dito giù: {A} va a spalare."
    ]
   }
  },
  "Il Fratellino": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il fratellino alza un cartello con scritto SETE: l'ambulante corre subito da {A}.",
     "Dalla tribuna il fratellino spruzza l'acqua col suo schizzetto: centro perfetto in bocca a {A}."
    ],
    "perde": [
     "Il fratellino dà a {A} l'ultima borraccia, poi la mamma chiama per cena: addio tifoso."
    ],
    "ferito": [
     "Il fratellino usa lo schizzetto su {A}: acqua nell'occhio, che ora fa l'occhiolino da solo."
    ],
    "male": [
     "Sotto il sole il fratellino disegna {A} con scopa e secchio: l'arbitro lo prende per un ordine."
    ]
   },
   "pollice": {
    "ok": [
     "Il fratellino mostra un disegno di lui e {A} insieme: il dito imperiale risale.",
     "Il fratellino alza il cartello «SU!» pieno di stelline: l'imperatore non resiste e salva {A}."
    ],
    "perde": [
     "Il fratellino salva {A} sfidando l'imperatore a biglie: vince, ma deve dargli la rivincita a palazzo."
    ],
    "ferito": [
     "Prima del voto il fratellino lancia il cartello di legno per farlo vedere a {A}: bernoccolo."
    ],
    "male": [
     "Il fratellino scrive «GIÙ» invece di «SU»: l'imperatore copia e {A} prende il forcone."
    ]
   }
  },
  "L'Allievo Trombettista": {
   "tag": "",
   "arsura": {
    "ok": [
     "Caldo insopportabile: l'allievo trombettista stona così forte che chiudono la prova, e {A} beve.",
     "L'allievo trombettista usa la sua tromba per versare acqua a {A} dall'alto, come una grondaia."
    ],
    "perde": [
     "Sete in arena: l'allievo porge l'acqua a {A}, poi lo richiamano a solfeggio e va via."
    ],
    "ferito": [
     "L'allievo soffia nella tromba piena d'acqua per dissetare {A}: getto in un occhio."
    ],
    "male": [
     "L'allievo trombettista suona il «tutti fuori» per sbaglio: {A} esce davvero, scopa in mano."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito scende: l'allievo trombettista stona, l'imperatore si tappa le orecchie e {A} passa.",
     "Al verdetto l'allievo sbaglia squillo e suona la festa: la folla esulta e {A} passa."
    ],
    "perde": [
     "L'allievo salva {A} con una stecca leggendaria: cacciato, cambia mestiere e va a fare il fornaio."
    ],
    "ferito": [
     "L'allievo si esercita accanto a {A} durante il verdetto: orecchie che fischiano."
    ],
    "male": [
     "L'allievo suona la marcia della sconfitta per errore: l'imperatore la prende sul serio, {A} in stalla."
    ]
   }
  },
  "Il Matematico Distratto": {
   "tag": "",
   "arsura": {
    "ok": [
     "Caldo da forno: il matematico sbaglia il conto delle anfore e ne ordina cento per {A}.",
     "Il matematico calcola l'angolo del sole e pianta il suo abaco gigante a fare ombra a {A}."
    ],
    "perde": [
     "Il matematico porta da bere a {A}, poi trova un numero primo sul muro e ci resta a studiarlo."
    ],
    "ferito": [
     "Il matematico fa contare a {A} le gocce prima di berle: occhi incrociati."
    ],
    "male": [
     "Il matematico sbaglia i conti e consegna l'acqua al rivale: {A} a secco va in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice scende: il matematico conta i pollici della folla, sbaglia a favore e {A} resta.",
     "Il matematico dimostra che due pollici giù fanno su: l'imperatore si arrende, {A} passa."
    ],
    "perde": [
     "Il matematico sbaglia il conto e salva {A}: l'imperatore lo spedisce a contare i sassi."
    ],
    "ferito": [
     "Il matematico fa fare a {A} le tabelline per impressionare l'imperatore: mal di testa."
    ],
    "male": [
     "Il matematico sbaglia il conto a sfavore: un voto di troppo e {A} prende il forcone."
    ]
   }
  },
  "La Coinquilina": {
   "tag": "",
   "arsura": {
    "ok": [
     "La coinquilina lancia la borraccia che {A} aveva dimenticato in cucina. ¦ Col post-it: «di nulla».",
     "La coinquilina stende il bucato sulla ringhiera: il lenzuolo di casa fa ombra proprio a {A}."
    ],
    "perde": [
     "La coinquilina porta da bere a {A}, poi si ricorda del gas acceso e corre a casa."
    ],
    "ferito": [
     "La coinquilina manda a {A} il brodo avanzato dall'altra settimana: pancia in rivolta."
    ],
    "male": [
     "«Ci sono i tuoi piatti da lavare!», urla la coinquilina: {A} si volta, perde e va a lavare le stalle."
    ]
   },
   "pollice": {
    "ok": [
     "La coinquilina avvisa l'imperatore, suo padrone di casa, che senza {A} salta l'affitto: dito su.",
     "La coinquilina entra nel palco col doppione delle chiavi e alza lei il dito imperiale: {A} resta."
    ],
    "perde": [
     "La coinquilina ottiene il sì per {A}, vede il palco con vista e ci trasloca: addio tifo."
    ],
    "ferito": [
     "Aspettando il verdetto la coinquilina fa ripassare a {A} i turni delle pulizie: mal di testa."
    ],
    "male": [
     "«{A} non pulisce mai il bagno», rivela la coinquilina: l'imperatore rimedia con un turno in stalla."
    ]
   }
  },
  "Il Signore col Binocolo al Contrario": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il signore col binocolo al contrario vede {A} minuscolo, si commuove e cala subito un secchio d'acqua.",
     "Il signore col binocolo al contrario scambia {A} per una piantina secca e annaffia per bene."
    ],
    "perde": [
     "Il signore dà da bere a {A}, poi vede nel binocolo un'arena lontanissima e si incammina a cercarla."
    ],
    "ferito": [
     "Il signore mira alla bocca di {A} guardando al contrario: l'acqua finisce nei sandali, che fanno ciac."
    ],
    "male": [
     "Il signore accompagna {A} all'ombra guardando nel binocolo al contrario: arrivano dritti in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "«Da qui è un puntino, chi boccia un puntino?», dice il signore col binocolo: l'imperatore salva {A}.",
     "L'imperatore guarda dal binocolo del signore: il suo pollice è minuscolo, lo alza per controllarlo. {A} resta."
    ],
    "perde": [
     "Il signore salva {A}, ma l'imperatore gli confisca il binocolo: lui se ne va a cercarne un altro."
    ],
    "ferito": [
     "Il signore chiede a {A} di avvicinarsi, poi ancora, poi ancora: la fronte sbatte sul binocolo."
    ],
    "male": [
     "L'imperatore vede {A} lontanissimo nel binocolo del signore, pensa che la gara sia finita e ordina: stalle!"
    ]
   }
  },
  "Il Neonato": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Acqua finita: il neonato allunga il suo biberon oltre la ringhiera e {A} beve. Che cuore.",
     "Il neonato strilla: per calmarlo si aprono cento ombrellini, e uno finisce sopra {A}."
    ],
    "perde": [
     "Il neonato presta il biberon a {A}, poi scocca l'ora della nanna: la mamma porta a casa il piccolo."
    ],
    "ferito": [
     "Il neonato rovescia la pappa dalla tribuna: {A} ha i capelli incollati in un ciuffo solo."
    ],
    "male": [
     "Il neonato dorme e guai a chi fa rumore: {A} lascia la gara in punta di piedi, fino alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il pollice scende: il neonato lo afferra e lo tira su per giocare. Nessuno osa toglierglielo: {A} resta.",
     "Il neonato fa il suo primo sorriso proprio all'imperatore: che si scioglie e alza il dito per {A}."
    ],
    "perde": [
     "Il neonato salva {A} con un «ghè»: la mamma, spaventata da tanta fama, lo porta via di corsa."
    ],
    "ferito": [
     "Aspettando il verdetto {A} fa le facce buffe al neonato: l'ultima smorfia resta bloccata."
    ],
    "male": [
     "Il neonato strilla al momento del voto: l'imperatore perde la pazienza, dito giù. Forcone per {A}."
    ]
   }
  },
  "Quello che Applaude in Ritardo": {
   "tag": "",
   "arsura": {
    "ok": [
     "Quello che applaude in ritardo batte le mani da solo: l'acquaiolo si volta e, già che c'è, serve {A}.",
     "Il ritardatario porge adesso la brocca chiesta un'ora fa: giusto in tempo per la sete di {A}."
    ],
    "perde": [
     "Quello che applaude in ritardo disseta {A}, poi corre ad applaudire uno spettacolo di ieri."
    ],
    "ferito": [
     "Il ritardatario batte le mani di colpo mentre {A} beve: spavento, acqua di traverso e tosse."
    ],
    "male": [
     "{A} chiede una pausa e scatta il battimani in ritardo: l'arbitro pensa a un addio e passa la scopa."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito scende e parte il battimani in ritardo: l'imperatore crede che tifino {A} e lo alza.",
     "A voto già dato arriva il solito battimani: l'imperatore, confuso, rifà il gesto. Stavolta su, {A} resta."
    ],
    "perde": [
     "Quello che applaude in ritardo salva {A}, poi se ne va offeso: nessuno ha applaudito con lui."
    ],
    "ferito": [
     "Un applauso in ritardo scoppia accanto a {A} quando nessuno se lo aspetta: singhiozzo."
    ],
    "male": [
     "Il battimani in ritardo parte sul «giù»: l'imperatore, lusingato, rifà il gesto. {A} va alle stalle."
    ]
   }
  },
  "La Zia che Sferruzza": {
   "tag": "",
   "arsura": {
    "ok": [
     "Acqua finita: la zia lega una bottiglia fresca al filo del gomitolo e la cala fino a {A}.",
     "Sole a picco: la zia chiude l'ultimo punto di un cappellone largo un metro e lo fa volare a {A}."
    ],
    "perde": [
     "La zia cala l'acqua a {A}, poi resta senza lana e parte per le montagne a cercare pecore."
    ],
    "ferito": [
     "«Copri la testa»: la zia infila a {A} un passamontagna strettissimo, e le orecchie restano piegate."
    ],
    "male": [
     "La sciarpa da ombra della zia fa di {A} un bozzolo: passa il carro del fieno e carica tutto."
    ]
   },
   "pollice": {
    "ok": [
     "«Tienimi la matassa», ordina la zia all'imperatore: mani alzate, pollici in su, {A} passa.",
     "«Ti ho cambiato i pannolini», ricorda la zia all'imperatore: tutto rosso, alza il dito per {A}."
    ],
    "perde": [
     "La zia salva {A} e deve fare in cambio i calzini a tutta la legione: non la si rivede per anni."
    ],
    "ferito": [
     "Nell'attesa la zia prova il collo alto su {A}: stringe tanto che esce una vocina da topo."
    ],
    "male": [
     "La zia inciampa nel gomitolo e si aggrappa al braccio imperiale: dito giù, {A} va a spazzare il fienile."
    ]
   }
  },
  "Il Collezionista di Sassi": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il collezionista di sassi sceglie il suo ciottolo fresco di grotta e lo cala a {A} da posare in fronte.",
     "Il collezionista tira fuori il sasso «della sorgente»: lo sbatte e sotto spunta un rivolo per {A}."
    ],
    "perde": [
     "Il collezionista porta acqua a {A}, poi trova nella sabbia un sasso rarissimo e scappa a casa."
    ],
    "ferito": [
     "Il collezionista affida a {A} il suo sasso più grosso per tenerlo all'ombra: polso dolorante."
    ],
    "male": [
     "Il collezionista dà a {A} un sasso da succhiare contro la sete: gola di pietra, resa e letamaio."
    ]
   },
   "pollice": {
    "ok": [
     "Il collezionista mostra un sasso a forma di pollice in su: ispirato, l'imperatore copia per {A}.",
     "Il collezionista offre di catalogare i sassi del palazzo se {A} resta: l'imperatore, disperato, dice sì."
    ],
    "perde": [
     "Il collezionista salva {A} cedendo il suo pezzo migliore e parte per le montagne a cercarne un altro."
    ],
    "ferito": [
     "Il collezionista mette nei sandali di {A} un sasso portafortuna: si zoppica fino al verdetto."
    ],
    "male": [
     "Il collezionista mostra a tutto il palco i suoi sassi: l'imperatore, stufo, boccia pure {A}. Si spala."
    ]
   }
  },
  "L'Uomo che Starnutisce": {
   "tag": "",
   "arsura": {
    "ok": [
     "L'uomo che starnutisce si avvicina all'acquaiolo: la coda si disperde e {A} beve senza aspettare.",
     "L'uomo che starnutisce fa un eccì tale che il tendone si sgancia e cala l'ombra su {A}."
    ],
    "perde": [
     "L'uomo che starnutisce dà da bere a {A}, poi va a curarsi il raffreddore su un monte lontano."
    ],
    "ferito": [
     "Eccì dell'uomo che starnutisce proprio mentre {A} beve: acqua su per il naso, che ora fischia."
    ],
    "male": [
     "Un eccì dell'uomo che starnutisce spazza via l'anfora di {A}: resa, e via a strigliare i cavalli."
    ]
   },
   "pollice": {
    "ok": [
     "Il dito scende: l'uomo starnutisce, l'imperatore salta sul trono col pollice in su. {A} resta.",
     "«Salute!», fa l'imperatore alzando il dito verso l'uomo che starnutisce: vale come voto, {A} passa."
    ],
    "perde": [
     "L'uomo che starnutisce salva {A}, ma l'imperatore teme il contagio e lo bandisce dalla tribuna."
    ],
    "ferito": [
     "L'uomo starnutisce alle spalle di {A} sul più bello: che salto, e che collo rigido."
    ],
    "male": [
     "L'eccì dell'uomo fa volare la corona: l'imperatore, furioso, punta giù e {A} va a raccogliere letame."
    ]
   }
  },
  "La Vicina col Pappagallo": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Il pappagallo della vicina strilla «Acquaaa!» con la voce dell'imperatore: ne arriva un'anfora a {A}.",
     "La vicina appoggia sopra la testa di {A} la gabbia col telo: l'ombra è piccola ma vera."
    ],
    "perde": [
     "La vicina disseta {A}, poi il pappagallo strilla «il forno!» e la vicina corre a casa."
    ],
    "ferito": [
     "Il pappagallo della vicina becca il bicchiere di {A} e lo rovescia: la tunica resta appiccicosa."
    ],
    "male": [
     "Il pappagallo ripete «Mi arrendo!» con la voce di {A}: l'arbitro ci crede e via alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il pappagallo ripete «Su! Su! Su!» finché l'imperatore, ipnotizzato, alza il dito per {A}.",
     "Il pappagallo ripete all'imperatore cosa ha detto ieri in bagno: lui, rosso, salva {A} per zittirlo."
    ],
    "perde": [
     "La vicina salva {A}, ma l'imperatore si innamora del pappagallo: lei si trasferisce a palazzo."
    ],
    "ferito": [
     "Il pappagallo, per festeggiare il verdetto, si posa sull'elmo di {A}: non se ne va fino a domani."
    ],
    "male": [
     "Il pappagallo ripete «che testone» guardando l'imperatore: dito giù per {A}, e scopa in arrivo."
    ]
   }
  },
  "Il Cane del Portinaio": {
   "tag": "",
   "arsura": {
    "ok": [
     "Acqua finita: il cane del portinaio apre col muso la porta della cantina fresca e fa strada a {A}.",
     "Il cane del portinaio arriva scodinzolando con una borraccia in bocca e la molla ai piedi di {A}."
    ],
    "perde": [
     "Il cane porta da bere a {A}, poi sente il portinaio agitare la ciotola: corre a cena e non torna."
    ],
    "ferito": [
     "Il cane, fresco di abbeveratoio, si scrolla accanto a {A}: resta addosso una puzza tremenda."
    ],
    "male": [
     "Il cane porta a {A} non l'acqua ma il guinzaglio: passeggiata infinita, gara saltata, turno alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il cane del portinaio lecca la mano dell'imperatore: per il solletico il dito va su e {A} resta.",
     "Il cane entra dalla porta di servizio e fa gli occhioni: l'imperatore non riesce a dire di no. {A} resta."
    ],
    "perde": [
     "Il cane scodinzola così bene per {A} che l'imperatore lo vuole a palazzo: ora dorme su un cuscino di seta."
    ],
    "ferito": [
     "Durante il verdetto il cane ruba un sandalo a {A}: si continua saltellando."
    ],
    "male": [
     "Il cane scappa con lo scettro in bocca: l'imperatore, infuriato, punta giù a caso e {A} va in stalla."
    ]
   }
  },
  "Il Tifoso dell'Altra Squadra": {
   "tag": "",
   "arsura": {
    "ok": [
     "Il tifoso rivale urla «resta a secco!»: porta così male che un secchio d'acqua piove su {A}.",
     "Il tifoso dell'altra squadra, per gufare, apre l'ombrellone: il vento lo pianta sopra {A}."
    ],
    "perde": [
     "Il tifoso rivale dà l'acqua a {A} per sbaglio, si accorge, si vergogna e cambia arena."
    ],
    "ferito": [
     "Il tifoso rivale attacca un coro buffo mentre {A} beve: risata, e acqua nel naso."
    ],
    "male": [
     "«Vincerai tu!», dice a {A} il tifoso rivale: la sua sfortuna funziona benissimo. Si va a lavare i cavalli."
    ]
   },
   "pollice": {
    "ok": [
     "Il tifoso rivale grida «giù!»: l'imperatore non sopporta la sua squadra e, per dispetto, salva {A}.",
     "Il tifoso dell'altra squadra scommette che {A} esce: sbaglia sempre, e infatti il dito va su."
    ],
    "perde": [
     "Il pollice va su per {A} e il tifoso rivale si strappa la sciarpa: in arena non torna più."
    ],
    "ferito": [
     "Il supporter rivale fa il solletico a {A} prima del voto per distrarre il palco: crampi dal ridere."
    ],
    "male": [
     "Il tifoso rivale dà il cinque a {A}: la sfortuna si attacca, il dito va giù. Forcone."
    ]
   }
  },
  "Il Ragazzo col Singhiozzo": {
   "tag": "",
   "arsura": {
    "ok": [
     "Per il singhiozzo portano al ragazzo dieci bicchieri d'acqua: ne passa nove a {A}. ¦ Hic.",
     "«Hic!»: l'acquaiolo si sente chiamare, corre dal ragazzo col singhiozzo e disseta anche {A}."
    ],
    "perde": [
     "Il ragazzo col singhiozzo dà l'acqua a {A}, poi va in cerca di qualcuno che lo spaventi e sparisce."
    ],
    "ferito": [
     "Il ragazzo passa la brocca a {A} tra un hic e l'altro: metà finisce nel naso. Che bruciore."
    ],
    "male": [
     "Il singhiozzo del ragazzo è contagioso: {A} non riesce più a bere e finisce in stalla, hic."
    ]
   },
   "pollice": {
    "ok": [
     "Silenzio per il voto, il ragazzo fa hic!: l'imperatore sobbalza e il dito scatta su per {A}.",
     "«Se stai zitto un minuto salvo {A}», dice l'imperatore al ragazzo col singhiozzo: e per una volta regge."
    ],
    "perde": [
     "Il ragazzo salva {A} facendo ridere il palco a ogni hic: l'imperatore se lo tiene come giullare."
    ],
    "ferito": [
     "Il ragazzo col singhiozzo abbraccia forte {A} al verdetto: l'hic si attacca e non se ne va."
    ],
    "male": [
     "Il ragazzo grida «non giù!», ma un hic si mangia il «non»: e per {A} si aprono le stalle."
    ]
   }
  },
  "L'Amico Immaginario": {
   "tag": "",
   "arsura": {
    "ok": [
     "{A} fa tenere il posto all'ombra dall'amico immaginario: la gente gira al largo e l'ombra è libera.",
     "L'amico immaginario brinda con un bicchiere che non c'è: {A} ride tanto che scorda il caldo."
    ],
    "perde": [
     "L'amico immaginario tiene il posto a {A} fino a sera, poi trova un bambino più piccolo e va da lui."
    ],
    "ferito": [
     "L'amico immaginario chiede da bere: {A} versa l'acqua per terra e ci scivola sopra. Ginocchio gonfio."
    ],
    "male": [
     "{A} segue l'amico immaginario «all'ombra»: è il box dei cavalli, la porta si chiude e addio gara."
    ]
   },
   "pollice": {
    "ok": [
     "{A} parla fitto con l'amico immaginario: l'imperatore teme un consigliere invisibile e alza il dito.",
     "L'imperatore chiede a chi parli: «A uno che la trova un grande imperatore», dice {A}. E il dito va su."
    ],
    "perde": [
     "L'amico immaginario suggerisce come ottenere il pollice su, poi va in vacanza senza {A}."
    ],
    "ferito": [
     "Per salutare l'amico immaginario durante il voto {A} si sbraccia: spalla che scrocchia."
    ],
    "male": [
     "{A} chiede consiglio all'amico immaginario a voce alta: l'imperatore, offeso, punta giù. Secchio in mano."
    ]
   }
  },
  "Il Figurante Pagato a Ore": {
   "tag": "",
   "arsura": {
    "ok": [
     "Sete in arena: il figurante scopre che portare brocche paga doppio e ne porta tre a {A}.",
     "Il figurante sventola {A} con grande passione: è pagato a ore e spera che il sole duri."
    ],
    "perde": [
     "Il figurante porta l'acqua a {A}, poi suona la fine del turno: saluta e se ne va a casa."
    ],
    "ferito": [
     "Il figurante sventola {A} a tariffa piena, troppo forte: il collo resta di traverso per la corrente."
    ],
    "male": [
     "Il figurante va in pausa pranzo con la brocca proprio quando tocca a {A}: niente acqua, si va alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "Il figurante scoppia a piangere, pianto compreso nel prezzo: l'imperatore si commuove e salva {A}.",
     "Il figurante applaude a oltranza, ogni ora paga: l'imperatore, pur di farlo smettere, salva {A}."
    ],
    "perde": [
     "Il figurante salva {A} con una scena madre: un teatro lo ingaggia a paga doppia e parte subito."
    ],
    "ferito": [
     "Il figurante stritola {A} in un abbraccio da copione: spalla fuori servizio."
    ],
    "male": [
     "«Finito», sbadiglia il figurante guardando la clessidra: l'imperatore copia, dito giù. {A} va nelle stalle."
    ]
   }
  },
  "Lo Spettatore Abbronzatissimo": {
   "tag": "",
   "arsura": {
    "ok": [
     "Lo spettatore abbronzatissimo spiega a {A} dove cade l'ombra al minuto, e presta il suo asciugamano.",
     "Lo spettatore abbronzatissimo spalma a {A} mezzo barattolo di crema: il sole scivola via."
    ],
    "perde": [
     "Lo spettatore presta l'acqua a {A}, poi il sole gira e va a inseguirlo sull'altra gradinata."
    ],
    "ferito": [
     "Lo spettatore consiglia a {A} di bere a pancia in su, in pieno sole: il naso diventa un pomodoro."
    ],
    "male": [
     "Lo spettatore abbronzatissimo insegna a {A} a dormire al sole: la gara continua senza, e via in stalla."
    ]
   },
   "pollice": {
    "ok": [
     "Lo spettatore abbronzatissimo offre la sua crema all'imperatore scottato: pollice su per {A}.",
     "Lo spettatore chiede all'imperatore di alzare il dito per sentire il vento: fatto il gesto, {A} resta."
    ],
    "perde": [
     "Lo spettatore salva {A}, poi il sole tramonta: senza luce non ha motivo di restare."
    ],
    "ferito": [
     "Lo spettatore unge {A} d'olio per fare figura al verdetto: scivolone, e osso sacro dolorante."
    ],
    "male": [
     "Lo spettatore fa ombra all'imperatore col telo: al buio il dito scende per sbaglio, {A} va in stalla."
    ]
   }
  },
  "La Signora che Racconta la Trama": {
   "tag": "",
   "arsura": {
    "ok": [
     "«Ora l'acquaiolo gira a sinistra», anticipa la signora: {A} si fa trovare lì e beve.",
     "«Tra poco l'ombra arriva alla terza colonna», svela la signora: {A} ci va in anticipo e si gode il fresco."
    ],
    "perde": [
     "La signora passa l'acqua a {A}, tanto sa già come finisce la giornata, e va a casa prima."
    ],
    "ferito": [
     "La signora mostra a {A} come si beve nelle tragedie, testa indietro: e il collo resta così."
    ],
    "male": [
     "«E qui molla la gara», racconta la signora guardando {A}: il copione è copione, tocca alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "«Ora alza il dito, è il colpo di scena», annuncia la signora: l'imperatore non vuole rovinarlo. {A} resta.",
     "«Chi salva {A} finisce nelle leggende», svela la signora: l'imperatore ci tiene e alza il dito."
    ],
    "perde": [
     "La signora salva {A}, ma svela all'imperatore il finale del suo romanzo: esiliata in una grotta."
    ],
    "ferito": [
     "La signora riassume tutte le puntate prima del voto: {A} aspetta in ginocchio, ginocchia di pietra."
    ],
    "male": [
     "«Adesso il pollice va giù», dice sicura la signora: l'imperatore la accontenta e {A} si avvia col secchio."
    ]
   }
  },
  "Il Cantante Stonato": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Il cantante stonato attacca: per zittirlo la tribuna tira borracce piene, e una finisce in mano a {A}.",
     "Il cantante stonato canta una canzone sull'inverno così male che si rannuvola sopra {A}."
    ],
    "perde": [
     "Il cantante porta l'acqua a {A}, poi lo cacciano dall'arena a furor di popolo per un acuto."
    ],
    "ferito": [
     "Il cantante intona un acuto mentre {A} beve: la brocca si incrina e l'acqua va nel colletto."
    ],
    "male": [
     "Il cantante dedica un brano infinito a {A}, che scappa a nascondersi in stalla: gara persa."
    ]
   },
   "pollice": {
    "ok": [
     "Il cantante apre bocca e l'imperatore, disperato, alza il dito in segno di «basta»: {A} resta.",
     "Il cantante minaccia un bis per ogni eliminazione: l'imperatore non vuole rischiare e salva {A}."
    ],
    "perde": [
     "Il cantante salva {A} con una stecca, ma l'imperatore spedisce il cantante su uno scoglio deserto."
    ],
    "ferito": [
     "Il cantante invita {A} al duetto prima del voto: a forza di sforzare, la voce scompare."
    ],
    "male": [
     "Il cantante attacca il suo pezzo sul verdetto: l'imperatore si tappa le orecchie, dito giù. {A} va a spalare."
    ]
   }
  },
  "L'Aiuto Cuoco": {
   "tag": "r",
   "arsura": {
    "ok": [
     "Acqua finita: l'aiuto cuoco rovescia la bacinella dell'insalata proprio sopra {A}. Che sollievo.",
     "L'aiuto cuoco lancia a {A} un cetriolo pelato e gelato: si mangia e disseta."
    ],
    "perde": [
     "L'aiuto cuoco porta il secchio a {A}, poi il capo urla «la pasta!» e torna incatenato ai fornelli."
    ],
    "ferito": [
     "L'aiuto cuoco passa a {A} l'acqua di cottura ancora bollente: lingua di pezza."
    ],
    "male": [
     "L'aiuto cuoco rovescia la zuppa sulla sabbia: {A} ci scivola sopra fino in fondo alle stalle."
    ]
   },
   "pollice": {
    "ok": [
     "L'aiuto cuoco fa cadere venti pentole: l'imperatore sobbalza, il dito schizza su e {A} resta.",
     "«Mi tiene il mestolo?», chiede l'aiuto cuoco all'imperatore: mano chiusa, dito su, {A} passa."
    ],
    "perde": [
     "L'aiuto cuoco salva {A} e confessa di fare lui il budino di corte: promosso, non esce più di cucina."
    ],
    "ferito": [
     "L'aiuto cuoco gesticola col peperoncino in mano davanti a {A}: occhi a fontana fino a sera."
    ],
    "male": [
     "L'imperatore scopre che l'aiuto cuoco ha salato il budino: punta giù per la rabbia e {A} va a lavare i muli."
    ]
   }
  }
 },
 "senza": {
  "ingresso": {
   "ok": [
    "Si aprono i cancelli e {A}, senza un'arma, fa ciao con la mano. I gladiatori, educati, ricambiano.",
    "Senza arma, {A} si volta e grida «un, due, tre, stella!». I gladiatori restano immobili. ¦ Uno barcolla.",
    "I gladiatori caricano e {A} non ha armi: indica le loro scarpe slacciate. Si chinano tutti, si passa.",
    "A mani vuote, {A} chiede ai gladiatori dov'è l'uscita: litigano tra loro e si passa tranquillamente."
   ],
   "ferito": [
    "Senza arma, {A} fa la faccia cattiva ai gladiatori. Un colpo d'aria, e la faccia resta così.",
    "{A} entra nell'arena a mani vuote e inciampa sul primo gradino. L'elmo si gira: adesso guarda indietro.",
    "Niente arma: {A} ruggisce contro i gladiatori con tutto il fiato. La voce parte, e non torna.",
    "{A} non ha armi e corre in tondo finché i gladiatori si stancano. L'arena però gira ancora."
   ]
  },
  "campione": {
   "ok": [
    "Il campione sfida {A}, che non ha un'arma. «Allora non vale», dice il campione, e torna a farsi i muscoli.",
    "Senza arma, {A} propone al campione carta, forbice e sasso. Lui fa sempre sasso. ¦ Sempre.",
    "Il campione carica, {A} si sposta di un passo e lui finisce fuori dal cancello. Lo richiudono.",
    "{A} non ha armi e chiede al campione come si fa. Lui spiega per tre ore, felicissimo: tempo scaduto."
   ],
   "ferito": [
    "Senza arma, {A} stringe la mano al campione: le cinque dita sono ancora tutte appiccicate.",
    "Il campione vede {A} a mani vuote e ride così forte, proprio nell'orecchio, che fischia ancora.",
    "{A} si finge una statua davanti al campione. Regge benissimo, ma un ginocchio non si piega più.",
    "A mani vuote, {A} salta in groppa al campione: sei giri di arena dopo scende col mal di mare."
   ],
   "male": [
    "{A} non ha un'arma e si nasconde sotto la paglia. Era quella delle stalle: arriva subito un secchio.",
    "Il campione vede {A} a mani vuote e gliele riempie: un forcone, un secchio, sedici cavalli.",
    "Il campione aspetta che {A} tiri fuori un'arma. Niente. Allora presta un forcone suo: per le stalle.",
    "«Niente arma, niente sfida», dice l'arbitro. Per {A} c'è solo la fila delle carriole. ¦ Di letame."
   ]
  },
  "leoni": {
   "ok": [
    "Entrano i leoni e {A} non ha protezioni. Ha però una voce dolce: «Micio micio». Ci cascano tutti e tre.",
    "Senza protezione, {A} si sdraia a pancia in su. I leoni annusano, si sdraiano pure loro: è l'ora del riposo.",
    "Tre leoni puntano {A}, che indica dietro di loro: «Uh, una gazzella!». Si girano. Funziona due volte.",
    "I leoni corrono verso {A}, che non ha niente e resta immobile: a loro interessava il panino dell'arbitro."
   ],
   "ferito": [
    "Senza protezione, {A} riceve la leccata di benvenuto di un leone. Mezza testa pettinata per sempre a sinistra.",
    "{A} scappa dai leoni in cima a un palo. Ci resta sei ore: scende con le gambe ad arco.",
    "Un leone fa un pisolino seduto su {A}: quando si alza, la gamba rimasta sotto dorme ancora.",
    "Niente scudo: {A} sventola la tunica davanti ai leoni. Adesso la tunica è una frangia."
   ],
   "male": [
    "Un leone prende {A} per la tunica, come un cucciolo, e porta il fagotto a casa sua: cioè alle stalle.",
    "Senza protezione, {A} corre dai leoni fino alla prima porta aperta. Dietro c'è una scopa e un turno di notte.",
    "I leoni circondano {A} fino alla campana: tempo scaduto, e resta il secchio delle stalle.",
    "{A} non ha niente per fermare i leoni e chiede asilo ai cavalli. Accettano, in cambio delle pulizie."
   ]
  },
  "navale": {
   "ok": [
    "L'arena si allaga e {A} non ha niente per stare a galla: fa la boa, immobile. Le navi girano al largo.",
    "Senza protezione, {A} cammina sul bordo della vasca come al mare. Le navi si speronano da sole.",
    "{A} sale sulla nave più grossa e si mette ai remi in mezzo agli altri. Nessuno conta i rematori.",
    "Battaglia navale: {A} trova il tappo dell'arena e lo toglie. Tutte le navi a terra, tutti a piedi."
   ],
   "ferito": [
    "Senza un riparo, {A} si prende tutti gli spruzzi delle navi. La tunica si restringe: ora è una sciarpa.",
    "{A} si tuffa dal bordo dove l'acqua è alta due dita. Pancia rossa, eco in tutta l'arena.",
    "Una nave passa accanto a {A} e fa l'onda. Dentro l'orecchio, adesso, c'è ancora il mare.",
    "{A} resta a mollo tutta la battaglia navale. Dita grinzose, voce da papera."
   ],
   "male": [
    "Senza niente per stare a galla, {A} segue la corrente. Scarico, canale, e poi un odore: le stalle.",
    "Ripescano {A} col retino, con una scarpa e due carpe. Si asciuga solo in un posto: tra il fieno, con la scopa.",
    "La nave di {A} era dipinta sul muro. L'arbitro non ride: secchio, spazzola, cavalli.",
    "{A} beve talmente tanta acqua che l'arena si svuota. Multa per spreco, da pagare in letame spalato."
   ]
  },
  "bighe": {
   "ok": [
    "Alla corsa delle bighe {A} non ha una belva: si attacca al carretto davanti e si fa tirare. ¦ Gratis.",
    "Senza belva, {A} spinge la biga in discesa e ci salta sopra. L'arena, per fortuna, pende un po'.",
    "Nessuno tira la biga di {A}, ma alla prima curva si scontrano tutti gli altri. Si passa a piedi, con calma.",
    "{A} non ha una belva e corre al posto suo, nitrendo. Agli altri cavalli viene da ridere e rallentano."
   ],
   "ferito": [
    "Senza belva, {A} tira la biga a forza di braccia. Adesso le braccia toccano terra.",
    "{A} aggancia la biga a un cavallo di passaggio, che va al mercato. Torna tardi, coi sandali consumati.",
    "Nessuna belva: {A} si mette le redini in spalla e galoppa. Da allora, invece di parlare, nitrisce.",
    "La biga di {A} parte in discesa e frena contro un banco di zucche. Una resta incastrata sull'elmo."
   ],
   "male": [
    "Senza una belva la biga di {A} non si muove. La rimorchiano fino alle stalle, con chi la guida ancora sopra.",
    "{A} chiede in prestito un cavallo e l'affare è chiaro: prima si pulisce il box. Poi gli altri quaranta.",
    "La corsa finisce e la biga di {A} è ancora al via: lo stalliere porta dentro tutto, equipaggio compreso.",
    "La biga di {A}, ferma, ora è un vaso di fiori. Il concime va a prenderlo chi la guida, in stalla."
   ]
  },
  "sotterranei": {
   "ok": [
    "Notte nei sotterranei, niente belva: a {A} cantano la ninna nanna i vicini di cella. Risveglio perfetto.",
    "Fa freddo nella cella e {A} si avvolge nella tenda dell'ingresso. Dormita di dieci ore, schiena nuova.",
    "Senza compagnia, {A} conta le gocce che cadono dal soffitto. Alla quarta dorme, all'alba è in gran forma.",
    "Il guardiano dei sotterranei fa la zuppa per tutti. {A} ne prende tre scodelle e ogni acciacco sparisce."
   ],
   "ferito": [
    "{A} dorme sulla pietra senza un pelo accanto: al mattino, sulla guancia, c'è il disegno del pavimento.",
    "Senza belva a scaldare la cella, {A} salta tutta la notte per il freddo. Adesso non riesce a smettere.",
    "Nel buio dei sotterranei {A} sbadiglia così forte che la mascella resta aperta. ¦ E passa una falena.",
    "Uno spiffero in cella, tutta la notte, sempre sullo stesso orecchio. Ora {A} gira la testa a scatti."
   ],
   "male": [
    "Nei sotterranei {A} cerca un posto più caldo e segue il profumo del fieno. La mattina riceve un forcone.",
    "Senza una belva che svegli la cella, {A} dorme fino a mezzogiorno: la sveglia ormai è in stalla.",
    "{A} si perde nel buio dei sotterranei. Esce tre porte dopo, tra i cavalli, e c'è già un grembiule appeso.",
    "Per passare la notte {A} gioca a dadi coi guardiani e perde. La posta era una settimana di stalle."
   ]
  },
  "arsura": {
   "ok": [
    "Sole a picco e acqua finita: {A}, senza protettore, si mette all'ombra dell'arbitro. È larghissimo.",
    "Nessuno manda acqua a {A}, ma un signore in tribuna strizza la toga sudata al momento giusto. ¦ Meglio non chiedere.",
    "Mezzogiorno, niente acqua: {A} va dietro alla statua dell'imperatore e segue l'ombra, passo passo.",
    "Senza protettore, {A} alza le braccia al cielo e aspetta. Una nuvola, una sola, passa proprio di lì."
   ],
   "ferito": [
    "Sole di mezzogiorno e nessuno che mandi acqua: a {A} resta sul viso l'abbronzatura dell'elmo. A righe.",
    "Senza acqua, {A} parla per due ore con un cactus. Il cactus, adesso, non risponde più.",
    "{A} cerca ombra sotto il proprio sandalo: ci sta un piede solo, l'altro diventa color aragosta.",
    "Nessuno in tribuna per {A}, e il sole picchia. La lingua si attacca al palato: ora parla così, «thì»."
   ],
   "male": [
    "Acqua finita e nessun protettore: {A} si tuffa nell'abbeveratoio dei cavalli. Chi lo usa, lo pulisce.",
    "Sotto il sole {A} vede un'oasi con le palme e ci corre. Erano le stalle, con due scope.",
    "Nessuno manda acqua a {A}, che molla la prova per un secchio. Il secchio era compreso nel lavoro alle stalle.",
    "{A} chiede da bere ai cavalli. Loro offrono, ma qui si paga in balle di fieno: da spostare."
   ]
  },
  "pollice": {
   "ok": [
    "L'imperatore guarda {A} e in tribuna nessuno parla. Il silenzio lo imbarazza: pollice su, e cambia discorso.",
    "Pollice su o giù? Per {A} non garantisce nessuno. Poi l'imperatore starnutisce, e il pollice scappa in su.",
    "{A} non ha protettori, ma sorride. L'imperatore controlla se ha qualcosa tra i denti, e se ne dimentica.",
    "L'imperatore sta per decidere di {A} quando arrivano i gelati. Prende il suo con la mano del pollice. ¦ Salvi tutti."
   ],
   "ferito": [
    "Nessuno difende {A} e l'imperatore ci pensa su un'ora. A forza di guardare in su, il collo resta lì.",
    "Il pollice resta a metà, di lato. {A} per sicurezza si inchina di lato e non si raddrizza più.",
    "Senza protettore, {A} supplica l'imperatore in ginocchio sulla ghiaia. Grazia concessa, ginocchia a pois.",
    "L'imperatore salva {A} e gli lancia una corona di fiori. Il vaso era ancora attaccato: bozzo profumato."
   ],
   "male": [
    "In tribuna nessuno alza la voce per {A}. L'imperatore, il pollice, lo usa per indicare: di là, le stalle.",
    "Pollice giù per {A}, e nessuno che protesti. Però il forcone in regalo è quasi nuovo.",
    "L'imperatore non sa chi sia {A} e chiede in giro. Risponde solo lo stalliere: «Mi serve una mano».",
    "Pollice in giù. {A} guarda dove indica: c'è una botola, e sotto ci sono i cavalli che aspettano."
   ]
  }
 },
 "finale": {
  "alba": [
   "Resta in piedi solo {A}. L'arena conta fino a dieci, poi fino a venti per sicurezza: corona d'alloro!",
   "{A} si guarda intorno: non c'è più nessuno da sfidare. L'imperatore scende i gradini e porta lui la corona.",
   "L'ultimo rivale va alle stalle e nell'arena resta {A}, coi piedi nella sabbia e la corona in testa.",
   "Cinquantamila persone gridano un nome solo, ed è quello di {A}. ¦ Qualcuno lo sbaglia, ma con affetto.",
   "Il campione in carica si sfila la corona e la mette in testa a {A}. È larga: scende fino al naso. Evviva!",
   "L'arbitro alza il braccio di {A}, e basta: è finita. Le stalle, stasera, sono pienissime di altri.",
   "Piovono petali su {A}, ultima figura in piedi nell'arena. L'imperatore si alza, e con lui tutta Roma.",
   "I leoni si siedono in fila davanti a {A}. Dopo di loro si alza tutta l'arena: la corona è assegnata."
  ],
  "elicottero": [
   "Cala il sole e in piedi ce n'è più di uno: l'imperatore dà la corona a {A}, a {B} il cuscino della corona.",
   "L'ultima sfida finisce pari e l'arbitro lancia la moneta: la corona è di {A}. {B} chiede di rilanciarla.",
   "L'imperatore ha fretta di cenare e incorona chi ha più vicino: {A}. {B} era due passi più in là."
  ]
 },
 "eventi": {
  "incontro": {
   "intro": [
    "{A} e {B} si siedono sullo stesso sgabello negli spogliatoi. Nessuno dei due si alza: si va alla sfida, con pegno.",
    "Sul manifesto dei Giochi il nome di {A} è più grande di quello di {B}. Sfida! Chi perde lascia un pegno.",
    "Resta un'ultima fetta di focaccia tra {A} e {B}. L'arbitro propone una sfida: chi perde perde anche altro.",
    "{B} calpesta l'ombra di {A}. Nell'arena è un'offesa grave, o almeno così pare: sfida ufficiale, con pegno.",
    "{A} e {B} vogliono la stessa porta d'ingresso, quella con la musica. Decide una sfida, e chi perde paga pegno.",
    "«Ho più tifosi io», dice {A}. «Li ho contati», dice {B}. Non tornano i conti: sfida al centro dell'arena.",
    "L'arbitro si annoia e abbina due nomi a caso: {A} e {B}. Piccola sfida tra una prova e l'altra, pegno vero.",
    "{A} e {B} si salutano, ma la stretta di mano non finisce più: nessuno vuole mollare. È diventata una sfida."
   ],
   "ruba": {
    "arma": [
     "Sfida a braccio di ferro sul tavolo dell'oste: vince {B}, e come pegno si prende l'arma di {A}.",
     "{B} resta su un piede solo più a lungo di {A}, e come pegno si porta via la sua arma.",
     "Gara di sguardi: {A} sbatte le palpebre, {B} no. Il pegno è l'arma, consegnata dalla parte del manico.",
     "Corsa coi sacchi attorno all'arena: vince {B}, che scambia il sacco vuoto con l'arma di {A}."
    ],
    "protezione": [
     "{B} vince la sfida di tiro alla fune e si porta via la protezione di {A}. Prova subito se è della sua misura.",
     "Sfida a dadi con l'arbitro che conta: {B} fa sei, {A} fa due. La protezione passa dall'altra parte.",
     "{A} perde a chi trattiene di più il fiato. Pegno: la protezione. {B} la indossa ancora tiepida.",
     "Salto in lungo sulla sabbia: {B} atterra più avanti e chiede in premio la protezione di {A}."
    ],
    "belva": [
     "{B} vince la sfida, ma alla belva di {A} ha già dato un biscotto. Il pegno lo segue senza guinzaglio.",
     "Sfida di fischi: la belva di {A} va da chi fischia meglio. Vince {B}, e la belva cambia padrone.",
     "{A} perde la corsa a tre gambe. Come pegno dà a {B} la sua belva, con la lista di quello che mangia.",
     "{B} vince ai birilli e sceglie la belva di {A}. Lei prende la ciotola e trasloca, senza rancore."
    ],
    "protettore": [
     "{B} vince la sfida e il protettore di {A}, in tribuna, si commuove: da adesso tifa dall'altra parte.",
     "Sfida di inchini: quello di {B} è splendido. Il protettore di {A} cambia posto e cambia preferenza.",
     "{A} perde alla morra e paga pegno: il protettore. {B} gli manda subito un bacio in tribuna.",
     "Gara di poesia: {B} fa rima, {A} no. Il protettore, che ama le rime, passa con chi ha vinto."
    ]
   },
   "guai": {
    "arma": [
     "Durante la sfida la belva di {A} raccoglie l'arma e la porta a {B}, scodinzolando. Pegno pagato da sé.",
     "La belva di {A} si mette in mezzo e fa inciampare tutti. In piedi resta {B}, che si prende l'arma."
    ],
    "protezione": [
     "La belva di {A} si addormenta sulla riga d'arrivo: {B} vince la sfida e si porta via la protezione.",
     "La belva di {A} fa le feste all'avversario. {B} vince, ringrazia e se ne va con la protezione."
    ],
    "belva": [
     "Alla sfida la belva di {A} fa il tifo per {B}, senza vergogna. A fine gara va via insieme a chi ha vinto.",
     "La belva di {A} sbaglia lato del campo, ci si trova bene e resta con {B}."
    ],
    "protettore": [
     "La belva di {A} sale in tribuna e si mangia il cappello del protettore, che da oggi sta con {B}.",
     "La belva starnutisce sul protettore di {A}. Vince {B}, che gli presta il fazzoletto e se lo tiene stretto."
    ]
   },
   "difende": {
    "arma": [
     "{B} vuole la sfida, poi {A} appoggia l'arma sul tavolo. «Facciamo un'altra volta», dice {B}. ¦ Un altro anno.",
     "Primo scambio, e l'arma di {A} manda l'elmo di {B} in terza fila. Pegno annullato, elmo da recuperare.",
     "{A} fa vedere come si usa quell'arma, con calma. {B} si complimenta e cambia programma.",
     "{B} chiede di vedere l'arma di {A} da vicino. La vede. Gli basta: niente sfida, niente pegno."
    ],
    "belva": [
     "Alla sfida la belva si siede davanti a {A} e fissa {B}. Nessuno ha più voglia di pegni.",
     "La belva di {A} si porta via un sandalo di {B}. Senza sandalo non si gareggia: sfida annullata.",
     "{B} fa un passo avanti, la belva di {A} fa un passo avanti. {B} ne fa sei indietro.",
     "La belva di {A} si struscia su {B}, che si scioglie: carezze al posto della sfida, e tutti amici."
    ],
    "fortuna": [
     "{B} sta per vincere la sfida, ma un piccione gli atterra sull'elmo e non scende. {A} non paga pegno.",
     "Sul più bello suona la campana della merenda. {A} e {B} mollano la sfida e corrono a tavola: pari.",
     "{B} prende la rincorsa e finisce in una buca fino al collo. {A} vince la sfida senza muoversi.",
     "L'arbitro fischia, ma ha perso il foglio: chi vinceva tra {A} e {B}? Scrive «nessuno»."
    ]
   },
   "allea": [
    "La sfida tra {A} e {B} finisce con lo stesso crampo allo stesso polpaccio. Si massaggiano a vicenda: squadra.",
    "{A} e {B} scoprono di avere lo stesso nemico: il campione. Stretta di mano, per una prova si va insieme.",
    "Dopo dieci minuti di sfida {A} e {B} si ricordano che c'erano i leoni da tener d'occhio. Schiena contro schiena!",
    "L'elmo di {A} non viene via: ci riesce {B}, tirando. Dopo una cosa così si fa squadra.",
    "{A} e {B} tirano la stessa corda e viene giù la tenda dell'arbitro. Meglio stare dalla stessa parte.",
    "Il pubblico grida «bacio!», ma {A} e {B} si danno solo il cinque. Per una prova fanno squadra."
   ]
  },
  "duello": {
   "intro": [
    "In mezzo all'arena c'è una corona sola su un cuscino. In piedi sono in due: {A} e {B}.",
    "L'imperatore ha già scritto il discorso, manca solo il nome. Sarà {A} o sarà {B}?",
    "Suonano le trombe: finalissima! Da un cancello entra {A}, dall'altro {B}. In mezzo, la corona d'alloro.",
    "Le stalle hanno ancora un posto libero, e nell'arena restano {A} e {B}. Tocca all'ultima sfida.",
    "«Ultima prova!», grida l'arbitro senza voce. {A} e {B} si stringono la mano e fanno venti passi.",
    "Tutta Roma ha chiuso bottega per vedere {A} contro {B}. La corona è una, e luccica."
   ],
   "corsa": {
    "con": [
     "Il protettore di {A} fa aprire il cancello grande: ingresso con la musica. {B} aspetta che trovino la chiave.",
     "Dalla tribuna il protettore di {A} manda acqua fresca e un asciugamano. {B} beve dal secchio dei leoni.",
     "Il protettore di {A} ha scelto il lato all'ombra: {B} combatte col sole negli occhi.",
     "Il protettore di {A} fa alzare mezza tribuna in coro. A {B} tremano le ginocchia, a tempo.",
     "Il protettore di {A} parla all'orecchio dell'arbitro: si parte adesso. {B} si stava ancora allacciando i sandali."
    ],
    "senza": [
     "In tribuna non c'è nessuno per {A}, e allora si parte e basta. {B} sta ancora ringraziando il suo gruppo.",
     "{A} non ha protettori da salutare e parte subito. {B} sta ancora mandando baci alla tribuna.",
     "Nessuno annuncia {A}, e infatti nessuno se ne accorge: {B} si gira tardi.",
     "Senza protettore {A} passa dalla porta di servizio, più corta. {B} sta ancora salutando il pubblico."
    ]
   },
   "scaletta": {
    "prima": {
     "con": [
      "Un colpo solo, quello giusto: l'arma di {A} chiude la sfida. {B} si siede sulla sabbia e fa i complimenti.",
      "{A} fa la finta con l'arma e {B} para il vuoto, cadendo lungo disteso. La corona è a tre passi.",
      "L'arma di {A} fa volare lo scudo di {B} fino all'imperatore, che lo prende al volo. Sfida finita.",
      "{B} para due colpi d'arma di {A}, al terzo para il vuoto e finisce col sedere a terra: era una finta."
     ],
     "senza": [
      "{A} non ha più un'arma: allarga le braccia e sorride. {B} si distrae a capire dov'è il trucco, e scivola.",
      "Senza arma, {A} corre in tondo intorno a {B}, che a forza di seguire si siede con la testa che gira.",
      "{A} a mani vuote batte il piede per terra. {B} fa un salto indietro, e indietro c'era la vasca.",
      "{A} non ha armi ma ha fiato: dopo un'ora {B} chiede una pausa. Nelle finali non esistono pause."
     ]
    },
    "dopo": {
     "con": [
      "{B} ha già la mano sulla corona, ma l'arma di {A} la fa volare via. Ricade sulla testa giusta.",
      "{B} alza le braccia troppo presto. {A} raccoglie l'arma da terra e finisce il lavoro.",
      "{B} saluta la tribuna di spalle e l'arma di {A} gli sfila la corona di mano. ¦ Un attimo!",
      "{B} è in vantaggio e si mette in posa per la statua. {A}, con l'arma, sposta il piedistallo."
     ],
     "senza": [
      "{B} arriva alla corona e se la prova allo specchio. {A}, a mani vuote, gliela sfila da dietro.",
      "{B} corre in testa, ma si volta a controllare {A} e finisce in un carro di fieno. Sorpasso!",
      "{B} è a un passo dalla corona, ma ha un sassolino nel sandalo. Si ferma a toglierlo, e il sorpasso è fatto. Da {A}.",
      "{B} sta per vincere e scoppia a piangere dalla gioia. Non vede più niente, nemmeno {A} che passa."
     ]
    }
   },
   "fine": [
    "Corona d'alloro a {A}! {B} aiuta a legarla dietro, e stringe un po' troppo il nodo.",
    "L'arena esplode per {A}. {B} va verso le stalle a testa alta: i cavalli lo sanno già, hanno sentito tutto.",
    "{A} fa il giro d'onore sulle spalle del campione. {B} tiene il cappello per le monetine.",
    "Domani scolpiranno {A} nel marmo. {B} ci sarà, sullo sfondo, piccolo ma somigliante.",
    "L'imperatore incorona {A} e poi chiede a {B} se sa strigliare. ¦ Sa strigliare.",
    "{A} alza la corona, {B} grida «Rivincita!». Ma tutta Roma sta già cantando per chi ha vinto."
   ]
  }
 }
};
window.SG_ASTA_MONDI = window.SG_ASTA_MONDI || {};
window.SG_ASTA_MONDI.gladiatori = {
 "id": "gladiatori",
 "nome": "Gladiatori nell'Arena",
 "icona": "🏟️",
 "posti": [
  "arma",
  "protezione",
  "belva",
  "protettore"
 ],
 "emergenze": {
  "ingresso": {
   "posto": "arma",
   "nome": "L'ingresso nell'arena",
   "e": "🏟️"
  },
  "campione": {
   "posto": "arma",
   "nome": "Il campione ti sfida",
   "e": "💪"
  },
  "leoni": {
   "posto": "protezione",
   "nome": "Entrano i leoni",
   "e": "🦁"
  },
  "navale": {
   "posto": "protezione",
   "nome": "La battaglia navale",
   "e": "🚣"
  },
  "bighe": {
   "posto": "belva",
   "nome": "La corsa delle bighe",
   "e": "🏇"
  },
  "sotterranei": {
   "posto": "belva",
   "nome": "La notte nei sotterranei",
   "e": "🌙"
  },
  "arsura": {
   "posto": "protettore",
   "nome": "Sotto il sole senz'acqua",
   "e": "☀️"
  },
  "pollice": {
   "posto": "protettore",
   "nome": "Il pollice dell'imperatore",
   "e": "👎"
  }
 },
 "primo": [
  "ingresso"
 ],
 "notte": [
  "campione",
  "sotterranei",
  "navale",
  "pollice"
 ],
 "giorno": [
  "leoni",
  "bighe",
  "arsura",
  "campione"
 ],
 "diNotte": true,
 "pesante": "",
 "cura": "sotterranei",
 "finale": "arma",
 "inc": {
  "arma": "arma",
  "comp": "belva"
 },
 "duello": {
  "tipo": "finalissima",
  "nome": "La finalissima",
  "e": "👑",
  "corsa": "protettore",
  "scaletta": "arma"
 },
 "testi": {
  "fasi": [
   "I prova",
   "II prova",
   "III prova",
   "IV prova",
   "V prova",
   "VI prova",
   "VII prova",
   "VIII prova",
   "IX prova",
   "X prova"
  ],
  "fasiDuello": "L'ultima prova",
  "faseIcona": "🏟️",
  "posto": {
   "arma": "⚔️ Arma",
   "protezione": "🛡️ Protezione",
   "belva": "🦁 Belva",
   "protettore": "👑 Protettore"
  },
  "spiega": {
   "ingresso": "Si aprono i cancelli e i gladiatori di casa vi vengono incontro: tocca alle armi.",
   "campione": "Il campione dell'arena vi sfida uno per uno: tocca alle armi.",
   "leoni": "Entrano i leoni: tocca alle protezioni.",
   "navale": "L'arena è allagata, battaglia navale: chi resta a galla? Tocca alle protezioni.",
   "bighe": "La corsa delle bighe: tocca alle belve che le tirano.",
   "sotterranei": "Notte nei sotterranei dell'arena: la belva vi rimette in forma.",
   "arsura": "Mezzogiorno, prova sotto il sole e acqua finita: tocca al protettore in tribuna.",
   "pollice": "L'imperatore alza il pollice o lo abbassa? Tocca al protettore in tribuna.",
   "finalissima": "Una corona sola: decidono il protettore e l'arma."
  },
  "ok": "✅ {n} resta nell'arena",
  "cura": "💚 {n} torna in forma",
  "male": "🧹 {n} va a pulire le stalle",
  "ferito": "🤕 Un acciacco per {n}",
  "scappa": "👋 La belva se ne va",
  "perde": {
   "arma": "❌ {n} senza più l'arma",
   "protezione": "❌ {n} senza protezione",
   "belva": "❌ {n} senza la belva",
   "protettore": "❌ {n} senza protettore"
  },
  "fuori": "🧹",
  "feritoIcona": "🤕",
  "vivi": [
   "⚔️",
   "nell'arena"
  ],
  "alba": "🌇 I Giochi sono finiti",
  "vince": "🏆 {n} è il campione dell'arena!",
  "att": "👀 Si fa notare: ",
  "coppia": "🤝 In squadra con ",
  "incontro": "⚔️ Sfida tra gladiatori",
  "allea": "🤝 Per una prova fanno squadra",
  "sale": "👑 La corona va a {n}",
  "senza": {
   "protettore": "Senza protettore",
   "arma": "A mani vuote"
  },
  "classifica": {
   "vince": "👑 Campione dell'arena",
   "terra": "🥈 A un passo dalla corona",
   "fuori": "🧹 Alle stalle · "
  },
  "chi": "🏟️ Chi resta in piedi?",
  "aCheSiamo": "🏟️ il racconto: chi resta in piedi?",
  "maledetta": "attira i leoni"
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
    "arma": 0.729,
    "rifugio": 1.1,
    "trasporto": 1.47,
    "compagno": 0.9,
    "potere": 0.679,
    "spalla": 1.081,
    "covo": 1.465,
    "identita": 1.016,
    "protezione": 1.318,
    "belva": 1.149,
    "protettore": 1.045
   },
   "medi": {
    "arma": 0.779,
    "rifugio": 1.3,
    "trasporto": 1.08,
    "compagno": 0.99,
    "potere": 0.836,
    "spalla": 1.082,
    "covo": 1.226,
    "identita": 1.096,
    "protezione": 1.26,
    "belva": 1.123,
    "protettore": 1.079
   },
   "tanti": {
    "arma": 0.768,
    "rifugio": 1.01,
    "trasporto": 1.25,
    "compagno": 0.9,
    "potere": 0.861,
    "spalla": 1.075,
    "covo": 1.186,
    "identita": 1.118,
    "protezione": 1.26,
    "belva": 1.107,
    "protettore": 1.105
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
window.SG_ASTA_MONDI.gladiatori.frasi = window.SG_ASTA_GLADIATORI;
