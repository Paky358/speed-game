/* =========================================================
   🤠 L'ASTA · GUERRA TRA BANDE NEL FAR WEST · il mondo e le frasi del racconto (25 dic 2026, il Cervello per il proprietario; bozze di un'altra chat).
   IN PROVA: lo vede solo IL PAPPONE (TEMI_IN_PROVA in js/games/asta.js). Lo stesso motore e lo stesso disegno dello zombie: qui il MONDO
   (SG_ASTA_MONDI.farwest) e le FRASI (SG_ASTA_FARWEST). Le carte: data/asta-farwest.js.
   LA STORIA: una miniera d'oro e troppe bande, da commedia. 🐎 il cavallo (l'arrivo in città, sempre per primo e di giorno, e la diligenza), 🤠 il socio (saloon = la cura,
   sceriffo), 🎯 il ferro del mestiere (duello a mezzogiorno, miniera), 🏚️ il covo (notte nel canyon, banda rivale). Nessuno muore: chi esce rinuncia all'oro.
   Le armi solo contro cose, niente alcol, niente popoli nativi. Nessun «finale» per carta: vale finale.alba. Le sorgenti e la guida: D:/SG-asta-prove/farwest (montaggio/unisci.js rifà questi due file).
   ========================================================= */
window.SG_ASTA_FARWEST = {
 "ogg": {
  "Purosangue Arabo": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città sul purosangue a passo di danza. Alle finestre si scostano tutte le tendine.",
     "Il purosangue di {A} sfila così lucido che il barbiere esce e ci si specchia i baffi."
    ],
    "perde": [
     "In città un allevatore offre a {A} un sacco di monete per il purosangue. Affare fatto, si va a piedi."
    ],
    "ferito": [
     "Il purosangue di {A} sente un applauso e si impenna. Si entra in città di sedere, sulla via principale."
    ]
   },
   "diligenza": {
    "ok": [
     "Il purosangue di {A} affianca la diligenza per avvisare che ha perso un baule: ricompensa in monete.",
     "Il purosangue di {A} si mette in posa davanti alla diligenza. Il cocchiere frena e paga per guardare."
    ],
    "perde": [
     "Dopo la diligenza il purosangue non si ferma più: {A} smonta al volo e lo vede sparire all'orizzonte."
    ],
    "ferito": [
     "Il purosangue scatta verso la diligenza così forte che {A} resta col torcicollo per tutta la corsa."
    ],
    "male": [
     "Il purosangue corre tanto che porta {A} fino in Messico. Lì si sta benone, e addio miniera."
    ]
   }
  },
  "Mustang Selvaggio": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il mustang di {A} irrompe in città sgroppando, e la banda resta in sella. La gente applaude dai balconi.",
     "Il mustang entra al galoppo e inchioda davanti al saloon. {A} scende come se l'avesse deciso."
    ],
    "perde": [
     "In città il mustang fiuta la prateria, salta lo steccato e se ne va mentre {A} fa ciao con la mano."
    ],
    "ferito": [
     "Il mustang di {A} entra in città all'indietro: l'insegna del sarto arriva dritta sulla nuca."
    ]
   },
   "diligenza": {
    "ok": [
     "Il mustang di {A} piomba sbuffando sulla strada: la diligenza sbanda e alla curva cade un sacchetto d'oro.",
     "Il cocchiere scommette che il mustang di {A} non regge il passo. Perde, e paga in monete d'oro."
    ],
    "perde": [
     "Vicino alla diligenza il mustang vede un branco libero e ci si unisce. {A} torna a piedi col cappello."
    ],
    "ferito": [
     "Il mustang sgroppa accanto alla diligenza e {A} vola sul baule dei bagagli. Schiena a quadretti."
    ],
    "male": [
     "Il mustang porta {A} dritto nel branco dei mustang: la banda ora fa vita da prateria, niente oro."
    ]
   }
  },
  "Giumenta Bianca": {
   "tag": "",
   "arrivo": {
    "ok": [
     "La giumenta bianca di {A} entra al passo, col sole alle spalle: il prete si toglie il cappello.",
     "Una bambina offre una margherita alla giumenta di {A}. In città ora la banda ha già un'amica."
    ],
    "perde": [
     "La giumenta bianca si incanta davanti allo stallone del fabbro. {A} la lascia lì, è amore."
    ],
    "ferito": [
     "La giumenta bianca si scrolla la polvere di dosso in piazza: {A} starnutisce fino al saloon."
    ]
   },
   "diligenza": {
    "ok": [
     "La giumenta bianca appare nella nebbia: il cocchiere pensa a un fantasma e lancia il sacco a {A}.",
     "La giumenta di {A} nitrisce gentile: il cocchiere si intenerisce e indica la scorciatoia per l'oro."
    ],
    "perde": [
     "Il cocchiere si innamora della giumenta di {A} e offre un sacco di monete per tenerla: affare fatto."
    ],
    "ferito": [
     "La giumenta frena di botto davanti al fango. {A} invece vola dentro e ne esce con le orecchie tappate."
    ],
    "male": [
     "La giumenta si ferma a farsi ammirare e non riparte più. {A} apre una stalla e lascia perdere l'oro."
    ]
   }
  },
  "Cavallo Ammaestrato": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} entra in città e fa l'inchino a ogni finestra. Piovono monetine e sorrisi.",
     "Il cavallo di {A} conta con lo zoccolo la gente in piazza: tutti vogliono conoscere la banda."
    ],
    "perde": [
     "Il direttore di un circo vede il cavallo di {A} contare con lo zoccolo e se lo porta via con un contratto."
    ],
    "ferito": [
     "Uno fischia e il cavallo ammaestrato si siede di colpo: {A} scivola giù dalla coda e batte il sedere."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} si finge zoppo per strada: i passeggeri fanno una colletta e la banda incassa.",
     "A un fischio il cavallo ammaestrato apre la porta della diligenza col muso e porge il sacco a {A}."
    ],
    "perde": [
     "La signora ricca sulla diligenza adora i numeri del cavallo e lo compra. {A} si tiene le monete."
    ],
    "ferito": [
     "Il cavallo sente la tromba del postiglione e balla il valzer: {A} ha il mal di mare per ore."
    ],
    "male": [
     "Il cavallo di {A} fa un numero così bello che i passeggeri vogliono il bis: la banda parte in tournée."
    ]
   }
  },
  "Puledra Velocissima": {
   "tag": "",
   "arrivo": {
    "ok": [
     "La puledra di {A} fa tre giri della città prima che qualcuno riesca a dire buongiorno.",
     "La puledra entra in città e raccoglie al volo il cappello del sindaco. {A} glielo restituisce."
    ],
    "perde": [
     "La puledra non riesce a rallentare in città: {A} salta giù e lei continua fino al mare."
    ],
    "ferito": [
     "La puledra di {A} inchioda davanti al saloon e la banda entra volando tra le porte, di testa."
    ]
   },
   "diligenza": {
    "ok": [
     "La puledra di {A} arriva al ponte prima della diligenza, e la banda incassa il pedaggio in monete.",
     "La puledra di {A} gira attorno alla diligenza: il cocchiere ha il capogiro e cede le redini alla banda."
    ],
    "perde": [
     "La puledra di {A} arriva alla stazione prima della diligenza: vince un premio e il capostazione la tiene."
    ],
    "ferito": [
     "La puledra corre così forte dietro la diligenza che a {A} si spalanca la bocca: mascella dolorante."
    ],
    "male": [
     "La puledra arriva prima della diligenza e {A} scopre che i corrieri pagano bene: cambia mestiere."
    ]
   }
  },
  "Cavallo che Salta gli Steccati": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} salta lo steccato del sindaco, il pozzo e la panca: ingresso da campionato.",
     "Il cavallo salta la fila davanti al panificio: {A} atterra primo e la fornaia regala una pagnotta."
    ],
    "perde": [
     "Il cavallo di {A} salta uno steccato, poi un altro, poi l'orizzonte. Nessuno lo vede più."
    ],
    "ferito": [
     "Il cavallo salta il carro del fieno, ma non l'insegna del barbiere. {A} la ricorda sulla fronte."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo salta sopra la diligenza in corsa e {A} afferra il sacco al volo. ¦ Senza toccare.",
     "Il cavallo di {A} taglia per i pascoli e arriva alla stazione prima della diligenza: premio in monete."
    ],
    "perde": [
     "Il cavallo di {A} salta nel recinto di una fattoria piena di carote e non vuole più uscire."
    ],
    "ferito": [
     "Il cavallo salta la diligenza e ricade sulla coda: {A} ha il sedere che pulsa a ogni passo."
    ],
    "male": [
     "Il cavallo salta la diligenza, poi il fiume, poi il confine. La banda di {A} resta di là, senza miniera."
    ]
   }
  },
  "Coppia di Cavalli Gemelli": {
   "tag": "",
   "arrivo": {
    "ok": [
     "I cavalli gemelli di {A} entrano al passo, identici: in città nessuno sa da che parte guardare.",
     "I due gemelli nitriscono insieme davanti alla banca: ne esce il direttore per stringere la mano a {A}."
    ],
    "perde": [
     "Un cocchiere cerca due cavalli uguali per le nozze: i gemelli di {A} partono con lui tra i confetti."
    ],
    "ferito": [
     "{A} monta un piede su ogni gemello per fare scena. I gemelli si allargano: spaccata dolorosa in piazza."
    ]
   },
   "diligenza": {
    "ok": [
     "I gemelli di {A} affiancano la diligenza: il cocchiere crede di vederci doppio e cede le redini.",
     "Un gemello distrae la diligenza davanti, l'altro porta {A} dietro, sul sacco. Lavoro di squadra."
    ],
    "perde": [
     "I gemelli di {A} si innamorano dei due cavalli della diligenza e partono in doppia coppia."
    ],
    "ferito": [
     "I gemelli passano ai due lati di un palo e {A}, in mezzo, non ci passa. Naso a patata."
    ],
    "male": [
     "I gemelli litigano su chi va avanti. {A} fa da paciere e apre una scuola di buone maniere. Niente oro."
    ]
   }
  },
  "Cavallo Appaloosa": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Un pittore ritrae l'appaloosa di {A} che entra in città: la gente fa la fila per vedere il quadro.",
     "I bambini contano le macchie dell'appaloosa di {A}: alla duecentesima sono già tifosi della banda."
    ],
    "perde": [
     "La maestra vuole l'appaloosa per insegnare a contare. {A} lo lascia a scuola, felice."
    ],
    "ferito": [
     "L'appaloosa si rotola in piazza per farsi macchie nuove, con {A} ancora in sella: schiena a pezzi."
    ]
   },
   "diligenza": {
    "ok": [
     "L'appaloosa si confonde con le rocce: la diligenza passa piano e {A} raccoglie un sacchetto caduto.",
     "Il cocchiere scende a contare le macchie dell'appaloosa di {A} e paga la banda per finire con calma."
    ],
    "perde": [
     "Sotto la pioggia le macchie vanno via: era tinto! L'appaloosa scappa per la vergogna, {A} ride."
    ],
    "ferito": [
     "L'appaloosa frena accanto alla diligenza e {A} finisce nel cesto delle uova: frittata nei capelli."
    ],
    "male": [
     "Un passeggero vuole l'appaloosa per la sua mostra: {A} va con lui a lucidare macchie e lascia l'oro."
    ]
   }
  },
  "Carro Coperto": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il carro coperto di {A} entra lento e si apre il telo: dentro c'è la banda che fa colazione.",
     "Dal carro coperto di {A} esce profumo di torta: in città si aprono finestre e porte."
    ],
    "perde": [
     "Il carro coperto si ferma in piazza e una famiglia ci va ad abitare. {A} prende il cappello e va."
    ],
    "ferito": [
     "Il carro coperto becca una buca in piazza e {A} sbatte contro l'arco di ferro del telo."
    ]
   },
   "diligenza": {
    "ok": [
     "Il carro di {A} perde una ruota in mezzo alla strada: il cocchiere aiuta e ci dimentica un sacchetto d'oro.",
     "Sul telo del carro c'è scritto «Limonata». La diligenza si ferma a bere e {A} fa gli affari."
    ],
    "perde": [
     "Il carro coperto di {A} perde le quattro ruote nell'inseguimento. Resta lì, comodo per i coyote."
    ],
    "ferito": [
     "Il carro sobbalza dietro la diligenza e la pentola della cucina finisce in testa a {A}."
    ],
    "male": [
     "Il carro arriva tre giorni dopo la diligenza. {A} si ferma nel primo prato e pianta patate, altro che oro."
    ]
   }
  },
  "Cammello del Deserto": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "{A} entra in città dall'alto del cammello: gli affacciati al primo piano salutano da pari a pari.",
     "Il cammello di {A} si scola l'abbeveratoio intero davanti al saloon. In città mai visto niente di simile."
    ],
    "perde": [
     "Il cammello di {A} guarda la città, fa una smorfia e torna nel deserto senza voltarsi."
    ],
    "ferito": [
     "Il cammello si inginocchia all'improvviso in piazza e {A} scende di faccia nella polvere."
    ]
   },
   "diligenza": {
    "ok": [
     "La diligenza resta a secco d'acqua. Il cammello di {A} passa calmo e la banda scambia borracce con oro.",
     "Il cocchiere vede il cammello di {A}, crede a un colpo di sole e lascia che guidi la banda per un tratto."
    ],
    "perde": [
     "Il cammello di {A} si innamora di un'oasi a metà strada, si siede e non si alza più per nessuno."
    ],
    "ferito": [
     "Il cammello corre dondolando dietro la diligenza e {A} scende col mal di mare in pieno deserto."
    ],
    "male": [
     "Il cammello sputa al cocchiere e se ne va lontano con {A} in groppa. All'oro non ci pensa più nessuno."
    ]
   }
  },
  "Palomino Dorato": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il palomino di {A} entra brillando al sole: alle finestre si riparano gli occhi per guardare meglio.",
     "Il gioielliere corre in strada a pesare il palomino di {A}: tutti credono che la banda sia già ricca."
    ],
    "perde": [
     "Un cercatore d'oro scambia il palomino per una pepita gigante e lo porta in banca. {A} non discute."
    ],
    "ferito": [
     "Il palomino luccica così forte che {A} non vede più niente e centra col naso il palo della posta."
    ]
   },
   "diligenza": {
    "ok": [
     "Il palomino di {A} riflette il sole: il cocchiere non vede più la strada e affida le redini alla banda.",
     "Il cocchiere scambia il palomino di {A} per la statua d'oro della contea e gli lascia un'offerta."
    ],
    "perde": [
     "Sulla diligenza c'è un banchiere che vuole il palomino: {A} lo cede per un bel gruzzolo."
    ],
    "ferito": [
     "Il palomino si butta nel fango a rinfrescarsi e {A} ci finisce sotto: raffreddore assicurato."
    ],
    "male": [
     "Il palomino di {A} attira tre fotografi: la banda fa il giro delle fiere e la miniera se la scorda."
    ]
   }
  },
  "Cavallo Andaluso": {
   "tag": "",
   "arrivo": {
    "ok": [
     "L'andaluso di {A} entra col passo di flamenco: in piazza parte il battito di mani a tempo.",
     "La criniera dell'andaluso di {A} vola al vento e tre signore sospirano dal balcone."
    ],
    "perde": [
     "Una ballerina di passaggio invita l'andaluso in tournée: {A} lo saluta con un inchino."
    ],
    "ferito": [
     "L'andaluso fa una piroetta in piazza e {A} vola nel carretto dei cavoli: sedere indolenzito."
    ]
   },
   "diligenza": {
    "ok": [
     "L'andaluso di {A} trotta con tale eleganza che il cocchiere applaude e lancia monete alla banda.",
     "L'andaluso di {A} taglia la strada a passo di danza: la diligenza frena e le cade un sacchetto d'oro."
    ],
    "perde": [
     "L'andaluso balla davanti alla diligenza e una compagnia di teatro lo porta via a {A}."
    ],
    "ferito": [
     "L'andaluso gira su se stesso accanto alle ruote della diligenza: a {A} gira ancora la testa."
    ],
    "male": [
     "L'andaluso fa un inchino così elegante che i passeggeri portano {A} a insegnare in città: addio miniera."
    ]
   }
  },
  "Cavallo dello Sceriffo": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città sul cavallo dello sceriffo: la gente si toglie il cappello e offre la merenda.",
     "Il cavallo dello sceriffo conosce ogni bottega e ferma {A} proprio davanti a quella dei dolci."
    ],
    "perde": [
     "In piazza il cavallo di {A} sente la voce dello sceriffo e corre da lui, lasciando la banda a piedi."
    ],
    "ferito": [
     "Il cavallo dello sceriffo si ferma di colpo a ogni manifesto: la sella lascia il segno a {A}."
    ]
   },
   "diligenza": {
    "ok": [
     "La diligenza vede il cavallo dello sceriffo, si ferma e consegna il sacco a {A} per «protezione».",
     "Sul cavallo dello sceriffo {A} alza una mano: il cocchiere pensa a un controllo e paga una multa."
    ],
    "perde": [
     "Il cavallo sente il fischio della legge, sbalza {A} e galoppa a casa dal suo vero padrone."
    ],
    "ferito": [
     "Il cavallo dello sceriffo si pianta davanti alla diligenza come a un controllo: {A} ci sbatte il mento."
    ],
    "male": [
     "Il cavallo dello sceriffo porta {A} in ufficio. Lo sceriffo offre un distintivo: addio banda."
    ]
   }
  },
  "Asino": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "L'asino di {A} entra in città e raglia così forte che tutti si affacciano: ora sanno chi è arrivato.",
     "L'asino di {A} si ferma davanti alla fornaia con gli occhi dolci: due pagnotte per la banda."
    ],
    "perde": [
     "L'asino di {A} trova in piazza un prato del sindaco e si rifiuta di muoversi. Resta lì."
    ],
    "ferito": [
     "L'asino si ferma di colpo in piazza: {A} vola sopra le orecchie, naso nella polvere."
    ]
   },
   "diligenza": {
    "ok": [
     "L'asino di {A} si pianta in mezzo alla strada e nessuno lo smuove: la diligenza paga per passare.",
     "Il cocchiere scommette di far spostare l'asino di {A}: ci prova un'ora, perde e paga."
    ],
    "perde": [
     "L'asino di {A} si innamora di una mula della diligenza e la segue fino a casa sua."
    ],
    "ferito": [
     "L'asino scalcia la ruota della diligenza e il contraccolpo manda {A} su un mucchio di sassi."
    ],
    "male": [
     "L'asino di {A} si siede davanti alla diligenza e non si alza per mesi: l'oro ormai è di altri."
    ]
   }
  },
  "Cavallo da Fattoria": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo da fattoria di {A} entra lento e robusto, col fieno in bocca: nessuno osa ridere.",
     "Il cavallo di {A} tira fuori dal fango il carro del sindaco: la città applaude l'ingresso."
    ],
    "perde": [
     "Un contadino riconosce il suo cavallo da fattoria e {A} glielo deve ridare per l'aratura."
    ],
    "ferito": [
     "Il cavallo di {A} si china di colpo sull'abbeveratoio: la banda scivola in acqua e si raffredda."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} afferra le briglie della diligenza e la trascina in fattoria, sacco compreso.",
     "La diligenza si impantana: il cavallo da fattoria la tira fuori e {A} chiede in cambio il sacco."
    ],
    "perde": [
     "Il cavallo di {A} vede il fienile alla stazione della diligenza e ci si trasferisce."
    ],
    "ferito": [
     "Il cavallo da fattoria trotta per la prima volta dietro la diligenza: {A} ha le ossa mescolate."
    ],
    "male": [
     "Il cavallo di {A} sente l'ora dell'aratura e torna nei campi: la banda resta a fare i contadini."
    ]
   }
  },
  "Cavallo Goloso di Carote": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} fa un inchino alla carota gigante della fiera e se la vince: che ingresso.",
     "L'ortolana lancia carote al cavallo di {A} per tutta la via: un corteo arancione."
    ],
    "perde": [
     "Il cavallo di {A} si infila nell'orto del convento e il priore decide di tenerselo."
    ],
    "ferito": [
     "Il cavallo goloso salta sul banco delle carote con {A} sopra: ginocchio viola."
    ]
   },
   "diligenza": {
    "ok": [
     "{A} lancia una carota in strada: il cavallo ci si ferma sopra, la diligenza frena e perde un sacchetto.",
     "Nella diligenza c'è un sacco di carote: il cavallo di {A} lo trova, e sotto c'è il sacco d'oro."
    ],
    "perde": [
     "Il cocchiere ha una carota gigante: il cavallo di {A} cambia padrone senza pensarci due volte."
    ],
    "ferito": [
     "Il cavallo goloso vede una carota nel fosso e inchioda: {A} atterra tra le ortiche."
    ],
    "male": [
     "Il cavallo di {A} corre dietro alle carote della diligenza fino all'Oceano. La miniera resta indietro."
    ]
   }
  },
  "Cavallo Timido": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo timido di {A} entra dietro un carro e si affaccia piano: la città intera fa «oooh».",
     "Il cavallo timido arrossisce ai complimenti: tutta la via principale si intenerisce per {A}."
    ],
    "perde": [
     "Il cavallo timido di {A} vede tanta gente alle finestre, si nasconde in un fienile e non esce più."
    ],
    "ferito": [
     "Il cavallo timido si copre il muso con la coda: {A} non vede niente e prende il palo."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo timido di {A} si nasconde tra le rocce: la diligenza passa piano e perde un sacchetto proprio lì.",
     "Il cavallo timido chiede scusa al cocchiere con uno sguardo: commosso, lui lascia il sacco a {A}."
    ],
    "perde": [
     "Il cavallo di {A} fa amicizia con un ronzino della diligenza, altrettanto timido, e se ne vanno."
    ],
    "ferito": [
     "Al primo urlo del cocchiere il cavallo timido si butta a terra, e {A} finisce con le gambe all'aria."
    ],
    "male": [
     "Il cavallo scappa fino a casa della nonna di {A}: lei non lascia più uscire la banda, addio oro."
    ]
   }
  },
  "Caprone": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "In sella al caprone {A} entra in città a balzi: la gente scommette sul prossimo salto.",
     "Il caprone di {A} sale sul tetto del saloon per ammirare la città. Ingresso dall'alto."
    ],
    "perde": [
     "Il caprone di {A} trova l'orto del sindaco, poi le sue pantofole, poi la sua casa. E lì resta."
    ],
    "ferito": [
     "Il caprone vede il panciotto rosso del banchiere, parte di testa e {A} vola sopra le corna."
    ]
   },
   "diligenza": {
    "ok": [
     "Il caprone di {A} dà una testata alla porta della diligenza: il sacco rotola fuori.",
     "Il caprone rosicchia le redini: il cocchiere resta fermo in strada e paga {A} per portarlo via."
    ],
    "perde": [
     "Il caprone si arrampica su una rupe e non vuole più scendere: {A} lo lascia a fare il re della montagna."
    ],
    "ferito": [
     "Il caprone si scorna con la ruota della diligenza e {A} fa un volo nel cactus."
    ],
    "male": [
     "Il caprone si mangia la mappa della miniera. {A} si rassegna e apre un caseificio."
    ]
   }
  },
  "Cavallo Preso a Noleggio": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo a noleggio conosce la strada: porta {A} dritto al miglior tavolo del saloon.",
     "{A} entra in città su un cavallo a ore e saluta come se l'avesse sempre avuto: ci credono tutti."
    ],
    "perde": [
     "Scade l'ora del noleggio: il cavallo fa dietrofront e torna alla stalla senza neanche salutare {A}."
    ],
    "ferito": [
     "Il cavallo a noleggio si ferma a ogni porta dove di solito fa sosta: {A} rimbalza sulla sella."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo sa l'orario della diligenza: {A} arriva prima e vende limonata ai passeggeri, affari d'oro.",
     "Il cavallo a noleggio frena alla solita fermata: è quella della diligenza, che si ferma davanti a {A}."
    ],
    "perde": [
     "A metà inseguimento scade il contratto: il cavallo lascia {A} per strada e torna a casa."
    ],
    "ferito": [
     "Il cavallo a noleggio corre per la prima volta, con la sella stretta: {A} cammina a gambe larghe."
    ],
    "male": [
     "Il noleggiatore chiede il conto in piazza: {A} paga lavando i cavalli e la miniera è un ricordo."
    ]
   }
  },
  "Carro del Fieno": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città in cima al carro del fieno, come su un trono di paglia.",
     "Il carro del fieno profuma tutta la via principale e tre cavalli seguono la banda di {A}."
    ],
    "perde": [
     "I cavalli del paese si divorano il carro del fieno di {A} fino alle ruote. ¦ Buon pranzo."
    ],
    "ferito": [
     "Dal carro {A} si tuffa nel fieno, ma sotto c'è un secchio: un bernoccolo a forma di secchio."
    ]
   },
   "diligenza": {
    "ok": [
     "Il carro rovescia tutto il fieno sulla strada: la diligenza ci affonda e {A} prende il sacco.",
     "Nascosta nel fieno, la banda di {A} si lascia superare e salta sulla diligenza da sotto il mucchio."
    ],
    "perde": [
     "I cavalli della diligenza si mangiano il carro del fieno per merenda. {A} scuote la paglia."
    ],
    "ferito": [
     "Il carro del fieno sobbalza dietro la diligenza: {A} starnutisce senza fermarsi per ore."
    ],
    "male": [
     "Nel fieno si sta così comodi che {A} si addormenta, e al risveglio l'oro l'ha preso un altro."
    ]
   }
  },
  "Carro dei Pompieri": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Con la campana a tutta forza il carro di {A} entra in città: mezza via si affaccia in pigiama.",
     "Con la pompa {A} lava la via principale in un colpo: la città applaude l'ingresso più pulito."
    ],
    "perde": [
     "Al primo camino che fuma i pompieri si riprendono il carro e a {A} lasciano solo un secchio."
    ],
    "ferito": [
     "Il carro inchioda alla fontana e la pompa schizza in faccia a {A}: raffreddore garantito."
    ]
   },
   "diligenza": {
    "ok": [
     "{A} apre la pompa sulla diligenza: il cocchiere si ferma fradicio e consegna il sacco.",
     "La diligenza sente la campana, pensa a un incendio e frena: {A} si prende il sacco «per salvarlo»."
    ],
    "perde": [
     "Il carro dei pompieri di {A} perde un pezzo a ogni buca: al fiume restano solo le ruote."
    ],
    "ferito": [
     "Il carro prende una buca dietro la diligenza e {A} suona la campana con la fronte: din don."
    ],
    "male": [
     "A metà inseguimento fuma un fienile: {A} spegne il fuoco e si arruola nei pompieri."
    ]
   }
  },
  "Cavallo che Va Solo Dritto": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo dritto di {A} entra dalla porta del municipio e ne esce dall'altra. Entrata da autorità.",
     "La via principale è tutta dritta: il cavallo di {A} fa l'ingresso più preciso mai visto."
    ],
    "perde": [
     "La via finisce, ma il cavallo dritto continua fino al deserto: {A} salta giù e gli fa ciao."
    ],
    "ferito": [
     "La via curva ma il cavallo no: {A} si trova il muro del barbiere dritto sul naso."
    ]
   },
   "diligenza": {
    "ok": [
     "La diligenza fa la curva, il cavallo di {A} taglia dritto, arriva prima e riscuote un premio.",
     "Il cavallo dritto di {A} non si scansa: la diligenza frena così forte che le vola giù un sacchetto."
    ],
    "perde": [
     "Il cavallo di {A} va dritto oltre la diligenza, il fiume e il monte. Nessuno sa dove si fermi."
    ],
    "ferito": [
     "Il cavallo dritto entra in un cespuglio di spine invece di girare: {A} ne esce a puntini."
    ],
    "male": [
     "Il cavallo di {A} tira dritto fino a Chicago. La banda si adatta: niente più miniera."
    ]
   }
  },
  "Cavallo Chiacchierone": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} nitrisce una storia a ogni finestra: in città sanno già tutto della banda.",
     "Il cavallo di {A} attacca bottone con quello del sindaco: la banda è invitata a pranzo."
    ],
    "perde": [
     "Il cavallo di {A} trova una giumenta che ascolta e non parla: resta con lei."
    ],
    "ferito": [
     "Il cavallo nitrisce tanto forte nelle orecchie che {A} ha un fischio per tutto il pomeriggio."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} attacca discorso coi cavalli: si fermano tutti e il cocchiere, rassegnato, offre monete.",
     "Il cavallo chiacchierone non smette di nitrire: il cocchiere, stremato, paga {A} per farlo tacere."
    ],
    "perde": [
     "I cavalli della diligenza invitano il chiacchierone di {A} a fare il quinto: accetta al volo."
    ],
    "ferito": [
     "Il cavallo racconta una storia e si ferma per il finale: {A} continua in volo oltre le orecchie."
    ],
    "male": [
     "Il cavallo di {A} attacca discorso con un mulo per tre giorni: l'oro se lo prende un altro. Addio miniera."
    ]
   }
  },
  "Cavallo a Dondolo": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città sul cavallo a dondolo, piano: la gente si commuove e tira fuori le foto di famiglia.",
     "Il cavallo a dondolo di {A} arriva al saloon: nessuno fa più il duro, tutti chiedono un giro."
    ],
    "perde": [
     "Un bimbo si siede sul cavallo a dondolo in piazza e non scende più: {A} glielo regala."
    ],
    "ferito": [
     "{A} dondola il cavallino con troppa foga e finisce a faccia avanti in mezzo alla via."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cocchiere scende a provare il cavallo a dondolo e {A} intanto guida la diligenza fino al bivio.",
     "Un bambino sulla diligenza vede il dondolo, piange per averlo: la mamma paga {A} in oro."
    ],
    "perde": [
     "La diligenza passa sul cavallo a dondolo e ne fa un tavolino: a {A} resta una gamba di legno in mano."
    ],
    "ferito": [
     "Il dondolo prende la discesa a tutto spiano e scarica {A} tra i rovi: graffi dappertutto."
    ],
    "male": [
     "Il cavallino dondola e {A} si addormenta in mezzo alla strada: al risveglio la miniera è di altri."
    ]
   }
  },
  "Costume da Cavallo per Due": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il costume da cavallo di {A} entra in città ballando: le zampe davanti vanno da un lato, dietro dall'altro.",
     "La gente dà lo zucchero al cavallo finto di {A}, e il muso ringrazia in perfetto italiano."
    ],
    "perde": [
     "Il cavallo di pezza di {A} si scuce in piazza e la sarta lo porta via per le tende."
    ],
    "ferito": [
     "Nel costume da cavallo il compagno di dietro starnutisce e {A} si tuffa nel fango: naso tappato."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo finto di {A} si accoda al tiro: nessuno conta le zampe, e da lì la banda arriva al baule.",
     "Il costume da cavallo di {A} saluta in mezzo alla strada: i passeggeri pagano per una foto."
    ],
    "perde": [
     "In corsa il cavallo di pezza di {A} si strappa in due e resta lì sulla strada. La banda va avanti."
    ],
    "ferito": [
     "Il costume si incastra tra le ruote della diligenza e {A} esce con le ossa sottosopra."
    ],
    "male": [
     "La diligenza prende il cavallo finto di {A} per vero e lo attacca al tiro: a Ovest, senza miniera."
    ]
   }
  },
  "Sella Senza Cavallo": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città con la sella sotto il braccio e la faccia di chi ha venduto mille cavalli.",
     "{A} mette la sella su una botte davanti al saloon e galoppa da fermo: la città è conquistata."
    ],
    "perde": [
     "Il sellaio riconosce la sua sella e la riporta in vetrina. {A} resta a mani vuote."
    ],
    "ferito": [
     "Senza cavallo {A} inciampa nella staffa che penzola e cade col mento sul gradino."
    ]
   },
   "diligenza": {
    "ok": [
     "{A} posa la sella in strada: il cocchiere scende a raccoglierla e un sacchetto cambia tasca.",
     "{A} lancia la sella davanti ai cavalli, che si fermano ad annusarla: c'è tutto il tempo per il baule."
    ],
    "perde": [
     "La sella vola sul tetto della diligenza e parte per Santa Fe sotto gli occhi di {A}."
    ],
    "ferito": [
     "Correndo con la sella in spalla dietro la diligenza, {A} ha la schiena a forma di sella."
    ],
    "male": [
     "{A} chiede un passaggio con la sella in spalla e finisce a lavorare in una stalla lontana."
    ]
   }
  },
  "Stallone Nero": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Lo stallone nero di {A} entra al tramonto sbuffando: in città cala un silenzio di rispetto.",
     "Lo stallone di {A} batte lo zoccolo davanti al saloon: i duri del posto offrono limonata."
    ],
    "perde": [
     "Lo stallone nero sente nitrire un branco oltre le colline e se ne va. {A} resta col cappello in mano."
    ],
    "ferito": [
     "Lo stallone di {A} si impenna davanti allo specchio del sarto, e la banda cade di schiena."
    ]
   },
   "diligenza": {
    "ok": [
     "Lo stallone nero di {A} sbuca dal buio: il cocchiere alza le mani e lascia il sacco sulla strada.",
     "Lo stallone di {A} affianca la diligenza e la guarda fisso: i cavalli, intimiditi, si fermano."
    ],
    "perde": [
     "Una cavalla della diligenza fa gli occhi dolci allo stallone: {A} saluta la coppia e va a piedi."
    ],
    "ferito": [
     "Lo stallone frena davanti alla diligenza così di colpo che {A} resta con la spalla in avaria."
    ],
    "male": [
     "Lo stallone parte al galoppo e non si ferma più: {A} scende in un altro territorio senza oro."
    ]
   }
  },
  "Cavallo da Corsa": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo da corsa di {A} fa la via principale in sei secondi netti e il barista prende le scommesse.",
     "Il cavallo da corsa di {A} entra col numero sul fianco e la coccarda: la città ci punta tutta."
    ],
    "perde": [
     "Un allibratore propone al cavallo di {A} un contratto da campione. Il cavallo firma con lo zoccolo e saluta."
    ],
    "ferito": [
     "Al fischio di un treno il cavallo da corsa scatta: {A} fa un volo di sedere sulla piazza."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo da corsa di {A} supera la diligenza, fa il giro d'onore e torna col sacco.",
     "La diligenza vede il cavallo di {A} arrivare come un fulmine e si ferma: meglio non gareggiare."
    ],
    "perde": [
     "Il cavallo da corsa taglia un traguardo immaginario e continua fino al mare. {A} va a piedi."
    ],
    "ferito": [
     "Il cavallo corre così veloce che a {A} le guance sbattono come lenzuola al vento."
    ],
    "male": [
     "Il cavallo di {A} vince la corsa della fiera: da oggi si gira di gara in gara, altro che miniera."
    ]
   }
  },
  "Cavallo del Generale": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo del generale entra col passo di parata: i vecchi soldati salutano {A} militarmente.",
     "Il cavallo di {A} sfila con le medaglie sulla sella: la fanfara del paese attacca una marcia."
    ],
    "perde": [
     "In piazza il generale riconosce il suo cavallo e se lo riprende: a {A} lascia un saluto militare."
    ],
    "ferito": [
     "Il cavallo del generale sente la tromba e carica il barbiere: {A} finisce nella schiuma."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo del generale si ferma sull'attenti in mezzo alla strada: la diligenza si arrende a {A}.",
     "Sul cavallo del generale {A} urla «Alt!»: il cocchiere scatta sull'attenti e porge il sacco."
    ],
    "perde": [
     "Il cavallo sente la fanfara del forte e torna al reggimento, sella e tutto: {A} prosegue a passo di marcia."
    ],
    "ferito": [
     "Il cavallo del generale marcia a tempo dietro la diligenza: {A} ha il sedere che batte il tamburo."
    ],
    "male": [
     "Il cavallo porta {A} dritto al forte: il colonnello arruola la banda intera, addio miniera."
    ]
   }
  },
  "Destriero da Torneo": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il destriero di {A} entra bardato di stoffe: sembra uscito da un libro di fiabe.",
     "Il destriero da torneo di {A} fa tintinnare l'armatura per la via: tutta la città si affaccia."
    ],
    "perde": [
     "Una fiera di cavalieri arriva in città: il destriero di {A} si arruola nello spettacolo."
    ],
    "ferito": [
     "Il destriero entra nel saloon come in un torneo: {A} batte la fronte sul lampadario."
    ]
   },
   "diligenza": {
    "ok": [
     "Il destriero di {A} carica la diligenza con tanta nobiltà che il cocchiere si inginocchia e paga.",
     "Il destriero infila la lancia del torneo nella maniglia del sacco e lo porta via a {A}."
    ],
    "perde": [
     "Il destriero di {A} si impiglia nel telone della diligenza e parte insieme a lei."
    ],
    "ferito": [
     "Il destriero corre con l'armatura addosso: a {A} fischiano le orecchie per tutto il clangore."
    ],
    "male": [
     "Il destriero trova un castello di cartone al circo: {A} ci resta a fare il cavaliere in scena."
    ]
   }
  },
  "Cavallo del Pony Express": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo del Pony Express entra di volata con la posta: tutta la città corre incontro a {A}.",
     "Il cavallo di {A} consegna una lettera al sindaco al primo colpo: la banda diventa di casa."
    ],
    "perde": [
     "Il capo dell'ufficio postale riconosce il cavallo e lo riporta in servizio. {A} resta col timbro."
    ],
    "ferito": [
     "Il cavallo si ferma a ogni porta per consegnare: {A} finisce con le gambe all'aria venti volte."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo del Pony Express raggiunge la diligenza con un finto telegramma: {A} incassa il sacco.",
     "Il cavallo di {A} supera la diligenza per consegnare un pacco, e il pacco è il sacco d'oro."
    ],
    "perde": [
     "Il cavallo delle poste non sa fermarsi e porta la lettera fino in California, senza {A}."
    ],
    "ferito": [
     "Il cavallo vola tra i sassi dietro la diligenza e {A} atterra nella buca delle lettere."
    ],
    "male": [
     "Il cavallo convince {A} che la posta è la vera vocazione: la banda fa i portalettere."
    ]
   }
  },
  "Diligenza a Sei Cavalli": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "La diligenza a sei cavalli di {A} entra con le trombe: la città crede che sia arrivato il governatore.",
     "{A} scende dalla diligenza col cappello in mano e il sindaco, ingannato, gli offre la suite."
    ],
    "perde": [
     "La compagnia dei trasporti riconosce la sua diligenza e se la riprende: a {A} resta il biglietto timbrato."
    ],
    "ferito": [
     "La diligenza curva troppo stretta in piazza e {A} rotola giù dal tetto sul marciapiede."
    ]
   },
   "diligenza": {
    "ok": [
     "La diligenza di {A} affianca quella dell'oro e il sacco passa da un tetto all'altro.",
     "Il cocchiere dell'oro crede che la diligenza di {A} sia la coincidenza e le passa il sacco."
    ],
    "perde": [
     "Le due diligenze si agganciano in corsa: la diligenza di {A} se ne va con la sua gemella."
    ],
    "ferito": [
     "Le ruote delle due diligenze si toccano e {A} balla dentro come un sacco di noci."
    ],
    "male": [
     "La diligenza di {A} ha tanti passeggeri che la banda diventa compagnia di trasporti. Oro addio."
    ]
   }
  },
  "Bisonte Domato": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il bisonte di {A} entra in città e scuote la testa: in strada si aprono porte e sguardi stupiti.",
     "Il bisonte di {A} annusa la fornaia, che per il rispetto gli regala tre focacce. Grande arrivo."
    ],
    "perde": [
     "Il bisonte di {A} sente odore di prateria, sfonda lo steccato e torna alla sua mandria."
    ],
    "ferito": [
     "Il bisonte si gratta contro il lampione con {A} sopra: un fianco scorticato fino all'orecchio."
    ]
   },
   "diligenza": {
    "ok": [
     "Il bisonte di {A} si sdraia in mezzo alla strada: la diligenza frena e il sacco è già a terra.",
     "Il bisonte soffia sui cavalli della diligenza, che si fermano tremando: {A} si serve con comodo."
    ],
    "perde": [
     "Il bisonte si addormenta accanto alla diligenza e nessuno lo sveglia più. {A} va a piedi."
    ],
    "ferito": [
     "Il bisonte scarta davanti alla diligenza e {A} fa un salto da quattro metri in un cespuglio."
    ],
    "male": [
     "Il bisonte di {A} carica la diligenza, poi il saloon: lo sceriffo mette la banda a lavorare i campi."
    ]
   }
  },
  "Cavallo della Cavalleria": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo della cavalleria di {A} entra in fila perfetta: la città lo crede un intero reggimento.",
     "Il cavallo di {A} fa dietrofront al primo «Alt!» e il barbiere, ex sergente, offre il taglio gratis."
    ],
    "perde": [
     "In piazza passa un reggimento: il cavallo di {A} si accoda in fila e marcia via."
    ],
    "ferito": [
     "Il cavallo sente la tromba del panettiere e parte alla carica: {A} finisce tra le pagnotte."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} carica la diligenza a squadrone: il cocchiere consegna il sacco senza fiatare.",
     "Il cavallo della cavalleria si mette sull'attenti in mezzo alla strada: il cocchiere paga a {A} il pedaggio."
    ],
    "perde": [
     "Il cavallo di {A} scambia la diligenza per il convoglio da scortare e se ne va al suo fianco."
    ],
    "ferito": [
     "La carica è perfetta, la frenata no: {A} vola sul baule della diligenza e si ammacca le costole."
    ],
    "male": [
     "Il cavallo riporta la banda di {A} al forte: a lavare marmitte fino alla pensione."
    ]
   }
  },
  "Toro da Rodeo": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il toro da rodeo di {A} entra muggendo e saltando: in città si grida dal tifo sui balconi.",
     "Il toro di {A} inchioda davanti al saloon con una riverenza: il padrone del locale offre il pranzo."
    ],
    "perde": [
     "Il toro di {A} vede il drappo rosso della sarta, ci corre dietro e sparisce nel retrobottega."
    ],
    "ferito": [
     "Il toro dà una sgroppata in mezzo alla piazza e {A} vola sul tetto del forno."
    ]
   },
   "diligenza": {
    "ok": [
     "Il toro di {A} pesta lo zoccolo davanti ai cavalli: la diligenza si ferma, il sacco cade.",
     "Il toro incorna il portellone della diligenza e il sacco salta fuori dritto in mano a {A}."
    ],
    "perde": [
     "Il toro si innamora della mucca dipinta sulla diligenza e la segue: {A} non ha cuore di fermarlo."
    ],
    "ferito": [
     "Il toro sgroppa dietro la diligenza e {A} ha l'osso sacro che fa toc toc."
    ],
    "male": [
     "Il toro di {A} si dà al rodeo di professione: la banda lo segue di fiera in fiera, addio oro."
    ]
   }
  },
  "Cavallo da Tiro Gigante": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo gigante di {A} entra in città e la banda saluta chi sta alle finestre del primo piano.",
     "Il cavallo di {A} sposta il carro del fornaio che blocca la via: la città esce a ringraziare."
    ],
    "perde": [
     "Il cavallo gigante trova un mulino che cerca un aiutante con la sua forza. {A} lo lascia lì."
    ],
    "ferito": [
     "Il cavallo gigante passa sotto l'insegna del saloon, ma la testa di {A} no."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo gigante di {A} afferra le redini coi denti e la diligenza si ferma di colpo.",
     "Il cavallo di {A} appoggia il petto contro la diligenza: non si muove di un centimetro. Il sacco scende."
    ],
    "perde": [
     "Il cocchiere vede il gigante, lo assume al posto di sei cavalli e {A} resta a piedi."
    ],
    "ferito": [
     "Il cavallo gigante galoppa per la prima volta: a {A} tremano le ginocchia fino a notte."
    ],
    "male": [
     "Il cavallo gigante di {A} trascina la diligenza fino a una fattoria: la banda fa il trasportatore."
    ]
   }
  },
  "Cavallo che Capisce Tutto": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} capisce al volo «vai piano» e fa l'ingresso più dignitoso della contea.",
     "Il cavallo di {A} indica col muso la locanda migliore: la banda ha già il pranzo caldo."
    ],
    "perde": [
     "Il cavallo di {A} sente lo sceriffo parlare di un posto da aiutante e va al colloquio."
    ],
    "ferito": [
     "Il cavallo capisce male «giù» e si sdraia in piazza, con {A} ancora sopra."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} capisce il piano al primo colpo: aspetta la diligenza al bivio giusto.",
     "Il cavallo ascolta il cocchiere dire dov'è il sacco e ci conduce {A} dritto, senza sbagliare."
    ],
    "perde": [
     "Il cavallo di {A} ascolta le promesse del cocchiere: stalla nuova e fieno. Va con lui."
    ],
    "ferito": [
     "Il cavallo capisce «salta» e salta: {A} no, e resta sulla strada con il mento ammaccato."
    ],
    "male": [
     "Il cavallo dice di no a un furto: si siede. {A} ci ripensa, apre un orto e lascia la miniera."
    ]
   }
  },
  "Cavallo da Rodeo": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo da rodeo di {A} fa dieci salti in piazza e la banda resta in sella: che campioni.",
     "Il cavallo di {A} scalcia in aria a tempo di musica: dalle finestre piovono fazzoletti."
    ],
    "perde": [
     "Il cavallo da rodeo vince la gara del paese e diventa una stella: a {A} regala una foto con lo zoccolo."
    ],
    "ferito": [
     "Il cavallo di {A} ringrazia il pubblico con una sgroppata: la banda atterra sul tetto della forgia."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} salta accanto alla diligenza come in gara e il sacco finisce nel cappello.",
     "Il cavallo da rodeo scalcia il baule: il sacco salta in aria e {A} lo prende al volo."
    ],
    "perde": [
     "Il cavallo di {A} sgroppa fin dentro la diligenza, si accomoda sul sedile e parte."
    ],
    "ferito": [
     "Il cavallo da rodeo sgroppa vicino alla diligenza: {A} ha il collo che fa crac."
    ],
    "male": [
     "Il cavallo di {A} si fa un nome al rodeo: la banda viaggia di paese in paese, senza oro."
    ]
   }
  },
  "Cavallo coi Ferri d'Argento": {
   "tag": "",
   "arrivo": {
    "ok": [
     "I ferri d'argento del cavallo di {A} fanno din don sul selciato: la città li prende per campanellini.",
     "Il cavallo di {A} lascia impronte lucenti fino al saloon: il barista offre il tavolo dei signori."
    ],
    "perde": [
     "Il gioielliere compra il cavallo coi ferri d'argento per la sua vetrina. {A} intasca e va."
    ],
    "ferito": [
     "I ferri d'argento scivolano sulle pietre lisce, il cavallo frena tardi e {A} finisce nel pozzo vuoto."
    ]
   },
   "diligenza": {
    "ok": [
     "Il sole sui ferri d'argento acceca il cocchiere: la diligenza si ferma e {A} prende il sacco.",
     "Il cocchiere scambia i ferri del cavallo di {A} per un tesoro e offre il sacco in cambio di uno."
    ],
    "perde": [
     "Un passeggero vuole i ferri d'argento e compra il cavallo intero: {A} incassa e va a piedi."
    ],
    "ferito": [
     "Sulle pietre i ferri fanno scintille e {A} ha il fondo dei pantaloni affumicato."
    ],
    "male": [
     "I ferri d'argento si staccano tutti e {A}, per ripagarli, va a lavorare dal maniscalco."
    ]
   }
  },
  "Cavalla di Montagna": {
   "tag": "",
   "arrivo": {
    "ok": [
     "La cavalla di montagna di {A} scende dalla collina per i sassi più stretti: ingresso da acrobati.",
     "La cavalla di {A} sale la scalinata del municipio e sul pianerottolo si inchina."
    ],
    "perde": [
     "La cavalla vede le cime in lontananza e torna lassù per conto suo. {A} la saluta."
    ],
    "ferito": [
     "La cavalla scambia i gradini della chiesa per un sentiero: {A} scivola fino in fondo."
    ]
   },
   "diligenza": {
    "ok": [
     "La cavalla di {A} scende dalla rupe davanti alla diligenza e la blocca al passo stretto.",
     "La cavalla di montagna taglia per la mulattiera: {A} aspetta la diligenza dietro la curva."
    ],
    "perde": [
     "La cavalla sale su un picco per vedere meglio la diligenza e lassù si trova bene: {A} riparte a piedi."
    ],
    "ferito": [
     "La cavalla salta un burrone, {A} chiude gli occhi e sbatte il mento sulla criniera."
    ],
    "male": [
     "La cavalla porta {A} fino a una baita in alta quota: aria buona, formaggio, niente miniera."
    ]
   }
  },
  "Mulo da Soma": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il mulo di {A} entra carico di pentole che tintinnano: tutta la via esce a vedere cosa si vende.",
     "Il mulo di {A} si ferma al pozzo e porta l'acqua a una nonnina: la banda è subito benvoluta."
    ],
    "perde": [
     "Il mulo di {A} trova un mercante che promette carichi leggeri e va con lui."
    ],
    "ferito": [
     "Il mulo di {A} si siede a metà della via: la banda scivola giù insieme alle valigie."
    ]
   },
   "diligenza": {
    "ok": [
     "Il mulo si mette in mezzo alla strada e non si sposta: la diligenza paga e {A} ringrazia.",
     "Il mulo di {A} carica il sacco come un bagaglio qualunque e nessuno si accorge di niente."
    ],
    "perde": [
     "Il mulo di {A} si attacca al retro della diligenza per non portare pesi. Partito."
    ],
    "ferito": [
     "Il mulo scalcia la diligenza, e la diligenza gli risponde: {A} ha il ginocchio come un melone."
    ],
    "male": [
     "Il mulo di {A} si siede ad aspettare la diligenza del mese prossimo: la banda si stufa e va a casa."
    ]
   }
  },
  "Pony": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il pony di {A} trotta piccolo piccolo sulla via: tutta la città si scioglie in un «ooh».",
     "Il pony di {A} entra con la criniera a treccine: la sarta chiede il modello e offre il tè."
    ],
    "perde": [
     "Una bambina chiede il pony di {A} per il compleanno: affare fatto, con una fetta di torta."
    ],
    "ferito": [
     "Le gambe di {A} sono troppo lunghe per il pony: si entra in città trascinando i piedi."
    ]
   },
   "diligenza": {
    "ok": [
     "Il pony di {A} passa sotto le pance dei cavalli e sfila il sacco dal gradino.",
     "Il pony fa gli occhi dolci: la signora sulla diligenza fa fermare tutto e {A} sale a bordo."
    ],
    "perde": [
     "Una signora della diligenza adora il pony e lo porta a San Francisco: a {A} promette una lettera al mese."
    ],
    "ferito": [
     "Il pony trotta a mille passi al secondo dietro la diligenza: {A} rimbalza come un uovo."
    ],
    "male": [
     "Il pony si stanca a metà strada: {A} lo porta a spalle fino a casa e non torna più."
    ]
   }
  },
  "Mucca": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "La mucca di {A} entra in città muggendo: il latte fresco conquista tutte le finestre.",
     "La mucca di {A} ha un campanaccio come una chiesa: la via si ferma ad ammirare."
    ],
    "perde": [
     "La mucca di {A} trova il prato del parroco, ci si sdraia e da lì non si muove."
    ],
    "ferito": [
     "La mucca si gratta la testa sul palo dell'insegna e {A} si becca il cartello sul cranio."
    ]
   },
   "diligenza": {
    "ok": [
     "La mucca di {A} si sdraia sulla strada: il cocchiere scende a spingerla e lascia il baule incustodito.",
     "La mucca muggisce nel finestrino, i passeggeri scendono spaventati e {A} sale a servirsi."
    ],
    "perde": [
     "La mucca di {A} segue il tetto di paglia della diligenza, masticando, e non torna mai più indietro."
    ],
    "ferito": [
     "La mucca corre come può dietro la diligenza: {A} ha lo stomaco sottosopra e un po' di nausea."
    ],
    "male": [
     "La mucca di {A} dà tanto latte che la banda fa la latteria: chi ha più voglia di oro?"
    ]
   }
  },
  "Cavallo in Pensione": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo in pensione di {A} entra lento e saluta i vecchi amici: mezza città lo riconosce.",
     "Il vecchio cavallo di {A} sa dove stavano le carote trent'anni fa: la banda fa un figurone."
    ],
    "perde": [
     "In piazza il cavallo ritrova il suo vecchio fabbro e saluta {A}: adesso vive con lui."
    ],
    "ferito": [
     "Il cavallo in pensione decide di riposare a metà via: {A} scende di faccia."
    ]
   },
   "diligenza": {
    "ok": [
     "Il vecchio cavallo di {A} conosce la scorciatoia dei suoi tempi: arriva primo e vince la scommessa.",
     "Il cocchiere riconosce il cavallo in pensione, si commuove e regala a {A} un sacchetto."
    ],
    "perde": [
     "Il cavallo di {A} riconosce la diligenza dove ha lavorato e torna al tiro per nostalgia."
    ],
    "ferito": [
     "Il cavallo parte al galoppo dei bei tempi e si ferma di botto: {A} continua in volo fino a un cespuglio."
    ],
    "male": [
     "Il cavallo vuole un pisolino sotto un pino: {A} aspetta fino a primavera, e la miniera è già presa."
    ]
   }
  },
  "Cavallo che Starnutisce": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} starnutisce nel fieno e riempie la via di pagliuzze: sembra carnevale.",
     "Il cavallo di {A} starnutisce e spegne tutte le candele del saloon: la città lo considera un prodigio."
    ],
    "perde": [
     "Il veterinario del paese vuole studiare gli starnuti e si tiene il cavallo di {A}."
    ],
    "ferito": [
     "Il cavallo starnutisce a tradimento in piazza e {A} atterra sul banco del fruttivendolo."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} starnutisce in faccia al cocchiere, che mentre si pulisce perde un sacchetto.",
     "Lo starnuto del cavallo di {A} fa impennare il tiro: dal tetto della diligenza vola giù il sacco."
    ],
    "perde": [
     "Il cavallo starnutisce così forte che vola nel fiume e nuota via, lasciando {A} sulla riva."
    ],
    "ferito": [
     "A ogni starnuto il cavallo sobbalza dietro la diligenza: {A} ha la schiena a zig zag."
    ],
    "male": [
     "Il cavallo di {A} attacca il raffreddore a tutta la banda: a letto finché l'oro è andato."
    ]
   }
  },
  "Cavallo Ballerino": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} entra ballando la quadriglia: il barbiere lascia il cliente a metà per seguirlo.",
     "Il cavallo di {A} balla il valzer preferito del sindaco, che si commuove e invita la banda a cena."
    ],
    "perde": [
     "Una compagnia di varietà scrittura il cavallo di {A} e se lo porta via in mezzo ai lustrini."
    ],
    "ferito": [
     "Il cavallo fa una giravolta in piazza e {A} gira come una trottola fino al pozzo."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} balla davanti al tiro: i cavalli lo imitano e la diligenza sobbalza, perdendo il carico.",
     "Il cocchiere batte il tempo per il cavallo di {A}, lascia le redini e il sacco cambia mano."
    ],
    "perde": [
     "Il cavallo di {A} sale sul tetto della diligenza per il suo numero, e la corsa se lo porta via."
    ],
    "ferito": [
     "Il cavallo parte a tre quarti, poi a valzer: {A} ha il passo storto per tutto il pomeriggio."
    ],
    "male": [
     "Il cavallo di {A} apre una scuola di ballo, la banda si iscrive al corso e la miniera la scorda."
    ]
   }
  },
  "Cavallo del Dottore": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo del dottore entra di passo svelto: la gente fa largo a {A}, pensa a un'urgenza.",
     "Il cavallo di {A} si ferma davanti a chi ha il mal di testa: arriva una torta di riconoscenza."
    ],
    "perde": [
     "Il dottore esce dal saloon, riconosce il suo cavallo e fa scendere {A} su due piedi."
    ],
    "ferito": [
     "Il cavallo sente una tosse, parte verso la casa del malato e {A} resta col sedere a terra."
    ]
   },
   "diligenza": {
    "ok": [
     "{A} arriva sul cavallo del dottore: il cocchiere pensa a un'urgenza, frena e perde il sacco.",
     "La diligenza vede il cavallo del dottore e offre a {A} un sacchetto per curare i passeggeri."
    ],
    "perde": [
     "Un passeggero starnutisce sulla diligenza: il cavallo del dottore lo segue e lascia {A} in strada."
    ],
    "ferito": [
     "Il cavallo scatta per una chiamata urgente e {A} fa un volo nel calderone della lisciva."
    ],
    "male": [
     "Il cavallo porta {A} di casa in casa per le visite: la banda si mette a fare gli infermieri."
    ]
   }
  },
  "Calesse della Domenica": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il calesse di {A} entra col parasole aperto: la città crede che sia domenica e si veste a festa.",
     "Nel calesse di {A} c'è un cestino di dolci: la vecchietta del balcone decide di fare il tifo."
    ],
    "perde": [
     "Il reverendo chiede il calesse per il suo giro domenicale. {A} non sa dire di no."
    ],
    "ferito": [
     "Il calesse sobbalza sui ciottoli e {A} finisce col naso nel parasole chiuso."
    ]
   },
   "diligenza": {
    "ok": [
     "Dal calesse {A} offre limonata al cocchiere, che scende a berla e lascia il baule incustodito.",
     "Il calesse di {A} si affianca con tale garbo che i passeggeri offrono una mancia in monete d'oro."
    ],
    "perde": [
     "Il calesse perde una ruota dietro la diligenza e rotola nel fosso: {A} ne salva solo il parasole."
    ],
    "ferito": [
     "In corsa il calesse rovescia il cestino sulla testa di {A}: ciuffo alla marmellata."
    ],
    "male": [
     "Il calesse è troppo comodo: {A} si mette a fare gite domenicali per turisti e lascia l'oro."
    ]
   }
  },
  "Cavallo Dormiglione": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} entra dormendo in piedi e la città, per non svegliarlo, parla sottovoce.",
     "Il cavallo sbadiglia in piazza e tutta la via sbadiglia: {A} passa senza che nessuno protesti."
    ],
    "perde": [
     "Il cavallo trova il fienile più morbido del paese e lì si addormenta. {A} non lo sveglia."
    ],
    "ferito": [
     "Il cavallo si addormenta di colpo al passo e {A} scivola giù dal collo sul selciato."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} si addormenta di traverso: la diligenza non passa e il sacco si prende con calma.",
     "Il cavallo di {A} russa così forte che il cocchiere pensa a un tuono e corre al riparo senza il sacco."
    ],
    "perde": [
     "Il cavallo si addormenta nel retro della diligenza e parte con lei, mentre {A} chiama invano."
    ],
    "ferito": [
     "Il cavallo si sveglia di soprassalto e {A} fa un volo altissimo: atterra di schiena."
    ],
    "male": [
     "Il cavallo dorme per un mese e {A} gli fa la guardia: intanto la miniera la prende un altro."
    ]
   }
  },
  "Zebra": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "La zebra di {A} entra in città a strisce: nessuno l'ha mai vista e la gente fa la fila.",
     "La zebra di {A} si ferma davanti al sarto, che vuole la stessa stoffa e regala un gilè alla banda."
    ],
    "perde": [
     "Il direttore del circo offre un contratto alla zebra di {A}, che firma con lo zoccolo."
    ],
    "ferito": [
     "La zebra si confonde con la staccionata a strisce, e {A} centra il palo col naso."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cocchiere vede la zebra, si stropiccia gli occhi e molla le redini: la banda di {A} sale sul tetto.",
     "La zebra di {A} si confonde con le ombre dello steccato: quando si vede, il sacco è già sparito."
    ],
    "perde": [
     "La zebra segue sulla diligenza una signora col vestito a righe, piantando in asso {A}."
    ],
    "ferito": [
     "La zebra scarta a destra e a sinistra: {A} ha il mal di mare a strisce."
    ],
    "male": [
     "La zebra di {A} diventa un'attrazione: la banda la porta nelle fiere e saluta la miniera."
    ]
   }
  },
  "Cavallo Vanitoso": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} entra di profilo per farsi ammirare: tre pittori afferrano i pennelli.",
     "Il cavallo di {A} sbatte le ciglia alle finestre: la città intera lancia fiori."
    ],
    "perde": [
     "Il cavallo si vede nello specchio del barbiere, si innamora di sé e {A} non riesce più a portarlo via."
    ],
    "ferito": [
     "Il cavallo si ferma per specchiarsi nell'abbeveratoio e {A} continua oltre, dentro l'acqua."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} si mette in posa davanti alla diligenza: tutti scendono a ritrarlo, baule incustodito.",
     "Una signora della diligenza vuole un ricciolo del cavallo di {A} e paga in monete d'oro."
    ],
    "perde": [
     "Un passeggero promette al cavallo di {A} un ritratto a olio a New York: partono insieme."
    ],
    "ferito": [
     "Il cavallo scarta il fango per non sporcarsi e {A} ci finisce dentro: calze inzuppate."
    ],
    "male": [
     "Il cavallo di {A} non corre per non spettinarsi: la banda aspetta, poi apre un salone."
    ]
   }
  },
  "Cavallo con la Frangetta": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} entra con la frangetta fresca: le signore vogliono lo stesso taglio.",
     "La frangetta del cavallo di {A} ondeggia al vento e il barbiere esce a prendere nota."
    ],
    "perde": [
     "Il parrucchiere del paese si tiene il cavallo di {A} come modello da vetrina."
    ],
    "ferito": [
     "Il cavallo non vede con la frangetta sugli occhi: {A} sbatte nel carro del fabbro."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} scuote la frangetta: il cocchiere chiede il segreto e paga per saperlo.",
     "Il cavallo di {A}, con la frangetta sugli occhi, taglia la strada: la diligenza frena e perde un sacco."
    ],
    "perde": [
     "Il cavallo con la frangetta segue il profumo di una sarta in viaggio e lascia {A} sulla strada."
    ],
    "ferito": [
     "Il cavallo di {A} ha la frangetta negli occhi e prende la diligenza di lato: gomito in fiamme."
    ],
    "male": [
     "Il cavallo si perde, frangetta e tutto, e porta {A} in un salone di bellezza: la banda ci resta."
    ]
   }
  },
  "Cavallo del Mugnaio": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} entra bianco di farina: la città lo prende per un fantasma gentile.",
     "Il cavallo di {A} scuote il sacco: una nuvola di farina e poi una fila di signore con la torta."
    ],
    "perde": [
     "Il mugnaio passa di lì, riconosce il cavallo e lo riporta al mulino, con tante scuse a {A}."
    ],
    "ferito": [
     "Il cavallo starnutisce farina in pieno viso a {A}: gli occhi bruciano fino a sera."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} alza una nuvola di farina: il cocchiere scende a tossire e perde un sacchetto.",
     "Il cocchiere vede un cavallo tutto bianco, urla al fantasma e getta il sacco a {A}."
    ],
    "perde": [
     "Il cavallo di {A} gira in tondo come alla macina, intorno alla diligenza, e lei se lo porta via."
    ],
    "ferito": [
     "Il cavallo del mulino gira in tondo per abitudine e {A} ha il mal di testa a girandola."
    ],
    "male": [
     "Il cavallo di {A} va dritto al mulino all'ora di lavoro: la banda finisce a macinare grano."
    ]
   }
  },
  "Cavallo del Cognato": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} entra impettito: in città credono che la banda abbia un mucchio di soldi.",
     "Il cavallo di {A} conosce tutti per nome, e le porte si aprono come a casa."
    ],
    "perde": [
     "Il cognato arriva in piazza, rivuole il suo cavallo e fa scendere {A} davanti a tutti."
    ],
    "ferito": [
     "Il cavallo del cognato si mangia il cappello di {A}, con dentro un bel ciuffo di capelli."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cocchiere deve soldi al cognato: vede il suo cavallo, salda il conto a {A} e scappa.",
     "Il cavallo di {A} va per conto suo, ma prende la scorciatoia giusta: premio a chi arriva primo."
    ],
    "perde": [
     "Alla prima curva il cavallo se ne torna dal cognato, e a {A} restano le briglie in mano."
    ],
    "ferito": [
     "Il cavallo del cognato dà un calcio al nulla e {A} vola di lato nelle ortiche."
    ],
    "male": [
     "Il cognato viene a riprenderlo col conto in mano: {A} lavora nella sua fattoria per un anno."
    ]
   }
  },
  "Scopa con la Testa di Cavallo": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città a cavallo di una scopa con la testa di cavallo, serio: nessuno ha il coraggio di ridere.",
     "La scopa di {A} spazza la via mentre avanza: la città ringrazia per le pulizie."
    ],
    "perde": [
     "La vecchia del negozio si riprende la scopa e spazza fuori {A}: la banda va a piedi."
    ],
    "ferito": [
     "Il manico della scopa si incastra tra le assi del marciapiede e {A} prosegue in volo: naso sbucciato."
    ]
   },
   "diligenza": {
    "ok": [
     "{A} spazza la strada con tanta foga che il cocchiere non vede più niente, si ferma e lascia giù un sacchetto.",
     "La scopa di {A} infila il manico nella maniglia del sacco e lo tira giù dal tetto."
    ],
    "perde": [
     "{A} infila la scopa tra i raggi per fermare la diligenza: la ruota gira ancora, la scopa è in briciole."
    ],
    "ferito": [
     "{A} galoppa sulla scopa dietro la diligenza per un'ora: le cosce ora hanno i puntini di saggina."
    ],
    "male": [
     "La scopa è troppo utile: {A} si mette a fare le pulizie in città e della miniera non sa più niente."
    ]
   }
  },
  "Cavallo di Legno": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città spingendo il cavallo di legno con la corda: un bimbo lo segue a occhi lucidi.",
     "Il cavallo di legno di {A} con le rotelle percorre la via: il falegname lo ammira e offre il caffè."
    ],
    "perde": [
     "Il falegname dimostra che il cavallo di legno è suo: c'è la firma sotto la pancia. {A} deve restituirlo."
    ],
    "ferito": [
     "Il cavallo di legno prende la discesa e {A} si becca una scheggia nel polpaccio."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di legno di {A} sta in mezzo alla strada: la diligenza frena per non rovinarlo.",
     "Il cavallo di legno di {A} viene spinto in discesa e la diligenza, per evitarlo, rovescia il sacco."
    ],
    "perde": [
     "La diligenza passa sopra il cavallo di legno: a {A} restano trucioli per accendere il fuoco."
    ],
    "ferito": [
     "Il cavallo di legno si inchioda dietro la diligenza e {A} vola oltre la criniera: gomiti sbucciati."
    ],
    "male": [
     "Il cavallo di legno piace ai bambini: {A} apre un laboratorio di giocattoli e addio oro."
    ]
   }
  },
  "Cavallo della Giostra": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "{A} entra in città sul cavallo della giostra, che gira con l'organetto: tutti vogliono un giro.",
     "Il cavallino di legno dorato di {A} fa il suo giro in piazza e i nonni si commuovono."
    ],
    "perde": [
     "Il giostraio riconosce il cavallo e lo riavvita al suo posto: {A} fa un ultimo giro e scende."
    ],
    "ferito": [
     "La giostra va troppo veloce: {A} scende in piazza e cammina a zig zag fino a sera."
    ]
   },
   "diligenza": {
    "ok": [
     "La musica della giostra incanta il cocchiere: ferma, scende a fare un giro, e {A} si serve.",
     "Il cavallo della giostra di {A} gira in mezzo alla strada: i cavalli della diligenza si fermano a guardare."
    ],
    "perde": [
     "Al cocchiere piace il cavallo della giostra e lo monta sul tetto della diligenza: {A} lo vede partire."
    ],
    "ferito": [
     "In discesa il cavallo di giostra fa tre giri e {A} resta con lo stomaco a mulinello."
    ],
    "male": [
     "La giostra piace tanto che {A} la tiene aperta per i bambini: addio corsa all'oro."
    ]
   }
  },
  "Grotta Dietro la Cascata": {
   "tag": "",
   "canyon": {
    "ok": [
     "Fuori il temporale urla, ma nella grotta di {A} si sente solo la cascata: si dorme fino a tardi.",
     "Si gela, ma dietro la cascata di {A} c'è una pozza tiepida: la banda passa la notte a mollo come nababbi."
    ],
    "perde": [
     "Il salmone risale la cascata a centinaia e riempie la grotta: il covo di {A} ormai è una pescheria."
    ],
    "ferito": [
     "Nella grotta di {A} gocciola proprio sopra il cuscino: all'alba la banda scopre un raffreddore da tromba."
    ],
    "male": [
     "Nella grotta l'eco ripete ogni russata di {A}: la banda scappa dal baccano e la caccia all'oro si scioglie."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali vedono solo acqua che cade e vanno a cercare da un'altra parte. {A} fa ciao da dietro.",
     "Il primo rivale infila il naso nell'acqua, scivola e trascina giù gli altri: la grotta di {A} resta segreta."
    ],
    "perde": [
     "Un rivale scopre il passaggio e ci mette il suo cartello «Affittasi». La grotta non è più di {A}."
    ],
    "ferito": [
     "{A} esce dalla cascata per spiare i rivali, pesta un sasso viscido e si ritrova col sedere ammaccato."
    ],
    "male": [
     "I rivali sentono {A} cantare sotto la cascata e offrono un contratto: si va in tournée, addio miniera."
    ]
   }
  },
  "Miniera Abbandonata": {
   "tag": "",
   "canyon": {
    "ok": [
     "Fuori il vento ulula, ma nella miniera di {A} fa calduccio: la banda dorme sui sacchi senza un brivido.",
     "I coyote cantano all'imbocco; il fondo della miniera è così zitto che {A} russa da fare tremare i carrelli."
    ],
    "perde": [
     "Il temporale fa franare l'ingresso della miniera: {A} è già fuori in pigiama, ma il covo resta sotto i sassi."
    ],
    "ferito": [
     "Nel buio della miniera {A} si alza di scatto e saluta una trave con la testa: ecco un bel bernoccolo."
    ],
    "male": [
     "In fondo alla miniera {A} trova funghi enormi, apre una bancarella di frittate e all'oro non pensa più."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali gridano «C'è nessuno?», la miniera di {A} risponde in cento voci e loro scappano: troppa gente!",
     "{A} spinge un carrello vuoto nel buio: i rivali, convinti che arrivi il treno, si buttano nel fango."
    ],
    "perde": [
     "Un vecchio minatore esce fuori col suo atto di proprietà: la miniera è sua, e {A} deve sloggiare."
    ],
    "ferito": [
     "Per nascondersi dai rivali {A} si siede in un carrello, che parte e finisce contro un palo: che botta!"
    ],
    "male": [
     "I rivali sbarrano la miniera e {A} passa tre ore al buio: esce, compra un orto al sole e basta oro."
    ]
   }
  },
  "Canyon Segreto": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il temporale passa alto sopra il canyon segreto di {A}: sotto la roccia a tettoia non cade una goccia.",
     "Fa freddo, ma il canyon segreto di {A} trattiene il caldo del giorno: la banda dorme sulle pietre tiepide."
    ],
    "perde": [
     "Un branco di mucche si innamora dell'ombra del canyon e non esce più: {A} deve lasciare il covo a loro."
    ],
    "ferito": [
     "Nel canyon segreto ogni russata rimbomba dieci volte: {A} non chiude occhio e ha due occhiaie nere."
    ],
    "male": [
     "Nel canyon segreto il freddo è tale che {A} corre a casa della mamma, trova il brodo caldo e non riparte più."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali cercano l'ingresso tra cento rocce uguali e tornano sempre al punto di partenza. {A} fa colazione.",
     "Il capo rivale resta incastrato nella stretta gola del canyon: tappa il passaggio a tutti e {A} fa colazione."
    ],
    "perde": [
     "I rivali suonano un corno nel canyon segreto di {A}: l'eco chiama tutta la contea, che arriva in gita."
    ],
    "ferito": [
     "Per uscire di nascosto {A} striscia nella fessura del canyon e si graffia il naso contro la roccia."
    ],
    "male": [
     "I rivali vendono biglietti per il canyon segreto: {A} finisce a fare da guida ai turisti e molla l'oro."
    ]
   }
  },
  "Caverna delle Pitture": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il vento ulula, ma nella caverna di {A} non entra uno spiffero: la banda si addormenta contando i bisonti.",
     "Nella caverna di {A} il fuoco fa ballare le pitture: la banda si gode lo spettacolo e crolla dal sonno."
    ],
    "perde": [
     "L'umidità di stanotte sbriciola la parete e la caverna si chiude per sempre. {A} è fuori, sano e salvo."
    ],
    "ferito": [
     "Nella caverna buia {A} si sdraia e il gomito trova una sporgenza: formicolio fino a pranzo."
    ],
    "male": [
     "{A} aggiunge un cavallino alle pitture della caverna, ci prende gusto e parte a dipingere insegne in città."
    ]
   },
   "rivali": {
    "ok": [
     "Il fuoco fa ballare un orso dipinto nella caverna di {A}: i rivali lo credono vivo e saltano su un masso.",
     "I rivali si fermano incantati a discutere se quello dipinto è un cavallo o un cane: {A} esce dal retro."
    ],
    "perde": [
     "Arriva un professore col taccuino: la caverna è un tesoro di storia, e {A} deve portar via le coperte."
    ],
    "ferito": [
     "{A} si spalma di fango per confondersi col muro: i rivali passano oltre, ma prude tutto per un giorno."
    ],
    "male": [
     "{A} ritocca le pitture della caverna per abbellirle: lo scopre un professore, e la contea è vietata a vita."
    ]
   }
  },
  "Città Fantasma": {
   "tag": "",
   "canyon": {
    "ok": [
     "Nel saloon vuoto della città fantasma {A} trova un letto morbido e il vento fuori non dà più fastidio.",
     "Sbattono le porte e cigolano le insegne: {A} le lega tutte con la corda e la città fantasma si zittisce."
    ],
    "perde": [
     "Un impresario compra la città fantasma per farne un teatro: {A} resta senza covo, ma con un biglietto."
    ],
    "ferito": [
     "Un cigolio nella notte fa saltare {A} dal letto: tuffo sotto il bancone e gomito sbucciato."
    ],
    "male": [
     "Nel saloon della città fantasma {A} trova un pianoforte, riapre il locale e alla miniera non pensa più."
    ]
   },
   "rivali": {
    "ok": [
     "{A} muove le tende delle case vuote: i rivali giurano che è un fantasma e scappano senza il cappello.",
     "I rivali frugano venti case tutte uguali e al terzo giro si arrendono. {A} dorme nella ventunesima."
    ],
    "perde": [
     "Tornano i vecchi abitanti con le valigie e rivogliono casa: {A} deve cercarsi un altro covo."
    ],
    "ferito": [
     "Fuggendo dai rivali {A} sfonda un'asse marcia: un piede resta dentro il pavimento per un'ora."
    ],
    "male": [
     "I rivali affidano a {A} il municipio della città fantasma, per scherzo. C'è da firmare: vent'anni di mandato."
    ]
   }
  },
  "Stazione di Posta": {
   "tag": "",
   "canyon": {
    "ok": [
     "Alla stazione di posta di {A} c'è la stufa accesa e una coperta per ognuno: fuori può piovere quanto vuole.",
     "La banda di {A} dorme sui sacchi delle lettere, morbidi e asciutti, mentre i coyote cantano fuori."
    ],
    "perde": [
     "La diligenza sbaglia manovra e porta via un muro della stazione: il covo di {A} ormai è un portico."
    ],
    "ferito": [
     "Alle quattro suona la campana della diligenza: {A} si alza di scatto e sbatte la fronte contro lo scaffale."
    ],
    "male": [
     "A notte fonda {A} legge una lettera d'amore mai consegnata, parte per portarla e sposa chi la riceve."
    ]
   },
   "rivali": {
    "ok": [
     "{A} risponde dallo sportello «Siamo chiusi!», e il capo rivale si mette ubbidiente in fila fino a domani.",
     "{A} mette il berretto da postino e consegna ai rivali una bolletta: a leggerla dimenticano perché sono lì."
    ],
    "perde": [
     "Arriva la diligenza col nuovo postino e le chiavi: la stazione torna al servizio, e {A} fa i bagagli."
    ],
    "ferito": [
     "Per non farsi vedere {A} si infila in un sacco postale e si ritrova tre timbri sulla fronte."
    ],
    "male": [
     "I rivali portano alla posta un pacco: è un cucciolo per {A}, che parte a cercargli un prato e scorda l'oro."
    ]
   }
  },
  "Torre dell'Acqua": {
   "tag": "",
   "canyon": {
    "ok": [
     "I coyote girano sotto la torre di {A} e non sanno salire la scala: lassù si dorme da re.",
     "La pioggia riempie la torre di {A} fino a metà: lassù la banda ha da bere per un mese e si gode i lampi."
    ],
    "perde": [
     "La torre di {A} arrugginisce tutta insieme, fa «gnic» e si siede piano piano: covo finito, banda illesa."
    ],
    "ferito": [
     "Stanotte la torre perde: una goccia sul naso di {A} ogni minuto, fino a un bel raffreddore."
    ],
    "male": [
     "Sulla torre {A} scopre il mal d'altezza, abbraccia la scala e promette di scendere solo per tornare a casa."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali provano a salire, e {A} apre il rubinetto: una doccia gelata li rimanda a casa a cambiarsi.",
     "Dalla torre {A} vede i rivali a un miglio di distanza, tira su la scala e li guarda girare a vuoto."
    ],
    "perde": [
     "Un uccello col becco duro scambia la torre di {A} per un albero: ora è un colapasta e il covo è finito."
    ],
    "ferito": [
     "Tirando su la scala in fretta {A} si schiaccia un dito e lo sventola per tutto il giorno."
    ],
    "male": [
     "I rivali portano via la scala e {A}, lassù, impara a fare la maglia: apre una merceria e dimentica l'oro."
    ]
   }
  },
  "Isola sul Fiume": {
   "tag": "",
   "canyon": {
    "ok": [
     "I coyote ululano dalla riva ma non sanno nuotare: sull'isola di {A} si dorme con tutti e due gli occhi chiusi.",
     "Il fiume gorgoglia tutta la notte attorno all'isola di {A} e culla la banda meglio di una ninna nanna."
    ],
    "perde": [
     "I castori smontano l'isola di {A} per fare una diga: resta un sasso, troppo piccolo per la banda."
    ],
    "ferito": [
     "Sull'isola di {A} le zanzare fanno festa tutta la notte: all'alba c'è un naso gonfio come una patata."
    ],
    "male": [
     "Sull'isola {A} getta la lenza per passare la notte, prende un pesce enorme e da allora fa solo quello."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali provano il guado, si inzuppano fino al collo e tornano indietro a cercare calzini asciutti: {A} ride.",
     "{A} taglia la fune della zattera: i rivali restano sull'altra riva a guardare l'isola e a discutere."
    ],
    "perde": [
     "Il fiume cambia strada e l'isola diventa terraferma: i rivali arrivano a piedi, e {A} deve traslocare."
    ],
    "ferito": [
     "Nascondendosi tra le canne dell'isola {A} si mette a sedere su un granchio: urlo e pizzicotto."
    ],
    "male": [
     "I rivali arrivano sull'isola e portano via la barca: {A} non sa nuotare. Alla miniera andranno gli altri."
    ]
   }
  },
  "Mulino a Vento": {
   "tag": "r",
   "canyon": {
    "ok": [
     "La bufera fa girare le pale del mulino di {A}, la macina scalda la stanza e si dorme al calduccio.",
     "Il vento soffia forte e le pale di {A} cigolano in ritmo: tutti si addormentano come davanti a un valzer."
    ],
    "perde": [
     "Il mulino di {A} macina tutta la notte e alla fine si sfascia a colpi di ingranaggi: restano solo tre viti."
    ],
    "ferito": [
     "La macina parte di colpo e spara farina in faccia a {A}, che starnutisce fino a mezzogiorno."
    ],
    "male": [
     "Col profumo di farina {A} si mette a impastare di notte: all'alba c'è la fila per il pane, e addio miniera."
    ]
   },
   "rivali": {
    "ok": [
     "{A} libera le pale mentre i rivali sono sotto: una si prende il cappello del capo e lo tiene in ostaggio.",
     "{A} apre un sacco di farina dall'alto: i rivali escono bianchi come fantasmi e si spaventano tra loro."
    ],
    "perde": [
     "Arriva il mugnaio con l'atto di proprietà e il gatto: il mulino è suo, e {A} deve cercarsi un altro tetto."
    ],
    "ferito": [
     "Per spiare i rivali {A} si aggrappa a una pala del mulino, fa tre giri e scende con la nausea."
    ],
    "male": [
     "{A} fa per rovesciare la farina sui rivali, ma tira la corda sbagliata: sommersa la mappa, addio miniera."
    ]
   }
  },
  "Casa sull'Albero": {
   "tag": "",
   "canyon": {
    "ok": [
     "Sul ramo più alto {A} si gode il temporale: l'albero frusta l'aria e la casa dondola come una culla.",
     "I coyote girano sotto l'albero di {A}, annusano il tronco e se ne vanno: non sanno arrampicarsi."
    ],
    "perde": [
     "Un fulmine centra l'albero e la casa finisce a terra a pezzi. Per fortuna {A} era di sotto a fare pipì."
    ],
    "ferito": [
     "Nel sonno {A} rotola fuori dalla casa sull'albero e atterra in un cespuglio pieno di spine."
    ],
    "male": [
     "{A} culla un pulcino di gufo caduto nella casa sull'albero: c'è da imboccarlo giorno e notte, niente oro."
    ]
   },
   "rivali": {
    "ok": [
     "{A} tira su la scala di corda: i rivali saltano sotto l'albero per un'ora, poi se ne vanno col fiatone.",
     "Dall'albero {A} rovescia una cesta di ghiande sui rivali: corrono via convinti che piovano scoiattoli."
    ],
    "perde": [
     "I rivali segano il tronco e la casa vola giù. {A} salta su un altro ramo, ma il covo è finito."
    ],
    "ferito": [
     "Per sfuggire ai rivali {A} scivola sul ramo e si ritrova con la corteccia stampata sulle gambe."
    ],
    "male": [
     "Sotto l'albero i rivali cantano tutta la notte, {A} fa il controcanto e parte in giro col loro coro."
    ]
   }
  },
  "Valle Nascosta": {
   "tag": "",
   "canyon": {
    "ok": [
     "Fuori dalla valle di {A} c'è la bufera; dentro tira solo un venticello e crescono i fichi.",
     "Nella valle segreta di {A} l'aria è tiepida e il prato morbido: la banda russa sotto le stelle."
    ],
    "perde": [
     "Il temporale fa franare l'unico passaggio: la valle resta chiusa per sempre, {A} è fuori con la banda."
    ],
    "ferito": [
     "Nella valle di {A} i fiori si aprono di notte: all'alba ecco uno starnuto a raffica che non smette più."
    ],
    "male": [
     "La valle è così dolce che {A} si sdraia sull'erba «un momento» e la corsa all'oro non la riprende più."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali passano davanti all'ingresso coperto di edera senza vederlo, mentre {A} li spia tra le foglie.",
     "Un gregge blocca l'unica strada della valle: i rivali si arrendono alla coda, e {A} fa merenda."
    ],
    "perde": [
     "Un rivale segue il profumo della minestra e trova il passaggio: la valle è piena di tende e {A} se ne va."
    ],
    "ferito": [
     "{A} scivola giù dal pendio per chiudere il passaggio ai rivali e arriva in fondo col sedere verde."
    ],
    "male": [
     "I rivali piantano le tende nella valle, poi arrivano i loro cugini: {A} rinuncia, qui non si dorme più."
    ]
   }
  },
  "Grotta dei Cristalli": {
   "tag": "",
   "canyon": {
    "ok": [
     "Nel buio della notte la grotta di {A} brilla di luce sua: nessuno ha paura e tutti dormono.",
     "Il vento entra tra i cristalli di {A} e li fa suonare piano piano: la banda si addormenta subito."
    ],
    "perde": [
     "Il freddo spacca i cristalli e la grotta crolla in mille pezzi luccicanti: {A} è fuori in tempo."
    ],
    "ferito": [
     "Un cristallo appuntito pende sul cuscino di {A}: nel voltarsi la punta lascia un graffio sul naso."
    ],
    "male": [
     "Un cristallo della grotta brilla così bene che {A} lo mette su un anello, si dichiara, e sono nozze: addio miniera."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali accendono la torcia, mille riflessi li accecano e sbattono tra loro mentre {A} sguscia via.",
     "I rivali si vedono cento volte nei cristalli, credono di essere circondati e alzano le mani. {A} ride."
    ],
    "perde": [
     "I rivali staccano i cristalli uno a uno per venderli: la grotta resta nuda, e {A} deve trovarne un'altra."
    ],
    "ferito": [
     "Fuggendo dai rivali {A} scivola sui cristalli lisci e va a fermarsi col naso contro la parete."
    ],
    "male": [
     "I rivali fanno l'eco tra i cristalli e {A} rimane a rispondere: è una gara di «ciao» che dura mesi."
    ]
   }
  },
  "Albergo di Lusso": {
   "tag": "r",
   "canyon": {
    "ok": [
     "Nell'albergo di {A} c'è il letto a baldacchino e la borsa dell'acqua calda: la bufera resta fuori.",
     "Fuori ululano i coyote e il cameriere porta a {A} una cioccolata calda in camera: notte da sogno."
    ],
    "perde": [
     "Arriva il conto dell'albergo, lungo come il canyon: la banda di {A} scappa di notte e non torna più."
    ],
    "ferito": [
     "{A} si tuffa sul letto troppo morbido dell'albergo, sprofonda e si ritrova col collo di traverso."
    ],
    "male": [
     "Il conto dell'albergo è così alto che {A} resta a lavare i piatti fino a primavera: oro dimenticato."
    ]
   },
   "rivali": {
    "ok": [
     "Il portiere lascia i rivali infangati sotto la pioggia, mentre {A} fa ciao con la mano in vestaglia.",
     "«Non ci sono stanze», dice il portiere di {A}: i rivali fanno la coda per ore e se ne tornano a casa."
    ],
    "perde": [
     "I rivali comprano l'albergo intero a rate: la prima cosa che fanno è mettere {A} e le valigie in strada."
    ],
    "ferito": [
     "Scappando dai rivali {A} finisce nella porta girevole: tre giri e un gran capogiro."
    ],
    "male": [
     "I rivali trovano {A} nella vasca dell'albergo: offrono di restarci fino a primavera, e chi dice più oro?"
    ]
   }
  },
  "Casa con Sette Uscite": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il vento entra da una porta di {A} ed esce da un'altra senza fermarsi: la banda dorme al centro.",
     "Un coyote infila una delle sette porte di {A}, si confonde e se ne va da un'altra. Nessuno si sveglia."
    ],
    "perde": [
     "Un venditore di porte compra le sette del covo di {A} a una a una: resta una casa tutta spifferi."
    ],
    "ferito": [
     "Al buio {A} cerca il bagno, sbaglia porta sette volte e sbatte contro lo stipite: che bernoccolo!"
    ],
    "male": [
     "Le sette porte sbattono tutta la notte: {A} le ripara una per una, diventa falegname e molla la miniera."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali entrano da davanti e {A} esce da dietro. Girano in tondo fino a sera e si arrendono.",
     "{A} apre una porta a caso, i rivali si infilano e si ritrovano in mezzo al fiume a chiedere il sapone."
    ],
    "perde": [
     "I rivali mettono un guardiano a ciascuna delle sette uscite: la casa è loro, e {A} scappa dal camino."
    ],
    "ferito": [
     "Fuggendo dai rivali {A} sceglie l'uscita numero quattro, che dà nel pollaio: beccata sul naso."
    ],
    "male": [
     "I rivali bussano a tutte e sette le porte insieme: {A} corre ad aprire, a chiudere, ad aprire. E si arrende."
    ]
   }
  },
  "Labirinto di Rocce": {
   "tag": "",
   "canyon": {
    "ok": [
     "Nel cuore del labirinto di {A} il vento non arriva mai: tra le rocce fa un tepore da forno.",
     "I coyote entrano nel labirinto, girano tre ore e rinunciano: la banda di {A} non li sente neppure."
    ],
    "perde": [
     "Un fulmine fa rotolare un masso e il labirinto di {A} si chiude: la banda era fuori a guardare i lampi."
    ],
    "ferito": [
     "Di notte {A} va a prendere acqua nel labirinto, si perde e torna all'alba coi piedi che fumano."
    ],
    "male": [
     "Nel labirinto {A} gira fino a mezzogiorno e promette: se esco, niente più caccia al tesoro. Esce."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali entrano nel labirinto e dopo un giorno chiedono pietà: {A} li guida fuori, lontano dal covo.",
     "{A} disegna frecce false sulle rocce: i rivali le seguono e sbucano dritti in mezzo al deserto."
    ],
    "perde": [
     "Un rivale srotola un gomitolo e traccia la strada: tutti sanno come entrare, e {A} deve traslocare."
    ],
    "ferito": [
     "Correndo tra le rocce per seminare i rivali {A} sbatte in un vicolo cieco col naso in avanti."
    ],
    "male": [
     "I rivali entrano nel labirinto e {A} va a cercarli. Loro escono. ¦ C'è chi, si dice, gira ancora."
    ]
   }
  },
  "Fienile": {
   "tag": "",
   "canyon": {
    "ok": [
     "Fuori gela, ma la banda di {A} si scava un nido nel fieno e dorme come ghiri.",
     "Nel fienile di {A} il temporale tamburella sul tetto e una mucca ospite fa da stufa."
    ],
    "perde": [
     "Le capre della contea scoprono il fienile di {A} e se lo mangiano dal pavimento in su: covo finito."
    ],
    "ferito": [
     "{A} si addormenta nel fieno e si sveglia con uno spillone di paglia nel sedere."
    ],
    "male": [
     "Nel fienile di {A} nascono sei gattini: tocca allattarli col contagocce, e per la miniera non resta tempo."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali frugano il fienile col forcone ma trovano solo fieno: {A} è sotto, e loro starnutiscono via.",
     "{A} scarica un mucchio di paglia dal soppalco: il capo rivale ci sprofonda e ci si addormenta beato."
    ],
    "perde": [
     "I rivali portano nel fienile la loro capra, che mangia coperte e scarpe: {A} glielo lascia e cambia covo."
    ],
    "ferito": [
     "Scappando dalla botola {A} calpesta un rastrello, che si alza e saluta con un gran colpo in fronte."
    ],
    "male": [
     "I rivali fanno partire un carro di fieno con dentro {A}: a mezzogiorno è in un'altra contea, e ci resta."
    ]
   }
  },
  "Tenda da Campo": {
   "tag": "",
   "canyon": {
    "ok": [
     "{A} pianta i picchetti a fondo e la tenda balla al vento senza muoversi di un dito: la banda dorme.",
     "Nella tenda di {A} si sta così stretti che il freddo del canyon non trova dove entrare."
    ],
    "perde": [
     "Una capra mangia la tenda di {A} un boccone alla volta: restano i picchetti e una cerniera."
    ],
    "ferito": [
     "Fuori piove e la tenda cede: un secchio d'acqua gelata in testa a {A}, che starnutisce a raffica."
    ],
    "male": [
     "La tenda di {A} vola e atterra sul picnic di una fattoria: per ripagare tocca mungere fino all'estate."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali si aggrovigliano nei tiranti della tenda, e {A} esce con calma dal retro con il caffè in mano.",
     "{A} accende la lanterna: nell'ombra sulla tela sembra un gigante, e i rivali lasciano in regalo un formaggio."
    ],
    "perde": [
     "I rivali tirano il palo e la tenda viene giù strappata a metà. {A} esce da sotto senza un graffio."
    ],
    "ferito": [
     "Uscendo di corsa dalla tenda {A} inciampa nei picchetti e si sbuccia le ginocchia."
    ],
    "male": [
     "I rivali piantano la tenda accanto e russano in coro: dopo tre notti {A} torna a casa a dormire."
    ]
   }
  },
  "Silo del Granturco": {
   "tag": "",
   "canyon": {
    "ok": [
     "Nel silo di {A} si affonda tra i chicchi caldi fino alle orecchie: il gelo del canyon resta fuori.",
     "I coyote grattano il ferro del silo, che suona come un gong: scappano, e {A} si rigira nel granturco."
    ],
    "perde": [
     "La notte si rompe il portello del silo: un fiume di granturco porta via tutto. {A} cavalca l'onda a riva."
    ],
    "ferito": [
     "Il granturco del silo si scalda troppo: un chicco scoppia sul naso di {A} come un petardo."
    ],
    "male": [
     "{A} accende il fuoco nel silo e nasce una montagna di popcorn: per ripagarlo tocca venderli al circo."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali aprono il portello del silo di {A}: una valanga di granturco li seppellisce fino al mento.",
     "I rivali girano attorno al silo di {A} cercando una porta, si stancano e tornano a casa a pranzo."
    ],
    "perde": [
     "Un contadino arriva coi carri, riprende il suo silo e ci scarica il raccolto nuovo: {A} deve uscire."
    ],
    "ferito": [
     "{A} si tuffa nel granturco per non farsi vedere e passa due giorni a togliersi chicchi dalle orecchie."
    ],
    "male": [
     "I rivali aprono il silo e la valanga porta {A} dritto su un treno merci: biglietto di sola andata."
    ]
   }
  },
  "Retro della Drogheria": {
   "tag": "",
   "canyon": {
    "ok": [
     "Nel retro della drogheria ci sono sacchi di farina per cuscini e {A} si fa pure una cioccolata.",
     "Fuori ulula il vento e la banda di {A} fa merenda con pane e marmellata finché crolla dal sonno."
    ],
    "perde": [
     "Il temporale fa crollare il muro della drogheria sul retro: {A} scappa con un sacchetto di caramelle."
    ],
    "ferito": [
     "{A} mangia troppa liquirizia in una notte sola e si ritrova con un mal di pancia da record."
    ],
    "male": [
     "{A} finisce i barattoli di dolci e deve ripagare la droghiera dietro il banco: cinque anni di grembiule."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali entrano in negozio e {A} si infila il grembiule: vende loro tre chili di fagioli e li saluta.",
     "{A} apre il sacco del pepe: i rivali starnutiscono così forte che perdono i cappelli e la voglia di entrare."
    ],
    "perde": [
     "I rivali comprano la drogheria a rate e mettono il lucchetto al retro: {A} resta in strada col sacco."
    ],
    "ferito": [
     "Per nascondersi dai rivali {A} si infila tra i barili di aringhe: puzza per tre giorni."
    ],
    "male": [
     "I rivali ordinano tutta la drogheria a credito: {A} firma, loro spariscono, e c'è un conto da pagare."
    ]
   }
  },
  "Albero Cavo": {
   "tag": "",
   "canyon": {
    "ok": [
     "Dentro il tronco di {A} si sta stretti e caldi come in una coperta: la bufera scorre fuori.",
     "Gli scoiattoli riempiono di noci l'albero di {A}: cena abbondante, poi tutti a nanna tra le radici."
    ],
    "perde": [
     "Il vento schianta l'albero cavo in mezzo al canyon: {A} era a prendere legna e si ritrova senza casa."
    ],
    "ferito": [
     "Nell'albero di {A} c'è un formicaio: notte di solletico e grattate fino all'alba."
    ],
    "male": [
     "Nell'albero cavo {A} trova un alveare pieno, mette su un banchetto di miele e saluta la miniera."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali passano davanti all'albero e vedono solo un albero. {A} li guarda dal buco senza fiatare.",
     "{A} parla da dentro il tronco con voce cupa: i rivali si tolgono il cappello e chiedono consigli all'albero."
    ],
    "perde": [
     "I rivali tagliano l'albero per fare legna: il covo diventa un bel fuocherello, e {A} se ne va."
    ],
    "ferito": [
     "Strizzandosi nel buco per sfuggire ai rivali {A} si graffia il mento sulla corteccia."
    ],
    "male": [
     "I rivali bussano al tronco e {A} risponde «Occupato!». Scoperta la banda, tocca lasciare la contea."
    ]
   }
  },
  "Porcilaia": {
   "tag": "r",
   "canyon": {
    "ok": [
     "I maiali di {A} si stringono intorno: tante schiene calde che il gelo del canyon non lo si sente.",
     "Il coyote si affaccia, sente i grugniti in coro e cambia indirizzo: in porcilaia {A} dorme."
    ],
    "perde": [
     "La pioggia fa della porcilaia un lago di fango e i maiali traslocano. Anche {A} cambia casa."
    ],
    "ferito": [
     "Nel sonno il maiale più grosso si gira sul piede di {A}: notte a saltellare."
    ],
    "male": [
     "Il maialino più piccolo non si stacca da {A}: parte una fattoria di famiglia e la miniera resta agli altri."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali fiutano la porcilaia di {A}, si turano il naso e decidono che nessun tesoro vale tanto.",
     "{A} apre il cancello: i maiali corrono incontro ai rivali per farsi grattare e li buttano nel fango."
    ],
    "perde": [
     "Il contadino vende porcilaia e maiali al mercato: {A} resta col grembiule in mano e senza covo."
    ],
    "ferito": [
     "Scappando dai rivali {A} scivola nel fango della porcilaia e finisce sotto il maiale più grosso."
    ],
    "male": [
     "I rivali vedono {A} a mollo nel fango coi maiali: la foto va sul giornale e tocca partire di notte."
    ]
   }
  },
  "Bottega del Falegname": {
   "tag": "",
   "canyon": {
    "ok": [
     "{A} accende il fuoco coi trucioli della bottega: in un minuto è caldo come una panetteria.",
     "Nella bottega di {A} si dorme su un letto nuovo di pino, col profumo di legno e senza spifferi."
    ],
    "perde": [
     "Una scintilla finisce nei trucioli: la bottega sfuma in cenere, e {A} esce con una sedia sotto il braccio."
    ],
    "ferito": [
     "{A} si siede al buio su una panca appena verniciata e si ritrova con una scheggia dove non batte il sole."
    ],
    "male": [
     "Nella bottega {A} costruisce una sedia così bella che piovono ordini: falegname a vita, niente miniera."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali entrano nella bottega di {A}, urtano le assi e restano sotto a lamentarsi fino all'ora di cena.",
     "{A} fa stridere la sega al buio: i rivali credono che sia un mostro coi denti e scappano a gambe levate."
    ],
    "perde": [
     "I rivali offrono al falegname un'ordinazione enorme: la bottega serve tutta, e {A} viene sfrattato."
    ],
    "ferito": [
     "Nascondendosi in una cassa appena fatta, {A} si ritrova una scheggia in un posto scomodo."
    ],
    "male": [
     "I rivali chiudono {A} nella falegnameria con la colla fresca: si esce, ma con mezzo tavolo attaccato."
    ]
   }
  },
  "Vagone Merci": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il vagone di {A} è fermo sul binario, con la paglia sul fondo e il portone chiuso: può pure grandinare.",
     "Il vento scuote il vagone, che dondola piano: {A} crede di essere in treno e dorme fino a tardi."
    ],
    "perde": [
     "Di notte una locomotiva aggancia il vagone e se lo porta via. {A} guarda passare il covo col pigiama."
    ],
    "ferito": [
     "Il vagone si muove di colpo e {A} ruzzola da un capo all'altro: la schiena scricchiola come un portone."
    ],
    "male": [
     "{A} si sveglia nel vagone mentre viaggia: arriva al mare, vede le onde e dell'oro non si ricorda più."
    ]
   },
   "rivali": {
    "ok": [
     "{A} chiude il portellone da dentro: i rivali spingono mezz'ora e rinunciano con le spalle indolenzite.",
     "I rivali salgono sul vagone, {A} scende dall'altra porta e toglie il freno: partono senza volerlo."
    ],
    "perde": [
     "I rivali fanno partire il vagone con dentro le coperte e {A} resta sul binario a guardarlo."
    ],
    "ferito": [
     "{A} fugge dal vagone e la porta scorrevole si chiude sul piede: saltelli per tutto il binario."
    ],
    "male": [
     "I rivali lasciano salire {A} e chiudono il vagone: fino all'oceano non si apre, e lì si sta troppo bene."
    ]
   }
  },
  "Ovile": {
   "tag": "",
   "canyon": {
    "ok": [
     "Tra le pecore di {A} si sta caldi come sotto dieci coperte: fuori gela e nessuno se ne accorge.",
     "Un coyote si avvicina all'ovile, le pecore belano tutte insieme e quello scappa: la banda di {A} dorme."
    ],
    "perde": [
     "La bufera sfonda il recinto e le pecore se ne vanno per i monti: {A} resta con quattro pietre."
    ],
    "ferito": [
     "Nel cuore della notte un montone scambia il sedere di {A} per la porta: che cornata!"
    ],
    "male": [
     "Una pecorella si affeziona a {A} e piange a ogni passo verso la miniera: chi ha il cuore di andarci?"
    ]
   },
   "rivali": {
    "ok": [
     "{A} si mette in mezzo al gregge con la coperta di lana: i rivali contano pecore finché si addormentano.",
     "{A} apre il cancello e il gregge travolge i rivali in un mare di lana: si ritirano spettinati."
    ],
    "perde": [
     "Torna il pastore col suo gregge e il suo bastone: l'ovile è suo, e {A} deve far le valigie."
    ],
    "ferito": [
     "Strisciando sotto le pecore per scappare {A} si prende uno zoccolo sul dito del piede."
    ],
    "male": [
     "I rivali sfidano {A} a contare le pecore dell'ovile: al numero cento parte un sonno che dura fino a primavera."
    ]
   }
  },
  "Palafitta sullo Stagno": {
   "tag": "",
   "canyon": {
    "ok": [
     "La palafitta di {A} sta alta sull'acqua: i coyote non sanno nuotare e la notte passa tranquilla.",
     "Le rane fanno il coro sotto la palafitta di {A} e la banda si addormenta al ritmo del gracidio."
    ],
    "perde": [
     "Il temporale fa cedere un palo e la palafitta scivola nello stagno. {A} nuota a riva col cuscino."
    ],
    "ferito": [
     "Le zanzare dello stagno fanno festa: {A} si gratta tutta la notte e all'alba sembra un colabrodo."
    ],
    "male": [
     "Sulla palafitta {A} pesca un pesce enorme che vale un premio: con quella fortuna, a che serve la miniera?"
    ]
   },
   "rivali": {
    "ok": [
     "{A} toglie la passerella: i rivali stanno sulla riva a guardare la palafitta e poi vanno a pranzo.",
     "Il capo rivale sale sulle assi marce di {A}, finisce nello stagno e gli altri tornano a casa a ridere."
    ],
    "perde": [
     "I rivali legano i cavalli ai pali e tirano: la palafitta crolla, e {A} raggiunge la riva a nuoto."
    ],
    "ferito": [
     "Fuggendo dalla finestra {A} atterra su una tartaruga, scivola e si sbuccia il mento."
    ],
    "male": [
     "I rivali scuotono la palafitta: {A} ha il mal di mare e giura di non salire più su niente, nemmeno in miniera."
    ]
   }
  },
  "Dietro un Cactus": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il cactus di {A} è grosso e fa scudo al vento: la banda si stende dietro e dorme sulla sabbia tiepida.",
     "Il coyote annusa la banda, si punge il naso sul cactus di {A} e se ne va a cercare un posto più morbido."
    ],
    "perde": [
     "Il cactus ha sete e di notte si affloscia come un calzino: {A} resta in piena vista e cambia covo."
    ],
    "ferito": [
     "Nel sonno {A} si gira dalla parte sbagliata e si ritrova con sei spine nel polpaccio."
    ],
    "male": [
     "Il cactus fiorisce di notte, {A} si commuove e resta a curarlo: l'oro può aspettare gli altri."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali vedono un cappello su una spina e non pensano a chi c'è dietro: {A} trattiene il fiato.",
     "I rivali si fermano per fare la foto ricordo col cactus, mentre la banda di {A} sguscia via."
    ],
    "perde": [
     "Un rivale si porta a casa il cactus di {A} per farne un albero di Natale: il covo non c'è più."
    ],
    "ferito": [
     "{A} si stringe troppo al cactus per non farsi vedere e passa la serata a togliersi le spine."
    ],
    "male": [
     "I rivali si fermano a cena dietro il cactus e raccontano fantasmi: {A} corre a casa e chiude a chiave."
    ]
   }
  },
  "Cespuglio che Rotola": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il cespuglio si ferma proprio davanti a {A} e fa da paravento: per una notte niente vento in faccia.",
     "Il cespuglio si incastra nelle rocce e fa da porta: dietro si sta caldi e {A} russa fino al mattino."
    ],
    "perde": [
     "Una folata e il cespuglio riparte rotolando: {A} lo insegue un miglio, poi lo lascia andare."
    ],
    "ferito": [
     "Il cespuglio rotola sopra la faccia di {A} mentre dorme: graffi a righe da zebra."
    ],
    "male": [
     "{A} insegue il cespuglio tutta la notte fino al mare: là si ferma a bagnare i piedi e non torna più."
    ]
   },
   "rivali": {
    "ok": [
     "Il cespuglio di {A} rotola tra i rivali come un toro: loro salgono su un sasso e ci restano.",
     "I rivali vedono un cespuglio che passa: nessuno pensa di guardare dentro, dove c'è la banda di {A}."
    ],
    "perde": [
     "I rivali legano il cespuglio al cavallo e lo portano via come scopa: {A} resta senza tetto."
    ],
    "ferito": [
     "{A} si infila nel cespuglio per nascondersi, quello riparte: tre miglia di capriole e la testa che gira."
    ],
    "male": [
     "I rivali vedono un cespuglio che cammina e lo inseguono: {A} corre così tanto che arriva in Canada."
    ]
   }
  },
  "Buca nella Sabbia": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il vento passa sopra la buca di {A} senza fermarsi: giù la sabbia è ancora tiepida di sole.",
     "{A} si copre di sabbia fino al mento nella buca e dorme con il cappello sulla faccia, caldo."
    ],
    "perde": [
     "Di notte il vento riempie la buca fino all'orlo. {A} si scrolla, esce e non la ritrova più."
    ],
    "ferito": [
     "{A} si sveglia nella buca con sabbia in tutte le orecchie: per un giorno sente solo fruscii."
    ],
    "male": [
     "Scavando per stare al caldo {A} trova l'acqua e il paese gli dedica una festa: la miniera non serve più."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali passano a due passi e non vedono nulla: nella buca spunta solo il cappello di {A}, color sabbia.",
     "Il capo rivale ruzzola nella buca accanto a quella di {A} e gli altri lo portano via in spalla."
    ],
    "perde": [
     "I rivali ci piantano la loro bandiera e la chiamano quartier generale: {A} li guarda da lontano."
    ],
    "ferito": [
     "Nascondendosi in fretta {A} si tuffa nella buca e batte il mento sul fondo duro."
    ],
    "male": [
     "I rivali riempiono la buca con {A} dentro fino al mento: ne esce al mattino e compra un materasso in città."
    ]
   }
  },
  "Armadio dei Cappotti": {
   "tag": "",
   "canyon": {
    "ok": [
     "{A} chiude le ante dell'armadio e si infagotta in dieci cappotti: fuori può soffiare quanto vuole.",
     "Nell'armadio di {A} c'è odore di lana e naftalina: la banda dorme in piedi, stretta e al caldo."
    ],
    "perde": [
     "Il vento rovescia l'armadio giù dal pendio: {A} esce con sette cappotti addosso, il covo è partito."
    ],
    "ferito": [
     "Nel buio dell'armadio una gruccia si infila nel colletto di {A}: collo storto tutta la mattina."
    ],
    "male": [
     "{A} trova nell'armadio un cappotto su misura, apre un banco di vestiti usati e la miniera passa di moda."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali aprono un'anta, vedono solo pellicce e richiudono: {A} è dietro la più grossa, in silenzio.",
     "{A} esce dall'armadio con tre cappotti e una bombetta: il capo rivale fa un inchino e gira i tacchi."
    ],
    "perde": [
     "I rivali si portano via l'armadio per i cappotti: {A} scappa dal fondo, ma il covo va con loro."
    ],
    "ferito": [
     "{A} si trattiene tra le palline di naftalina e starnutisce fino a farsi male alla pancia."
    ],
    "male": [
     "I rivali si presentano con la nonna di {A}: c'è la cena di famiglia, e dalla miniera si passa alle lasagne."
    ]
   }
  },
  "Baule da Viaggio": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il baule di {A} ha il coperchio buono e le cinghie: la banda ci dorme dentro, a turno, al riparo.",
     "I coyote annusano il baule, sentono calzini vecchi e se ne vanno: {A} dorme rannicchiando le ginocchia."
    ],
    "perde": [
     "Il temporale trasforma il baule in una barchetta, che se ne va a valle. {A} è fuori con la camicia."
    ],
    "ferito": [
     "Dopo una notte piegata dentro il baule, la schiena di {A} ha preso la forma di una Z."
    ],
    "male": [
     "Nel doppio fondo del baule {A} trova un biglietto per il giro del mondo: parte subito, e tanti saluti all'oro."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali provano a portare via il baule, ma con {A} dentro pesa troppo: lo mollano e se ne vanno.",
     "{A} lascia il baule chiuso in bella vista: i rivali passano la giornata a scassinarlo e ci trovano calzini."
    ],
    "perde": [
     "I rivali spediscono il baule con la posta in un'altra città: {A} salta fuori in tempo, ma il covo parte."
    ],
    "ferito": [
     "Nel buio del baule {A} si siede su una forcina e salta fino al coperchio."
    ],
    "male": [
     "I rivali spediscono il baule con {A} dentro fino al mare: là c'è un bel sole e la miniera resta dov'è."
    ]
   }
  },
  "Sacco di Juta": {
   "tag": "",
   "canyon": {
    "ok": [
     "{A} si infila nel sacco fino al collo come un baco: il vento passa e la banda dorme.",
     "Il sacco di juta di {A} gratta un po', ma tiene caldo come due coperte: si russa fino all'alba."
    ],
    "perde": [
     "Il sacco di {A} si sfilaccia alla prima raffica e se ne va a pezzetti: la notte si passa in camicia."
    ],
    "ferito": [
     "{A} dorme nel sacco di juta, che pizzica tutta la notte: all'alba è un prurito dal collo ai piedi."
    ],
    "male": [
     "{A} saltella nel sacco per scaldarsi, ci prende gusto e parte per le fiere di corsa nei sacchi."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali vedono un sacco di patate appoggiato al muro e ci passano davanti: dentro c'è {A}.",
     "{A} nel sacco fa un «bee» da capra: i rivali pensano sia roba del contadino e girano al largo."
    ],
    "perde": [
     "I rivali legano il sacco e lo vendono al mercato per patate: {A} scappa, ma il covo resta lì."
    ],
    "ferito": [
     "Un rivale si siede sul sacco per allacciarsi gli stivali, e {A} esce con la forma di una frittella."
    ],
    "male": [
     "I rivali trovano un sacco che starnutisce e lo spediscono: {A} arriva a destinazione, e non è la miniera."
    ]
   }
  },
  "Dietro lo Spaventapasseri": {
   "tag": "",
   "canyon": {
    "ok": [
     "La banda si stringe dietro lo spaventapasseri di {A}, che ha un cappotto largo: il vento si ferma lì.",
     "Lo spaventapasseri di {A} fa la guardia tutta la notte: nessun corvo e nessun coyote si avvicina."
    ],
    "perde": [
     "La bufera strappa la paglia allo spaventapasseri: resta un palo, e {A} resta senza riparo."
    ],
    "ferito": [
     "Nel sonno {A} si appoggia sul palo, che cede di colpo: botta di paglia in faccia."
    ],
    "male": [
     "{A} si confida con lo spaventapasseri, si accorge che gli manca l'orto di casa e parte a seminare zucche."
    ]
   },
   "rivali": {
    "ok": [
     "{A} alza un braccio da dietro lo spaventapasseri, che saluta: il capo rivale ricambia e si ferma a parlare.",
     "I rivali chiedono la strada allo spaventapasseri, {A} risponde a voce grossa e loro ubbidiscono."
    ],
    "perde": [
     "I rivali si portano via cappotto e cappello: resta un palo secco, e la banda di {A} cambia riparo."
    ],
    "ferito": [
     "{A} sta così immobile dietro lo spaventapasseri che un corvo arriva a controllare: beccata in testa."
    ],
    "male": [
     "I rivali scambiano {A} per lo spaventapasseri e lo comprano: contratto con un contadino, fino al raccolto."
    ]
   }
  },
  "Scatola di Cartone": {
   "tag": "",
   "canyon": {
    "ok": [
     "La scatola di {A} è grande da farci una cuccia: la banda si arriccia dentro e il freddo non entra.",
     "{A} fa due buchi per respirare nella scatola di cartone e russa beatamente, con la paglia sotto."
    ],
    "perde": [
     "Piove una notte intera: la scatola di {A} si affloscia in una pappetta e il covo è finito."
    ],
    "ferito": [
     "{A} si gira nel sonno, la scatola rotola giù dalla duna e al mattino ha un capogiro da trottola."
    ],
    "male": [
     "Un postino carica la scatola con {A} che dorme dentro: ci si sveglia al mare, e chi torna più indietro?"
    ]
   },
   "rivali": {
    "ok": [
     "I rivali vedono una scatola e la scambiano per la spazzatura del droghiere: {A} respira piano.",
     "La scatola di {A} avanza piano tra i rivali, che la seguono per curiosità e finiscono in un fosso."
    ],
    "perde": [
     "I rivali schiacciano la scatola per farne un cartello: {A} la recupera piatta come una frittata."
    ],
    "ferito": [
     "Un rivale si siede sulla scatola per mangiare un panino: {A} esce con la testa piatta e le briciole."
    ],
    "male": [
     "I rivali legano la scatola col fiocco per il compleanno del capo: {A} è il regalo, e ormai è di famiglia."
    ]
   }
  },
  "Mucchio di Foglie": {
   "tag": "",
   "canyon": {
    "ok": [
     "La banda di {A} si tuffa nel mucchio e si copre fino al mento: sotto è caldo come in forno.",
     "Il vento ulula, ma le foglie di {A} fanno da coperta: la banda dorme e sogna frittelle."
    ],
    "perde": [
     "Una raffica porta via tutte le foglie in un colpo: {A} resta in pigiama in mezzo al nulla."
    ],
    "ferito": [
     "Nelle foglie di {A} c'è un riccio che stava dormendo prima: tre spine nel sedere."
    ],
    "male": [
     "{A} raccoglie castagne nel mucchio di foglie, le arrostisce in piazza e scopre un affare migliore dell'oro."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali passano a un palmo dal mucchio di foglie e uno starnutisce, ma la banda di {A} non fiata.",
     "La banda di {A} salta fuori di colpo dalle foglie gridando «Buh!»: i rivali corrono senza voltarsi."
    ],
    "perde": [
     "I rivali bruciano le foglie per cuocere le castagne: {A} scappa in tempo, ma il covo è cenere."
    ],
    "ferito": [
     "Nelle foglie {A} trova un formicaio: prurito dal collo alle caviglie per tutta la mattina."
    ],
    "male": [
     "I rivali lanciano una gara di mucchi di foglie, {A} vince e si innamora di chi giudica: nozze a maggio."
    ]
   }
  },
  "Fortino di Legno": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il vento ulula contro i tronchi del fortino di {A}, che non fanno passare uno spiffero: notte tranquilla.",
     "Dalle torrette {A} vede che il rumore strano è un tasso nella dispensa, lo caccia e torna a letto."
    ],
    "perde": [
     "La bufera tira giù il fortino un tronco alla volta, come un gioco di bastoncini. {A} è già fuori."
    ],
    "ferito": [
     "Nel buio {A} appoggia la mano sul muro del fortino e si porta a casa una scheggia grossa."
    ],
    "male": [
     "{A} ripara il fortino così bene che arrivano viaggiatori a dormirci: ora è una locanda, e addio miniera."
    ]
   },
   "rivali": {
    "ok": [
     "{A} fa il verso di una guarnigione intera: i rivali consegnano le armi e chiedono un panino.",
     "{A} lancia sacchi di farina dalle mura: i rivali tornano a casa bianchi come fornai."
    ],
    "perde": [
     "I rivali legano i cavalli al portone e tirano: il fortino di {A} si apre come una scatola, addio covo."
    ],
    "ferito": [
     "Saltando giù dalle mura per scappare, {A} atterra sui calcagni e zoppica per un giorno."
    ],
    "male": [
     "I rivali vanno al fortino di {A} con la zia: tè, torta, fidanzamento e niente più miniera."
    ]
   }
  },
  "Ranch Fortificato": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il ranch di {A} ha muri di pietra e il caminetto acceso: i coyote guardano dai vetri con invidia.",
     "I tori del ranch si mettono intorno alla casa e fanno da muro al vento: {A} russa di gusto."
    ],
    "perde": [
     "La tempesta spalanca il recinto, poi scoperchia il ranch: {A} scappa in mutandoni e il covo è andato."
    ],
    "ferito": [
     "Nel cortile di notte {A} pesta un attrezzo del ranch: il manico risponde dritto in fronte."
    ],
    "male": [
     "Al ranch nasce un vitello che scambia {A} per la mamma: biberon giorno e notte, e la miniera si scorda."
    ]
   },
   "rivali": {
    "ok": [
     "Il toro di {A} fissa i rivali dal cancello: nessuno si muove, e passano la notte intera a guardarsi.",
     "{A} apre il recinto: mandria in marcia verso i rivali, che salgono su un albero e aspettano la sera."
    ],
    "perde": [
     "I rivali si presentano con un mandato del giudice e il ranch passa di mano: {A} fa le valigie."
    ],
    "ferito": [
     "Scappando dai rivali {A} cade in un abbeveratoio gelato: starnuti a non finire."
    ],
    "male": [
     "I rivali offrono per il ranch un sacco di soldi e {A} accetta: il sacco è pieno di fagioli. Si torna a casa."
    ]
   }
  },
  "Vecchio Convento": {
   "tag": "r",
   "canyon": {
    "ok": [
     "I muri spessi del convento di {A} fermano il gelo: nella cucina grande c'è pure la zuppa calda.",
     "Il vento fa dondolare la campana piano piano e la banda di {A} si addormenta a ritmo."
    ],
    "perde": [
     "Di notte il vento fa crollare il tetto del convento in un polverone: {A} scappa dal chiostro."
    ],
    "ferito": [
     "Alle cinque suona la campana: {A} salta dal letto, sbatte nel buio e si fa un livido sul ginocchio."
    ],
    "male": [
     "{A} scopre l'orto del convento, coltiva zucche giganti e vince ogni fiera: basta con l'oro."
    ]
   },
   "rivali": {
    "ok": [
     "{A} si attacca alla campana: i rivali credono sia mezzogiorno e vanno a pranzo, scordando tutto il resto.",
     "I rivali aprono cinquanta porte uguali nel convento di {A}, poi si siedono per terra e si arrendono."
    ],
    "perde": [
     "I rivali occupano il convento e ci aprono un albergo per viaggiatori: {A} resta fuori dalla porta."
    ],
    "ferito": [
     "Fuggendo dalla scala della campana {A} scende tre gradini alla volta col sedere."
    ],
    "male": [
     "I rivali bussano al convento per chiedere scusa, {A} cucina per loro e apre una mensa: niente più oro."
    ]
   }
  },
  "Villaggio sulla Roccia": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il villaggio di {A} sta a ridosso della roccia: il vento passa sopra e sotto, ma dentro non entra.",
     "Le vecchiette del villaggio portano a {A} coperte e frittelle: il gelo del canyon perde la partita."
    ],
    "perde": [
     "Una frana stacca la roccia e il villaggio scivola a valle. {A} è su un masso, sano."
    ],
    "ferito": [
     "Di notte {A} si alza in fretta nel vicolo stretto del villaggio e si graffia i gomiti."
    ],
    "male": [
     "Le vecchiette del villaggio insegnano la maglia a {A}: ora vende calzini a mezza contea e lascia l'oro."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali salgono la scaletta, e le vecchiette li cacciano col mattarello: {A} applaude dalla finestra.",
     "{A} tira su la scala di corda del villaggio: i rivali aspettano sotto, si beccano il bucato in testa e vanno."
    ],
    "perde": [
     "I rivali fanno amicizia con il villaggio e le vecchiette li adottano: a {A} tocca andarsene."
    ],
    "ferito": [
     "Saltando da un tetto all'altro per scappare {A} atterra sui panni stesi e si impiglia nel filo."
    ],
    "male": [
     "I rivali lasciano le vecchiette a combinare un matrimonio per {A}: nozze a maggio e tanti saluti all'oro."
    ]
   }
  },
  "Rifugio sulla Montagna": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il rifugio di {A} ha la stufa accesa e le coperte di lana: la neve può fare quello che vuole.",
     "Il temporale scuote il rifugio di {A}, che regge come una roccia: la banda si gioca le noci a carte."
    ],
    "perde": [
     "La valanga porta il rifugio giù per il pendio: {A} esce dalla finestra in tempo e lo saluta."
    ],
    "ferito": [
     "Di notte {A} esce a prendere legna e torna con il naso di un bel color lampone dal freddo."
    ],
    "male": [
     "In cima alla montagna {A} fa i sorbetti con la neve, li vende a tutti e la miniera non interessa più."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali arrivano in cima senza fiato, chiedono un bicchiere d'acqua e scendono: {A} li saluta.",
     "{A} fa rotolare una palla di neve dal sentiero: i rivali la vedono crescere e corrono a valle."
    ],
    "perde": [
     "I rivali pagano prima di {A} la tassa sul rifugio e il padrone consegna a loro la chiave."
    ],
    "ferito": [
     "Fuggendo sul ghiaccio {A} scivola in un cumulo di neve e ne esce col sedere di ghiaccio."
    ],
    "male": [
     "I rivali sbattono la porta del rifugio e viene giù la neve: {A} uscirà col disgelo, a miniera assegnata."
    ]
   }
  },
  "Galleria della Ferrovia": {
   "tag": "",
   "canyon": {
    "ok": [
     "Fuori diluvia, ma nella galleria di {A} non cade una goccia e il fuoco scoppietta tra i binari.",
     "Il vento fischia a un'imboccatura e esce dall'altra: la banda di {A} dorme nella nicchia degli operai."
    ],
    "perde": [
     "I lavori ripartono all'alba, gli operai murano l'imbocco e {A} esce con la coperta sotto il braccio."
    ],
    "ferito": [
     "Nella galleria di {A} un treno fischia a mezzanotte: un salto dal letto, una testata sulla volta."
    ],
    "male": [
     "Un treno si ferma nella galleria, {A} sale a chiedere l'ora e si ritrova al mare con un gelato in mano."
    ]
   },
   "rivali": {
    "ok": [
     "{A} soffia in un tubo che fa «ciuf ciuf»: i rivali salgono sul binario a aspettare il treno per tornare.",
     "I rivali entrano da un lato della galleria, {A} esce dall'altro e chiude il passaggio con un carrello."
    ],
    "perde": [
     "Arrivano gli ingegneri con la dinamite per allargare il passaggio: {A} si allontana e il covo salta."
    ],
    "ferito": [
     "Un carrello passa a tutta velocità: {A} si schiaccia contro il muro e ne esce color carbone."
    ],
    "male": [
     "Il capotreno trova {A} in galleria e offre un posto da bigliettaio: divisa, fischietto e niente miniera."
    ]
   }
  },
  "Banca Abbandonata": {
   "tag": "",
   "canyon": {
    "ok": [
     "Nel caveau della banca di {A} non entra il vento: si dorme su sacchi vuoti e con la porta chiusa.",
     "Il temporale scuote la città ma la banca di {A} ha muri da cassaforte: la banda russa serena."
    ],
    "perde": [
     "La bufera porta via il tetto della banca e le carte vecchie volano: {A} esce col salvadanaio."
    ],
    "ferito": [
     "Di notte la porta pesante della banca si chiude sul pollice di {A}: che urlo!"
    ],
    "male": [
     "{A} trova i vecchi registri e scopre che la miniera è piena di debiti: banda sciolta, tutti a casa."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali si buttano sulla cassaforte vuota e {A} li chiude dentro a riflettere finché chiedono scusa.",
     "I rivali vedono la porta blindata, rinunciano e vanno a fare la fila in un'altra banca: {A} saluta."
    ],
    "perde": [
     "Il banchiere torna con la chiave e un notaio: la banca riapre, e {A} deve uscire col materasso."
    ],
    "ferito": [
     "Nascondendosi dietro lo sportello {A} batte la fronte sul vetro che credeva aperto."
    ],
    "male": [
     "I rivali chiedono un prestito alla banca di {A}, che per gentilezza dice sì a tutti: cassa vuota, e a casa."
    ]
   }
  },
  "Cantina Sotto il Saloon": {
   "tag": "",
   "canyon": {
    "ok": [
     "Nella cantina di {A} il calore del saloon di sopra scende dalle assi: casse di gazzosa e nessun coyote.",
     "La pioggia batte fuori, ma in cantina {A} si fa un letto di sacchi e il pianista suona la ninna nanna."
    ],
    "perde": [
     "Una notte di pioggia allaga la cantina fino al soffitto: {A} risale a galla su una botte."
    ],
    "ferito": [
     "Nel buio della cantina una bottiglia di gazzosa salta in aria e colpisce {A} sul naso."
    ],
    "male": [
     "{A} beve troppe gazzose in cantina e promette al dottore di curarsi: un anno a brodo, niente miniera."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali cercano il covo, ma si fermano al bancone per una gazzosa: sotto, {A} trattiene le risate.",
     "{A} copre la botola col pianoforte: i rivali ci ballano sopra, si stancano e si addormentano lì."
    ],
    "perde": [
     "I rivali raccontano tutto all'oste, che riprende la cantina per le sue casse: {A} sloggia."
    ],
    "ferito": [
     "Scappando su per la scala {A} sbatte la testa sulla botola chiusa: stelline."
    ],
    "male": [
     "L'oste sente i rivali cantare con {A} e li invita: la serata dura una settimana e la corsa finisce."
    ]
   }
  },
  "Battello Arenato": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il battello di {A} ha cuccette con materassi veri: la banda dorme come in crociera.",
     "Il temporale dondola il battello di {A} quel tanto che basta: si dorme meglio che in culla."
    ],
    "perde": [
     "La piena della notte libera il battello, che salpa senza nessuno: {A} lo guarda filare via."
    ],
    "ferito": [
     "Di notte la sirena del battello scatta da sola: {A} cade dalla cuccetta sul ginocchio."
    ],
    "male": [
     "Di notte il battello di {A} prende il largo, attracca a una festa sul fiume e nessuno torna più indietro."
    ]
   },
   "rivali": {
    "ok": [
     "{A} suona la sirena e i rivali pensano che il battello parta davvero: saltano in acqua.",
     "I rivali salgono a bordo, {A} toglie la passerella e loro restano sul ponte a discutere."
    ],
    "perde": [
     "I rivali legano il battello ai cavalli, lo trascinano al fiume e se ne vanno con lui. {A} resta a terra."
    ],
    "ferito": [
     "Scappando sul ponte bagnato {A} fa una scivolata sulla tavola e si sbuccia il mento."
    ],
    "male": [
     "I rivali salgono sul battello e {A}, per l'emozione, molla gli ormeggi: prossima fermata, il mare."
    ]
   }
  },
  "Stanza Dietro la Libreria": {
   "tag": "",
   "canyon": {
    "ok": [
     "La stanza segreta di {A} è tiepida e silenziosa: si dorme tra i libri senza sentire un coyote.",
     "Il temporale fa baccano fuori, ma la banda di {A} è ben chiusa dietro i libri e legge una storia."
    ],
    "perde": [
     "Il fulmine brucia la libreria e con lei la stanza segreta: {A} esce con tre romanzi in braccio."
    ],
    "ferito": [
     "Di notte {A} prende un libro dallo scaffale alto e tutta la fila cade giù: piedi pestati."
    ],
    "male": [
     "{A} trova nella libreria un libro sul giro del mondo e parte al mattino con la valigia: addio miniera."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali frugano in tutta la casa ma nessuno tira il libro giusto: {A} li sente dietro lo scaffale.",
     "{A} apre la libreria di colpo: i rivali svengono dallo spavento e si svegliano con un bicchiere di latte."
    ],
    "perde": [
     "I rivali bruciano i libri per scaldarsi e la porta segreta resta nuda: per {A} il covo è finito."
    ],
    "ferito": [
     "La libreria si richiude sul didietro di {A} mentre i rivali sono in casa: ahi, silenzio!"
    ],
    "male": [
     "Un rivale legge dietro la libreria una poesia e {A} scoppia a piangere: torna a casa a scrivere alla mamma."
    ]
   }
  },
  "Villa del Governatore": {
   "tag": "r",
   "canyon": {
    "ok": [
     "Nella villa del governatore ci sono lenzuola stirate: {A} si addormenta col sorriso sul cuscino.",
     "Il governatore è in viaggio e il suo camino scoppietta: la banda di {A} cena col servizio buono."
    ],
    "perde": [
     "Il governatore rientra in anticipo, trova i piedi di {A} sul tavolo e riprende la villa."
    ],
    "ferito": [
     "Nel buio della villa {A} urta un busto del governatore, che dondola e picchietta sul naso."
    ],
    "male": [
     "{A} trova la divisa da governatore, la prova per gioco, gli abitanti applaudono e resta a governare."
    ]
   },
   "rivali": {
    "ok": [
     "{A} parla dal balcone con la parrucca del governatore: i rivali pagano una multa e chiedono la ricevuta.",
     "Il maggiordomo di {A} dice che il governatore è a tavola, e i rivali aspettano in giardino fino a notte."
    ],
    "perde": [
     "I rivali avvisano il governatore, che arriva con le guardie: {A} deve lasciare la villa di corsa."
    ],
    "ferito": [
     "Scappando dalla finestra della villa {A} atterra in una siepe di rose: graffi sulle gambe."
    ],
    "male": [
     "Il governatore torna e nomina {A} giardiniere delle sue rose: stipendio fisso e della miniera non si parla."
    ]
   }
  },
  "Vagone Blindato": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il vagone di {A} ha pareti di ferro e la stufa: dentro si gioca a carte mentre fuori tuona.",
     "I coyote graffiano il ferro del vagone, si fanno male alle unghie e vanno via: {A} si volta nel letto."
    ],
    "perde": [
     "Una locomotiva aggancia per sbaglio il vagone blindato: {A} lo vede partire con il cuscino."
    ],
    "ferito": [
     "Il ferro del vagone di notte è un ghiaccio: {A} ci appoggia la guancia e resta col muso gelato."
    ],
    "male": [
     "Il capotreno attacca il vagone con {A} che dorme dentro: al risveglio c'è il mare e la miniera chi la vede."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali picconano il portello per ore e si rompono i picconi: {A} apre uno sportellino e saluta.",
     "I rivali chiedono la combinazione, {A} detta venti numeri a caso e loro li provano tutta la notte."
    ],
    "perde": [
     "I rivali portano un carro col gancio e trascinano via il vagone: {A} salta giù in tempo."
    ],
    "ferito": [
     "{A} chiude il portello in faccia ai rivali e si schiaccia un dito dentro: ohi ohi."
    ],
    "male": [
     "La ferrovia chiede a {A} il conto dei graffi sul vagone: per pagarlo si scarica merci tutto l'anno."
    ]
   }
  },
  "Segheria": {
   "tag": "r",
   "canyon": {
    "ok": [
     "Nella segheria di {A} c'è un mare di segatura soffice: ci si tuffa dentro e il gelo non arriva.",
     "Con la sega spenta e il fuoco di scarti, la segheria di {A} diventa la cucina più calda del canyon."
    ],
    "perde": [
     "Il temporale fa rotolare i tronchi e la segheria si smonta: {A} scappa con un asse sotto braccio."
    ],
    "ferito": [
     "Di notte {A} rotola nella segatura e si ritrova con una scheggia nel fondoschiena."
    ],
    "male": [
     "{A} scopre il profumo della resina e giura di vivere nel bosco: alla miniera non ci torna."
    ]
   },
   "rivali": {
    "ok": [
     "{A} mette in moto la sega: il fracasso è tale che i rivali si tappano le orecchie e perdono la strada.",
     "{A} fa piovere un sacco di segatura sui rivali, che si grattano tanto da dover correre al fiume."
    ],
    "perde": [
     "I rivali comprano la segheria dal boscaiolo per due soldi: {A} deve andarsene con il cappotto."
    ],
    "ferito": [
     "Nascondendosi tra le assi {A} si prende una tavola sul piede e saltella."
    ],
    "male": [
     "I rivali segano il pavimento della segheria intorno a {A}, come nei fumetti: tuffo nel fiume e a casa."
    ]
   }
  },
  "Magazzino dell'Esercito": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il magazzino di {A} è pieno di brande e coperte: ognuno ne prende sei e dorme come un generale.",
     "Il vento ulula, la banda di {A} apre una cassa e trova calze di lana: notte calda per tutti."
    ],
    "perde": [
     "La grandine sfonda il tetto, i soldati arrivano a fare inventario e {A} si allontana di soppiatto."
    ],
    "ferito": [
     "{A} tira una coperta in cima al mucchio e una pila di scarponi crolla sulla sua testa."
    ],
    "male": [
     "I soldati scambiano {A} per la recluta nuova: addio miniera, c'è da marciare fino a primavera."
    ]
   },
   "rivali": {
    "ok": [
     "{A} indossa un berretto trovato in cassa e grida «Attenti!»: i rivali si mettono in riga e vanno.",
     "I rivali vedono le casse di {A}, credono di essere in caserma e marciano in fila fino fuori dal campo."
    ],
    "perde": [
     "Un colonnello arriva con le carte del magazzino e ci piazza i suoi soldati: {A} esce con un solo stivale."
    ],
    "ferito": [
     "Fuggendo tra le casse {A} sbatte il ginocchio su una piena di pentole: che concerto!"
    ],
    "male": [
     "I rivali fanno la spia: un sergente arruola {A} a pelare patate fino al congedo."
    ]
   }
  },
  "Fattoria Isolata": {
   "tag": "",
   "canyon": {
    "ok": [
     "Alla fattoria di {A} il fuoco scoppietta, sul tavolo c'è minestra calda e il vento bussa invano.",
     "Il cane della fattoria abbaia al primo rumore strano: era un sacco vuoto, e {A} torna a dormire."
    ],
    "perde": [
     "Un uragano strappa la fattoria dalle fondamenta e la posa in un altro stato: {A} saluta."
    ],
    "ferito": [
     "All'alba il gallo canta nell'orecchio di {A}, che salta dal letto e batte il mento sul comodino."
    ],
    "male": [
     "{A} impara a fare il pane in fattoria, apre un forno in paese e la miniera resta là."
    ]
   },
   "rivali": {
    "ok": [
     "Il tacchino di {A} soffia e gonfia il petto davanti ai rivali: fanno dietrofront senza discutere.",
     "{A} mette al lavoro i rivali: chi vuole entrare prima spala il letame. Se ne vanno subito."
    ],
    "perde": [
     "I rivali raccontano al banchiere che la fattoria ha oro, lui la sequestra e {A} parte a piedi."
    ],
    "ferito": [
     "Scappando dal fienile {A} finisce dritto nel truogolo: mangime tra i capelli per un giorno."
    ],
    "male": [
     "La cuoca rivale assaggia la minestra di {A} e propone una trattoria insieme: della miniera chi parla più?"
    ]
   }
  },
  "Saloon Chiuso per Ferie": {
   "tag": "",
   "canyon": {
    "ok": [
     "{A} accende la stufa del saloon chiuso, apre una gazzosa e si gode il temporale dal bancone.",
     "Il pianoforte a rulli del saloon suona da solo tutta la notte e copre ogni rumore: {A} russa."
    ],
    "perde": [
     "Il vento sfonda le porte a battente e le sedie escono in fila: {A} saluta il saloon che vola."
    ],
    "ferito": [
     "{A} si addormenta sul biliardo e si sveglia con una palla nel fianco."
    ],
    "male": [
     "{A} serve un caffè a un viandante, poi a cento: il saloon è pieno e la miniera si fa aspettare."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali vedono il cartello «Chiuso per ferie» e, da persone educate, ripassano a settembre: {A} ride.",
     "{A} si mette il grembiule e dice «Siamo chiusi!»: i rivali chiedono scusa e girano i tacchi."
    ],
    "perde": [
     "L'oste torna dalle ferie abbronzato, trova la banda in pigiama e butta {A} in strada col materasso."
    ],
    "ferito": [
     "Fuggendo dal retro {A} inciampa in una sedia e finisce col naso in una torta di ieri."
    ],
    "male": [
     "I rivali ordinano da bere al saloon di {A} e pagano con la mappa della miniera. ¦ Falsa. Si va fuori strada."
    ]
   }
  },
  "Stalla": {
   "tag": "",
   "canyon": {
    "ok": [
     "La banda di {A} si stende sulla paglia vicino ai cavalli, che scaldano l'aria: notte tranquilla.",
     "Il temporale bussa e i cavalli della stalla non si scompongono: {A} si fida e torna a dormire."
    ],
    "perde": [
     "Il vento spalanca il portone e i cavalli si portano via mezza stalla: {A} guarda dal fieno."
    ],
    "ferito": [
     "Un cavallo scambia i capelli di {A} per fieno e ne mastica un ciuffo."
    ],
    "male": [
     "{A} si affeziona a un puledro, promette di allevarlo e la miniera diventa l'ultimo pensiero."
    ]
   },
   "rivali": {
    "ok": [
     "Il mulo di {A} scalcia un secchio dritto sul cappello del capo rivale: la banda rivale cambia strada.",
     "{A} sta nel box del cavallo più alto: i rivali guardano solo per terra e tirano dritto."
    ],
    "perde": [
     "Il padrone della stalla la affitta ai rivali per due dollari di più: {A} deve sloggiare."
    ],
    "ferito": [
     "{A} si nasconde nella mangiatoia e un cavallo lecca tutto quello che trova: ciuffo dritto per giorni."
    ],
    "male": [
     "I rivali liberano le mucche e {A} promette al fattore di riprenderle tutte: ne mancano ancora novanta."
    ]
   }
  },
  "Pollaio": {
   "tag": "r",
   "canyon": {
    "ok": [
     "La banda si stringe tra le galline di {A}, soffici come cuscini: fuori può gelare quanto vuole.",
     "Il coyote si avvicina, le galline fanno un concerto e lui scappa: {A} si rigira e dorme."
    ],
    "perde": [
     "La bufera sradica il pollaio e le galline volano in tutte le direzioni: {A} resta col becchime."
    ],
    "ferito": [
     "Il gallo decide che il naso di {A} è un chicco di granturco: beccata alle quattro."
    ],
    "male": [
     "{A} raccoglie venti uova in una notte, fa i conti e decide che il pollaio è la vera miniera."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali entrano e il gallo gli vola in faccia uno per uno: la banda di {A} non muove un dito.",
     "{A} si nasconde nel nido sotto le piume: i rivali vedono una chioccia enorme e tolgono il cappello."
    ],
    "perde": [
     "I rivali comprano le galline e il pollaio al mercato: {A} resta con le piume nei capelli."
    ],
    "ferito": [
     "Fuggendo dal pollaio {A} scivola su un uovo e finisce col sedere in una frittata."
    ],
    "male": [
     "I rivali aprono il pollaio e il gallo sceglie {A} come capo: ora canta all'alba, e di giorno crolla dal sonno."
    ]
   }
  },
  "Soffitta della Zia": {
   "tag": "",
   "canyon": {
    "ok": [
     "In soffitta la zia porta a {A} coperte fatte a mano e biscotti: la bufera pare una favola.",
     "Il vento batte sul tetto e {A} dorme in un letto di vecchi cappotti della zia: caldo da forno."
    ],
    "perde": [
     "La zia fa le pulizie alle cinque del mattino: {A} finisce sul pianerottolo con il materasso."
    ],
    "ferito": [
     "In soffitta {A} si alza nel buio e saluta una trave con la fronte: un bel livido."
    ],
    "male": [
     "La zia scopre che {A} sa lavorare a maglia e ordina venti calze: la miniera si scorda."
    ]
   },
   "rivali": {
    "ok": [
     "La zia apre ai rivali col mattarello, li fa pulire i piedi e li rimanda a casa: {A} applaude.",
     "{A} tira la scala della botola: i rivali restano al piano di sotto a prendere il tè della zia."
    ],
    "perde": [
     "La zia fa amicizia coi rivali e affitta loro la soffitta: a {A} tocca il divano della vicina."
    ],
    "ferito": [
     "Nascondendosi tra le vecchie scatole {A} si punge con gli aghi da cucito della zia."
    ],
    "male": [
     "La zia scopre tutto, mette {A} a tavola e dice basta miniera: si resta a casa, con la torta."
    ]
   }
  },
  "Casotto del Casellante": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il casotto di {A} ha la stufetta e la lanterna: una notte calda, con i treni che cullano.",
     "Il casotto del casellante è piccolo ma ben chiuso: {A} dorme con il cappello sugli occhi."
    ],
    "perde": [
     "Il vento ribalta il casotto, che rotola fino alla stazione. {A} lo trova usato come edicola."
    ],
    "ferito": [
     "Il casotto è così piccolo che {A} si sveglia con un crampo al collo lungo tutto il giorno."
    ],
    "male": [
     "Alle tre passa il treno, {A} alza la paletta per gioco, sale a salutare e si ritrova al mare in vacanza."
    ]
   },
   "rivali": {
    "ok": [
     "{A} abbassa la sbarra del passaggio a livello: i rivali aspettano il treno che non passa e poi vanno.",
     "I rivali chiedono del treno, {A} indica una direzione qualunque e loro corrono per tre miglia."
    ],
    "perde": [
     "Torna il casellante con il suo panino, rivuole il casotto e {A} deve far posto."
    ],
    "ferito": [
     "Fuggendo dai rivali {A} inciampa nel binario e si sbuccia il palmo della mano."
    ],
    "male": [
     "La ferrovia scopre che {A} fa bene la paletta e offre il posto da casellante: addio miniera."
    ]
   }
  },
  "Granaio dei Topi": {
   "tag": "",
   "canyon": {
    "ok": [
     "I topi del granaio di {A} si accoccolano tutti intorno alla banda: un caldo di pelliccetta.",
     "{A} dà ai topi un pezzo di formaggio e loro fanno la guardia: nessun coyote si avvicina."
    ],
    "perde": [
     "In una notte i topi mangiano le travi del granaio, che crolla: {A} scappa con la coperta."
    ],
    "ferito": [
     "Un topo scambia il dito di {A} per una briciola e gli dà un morsetto di assaggio."
    ],
    "male": [
     "I topi del granaio nominano {A} loro capo: con tanti sudditi non c'è tempo per la miniera."
    ]
   },
   "rivali": {
    "ok": [
     "{A} fischia e cento topi escono insieme: i rivali salgono sulle casse e chiedono pietà.",
     "I rivali vedono un baffetto, saltano sui sacchi gridando «Topi!» e la banda di {A} mangia il pane."
    ],
    "perde": [
     "I rivali portano dieci gatti: i topi traslocano, e {A} li segue via dal granaio."
    ],
    "ferito": [
     "Nascondendosi tra i sacchi {A} si mette a sedere su una trappola per topi: urlo e saltello."
    ],
    "male": [
     "I rivali portano un gatto nel granaio e i topi si nascondono tutti addosso a {A}: fuga fino a casa."
    ]
   }
  },
  "Baracca del Cercatore d'Oro": {
   "tag": "",
   "canyon": {
    "ok": [
     "La baracca di {A} ha la stufa di ghisa, le pentole e le coperte: la bufera fuori non preoccupa.",
     "Nella baracca il vento entra dalle fessure e {A} le tappa con vecchie mappe: notte al caldo."
    ],
    "perde": [
     "Una folata smonta la baracca asse per asse: {A} resta con la stufa in mezzo al nulla."
    ],
    "ferito": [
     "Di notte la pentola appesa cade dalla trave proprio sul piede di {A}."
    ],
    "male": [
     "Il diario del vecchio cercatore dice «L'oro porta solo guai»: {A} ci crede e torna dalla mamma."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali vedono la baracca mezza storta e pensano sia abbandonata: {A} li osserva dalla fessura.",
     "{A} appende il cartello «Febbre dell'oro contagiosa»: i rivali si coprono il naso e girano alla larga."
    ],
    "perde": [
     "Il vecchio cercatore torna col mulo e rivuole la baracca: {A} fa fagotto e saluta."
    ],
    "ferito": [
     "Fuggendo dal retro {A} inciampa in un setaccio e finisce con le ginocchia per terra."
    ],
    "male": [
     "I rivali giocano a dadi nella baracca e {A} punta il proprio posto nella caccia all'oro. Esce il due."
    ]
   }
  },
  "Cella Aperta della Prigione": {
   "tag": "",
   "canyon": {
    "ok": [
     "La cella di {A} ha le sbarre aperte, il tetto solido e la branda: fuori diluvia e dentro si sta bene.",
     "Lo sceriffo porta una coperta e il latte caldo nella cella aperta: {A} dorme come in albergo."
    ],
    "perde": [
     "Lo sceriffo chiude la porta a chiave per le pulizie e la banda di {A} deve trovare un altro posto."
    ],
    "ferito": [
     "La branda della cella si piega a metà di notte: {A} resta col sedere per terra."
    ],
    "male": [
     "Lo sceriffo offre a {A} un posto in cucina, con latte caldo ogni sera: e la miniera chi la vuole?"
    ]
   },
   "rivali": {
    "ok": [
     "I rivali vedono {A} dietro le sbarre e portano un dolce «per consolare», poi tornano al loro campo.",
     "{A} chiude i rivali in cella con un colpo di piede: loro protestano, e fuori si fa merenda."
    ],
    "perde": [
     "I rivali si fanno arrestare apposta per occupare la cella: {A} resta fuori dalla porta."
    ],
    "ferito": [
     "Fuggendo dai rivali {A} batte il gomito sulle sbarre: le stelline gli fanno compagnia."
    ],
    "male": [
     "I rivali chiudono la cella e la chiave sparisce: {A} esce a primavera, quando l'oro è finito."
    ]
   }
  },
  "Deposito dei Carri": {
   "tag": "",
   "canyon": {
    "ok": [
     "{A} sceglie il carro col telo più spesso nel deposito e la banda ci dorme dentro all'asciutto.",
     "Tra ruote e carri il vento non passa: {A} accende un fuocherello e scalda le frittelle."
    ],
    "perde": [
     "Il vento toglie i freni ai carri, che rotolano fuori in fila: {A} resta col deposito vuoto."
    ],
    "ferito": [
     "Nel sonno {A} si gira e batte il ginocchio sul mozzo di una ruota."
    ],
    "male": [
     "{A} dorme sul carro, qualcuno attacca i cavalli e al risveglio è a mille miglia: addio miniera."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali guardano tra le ruote, {A} dà una spinta a un carro vuoto e loro lo inseguono a valle.",
     "{A} salta di carro in carro sotto i teli mentre i rivali sbirciano sempre quello sbagliato."
    ],
    "perde": [
     "I rivali comprano il deposito e portano via tutti i carri: {A} resta col pavimento e basta."
    ],
    "ferito": [
     "Fuggendo sotto un carro {A} si sbuccia la schiena sul telaio."
    ],
    "male": [
     "I rivali smontano la ruota al carro nell'officina e {A} la rimonta quadrata: fino alla miniera non ci arriva."
    ]
   }
  },
  "Dispensa del Cuoco": {
   "tag": "",
   "canyon": {
    "ok": [
     "Nella dispensa di {A} ci sono barili, sacchi e salami: si cena bene e si dorme sui sacchi di riso.",
     "Fuori tuona, ma {A} apre un barattolo di marmellata e passa la paura: notte dolcissima."
    ],
    "perde": [
     "Il cuoco torna, mette il lucchetto e conta i biscotti: {A} deve andarsene con le briciole."
    ],
    "ferito": [
     "{A} mangia troppi fagioli in dispensa: notte di borbottii e pancia gonfia."
    ],
    "male": [
     "{A} mangia tutta la marmellata, promette al cuoco di ripagarla e lava piatti fino a primavera."
    ]
   },
   "rivali": {
    "ok": [
     "{A} rovescia un sacco di ceci sulla porta: i rivali scivolano in fila e restano in un mucchio di gambe.",
     "I rivali si riempiono di biscotti e si addormentano in dispensa, mentre {A} se ne va in punta di piedi."
    ],
    "perde": [
     "I rivali svuotano la dispensa e portano via pure gli scaffali: {A} resta con un barattolo."
    ],
    "ferito": [
     "{A} si nasconde nel barile della farina e ne esce in una nuvola bianca, starnutendo a raffica."
    ],
    "male": [
     "I rivali lasciano una torta gigante nella dispensa e {A} ci casca: mal di pancia fino alla fine della caccia."
    ]
   }
  },
  "Cantina delle Patate": {
   "tag": "",
   "canyon": {
    "ok": [
     "La cantina di {A} è fresca d'estate e tiepida di notte: tra le patate si dorme senza un brivido.",
     "Il temporale non arriva sottoterra: {A} cuoce patate sotto la cenere e la banda fa festa."
    ],
    "perde": [
     "La pioggia allaga la cantina e le patate galleggiano via: {A} sale in superficie su un cesto."
    ],
    "ferito": [
     "Nella cantina un sacco di patate crolla sulla schiena di {A}: adesso cammina guardandosi gli stivali."
    ],
    "male": [
     "{A} pianta le patate germogliate, il raccolto è enorme e si vende al mercato: l'oro non serve più."
    ]
   },
   "rivali": {
    "ok": [
     "{A} si copre di sacchi tra le patate: i rivali ne riempiono un cesto per la cena e si scordano la banda.",
     "{A} fa rotolare un mucchio di patate sotto la botola: i rivali scivolano e rinunciano."
    ],
    "perde": [
     "I rivali svuotano la cantina per fare il purè a tutta la contea: {A} resta senza covo."
    ],
    "ferito": [
     "Nascondendosi al buio {A} scivola su una patata e atterra sul gomito: che male alla punta!"
    ],
    "male": [
     "I rivali chiudono la cantina e {A} mangia patate per tre settimane: esce che la miniera è già di altri."
    ]
   }
  },
  "Barile Vuoto": {
   "tag": "",
   "canyon": {
    "ok": [
     "{A} si infila nel barile con un cuscino: il vento gira intorno e non trova un solo buco.",
     "Nel barile di {A} c'è ancora l'odore di mele: notte calda, stretta e profumata."
    ],
    "perde": [
     "Il barile si mette a rotolare giù per il canyon: {A} salta fuori in tempo e lo vede sparire."
    ],
    "ferito": [
     "{A} si addormenta nel barile con le ginocchia al mento e al mattino cammina come un granchio."
    ],
    "male": [
     "{A} dorme nel barile, che rotola nel fiume e approda a un'isola di pescatori: ci si resta, felici."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali appoggiano sul barile un cesto di frittelle e {A}, da dentro, se le mangia una a una.",
     "{A} spinge il barile da dentro: rotola tra i rivali come un birillo e li stende tutti."
    ],
    "perde": [
     "Un rivale riempie il barile d'acqua per i cavalli: {A} salta fuori gocciolando e saluta il covo."
    ],
    "ferito": [
     "Un rivale dà un calcio al barile per vedere se è vuoto: {A} dentro ha le orecchie che fischiano."
    ],
    "male": [
     "I rivali fanno rotolare il barile con {A} dentro fino alla stazione: si parte e non si torna."
    ]
   }
  },
  "Sotto il Tavolo del Saloon": {
   "tag": "r",
   "canyon": {
    "ok": [
     "La pioggia frusta il saloon, ma sotto il tavolo di {A} ci sono un tappeto e un gran tepore: si dorme.",
     "Sotto il tavolo {A} si fa un letto coi cappotti lasciati lì: la tovaglia chiude fuori gli spifferi."
    ],
    "perde": [
     "Il barista rovescia il tavolo per lavare: la banda di {A} esce con le carte in mano."
    ],
    "ferito": [
     "Un cliente si siede e stira le gambe: uno stivale finisce dritto nella pancia di {A}."
    ],
    "male": [
     "{A} impara ogni trucco sbirciando le carte e promette al barista di insegnarli: addio miniera."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali si siedono proprio a quel tavolo: {A} lega loro i lacci insieme e se la svigna.",
     "La tovaglia tocca terra: i rivali frugano il saloon e nessuno guarda sotto, dove {A} trattiene il fiato."
    ],
    "perde": [
     "I rivali vincono il tavolo a carte e se lo portano via: la banda di {A} resta sul pavimento."
    ],
    "ferito": [
     "Un rivale fa cadere una fiche, si china e sbatte la testa contro quella di {A}: stelline."
    ],
    "male": [
     "I rivali si siedono proprio a quel tavolo: {A} resta sotto fermo due giorni e perde l'appuntamento con l'oro."
    ]
   }
  },
  "Coperta Stesa sul Filo": {
   "tag": "",
   "canyon": {
    "ok": [
     "{A} si mette dalla parte sotto vento della coperta stesa: il vento si ferma lì, e si dorme.",
     "Il filo tiene e la coperta di {A} fa da tendina: sul sacco a pelo non arriva nemmeno una goccia."
    ],
    "perde": [
     "La bufera strappa la coperta dal filo e la porta oltre il monte: per {A} il covo è finito."
    ],
    "ferito": [
     "La coperta bagnata sventola in faccia a {A} tutta la notte: naso rosso e orecchie congelate."
    ],
    "male": [
     "{A} rammenda la coperta tanto bene che arriva la fila dal paese: si apre una sartoria e la miniera si scorda."
    ]
   },
   "rivali": {
    "ok": [
     "{A} muove la coperta da dietro: i rivali credono a un fantasma educato e posano lì una tazza di caffè.",
     "I rivali sbattono contro la coperta, ci si avvolgono e finiscono a terra: {A} se la ride."
    ],
    "perde": [
     "I rivali se la mettono sulle spalle come poncho e se ne vanno: il covo di {A} è partito."
    ],
    "ferito": [
     "{A} si nasconde dietro la coperta, ma il filo si spezza e l'intera coperta crolla in testa."
    ],
    "male": [
     "Una vecchietta riconosce la sua coperta addosso a {A} e, per farsi perdonare, tocca tessere fino all'estate."
    ]
   }
  },
  "Tinozza del Bagno": {
   "tag": "r",
   "canyon": {
    "ok": [
     "{A} riempie la tinozza di acqua calda e ci passa la notte: il canyon può soffiare quanto vuole.",
     "Capovolta, la tinozza di {A} fa da tettuccio: la grandine ci batte sopra e la banda sotto dorme."
    ],
    "perde": [
     "Un temporale riempie la tinozza fino all'orlo, e la porta a valle come una barca: {A} resta sulla riva."
    ],
    "ferito": [
     "{A} si addormenta nella tinozza fredda e si sveglia con la pelle tutta rugosa e un raffreddore."
    ],
    "male": [
     "{A} scopre che il bagno caldo è la vera felicità e giura di non uscirne: niente miniera."
    ]
   },
   "rivali": {
    "ok": [
     "{A}, con la schiuma fino al naso, urla «Sto facendo il bagno!»: i rivali chiudono gli occhi e tornano domani.",
     "{A} rovescia la tinozza e l'onda di schiuma porta i rivali giù per il sentiero."
    ],
    "perde": [
     "I rivali si fanno il bagno nella tinozza, poi se la portano via: {A} rimane in asciugamano."
    ],
    "ferito": [
     "Scappando con il solo asciugamano, {A} si sbuccia i piedi sulla ghiaia."
    ],
    "male": [
     "I rivali portano via i vestiti mentre {A} è nella tinozza: si torna a casa col secchio, e non se ne parla più."
    ]
   }
  },
  "Gabinetto in Cortile": {
   "tag": "r",
   "canyon": {
    "ok": [
     "{A} si chiude nel gabinetto in cortile con una candela e una rivista: fuori la bufera non entra.",
     "Il gabinetto di {A} ha il catenaccio e la mezzaluna sulla porta: coyote a parte, si dorme seduti."
    ],
    "perde": [
     "Una raffica solleva il gabinetto e lo scaraventa nel torrente: {A} era fuori a cercare carta."
    ],
    "ferito": [
     "Una notte sul trono: {A} si alza con le gambe addormentate e un cerchio stampato sulle cosce."
    ],
    "male": [
     "Il catenaccio si blocca e {A} passa la mattina là dentro: la miniera intanto ha trovato un padrone."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali bussano, {A} risponde «Occupato!» e loro, per educazione, aspettano fino a notte.",
     "{A} chiude il catenaccio e fa un verso terribile: i rivali decidono di andare in un altro posto."
    ],
    "perde": [
     "I rivali si fermano in fila davanti al gabinetto di {A} e non se ne vanno più: il posto ora è loro."
    ],
    "ferito": [
     "Sbirciando dalla mezzaluna {A} si becca la porta sul naso da un rivale che spinge."
    ],
    "male": [
     "I rivali fanno la fila al gabinetto e {A} non esce per la vergogna: finita la fila, è finito anche l'oro."
    ]
   }
  },
  "Cuccia del Cane": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il cane di casa accoglie {A} nella cuccia: un abbraccio peloso e niente spifferi.",
     "Nella cuccia di {A} si sta stretti, ma il cane fa la guardia e ringhia ai coyote: notte serena."
    ],
    "perde": [
     "La piena porta via la cuccia galleggiando col cane dentro, che si gode il viaggio: {A} resta a piedi."
    ],
    "ferito": [
     "Il cane si gira nel sonno e {A} si ritrova con una zampa nell'occhio."
    ],
    "male": [
     "Il cane di casa ha una cucciolata e {A} si mette a badare ai piccoli: della miniera non se ne parla più."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali si avvicinano, il cane di {A} abbaia come un leone e loro gli cedono i panini per la merenda.",
     "I rivali vedono una cuccia con scritto «Cane feroce» e fanno il giro largo: {A} è dentro a ridere."
    ],
    "perde": [
     "Il cane si fa comprare dai rivali con una salsiccia e li lascia entrare: {A} esce a quattro zampe."
    ],
    "ferito": [
     "Uscendo di corsa dalla cuccia {A} batte la schiena sul tettuccio."
    ],
    "male": [
     "I rivali lanciano un bastone e {A}, dalla cuccia, d'istinto lo riporta. Figura terribile: si cambia contea."
    ]
   }
  },
  "Dietro le Tende": {
   "tag": "",
   "canyon": {
    "ok": [
     "{A} si arrotola nelle tende pesanti della finestra: fuori piove, e dentro si sta come in un bozzolo.",
     "Le tende fanno scudo agli spifferi e {A} si addormenta in piedi, con la punta degli stivali fuori."
    ],
    "perde": [
     "Il vento spalanca la finestra e le tende volano sui tetti: {A} resta senza paravento."
    ],
    "ferito": [
     "Le tende di {A} sono piene di polvere: starnuti a raffica fino al canto del gallo."
    ],
    "male": [
     "Tra le tende {A} scopre il talento della sartoria: cuce abiti per la contea e la miniera non serve più."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali vedono due stivali sotto la tenda di {A} e scappano: sembra un gigante in agguato.",
     "{A} fa un «buu» da dietro la tenda che si muove: i rivali giurano che la casa è stregata."
    ],
    "perde": [
     "Un rivale vuole farsi un mantello con le tende, le strappa via e {A} resta in mezzo alla stanza."
    ],
    "ferito": [
     "Il bastone delle tende cade proprio sulla spalla di {A} mentre i rivali sono in casa."
    ],
    "male": [
     "I rivali tirano le tende e trovano {A} col naso dipinto dai fiori: ridono, e la banda cambia contea."
    ]
   }
  },
  "Carriola Rovesciata": {
   "tag": "",
   "canyon": {
    "ok": [
     "La carriola rovesciata di {A} è un tettuccio perfetto: la testa sta asciutta e si dorme.",
     "Il vento sbatte contro il fondo della carriola e gira al largo: {A} sotto russa piano."
    ],
    "perde": [
     "La bufera fa volare via la carriola sulla sua ruota: {A} la insegue un po' e poi rinuncia."
    ],
    "ferito": [
     "Nel sonno {A} dà un calcio alla carriola, che si rigira e atterra sul naso: gonfio come un fico."
    ],
    "male": [
     "{A} si addormenta nella carriola e qualcuno la spinge fino al paese dopo: là c'è una fiera, e ci resta."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali vedono una carriola in mezzo al prato, ci si siedono per mangiare: {A} sotto aspetta paziente.",
     "{A} fa sobbalzare la carriola con la schiena: i rivali credono che sia stregata e scappano urlando."
    ],
    "perde": [
     "I rivali si portano via la carriola per caricarci i bagagli: {A} resta a cielo aperto."
    ],
    "ferito": [
     "Un rivale si siede sulla carriola: {A} sotto resta schiacciato come una crostata."
    ],
    "male": [
     "I rivali fanno ribaltare la carriola di {A} in un ruscello: influenza, letto e niente miniera."
    ]
   }
  },
  "Sotto il Pianoforte": {
   "tag": "",
   "canyon": {
    "ok": [
     "{A} dorme sotto il pianoforte, che ripara come una tettoia: il temporale sembra un concerto.",
     "Sotto la coda del piano {A} ha un tappeto e il caldo: il vento non ci arriva nemmeno."
    ],
    "perde": [
     "Il proprietario del saloon vende il pianoforte all'alba: {A} si sveglia all'aperto e senza covo."
    ],
    "ferito": [
     "Di notte un topo passeggia sui tasti: {A} si alza di colpo e sbatte la testa sotto il piano."
    ],
    "male": [
     "{A} dorme sotto il piano e sogna di fare musica: al mattino compra un biglietto per il conservatorio."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali entrano e {A} suona i tasti da sotto: un pianoforte che suona da solo! Fuggono dalla finestra.",
     "Un rivale suona una canzone lì sopra, gli altri cantano e nessuno guarda giù: {A} sguscia via."
    ],
    "perde": [
     "I rivali vendono il pianoforte a un circo e lo portano via in quattro: addio covo di {A}."
    ],
    "ferito": [
     "Un rivale preme il pedale col piede proprio sulla mano di {A}: ahi, ma in silenzio."
    ],
    "male": [
     "I rivali sentono {A} cantare da sotto il piano e offrono una tournée: la miniera resta agli altri."
    ]
   }
  },
  "Sotto il Letto": {
   "tag": "",
   "canyon": {
    "ok": [
     "{A} si infila sotto il letto col cuscino: il temporale fa fracasso, ma là sotto si dorme di gusto.",
     "Sotto il letto di {A} ci sono calzini persi da anni: li infila tutti e i piedi non gelano."
    ],
    "perde": [
     "Il vento sfonda la finestra e il letto vola in cortile: {A} resta senza nascondiglio, ma con un cuscino."
    ],
    "ferito": [
     "Dormendo sotto il letto {A} si sveglia di colpo e batte la testa sulle doghe."
    ],
    "male": [
     "{A} trova sotto il letto un romanzo a puntate, legge tutte le puntate e scorda la miniera."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali guardano nell'armadio, sotto il tavolo, dietro la porta: mai sotto il letto. {A} ride.",
     "{A} esce con una mano e tira un piede al capo rivale, che urla «I mostri!» e scappa."
    ],
    "perde": [
     "I rivali si portano via il letto per dormirci a turno: {A} resta a terra con un cuscino."
    ],
    "ferito": [
     "Un rivale si siede sul letto a molle: {A} sotto si prende tre molle nel fianco."
    ],
    "male": [
     "Il padrone del letto trova {A} e chiede l'affitto: la banda vende i cavalli e torna a casa a piedi."
    ]
   }
  },
  "Tronco Caduto": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il tronco di {A} fa scudo al vento e il muschio è un materasso: la banda dorme stesa dietro.",
     "Il fuoco arde contro il tronco e il caldo rimbalza: {A} non si alza più fino al mattino."
    ],
    "perde": [
     "La piena della notte solleva il tronco e lo porta a valle: {A} resta a terra con la coperta."
    ],
    "ferito": [
     "Di notte una fila di formiche del tronco sale sul collo di {A}: prurito per ore."
    ],
    "male": [
     "{A} intaglia il tronco fino a farne un orso bellissimo e il museo lo vuole: firma, e l'oro non serve."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali si siedono sul tronco, parlano di ricette e si addormentano: {A} passa dietro in punta di piedi.",
     "{A} dà un calcio e il tronco rotola giù: i rivali saltellano fino al fiume e si ritrovano coi piedi a mollo."
    ],
    "perde": [
     "I rivali fanno a pezzi il tronco per la legna: il covo diventa un bel fuoco, e {A} parte."
    ],
    "ferito": [
     "Rannicchiandosi nel tronco cavo {A} si prende una scheggia nella spalla."
    ],
    "male": [
     "I rivali sfidano {A} a chi resta sul tronco che rotola: un bagno nel fiume e, per scommessa, niente oro."
    ]
   }
  },
  "Lazo da Campione": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} sfila col lazo il cappello al forestiero: lui lo rincorre e del duello si scorda.",
     "{A} acchiappa col lazo l'insegna del saloon senza guardare: il rivale molla il duello e chiede lezioni."
    ],
    "perde": [
     "Il rivale chiede di provare il lazo di {A}, ci prende gusto e scappa al circo con tutta la corda."
    ],
    "ferito": [
     "{A} fa roteare il lazo per fare scena e si lega le caviglie da sé: tonfo, sedere indolenzito."
    ],
    "male": [
     "Il lazo di {A} fa un numero così bello in strada che il circo offre un contratto: addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Con il lazo {A} aggancia il carrello che scappa giù per il binario e lo riporta su pieno d'oro.",
     "La frana chiude il passaggio: {A} lancia il lazo al masso in cima, tira, e la galleria si riapre."
    ],
    "perde": [
     "{A} lega il lazo al masso che blocca la galleria: il masso rotola nel pozzo portandosi via la corda."
    ],
    "ferito": [
     "Il lazo di {A} prende il chiodo sbagliato e torna indietro come un elastico: naso rosso e gonfio."
    ],
    "male": [
     "Col lazo {A} ripesca dal pozzo il cane del postino: per premio c'è un posto alle poste. Addio miniera."
    ]
   }
  },
  "Dinamite": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "{A} posa la dinamite a terra e accende un fiammifero: il forestiero corre via senza fare domande.",
     "{A} fa saltare con la dinamite un barile vuoto: al forestiero torna in mente un impegno urgente."
    ],
    "perde": [
     "{A} usa la dinamite per far paura, ma la miccia si bagna nell'abbeveratoio: ora è un bastone inutile."
    ],
    "ferito": [
     "Il botto della dinamite fa volare un barile di farina: il duello è vinto, ma {A} starnutisce per ore."
    ],
    "male": [
     "La dinamite di {A} scoperchia il pollaio del sindaco: toccherà rincorrere galline fino a primavera."
    ]
   },
   "miniera": {
    "ok": [
     "Galleria franata: {A} piazza la dinamite, si tappa le orecchie, e dietro i sassi spunta una vena d'oro.",
     "La dinamite di {A} spacca il masso sul binario: il carrello riparte che è una bellezza."
    ],
    "perde": [
     "{A} accende la dinamite per staccare l'oro: un botto, sassi ovunque, e di candelotti non ne restano."
    ],
    "ferito": [
     "La dinamite apre la galleria, ma la polvere copre tutto: {A} esce con un occhio che lacrima e brucia."
    ],
    "male": [
     "Il botto della dinamite apre una sorgente calda: {A} ci fa i bagni e apre le terme. ¦ Altro che oro."
    ]
   }
  },
  "Carabina di Precisione": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Il forestiero lancia in aria il cappello, {A} lo buca con la carabina: lui va a cercarsi un rammendo.",
     "A mezzogiorno {A} punta la carabina alla campana e la suona tre volte: è ora di pranzo, il rivale va via."
    ],
    "perde": [
     "Il rivale chiede di guardare nel mirino della carabina di {A}, poi sparisce al galoppo senza renderla."
    ],
    "ferito": [
     "Un colpo di carabina trancia la corda del secchio, che cade sul piede di {A}: alluce gonfio."
    ],
    "male": [
     "La carabina di {A} fa cadere il lampione nuovo del sindaco: per ripagarlo si spazza il paese un anno."
    ]
   },
   "miniera": {
    "ok": [
     "Nel buio {A} spara con la carabina al lucchetto del vecchio baule: dentro ci sono pepite dimenticate.",
     "Il carrello è fermo per un gancio incastrato: un colpo di carabina di {A} lo stacca e via, si riparte."
    ],
    "perde": [
     "{A} usa la carabina per puntellare una trave: la trave resiste, la carabina si piega come un gancio."
    ],
    "ferito": [
     "Il colpo di carabina rimbomba nella galleria: a {A} fischiano le orecchie fino all'ora di cena."
    ],
    "male": [
     "La carabina di {A} fa un'eco che non finisce più: meglio aprire una bottega di cuscini, altro che miniera."
    ]
   }
  },
  "Speroni d'Argento": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Gli speroni di {A} brillano sotto il sole: il rivale resta abbagliato e manca il barattolo.",
     "Gli speroni di {A} fanno dlin dlin a tempo di polka: il forestiero si mette a ballare e addio duello."
    ],
    "perde": [
     "Il forestiero ammira troppo gli speroni di {A}: per evitare il duello basta regalarglieli."
    ],
    "ferito": [
     "{A} avanza fiero nella strada, uno sperone si impiglia nell'altro: ginocchio sbucciato."
    ],
    "male": [
     "Gli speroni di {A} brillano tanto che un fotografo vuole un ritratto al giorno: addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Al buio {A} raschia la parete con lo sperone d'argento: sotto la polvere spunta una vena d'oro.",
     "Persi i compagni, {A} batte gli speroni sul binario: dlin, dlin, e tutti ritrovano la strada giusta."
    ],
    "perde": [
     "Uno sperone si incastra nella rotaia: {A} sfila gli stivali e salta via, il carrello se li porta lontano."
    ],
    "ferito": [
     "{A} scende la scala a pioli con gli speroni, ne infila uno nel piolo e scivola: schiena ammaccata."
    ],
    "male": [
     "{A} fa il tip tap sulle rotaie con gli speroni: passa un impresario, e si parte in tournée. Addio oro."
    ]
   }
  },
  "Bussola": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Con il vetro della bussola {A} manda un lampo di sole in faccia al rivale, che spara a vuoto al cielo.",
     "{A} guarda la bussola e dice che il rivale sta a sud: lui si gira a controllare. ¦ Duello vinto."
    ],
    "perde": [
     "Il forestiero confessa di essersi perso: {A} gli presta la bussola e lui se ne va, senza renderla."
    ],
    "ferito": [
     "{A} cammina fissando la bussola per fare scena e finisce contro il palo del saloon: bernoccolo."
    ],
    "male": [
     "Per avere il sole alle spalle {A} segue la bussola fino alla torta di una zia: niente duello né miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Il buio confonde tutti, ma {A} segue la bussola e sbuca proprio davanti al filone d'oro.",
     "Crolla un pezzo di galleria: la bussola indica l'est e {A} porta tutta la banda all'aria aperta."
    ],
    "perde": [
     "La bussola di {A} impazzisce tra i sassi di ferro, gira come una trottola e si rompe in mano."
    ],
    "ferito": [
     "{A} segue la bussola a occhi fissi e non vede la trave bassa: fronte dolorante."
    ],
    "male": [
     "{A} segue la bussola sottoterra e sbuca in riva al mare: ombrellone, e la miniera chi la vuole più."
    ]
   }
  },
  "Frusta da Domatore": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "{A} schiocca la frusta: il cavallo del forestiero scappa e lui deve inseguirlo. Duello annullato.",
     "Con un colpo di frusta {A} spegne la candela sul barile: il rivale applaude e si ritira."
    ],
    "perde": [
     "{A} schiocca la frusta e il rivale, ex domatore, la riconosce come sua: se la riprende e saluta."
    ],
    "ferito": [
     "{A} fa schioccare la frusta troppo vicino: il contraccolpo pizzica il naso e tocca soffiarlo piano."
    ],
    "male": [
     "La frusta di {A} schiocca così bene che il circo offre un numero fisso: si parte, addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Con un colpo di frusta {A} sveglia il mulo che dorme, e lui tira fuori il carrello carico.",
     "La frusta di {A} si avvolge al pezzo d'oro in alto e lo stacca con uno strattone preciso."
    ],
    "perde": [
     "{A} usa la frusta come fune per scendere nel pozzo: si impiglia sul fondo e tocca lasciarla lì."
    ],
    "ferito": [
     "Nello stretto della galleria la frusta di {A} rimbalza e pizzica l'orecchio. Ahi, che bruciore."
    ],
    "male": [
     "Lo schiocco della frusta stacca dal tetto una nuvola di pipistrelli: {A} giura di non scendere mai più."
    ]
   }
  },
  "Lampada da Minatore": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si presenta a mezzogiorno con la lampada accesa: il forestiero ride tanto che non riesce a mirare.",
     "{A} usa il vetro della lampada per riflettere il sole e il duellante, abbagliato, manca il barattolo."
    ],
    "perde": [
     "La lampada di {A} fa da bersaglio nel duello: un colpo al vetro e restano solo cocci e odore d'olio."
    ],
    "ferito": [
     "{A} alza la lampada per fare scena e si scotta due dita sul vetro rovente."
    ],
    "male": [
     "La lampada di {A} attira una falena rarissima: un professore paga per studiarla insieme. Addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Nel buio pesto {A} alza la lampada e scopre una parete che luccica d'oro da cima a fondo.",
     "La frana spegne tutte le luci, tranne la lampada di {A}: la banda esce in fila dietro la fiammella."
    ],
    "perde": [
     "La lampada di {A} cade nell'acqua che allaga la galleria: un ssss, e non si accende più."
    ],
    "ferito": [
     "Con la lampada in mano {A} guarda i soffitti e non il sasso per terra: caviglia storta."
    ],
    "male": [
     "La lampada di {A} illumina una nicchia piena di vecchi romanzi: si legge fino a Pasqua, altro che oro."
    ]
   }
  },
  "Martello da Fabbro": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} batte il martello sulla campana: il forestiero si tappa le orecchie e se ne va.",
     "{A} dà una martellata al palo: l'insegna crolla in mezzo alla strada e il forestiero cambia paese."
    ],
    "perde": [
     "Il rivale è un fabbro senza arnesi: {A} presta il martello per fare pace e non lo rivede più."
    ],
    "ferito": [
     "{A} brandisce il martello con aria feroce, ma pesa troppo e finisce sul suo piede: che male!"
    ],
    "male": [
     "{A} raddrizza col martello la ringhiera del sindaco: arriva un posto da fabbro, e la miniera addio."
    ]
   },
   "miniera": {
    "ok": [
     "Con due martellate {A} raddrizza il binario storto e il carrello pieno d'oro torna a scorrere.",
     "La trave scricchiola: a colpi di martello {A} la blocca con quattro chiodoni, e l'oro dietro è salvo."
    ],
    "perde": [
     "{A} colpisce la roccia e il manico si spezza: la testa del martello rotola giù nel pozzo."
    ],
    "ferito": [
     "{A} mira al chiodo, centra il pollice. Il pollice diventa grosso come una prugna."
    ],
    "male": [
     "Una martellata di {A} apre un vecchio condotto d'acqua: la miniera è un lago, e ci si dà alla pesca."
    ]
   }
  },
  "Argano": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} gira l'argano e sfila le assi da sotto il forestiero: splash nel fango, e lui va a cambiarsi.",
     "Con l'argano {A} issa il carro del forestiero sul tetto del saloon: lui passa il giorno a tirarlo giù."
    ],
    "perde": [
     "Per fare scena {A} attacca l'argano alla statua della piazza: troppo pesante, l'argano va in pezzi."
    ],
    "ferito": [
     "La manovella dell'argano gira da sola e sbatte sul gomito di {A}: che formicolio!"
    ],
    "male": [
     "Con l'argano {A} rimette in piedi il campanile: il paese offre un posto da campanaro. Addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "La galleria è chiusa da un masso enorme: con l'argano {A} lo solleva piano e passa tutta la banda.",
     "{A} aggancia l'argano al carrello fermo e gira la manovella: su, su, fino in cima, con tutto l'oro."
    ],
    "perde": [
     "L'argano di {A} tira troppo, la trave cede e l'arnese finisce sotto una montagna di sassi."
    ],
    "ferito": [
     "{A} gira l'argano con tutta la forza: il carrello sale, la schiena resta piegata a gancio."
    ],
    "male": [
     "L'argano di {A} tira su dal pozzo il gatto del banchiere: per premio, uno sportello in banca. Addio oro."
    ]
   }
  },
  "Coltello da Caccia": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} affetta col coltello un salame enorme: il forestiero sente il profumo e il duello diventa merenda.",
     "{A} taglia col coltello la corda della tenda, che copre il forestiero: lì sotto si sta freschi, e dorme."
    ],
    "perde": [
     "{A} lancia il coltello contro il palo: si pianta così forte che nessuno riesce più a toglierlo."
    ],
    "ferito": [
     "Facendo roteare il coltello {A} si taglia una ciocca di capelli: ne resta un ciuffo ridicolo."
    ],
    "male": [
     "Aspettando il duello {A} intaglia col coltello un cavallino: piovono ordini, e la miniera si scorda."
    ]
   },
   "miniera": {
    "ok": [
     "La corda del secchio è aggrovigliata: un taglio di coltello e {A} tira su l'acqua e una pepita.",
     "Col coltello {A} raschia la roccia e scopre sotto la polvere una vena d'oro lucentissima."
    ],
    "perde": [
     "{A} usa il coltello come leva sul filone: la lama si spezza e resta incastrata nella roccia."
    ],
    "ferito": [
     "Al buio {A} taglia il panino col coltello e si ritrova un graffietto sul pollice. Ahia."
    ],
    "male": [
     "In galleria {A} affetta cipolle col coltello: il profumo attira un oste che offre la cucina. Addio oro."
    ]
   }
  },
  "Trivella a Vapore": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "La trivella di {A} buca la strada: il forestiero sprofonda fino alle ginocchia e chiede una scala.",
     "A mezzogiorno {A} accende la trivella: tanto baccano che il forestiero grida «Va bene, hai vinto tu!»."
    ],
    "perde": [
     "La trivella scappa di mano a {A}, finisce nel pozzo del paese e laggiù resta a gorgogliare."
    ],
    "ferito": [
     "La trivella sbuffa vapore in faccia a {A}: ciuffo dritto come una spazzola per tutto il giorno."
    ],
    "male": [
     "La trivella di {A} fa zampillare l'acqua in piazza: c'è un posto da fontaniere, e addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "La galleria è chiusa: la trivella di {A} scava un passaggio nuovo e sbuca dritta sul filone d'oro.",
     "Con la trivella {A} fa un buco nel soffitto: entra il sole, e sotto luccica un mucchietto di pepite."
    ],
    "perde": [
     "La trivella di {A} si incastra nella roccia dura, sbuffa, scoppietta e non si muove mai più."
    ],
    "ferito": [
     "La trivella vibra così forte che a {A} restano i denti che battono per ore."
    ],
    "male": [
     "La trivella di {A} buca la cantina del panettiere: per ripagare tocca impastare pane per due anni."
    ]
   }
  },
  "Telegrafo Portatile": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Il telegrafo di {A} stampa un messaggio per il forestiero: «Arriva la suocera». E lui sparisce.",
     "Il telegrafo di {A} fa tic tac così a lungo che il rivale si addormenta in piedi, in pieno duello."
    ],
    "perde": [
     "Il forestiero deve scrivere alla mamma: {A} presta il telegrafo e non lo rivede più."
    ],
    "ferito": [
     "{A} batte sul tasto con troppa foga: il dito indice resta rigido come un chiodo."
    ],
    "male": [
     "Dal telegrafo arriva un messaggio per {A}: eredità di una fattoria con mucche. Si parte subito."
    ]
   },
   "miniera": {
    "ok": [
     "Galleria franata: {A} telegrafa fuori, e il fabbro arriva con pale e panini giusto in tempo.",
     "Con il telegrafo {A} chiede al vecchio minatore dov'è l'oro: «Terza svolta a sinistra». Trovato."
    ],
    "perde": [
     "Un sasso cade sul telegrafo di {A}: fa un ultimo tic, e resta muto in mezzo alla polvere."
    ],
    "ferito": [
     "Al buio {A} tocca il filo sbagliato del telegrafo: una scossetta e il braccio che formicola."
    ],
    "male": [
     "Il telegrafo di {A} porta la notizia: è nato un nipotino, e nessuna pepita vale quel faccino."
    ]
   }
  },
  "Stella da Sceriffo": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si appunta la stella sul petto: il forestiero crede di duellare con la legge e chiede scusa.",
     "La stella di {A} manda un riflesso di sole dritto negli occhi del rivale, che colpisce il cielo."
    ],
    "perde": [
     "Lo sceriffo vero passa di lì, vede la stella sul petto di {A} e la ritira: serve a lui."
    ],
    "ferito": [
     "{A} si appunta la stella con lo spillo troppo in fretta e si punge: che male al petto."
    ],
    "male": [
     "La stella di {A} convince tutti: arriva l'incarico di multare i cani della contea, e l'oro può aspettare."
    ]
   },
   "miniera": {
    "ok": [
     "Con la stella lucida {A} riflette la luce della candela e scopre una vena d'oro nel buio.",
     "{A} mostra la stella ai minatori spaventati: tutti si calmano e tirano insieme il carrello fuori."
    ],
    "perde": [
     "La stella di {A} finisce in una fessura della roccia: brilla laggiù, dove nessuna mano arriva."
    ],
    "ferito": [
     "Nel buio {A} cerca la stella in tasca e la trova con la punta: dito punzecchiato."
    ],
    "male": [
     "Un minatore crede vera la stella di {A}: c'è un ladro di galline da cercare, e addio miniera."
    ]
   }
  },
  "Poncho Imbottito": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} sventola il poncho, olé: il cavallo del forestiero si spaventa e lo porta via.",
     "A mezzogiorno {A} si accuccia sotto il poncho: il forestiero vede solo una coperta e torna a casa."
    ],
    "perde": [
     "Il poncho di {A} si impiglia nella staccionata: un attimo dopo è tutto a brandelli al vento."
    ],
    "ferito": [
     "Col poncho addosso a mezzogiorno {A} suda come una pentola: mal di testa fino al tramonto."
    ],
    "male": [
     "{A} si stende sul poncho per prendere la mira e si addormenta: il duello salta e l'oro pure."
    ]
   },
   "miniera": {
    "ok": [
     "Il crollo fa piovere sassolini: {A} apre il poncho imbottito e protegge tutti fino all'uscita.",
     "Col poncho {A} scivola giù per la galleria come su uno slittino, dritto fino al filone d'oro."
    ],
    "perde": [
     "{A} usa il poncho per tappare l'acqua che entra: il fiotto se lo porta via nel buio."
    ],
    "ferito": [
     "Nel poncho fa un caldo da forno: {A} esce dalla miniera con il viso rosso peperone."
    ],
    "male": [
     "Il poncho di {A} è così comodo che viene voglia di un sonnellino: e il sonnellino dura fino a primavera."
    ]
   }
  },
  "Fischietto dello Sceriffo": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "{A} fischia forte: il forestiero crede che arrivi lo sceriffo, lascia il cappello e scappa.",
     "Il fischietto di {A} fa alzare tutti i piccioni, che sporcano il cappello al forestiero: corre a lavarlo."
    ],
    "perde": [
     "Lo sceriffo sente {A} fischiare, riconosce il suo fischietto e se lo riprende senza domande."
    ],
    "ferito": [
     "{A} fischia con tutto il fiato e diventa viola: un singhiozzo che non passa più."
    ],
    "male": [
     "Il fischietto di {A} richiama tutti i cani della contea, che scortano la banda fino al treno."
    ]
   },
   "miniera": {
    "ok": [
     "Buio e polvere: {A} fischia e l'eco indica la via giusta fino all'uscita, carrello compreso.",
     "Il mulo si blocca in galleria: un fischio di {A} e riparte trotterellando con il carico d'oro."
    ],
    "perde": [
     "Il fischietto scivola di mano a {A} e finisce nel pozzo: sotto si sente un piccolo plop."
    ],
    "ferito": [
     "Il fischio rimbomba in galleria e torna nelle orecchie di {A}: un fischio che dura tutta la sera."
    ],
    "male": [
     "{A} fischia la partenza per scherzo e il carrello parte davvero: giù fino al mare, e lì si resta."
    ]
   }
  },
  "Sega da Minatore": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} sega il palo dell'insegna, che crolla in mezzo alla strada: il duello è rimandato a data da decidere.",
     "Con la sega {A} fa una serenata stonata: il forestiero ride tanto che si scorda del duello."
    ],
    "perde": [
     "La sega di {A} si incastra nel palo del saloon e lì resta, come un cartello nuovo."
    ],
    "ferito": [
     "{A} impugna la sega al contrario: i denti mordono il pollice. Ahia!"
    ],
    "male": [
     "Con la sega {A} fa una panca tanto bella che il falegname offre il posto: finita la caccia all'oro."
    ]
   },
   "miniera": {
    "ok": [
     "La trave caduta blocca il passaggio: due colpi di sega di {A} e la banda passa tranquilla.",
     "Con la sega {A} taglia i legni storti del binario, e il carrello d'oro riprende a correre."
    ],
    "perde": [
     "La sega di {A} tocca un sasso duro, perde tutti i denti e non taglia più neanche il pane."
    ],
    "ferito": [
     "{A} sega il legno sopra la testa: una pioggia di segatura negli occhi."
    ],
    "male": [
     "{A} sega il palo sbagliato e la galleria si chiude: basta miniere, meglio coltivare zucche."
    ]
   }
  },
  "Padella di Ghisa": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} agita la padella con le frittelle: il forestiero posa tutto e si siede a tavola.",
     "Il forestiero mira al barattolo, {A} ci mette davanti la padella di ghisa: dong, e niente vittoria per lui."
    ],
    "perde": [
     "Al duello il barattolo rimbalza sulla padella di {A}, che si spacca in due come un biscotto."
    ],
    "ferito": [
     "{A} fa roteare la padella come un acrobata e se la dà sul ginocchio. Che botta."
    ],
    "male": [
     "La padella di {A} sforna frittelle così buone che il paese le vuole ogni giorno: si apre la bottega."
    ]
   },
   "miniera": {
    "ok": [
     "Carrello bloccato: {A} batte la padella come una campana, arrivano i compagni e si spinge tutti insieme.",
     "Con la padella {A} raccoglie la ghiaia del ruscello sotterraneo e nel fondo luccica una pepita."
    ],
    "perde": [
     "{A} para un masso della frana con la padella: la testa è salva, ma la padella va in due pezzi."
    ],
    "ferito": [
     "Un sasso cade sulla padella, che rimbomba nel buio: a {A} fischiano le orecchie."
    ],
    "male": [
     "{A} frigge nella padella una cena da re per i minatori: c'è un posto in mensa, e addio avventura."
    ]
   }
  },
  "Zappa": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} scava con la zappa in mezzo alla strada: il forestiero finisce nella buca e chiede una mano.",
     "{A} impugna la zappa e comincia a fare l'orto: il rivale si commuove e si mette a seminare."
    ],
    "perde": [
     "Un contadino chiede la zappa di {A} per un attimo, e l'attimo dura tutta la stagione dei cavoli."
    ],
    "ferito": [
     "{A} pesta il ferro della zappa e il manico salta su: bernoccolo in fronte."
    ],
    "male": [
     "Aspettando il duello {A} zappa così bene che un vecchio regala un campo di pomodori. Addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "La galleria è piena di terra: {A} zappa di buona lena e apre il passaggio per tutta la banda.",
     "Sotto la zappata di {A} la terra si sfalda e spunta un sasso giallo, grosso come un'arancia."
    ],
    "perde": [
     "La zappa di {A} colpisce la roccia e si piega a punto interrogativo: non zappa più niente."
    ],
    "ferito": [
     "{A} alza la zappa troppo in alto, colpisce il soffitto e un sassolino rimbalza in testa."
    ],
    "male": [
     "La zappa di {A} scopre una terra perfetta per le patate: la galleria diventa orto, e addio oro."
    ]
   }
  },
  "Secchio": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} infila il secchio in testa: il forestiero non smette di ridere e perde.",
     "{A} rovescia il secchio d'acqua in strada: il forestiero scivola nel fango e va a cambiarsi."
    ],
    "perde": [
     "Il secchio di {A} fa da bersaglio: un colpo di troppo e sembra uno scolapasta."
    ],
    "ferito": [
     "{A} calcia il secchio per fare scena: è pieno di sassi. Alluce viola."
    ],
    "male": [
     "{A} infila il secchio in testa e non riesce più a toglierlo: si va dal dottore in un'altra contea."
    ]
   },
   "miniera": {
    "ok": [
     "L'acqua sale in galleria: {A} la butta fuori col secchio e trova pure due pesci per cena.",
     "{A} lava la ghiaia nel secchio e sul fondo resta una manciata di polvere d'oro."
    ],
    "perde": [
     "Il secchio di {A} cade nel pozzo senza corda: un tonfo lontano e tanti saluti."
    ],
    "ferito": [
     "{A} porta il secchio colmo di sassi fino in cima: la schiena non si raddrizza più."
    ],
    "male": [
     "Col secchio {A} scopre che l'acqua della miniera è frizzante: la imbottiglia e fa affari altrove."
    ]
   }
  },
  "Fionda": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} tira con la fionda un sasso contro la campana: il forestiero si volta e perde il duello.",
     "Con la fionda {A} fa saltare il barattolo in cima al palo: il rivale applaude e rinuncia."
    ],
    "perde": [
     "{A} mostra la fionda al nipotino del rivale, che ci gioca e non la molla più."
    ],
    "ferito": [
     "L'elastico della fionda di {A} si rompe e schiocca sulle dita: ahi, che pizzico."
    ],
    "male": [
     "La fionda di {A} rompe la vetrina del dentista: per ripagarla tocca tenergli le pinze un anno."
    ]
   },
   "miniera": {
    "ok": [
     "Al buio {A} tira un sasso con la fionda e sente dov'è il vuoto: il passaggio è lì.",
     "Con la fionda {A} fa cadere dal soffitto un grappolo di pietre dorate senza muovere la trave."
    ],
    "perde": [
     "{A} lancia la fionda stessa per scacciare un pipistrello: sparisce nel buio e non torna."
    ],
    "ferito": [
     "Il sasso della fionda rimbalza sulla parete e torna sul ginocchio di {A}. Ahia!"
    ],
    "male": [
     "Un sasso della fionda di {A} sveglia un orso nella grotta accanto: si corre fino al mare."
    ]
   }
  },
  "Bastone da Pastore": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Con il gancio del bastone {A} sfila il cappello al forestiero prima ancora che si cominci.",
     "A mezzogiorno {A} alza il bastone e fischia: passa un gregge, il rivale ci si perde dentro."
    ],
    "perde": [
     "Il bastone di {A} finisce nelle mani di un vero pastore, che ne aveva proprio bisogno."
    ],
    "ferito": [
     "{A} si appoggia al bastone con aria minacciosa, il bastone scivola: mento sbucciato."
    ],
    "male": [
     "Il bastone di {A} raduna pecore smarrite: il padrone offre un posto da pastore. Addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Con il gancio del bastone {A} recupera la lanterna caduta nel fosso e si riparte.",
     "{A} tasta il buio col bastone, evita la buca e arriva dritto alla parete che luccica."
    ],
    "perde": [
     "{A} usa il bastone come leva sul masso: crac, resta solo il manico corto."
    ],
    "ferito": [
     "Il bastone si incastra di traverso in galleria e {A} ci sbatte con la pancia. Oof."
    ],
    "male": [
     "Col bastone {A} sbuca dalla galleria su un prato di pecore senza pastore: ora bada a loro."
    ]
   }
  },
  "Rastrello": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} mette il rastrello di traverso in strada: il forestiero, per non pestarlo, fa il giro largo e sparisce.",
     "Con il rastrello {A} porta via il cappello del rivale da lontano, senza muovere un passo."
    ],
    "perde": [
     "{A} lascia il rastrello in strada e passa la diligenza: resta un mucchio di denti di legno."
    ],
    "ferito": [
     "{A} avanza fiero col rastrello, lo pesta e il manico risale: naso ammaccato."
    ],
    "male": [
     "La sindaca vede {A} pettinare la strada col rastrello: c'è un posto da giardiniere. Addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "Con il rastrello {A} pettina la ghiaia del ruscello sotterraneo e restano solo le pepite.",
     "Il rastrello di {A} tira via i sassi dal binario e il carrello riprende la corsa."
    ],
    "perde": [
     "Il rastrello di {A} si aggancia al carrello in discesa e parte con lui nel buio."
    ],
    "ferito": [
     "{A} si siede a riposare in galleria proprio sul rastrello: salto in aria e sedere punzecchiato."
    ],
    "male": [
     "Rastrellando, {A} scopre un vecchio diario di ricette: apre una pasticceria e lascia i sassi ad altri."
    ]
   }
  },
  "Pistola ad Acqua": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} spara acqua nel secchio sul palo finché cade giù tra i piedi del forestiero: duello finito.",
     "Con un getto ben mirato {A} scolla il manifesto del forestiero, che corre a riattaccarlo."
    ],
    "perde": [
     "Un bambino vede la pistola ad acqua di {A}, sfoggia il faccino più dolce e se la porta a casa."
    ],
    "ferito": [
     "La pistola ad acqua di {A} perde tutto il carico dentro gli stivali: arriva il raffreddore."
    ],
    "male": [
     "{A} annaffia i gerani con la pistola ad acqua: le vecchiette offrono il giardino da curare. Addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "La lanterna sta appiccando fuoco a un sacco: un getto di {A} e il pericolo è passato.",
     "{A} spruzza la parete impolverata: l'acqua lava la terra e spunta una striscia d'oro."
    ],
    "perde": [
     "La pistola ad acqua di {A} finisce sotto il carrello: uno schizzo finale e addio."
    ],
    "ferito": [
     "Il getto rimbalza sulla roccia e torna in faccia a {A}: occhi che pizzicano."
    ],
    "male": [
     "La pistola ad acqua di {A} buca una crosta di fango, sgorga una sorgente: c'è un lavatoio da badare."
    ]
   }
  },
  "Chiave Inglese": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Con la chiave inglese {A} svita il rubinetto della fontana: il getto lava via il forestiero.",
     "{A} allenta con la chiave il perno dell'insegna, che scende di colpo: il rivale scappa a gambe levate."
    ],
    "perde": [
     "Il rivale ha un carro con la ruota storta: {A} presta la chiave e lui riparte con quella."
    ],
    "ferito": [
     "La chiave inglese di {A} scappa di mano e rimbalza sullo stinco. Ahi!"
    ],
    "male": [
     "Con la chiave inglese {A} aggiusta una ruota alla diligenza: nasce un'officina, e addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Il carrello ha un bullone allentato: due giri di chiave di {A} e riprende la corsa.",
     "{A} batte con la chiave sui tubi e i compagni, dall'altra parte, rispondono: eccoli!"
    ],
    "perde": [
     "La chiave di {A} cade tra le ruote del carrello in discesa e scompare nel buio."
    ],
    "ferito": [
     "{A} stringe un bullone con troppa forza: il polso scricchiola e resta indolenzito."
    ],
    "male": [
     "Con un giro di chiave {A} apre la valvola sbagliata: acqua ovunque, e si va a fare i pescatori."
    ]
   }
  },
  "Fuochi d'Artificio": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} accende i fuochi: il forestiero crede sia festa, getta il cappello e balla.",
     "Un razzo di {A} colora il cielo sopra il saloon: il rivale resta a bocca aperta e perde."
    ],
    "perde": [
     "{A} accende tutti i fuochi insieme: un botto multicolore e nella borsa resta solo cenere."
    ],
    "ferito": [
     "Il razzo di {A} parte di traverso: ciuffo bruciacchiato e odore di festa per due giorni."
    ],
    "male": [
     "I fuochi di {A} sono così belli che il paese vuole uno spettacolo ogni sera: si cambia mestiere."
    ]
   },
   "miniera": {
    "ok": [
     "Buio totale: {A} accende un razzo luminoso e scopre la scala d'uscita dietro il carrello.",
     "La scintilla di {A} illumina tutta la volta: in alto c'è un nido di pepite che nessuno aveva visto."
    ],
    "perde": [
     "I fuochi di {A} si bagnano nell'acqua della galleria: non fanno più né luce né rumore."
    ],
    "ferito": [
     "{A} accende un petardo nella galleria: le orecchie ronzano come un alveare."
    ],
    "male": [
     "Un razzo di {A} sbuca dalla galleria in mezzo a una festa di nozze: si resta a ballare. Addio oro."
    ]
   }
  },
  "Bandana Rossa": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} sventola la bandana rossa: un toro la segue e il forestiero se la dà a gambe.",
     "Con la bandana {A} si copre il naso e fa la faccia da pistolero: il rivale scappa senza fiatare."
    ],
    "perde": [
     "Il vento ruba la bandana di {A} nel momento più bello: va a finire sul campanile."
    ],
    "ferito": [
     "La bandana di {A} scivola sugli occhi: un passo, un barile, e un ginocchio dolorante."
    ],
    "male": [
     "La bandana di {A} piace tanto a una sarta che offre un posto in bottega: addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Nel polverone {A} si lega la bandana sul naso, respira bene e guida tutti fuori.",
     "{A} lega la bandana a un chiodo per segnare la strada: nessuno si perde più nel buio."
    ],
    "perde": [
     "La bandana di {A} si aggancia al carrello in discesa e se ne va sventolando."
    ],
    "ferito": [
     "La bandana di {A} non ferma la polvere: un colpo di tosse dietro l'altro per ore."
    ],
    "male": [
     "{A} usa la bandana per fasciare la zampa a un coniglio e decide di occuparsene a tempo pieno."
    ]
   }
  },
  "Uncino": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Con l'uncino {A} aggancia il cappello del forestiero da lontano: duello vinto senza uno sparo.",
     "{A} tira giù con l'uncino la tenda del barbiere: il forestiero ne esce insaponato e va a lavarsi."
    ],
    "perde": [
     "L'uncino di {A} si impiglia al carro di passaggio, che se ne va portandoselo via."
    ],
    "ferito": [
     "{A} fa roteare l'uncino e si pizzica il sedere: per sedersi servirà un cuscino."
    ],
    "male": [
     "Con l'uncino {A} pesca secchi caduti nei pozzi: tutto il paese chiede aiuto e l'oro si dimentica."
    ]
   },
   "miniera": {
    "ok": [
     "Il lanternino è caduto in un crepaccio: con l'uncino {A} lo ripesca e la galleria torna chiara.",
     "Con l'uncino {A} tira il carrello fuori dalle rotaie storte e lo rimette in pista."
    ],
    "perde": [
     "L'uncino di {A} si pianta nella roccia: per quanto tiri, non viene più via."
    ],
    "ferito": [
     "L'uncino di {A} scatta indietro e aggancia un orecchio: che strattone!"
    ],
    "male": [
     "Con l'uncino {A} tira su dall'acqua della miniera una trota enorme: da domani solo pesca."
    ]
   }
  },
  "Dito Puntato": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} punta il dito dietro il forestiero e grida «Lo sceriffo!»: lui si volta e perde.",
     "Con il dito puntato {A} mostra un moscone al rivale, che corre a scacciarlo e perde il duello."
    ],
    "perde": [
     "Il forestiero si offende per il dito puntato: {A} promette di tenerlo in tasca, ed è la fine dell'arma."
    ],
    "ferito": [
     "{A} punta il dito così forte che urta la porta del saloon: unghia blu."
    ],
    "male": [
     "Il dito di {A} indica il cartello «Cercasi vigile»: il sindaco prende la mira per un sì."
    ]
   },
   "miniera": {
    "ok": [
     "Con il dito {A} tasta la parete, trova una fessura d'aria e da lì si passa.",
     "{A} punta il dito su un punto che brilla: era proprio il filone che mancava."
    ],
    "perde": [
     "Il dito di {A} si gonfia dentro un buco della roccia: da quel giorno non punta più nulla."
    ],
    "ferito": [
     "{A} punta il dito nel buio e lo sbatte contro un chiodo. Che fitta!"
    ],
    "male": [
     "Puntando il dito a caso {A} indica l'uscita e la segue fino alla stazione. Arrivederci oro."
    ]
   }
  },
  "Bastoncino": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} lancia il bastoncino: il cane del forestiero corre a prenderlo e si porta via il padrone.",
     "Con il bastoncino {A} scrive nella polvere «Ritirati», e il rivale lo fa davvero."
    ],
    "perde": [
     "Il cane del rivale prende il bastoncino di {A} e se lo sotterra in giardino."
    ],
    "ferito": [
     "{A} agita il bastoncino con gran stile e se lo dà sull'alluce. Ahi!"
    ],
    "male": [
     "Il bastoncino di {A} piace tanto ai cani del paese che fanno la fila: si apre una pensione. Addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "{A} infila il bastoncino nella fessura, sente il vuoto e dietro c'è la camera dell'oro.",
     "Con il bastoncino {A} tira il fango che blocca la ruota: il carrello si muove."
    ],
    "perde": [
     "{A} usa il bastoncino come leva: crac, ne restano due pezzetti inutili."
    ],
    "ferito": [
     "{A} tasta il buio col bastoncino, inciampa sopra e batte il ginocchio."
    ],
    "male": [
     "Un cane smarrito riporta sempre a {A} il bastoncino: per giocarci insieme si lascia la miniera."
    ]
   }
  },
  "Piccone d'Acciaio": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} pianta il piccone nel terreno e zampilla una fontanella: il forestiero, fradicio, si arrende.",
     "A mezzogiorno {A} dà un colpo di piccone al palo e la campana cade a terra: il rivale fugge."
    ],
    "perde": [
     "{A} appoggia il piccone al carro del forestiero, che parte al galoppo portandoselo via."
    ],
    "ferito": [
     "{A} si mette il piccone in spalla con aria feroce, ma pesa un quintale: fitta alla schiena."
    ],
    "male": [
     "{A} col piccone buca il tubo in piazza: per ripararlo ci vogliono anni, e addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Con quattro colpi di piccone {A} stacca un bel blocco d'oro dalla parete.",
     "La galleria è franata: {A} picconata dopo picconata apre un buco, e passa un filo d'aria."
    ],
    "perde": [
     "{A} pianta il piccone nella roccia dura e non lo tira più fuori: resta lì come un chiodo."
    ],
    "ferito": [
     "Una scheggia vola dal piccone di {A}: un occhio pieno di polvere, che brucia."
    ],
    "male": [
     "Sotto il piccone di {A} spunta un pozzo di petrolio: si molla l'oro per la puzza e i barili."
    ]
   }
  },
  "Pistola dal Manico d'Argento": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} fa girare la pistola sul dito e fora il cappello in cima al palo: il forestiero cede.",
     "La pistola di {A} centra tre barattoli al volo: il rivale fa l'applauso e si ritira."
    ],
    "perde": [
     "La pistola di {A} è così bella che il forestiero la chiede in cambio della resa. Affare fatto."
    ],
    "ferito": [
     "{A} fa roteare la pistola, sbaglia il giro e il calcio pesta il pollice."
    ],
    "male": [
     "La pistola di {A} fa cadere il sacco di farina del mugnaio: un anno al mulino per ripagarlo. Addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "Con un colpo di pistola {A} spezza la catena del vecchio baule: dentro c'è un sacchetto d'oro.",
     "La pistola di {A} colpisce la campanella in fondo al tunnel: i compagni la seguono ed escono."
    ],
    "perde": [
     "La pistola scivola di mano a {A} e finisce nel pozzo con un plop d'argento."
    ],
    "ferito": [
     "Il colpo della pistola rimbomba in galleria: a {A} fischiano le orecchie fino a sera."
    ],
    "male": [
     "Un colpo di pistola fa tremare la volta: {A} scappa di corsa e si ferma solo alla stazione."
    ]
   }
  },
  "Arco e Frecce": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Con una freccia {A} inchioda il cappello del forestiero al palo: il duello non serve più.",
     "La freccia di {A} taglia la corda dell'insegna, che casca tra i piedi del rivale."
    ],
    "perde": [
     "{A} tira l'ultima freccia e l'arco si spezza con un crac: fine del repertorio."
    ],
    "ferito": [
     "La corda dell'arco schiocca sul polso di {A}: segno rosso e tanti ahi."
    ],
    "male": [
     "La freccia di {A} infilza l'insegna dell'arciere del paese, che offre un posto da aiutante."
    ]
   },
   "miniera": {
    "ok": [
     "{A} scocca una freccia con lo spago oltre la frana: dall'altra parte tirano una fune e si passa.",
     "Con la freccia {A} fa suonare la campanella in fondo al pozzo e scopre quanto è profondo."
    ],
    "perde": [
     "Le frecce di {A} finiscono tutte nel buio: ne resta soltanto l'arco, che non serve a niente."
    ],
    "ferito": [
     "La freccia di {A} rimbalza sul soffitto e la coda piumata finisce nell'occhio."
    ],
    "male": [
     "Una freccia di {A} buca un tubo, la galleria diventa un canale e si aprono le gite in barca. Addio oro."
    ]
   }
  },
  "Setaccio per l'Oro": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} si calca in testa il setaccio: il forestiero ride tanto che non riesce a mirare.",
     "{A} agita il setaccio con la sabbia: il forestiero starnutisce a raffica e si arrende."
    ],
    "perde": [
     "Il forestiero usa il setaccio di {A} per scolare la pasta e non lo restituisce più."
    ],
    "ferito": [
     "Il setaccio di {A} gira troppo in fretta: la sabbia vola negli occhi."
    ],
    "male": [
     "{A} setaccia la farina così bene che il fornaio offre un posto fisso: addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "{A} setaccia il fango del ruscello sotterraneo: tre pepite grosse come fagioli.",
     "Con il setaccio {A} separa la sabbia dalla polvere gialla e riempie un sacchetto."
    ],
    "perde": [
     "Il setaccio di {A} va a finire nell'acqua e il ruscello se lo porta via."
    ],
    "ferito": [
     "{A} scuote il setaccio per ore: le braccia tremano e non si riesce a tenere un cucchiaio."
    ],
    "male": [
     "Il setaccio di {A} tira su una bottiglia con una mappa: porta al mare, e al mare si va."
    ]
   }
  },
  "Cannocchiale": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Col cannocchiale {A} vede che il rivale ha la pistola scarica e lo dice a tutti: resa immediata.",
     "A mezzogiorno {A} punta il cannocchiale e grida «Arriva tua madre!»: il forestiero scappa."
    ],
    "perde": [
     "Il rivale vuole guardare le montagne col cannocchiale di {A}: ci guarda, e sparisce con quello."
    ],
    "ferito": [
     "{A} cammina guardando il forestiero nel cannocchiale e urta il palo del saloon: naso ammaccato."
    ],
    "male": [
     "Col cannocchiale {A} scorge la fiera delle torte nel paese vicino: si parte subito, addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Col cannocchiale {A} punta la luce in fondo al tunnel e scopre l'uscita prima di tutti.",
     "Dal pozzo {A} scruta col cannocchiale e vede brillare una vena d'oro in alto, inattesa."
    ],
    "perde": [
     "{A} appoggia il cannocchiale sul carrello, che parte e se lo porta giù per il binario."
    ],
    "ferito": [
     "Al buio {A} punta il cannocchiale troppo vicino alla roccia: occhio nero da pirata."
    ],
    "male": [
     "Dalla bocca della miniera il cannocchiale di {A} scova una fattoria in vendita: affare troppo bello."
    ]
   }
  },
  "Ascia da Boscaiolo": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} spacca in due un barile con un colpo d'ascia: al forestiero passa la voglia.",
     "{A} abbatte il palo del cartello, che cade davanti al rivale: non si passa, duello finito."
    ],
    "perde": [
     "L'ascia di {A} si pianta nel ceppo del saloon e nessuno riesce a estrarla: resta lì."
    ],
    "ferito": [
     "L'ascia di {A} pesa più del previsto: un passo indietro e tonfo sul sedere."
    ],
    "male": [
     "{A} spacca legna con l'ascia così bene che l'oste offre casa e stufa: la miniera non serve."
    ]
   },
   "miniera": {
    "ok": [
     "{A} fa a pezzi la trave caduta con l'ascia e la galleria si riapre.",
     "Con l'ascia {A} taglia un tronco, ne fa un puntello nuovo, e l'oro dietro è al sicuro."
    ],
    "perde": [
     "L'ascia di {A} colpisce la roccia e il manico vola via in due pezzi."
    ],
    "ferito": [
     "Spaccando il legno al buio {A} si riempie la mano di schegge."
    ],
    "male": [
     "{A} taglia con l'ascia le radici che chiudono la galleria e sbuca in un meleto: si resta a raccogliere."
    ]
   }
  },
  "Cintura degli Attrezzi": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si allaccia la cintura piena di attrezzi e il forestiero, contandoli, rinuncia.",
     "{A} sfila un cacciavite dalla cintura e smonta la sedia del rivale, che va giù e si arrende."
    ],
    "perde": [
     "La cintura di {A} si slaccia e cade nel pozzo del villaggio con tutti gli arnesi."
    ],
    "ferito": [
     "La cintura piena pesa: {A} inciampa nel gradino e sbatte le ginocchia."
    ],
    "male": [
     "Il paese vede la cintura di {A} e porta porte e tetti da riparare: la miniera si scorda."
    ]
   },
   "miniera": {
    "ok": [
     "Dalla cintura {A} tira fuori il chiodo giusto, rinforza la trave e l'oro resta al suo posto.",
     "Carrello bloccato: {A} prende olio e pinza dalla cintura e in un minuto si riparte."
    ],
    "perde": [
     "La cintura di {A} si impiglia alla leva del carrello, che scappa giù con tutta la cintura."
    ],
    "ferito": [
     "Un attrezzo della cintura punge {A} sul fianco: ahi, e giù un saltello."
    ],
    "male": [
     "Con la cintura {A} ripara la pompa della miniera: assunzione come meccanico, e niente più caccia."
    ]
   }
  },
  "Mappa della Miniera": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} apre la mappa davanti al forestiero e gli segna un tesoro finto: lui corre a cercarlo.",
     "{A} trova sulla mappa un vicolo, sbuca alle spalle del forestiero e fa «Bu!»: che salto!"
    ],
    "perde": [
     "Il forestiero strappa la mappa di {A} per guardarla meglio: restano due metà e tanto vento."
    ],
    "ferito": [
     "{A} legge la mappa camminando e finisce nell'abbeveratoio con un ginocchio sbattuto."
    ],
    "male": [
     "Sulla mappa {A} trova una locanda dove si mangia gratis: e chi si alza più dal tavolo?"
    ]
   },
   "miniera": {
    "ok": [
     "Al terzo bivio tutti si perdono, ma {A} ha la mappa: due svolte, un inchino e davanti c'è il filone d'oro.",
     "La galleria crolla: {A} trova sulla mappa un'uscita vecchia che nessuno ricorda."
    ],
    "perde": [
     "La mappa di {A} si bagna in una pozza e diventa una poltiglia blu."
    ],
    "ferito": [
     "Per leggere la mappa {A} avvicina troppo la candela: ciuffo bruciacchiato."
    ],
    "male": [
     "La mappa di {A} è al contrario: si sbuca in un'altra contea, e a tornare non si riesce."
    ]
   }
  },
  "Guanti di Cuoio": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si infila i guanti di cuoio, scrocchia le dita e il forestiero capisce che è meglio andare.",
     "Il duello si fa a braccio di ferro: coi guanti {A} non molla mai la presa e vince."
    ],
    "perde": [
     "Il forestiero accetta la resa solo in cambio dei guanti di cuoio di {A}. Affare fatto."
    ],
    "ferito": [
     "Coi guanti stretti {A} non sente le dita e si schiaccia il pollice nella porta."
    ],
    "male": [
     "I guanti di {A} acchiappano tutte le uova al volo: il contadino offre un posto fisso al pollaio."
    ]
   },
   "miniera": {
    "ok": [
     "Coi guanti {A} solleva i sassi taglienti e libera il passaggio senza un graffio.",
     "La corda del carrello scappa: {A} la afferra coi guanti e tira su il carico d'oro."
    ],
    "perde": [
     "{A} sfila la mano appena in tempo: gli ingranaggi del carrello si mangiano i guanti."
    ],
    "ferito": [
     "La corda scorre veloce: i guanti non bastano e il palmo di {A} scotta."
    ],
    "male": [
     "Coi guanti {A} raccoglie un nido di api nella galleria: si diventa apicoltori, altro che oro."
    ]
   }
  },
  "Corda da Cento Metri": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} tende la corda tra due pali: il forestiero ci inciampa e si arrende.",
     "Con la corda {A} avvolge il rivale come un salame: duello vinto, nessun graffio."
    ],
    "perde": [
     "{A} lancia la corda oltre il campanile: il campanaro la trova perfetta e la lega alle campane."
    ],
    "ferito": [
     "Cento metri di corda si attorcigliano alle caviglie di {A}: giù di sedere."
    ],
    "male": [
     "Con la corda {A} salva la mucca della locanda dal fosso: il locandiere offre cene gratis, e si resta."
    ]
   },
   "miniera": {
    "ok": [
     "{A} cala la corda nel pozzo e risale con un secchio pieno d'oro.",
     "La banda si lega alla corda di {A}: nel buio nessuno si perde."
    ],
    "perde": [
     "La corda di {A} si sfrega sulla roccia, si spezza e finisce in fondo al pozzo."
    ],
    "ferito": [
     "{A} cala la corda nel pozzo e la frena coi palmi: per tre giorni saluta tenendo le mani in alto."
    ],
    "male": [
     "{A} si cala in fondo con la corda e trova un laghetto fresco: bagni tutta l'estate, altro che oro."
    ]
   }
  },
  "Grimaldelli": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} apre coi grimaldelli la gabbia del pappagallo, che vola in testa al forestiero: duello finito.",
     "{A} apre coi grimaldelli la valigia del forestiero: dentro ci sono i mutandoni, e lui scappa."
    ],
    "perde": [
     "Lo sceriffo vede i grimaldelli di {A}, li ritira e li chiude in un cassetto."
    ],
    "ferito": [
     "{A} giocherella coi grimaldelli e si punge il polpastrello."
    ],
    "male": [
     "Con i grimaldelli {A} apre la cassaforte del sindaco: il comune offre un posto fisso, addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Un vecchio baule dei minatori è chiuso a chiave: coi grimaldelli {A} lo apre e dentro c'è oro.",
     "Il lucchetto del cancello della galleria resiste: {A} coi grimaldelli lo apre in un attimo."
    ],
    "perde": [
     "Un grimaldello di {A} si spezza nella serratura e tutti gli altri finiscono nel pozzo."
    ],
    "ferito": [
     "{A} apre al buio la cassa della miniera coi grimaldelli, che aprono anche un pollice. Cerotto."
    ],
    "male": [
     "Coi grimaldelli {A} apre il cancello dell'orto di una vedova: fragole, merende e niente più oro."
    ]
   }
  },
  "Catena d'Acciaio": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} fa sferragliare la catena sul selciato: il forestiero non resiste e scappa.",
     "Con la catena {A} lega le ruote del carro del rivale: o si arrende o va a piedi."
    ],
    "perde": [
     "Il fabbro vede la catena di {A}, dice che è la sua e se la riporta in bottega."
    ],
    "ferito": [
     "{A} fa roteare la catena per impressionare il rivale: il primo giro è perfetto, il secondo è sugli stinchi."
    ],
    "male": [
     "Con la catena {A} tira fuori il carro del sindaco dal fango: assunzione al municipio."
    ]
   },
   "miniera": {
    "ok": [
     "{A} aggancia la catena al carrello sprofondato e lo trascina fuori con tutto l'oro.",
     "Un masso chiude la galleria: {A} gli passa intorno la catena, tirano in quattro e la strada è libera."
    ],
    "perde": [
     "La catena di {A} si spezza e l'anello più bello rotola nel buio."
    ],
    "ferito": [
     "La catena tirata di colpo scappa di mano a {A} e schiocca sul polso."
    ],
    "male": [
     "La catena di {A} fa suonare tutto il tunnel: una banda di musica offre un posto da percussionista."
    ]
   }
  },
  "Pala Grande": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} scava con la pala una buca: il forestiero ci finisce dentro e chiede una scaletta.",
     "A mezzogiorno {A} solleva un mucchio di polvere con la pala: il rivale tossisce e scappa."
    ],
    "perde": [
     "{A} lascia la pala in mezzo alla strada e la diligenza la porta via agganciata alla ruota."
    ],
    "ferito": [
     "{A} pianta il piede sulla pala per darsi un tono: il manico si alza e saluta il naso."
    ],
    "male": [
     "Il giardiniere del paese vede {A} scavare con la pala e offre un posto: addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "La galleria è piena di sabbia: {A} con la pala fa strada a tutti.",
     "Con la pala {A} riempie il carrello d'oro in tre colpi e via verso l'uscita."
    ],
    "perde": [
     "La pala di {A} colpisce la roccia dura, si piega e non raccoglie più nulla."
    ],
    "ferito": [
     "Spalando senza sosta {A} si ritrova con la schiena a uncino."
    ],
    "male": [
     "Con la pala {A} scopre un antico orto sotterraneo di funghi: si va al mercato a venderli."
    ]
   }
  },
  "Polvere da Sparo": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "{A} dà fuoco a un mucchietto di polvere: un bel pfoom, e il forestiero scappa sul tetto.",
     "Con un po' di polvere {A} accende la girandola del saloon: il rivale si incanta e perde."
    ],
    "perde": [
     "Il sacchetto di polvere di {A} finisce nell'abbeveratoio: è da buttare."
    ],
    "ferito": [
     "Il pfoom arriva troppo vicino: {A} resta con il ciuffo bruciacchiato."
    ],
    "male": [
     "La polvere di {A} fa uno scoppio colorato: il circo offre un posto da artificiere, e si va."
    ]
   },
   "miniera": {
    "ok": [
     "Una briciola di polvere di {A} frantuma il masso che blocca il passaggio.",
     "Con la polvere {A} fa saltare un pezzo di filone e raccoglie l'oro a manciate."
    ],
    "perde": [
     "La polvere di {A} finisce sulla candela e brucia tutta in un attimo. Addio scorta."
    ],
    "ferito": [
     "{A} dà fuoco alla polvere in galleria e dimentica di tapparsi le orecchie: da allora risponde «eh?»."
    ],
    "male": [
     "Un po' troppa polvere di {A} fa crollare l'ingresso: si torna al paese a piedi e non si riprova."
    ]
   }
  },
  "Ferro di Cavallo": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} lancia il ferro di cavallo e lo infila sul palo al primo colpo: il forestiero applaude e va.",
     "Il ferro di cavallo di {A} porta fortuna: il rivale inciampa nel secchio e si arrende."
    ],
    "perde": [
     "Il forestiero vuole il ferro portafortuna per la sua porta: {A} glielo dà per non combattere."
    ],
    "ferito": [
     "Il ferro di cavallo lanciato da {A} rimbalza sul palo e torna sul ginocchio."
    ],
    "male": [
     "Il maniscalco vede {A} lanciare il ferro di cavallo e offre un posto in fucina: addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "{A} appende il ferro alla trave che scricchiola: regge e porta fortuna, si scava tranquilli.",
     "Con il ferro di cavallo {A} gratta la roccia e sotto appare una vena d'oro."
    ],
    "perde": [
     "Il ferro di cavallo di {A} cade in una fessura della miniera. ¦ Portava fortuna, ma alla fessura."
    ],
    "ferito": [
     "Il ferro scivola dalla mano di {A} e finisce dritto sul piede."
    ],
    "male": [
     "Il ferro di {A} piace al cavallo di un contadino, che non lo molla: si va tutti a vivere in campagna."
    ]
   }
  },
  "Forcone": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Col forcone {A} solleva il fieno e lo rovescia addosso al rivale, che starnutisce e perde.",
     "{A} pianta il forcone a terra: il forestiero, ex contadino, parla di fieno e il duello salta."
    ],
    "perde": [
     "Il forcone di {A} finisce nel fienile di un contadino, che non lo lascia più."
    ],
    "ferito": [
     "{A} si appoggia al forcone con aria da duello, sbaglia lato e da allora si siede con cautela."
    ],
    "male": [
     "Il contadino vede {A} col forcone e offre un posto in fattoria: si accetta di corsa."
    ]
   },
   "miniera": {
    "ok": [
     "Col forcone {A} toglie i rami e la paglia che bloccano la galleria.",
     "I denti del forcone di {A} raschiano la ghiaia e tirano su una pepita grossa."
    ],
    "perde": [
     "Il forcone di {A} si pianta tra due sassi: per tirarlo fuori servirebbe un'altra miniera."
    ],
    "ferito": [
     "{A} pesta il forcone al buio e il manico si alza: fronte con un bel segno dritto."
    ],
    "male": [
     "Il forcone di {A} scova un fienile dimenticato: c'è tanto di quel fieno che si resta a venderlo."
    ]
   }
  },
  "Mattarello": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} agita il mattarello come una nonna arrabbiata: il forestiero, traumatizzato, chiede scusa.",
     "Il duello diventa gara di tagliatelle: col mattarello {A} vince a mani basse."
    ],
    "perde": [
     "La fornaia vede il mattarello di {A} e dice che è suo: se lo riprende."
    ],
    "ferito": [
     "Il mattarello di {A} rotola dal banco e finisce sulle dita del piede."
    ],
    "male": [
     "Col mattarello {A} tira una sfoglia perfetta: il forno offre un posto e la miniera si scorda."
    ]
   },
   "miniera": {
    "ok": [
     "Con il mattarello {A} spiana il fango sul binario e il carrello scivola liscio.",
     "{A} batte il mattarello sulla roccia: un punto suona vuoto, ed è lì che sta l'oro."
    ],
    "perde": [
     "{A} posa il mattarello sui binari e la discesa se lo porta: spiana tutta la miniera e non torna."
    ],
    "ferito": [
     "{A} stende la polvere come una sfoglia e si ritrova il naso pieno."
    ],
    "male": [
     "{A} stende col mattarello la sfoglia per i minatori: piovono ordini, si apre una trattoria. Addio oro."
    ]
   }
  },
  "Scala a Pioli": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} sale sulla scala: il forestiero, col sole negli occhi, rinuncia e va.",
     "La scala di {A} cade davanti al rivale come un cancello: non si passa, duello finito."
    ],
    "perde": [
     "Il rivale usa la scala di {A} per scappare sul tetto e se la tira su."
    ],
    "ferito": [
     "{A} scende dalla scala con eleganza e salta l'ultimo piolo: caviglia gonfia, applausi lo stesso."
    ],
    "male": [
     "Con la scala {A} salva il gatto della vedova dal tetto: c'è un lavoro fisso e tanto latte."
    ]
   },
   "miniera": {
    "ok": [
     "La scala di {A} arriva fino al filone in alto e si riempie il sacco.",
     "Il pozzo sembra senza uscita: {A} appoggia la scala alla parete e la banda risale, un piolo alla volta."
    ],
    "perde": [
     "Un masso spezza la scala di {A} in due: non ci si arrampica più nessuno."
    ],
    "ferito": [
     "{A} mette il piede su un piolo viscido, scivola e sbatte il mento."
    ],
    "male": [
     "{A} sale con la scala a un buco e sbuca in un bell'orto: il vecchietto lo regala, e addio miniera."
    ]
   }
  },
  "Pistola di Cioccolata": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} punta la pistola di cioccolata al barattolo, poi la offre al rivale: affare fatto.",
     "Il sole scioglie la pistola di {A} sulla strada: il forestiero ride così tanto da perdere il duello."
    ],
    "perde": [
     "{A} non resiste e dà un morso alla pistola di cioccolata: finita in tre bocconi."
    ],
    "ferito": [
     "La pistola si scioglie in tasca a {A}: la gamba tutta appiccicosa e calda."
    ],
    "male": [
     "La pistola di cioccolata di {A} è un capolavoro: il pasticciere offre il posto, addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "Fame in galleria: {A} spezza la pistola di cioccolata e tutti riprendono a scavare.",
     "Il topo segue l'odore della pistola di cioccolata di {A} e mostra un passaggio stretto."
    ],
    "perde": [
     "{A} posa la pistola di cioccolata vicino alla lanterna: una pozza scura, e la banda ha già il cucchiaio."
    ],
    "ferito": [
     "{A} mangia troppa cioccolata nel buio: mal di pancia da far piegare in due."
    ],
    "male": [
     "La cioccolata di {A} attira tutti i cani della contea: si scappa fino in città e lì si resta."
    ]
   }
  },
  "Stella di Cartone": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} appunta la stella di cartone e dice «Sono la legge!»: il forestiero ci crede e scappa.",
     "La stella di {A} cade davanti al rivale, che si china a raccoglierla e perde il duello."
    ],
    "perde": [
     "Una goccia di pioggia e la stella di {A} si sfascia in una polpetta di carta."
    ],
    "ferito": [
     "{A} si appunta la stella di cartone per farsi rispettare, ma lo spillo arriva fino alla pelle: «ahi»."
    ],
    "male": [
     "La stella di {A} convince i bambini: tocca fare da sceriffo alle recite del paese. Addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Con la stella lucida di carta argentata {A} riflette la candela e segna il bivio giusto.",
     "La stella di {A} sul chiodo dà coraggio a tutti: si scava fino al filone."
    ],
    "perde": [
     "La stella di {A} si scioglie nell'acqua della galleria: resta un quadratino fradicio."
    ],
    "ferito": [
     "{A} mette la stella in bocca per avere le mani libere e si ritrova la colla sulle labbra."
    ],
    "male": [
     "La stella di cartone di {A} piace tanto che in città ne ordinano cento: addio miniera."
    ]
   }
  },
  "Cerbottana di Carta": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} soffia un pallino di carta sul cappello del forestiero: lui guarda in su e si perde il via.",
     "Con la cerbottana {A} fa centro sul campanello del saloon: tutti gridano «Pranzo!» e si va."
    ],
    "perde": [
     "Una goccia d'acqua e la cerbottana di {A} si affloscia come una tagliatella."
    ],
    "ferito": [
     "{A} soffia troppo forte nella cerbottana: gira la testa e cade sul sedere."
    ],
    "male": [
     "Con la cerbottana {A} ha una mira così fina che il circo vuole un numero: si parte coi carrozzoni."
    ]
   },
   "miniera": {
    "ok": [
     "{A} fa un pfft con la cerbottana vicino al pipistrello, che vola via e mostra il passaggio.",
     "{A} soffia nella cerbottana per spazzare la polvere dalla parete: sotto c'è oro."
    ],
    "perde": [
     "In galleria piove dal soffitto e la cerbottana di carta diventa pappa: {A} la strizza e rinuncia."
    ],
    "ferito": [
     "{A} aspira invece di soffiare: un pallino in gola e tosse a non finire."
    ],
    "male": [
     "Con la carta della cerbottana {A} fa aeroplanini: piacciono tanto che si apre bottega, addio oro."
    ]
   }
  },
  "Paletta Schiacciamosche": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Una mosca tormenta il forestiero: {A} la scaccia con la paletta, lui ringrazia e rimanda il duello.",
     "{A} agita la paletta come una sciabola: il forestiero, che ha paura delle api, scappa."
    ],
    "perde": [
     "L'oste vede la paletta di {A}, ne ha bisogno per la torta e se la tiene."
    ],
    "ferito": [
     "{A} scaccia una vespa in pieno duello con la paletta: la vespa si sposta, il naso no."
    ],
    "male": [
     "Con la paletta {A} libera il saloon dalle mosche: l'oste offre la camera per tutta l'estate."
    ]
   },
   "miniera": {
    "ok": [
     "Con la paletta {A} scaccia il pipistrello dalla lanterna e si torna a vedere.",
     "La paletta di {A} sposta la polvere dalla roccia e spunta una pepita."
    ],
    "perde": [
     "{A} usa la paletta per scavare: al secondo colpo la paletta è schiacciata e la roccia no."
    ],
    "ferito": [
     "Un pipistrello si posa su un orecchio e {A} usa la paletta: il pipistrello è veloce, l'orecchio meno."
    ],
    "male": [
     "La paletta di {A} stuzzica un formicaio: le formiche invadono il paese e inseguirle diventa un mestiere."
    ]
   }
  },
  "Sceriffo in Pensione": {
   "tag": "",
   "saloon": {
    "ok": [
     "Al conto salato, il vecchio sceriffo di {A} scova il prezzo aggiunto a matita: oggi offre l'oste.",
     "Vola la prima torta e il pensionato soffia nel suo fischietto: tutti fermi, {A} finisce la cena in pace."
    ],
    "scappa": [
     "Il pensionato di {A} seda una rissa così bene che il saloon lo assume. La pensione può aspettare."
    ],
    "ferito": [
     "Volano sedie: il pensionato fa da scudo, inciampa e frana su {A}. Schiena a fisarmonica."
    ],
    "male": [
     "Il pensionato di {A} elogia il riposo: due dondoli sul portico, e alla miniera non ci pensa più nessuno."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo entra, riconosce nel socio il suo maestro e si mette a chiacchierare: l'arresto di {A} salta.",
     "Il pensionato tira fuori un vecchio regolamento: niente arresti di martedì. Lo sceriffo saluta {A}."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma vede il vecchio collega: vanno a pescare parlando dei bei tempi e non tornano più."
    ],
    "ferito": [
     "Il pensionato mostra come si ammanetta e ci resta preso {A}: chiave persa per ore, polso indolenzito."
    ],
    "male": [
     "«Le bande finiscono tutte male», sospira il pensionato. {A} scioglie la sua e apre una merceria."
    ]
   }
  },
  "Cercatore d'Oro Esperto": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il cercatore morde le fiches del baro, sente che sono di latta, e {A} si riprende tutta la posta.",
     "Il cercatore setaccia la segatura del saloon e trova pepite: il conto è pagato e {A} brinda a latte."
    ],
    "scappa": [
     "Al tavolo di {A} qualcuno nomina un fiume pieno d'oro: il cercatore prende la padella e sparisce."
    ],
    "ferito": [
     "Il cercatore insegna a {A} a mordere le monete per vedere se sono buone: un dente traballa."
    ],
    "male": [
     "Il cercatore racconta quarant'anni di buche vuote. {A} si fa due conti e apre un banco di frutta."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il cercatore mostra allo sceriffo un sasso che luccica: lui va a scavarlo e si scorda di {A}. ¦ Era un sasso.",
     "«{A}? È in fondo al pozzo della miniera», dice il cercatore. Lo sceriffo, che teme il buio, rinuncia."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} e confida che sogna l'oro: il cercatore parte a scavare con lui e non torna più."
    ],
    "ferito": [
     "Per non farsi vedere, il cercatore infila {A} in un sacco di ghiaia: sassolini nelle scarpe tutto il giorno."
    ],
    "male": [
     "Per cavarsela, il cercatore regala allo sceriffo la mappa della miniera. A {A} restano le galline."
    ]
   }
  },
  "Dottoressa di Frontiera": {
   "tag": "",
   "saloon": {
    "ok": [
     "Una torta in un occhio, due gocce della dottoressa, e {A} ci vede meglio di prima. Si torna a giocare.",
     "La dottoressa dichiara che il conto fa venire la febbre. L'oste, preoccupato, lo dimezza a {A}."
    ],
    "scappa": [
     "La dottoressa di {A} cura il singhiozzo all'oste, che le apre uno studio di sopra. Ci resta."
    ],
    "ferito": [
     "Dopo una torta ingoiata intera, la dottoressa dà a {A} l'olio amaro: smorfia fino a sera."
    ],
    "male": [
     "La dottoressa ordina a {A} un anno di mare senza emozioni: il baule è già sul carro."
    ]
   },
   "sceriffo": {
    "ok": [
     "La dottoressa appende «quarantena: varicella» alla porta di {A}. Lo sceriffo fa dietrofront di corsa. ¦ Funziona sempre.",
     "Lo sceriffo viene a interrogare {A}, ma la dottoressa gli guarda la lingua e spedisce lui a letto."
    ],
    "scappa": [
     "Lo sceriffo arriva zoppicando a cercare {A}: la dottoressa lo cura, si innamorano e via in calesse."
    ],
    "ferito": [
     "La dottoressa fascia {A} per un finto malanno, ma stringe troppo: gambe addormentate tutto il giorno."
    ],
    "male": [
     "La dottoressa giura che a {A} serve l'aria di montagna. Lo sceriffo paga il biglietto: niente più miniera."
    ]
   }
  },
  "Guida delle Montagne": {
   "tag": "",
   "saloon": {
    "ok": [
     "La rissa di torte blocca la porta, ma la guida conosce il passo dietro la stufa: {A} esce senza una briciola. ¦ Passo segretissimo.",
     "La guida fiuta la torta migliore in arrivo e la fa prendere al volo a {A}: che cena!"
    ],
    "scappa": [
     "Al tavolo di {A} c'è un gruppo diretto in cima alla montagna: la guida parte con loro all'alba."
    ],
    "ferito": [
     "La guida porta {A} fuori dalla rissa per una scorciatoia: era la scala della cantina. Che botta al sedere."
    ],
    "male": [
     "La guida descrive un prato dove nessun oste porta il conto: {A} ci va a vivere, altro che miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "La guida spiega allo sceriffo che {A} è oltre il terzo burrone. Lui guarda le scarpe e desiste.",
     "La guida gira al contrario le impronte di {A}: lo sceriffo le segue e finisce nella sua caserma."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} tra i monti e si perde: la guida va a riportarlo giù e non si rivede più."
    ],
    "ferito": [
     "La guida fa scappare {A} per il sentiero delle capre: ginocchia verdi d'erba e fiato corto."
    ],
    "male": [
     "La guida nasconde {A} in una baita con la stufa e la vista: dopo una notte lì, la miniera non serve più."
    ]
   }
  },
  "Giocatore di Poker": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il giocatore bluffa con una coppia di due e il baro si arrende: {A} si alza con le tasche piene.",
     "Al momento del conto il giocatore propone una mano secca all'oste. Vince, e la cena di {A} è gratis."
    ],
    "scappa": [
     "Un riccone invita il giocatore a una partita sul battello: lui saluta {A} con un inchino e va."
    ],
    "ferito": [
     "Il giocatore insegna a {A} a fare la faccia di pietra: a fine serata ha un crampo al sorriso. ¦ Ora sembra sempre felice."
    ],
    "male": [
     "Il giocatore punta il posto di {A} nella corsa alla miniera, e perde. Non resta che vendere limonata."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo chiede di {A}. Il giocatore dice «mai sentito» con la faccia di pietra, e quello ci crede.",
     "Il giocatore sfida lo sceriffo: chi perde se ne va. Cala un poker d'assi, e {A} cena in santa pace."
    ],
    "scappa": [
     "Lo sceriffo molla {A} per giocare a carte: il giocatore gli vince il cavallo e se la svigna lontano."
    ],
    "ferito": [
     "Il giocatore nasconde le carte di troppo nel colletto di {A}: prurito tutto il giorno."
    ],
    "male": [
     "Il giocatore perde a carte con lo sceriffo, e in palio c'era {A}: ora suona le campane, niente miniera."
    ]
   }
  },
  "Domatrice di Cavalli": {
   "tag": "",
   "saloon": {
    "ok": [
     "La domatrice schiocca le dita come coi puledri: i litiganti si siedono e {A} mangia la torta in santa pace.",
     "Il baro si agita, la domatrice gli fa «buono, bello» e lui confessa: i soldi tornano a {A}."
    ],
    "scappa": [
     "Fuori dal saloon un cavallo che nessuno doma: la domatrice gli salta in groppa e lascia {A} lì."
    ],
    "ferito": [
     "La domatrice tira via {A} dalla rissa prendendo il colletto come una cavezza: collo rigido."
    ],
    "male": [
     "La domatrice chiede a {A} una mano coi puledri. Uno fa le coccole, e nessuno si muove più dal ranch."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il cavallo dello sceriffo adora la domatrice: un fischio e se lo porta lontano da {A}, sceriffo compreso.",
     "La domatrice si offre di domare il puledro dello sceriffo e lui, grato, strappa il manifesto di {A}."
    ],
    "scappa": [
     "Il cavallo dello sceriffo si imbizzarrisce davanti a {A}: la domatrice lo insegue, e chi la rivede più."
    ],
    "ferito": [
     "La domatrice nasconde {A} sotto la paglia della stalla: un puledro ci mastica sopra il ciuffo."
    ],
    "male": [
     "La domatrice mette {A} su un cavallo mai domato: si ferma tre contee più in là, e l'oro è lontano."
    ]
   }
  },
  "Telegrafista": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il telegrafista traduce i colpetti del baro sul tavolo: stava segnalando le carte. {A} incassa.",
     "Al conto da pagare il telegrafista annuncia un vaglia in arrivo per {A}: l'oste, fiducioso, offre il bis."
    ],
    "scappa": [
     "La compagnia del telegrafo cerca un capo al banco: il telegrafista di {A} firma subito."
    ],
    "ferito": [
     "Il telegrafista avvisa della torta a punti e linee: {A} traduce ancora quando il piatto arriva sul naso."
    ],
    "male": [
     "Un telegramma: una zia lascia a {A} un frutteto lontano. Si parte a raccogliere pesche."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il telegrafista batte un finto messaggio: rapina in un'altra città. Lo sceriffo lascia stare {A} e corre.",
     "Lo sceriffo vuole i messaggi su {A}: il telegrafista legge solo auguri di compleanno, e lui si intenerisce."
    ],
    "scappa": [
     "Mentre lo sceriffo cerca {A}, il telegrafo porta una proposta di nozze: il telegrafista dice sì e parte."
    ],
    "ferito": [
     "Il telegrafista vuole battere «scappa», ma sotto il tasto c'è il dito di {A}. Gonfio come un fico."
    ],
    "male": [
     "Il telegrafista legge: «Cercasi guardiano del faro». {A} accetta al volo, e addio miniera."
    ]
   }
  },
  "Cuoca della Carovana": {
   "tag": "",
   "saloon": {
    "ok": [
     "La cuoca porta i fagioli in mezzo alla rissa: si fa la fila e {A} riceve il primo mestolo.",
     "Torta in faccia a {A}? La cuoca assaggia, dice che manca sale e insegna all'oste: cena offerta."
    ],
    "scappa": [
     "Il saloon assaggia lo stufato e offre la cucina alla cuoca di {A}: la carovana parte senza di lei."
    ],
    "ferito": [
     "La cuoca toglie la torta dalla faccia di {A} con lo straccio dei peperoncini: occhi in fiamme."
    ],
    "male": [
     "La cuoca vuole {A} come aiuto sul carro dei fagioli: che profumo! Alla miniera non si pensa più."
    ]
   },
   "sceriffo": {
    "ok": [
     "La cuoca mette davanti allo sceriffo un piatto fumante: lui si addormenta col cucchiaio e {A} passa.",
     "«Chi è {A}?» La cuoca risponde con una crostata. Lo sceriffo ne ha due e non fa più domande."
    ],
    "scappa": [
     "Lo sceriffo assaggia lo stufato e chiede la cuoca in moglie: lei dice sì, e {A} resta senza cena."
    ],
    "ferito": [
     "La cuoca nasconde {A} nel pentolone delle cipolle: ne esce con gli occhi che lacrimano per un'ora."
    ],
    "male": [
     "La cuoca giura che {A} pela patate per lei. Lo sceriffo controlla: tocca pelarne per un anno."
    ]
   }
  },
  "Esploratore Leggendario": {
   "tag": "",
   "saloon": {
    "ok": [
     "L'esploratore racconta di quando fermò un tornado col cappello: la rissa si siede ad ascoltare e {A} cena.",
     "L'esploratore segue lo spiffero fino alla porta sul retro: {A} esce dalle torte volanti senza una macchia."
    ],
    "scappa": [
     "Al tavolo di {A} si parla di una valle mai vista: l'esploratore si alza e non torna più."
    ],
    "ferito": [
     "L'esploratore indica a {A} la finestra: «Ci passo sempre». Stavolta è chiusa, e il naso si gonfia."
    ],
    "male": [
     "L'esploratore racconta tante meraviglie che {A} parte a vedere il mondo e saluta la miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo è un tifoso dell'esploratore: chiede l'autografo e nel frattempo dimentica {A}.",
     "«{A}? Di là», dice l'esploratore indicando il nord. Lo sceriffo parte di corsa, e a sud si brinda."
    ],
    "scappa": [
     "Lo sceriffo molla {A} e supplica l'esploratore di guidarlo a un tesoro: partono insieme."
    ],
    "ferito": [
     "L'esploratore traveste {A} da cespuglio. Una capra gradisce e si mangia anche mezzo ciuffo."
    ],
    "male": [
     "Per vantarsi, l'esploratore mostra allo sceriffo dove si nasconde {A}: che multa! La banda si scioglie."
    ]
   }
  },
  "Cane Pastore": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il cane pastore di {A} raduna tutti i litiganti in un angolo come pecore: la torta resta sul tavolo.",
     "{A} perde a carte: il cane posa il muso sul tavolo, gli altri si inteneriscono e ridanno i soldi."
    ],
    "scappa": [
     "Il cane pastore di {A} vede passare un gregge davanti al saloon e va con loro: è il suo mestiere."
    ],
    "ferito": [
     "Il cane trascina {A} fuori dalla rissa per i pantaloni: uno strappo e un pizzicotto sul sedere."
    ],
    "male": [
     "Il cane raduna {A} insieme alle pecore del vicino: che pace sui prati! Della miniera non si parla più."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il cane ruba uno stivale allo sceriffo: lui passa il pomeriggio a inseguirlo, e {A} tira il fiato.",
     "Il cane mangia di gusto il manifesto: senza il ritratto, lo sceriffo non riconosce {A}. ¦ Sapeva di carta."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} con una salsiccia in tasca: il cane segue la salsiccia fino a un'altra contea."
    ],
    "ferito": [
     "Per coprire {A}, il cane ci si sdraia sopra: trenta chili di affetto e una gamba addormentata."
    ],
    "male": [
     "Il cane abbaia di gioia davanti al nascondiglio di {A}: la multa è così alta che addio pala."
    ]
   }
  },
  "Mastro Carpentiere": {
   "tag": "",
   "saloon": {
    "ok": [
     "Volano le torte e il carpentiere alza un riparo di tavole: {A} finisce la partita senza una macchia.",
     "La sedia traballa e il carpentiere la sistema: l'oste è così grato che offre la cena a {A}."
    ],
    "scappa": [
     "L'oste vede il carpentiere di {A} riparare il bancone e gli offre tutto il saloon da rifare. Resta lì."
    ],
    "ferito": [
     "Il carpentiere para le torte con un'asse, si volta di scatto e la stampa sulla fronte di {A}: bernoccolo."
    ],
    "male": [
     "Il carpentiere e {A} tirano su una casetta col portico. Ci si sta così bene che addio miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il carpentiere monta in un minuto un finto muro davanti a {A}: lo sceriffo saluta la parete e va. ¦ Ottimo intonaco.",
     "La porta della caserma non chiude: il carpentiere la ripara e lo sceriffo, grato, lascia stare {A}."
    ],
    "scappa": [
     "Il carpentiere monta un carretto a forma di casa per nascondere {A}, se ne innamora e ci parte da solo."
    ],
    "ferito": [
     "Il carpentiere chiude {A} in una cassa per non farsi vedere: un chiodo dimenticato punge il sedere."
    ],
    "male": [
     "Il carpentiere costruisce per {A} un nascondiglio senza porta. Quando si esce, l'oro se l'è preso un altro."
    ]
   }
  },
  "Cartografa": {
   "tag": "",
   "saloon": {
    "ok": [
     "La cartografa disegna sul tovagliolo tutte le uscite: {A} scappa dalla rissa senza una briciola.",
     "Il conto è scritto a caso: la cartografa ci traccia sopra i conti giusti e {A} paga la metà."
    ],
    "scappa": [
     "Un allevatore al tavolo di {A} vuole la mappa di tutto il ranch: la cartografa parte per mesi."
    ],
    "ferito": [
     "La cartografa guida {A} tra i tavoli con la sua mappa, disegnata al contrario: stinco contro la stufa."
    ],
    "male": [
     "La cartografa mostra a {A} un'isola piena di palme: si salpa, e la miniera resta agli altri."
    ]
   },
   "sceriffo": {
    "ok": [
     "La cartografa regala allo sceriffo una mappa dove la casa di {A} è un laghetto: lui ci va a pescare.",
     "Lo sceriffo cerca {A}, la cartografa gli disegna la strada più lunga: arriva domani, forse."
    ],
    "scappa": [
     "Lo sceriffo insegue la banda con una mappa sbagliata: la cartografa, inorridita, pianta {A} e la rifà da capo."
    ],
    "ferito": [
     "La mappa della cartografa porta {A} fuori dal retro, dritto in un pozzo secco: sedere indolenzito."
    ],
    "male": [
     "La cartografa segna il nascondiglio di {A} su una mappa che finisce allo sceriffo: fine dei giochi."
    ]
   }
  },
  "Minatore di Quarta Generazione": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il minatore sente scricchiolare il soffitto e sposta {A} un attimo prima che crolli il lampadario.",
     "Alla gara di canto il minatore intona la ninnananna del bisnonno: tutti piangono e il premio va a {A}."
    ],
    "scappa": [
     "Al tavolo di {A} si parla di una miniera di famiglia in vendita: il minatore la compra e se ne va."
    ],
    "ferito": [
     "Il minatore fa strisciare {A} sotto i tavoli come in galleria: ginocchia sbucciate e polvere in bocca."
    ],
    "male": [
     "Il minatore racconta di quattro nonni senza un grammo d'oro. {A} si mette a coltivare zucche."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo cerca {A} in galleria. Il minatore spegne la candela, e lo sceriffo se la fila di corsa.",
     "Il minatore ricorda allo sceriffo un vecchio debito di suo nonno: lui tossisce e smette di cercare {A}."
    ],
    "scappa": [
     "Lo sceriffo parla di un luccichio in cantina: il minatore va a scavare da lui e pianta {A}."
    ],
    "ferito": [
     "Il minatore nasconde {A} nel carrello del carbone: starnuti neri per tutto il giorno."
    ],
    "male": [
     "Il minatore dice allo sceriffo che {A} scava benissimo: subito un posto in ferrovia, lontano dall'oro."
    ]
   }
  },
  "Inventore": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il lancia-tovaglioli dell'inventore ferma ogni torta in volo: {A} cena senza una macchia.",
     "Il contacarte a molla dell'inventore becca il baro e restituisce a {A} tutta la posta."
    ],
    "scappa": [
     "Un riccone compra il pelapatate a molla: l'inventore saluta {A} e parte per la fabbrica."
    ],
    "ferito": [
     "L'ombrello a molla dell'inventore para la torta, ma scatta sotto il mento di {A}: lingua morsa."
    ],
    "male": [
     "L'inventore fa provare a {A} il pallone volante: il vento lo porta due contee più in là. Buon viaggio."
    ]
   },
   "sceriffo": {
    "ok": [
     "L'inventore regala allo sceriffo delle manette automatiche: si chiudono subito, sullo sceriffo. {A} ringrazia.",
     "Lo sceriffo cerca {A}, ma fa scattare la campana a molla: se ne va con le orecchie che fischiano."
    ],
    "scappa": [
     "La trappola a molla dell'inventore blocca lo sceriffo: funziona! E l'inventore molla {A} per brevettarla."
    ],
    "ferito": [
     "L'inventore infila {A} nel suo travestimento a ingranaggi: si cammina di traverso tutto il giorno."
    ],
    "male": [
     "La macchina dell'inventore doveva confondere lo sceriffo e spara {A} sul treno merci. Buon viaggio."
    ]
   }
  },
  "Ranger del Canyon": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il ranger riconosce le carte segnate dalle ditate di marmellata: il baro arrossisce e {A} vince.",
     "La rissa sale di tono: il ranger fischia da canyon, l'eco spaventa tutti e {A} finisce la merenda."
    ],
    "scappa": [
     "Il ranger riceve notizia di un puma smarrito: saluta {A}, si aggiusta il cappello e parte."
    ],
    "ferito": [
     "Il ranger cala {A} dalla finestra con la fune da canyon, un po' di corsa: mani che bruciano."
    ],
    "male": [
     "Il ranger offre a {A} un lavoro a contare tramonti al canyon: paga poco, ma addio miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il ranger dice che quella zona è sua: due moduli timbrati e lo sceriffo lascia in pace {A}.",
     "Il ranger indica allo sceriffo un nido d'aquila: quello guarda in su per un'ora, e {A} sfila."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma il ranger gli racconta del canyon al tramonto: ci vanno insieme e non tornano."
    ],
    "ferito": [
     "Il ranger fa nascondere {A} dietro il cespuglio spinoso che conosce bene: spine ovunque."
    ],
    "male": [
     "Il ranger non sa dire bugie e indica allo sceriffo dov'è {A}: un anno di multe da pagare spazzando."
    ]
   }
  },
  "Barbiere": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il barbiere toglie a {A} la torta dalla faccia con un colpo di rasoio: pelle liscia e sorriso da festa.",
     "Il baro siede per una spuntatina: il barbiere gli trova tre assi tra i capelli e {A} incassa."
    ],
    "scappa": [
     "Al saloon ci sono quaranta baffi da sistemare: il barbiere affila le forbici e scorda di avere {A} in banda."
    ],
    "ferito": [
     "Il barbiere toglie la panna dai capelli di {A} con le forbici ed esagera: frangia a zig zag."
    ],
    "male": [
     "Il barbiere mette in mano a {A} le forbici: che talento! Si apre bottega insieme."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il barbiere mette lo sceriffo sotto l'asciugamano caldo: quando lo toglie, {A} è già in cima alla via. ¦ Servizio completo.",
     "Lo sceriffo cerca {A}, il barbiere gli offre una rasatura gratis: si addormenta col mento insaponato."
    ],
    "scappa": [
     "Lo sceriffo, con i baffi nuovi, porta il barbiere al ballo della contea: {A} non lo rivede più."
    ],
    "ferito": [
     "Il barbiere traveste {A} con un taglio a scodella: orecchie scoperte e rosse dal freddo."
    ],
    "male": [
     "Il barbiere, chiacchierando, dà allo sceriffo l'indirizzo di {A}: meglio cambiare città col primo treno."
    ]
   }
  },
  "Barista": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il barista tira fuori la limonata della casa e la rissa si calma: tutti brindano alla salute di {A}.",
     "Al momento del conto il barista dice che offre la ditta: {A} esce senza spendere un soldo."
    ],
    "scappa": [
     "Il padrone resta incantato da come il barista agita la gazzosa: lo assume, e lui pianta {A}."
    ],
    "ferito": [
     "Il barista passa a {A} una gazzosa ben agitata per tirarsi su: singhiozzo fino a mezzanotte."
    ],
    "male": [
     "Il barista e {A} aprono un chiosco di spremute: c'è la fila fino al tramonto, altro che miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo entra cercando {A} e il barista gli serve un frappè: beve, si commuove e torna a casa.",
     "Il barista giura che {A} non si è visto, lucidando il bicchiere: faccia di bronzo, lo sceriffo ci crede."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, assaggia il frappè e invita il barista a pesca: partono e non tornano."
    ],
    "ferito": [
     "Il barista nasconde {A} sotto il bancone: lo sciroppo gocciola, e il ciuffo resta incollato."
    ],
    "male": [
     "Il barista spinge {A} fuori dal retro, dritto su un treno in partenza: arrivederci, miniera."
    ]
   }
  },
  "Lavandaia": {
   "tag": "",
   "saloon": {
    "ok": [
     "La lavandaia toglie la panna dai vestiti di {A} in due colpi di sapone: più puliti di prima.",
     "La lavandaia trova nel panciotto del baro cinque assi dimenticati: {A} si riprende la posta."
    ],
    "scappa": [
     "Il saloon ha una montagna di tovaglie e paga bene: la lavandaia saluta {A} e resta lì."
    ],
    "ferito": [
     "La lavandaia strizza la giacca di {A} senza fargliela togliere: torcicollo."
    ],
    "male": [
     "La lavandaia offre a {A} il posto allo stenditoio, al sole e con le mollette: l'oro non interessa più."
    ]
   },
   "sceriffo": {
    "ok": [
     "La lavandaia copre {A} con un lenzuolo steso: lo sceriffo saluta il bucato e tira dritto.",
     "Lo sceriffo è senza camicia pulita: la lavandaia gliela stira e in cambio lui lascia perdere {A}."
    ],
    "scappa": [
     "Lo sceriffo ha la camicia piena di macchie: la lavandaia, scandalizzata, segue la camicia e molla {A}."
    ],
    "ferito": [
     "La lavandaia ficca {A} nella cesta dei panni: ne esce con una calza in testa e gli starnuti."
    ],
    "male": [
     "La lavandaia stende in piazza il manifesto di {A} appena lavato: tutti riconoscono, e tocca sparire."
    ]
   }
  },
  "Cuoco di Fagioli": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il cuoco scodella fagioli a tutto il saloon: con le bocche piene nessuno litiga e {A} si rimette in forze.",
     "Il conto? Il cuoco lo salda con due pentole di fagioli, e l'oste saluta {A} leccandosi i baffi."
    ],
    "scappa": [
     "L'oste assaggia i fagioli e offre al cuoco un fornello tutto suo: lui lascia {A} e si allaccia il grembiule."
    ],
    "ferito": [
     "Il cuoco consola {A} con tre piatti di fagioli dopo la torta: pancia che brontola come un temporale. ¦ Tuoni in arrivo."
    ],
    "male": [
     "Il cuoco chiede a {A} di assaggiare ogni pentola a vita: troppo buono per cercare l'oro."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il cuoco offre allo sceriffo un cucchiaio di fagioli: quello si siede per il bis, e {A} sfila.",
     "Lo sceriffo cerca {A}, il cuoco scoperchia il pentolone: nuvola di vapore, e nessuno vede niente."
    ],
    "scappa": [
     "Lo sceriffo assaggia i fagioli e piange: come quelli di sua nonna. Il cuoco va con lui e pianta {A}."
    ],
    "ferito": [
     "Il cuoco nasconde {A} in un sacco di fagioli: per tutto il giorno ne escono dalle orecchie."
    ],
    "male": [
     "Il cuoco baratta la mappa di {A} con un sacco di fagioli: senza mappa, la banda torna a casa."
    ]
   }
  },
  "Bigliettaia del Treno": {
   "tag": "",
   "saloon": {
    "ok": [
     "La bigliettaia chiede il biglietto ai litiganti: senza si sentono in colpa, si siedono e {A} mangia in pace.",
     "Il baro non ha il biglietto per stare al tavolo: la bigliettaia lo mette fuori e {A} riprende la posta."
    ],
    "scappa": [
     "Passa il treno delle dieci: la bigliettaia ha il turno, saluta {A} dal finestrino e non torna."
    ],
    "ferito": [
     "La bigliettaia timbra tutto per la fretta, anche la fronte di {A}: la data resta una settimana. ¦ Valido per sette giorni."
    ],
    "male": [
     "La bigliettaia regala a {A} un biglietto di prima classe per il mare: e chi dice di no? Si parte."
    ]
   },
   "sceriffo": {
    "ok": [
     "La bigliettaia, orario alla mano, giura che {A} è sul treno di ieri: lo sceriffo va a dormire.",
     "Lo sceriffo chiede di {A}: la bigliettaia gli mostra trecento matrici dei biglietti, lui si arrende."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} con due biglietti per il mare: la bigliettaia prende il secondo, e chi la rivede."
    ],
    "ferito": [
     "La bigliettaia chiude {A} nel casellario dei bagagli: ne esce con la schiena piegata in due."
    ],
    "male": [
     "La bigliettaia per sbaglio spedisce {A} col vagone della posta fino al mare: e chi torna alla miniera?"
    ]
   }
  },
  "Dentista": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il dentista guarda i litiganti e sventola la tenaglia: silenzio immediato, {A} finisce la torta.",
     "Il baro ride troppo: il dentista vede un asso nascosto dietro un dente d'oro e {A} incassa."
    ],
    "scappa": [
     "Mal di denti in tutto il saloon: il dentista apre lo studio lì, e a {A} regala uno spazzolino d'addio."
    ],
    "ferito": [
     "Dopo la torta, il dentista controlla i denti a {A} con troppo zelo: guancia gonfia."
    ],
    "male": [
     "Il dentista offre a {A} il posto di chi chiama i pazienti: all'ombra, e il piccone resta fuori."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo ha mal di denti: il dentista lo cura, e per gratitudine non fa più domande su {A}.",
     "Lo sceriffo cerca {A}, ma il dentista gli fa dire «aaah»: a bocca aperta non può fare domande."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} e mostra un dente storto: il dentista non resiste e lo insegue per tutto il West."
    ],
    "ferito": [
     "Il dentista fascia la testa a {A} per far finta di curare un dente: lo sceriffo ci casca, la mascella duole."
    ],
    "male": [
     "Il dentista chiacchiera con lo sceriffo e dice dove sta {A}: la banda deve filare in un'altra contea."
    ]
   }
  },
  "Maniscalco": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il maniscalco vince la gara di forza con un ferro di cavallo: il premio paga il conto di {A}.",
     "Il maniscalco si pianta davanti a {A}: le torte si spiaccicano tutte sul suo grembiulone."
    ],
    "scappa": [
     "Il saloon ha cinquanta cavalli fuori da ferrare: il maniscalco saluta {A} e accende la forgia."
    ],
    "ferito": [
     "Il maniscalco dà a {A} una pacca d'incoraggiamento da incudine: spalla molle tutta la sera."
    ],
    "male": [
     "Il maniscalco insegna a {A} a battere il ferro: piace così tanto che si apre bottega."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il maniscalco batte sull'incudine così forte che lo sceriffo non sente niente e rinuncia a {A}.",
     "Lo sceriffo cerca {A} col cavallo zoppo: il maniscalco lo ferra a nuovo, e lui chiude un occhio."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma il suo cavallo perde un ferro: il maniscalco li segue col martello e non torna."
    ],
    "ferito": [
     "Il maniscalco nasconde {A} dietro la forgia: sopracciglia arricciate dal caldo."
    ],
    "male": [
     "Il maniscalco prova su {A} una manetta nuova che non si apre: tra lima e lima, l'oro è già di un altro."
    ]
   }
  },
  "Cocchiere": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il cocchiere schiocca la frusta per aria e i litiganti si fermano: {A} finisce la partita a carte.",
     "Il cocchiere porta {A} fuori dal saloon prima del conto, con la carrozza già pronta alla porta."
    ],
    "scappa": [
     "A fine serata il cocchiere accompagna a casa tutto il saloon, ci prende gusto e a {A} non torna più."
    ],
    "ferito": [
     "Il cocchiere trascina {A} fuori dalla rissa a redini tirate: collo da giraffa fino a domani."
    ],
    "male": [
     "Il cocchiere invita {A} a guidare la diligenza con lui: paga fissa e panorama, miniera archiviata."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo cerca {A}, il cocchiere gli offre un passaggio e lo lascia tre contee più in là.",
     "Il cocchiere giura di aver visto {A} sul fondo della diligenza delle sei: lo sceriffo la insegue."
    ],
    "scappa": [
     "Lo sceriffo sfida il cocchiere a una corsa di carrozze: {A} li vede partire e non fermarsi più."
    ],
    "ferito": [
     "Il cocchiere chiude {A} nel bagagliaio della carrozza: tre ore di sobbalzi e sedere dolente."
    ],
    "male": [
     "Il cocchiere parte di carriera per salvare {A} e non tira le redini fino al confine: si resta di là."
    ]
   }
  },
  "Macellaio": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il macellaio si presenta col grembiule e i litiganti si ricordano di avere un impegno: {A} cena.",
     "Il macellaio pesa le fiches sulla bilancia: quelle del baro sono finte, e {A} incassa."
    ],
    "scappa": [
     "Il saloon vuole salsicce ogni sera: il macellaio lega il grembiule al bancone e lascia {A}."
    ],
    "ferito": [
     "Il macellaio rotea un salame in difesa di {A} e sbaglia mira: bernoccolo profumato."
    ],
    "male": [
     "Il macellaio e {A} aprono una salumeria: c'è la fila, e del piccone non si ricorda nessuno."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il macellaio regala allo sceriffo una ruota di salsicce: lui, commosso, non vede {A} passare.",
     "Lo sceriffo cerca {A}, il macellaio gli pesa il cappello sulla bilancia: discutono per un'ora."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma il macellaio gli offre una salsiccia: soci in trattoria, e chi li ferma più."
    ],
    "ferito": [
     "Il macellaio nasconde {A} nel retrobottega freddo: naso rosso e starnuti."
    ],
    "male": [
     "Il macellaio ricorda allo sceriffo il conto aperto di {A}: un anno a fare salsicce per saldare."
    ]
   }
  },
  "Cameriera": {
   "tag": "",
   "saloon": {
    "ok": [
     "La cameriera fa passare il vassoio tra le torte volanti come un equilibrista: {A} riceve la merenda intera.",
     "Il conto? La cameriera lo «perde» nel grembiule e {A} si alza con la pancia piena e le tasche salve."
    ],
    "scappa": [
     "Il padrone, ammirato dal vassoio, la promuove capo sala: la cameriera saluta {A} e resta."
    ],
    "ferito": [
     "La cameriera inciampa mentre porta il caffè a {A}: scotta la lingua e si parla a segni per un giorno."
    ],
    "male": [
     "La cameriera propone a {A} di aprire una pensioncina insieme, con colazione calda: addio miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "La cameriera serve allo sceriffo un caffè così lungo che deve correre in bagno: {A} se la fila.",
     "Lo sceriffo chiede di {A}: la cameriera recita il menù intero e lui ordina senza pensare ad altro."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma inciampa nel vassoio della cameriera: tra mille scuse, scappano a sposarsi."
    ],
    "ferito": [
     "La cameriera infila {A} sotto la tovaglia: un cliente allunga le gambe e centra uno stinco."
    ],
    "male": [
     "La cameriera, per una mancia, indica allo sceriffo dove siede {A}: arresti e multa, la banda si scioglie."
    ]
   }
  },
  "Attacchino di Manifesti": {
   "tag": "",
   "saloon": {
    "ok": [
     "L'attacchino incolla il conto al muro, a testa in giù: l'oste non lo legge più e {A} paga la metà.",
     "Con la colla del mestiere l'attacchino blocca le sedie dei litiganti: {A} mangia la torta in santa pace."
    ],
    "scappa": [
     "Il saloon cerca chi pubblicizzi la gara di canto: l'attacchino prende il pennello e lascia {A}."
    ],
    "ferito": [
     "L'attacchino, col secchio di colla in mano, inciampa su {A}: ciocche appiccicate fino a domani."
    ],
    "male": [
     "L'attacchino offre a {A} metà dell'impresa: manifesti per tutta la contea, niente più miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "L'attacchino incolla un manifesto del circo sopra quello di {A}: lo sceriffo va a comprare i biglietti.",
     "Lo sceriffo mostra il manifesto di {A}, ma l'attacchino ci incolla due baffoni: non somiglia più a nessuno."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} col manifesto storto: l'attacchino non resiste, lo insegue per raddrizzarlo."
    ],
    "ferito": [
     "L'attacchino nasconde {A} dietro un cartellone fresco di colla: capelli duri come un baccalà."
    ],
    "male": [
     "L'attacchino, sovrappensiero, affigge la faccia di {A} in tutta la piazza: via al tramonto col mulo."
    ]
   }
  },
  "Il Cugino di Città": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il cugino di città spiega ai cowboy come si porge una torta: ridono tanto che {A} finisce la cena in pace.",
     "Il cugino paga il conto col suo biglietto da visita elegante: l'oste, incantato, offre tutto a {A}."
    ],
    "scappa": [
     "Il cugino scopre che al saloon non c'è il tè delle cinque, saluta {A} e prende la prima carrozza."
    ],
    "ferito": [
     "Il cugino insegna a {A} l'inchino di città: a metà strada arriva il colpo della strega."
    ],
    "male": [
     "Il cugino racconta a {A} che in città c'è l'ascensore: bisogna vederlo, e si sale sul primo treno."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il cugino di città parla allo sceriffo di leggi che nessuno capisce: lui annuisce e lascia {A}.",
     "Lo sceriffo cerca {A}, il cugino lo spruzza col profumo di Parigi: quello scappa starnutendo."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} e offre al cugino un passaggio per la stazione: lui sale, e chi lo rivede."
    ],
    "ferito": [
     "Il cugino presta a {A} il colletto di città per travestirsi: stringe che non si respira."
    ],
    "male": [
     "Il cugino, per educazione, dice allo sceriffo la verità su {A}: la banda lascia la contea col cappello basso."
    ]
   }
  },
  "Il Cowboy Raffreddato": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il cowboy raffreddato starnutisce al momento giusto: la torta cambia strada e {A} finisce la partita.",
     "Il baro nasconde le carte: uno starnuto del raffreddato le fa volare per la sala e {A} incassa."
    ],
    "scappa": [
     "Il raffreddato trova nel saloon una stufa e una coperta: non si muove più e saluta {A}."
    ],
    "ferito": [
     "Il raffreddato soffia il naso nel fazzoletto di {A}: poco dopo, raffreddore in due."
    ],
    "male": [
     "Il raffreddato starnuta nella cassa di limonata, e paga {A}: un anno a servire dietro il banco."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo cerca {A}, il cowboy gli starnutisce in faccia: fa dietrofront a cercare il fazzoletto.",
     "Il raffreddato parla col naso chiuso: lo sceriffo capisce «{A} è a Denver» e parte per Denver."
    ],
    "scappa": [
     "Lo sceriffo, impietosito, porta il raffreddato a curarsi in montagna: {A} non lo rivede più."
    ],
    "ferito": [
     "Nel nascondiglio stretto col raffreddato, {A} si prende un raffreddore di quelli seri."
    ],
    "male": [
     "Lo sceriffo sta per andarsene, il raffreddato starnutisce dal nascondiglio di {A}: addio miniera."
    ]
   }
  },
  "L'Apprendista Bandito": {
   "tag": "",
   "saloon": {
    "ok": [
     "L'apprendista, che studia il mestiere, riconosce il trucco del baro: l'ha imparato ieri. {A} incassa.",
     "L'apprendista prova a rapinare la torta più grande: ci riesce, e la porta tutta a {A}."
    ],
    "scappa": [
     "L'apprendista trova al tavolo il maestro dei suoi sogni: saluta {A} e va a fare gavetta con lui."
    ],
    "ferito": [
     "L'apprendista lancia la sua prima torta e sbaglia mira: {A} si ritrova la panna nelle orecchie."
    ],
    "male": [
     "L'apprendista fa il primo colpo: ruba il conto e lo infila in tasca a {A}. Un mese di piatti."
    ]
   },
   "sceriffo": {
    "ok": [
     "L'apprendista si confonde e si consegna da solo allo sceriffo: {A} se ne va a cena.",
     "Lo sceriffo cerca {A}, l'apprendista gli sfila il taccuino: senza appunti non ricorda più chi cercava."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} e mostra le manette nuove: l'apprendista, incantato, va con lui a studiarle."
    ],
    "ferito": [
     "L'apprendista nasconde {A} nel barile per imitare un vero bandito: odore di aringa per giorni."
    ],
    "male": [
     "L'apprendista, sotto torchio, confessa tutte le marachelle di {A}: un anno a fare i bravi in un altro paese."
    ]
   }
  },
  "Il Bisnonno": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il bisnonno batte il bastone e i litiganti tornano bambini: si scusano e {A} mangia la torta.",
     "A carte il bisnonno gioca da ottant'anni: con una mossa da volpe fa vincere {A}."
    ],
    "scappa": [
     "Il bisnonno ritrova al saloon il suo primo amore: saluta {A} e va a ballare il valzer con lei."
    ],
    "ferito": [
     "Il bisnonno racconta a {A} come si schivava la torta nel '49: la spiegazione dura, il torcicollo pure."
    ],
    "male": [
     "Il bisnonno racconta a {A} la sua vita dal principio: quando arriva al 1820, l'oro è già di un altro."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo cerca {A}, il bisnonno gli dà una caramella al miele e lui si sente bambino: se ne va.",
     "Il bisnonno ricorda di aver cambiato i pannolini allo sceriffo: rosso in faccia, quello lascia stare {A}."
    ],
    "scappa": [
     "Lo sceriffo si incanta ai racconti del bisnonno di {A} e se lo porta in caserma: non torna più."
    ],
    "ferito": [
     "Il bisnonno copre {A} col suo cappotto di lana pesante: caldo e sudore fino a sera."
    ],
    "male": [
     "Il bisnonno, un po' sordo, grida allo sceriffo dove sta {A}. Si parte per la città, miniera addio."
    ]
   }
  },
  "Il Bambino con la Fionda": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il bambino con la fionda colpisce il campanello del pranzo: tutti lasciano la rissa e {A} si serve.",
     "Il bambino tira una nocciolina sul cappello del baro: saltano fuori le carte e {A} riprende la posta."
    ],
    "scappa": [
     "La mamma del bambino lo chiama per la cena: saluta {A} con la fionda in mano e non torna."
    ],
    "ferito": [
     "Il bambino tira alla torta per difendere {A} e sbaglia mira: nocciolina in fronte e bernoccolo."
    ],
    "male": [
     "Il bambino rompe lo specchio del saloon: paga {A}, a rate, lavorando. Niente più miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il bambino colpisce la campana dell'incendio: lo sceriffo corre col secchio e lascia stare {A}.",
     "Il bambino di {A} sfida lo sceriffo a biglie: gli vince tutto, distintivo compreso. Arresto rimandato."
    ],
    "scappa": [
     "La maestra viene a riprendersi il bambino per la scuola: lui saluta {A} con la mano appiccicosa."
    ],
    "ferito": [
     "Il bambino nasconde {A} sotto il letto, tra i giocattoli: un trenino di latta nella schiena."
    ],
    "male": [
     "Il bambino vende allo sceriffo il nascondiglio di {A} per tre caramelle. La banda si scioglie. ¦ Prezzo di favore: tre."
    ]
   }
  },
  "Il Venditore di Elisir": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il venditore stappa l'elisir di violetta: l'odore è così forte che la rissa scappa fuori, {A} cena.",
     "Il venditore convince l'oste che il conto di {A} si paga con due bottiglie di elisir: accettato."
    ],
    "scappa": [
     "Al saloon l'elisir va a ruba: il venditore lascia {A} e parte a cercare altre erbe."
    ],
    "ferito": [
     "Il venditore cura {A} con l'elisir rinforzante: singhiozzo a ritmo di banjo tutta la sera."
    ],
    "male": [
     "Il venditore convince {A} che l'elisir vale più dell'oro: si parte col carretto a venderlo."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il venditore rifila allo sceriffo l'elisir per la memoria: dimentica chi cercava, e {A} passa.",
     "Lo sceriffo cerca {A}, il venditore gli lucida la pelata con la lozione: quello corre allo specchio."
    ],
    "scappa": [
     "Lo sceriffo, calvo e speranzoso, si porta a casa il venditore con tutte le boccette: {A} resta a piedi."
    ],
    "ferito": [
     "Il venditore camuffa {A} con la tintura miracolosa: i capelli escono verdi."
    ],
    "male": [
     "L'elisir fa starnutire lo sceriffo, che sbatte il naso contro {A}: scoperto il trucco, tutti a casa."
    ]
   }
  },
  "Il Cognato": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il cognato chiede un prestito ai litiganti: tutti spariscono e {A} resta a mangiare in pace.",
     "Il cognato vince a carte con la fortuna del principiante e per una volta offre lui la cena a {A}."
    ],
    "scappa": [
     "Il cognato trova al saloon qualcuno che gli offre il divano: saluta {A} e va a vivere lì."
    ],
    "ferito": [
     "Il cognato fa scudo a {A} ma si scansa all'ultimo: torta in pieno e un orecchio tappato di panna."
    ],
    "male": [
     "Il cognato firma il conto del saloon a nome di {A}: un anno dietro il bancone a ripagarlo."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il cognato attacca coi suoi problemi: dopo un'ora lo sceriffo scappa, e di {A} non parla più.",
     "Il cognato di {A} attacca a vendere allo sceriffo un'enciclopedia a rate: lo sceriffo scappa al volume due."
    ],
    "scappa": [
     "Allo sceriffo serve qualcuno che non faccia niente: il cognato di {A} è nato per quel posto."
    ],
    "ferito": [
     "Il cognato presta a {A} la sua giacca mai lavata per travestirsi: naso tappato tutto il giorno."
    ],
    "male": [
     "Il cognato, per un favore allo sceriffo, gli indica dove si trova {A}. Si cambia parentela e paese."
    ]
   }
  },
  "Quello del Manifesto «Ricercato»": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il ricercato entra nel saloon e tutti i litiganti lo fissano a bocca aperta: {A} mangia indisturbato.",
     "Il ricercato ha la faccia così famosa che il baro restituisce tutto a {A} senza fiatare."
    ],
    "scappa": [
     "Al saloon riconoscono il ricercato per il manifesto: scappa dalla finestra senza salutare {A}."
    ],
    "ferito": [
     "Il ricercato usa {A} come paravento: la torta col piatto arriva sul naso, che diventa un peperone."
    ],
    "male": [
     "Il ricercato firma il conto col nome di {A}: meglio lasciare città e miniera che pagare quel totale."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo confronta il ricercato col manifesto, venuto malissimo: non è lui. E lascia stare {A}.",
     "Il ricercato indica allo sceriffo una taglia molto più grossa della sua: {A} può disfare le valigie."
    ],
    "scappa": [
     "Lo sceriffo vede il ricercato, lui saluta {A} e scappa a piedi: la caccia continua altrove."
    ],
    "ferito": [
     "Il ricercato si nasconde dietro {A} e indietreggiando pesta forte: un alluce gonfio come una patata."
    ],
    "male": [
     "Il ricercato, per uno sconto sulla sua taglia, indica {A} allo sceriffo: capito il tipo, si molla tutto."
    ]
   }
  },
  "Il Bandito Troppo Gentile": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il bandito gentile chiede «permesso» in mezzo alla rissa: tutti si scansano e {A} passa con la torta.",
     "Il bandito gentile si scusa col baro finché quello restituisce tutto a {A}."
    ],
    "scappa": [
     "L'oste vede il bandito gentile che sparecchia e lo assume: lui chiede scusa e pianta {A}."
    ],
    "ferito": [
     "Il bandito cede il posto a {A} proprio sulla traiettoria della torta: crema nel naso e mille scuse."
    ],
    "male": [
     "Il bandito gentile regala i risparmi di {A} all'oste, scusandosi: senza un soldo si torna a casa."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il bandito gentile invita lo sceriffo a un tè e gli fa scordare il motivo: {A} torna a cena.",
     "Lo sceriffo cerca {A}, il bandito gli cede la sedia, il dolce e il cuscino: si addormenta."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma il bandito lo accompagna a casa per educazione, e da allora ci abita."
    ],
    "ferito": [
     "Il bandito nasconde {A} con la sua mantella e chiede scusa ogni minuto: mal di testa."
    ],
    "male": [
     "Il bandito non sa mentire e dice allo sceriffo dov'è {A}: la banda finisce in un'altra contea."
    ]
   }
  },
  "Il Cowboy col Singhiozzo": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il cowboy fa «hic!» proprio al momento del lancio: la torta finisce sul baro e {A} vince.",
     "Un singhiozzo così forte che i litiganti si spaventano e scappano: {A} resta col banchetto."
    ],
    "scappa": [
     "Al saloon c'è una gara di singhiozzo: il cowboy vince e parte in tournée. A {A} dedica un «hic»."
    ],
    "ferito": [
     "Il cowboy singhiozza col caffè in mano: la tazza vola, e {A} si scotta la lingua."
    ],
    "male": [
     "Il singhiozzo rompe tre bicchieri e il conto va a {A}: piatti da lavare fino a Natale."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo cerca {A} e interroga il cowboy: dopo dieci «hic» si arrende e va a casa.",
     "Il cowboy singhiozza «{A}... hic... a sud»: lo sceriffo parte verso sud senza aspettare il resto."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma trova nel singhiozzo del cowboy la sveglia perfetta: se lo porta a casa."
    ],
    "ferito": [
     "Il cowboy attacca a singhiozzare nel nascondiglio: {A} gli tappa la bocca e si prende un morso."
    ],
    "male": [
     "Un «hic» tremendo spalanca la porta del nascondiglio di {A}: lo sceriffo è già lì, caccia finita."
    ]
   }
  },
  "Cacciatrice di Tesori": {
   "tag": "",
   "saloon": {
    "ok": [
     "La cacciatrice di tesori fruga sotto le assi del saloon e trova un doblone: il conto di {A} è saldato.",
     "La cacciatrice scova sotto il tavolo la scatolina segreta del baro, zeppa di assi: {A} si rifà."
    ],
    "scappa": [
     "Sul tovagliolo di {A} c'è il disegno di un tesoro: la cacciatrice se lo infila in tasca e parte."
    ],
    "ferito": [
     "La cacciatrice tira {A} giù da una botola per scappare dalla rissa: atterraggio sul sedere."
    ],
    "male": [
     "La cacciatrice mostra a {A} la mappa di un galeone: molto meglio di una miniera, si salpa."
    ]
   },
   "sceriffo": {
    "ok": [
     "La cacciatrice pianta una grande X in fondo al campo: lo sceriffo scava tutto il giorno e {A} sfila.",
     "Lo sceriffo cerca {A}, ma la cacciatrice parla di un forziere sotto il municipio: lui corre per la pala."
    ],
    "scappa": [
     "Lo sceriffo ha in soffitta una mappa misteriosa: la cacciatrice lascia {A} per decifrarla."
    ],
    "ferito": [
     "La cacciatrice nasconde {A} in un vecchio baule: ne esce tra ragnatele e starnuti."
    ],
    "male": [
     "La cacciatrice baratta il nascondiglio di {A} per una mappa: la banda resta a spasso e si scioglie."
    ]
   }
  },
  "Regina del Rodeo": {
   "tag": "r",
   "saloon": {
    "ok": [
     "La regina del rodeo salta sul bancone come su un toro: la rissa la guarda e {A} finisce la cena.",
     "La regina del rodeo sfida il baro a braccio di ferro e vince: {A} si riprende la posta."
    ],
    "scappa": [
     "Fuori passa il circuito del rodeo: la regina si allaccia gli speroni, saluta {A} e riparte."
    ],
    "ferito": [
     "La regina insegna a {A} a cavalcare la sedia come un toro: vince la sedia, sedere dolorante."
    ],
    "male": [
     "La regina offre a {A} un posto in arena a far correre i tori: piace tanto che si resta lì."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo è un tifoso della regina: chiede l'autografo sul cappello e non vede {A} passare. ¦ Ci ha messo anche la data.",
     "La regina prende al lazo lo sceriffo per gioco: lui ride, resta legato un'ora e {A} se ne va."
    ],
    "scappa": [
     "Lo sceriffo organizza il rodeo della contea e offre la corona: la regina lascia {A}."
    ],
    "ferito": [
     "La regina fa salire {A} dietro di sé al galoppo per scappare: ginocchia a molla fino a domani."
    ],
    "male": [
     "La regina firma distratta col nome di {A} sul registro degli arrestati: un mese a spaccare legna."
    ]
   }
  },
  "Capo di Cento Cowboy": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il capo dei cento cowboy fa un fischio: ne entrano venti, la rissa si spegne e {A} brinda.",
     "Al momento del conto il capo passa il cappello tra i suoi cento: la cena di {A} è pagata."
    ],
    "scappa": [
     "I cento cowboy vengono a riprendersi il loro capo: {A} non può certo dire di no a cento cowboy."
    ],
    "ferito": [
     "Il capo fa entrare tutti i cento nel saloon per difendere {A}: nella calca, un piede pestato forte."
    ],
    "male": [
     "Il capo offre a {A} il posto numero centouno: vitto, fuoco e stelle, niente più miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo cerca {A}, ma cento cowboy con lo stesso cappello alzano la mano: rinuncia. ¦ Cento alibi.",
     "Cento cowboy augurano in coro il buongiorno allo sceriffo: commozione generale, {A} sfila via."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma invita i cento cowboy alla fiera: partono tutti, con il capo in testa."
    ],
    "ferito": [
     "Il capo nasconde {A} in mezzo alla mandria dei suoi: tanti zoccoli, un alluce schiacciato."
    ],
    "male": [
     "Uno dei cento, chiacchierone, indica {A} allo sceriffo: la banda è servita, si va a fare i mandriani."
    ]
   }
  },
  "Campionessa di Lazo": {
   "tag": "",
   "saloon": {
    "ok": [
     "La campionessa acchiappa al lazo la torta a mezz'aria e la posa nel piatto di {A}.",
     "Un giro di corda e il baro resta legato alla sedia: la campionessa fa restituire tutto a {A}."
    ],
    "scappa": [
     "Al saloon c'è la gara nazionale di lazo: la campionessa prende la corda, saluta {A} e parte."
    ],
    "ferito": [
     "La campionessa tira via {A} dalle torte col lazo, un po' stretto: segno della corda sulla pancia."
    ],
    "male": [
     "La campionessa insegna a {A} a lanciare il lazo: passione a prima vista, e nasce una scuola di corda."
    ]
   },
   "sceriffo": {
    "ok": [
     "La campionessa lega gli stivali dello sceriffo con un lancio solo: mentre li slega, {A} se la fila.",
     "Lo sceriffo cerca {A}, ma vuole prima vedere un giro di lazo: ci resta fino a buio."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma gli scappa una gallina: la campionessa la insegue col lazo e non torna."
    ],
    "ferito": [
     "La campionessa issa {A} sul tetto col lazo: capitombolo dalla grondaia e schiena indolenzita."
    ],
    "male": [
     "La campionessa, a furia di lanciare, acchiappa {A} davanti allo sceriffo: fine della corsa all'oro."
    ]
   }
  },
  "Fabbro del Villaggio": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il fabbro piega con due dita l'attizzatoio: i litiganti tacciono e {A} finisce la torta.",
     "Il fabbro vince la gara di braccio di ferro e il premio è il conto di {A} pagato."
    ],
    "scappa": [
     "L'oste offre al fabbro tutti gli sgabelli da rifare: lui pianta {A} e accende la forgia."
    ],
    "ferito": [
     "Il fabbro dà a {A} una pacca per consolare dalla torta in faccia: spalla indolenzita."
    ],
    "male": [
     "Il fabbro regala a {A} un grembiule di cuoio: piace tanto che si apre una fucina."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il fabbro batte sul ferro tanto forte che lo sceriffo si tappa le orecchie e scappa senza {A}.",
     "Lo sceriffo ha perso la chiave delle manette: il fabbro la rifà e in cambio lui ignora {A}."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma mostra una sbarra storta: il fabbro non dorme finché non rifà tutta la caserma."
    ],
    "ferito": [
     "Il fabbro copre {A} con un secchio di ferro come travestimento: rimbombo nella testa tutto il giorno."
    ],
    "male": [
     "Il fabbro collauda le manette nuove chiudendole a {A} davanti allo sceriffo, che ringrazia."
    ]
   }
  },
  "Avvocata di Città": {
   "tag": "",
   "saloon": {
    "ok": [
     "L'avvocata legge il conto, trova tre errori di diritto e l'oste finisce per pagare {A}. ¦ Parcella a parte.",
     "L'avvocata dimostra che la torta lanciata è un regalo: {A} se la tiene e la mangia."
    ],
    "scappa": [
     "Al tavolo di {A} litigano tutti e pagano bene: l'avvocata apre studio in fondo al bancone."
    ],
    "ferito": [
     "L'avvocata difende {A} sventolando i fascicoli, ne cadono venti: un piede gonfio."
    ],
    "male": [
     "L'avvocata trova che {A} ha ereditato una casa in città: si va subito a godersela."
    ]
   },
   "sceriffo": {
    "ok": [
     "L'avvocata chiede il mandato in tre copie: lo sceriffo non ne ha nemmeno una e chiede scusa a {A}.",
     "Lo sceriffo cerca {A}, ma l'avvocata gli legge il codice fino a pagina cento: lui scappa sbadigliando."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma l'avvocata gli trova un errore nella paga: corrono in tribunale e non tornano."
    ],
    "ferito": [
     "L'avvocata consiglia a {A} di fare la statua davanti allo sceriffo: dopo ore, crampo ai polpacci."
    ],
    "male": [
     "L'avvocata patteggia per {A} un anno a fare il bucato in caserma: e l'oro aspetterà qualcun altro."
    ]
   }
  },
  "Ingegnere delle Ferrovie": {
   "tag": "",
   "saloon": {
    "ok": [
     "L'ingegnere calcola la traiettoria delle torte e sposta {A} di un palmo: tutto pulito. ¦ Un palmo preciso.",
     "L'ingegnere fa partire un fischio da locomotiva: la rissa si immobilizza e {A} cena."
    ],
    "scappa": [
     "Al tavolo di {A} c'è da progettare un ponte fino al mare: l'ingegnere srotola le carte e parte."
    ],
    "ferito": [
     "L'ingegnere costruisce a {A} un riparo di sedie che crolla al primo soffio: ginocchio ammaccato."
    ],
    "male": [
     "L'ingegnere offre a {A} il posto di capo cantiere: binari, paga fissa e zero miniere."
    ]
   },
   "sceriffo": {
    "ok": [
     "L'ingegnere fa passare un treno merci tra lo sceriffo e {A}: finiti i vagoni, non c'è più nessuno.",
     "Lo sceriffo cerca {A}, l'ingegnere gli mostra i disegni della ferrovia: dopo un'ora si arrende."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} mostrando il suo trenino di latta: l'ingegnere va a casa sua a migliorarlo e resta là."
    ],
    "ferito": [
     "L'ingegnere nasconde {A} sotto la locomotiva ferma: faccia nera di fuliggine."
    ],
    "male": [
     "L'ingegnere sbaglia binario e spedisce {A} in fondo al West: si sta così bene che nessuno torna."
    ]
   }
  },
  "Geologa": {
   "tag": "",
   "saloon": {
    "ok": [
     "La geologa pesa il dado del baro: dentro c'è un sassolino, e {A} si riprende la posta. ¦ Scienza.",
     "La geologa mette sul bancone un sasso che luccica: l'oste lo prende come pagamento per la cena di {A}."
    ],
    "scappa": [
     "Sotto lo stivale di {A} spunta una roccia rarissima: la geologa resta lì col martelletto."
    ],
    "ferito": [
     "La geologa infila {A} sotto il tavolo, «lo strato più sicuro»: testata in pieno."
    ],
    "male": [
     "La geologa mostra a {A} un sasso che canta nel vento: si va a cercarne altri, niente oro."
    ]
   },
   "sceriffo": {
    "ok": [
     "La geologa convince lo sceriffo che il suo fermacarte è una meteora: lui corre al museo e scorda {A}.",
     "Lo sceriffo cerca {A}, la geologa gli spiega la formazione delle rocce: dopo mezz'ora dorme."
    ],
    "scappa": [
     "Lo sceriffo ha trovato un osso di dinosauro dietro la caserma: la geologa lascia {A}."
    ],
    "ferito": [
     "La geologa nasconde {A} tra le rocce: un'ora in ginocchio sui sassi, ginocchia a puntini."
    ],
    "male": [
     "La geologa giura allo sceriffo che nella miniera c'è sabbia: è così brava che ci crede pure {A}, e rinuncia."
    ]
   }
  },
  "Banchiera": {
   "tag": "",
   "saloon": {
    "ok": [
     "La banchiera paga il conto con un prestito a tasso zero: {A} si alza con la pancia piena.",
     "La banchiera conta le fiches del baro, ne mancano venti: fa restituire tutto a {A}."
    ],
    "scappa": [
     "La banchiera scopre che il saloon guadagna più della banca, lo compra e saluta {A}. ¦ Ottimo investimento."
    ],
    "ferito": [
     "La banchiera rotea la borsa delle monete in difesa di {A}, ma sbaglia mira: mento gonfio."
    ],
    "male": [
     "La banchiera offre a {A} un posto allo sportello: orario comodo, finestra al sole, e chi scava più?"
    ]
   },
   "sceriffo": {
    "ok": [
     "La banchiera ricorda allo sceriffo la rata in ritardo: lui diventa rosso e lascia andare {A}.",
     "Lo sceriffo cerca {A}, ma la banchiera gli offre un mutuo: lui passa un'ora a firmare carte."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} coi risparmi in un calzino: la banchiera, inorridita, lo scorta fino alla città."
    ],
    "ferito": [
     "La banchiera chiude {A} nell'armadio dei registri: tanta polvere e starnuti a raffica."
    ],
    "male": [
     "La banchiera presenta allo sceriffo il conto scoperto di {A}: meglio cambiare contea di notte."
    ]
   }
  },
  "Detective": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il detective annusa le carte, sanno di panna: il baro le segnava così, e {A} si riprende i soldi.",
     "Il detective scopre chi ha gonfiato il conto di {A}: il cuoco confessa e offre lui."
    ],
    "scappa": [
     "Al saloon sparisce il pianoforte: il detective prende la lente, saluta {A} e non torna."
    ],
    "ferito": [
     "Il detective ispeziona la faccia di {A} con la lente al sole: un puntino bruciacchiato sul naso."
    ],
    "male": [
     "Il detective propone a {A} di fare da assistente: lente, taccuino e pista nuova, addio oro."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il detective semina una pista finta di noccioline: lo sceriffo la segue lontano da {A}.",
     "Lo sceriffo cerca {A}, il detective gli mostra che ha il cappello al contrario: se ne va confuso."
    ],
    "scappa": [
     "Lo sceriffo non risolve un caso da anni: il detective accetta di aiutarlo e lascia {A}."
    ],
    "ferito": [
     "Il detective traveste {A} da attaccapanni per studiare lo sceriffo: braccia addormentate."
    ],
    "male": [
     "Il detective, onesto fino in fondo, dice allo sceriffo dov'è {A}: la banda va a fare i bravi."
    ]
   }
  },
  "Sindaca": {
   "tag": "",
   "saloon": {
    "ok": [
     "La sindaca suona il campanello del consiglio comunale: la rissa si mette in fila e {A} cena.",
     "La sindaca emette un'ordinanza contro i conti salati: l'oste offre la serata a {A}."
    ],
    "scappa": [
     "La sindaca trova il saloon così disordinato che ci sposta il municipio: non ha più tempo per {A}."
    ],
    "ferito": [
     "La sindaca fa un discorso mentre {A} ha la torta in faccia: un'ora fermi, e la panna finisce nelle orecchie."
    ],
    "male": [
     "La sindaca nomina {A} responsabile delle panchine: un incarico serio, la miniera non si guarda più."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo cerca {A}, ma la sindaca gli ricorda chi firma la sua paga: fa un inchino e va.",
     "La sindaca proclama il giorno delle strette di mano: lo sceriffo ne stringe cento e si scorda di {A}."
    ],
    "scappa": [
     "La sindaca e lo sceriffo si accorgono di amare gli stessi regolamenti: lei lascia {A}."
    ],
    "ferito": [
     "La sindaca nasconde {A} dietro il busto del municipio: il naso di marmo nella schiena."
    ],
    "male": [
     "La sindaca, per fare bella figura, consegna {A} allo sceriffo con un fiocco: servizi utili in piazza."
    ]
   }
  },
  "Mago dei Travestimenti": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il mago veste {A} da nonnina in un lampo: davanti a una nonnina le torte si fermano.",
     "Il mago si traveste da oste, cancella il conto e offre il bis a {A}: nessuno se ne accorge."
    ],
    "scappa": [
     "Il mago si traveste da cantante, piace a tutto il saloon e resta lì: {A} parte senza."
    ],
    "ferito": [
     "Il mago traveste {A} con due baffoni finti: la colla è forte, e il labbro tira per giorni."
    ],
    "male": [
     "Il mago trasforma {A} in una comparsa da teatro: il palco piace troppo, si parte in tournée."
    ]
   },
   "sceriffo": {
    "ok": [
     "In due mosse il mago trasforma {A} in un attaccapanni: lo sceriffo ci appende il cappello.",
     "Lo sceriffo entra, il mago diventa lo sceriffo: i due si guardano confusi e {A} esce."
    ],
    "scappa": [
     "Il mago si traveste da sceriffo così bene che il paese lo vuole in caserma: si mette la stella e lascia {A}."
    ],
    "ferito": [
     "Il mago traveste {A} da barile: rotola giù dalle scale fino in strada."
    ],
    "male": [
     "Il costume da vacca è così perfetto che {A} finisce all'asta del bestiame, e poi in un ranch."
    ]
   }
  },
  "Veterinario": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il veterinario calma la rissa come una mandria agitata, con una zolletta: {A} finisce la torta.",
     "Il veterinario visita il cavallo dell'oste: per ringraziarlo, il conto di {A} scompare."
    ],
    "scappa": [
     "In fondo al saloon un vitello sta per nascere: il veterinario saluta {A} e non ricompare."
    ],
    "ferito": [
     "Il veterinario cura {A} dalla botta con la pomata per cavalli: puzza da stalla per due giorni. ¦ Ma la botta è passata."
    ],
    "male": [
     "Il veterinario porta a {A} un puledro orfano da allattare: con quel musetto, la miniera sparisce."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo cerca {A}, il veterinario gli dice che il suo cavallo ha il raffreddore: corre in stalla.",
     "Il veterinario regala allo sceriffo un cucciolo: lui gioca tutto il pomeriggio e {A} è al sicuro."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} con un cane zoppo in braccio: il veterinario lo segue per curarlo e resta là."
    ],
    "ferito": [
     "Il veterinario nasconde {A} in stalla tra le capre: una linguata sulla guancia e starnuti."
    ],
    "male": [
     "Il veterinario, ligio al dovere, dice allo sceriffo dove si nasconde {A}: partenza col primo carro."
    ]
   }
  },
  "Giudice": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il giudice batte il martelletto sul tavolo: il conto è dichiarato nullo e {A} si gode il dolce. ¦ Seduta tolta.",
     "Il giudice dichiara il baro colpevole di carte nella manica: tutto torna a {A}."
    ],
    "scappa": [
     "Al saloon c'è una lite nuova ogni dieci minuti: il giudice è al settimo cielo e lascia {A} per restare."
    ],
    "ferito": [
     "Il giudice batte il martelletto per fermare la rissa e prende il dito di {A}."
    ],
    "male": [
     "Il giudice condanna {A}, per la torta lanciata, a spolverare la biblioteca per un anno intero."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il giudice spiega allo sceriffo che il manifesto di {A} è scaduto ieri: lui lo strappa.",
     "Lo sceriffo sventola il mandato, il giudice ci trova tre errori di ortografia: {A} intanto se ne va."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma litiga col vicino: il giudice li segue per dare la sentenza e non torna."
    ],
    "ferito": [
     "Il giudice presta a {A} la sua toga per sparire: inciampo sull'orlo e ginocchia sbucciate."
    ],
    "male": [
     "Il giudice, imparziale fino al midollo, condanna {A} a spazzare la piazza per un anno."
    ]
   }
  },
  "Capitana di Battello": {
   "tag": "r",
   "saloon": {
    "ok": [
     "La capitana suona la sirena del battello: tutti scappano temendo la piena e {A} cena da re.",
     "La capitana scommette a braccio di ferro da marinaio e vince il conto di {A}."
    ],
    "scappa": [
     "Il fiume si gonfia: la capitana si infila il berretto, saluta {A} e torna al timone."
    ],
    "ferito": [
     "La capitana trascina {A} fuori dalla rissa con un nodo da marinaio: braccia intorpidite."
    ],
    "male": [
     "La capitana offre a {A} il giro del fiume fino al mare: onde, gabbiani e tanti saluti al West."
    ]
   },
   "sceriffo": {
    "ok": [
     "La capitana imbarca lo sceriffo per una gita e lo sbarca due contee dopo, lontano da {A}.",
     "Lo sceriffo cerca {A} sul battello, ma la capitana vuole il biglietto: lui va a fare la coda e sparisce."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma vuole imparare a remare: la capitana lo porta al largo e non torna."
    ],
    "ferito": [
     "La capitana nasconde {A} in stiva tra le botti di pesce: un odore che resta."
    ],
    "male": [
     "La capitana porta in salvo la banda di {A} sul fiume fino al mare: e della miniera non si parla più."
    ]
   }
  },
  "Padrona del Saloon": {
   "tag": "",
   "saloon": {
    "ok": [
     "La padrona del saloon dà un colpo di campana: tutti zitti, e il conto di {A} lo offre la casa.",
     "La padrona butta fuori il baro per un orecchio e ridà tutto a {A}, con un pasticcino."
    ],
    "scappa": [
     "La padrona, con gli incassi, apre un secondo saloon in un'altra città: un bacio a {A} e via."
    ],
    "ferito": [
     "La padrona dà a {A} il peperoncino speciale della casa per tirarsi su: lingua in fiamme."
    ],
    "male": [
     "La padrona propone a {A} di lavare i piatti in cambio di una stanza: comodo, e addio miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "La padrona serve allo sceriffo la torta speciale della casa: lui chiude gli occhi e {A} esce.",
     "Lo sceriffo chiede di {A}, la padrona lo invita al tavolo delle carte: quello si siede e perde la stella."
    ],
    "scappa": [
     "Lo sceriffo chiede la mano della padrona davanti a tutti: lei dice sì e saluta {A}."
    ],
    "ferito": [
     "La padrona nasconde {A} nell'armadio delle tovaglie: al buio, un attaccapanni in fronte."
    ],
    "male": [
     "La padrona ha un debito con lo sceriffo e lo paga indicando {A}: la banda scappa a piedi."
    ]
   }
  },
  "Pianista del Saloon": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il pianista attacca un valzer: i lanciatori di torte ballano e {A} finisce la cena.",
     "Il pianista nasconde nel piano la posta di {A} e la restituisce quando il baro è uscito."
    ],
    "scappa": [
     "Un impresario di città sente il pianista e gli offre un teatro: saluta {A} con un accordo."
    ],
    "ferito": [
     "Il pianista chiude il coperchio per parare le torte, ma sui tasti c'erano le dita di {A}."
    ],
    "male": [
     "Il pianista insegna a {A} le prime note: che talento, si parte a suonare di città in città."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il pianista suona una ninnananna: lo sceriffo si addormenta sul manifesto di {A}.",
     "Lo sceriffo cerca {A}, il pianista gli chiede di cantare: fa il bis e dimentica tutto."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma si mette a cantare: il pianista perde la testa per quella voce e va con lui."
    ],
    "ferito": [
     "Il pianista infila {A} dentro il piano: a ogni nota un martelletto sul sedere."
    ],
    "male": [
     "Il pianista sposta il piano per far sedere lo sceriffo, e dietro compare {A}: caccia finita."
    ]
   }
  },
  "Contadino": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il contadino porta un cavolfiore enorme al tavolo: tutti lo ammirano e {A} finisce la torta.",
     "Il contadino salda il conto di {A} con tre sacchi di patate: l'oste ci sta."
    ],
    "scappa": [
     "Comincia la semina: il contadino guarda il cielo, guarda {A} e sceglie il cielo."
    ],
    "ferito": [
     "Il contadino difende {A} con un forcone di fieno: paglia in gola e tosse."
    ],
    "male": [
     "Il contadino offre a {A} un orto con vista: si comincia coi fagiolini, e chi scava più?"
    ]
   },
   "sceriffo": {
    "ok": [
     "Il contadino nasconde {A} nel carro di fieno: lo sceriffo saluta il fieno e tira dritto. ¦ Il fieno non parla.",
     "Lo sceriffo cerca {A}, ma il contadino gli mette in braccio un sacco di zucche enormi: fine dell'indagine."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma assaggia una carota: il contadino lo porta a vedere il campo e restano là."
    ],
    "ferito": [
     "Il contadino nasconde {A} nel pollaio: una beccata sul sedere."
    ],
    "male": [
     "Il contadino vende le uova allo sceriffo e gli regala pure l'indirizzo di {A}: valigie subito."
    ]
   }
  },
  "Ballerina di Can-Can": {
   "tag": "r",
   "saloon": {
    "ok": [
     "La ballerina fa un calcio altissimo e la torta rimbalza sul baro: {A} finisce la cena.",
     "La ballerina trascina tutti i litiganti nel can-can: ballano a braccetto e {A} si riprende."
    ],
    "scappa": [
     "Una compagnia di Parigi vede la ballerina sul tavolo del saloon: contratto firmato, e {A} perde la socia."
    ],
    "ferito": [
     "La ballerina insegna a {A} il calcio del can-can contro le torte: strappo alla coscia."
    ],
    "male": [
     "La ballerina scopre che {A} balla benissimo: si forma un numero a due e si parte per i teatri."
    ]
   },
   "sceriffo": {
    "ok": [
     "La ballerina fa ballare lo sceriffo finché perde il fiato: di {A} non si ricorda più.",
     "Lo sceriffo cerca {A}, ma la ballerina attacca il can-can: lui arrossisce, si copre gli occhi e va."
    ],
    "scappa": [
     "Lo sceriffo chiede alla ballerina un giro di danza, poi la mano: nozze, e {A} resta a guardare."
    ],
    "ferito": [
     "La ballerina nasconde {A} sotto la gonna a balze: al primo passo si rotola e i gomiti si sbucciano."
    ],
    "male": [
     "La ballerina, per farsi bella con lo sceriffo, indica {A} con la punta del piede: finita la festa."
    ]
   }
  },
  "Giornalista": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il giornalista annuncia che scriverà i nomi dei litiganti: tutti composti, e {A} finisce la torta.",
     "Il giornalista intervista il baro finché confessa per finire sul giornale: {A} incassa."
    ],
    "scappa": [
     "Il giornalista sente di una rissa più grossa nel saloon accanto: molla {A} a metà di una frase."
    ],
    "ferito": [
     "Il giornalista fotografa {A} con la torta in faccia, col lampo al magnesio: occhi abbagliati."
    ],
    "male": [
     "Il giornalista assume {A} per consegnare il giornale: paga sicura, niente più caccia all'oro."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il giornalista promette allo sceriffo la prima pagina: lui si sistema i baffi e scorda {A}.",
     "Lo sceriffo cerca {A}, il giornalista gli fa venti domande di fila: quello scappa senza rispondere."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} vantandosi delle sue imprese: il giornalista lo segue per farne un libro."
    ],
    "ferito": [
     "Il giornalista copre {A} con un mucchio di giornali vecchi: inchiostro su tutta la faccia."
    ],
    "male": [
     "Il giornalista stampa l'indirizzo di {A} a caratteri enormi: tocca leggerlo da molto lontano."
    ]
   }
  },
  "Suonatore di Banjo": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il banjo parte al galoppo e la rissa diventa una quadriglia: {A} balla e si rimette in forma.",
     "Il banjoista canta il conto in musica e l'oste, intenerito, lo cancella per {A}."
    ],
    "scappa": [
     "Fuori passa un carro di cantanti: il banjoista ci salta su e saluta {A} con un accordo."
    ],
    "ferito": [
     "Il banjoista para le torte col banjo e lo sbatte sul gomito di {A}: scossa fino alle dita."
    ],
    "male": [
     "Il suonatore insegna a {A} una canzone allegra: si parte insieme a suonare nelle piazze."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il banjoista suona così veloce che lo sceriffo balla fino alla porta e non ferma {A}.",
     "Lo sceriffo cerca {A}, il banjoista gli canta di un bandito più famoso: corre a cercare quello."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma si mette a ballare: il banjoista, con un pubblico così, va a casa sua."
    ],
    "ferito": [
     "Il banjoista suona forte per coprire i passi di {A}: un fischio nelle orecchie che dura ore."
    ],
    "male": [
     "Il banjoista infila il nascondiglio di {A} nel ritornello, lo sceriffo lo canticchia e arriva."
    ]
   }
  },
  "Stalliere": {
   "tag": "",
   "saloon": {
    "ok": [
     "Lo stalliere porta nel saloon l'odore di stalla: i litiganti scappano tutti e {A} finisce la cena.",
     "Lo stalliere trova assi nella bisaccia del ronzino del baro: {A} si riprende la posta."
    ],
    "scappa": [
     "Fuori c'è un cavallo col mal di pancia: lo stalliere molla {A} e passa la notte in stalla."
    ],
    "ferito": [
     "Lo stalliere striglia {A} dalla panna con la spazzola dei cavalli: pelle rossa e lucida."
    ],
    "male": [
     "Lo stalliere offre a {A} un posto in scuderia: si dorme nel fieno così bene che addio miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo stalliere slega il cavallo dello sceriffo: lui lo insegue per tre miglia e scorda {A}. ¦ Il cavallo aveva un appuntamento.",
     "Lo sceriffo cerca {A}, lo stalliere mette in mano allo sceriffo un badile: prima si pulisce la stalla."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} su un cavallo zoppo: lo stalliere lo porta a casa per curarlo e non torna."
    ],
    "ferito": [
     "Lo stalliere nasconde {A} nella mangiatoia: un cavallo scambia un orecchio per una carota."
    ],
    "male": [
     "Lo stalliere scambia il segreto di {A} con un sacco di avena: la banda si imbarca per le isole."
    ]
   }
  },
  "Droghiere": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il droghiere lancia caramelle: tutti si chinano a raccoglierle e {A} esce con la torta.",
     "Il droghiere aggiunge il conto di {A} al registro del suo negozio e lo «dimentica»: gratis."
    ],
    "scappa": [
     "Arriva il carro delle merci: il droghiere non resiste, conta i barattoli e si scorda di {A} per sempre."
    ],
    "ferito": [
     "Il droghiere cura {A} con la menta della bottega: bocca gelata che fa parlare a soffi."
    ],
    "male": [
     "Il droghiere offre a {A} il banco delle caramelle: un lavoro troppo dolce per rifiutare."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il droghiere offre allo sceriffo i cetriolini: quello non smette più di mangiarne, e {A} esce.",
     "Lo sceriffo cerca {A}, il droghiere gli legge tutta la lista della spesa: se ne va a metà."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} e intanto prende caramelle senza pagare: il droghiere lo insegue col conto."
    ],
    "ferito": [
     "Il droghiere nasconde {A} nel sacco del caffè: occhi spalancati tutta la notte."
    ],
    "male": [
     "Il droghiere dice allo sceriffo dove porta la spesa a {A}: nascondiglio bruciato, si va via."
    ]
   }
  },
  "Boscaiolo": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il boscaiolo si alza in tutta la sua altezza: la rissa si siede di colpo e {A} mangia in pace.",
     "Il boscaiolo sfida il baro a tagliare un ceppo: vince e restituisce a {A} la posta."
    ],
    "scappa": [
     "Al boscaiolo parlano di una foresta intera da tagliare: ascia in spalla, saluta {A} e parte."
    ],
    "ferito": [
     "Il boscaiolo dà a {A} una pacca da abete per consolare: schiena in frantumi per un giorno."
    ],
    "male": [
     "Il boscaiolo propone a {A} una capanna tra i pini: legna, pace e niente oro sotto terra."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il boscaiolo lascia cadere un tronco davanti alla porta: lo sceriffo non passa e {A} fugge dal retro.",
     "Lo sceriffo cerca {A}, il boscaiolo gli mostra l'ascia e sorride: lui si ricorda un impegno."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} tremando dal freddo: il boscaiolo va a spaccargli la legna e resta lì."
    ],
    "ferito": [
     "Il boscaiolo nasconde {A} in cima a un pino: resina dappertutto."
    ],
    "male": [
     "Il boscaiolo, per onestà, porta lo sceriffo dritto da {A}: tutta la banda si trasferisce al Nord."
    ]
   }
  },
  "Vedetta": {
   "tag": "r",
   "saloon": {
    "ok": [
     "La vedetta vede la torta partire e grida «Giù!»: {A} si abbassa e la torta colpisce il baro.",
     "Dall'alto la vedetta scorge gli assi nella manica del baro: {A} si riprende la posta."
    ],
    "scappa": [
     "La vedetta dal balcone vede qualcosa all'orizzonte, corre a controllare e non torna da {A}."
    ],
    "ferito": [
     "La vedetta grida «Torta a destra!» ma era a sinistra: {A} la prende in pieno sull'orecchio."
    ],
    "male": [
     "La vedetta insegna a {A} a guardare dal campanile: si sta così bene che non si scende più."
    ]
   },
   "sceriffo": {
    "ok": [
     "La vedetta avvista lo sceriffo da tre miglia: {A} ha tempo di finire il pisolino e sparire.",
     "Lo sceriffo sale sul tetto a cercare {A}, la vedetta toglie la scala: quello resta lassù a strillare."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma ha perso il suo cane: la vedetta sale con lui a scrutare e non torna più giù."
    ],
    "ferito": [
     "La vedetta porta {A} sul tetto, al riparo dallo sceriffo: scottatura sul naso."
    ],
    "male": [
     "La vedetta, per abitudine, urla «Eccolo!» appena vede {A}: lo sceriffo ringrazia e arriva."
    ]
   }
  },
  "Mandriana": {
   "tag": "r",
   "saloon": {
    "ok": [
     "La mandriana fischia alle vacche fuori dal saloon: i litiganti escono a vedere e {A} mangia.",
     "La mandriana prende il baro per il colletto come un vitello: tutta la posta torna a {A}."
    ],
    "scappa": [
     "La mandria si è messa in cammino: la mandriana monta, saluta {A} col cappello e va."
    ],
    "ferito": [
     "La mandriana trascina {A} fuori come un manzo testardo: ginocchia sbucciate."
    ],
    "male": [
     "La mandriana offre a {A} un posto al fuoco tra le vacche: cielo pieno di stelle, niente oro."
    ]
   },
   "sceriffo": {
    "ok": [
     "La mandriana fa passare mille vacche tra lo sceriffo e {A}: lui aspetta un'ora, poi rinuncia.",
     "Lo sceriffo cerca {A}, la mandriana gli affida un vitello: lo tiene in braccio e non va oltre."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} e sospira per una fattoria: la mandriana lo accompagna a comprarla e resta."
    ],
    "ferito": [
     "La mandriana nasconde {A} in mezzo alle vacche: una leccata lunga sul ciuffo."
    ],
    "male": [
     "La mandriana mette un campanaccio a {A} per scherzo: piace tanto che si va a vivere in alpeggio."
    ]
   }
  },
  "La Suocera": {
   "tag": "r",
   "saloon": {
    "ok": [
     "La suocera guarda storto i litiganti: si siedono con le mani sul tavolo e {A} mangia la torta.",
     "La suocera controlla il conto riga per riga e l'oste, sudando, lo straccia: {A} esce a pancia piena."
    ],
    "scappa": [
     "La suocera trova al saloon un vedovo che le offre una sedia comoda: saluta {A} e resta."
    ],
    "ferito": [
     "La suocera sfrega via la torta dalla faccia di {A} col fazzoletto e un po' di saliva: guance rosse."
    ],
    "male": [
     "La suocera decide che {A} deve sistemarsi: un impiego al catasto, e non si discute."
    ]
   },
   "sceriffo": {
    "ok": [
     "La suocera chiede allo sceriffo perché non si è ancora sposato: lui fugge senza cercare {A}. ¦ Funziona meglio delle manette.",
     "Lo sceriffo cerca {A}, ma la suocera gli sequestra la divisa stropicciata: senza divisa non si arresta."
    ],
    "scappa": [
     "La suocera scopre che lo sceriffo è scapolo: va a organizzargli la vita e lascia {A}."
    ],
    "ferito": [
     "La suocera nasconde {A} nella cassapanca della biancheria: un odore di canfora da piangere."
    ],
    "male": [
     "La suocera dice allo sceriffo dove sta {A}, «così impara a rincasare tardi»: fine delle scorribande."
    ]
   }
  },
  "Quello che Dorme nel Saloon": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il dormiglione russa così forte che i litiganti si fermano: nessuno lo sveglia, e {A} cena.",
     "Il dormiglione si gira nel sonno e rovescia il tavolo del baro: spuntano gli assi, {A} incassa."
    ],
    "scappa": [
     "Il dormiglione trova il materasso di piume dell'oste: non si sveglia più, ciao {A}."
    ],
    "ferito": [
     "Il dormiglione si addormenta addosso a {A} durante la rissa: spalla bloccata."
    ],
    "male": [
     "Il dormiglione insegna a {A} l'arte del pisolino: talmente bella che la miniera si dimentica."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo si siede accanto al dormiglione per aspettare {A}: si addormenta anche lui.",
     "Lo sceriffo cerca {A}, il dormiglione borbotta «a Nord»: lo sceriffo parte per il Nord."
    ],
    "scappa": [
     "La cella ha un letto comodo: il dormiglione si consegna allo sceriffo e lascia {A}."
    ],
    "ferito": [
     "{A} si nasconde sotto il dormiglione: un peso tremendo sulla schiena."
    ],
    "male": [
     "Il dormiglione parla nel sonno e dice dove sta {A}: lo sceriffo prende appunti e arriva."
    ]
   }
  },
  "Il Cowboy che Ha Paura dei Cavalli": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il cowboy sente un nitrito, urla e rovescia il tavolo del baro: gli assi volano e {A} incassa.",
     "Il cowboy, lontano dai cavalli, è un gran giocatore di carte: fa vincere {A} mano dopo mano."
    ],
    "scappa": [
     "Il cowboy ha paura dei cavalli, e nel saloon non ce n'è uno: decide di viverci, e {A} esce da sé."
    ],
    "ferito": [
     "Il cowboy vede un cavallo dalla finestra e si butta in braccio a {A}: schiena a pezzi."
    ],
    "male": [
     "Il cowboy convince {A} a lasciare il West a piedi, lontano da ogni zoccolo."
    ]
   },
   "sceriffo": {
    "ok": [
     "Arriva lo sceriffo a cavallo: il cowboy urla tanto che il cavallo scappa con lui, lontano da {A}.",
     "Il cowboy, per paura del cavallo dello sceriffo, chiude la porta a doppia mandata: {A} è al sicuro."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} col cavallo al fianco: il cowboy scappa urlando fino a un'altra contea."
    ],
    "ferito": [
     "Il cowboy si arrampica sulle spalle di {A} per sfuggire al cavallo dello sceriffo: collo storto."
    ],
    "male": [
     "Il cowboy, pur di far andare via il cavallo dello sceriffo, grida dove sta {A}: banda scoperta."
    ]
   }
  },
  "Quello che Canta Sempre": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il cantante attacca una nota così alta che i bicchieri tremano: tutti si zittiscono e {A} cena.",
     "Il cantante vince la gara del saloon con una ballata di un'ora: il premio paga il conto di {A}."
    ],
    "scappa": [
     "Un impresario lo sente dalla porta e lo scrittura per il teatro: saluta {A} cantando."
    ],
    "ferito": [
     "Il cantante canta nell'orecchio di {A} per tirare su il morale: orecchio che fischia."
    ],
    "male": [
     "Il cantante insegna a {A} a fare il coretto: si parte in tournée e si scorda l'oro."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il cantante comincia la ballata infinita: lo sceriffo, sfinito, va via senza chiedere di {A}.",
     "Lo sceriffo cerca {A}, il cantante risponde in rima: lo sceriffo non capisce nulla e se ne va."
    ],
    "scappa": [
     "Lo sceriffo vuole serenate per la moglie: il cantante va a cantare sotto il suo balcone e lascia {A}."
    ],
    "ferito": [
     "Il cantante copre i passi di {A} con un acuto: casca un quadro dal muro, dritto sull'alluce."
    ],
    "male": [
     "Il cantante, per far tornare la rima, canta dov'è {A}: si cambia contea in gran fretta."
    ]
   }
  },
  "Cavallo che Vede al Buio": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Si entra in città a lampioni spenti: il cavallo di {A} schiva carri e gatti, e le finestre fanno ooh.",
     "Nel buio il cavallo di {A} ritrova la dentiera persa dal giudice: applausi e una cena offerta."
    ],
    "perde": [
     "Il guardiano notturno cerca un cavallo che veda al buio: paga bene e si porta via quello di {A}."
    ],
    "ferito": [
     "Il cavallo vede benissimo il ramo basso e si abbassa. {A} al buio no: ramo dritto in fronte."
    ]
   },
   "diligenza": {
    "ok": [
     "La diligenza viaggia a lanterne spente, ma il cavallo di {A} la trova lo stesso: il sacco cambia padrone.",
     "Cala la nebbia nera: la diligenza gira in tondo e il cavallo di {A} si fa pagare in oro per guidarla."
    ],
    "perde": [
     "Il cocchiere cieco come una talpa offre il sacco per avere quel cavallo: {A} fa il cambio."
    ],
    "ferito": [
     "Il cavallo scorge un fosso nel buio e lo salta senza avvisare: {A} atterra di pancia."
    ],
    "male": [
     "Il cavallo che vede al buio trova una grotta piena di funghi: {A} apre una coltivazione e lascia la miniera."
    ]
   }
  },
  "Cavallo Campione di Salto": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} salta il carro del latte in piena piazza senza rovesciare una goccia: ovazione.",
     "Il gattino del sindaco è sul tetto: il cavallo campione di {A} salta, lo prende e lo porta giù."
    ],
    "perde": [
     "Il cavallo di {A} salta il recinto della città per gioco, poi la collina, e non torna."
    ],
    "ferito": [
     "In piazza il cavallo salta così in alto che {A} dà una gran testata alla campana del municipio."
    ]
   },
   "diligenza": {
    "ok": [
     "Con un solo salto il cavallo di {A} scavalca la diligenza e atterra davanti ai cavalli: tutti fermi.",
     "Il cavallo di {A} salta il burrone, mentre la diligenza fa il giro lungo dal ponte: sacco preso."
    ],
    "perde": [
     "Il cavallo di {A} salta la diligenza così in alto che vede il mondo, e decide di andarlo a visitare."
    ],
    "ferito": [
     "Per arrivare alla diligenza il cavallo salta tre cactus: {A} atterra proprio sul quarto."
    ],
    "male": [
     "Il salto è così lungo che porta {A} dentro la fiera dei cavalli: coppa, tournée e tanti saluti alla miniera."
    ]
   }
  },
  "Cavallo da Circo": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il cavallo da circo di {A} fa l'inchino sotto ogni finestra: piovono monete e una torta.",
     "Un bambino piange in piazza: il cavallo da circo di {A} balla il valzer finché ride. Città conquistata."
    ],
    "perde": [
     "In piazza c'è il circo: il cavallo di {A} sente la sua musica, entra in pista e non ne esce più."
    ],
    "ferito": [
     "Un tamburo batte e il cavallo da circo gira come una trottola: {A} scende e cammina a zigzag."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo da circo di {A} trotta su due zampe accanto alla diligenza: il cocchiere applaude e molla tutto.",
     "Il cavallo di {A} conta fino a dieci con lo zoccolo: scendono tutti a vedere, e il sacco cambia padrone."
    ],
    "perde": [
     "Sulla diligenza c'è un impresario del circo: offre lo zucchero, e il cavallo di {A} va in tournée."
    ],
    "ferito": [
     "Il cocchiere schiocca la frusta e il cavallo da circo di {A} si siede a comando: sedere nella polvere."
    ],
    "male": [
     "I passeggeri pagano per vedere il cavallo da circo: {A} apre un tendone e vende il piccone."
    ]
   }
  },
  "Cavallo Mai Stanco": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo mai stanco di {A} fa il giro della città tre volte prima di fermarsi: tutti fuori a tifare.",
     "La postina è sfinita: il cavallo di {A} consegna tutte le lettere in un'ora e arriva fresco al saloon."
    ],
    "perde": [
     "In città il mugnaio chiede il cavallo mai stanco per la macina: lui adora girare e {A} va a piedi."
    ],
    "ferito": [
     "Arrivati in piazza il cavallo non si ferma più e gira in tondo: a {A} la testa frulla come una ruota."
    ]
   },
   "diligenza": {
    "ok": [
     "La diligenza corre finché i cavalli sbuffano: quello di {A} è ancora fresco, li raggiunge e prende il sacco.",
     "Dieci miglia di inseguimento e il cocchiere si stanca: il cavallo di {A} no, e il sacco passa di mano."
    ],
    "perde": [
     "Raggiunta la diligenza il cavallo di {A} non ha voglia di fermarsi e continua verso la California."
    ],
    "ferito": [
     "Si insegue la diligenza per tutta la mattina senza mai scendere: {A} ha le gambe a parentesi."
    ],
    "male": [
     "Il cavallo mai stanco non si ferma fino al mare: {A} scende, apre un chiosco e di miniere non parla più."
    ]
   }
  },
  "Stallone Pezzato": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} sfila in città sullo stallone pezzato: la sarta ne copia le macchie per i vestiti nuovi.",
     "In piazza c'è la gara del cavallo più bello: lo stallone pezzato di {A} vince senza nemmeno fermarsi."
    ],
    "perde": [
     "Lo stallone pezzato si innamora della cavalla del lattaio e va a vivere nella sua stalla: {A} va a piedi."
    ],
    "ferito": [
     "Lo stallone pezzato si scrolla la polvere di colpo: {A} vola di sella e atterra di sedere, che botta."
    ]
   },
   "diligenza": {
    "ok": [
     "Lo stallone pezzato di {A} si piazza in mezzo alla strada e sbuffa: il cocchiere frena e consegna il sacco.",
     "I cavalli della diligenza si fermano ad ammirare lo stallone di {A}: il sacco si prende con tutta calma."
    ],
    "perde": [
     "Lo stallone decide che tirare la diligenza insieme agli altri è più allegro, e {A} torna a piedi."
    ],
    "ferito": [
     "Lo stallone salta un tronco per tagliare la strada alla diligenza: {A} ripiomba in sella, sedere a pezzi."
    ],
    "male": [
     "Il cocchiere riconosce nello stallone il suo, scappato da anni: {A} torna a casa a piedi e molla l'oro."
    ]
   }
  },
  "Cavallo delle Grandi Praterie": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} entra col vento nella criniera e un profumo d'erba: le signore si affacciano.",
     "Il cavallo di {A} sa dov'è l'acqua: trova un pozzo nuovo in piazza e la città esulta."
    ],
    "perde": [
     "Tra le strade strette il cavallo di {A} si sente in gabbia e torna di corsa verso la prateria."
    ],
    "ferito": [
     "Il cavallo di {A} si impunta davanti alla porta del saloon perché odia i muri: spalla contro lo stipite."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo conosce ogni scorciatoia tra l'erba: {A} sbuca davanti alla diligenza e la ferma.",
     "Una mandria blocca la strada: il cavallo di {A} passa tra le corna come a casa e arriva al sacco."
    ],
    "perde": [
     "Vicino alla diligenza passa una mandria: il cavallo di {A} si mette in fila coi buoi e non torna più."
    ],
    "ferito": [
     "In prateria il cavallo galoppa a zig zag tra le tane: {A} arriva alla diligenza col mal di stomaco."
    ],
    "male": [
     "Il cavallo porta {A} dove l'erba arriva al mento: si sta così bene che la banda pianta una fattoria."
    ]
   }
  },
  "Puledro Promettente": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il puledro di {A} entra saltellando e cade tre volte: la città si innamora e fa il tifo per lui.",
     "Il vecchio allenatore vede il puledro di {A}, piange di gioia e offre una stalla e la colazione."
    ],
    "perde": [
     "Il puledro di {A} trova in città una scuola per cavalli da corsa e si iscrive senza salutare."
    ],
    "ferito": [
     "Il puledro impara a frenare proprio oggi, in piazza: {A} vola avanti e atterra sul naso."
    ]
   },
   "diligenza": {
    "ok": [
     "Il puledro di {A} gioca a mordicchiare le redini della diligenza: i cavalli si fermano, sacco preso.",
     "La signora della diligenza si intenerisce per il puledro di {A} e gli regala i suoi risparmi."
    ],
    "perde": [
     "Il puledro scambia la cavalla della diligenza per la mamma e le trotta dietro: {A} torna a piedi."
    ],
    "ferito": [
     "Il puledro di {A} inciampa nelle sue zampe lunghe: ruzzolone nella polvere e gomiti sbucciati."
    ],
    "male": [
     "Il puledro si addormenta in mezzo alla strada: {A} resta a fargli da balia e alla miniera ci vanno altri."
    ]
   }
  },
  "Cavallo Cresciuto coi Lupi": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} entra in città e ulula: i cani di tutte le case rispondono, è un trionfo.",
     "Una bambina si è persa al mercato: il cavallo lupo di {A} la fiuta e la riporta, e la città ringrazia."
    ],
    "perde": [
     "Si alza la luna piena mentre {A} entra in città: il cavallo ulula e torna dal suo branco."
    ],
    "ferito": [
     "Il cavallo dei lupi ringhia al barbiere e fa uno scarto: {A} batte il mento sul pomello."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} ulula dietro la roccia: il cocchiere crede a un branco intero e lascia il sacco.",
     "La diligenza si perde nella nebbia: il cavallo lupo di {A} la fiuta, la guida fuori e si prende la mancia."
    ],
    "perde": [
     "{A} punta la diligenza, ma i lupi chiamano dalla collina e il cavallo va a cena da loro."
    ],
    "ferito": [
     "Il cavallo lupo si accuccia per l'agguato alla diligenza: {A} vola avanti e si pesta il naso."
    ],
    "male": [
     "Il cavallo porta {A} alla tana dei lupi, lontano dalla diligenza: ora ci sono sei cuccioli da crescere."
    ]
   }
  },
  "Cavallo da Polo": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Al mercato rotola un'anguria: il cavallo da polo di {A} la calcia dritta nel cesto. Che applausi!",
     "Il cavallo da polo di {A} fa slalom tra barili e galline senza toccarne una: applausi dal portico."
    ],
    "perde": [
     "In città c'è un torneo di polo: i signori comprano il cavallo a peso d'oro e {A} prosegue a piedi."
    ],
    "ferito": [
     "Il cavallo vede un melone e parte per giocarlo: {A} centra il banco della frutta col naso, che gonfiore."
    ]
   },
   "diligenza": {
    "ok": [
     "Il sacco cade dalla diligenza e il cavallo da polo di {A} lo porta via a colpi di zoccolo, come una palla.",
     "La diligenza zigzaga, il cavallo da polo di {A} zigzaga meglio: il cocchiere si arrende al terzo giro."
    ],
    "perde": [
     "La diligenza perde una ruota: {A} smonta un attimo, il cavallo la crede una palla e la insegue oltre i monti."
    ],
    "ferito": [
     "Il cavallo da polo frena di netto davanti alla diligenza: {A} vola avanti e rimedia un bel bernoccolo."
    ],
    "male": [
     "Il cavallo da polo spedisce nel burrone il cappello di lusso del cocchiere: {A} lavora un anno per pagarlo."
    ]
   }
  },
  "Carrozza del Governatore": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Dalla carrozza del Governatore {A} saluta con la manina: la banda cittadina suona e offre il banchetto.",
     "La vecchietta crede sia il Governatore e consegna a {A} la torta di mele che aveva per lui."
    ],
    "perde": [
     "In piazza c'è il Governatore vero, rimasto a piedi: riprende la carrozza e saluta {A} dal finestrino."
    ],
    "ferito": [
     "Lo sportello dorato della carrozza si chiude di scatto sul dito di {A} davanti a tutta la piazza."
    ]
   },
   "diligenza": {
    "ok": [
     "La diligenza vede lo stemma, crede a un'ispezione e consegna a {A} il sacco con la ricevuta.",
     "La carrozza si mette a fianco e {A} chiede il sacco «per il Governatore»: il cocchiere si inchina."
    ],
    "perde": [
     "La carrozza di {A} perde un asse, poi l'altro: resta un salotto in mezzo al deserto."
    ],
    "ferito": [
     "Sui sassi la carrozza fa rimbalzare i cuscini: {A} batte la testa sul lampadario."
    ],
    "male": [
     "Dalla diligenza scende una commissione che festeggia il Governatore: {A} passa l'estate a stringere mani."
    ]
   }
  },
  "Cavallo Grigio Tempesta": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il cavallo grigio di {A} entra tra tuoni lontani e la città, che aspettava la pioggia, lo benedice.",
     "Il cavallo tempesta nitrisce e tutti i panni stesi sventolano: {A} entra in città tra le bandiere."
    ],
    "perde": [
     "Tuona sulla città: il cavallo grigio di {A} corre incontro ai lampi e non torna."
    ],
    "ferito": [
     "Il cavallo grigio sbuffa come una bufera, una persiana si spalanca e colpisce {A} sul naso."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} galoppa sollevando un polverone: la diligenza si ferma credendo al tornado.",
     "Il cocchiere vede il grigio piombare come un temporale e scende a cercare riparo: il sacco è di {A}."
    ],
    "perde": [
     "Il cavallo di {A} fiuta il temporale a metà inseguimento e se ne va a spasso con le nuvole."
    ],
    "ferito": [
     "Diluvio in pieno galoppo sul cavallo grigio: {A} si prende un raffreddore con starnuti a raffica."
    ],
    "male": [
     "Il cavallo di {A} lascia la diligenza e insegue l'arcobaleno: la banda cerca la pentola d'oro per anni."
    ]
   }
  },
  "Cavallo del Duca": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo del Duca avanza al passo e al collo ha uno stemma: il sindaco si toglie il cappello a {A}.",
     "La locandiera riconosce il cavallo del Duca e offre alla banda di {A} la stanza col letto di piume."
    ],
    "perde": [
     "Il maggiordomo del Duca riconosce il cavallo, ringrazia {A} con un inchino e riporta la bestia al castello."
    ],
    "ferito": [
     "Il cavallo del Duca va solo a mento alto e non guarda i rami: {A} li prende tutti in fronte."
    ]
   },
   "diligenza": {
    "ok": [
     "Vedendo lo stemma del Duca, il cocchiere crede a un'ispezione e consegna il sacco a {A}.",
     "Il cavallo del Duca di {A} nitrisce da padrone: i cavalli della diligenza si fermano sull'attenti."
    ],
    "perde": [
     "In diligenza viaggia la figlia del Duca: il cavallo la riconosce, pianta {A} e la riporta al castello."
    ],
    "ferito": [
     "Il cavallo del Duca odia le pozzanghere: inchioda, e {A} ci vola dentro e si prende un gran raffreddore."
    ],
    "male": [
     "Il cavallo del Duca porta {A} al castello all'ora del tè: la Duchessa parla per giorni, e l'oro va ad altri."
    ]
   }
  },
  "Cavallo che Sa Contare": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} batte con lo zoccolo quanti bambini ci sono in piazza: tutti giusti, che festa.",
     "Il banchiere ha perso il conto: il cavallo di {A} glielo rifà a zoccolate e riceve una carota d'oro."
    ],
    "perde": [
     "La maestra scopre che il cavallo di {A} sa contare e lo assume per le lezioni di matematica."
    ],
    "ferito": [
     "Il cavallo si ferma a contare le finestre della città una per una: {A} si prende un colpo di sole."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} conta i bauli sulla diligenza e batte lo zoccolo su quello dell'oro: preso!",
     "«Conta fino a cento», dice {A} al cocchiere, e il cavallo tiene il conto: intanto il sacco cambia padrone."
    ],
    "perde": [
     "Sulla diligenza c'è un contabile: offre al cavallo un posto in banca, e {A} torna a piedi."
    ],
    "ferito": [
     "Il cavallo di {A} conta i passi e al centesimo si ferma di colpo: volo oltre le orecchie e mento ammaccato."
    ],
    "male": [
     "Il cavallo sbaglia il conto davanti al banchiere: {A} paga la differenza facendo i turni in banca."
    ]
   }
  },
  "Carro dell'Acqua": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Fa un caldo che si scioglie il catrame: {A} entra col carro dell'acqua e disseta tutta la via.",
     "La tenda del sarto fuma per il sole: il carro dell'acqua di {A} la spegne e il sarto offre la cena."
    ],
    "perde": [
     "Il sindaco vede il carro dell'acqua di {A} e lo promuove a fontana comunale."
    ],
    "ferito": [
     "Entrando in città salta il tappo del carro: {A} fa il suo ingresso sotto la doccia e starnutisce a raffica."
    ]
   },
   "diligenza": {
    "ok": [
     "I cavalli della diligenza fiutano l'acqua e si piantano dietro il carro di {A}: il sacco è servito.",
     "{A} bagna la strada col carro: la diligenza si impantana e per una spinta il cocchiere paga in oro."
    ],
    "perde": [
     "Il carro di {A} perde una ruota in salita, l'acqua scorre giù e il resto la segue fino al burrone."
    ],
    "ferito": [
     "Il carro dell'acqua frena di colpo vicino alla diligenza: l'onda investe {A}, che resta col singhiozzo."
    ],
    "male": [
     "Il carro di {A} annaffia il deserto e spunta un prato: la banda ci coltiva meloni, più tondi delle pepite."
    ]
   }
  },
  "Cavallo col Cappello": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Passando sotto il balcone, il cavallo di {A} si leva il cappello con un colpo di testa: che signore.",
     "Piove, ma sotto il suo cappellone il cavallo di {A} entra in città senza una goccia, fra gli ombrelli."
    ],
    "perde": [
     "La modista vede il cavallo col cappello e lo vuole in vetrina per la nuova collezione: {A} va a piedi."
    ],
    "ferito": [
     "Il cappello del cavallo cala sugli occhi all'ingresso in città: {A} prende in pieno il palo del telegrafo."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo lancia il cappello sul muso del primo cavallo: la diligenza si ferma, {A} prende il sacco.",
     "Il cocchiere saluta il cavallo col cappello, lui ricambia: per cortesia si fermano tutti, e {A} incassa."
    ],
    "perde": [
     "Il vento porta il cappello nel burrone e il cavallo di {A} lo segue fino a chissà dove."
    ],
    "ferito": [
     "In corsa verso la diligenza il cappello del cavallo vola in faccia a {A}: paglia negli occhi."
    ],
    "male": [
     "Un cappellaio in diligenza offre a {A} un posto nelle sfilate col cavallo: si parte, e niente miniera."
    ]
   }
  },
  "Coppia di Asini": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "I due asini di {A} entrano ragliando a due voci: il maestro di coro li scrittura e offre la cena alla banda.",
     "La banda di {A} arriva su due asini, ognuno col suo passo: la città ride e li adotta subito."
    ],
    "perde": [
     "Gli asini di {A} litigano su dove andare, strappano le redini e partono uno a est e uno a ovest."
    ],
    "ferito": [
     "Un asino va al saloon e l'altro alla stalla: {A} li tiene tutti e due e si ritrova con le braccia lunghe."
    ]
   },
   "diligenza": {
    "ok": [
     "I due asini di {A} si piantano in mezzo alla strada a discutere: la diligenza non passa senza pagare.",
     "Gli asini di {A} mangiano le briglie alla diligenza mentre il cocchiere sonnecchia: sacco preso."
    ],
    "perde": [
     "La diligenza porta carote: i due asini di {A} salgono a bordo e si fanno portare via."
    ],
    "ferito": [
     "Un asino tira e l'altro frena: {A} fa una spaccata in mezzo e resta con le gambe a compasso."
    ],
    "male": [
     "Gli asini di {A} decidono che non si cammina più: dopo una settimana l'oro l'ha già preso qualcun altro."
    ]
   }
  },
  "Cavallo che Ama la Pioggia": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Al primo goccio il cavallo di {A} balla in mezzo alla strada: la città si unisce alla festa.",
     "Piove, e il cavallo di {A} sguazza nelle pozzanghere facendo ridere i passanti sotto gli ombrelli."
    ],
    "perde": [
     "Il cavallo di {A} apre la bocca per bere la pioggia e segue il temporale oltre le colline."
    ],
    "ferito": [
     "Il cavallo di {A} si tuffa nella pozzanghera più grossa della piazza: sella zuppa e starnuti a catena."
    ]
   },
   "diligenza": {
    "ok": [
     "La diligenza si impantana, ma il cavallo di {A} nel fango è felice: arriva primo e si prende il sacco.",
     "Il cavallo di {A} scrolla l'acqua sui cavalli della diligenza, che si ribellano e si fermano."
    ],
    "perde": [
     "Accanto alla diligenza c'è una cascata: il cavallo di {A} ci si infila sotto e non vuole più uscire."
    ],
    "ferito": [
     "Il cavallo di {A} frena per farsi il bagno nel ruscello davanti alla diligenza: tonfo e starnuti."
    ],
    "male": [
     "Il cavallo di {A} trova il paese dove piove sempre e non si muove più: la banda apre un negozio di ombrelli."
    ]
   }
  },
  "Cavallo Innamorato": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo innamorato di {A} coglie i fiori da un balcone: la padrona è commossa e offre il pranzo.",
     "Per farsi bello davanti a una puledra, il cavallo di {A} attraversa la città a passo di parata."
    ],
    "perde": [
     "Alla fontana c'è una puledra dagli occhi dolci: il cavallo di {A} resta lì a sospirare per la vita."
    ],
    "ferito": [
     "Il cavallo innamorato si inginocchia davanti alla puledra del fornaio e {A} scivola in avanti sul naso."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} fa l'inchino alla sua bella attaccata alla diligenza: lei si incanta e il sacco è preso.",
     "Il cavallo innamorato di {A} canta nitrendo sotto il finestrino: la signora con l'oro lo ricompensa."
    ],
    "perde": [
     "La cavalla della diligenza fa l'occhiolino: il cavallo di {A} si fa attaccare al timone e parte con lei."
    ],
    "ferito": [
     "Il cavallo sospira guardando la luna anche di giorno: {A} sbatte la fronte sul ramo che lui non vede."
    ],
    "male": [
     "Il cavallo di {A} sposa una cavalla alla stazione: la banda resta al banchetto un mese e scorda l'oro."
    ]
   }
  },
  "Cavallo che Soffre il Solletico": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Una mosca gli solletica la pancia: il cavallo di {A} ride a nitriti e tutta la città ride con lui.",
     "Al mercato le gonne fanno il solletico al cavallo di {A}, che balla come un matto: piovono monete."
    ],
    "perde": [
     "Un piumino da spolvero sfiora il cavallo di {A}: lui ride, sgroppa e corre ancora adesso."
    ],
    "ferito": [
     "Un bambino fa il solletico al cavallo di {A} con una spiga: salto, capriola e sedere nel fango."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} ride così forte che ride pure il cocchiere, e il sacco dell'oro gli scivola di mano.",
     "Il cavallo di {A} scalcia dal ridere e spalanca il baule della diligenza: dentro c'è l'oro."
    ],
    "perde": [
     "L'erba alta fa il solletico al cavallo di {A}, che si rotola ridendo e da quel prato non si sposta più."
    ],
    "ferito": [
     "{A} dà di sprone accanto alla diligenza: il cavallo, col solletico, gira su se stesso e viene il mal di mare."
    ],
    "male": [
     "La frusta del cocchiere fa il solletico al cavallo, che porta {A} ridendo fino all'oceano: l'oro è di là."
    ]
   }
  },
  "Cavallo Freddoloso": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} entra con sciarpa e calzettoni: le nonne si inteneriscono e offrono brodo caldo.",
     "Per scaldarsi il cavallo di {A} attraversa la città saltellando, e la gente la prende per una danza."
    ],
    "perde": [
     "Il fornaio ha il forno acceso: il cavallo di {A} ci si accuccia accanto e da lì non se ne va più."
    ],
    "ferito": [
     "Il cavallo freddoloso starnutisce in piazza: {A} vola sopra le orecchie e atterra di sedere, ahi."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo freddoloso di {A} infila il muso sotto la coperta del cocchiere: per riaverla lui paga in oro.",
     "Per scaldarsi il cavallo freddoloso di {A} corre come un matto e raggiunge la diligenza sbuffando."
    ],
    "perde": [
     "In diligenza c'è una stufetta: il cavallo di {A} sale a bordo e chiude lo sportello."
    ],
    "ferito": [
     "Il cavallo trema tanto correndo dietro la diligenza che {A} batte i denti e si morde la lingua."
    ],
    "male": [
     "Il cavallo porta {A} in una stalla col camino: ci si dorme fino a primavera, e l'oro è già di altri."
    ]
   }
  },
  "Interprete di Dodici Lingue": {
   "tag": "",
   "saloon": {
    "ok": [
     "Tre forestieri litigano sul conto: l'interprete li mette d'accordo e per ringraziare pagano la cena a {A}.",
     "Gara di canto: l'interprete suggerisce a {A} il ritornello in dodici lingue, e il saloon fa il coro."
    ],
    "scappa": [
     "Un lord cerca chi parli dodici lingue per il giro del mondo: l'interprete di {A} fa le valigie."
    ],
    "ferito": [
     "L'interprete traduce a {A} lo scioglilingua di un marinaio: lingua annodata fino a domattina."
    ],
    "male": [
     "L'interprete traduce male una sfida a braccio di ferro: {A} perde e deve fare da cameriere un anno."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo fa domande a {A} e l'interprete risponde in cinese, poi in francese: lui si arrende e saluta.",
     "«{A} non sa l'inglese», dice l'interprete. Lo sceriffo urla più forte, non capisce niente e se ne va."
    ],
    "scappa": [
     "Il prigioniero dello sceriffo parla solo greco: l'interprete di {A} si fa assumere con la paga doppia."
    ],
    "ferito": [
     "Per confondere lo sceriffo, l'interprete fa ripetere a {A} frasi in dodici lingue: mascella a pezzi."
    ],
    "male": [
     "L'interprete traduce «cercate un ladro» in «cercate {A}»: un giorno a spiegare, e la miniera va ad altri."
    ]
   }
  },
  "Erborista": {
   "tag": "",
   "saloon": {
    "ok": [
     "L'erborista mette una tisana di finocchio nelle tazze dei rissosi: tutti al bagno, e {A} cena in pace.",
     "Una torta in faccia? L'erborista pulisce {A} con la camomilla: pelle di pesca e via a ballare."
    ],
    "scappa": [
     "Dietro il saloon cresce una menta rara: l'erborista di {A} ci pianta una tenda e non si sposta."
    ],
    "ferito": [
     "L'erborista dà a {A} un decotto pieno di pepe: starnuti a raffica fino a mezzanotte."
    ],
    "male": [
     "L'erborista insegna a {A} i nomi di cento erbe: la banda ora va per prati e ai sassi d'oro non pensa più."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo ha la tosse: l'erborista prepara uno sciroppo e lui, commosso, non nomina più {A}.",
     "L'erborista brucia un mazzo di salvia: lo sceriffo starnutisce tanto che scappa e di {A} non chiede più."
    ],
    "scappa": [
     "L'erborista sente parlare dell'erba dell'eterna giovinezza e parte per i monti: a {A} lascia due ortiche."
    ],
    "ferito": [
     "L'erborista nasconde {A} in un cespuglio che credeva di menta: erano ortiche, prurito dappertutto."
    ],
    "male": [
     "L'erborista sbaglia vasetto e {A} russa sul tavolo per due giorni: la miniera va ai rivali."
    ]
   }
  },
  "Campione di Braccio di Ferro": {
   "tag": "",
   "saloon": {
    "ok": [
     "L'oste chiede un conto salato: il campione sfida l'oste a braccio di ferro, e {A} mangia gratis.",
     "Rissa di torte: il campione regge il tavolo per aria e {A} mangia la sua crostata là sotto, al sicuro."
    ],
    "scappa": [
     "Un fabbro batte il campione a braccio di ferro: per imparare il trucco, lui molla {A} e va in bottega."
    ],
    "ferito": [
     "Il campione fa allenare {A} al braccio di ferro: il polso si gonfia come un salame."
    ],
    "male": [
     "Il campione si gioca a braccio di ferro la mappa di {A} e perde: niente mappa, niente miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "«Se perdo, lascio stare {A}», dice lo sceriffo sfidando il campione. Perde in due secondi.",
     "Il campione tiene chiusa la porta con un dito mentre lo sceriffo spinge: {A} finisce la colazione."
    ],
    "scappa": [
     "Lo sceriffo vede quelle braccia e offre una stella: il campione di {A} se la appunta subito al petto."
    ],
    "ferito": [
     "Il campione abbraccia {A} per nascondere la banda dallo sceriffo: costole strizzate come un limone."
    ],
    "male": [
     "Il campione stritola la mano allo sceriffo: per pagargli il medico {A} va a lavare piatti un anno."
    ]
   }
  },
  "Postina a Cavallo": {
   "tag": "",
   "saloon": {
    "ok": [
     "La postina consegna all'oste una multa urgente insieme al conto: lui sviene e {A} non paga niente.",
     "La postina porta una lettera d'amore al pianista: parte un valzer e {A} balla felice."
    ],
    "scappa": [
     "Alla postina di {A} affidano un pacco per l'altra costa: sella, frusta leggera e via al galoppo."
    ],
    "ferito": [
     "La postina arriva al galoppo nel saloon: la porta batte e colpisce il naso di {A}."
    ],
    "male": [
     "La postina consegna a {A} la lettera della nonna: «Torna a casa, c'è la torta». E si va."
    ]
   },
   "sceriffo": {
    "ok": [
     "La postina consegna allo sceriffo un telegramma urgente: rapina al paese vicino, e lui lascia {A}.",
     "La postina porta via il mandato insieme alla posta: arriverà a primavera, e {A} respira."
    ],
    "scappa": [
     "La postina trova nel sacco una lettera smarrita da dieci anni: la consegna viene prima di {A}."
    ],
    "ferito": [
     "La postina nasconde {A} nel sacco delle lettere: timbro sulla guancia e fiato corto."
    ],
    "male": [
     "La postina consegna allo sceriffo la lettera in cui {A} spiega tutto il piano: la banda si ritira."
    ]
   }
  },
  "Acrobata": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il lampadario oscilla sopra la rissa: l'acrobata ci si appende e cala a {A} un piatto di fagioli fumanti.",
     "L'acrobata fa la ruota tra le torte in volo senza una macchia e acchiappa quella destinata a {A}."
    ],
    "scappa": [
     "Passa il circo davanti al saloon: l'acrobata fa una capriola d'addio a {A} e sale sul carro."
    ],
    "ferito": [
     "L'acrobata lancia {A} oltre il tavolo per schivare una torta: atterraggio sul bancone e gomito ammaccato."
    ],
    "male": [
     "L'acrobata convince {A} che il trapezio è più bello dell'oro: la banda diventa un numero da circo."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo guarda sotto il letto, ma l'acrobata tiene {A} sulle spalle, su vicino al soffitto.",
     "L'acrobata fa un triplo salto davanti allo sceriffo, che si incanta e perde di vista {A}."
    ],
    "scappa": [
     "L'acrobata sale su un filo teso tra due tetti e cammina fino in un'altra contea: {A} saluta un puntino."
    ],
    "ferito": [
     "L'acrobata porta via {A} camminando sul filo del bucato: si spezza, tonfo e sedere indolenzito."
    ],
    "male": [
     "L'acrobata insegna alla banda di {A} la piramide umana: lo sceriffo applaude, e il circo li scrittura tutti."
    ]
   }
  },
  "Falco Addestrato": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il falco plana sulla rissa, ruba il cappello al rissoso più grosso e tutti ridono: {A} finisce il pranzo.",
     "Il falco porta a {A} l'asso caduto al baro: la prova è lì e le monete tornano in tasca."
    ],
    "scappa": [
     "Il falco si innamora della gallina impagliata in una vetrina e non si stacca più: a {A} resta una piuma."
    ],
    "ferito": [
     "Il falco atterra sul braccio di {A}, che ha scordato il guanto: artigli come forchette e gran salto."
    ],
    "male": [
     "Il falco ruba il parrucchino dell'oste: {A} deve lavare bicchieri un anno per ripagarlo."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il falco afferra il mandato dalle mani dello sceriffo e lo porta in cima al campanile: {A} fila.",
     "Il falco si posa sul cappello dello sceriffo, che non osa muoversi: {A} esce in punta di piedi."
    ],
    "scappa": [
     "Il falco vede passare uno stormo diretto a sud, apre le ali e lascia {A} col guanto in mano."
    ],
    "ferito": [
     "Il falco, per distrarre lo sceriffo, piomba sul ciuffo di {A}: graffi in testa e capelli a nido."
    ],
    "male": [
     "Il falco posa il piano della banda sulla scrivania dello sceriffo: {A} può dire addio alla miniera."
    ]
   }
  },
  "Maestra del Villaggio": {
   "tag": "",
   "saloon": {
    "ok": [
     "La maestra suona la campanella in piena rissa: tutti al banco a mani conserte, e {A} finisce il gelato.",
     "La maestra corregge il conto in rosso: l'oste ha sbagliato la somma, e {A} paga la metà."
    ],
    "scappa": [
     "La maestra di {A} trova dieci cowboy che non sanno leggere e apre una classe: compiti fino a Pasqua."
    ],
    "ferito": [
     "La maestra fa scrivere a {A} cento volte «non si tirano torte»: crampo alla mano."
    ],
    "male": [
     "La maestra scopre che {A} non sa la tabellina del sette: tre anni di scuola serale, e l'oro va ai promossi."
    ]
   },
   "sceriffo": {
    "ok": [
     "La maestra riconosce nello sceriffo un vecchio alunno: «Pulisciti le scarpe!», e lui scorda {A}.",
     "La maestra chiede allo sceriffo il riassunto del mandato: lui non lo sa, va a studiare e {A} respira."
    ],
    "scappa": [
     "Suona la campanella della scuola: la maestra lascia {A} a metà fuga e corre dai suoi scolari."
    ],
    "ferito": [
     "La maestra nasconde {A} nell'armadio delle lavagne: gesso nel naso e starnuti."
    ],
    "male": [
     "La maestra mette la nota a {A} davanti allo sceriffo: punizione, scrivere lettere di scuse per un anno."
    ]
   }
  },
  "Pastore di Bisonti": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il pastore di bisonti fa un fischio: un muso enorme spunta dalla finestra, la rissa finisce e {A} cena.",
     "Il pastore racconta della sua mandria a voce così bassa che tutti si addormentano: {A} cena in pace."
    ],
    "scappa": [
     "La mandria passa davanti al saloon e il pastore la segue contando: «…settantuno». {A} non osa disturbare."
    ],
    "ferito": [
     "Il pastore insegna a {A} a chiamare i bisonti: a forza di urlare la voce sparisce."
    ],
    "male": [
     "Il pastore porta {A} a fare la transumanza: sei mesi al seguito dei bisonti, miniera addio."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il pastore mette un bisonte davanti alla porta di {A}: lo sceriffo decide di passare un'altra volta.",
     "La mandria del pastore attraversa il paese e lo sceriffo deve contarla: {A} intanto sgattaiola via."
    ],
    "scappa": [
     "Il pastore sente la mandria muggire all'orizzonte, infila gli stivali e {A} resta a sventolare il cappello."
    ],
    "ferito": [
     "Il pastore nasconde {A} sotto il pelo di un bisonte: calore da forno e starnuti."
    ],
    "male": [
     "Un bisonte del pastore si siede sopra l'ingresso della miniera: {A} aspetta un mese, poi torna a casa."
    ]
   }
  },
  "Capostazione": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il capostazione fischia tre volte: i rissosi corrono a prendere il treno, e {A} si siede a tavola.",
     "Il capostazione avverte l'oste che il treno sta partendo: l'oste corre via e il conto di {A} resta lì."
    ],
    "scappa": [
     "Passa un treno tutto d'ottone, il capostazione ci salta su e saluta {A} con un lungo fischio."
    ],
    "ferito": [
     "Il capostazione agita la paletta per fermare la rissa e la sbatte sul naso di {A}: rosso come un semaforo."
    ],
    "male": [
     "Il capostazione assegna a {A} il biglietto gratis per New York: occasione unica, si parte."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo chiede di {A}: il capostazione consulta l'orario e lo manda al binario sbagliato.",
     "Il capostazione ferma il treno davanti allo sceriffo: tra il fumo, {A} se ne va con calma."
    ],
    "scappa": [
     "La compagnia dei treni chiama il capostazione a dirigere la linea di ferro: {A} resta sul binario."
    ],
    "ferito": [
     "Il capostazione nasconde {A} nel vagone del carbone: polvere nel naso e starnuti neri."
    ],
    "male": [
     "Il capostazione, pignolo, dice allo sceriffo che {A} ha un biglietto scaduto: tutta la banda rispedita a casa."
    ]
   }
  },
  "Lupo Buono": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il lupo ulula insieme al pianista: il saloon gli fa il coro e {A} vince la gara di canto.",
     "Il lupo ringhia al cameriere e {A} si ritrova davanti una torta intera, offerta dalla casa."
    ],
    "scappa": [
     "Al saloon entra una lupa di un circo di passaggio: il lupo la segue senza voltarsi verso {A}."
    ],
    "ferito": [
     "Il lupo salta addosso a {A} per fare le feste: sedia ribaltata e sedere in terra."
    ],
    "male": [
     "Il lupo ulula finché arrivano tutti i cani del villaggio: {A} apre una pensione per cani e scorda l'oro."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo entra, il lupo gli si mette pancia all'aria: per mezz'ora nessuno pensa più a {A}.",
     "Il lupo nasconde il mandato sotto la cuccia: senza carta lo sceriffo saluta {A} e torna a casa."
    ],
    "scappa": [
     "Il lupo fiuta un branco sulle colline e va a fare il capo: a {A} lascia la ciotola, ben leccata."
    ],
    "ferito": [
     "Il lupo si accuccia sopra {A} per nascondere la banda: pesa come un bue, e la schiena resta a pezzi."
    ],
    "male": [
     "Il lupo riempie di leccate lo sceriffo, che per tenerselo assume tutta la banda di {A} come guardiani."
    ]
   }
  },
  "Guaritrice": {
   "tag": "",
   "saloon": {
    "ok": [
     "La guaritrice mette una foglia di malva sulla fronte di {A}: ogni acciacco sparisce e si balla.",
     "La guaritrice sente che la minestra del saloon sa di muffa: l'oste si scusa e a {A} non fa pagare."
    ],
    "scappa": [
     "La guaritrice guarisce il singhiozzo del cuoco in un soffio: lui la sposa e {A} porta i fiori."
    ],
    "ferito": [
     "La tisana della guaritrice è bollente: {A} la manda giù d'un fiato e si scotta la lingua."
    ],
    "male": [
     "La guaritrice ordina a {A} un anno di riposo tra le erbe: la miniera se la prende qualcun altro."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo ha mal di denti: la guaritrice lo cura con chiodi di garofano e lui dimentica {A}.",
     "La guaritrice spalma sul viso di {A} un fango verde: lo sceriffo non riconosce la faccia del manifesto."
    ],
    "scappa": [
     "La guaritrice, in fuga dallo sceriffo, trova un prato di erbe rare e resta lì: {A} riceve una tisana."
    ],
    "ferito": [
     "La guaritrice dipinge a {A} i puntini rossi per spaventare lo sceriffo: prurito per tre giorni."
    ],
    "male": [
     "La guaritrice beve la tisana della verità e spiffera il piano allo sceriffo: {A} lascia perdere l'oro."
    ]
   }
  },
  "Allevatrice di Tori": {
   "tag": "r",
   "saloon": {
    "ok": [
     "L'allevatrice fischia, entra un torello e la rissa finisce di botto: {A} mangia il pudding in santa pace.",
     "Il toro dell'allevatrice guarda storto l'oste che porta il conto: lui lo straccia e offre la cena a {A}."
    ],
    "scappa": [
     "La mandria è scappata: l'allevatrice salta in sella per inseguirla, saluta {A} e non si vede più."
    ],
    "ferito": [
     "L'allevatrice insegna a {A} a prendere il toro per le corna: volo nella botte e naso ammaccato."
    ],
    "male": [
     "Il toro dell'allevatrice si piazza davanti alla miniera e non fa passare {A}: si va tutti a fare i pastori."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo vede un toro che bruca davanti alla porta di {A} e decide di ripassare domani.",
     "L'allevatrice racconta allo sceriffo la storia di ogni toro: mezz'ora dopo lui russa e {A} esce."
    ],
    "scappa": [
     "C'è la fiera del bestiame: l'allevatrice ci porta i suoi tori, vince tutto e da {A} non torna più."
    ],
    "ferito": [
     "L'allevatrice nasconde {A} nel recinto: il vitellino dà una testata giocosa, sedere indolenzito."
    ],
    "male": [
     "Il toro dell'allevatrice sfonda l'ufficio dello sceriffo: {A} lavora fino alla vecchiaia per ripagarlo."
    ]
   }
  },
  "Notaio": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il notaio legge il conto parola per parola e trova un errore: l'oste offre a {A} un dolce.",
     "Il notaio mette per iscritto che la torta in faccia costa dieci monete: i rissosi pagano {A}."
    ],
    "scappa": [
     "Al banco c'è un'eredità da dividere tra undici cugini: il notaio si siede, e a {A} fissa udienza tra sei anni."
    ],
    "ferito": [
     "Il notaio apre il registro pesante e lo posa sul piede di {A}: alluce gonfio come una pagnotta."
    ],
    "male": [
     "Il notaio fa firmare a {A} un atto per sbaglio: la banda ora è proprietaria di un pollaio e ci vive."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il notaio mostra allo sceriffo un documento con dieci timbri: lui non ci capisce niente e lascia {A}.",
     "Il notaio legge il mandato e scopre che manca una virgola: non vale, e {A} saluta col cappello."
    ],
    "scappa": [
     "Il notaio trova un testamento di mille pagine e non alza più il naso: a {A} fa solo «sssh», per sempre."
    ],
    "ferito": [
     "Il notaio fa firmare a {A} trenta fogli di corsa per confondere lo sceriffo: crampo fino alla spalla."
    ],
    "male": [
     "Il notaio, onesto, scopre che la mappa di {A} è di un altro e la restituisce: senza mappa, niente oro."
    ]
   }
  },
  "Arrotino": {
   "tag": "r",
   "saloon": {
    "ok": [
     "L'arrotino affila i coltelli del saloon in un minuto: l'oste felice taglia la torta più grande per {A}.",
     "La mola dell'arrotino spruzza scintille in mezzo alla rissa: tutti incantati, e {A} si siede al tavolo."
    ],
    "scappa": [
     "Passa il carretto degli arrotini diretti in Messico: quello di {A} si accoda con la mola e non torna."
    ],
    "ferito": [
     "La mola dell'arrotino schizza acqua e polvere dritto negli occhi di {A}."
    ],
    "male": [
     "La mola scappa in discesa, {A} la insegue fino al paese accanto e arriva senza fiato e senza voglia di oro."
    ]
   },
   "sceriffo": {
    "ok": [
     "L'arrotino fa stridere la mola e non si sente una domanda: lo sceriffo si tappa le orecchie e {A} fila.",
     "Lo sceriffo ha le forbici spuntate: l'arrotino le affila, lui corre a farsi i baffi e scorda {A}."
    ],
    "scappa": [
     "La mola prende la discesa e l'arrotino le corre dietro oltre le colline: a {A} restano i coltelli spuntati."
    ],
    "ferito": [
     "L'arrotino nasconde {A} sotto il carretto della mola: la ruota pizzica il ciuffo e lo arriccia tutto."
    ],
    "male": [
     "L'arrotino si vanta di aver affilato il piccone di {A}: lo sceriffo lo sequestra e la miniera sfuma."
    ]
   }
  },
  "L'Oste Smemorato": {
   "tag": "",
   "saloon": {
    "ok": [
     "L'oste smemorato porta il conto di un altro, poi dimentica anche quello: {A} mangia gratis.",
     "L'oste scorda chi ha iniziato la rissa e offre a tutti un giro di limonata: {A} ci sta."
    ],
    "scappa": [
     "L'oste di {A} si ricorda di colpo di avere un altro saloon a un giorno di cavallo e parte."
    ],
    "ferito": [
     "L'oste dimentica il peperoncino nella torta di {A}: lingua in fiamme."
    ],
    "male": [
     "L'oste non riconosce {A} e chiama lo sceriffo: tra una spiegazione e l'altra passa tutta la stagione."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo chiede di {A}: l'oste giura di non ricordare, perché è vero. Lo sceriffo si arrende.",
     "L'oste scambia lo sceriffo per un cliente e gli serve la zuppa: intanto {A} si allontana."
    ],
    "scappa": [
     "L'oste smemorato si ricorda di essere il cuoco di un re e parte in carrozza: a {A} lascia il grembiule."
    ],
    "ferito": [
     "L'oste nasconde {A} in cantina e se ne dimentica per un giorno intero: pancia che brontola."
    ],
    "male": [
     "L'oste ricorda tutto di colpo e presenta il conto di dieci anni: {A} lava piatti e scorda l'oro."
    ]
   }
  },
  "Il Sosia dello Sceriffo": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il sosia entra con la stella di latta: l'oste, per rispetto, offre a {A} una cena intera.",
     "Il sosia ordina ai rissosi di sedersi: si siedono tutti, e {A} riprende la torta."
    ],
    "scappa": [
     "Il saloon scambia il sosia per lo sceriffo e gli offre la stella vera: a {A} manda i saluti."
    ],
    "ferito": [
     "La folla scambia il sosia per lo sceriffo e tira torte: una prende {A} dritto in un occhio."
    ],
    "male": [
     "L'oste presenta al finto sceriffo tutti i conti arretrati: li paga {A}, per un anno di lavoro."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo vede il suo sosia, crede di avere le traveggole e va a letto: {A} è al sicuro.",
     "Il sosia ordina al vice di lasciar perdere {A}: il vice saluta e obbedisce."
    ],
    "scappa": [
     "Il sosia e lo sceriffo si scoprono gemelli: corrono dalla mamma, e {A} si commuove dietro un barile."
    ],
    "ferito": [
     "Il sosia presta a {A} la sua divisa larga: orlo sotto i piedi, ruzzolone e ginocchio sbucciato."
    ],
    "male": [
     "I due sceriffi litigano su chi arresta chi: {A} paga la multa doppia e se ne torna a casa."
    ]
   }
  },
  "Il Vecchietto della Sedia a Dondolo": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il vecchietto dondola piano in mezzo alla rissa: i rissosi si addormentano uno a uno, {A} cena.",
     "Il vecchietto racconta del torneo del '32: l'oste si distrae e {A} non paga il conto."
    ],
    "scappa": [
     "Il vecchietto trova sul portico l'angolo perfetto per dondolare e ci resta: {A} gli porta una coperta."
    ],
    "ferito": [
     "La sedia a dondolo del vecchietto torna indietro di colpo sul piede di {A}: alluce gonfio."
    ],
    "male": [
     "Il vecchietto insegna a {A} a non fare niente: due sedie al tramonto, e la miniera chi la cerca più."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo chiede di {A}: il vecchietto parte a raccontare la sua vita e lo sceriffo scappa.",
     "Il vecchietto fa sedere lo sceriffo sulla sedia: due dondolii e russa. {A} esce fischiettando."
    ],
    "scappa": [
     "Il vecchietto va a dondolare dal nipote che ha il portico sul mare: {A} aiuta a caricare la sedia."
    ],
    "ferito": [
     "Il vecchietto nasconde {A} dietro la sedia: il dondolo passa e ripassa sulle dita, che dolore."
    ],
    "male": [
     "Il vecchietto parla nel sonno proprio con lo sceriffo e gli dice dov'è la mappa di {A}: sequestrata."
    ]
   }
  },
  "Il Clown del Rodeo": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il clown schizza acqua dal fiore finto sui rissosi: tutti ridono, e {A} si gode la serata.",
     "Il clown del rodeo si fa rincorrere dal toro del cortile davanti alla porta: {A} mangia tranquillamente."
    ],
    "scappa": [
     "Passa il rodeo ambulante e il clown di {A} sale sul carro facendo ciao col naso rosso."
    ],
    "ferito": [
     "Il clown fa lo scherzo della sedia che sparisce: {A} finisce col sedere per terra."
    ],
    "male": [
     "Il clown arruola {A} nel suo numero: rotolare dentro una botte nell'arena diventa il lavoro di una vita."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il clown sfila cento fazzoletti dalle tasche dello sceriffo, che scappa rosso dalla vergogna senza {A}.",
     "Il clown ruba il cappello allo sceriffo e si fa rincorrere per tutta la città: {A} respira."
    ],
    "scappa": [
     "Il circo offre al clown un tendone tutto suo: lui accetta con una capriola e lascia {A}."
    ],
    "ferito": [
     "Il clown nasconde {A} nel barile da rodeo, che rotola fino al saloon: testa che gira per un'ora."
    ],
    "male": [
     "Il clown ride troppo forte nel nascondiglio di {A}: lo sceriffo segue la risata e scioglie la banda."
    ]
   }
  },
  "Il Cowboy Vegetariano": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il vegetariano porta carciofi ripieni così buoni che i rissosi si fermano: {A} ne mangia quattro.",
     "Il cowboy vegetariano convince l'oste che il suo stufato ha troppa pancetta: sconto sul conto di {A}."
    ],
    "scappa": [
     "Il cowboy di {A} trova un orto in affitto dietro il saloon e ci pianta subito i pomodori."
    ],
    "ferito": [
     "Il vegetariano offre a {A} un carciofo senza pulirlo: spine in bocca fino a sera."
    ],
    "male": [
     "Il vegetariano mostra a {A} le sue zucchine giganti: ora si coltivano in due, e addio miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo cerca {A} e il cowboy lo invita a pranzo: tre portate di verdure e lui torna a letto.",
     "Il vegetariano regala carote al cavallo dello sceriffo: lui, felice, giura di non aver mai visto {A}."
    ],
    "scappa": [
     "Il vegetariano sente di un orto con zucche grandi come carri e ci va a vivere: a {A} resta una carota."
    ],
    "ferito": [
     "Il vegetariano nasconde {A} nel campo di cipolle: lacrime a fiumi per un'ora."
    ],
    "male": [
     "Il vegetariano non sa mentire: allo sceriffo racconta il colpo di {A} e pure cosa c'era a cena. Piano saltato."
    ]
   }
  },
  "Il Permaloso del Villaggio": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Un rissoso dice «scusa?» al permaloso, che si offende per un'ora: tutti a consolarlo e {A} cena.",
     "Il permaloso si offende per il conto e litiga tanto che l'oste non fa pagare {A}, pur di farlo smettere."
    ],
    "scappa": [
     "Il permaloso si offende per come {A} ha passato il sale e se ne va senza voltarsi."
    ],
    "ferito": [
     "Il permaloso sbatte la porta arrabbiato proprio in faccia a {A}: naso gonfio come un peperone."
    ],
    "male": [
     "Il permaloso litiga con tutta la città per difendere {A}: cacciata generale, si cambia paese."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo lo chiama «amico»: il permaloso si offende e lo tiene a discutere finché {A} scompare.",
     "Il permaloso dice allo sceriffo che il suo cappello è brutto: inseguimento tra i due, {A} fila."
    ],
    "scappa": [
     "Il permaloso si offende perché {A} non ha notato il suo cappello nuovo e torna al paese a piedi."
    ],
    "ferito": [
     "Il permaloso offeso spinge {A} nel cespuglio di rose: spine nel sedere."
    ],
    "male": [
     "Per dispetto verso {A}, il permaloso racconta allo sceriffo ogni dettaglio e la banda molla il colpo."
    ]
   }
  },
  "Fucile a Due Canne": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} spara col fucile a due barattoli insieme: il forestiero applaude e se ne va.",
     "Il fucile di {A} stacca l'insegna del barbiere, che crolla ai piedi del rivale: lui sobbalza e si arrende."
    ],
    "perde": [
     "{A} appoggia il fucile al palo per fare scena: il rivale lo scambia per il suo, lo prende e galoppa via."
    ],
    "ferito": [
     "Il fucile di {A} centra il bidone ma rincula come un mulo: la spalla resta indolenzita."
    ],
    "male": [
     "Il fucile di {A} buca la cisterna sopra il saloon: un anno a riempirla col secchio, altro che miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Il carrello è bloccato da un asse: {A} lo spezza con un colpo di fucile e il carico d'oro riparte.",
     "{A} spara in aria col fucile: i pipistrelli che coprivano la parete volano via e compare una vena d'oro."
    ],
    "perde": [
     "{A} puntella la galleria col fucile e il soffitto lo piega a ferro di cavallo: bello, ma inservibile."
    ],
    "ferito": [
     "Lo sparo del fucile rimbomba nella galleria: a {A} fischiano le orecchie come una teiera."
    ],
    "male": [
     "Il fucile stacca un nido di vespe: {A} corre fino al paese vicino e della miniera non vuole più sapere."
    ]
   }
  },
  "Tenaglie": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} sfila con le tenaglie il tacco allo stivale del rivale: lui zoppica, si vergogna e rimanda.",
     "Con le tenaglie {A} strappa il chiodo che regge il cappello del rivale: gli cade sugli occhi, e addio duello."
    ],
    "perde": [
     "Il dentista del paese chiede le tenaglie di {A} per un'urgenza e non le restituisce più."
    ],
    "ferito": [
     "{A} agita le tenaglie per fare scena e si pizzica il lobo: orecchio rosso come una ciliegia."
    ],
    "male": [
     "Il forestiero ha mal di denti: {A} lo cura con le tenaglie e la fila dei pazienti fa scordare l'oro."
    ]
   },
   "miniera": {
    "ok": [
     "Il carrello è incastrato da un chiodo: {A} lo strappa con le tenaglie e si riparte carichi.",
     "Con le tenaglie {A} stacca dalla roccia una pepita che a mano nessuno smuoveva."
    ],
    "perde": [
     "{A} fa leva con le tenaglie su un masso: crac, un manico di qua e uno di là."
    ],
    "ferito": [
     "Le tenaglie si chiudono sul dito di {A}: il pollice pare una rapa."
    ],
    "male": [
     "Con le tenaglie {A} toglie un chiodo a un mulo, che per amore non si sposta più: dall'ingresso non si passa."
    ]
   }
  },
  "Carrucola": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} tira la carrucola e un secchio d'acqua piomba sul forestiero, che va ad asciugarsi.",
     "{A} aggancia il cappello del rivale e con la carrucola lo tira sul campanile: lui cerca una scala e non torna."
    ],
    "perde": [
     "{A} presta la carrucola al rivale per il suo pianoforte: lui lo appende al secondo piano e la lascia lì."
    ],
    "ferito": [
     "La carrucola di {A} scivola e la corda brucia sul palmo: mani rosse come peperoni."
    ],
    "male": [
     "Con la carrucola {A} si issa sul balcone di una pasticciera e resta lì ad assaggiare torte: miniera scordata."
    ]
   },
   "miniera": {
    "ok": [
     "Un masso blocca il passaggio: {A} attacca la carrucola alla trave e lo solleva senza un goccio di sudore.",
     "Nel pozzo brilla una pepita: {A} la tira su con la carrucola, un secchio alla volta."
    ],
    "perde": [
     "La carrucola di {A} si stacca dalla trave, rimbalza due volte e si tuffa nel pozzo: non risale più."
    ],
    "ferito": [
     "{A} molla la corda della carrucola un attimo: il secchio atterra sul piede e l'alluce si gonfia."
    ],
    "male": [
     "Con la carrucola {A} tira su dal pozzo un baule di lettere d'amore: vuole leggerle tutte, altro che oro."
    ]
   }
  },
  "Torcia a Olio": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "La torcia di {A} fa un'ombra da gigante sul muro del saloon: il forestiero chiede di rimandare.",
     "Con la torcia {A} scalda il barattolo di fagioli del rivale: lui si siede a mangiare."
    ],
    "perde": [
     "Al duello la torcia di {A} incanta un venditore di lumi, che se la compra per il suo banco."
    ],
    "ferito": [
     "La torcia di {A} gocciola sul polsino: un salto in aria e il polso arrossato."
    ],
    "male": [
     "La torcia di {A} affumica il ritratto della nonna del sindaco: toccherà ridipingerlo a vita, altro che oro."
    ]
   },
   "miniera": {
    "ok": [
     "Buio pesto: la torcia di {A} illumina la galleria e tutti trovano la vena d'oro.",
     "La fiamma della torcia si piega da una parte: {A} segue l'aria fresca fino all'uscita."
    ],
    "perde": [
     "{A} posa la torcia sul carrello per scavare: il carrello parte, e la luce si allontana nel buio."
    ],
    "ferito": [
     "La torcia fuma sotto il soffitto basso: {A} tossisce come una locomotiva."
    ],
    "male": [
     "La torcia illumina una grotta piena di cristalli: {A} apre le visite guidate, e all'oro non pensa più."
    ]
   }
  },
  "Bilancia da Orafo": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} pesa il cappello del forestiero: ci sono due chili di sassi per non farlo volare, e lui si vergogna.",
     "{A} pesa le monete del rivale: sono false, e lui se la squaglia prima di estrarre."
    ],
    "perde": [
     "Il banchiere del paese chiede in prestito la bilancia di {A} e la dimentica nella cassaforte."
    ],
    "ferito": [
     "{A} fa dondolare con grazia i piattini della bilancia e se ne becca uno sul naso: rosso fuoco."
    ],
    "male": [
     "La bilancia di {A} è così precisa che il macellaio offre un posto al banco: il piccone può riposare."
    ]
   },
   "miniera": {
    "ok": [
     "{A} pesa i sassi uno a uno: quello che pesa troppo è oro, e va nel sacco.",
     "Con la bilancia {A} divide il carico in parti uguali: il carrello fa la curva senza ribaltarsi."
    ],
    "perde": [
     "La bilancia scivola dalle mani di {A} e finisce in fondo al pozzo, piattini compresi."
    ],
    "ferito": [
     "Un sasso troppo grosso fa scattare il piattino: colpisce il mento di {A}, che resta viola."
    ],
    "male": [
     "La bilancia di {A} dice che tutto l'oro della galleria pesa due grammi: si torna a casa a mani vuote."
    ]
   }
  },
  "Stivali Rinforzati": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} batte gli stivali rinforzati per terra: la polvere acceca il forestiero e il duello finisce.",
     "Un barattolo rotola: un calcio dello stivale di {A} e vola dritto sul cappello del rivale."
    ],
    "perde": [
     "Il rivale sfida {A} a dadi al posto del duello e vince gli stivali: si torna a piedi scalzi."
    ],
    "ferito": [
     "Gli stivali sono così pesanti che {A} inciampa sul primo gradino: caviglia storta."
    ],
    "male": [
     "Gli stivali piacciono al calzolaio, che porta {A} a sfilare in città: per non sporcarli, niente più miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Il fondo è pieno di sassi aguzzi: con gli stivali {A} cammina dritto fino all'oro.",
     "Con un calcio secco dello stivale {A} sfonda l'asse che blocca il passaggio."
    ],
    "perde": [
     "Uno stivale di {A} resta nel fango del fondo e l'altro lo segue per solidarietà."
    ],
    "ferito": [
     "{A} calcia un masso con lo stivale rinforzato: rinforzato lo stivale, meno l'alluce."
    ],
    "male": [
     "Gli stivali di {A} stridono e svegliano un orso: la banda scappa fino a casa e saluta la miniera."
    ]
   }
  },
  "Rete da Cattura": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Il forestiero fa un passo e {A} gli tira addosso la rete: il duello finisce a chiacchierare tra i nodi.",
     "{A} acchiappa con la rete il cappello del rivale: senza cappello lui non duella e se ne torna a casa."
    ],
    "perde": [
     "{A} lancia la rete sul rivale, che fa il pescatore: la trova magnifica e se la porta al fiume."
    ],
    "ferito": [
     "{A} lancia la rete controvento e se la tira addosso: un bel disegno a quadretti sulla faccia."
    ],
    "male": [
     "La rete di {A} acchiappa le galline del sindaco: c'è da accudirle tutta l'estate, e l'oro aspetta altri."
    ]
   },
   "miniera": {
    "ok": [
     "Il soffitto perde sassi: {A} tende la rete da una trave all'altra e la banda scava al sicuro.",
     "La rete di {A} acchiappa il carrello in corsa prima del burrone, con tutto il suo carico d'oro."
    ],
    "perde": [
     "La rete si impiglia in un picco di roccia e {A}, tira che ti tira, resta con un nodo solo in mano."
    ],
    "ferito": [
     "{A} tira la rete piena di sassi con troppa forza: la schiena fa crac e resta a forma di virgola."
    ],
    "male": [
     "Con la rete {A} pesca trote nel laghetto sotterraneo: nasce una friggitoria, e il piccone gira le patate."
    ]
   }
  },
  "Elmetto da Minatore": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si mette l'elmetto: il barattolo del forestiero ci rimbalza e gli torna in testa. Duello finito.",
     "{A} accende il lume dell'elmetto in faccia al rivale: lui strizza gli occhi e manca tutto."
    ],
    "perde": [
     "Il rivale prova l'elmetto di {A}, lo trova ideale per il minestrone e se lo porta via."
    ],
    "ferito": [
     "L'elmetto di {A} cala sugli occhi: un passo alla cieca e il naso finisce dritto contro un palo."
    ],
    "male": [
     "La ditta della miniera vede l'elmetto e offre a {A} uno stipendio fisso: l'oro non serve più."
    ]
   },
   "miniera": {
    "ok": [
     "Un sasso cade dritto: l'elmetto di {A} fa toc e si continua a scavare verso l'oro.",
     "La luce dell'elmetto di {A} trova una venatura d'oro proprio dietro il carrello."
    ],
    "perde": [
     "L'elmetto rotola nel pozzo mentre {A} si piega a guardare: resta solo il rumore."
    ],
    "ferito": [
     "{A} dimentica l'elmetto allentato e, voltandosi, picchietta la fronte sulla trave."
    ],
    "male": [
     "Con l'elmetto in testa {A} dà ordini così bene che finisce a dirigere un cantiere in città."
    ]
   }
  },
  "Pistole Gemelle": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} gira le pistole come trottole e il forestiero, a guardarle, si fa venire la nausea.",
     "Con le pistole gemelle {A} fa suonare due campane insieme: il rivale si inchina e se ne va."
    ],
    "perde": [
     "{A} presta le pistole gemelle al rivale per ammirarle: lui ringrazia, le infila in cintura e galoppa via."
    ],
    "ferito": [
     "{A} fa roteare le due pistole insieme e una ricade sull'alluce: saltelli per tutta la strada."
    ],
    "male": [
     "La pistola di {A} buca il tamburo della banda del paese: per punizione, un anno di «bum» fatti con la bocca."
    ]
   },
   "miniera": {
    "ok": [
     "{A} spara con le due pistole alle pietre della frana: le più piccole saltano e il varco si apre.",
     "Al buio {A} spara con le due pistole: nel doppio lampo si vede una venatura d'oro."
    ],
    "perde": [
     "{A} posa le pistole sul carrello per scavare: il carrello parte da solo e se le porta in gita."
    ],
    "ferito": [
     "Le due pistole tuonano insieme in galleria: {A} sente le campane per tutto il pomeriggio."
    ],
    "male": [
     "Il doppio botto di {A} sveglia un vecchio minatore: la miniera è sua dal 1820, e rivuole pure il silenzio."
    ]
   }
  },
  "Carriola di Ferro": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si ripara dietro la carriola: i colpi del forestiero fanno solo dong, e lui si arrende.",
     "Mentre il forestiero conta i passi, {A} lo raccoglie con la carriola e lo scarica sul primo treno."
    ],
    "perde": [
     "{A} spinge la carriola contro il forestiero, ma c'è la discesa: la carriola finisce giù nel burrone."
    ],
    "ferito": [
     "{A} indietreggia dietro la carriola, ci inciampa e ci casca dentro di schiena: un sedere tutto ammaccato."
    ],
    "male": [
     "La carriola di {A} travolge il banco dei meloni: tocca fare da fruttivendolo per ripagarli, altro che oro."
    ]
   },
   "miniera": {
    "ok": [
     "Con la carriola di ferro {A} porta fuori i sassi della frana a tre per volta e la galleria è libera.",
     "La carriola di {A} porta fuori dal buio un carico di pepite, cigolando come un asino contento."
    ],
    "perde": [
     "La carriola di {A}, piena, scivola sui binari, prende il volo nel pozzo e non si sente neanche il fondo."
    ],
    "ferito": [
     "La carriola piena di {A} si ribalta sul piede: tre giorni a camminare come un'anatra."
    ],
    "male": [
     "La carriola di {A} è così comoda che la banda la usa da taxi: con le corse si guadagna e l'oro resta lì."
    ]
   }
  },
  "Lente da Gioielliere": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} mette la lente al sole e brucia il nastro che regge il barattolo: il forestiero si arrende.",
     "Con la lente {A} scopre un buco nel cappello del rivale: lui se ne vergogna e va a rammendarlo."
    ],
    "perde": [
     "Il gioielliere di passaggio riconosce la lente di {A} come la sua e se la riprende."
    ],
    "ferito": [
     "{A} guarda il sole nella lente per far scena: un'ora a vedere solo macchie viola."
    ],
    "male": [
     "Con la lente {A} scopre che l'anello del banchiere è di latta: lui si offende e caccia la banda dal paese."
    ]
   },
   "miniera": {
    "ok": [
     "Con la lente {A} distingue l'oro vero da quello finto e riempie il sacchetto senza errori.",
     "La lente di {A} scova una crepa sottile: lì la roccia è tenera e si apre subito."
    ],
    "perde": [
     "La lente di {A} cade sul binario e il carrello la riduce in briciole."
    ],
    "ferito": [
     "Con la lente sull'occhio {A} non vede il gradino: ginocchia a terra e sbucciate."
    ],
    "male": [
     "La lente rivela che tutto l'oro della galleria è finto: {A} restituisce il piccone e cambia mestiere."
    ]
   }
  },
  "Scatola di Chiodi": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} rovescia i chiodi sulla strada: il forestiero cammina in punta di piedi e arriva al duello a sera.",
     "{A} agita la scatola di chiodi come un sonaglio: il rivale pensa a una banda enorme e se la batte."
    ],
    "perde": [
     "Prima del duello il falegname compra i chiodi di {A} per la porta del saloon, scatola e tutto."
    ],
    "ferito": [
     "{A} si siede sulla scatola di chiodi aperta per riposare: non si siede più per due giorni."
    ],
    "male": [
     "I chiodi di {A} finiscono sotto gli zoccoli di tutta la piazza: ottanta cavalli da curare, addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "{A} inchioda due assi alla trave che cede: il soffitto regge e si scava tranquilli.",
     "Con i chiodi piantati nel muro {A} si segna la strada nel buio e ritrova l'uscita."
    ],
    "perde": [
     "La scatola di chiodi di {A} scivola di mano sopra il pozzo: giù tutto, e in mano resta il coperchio."
    ],
    "ferito": [
     "Nel buio {A} pianta un chiodo nel pollice invece che nella trave: ahi, che salsicciotto."
    ],
    "male": [
     "{A} inchioda per sbaglio la porta della galleria con la banda fuori: la banda offesa se ne va a pescare."
    ]
   }
  },
  "Mazzo di Candele": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} accende tutte le candele: il forestiero crede a un compleanno, canta tanti auguri e non spara più.",
     "Con la cera delle candele {A} liscia la strada: il rivale scivola e fa la spaccata."
    ],
    "perde": [
     "Il parroco vede il mazzo di candele di {A} e lo chiede per la festa: non ne torna una."
    ],
    "ferito": [
     "La cera di una candela cola sul polso di {A}: un salto e una macchia rossa."
    ],
    "male": [
     "Il forestiero paga a peso d'oro le candele di {A}: si apre una cereria e la miniera non serve."
    ]
   },
   "miniera": {
    "ok": [
     "{A} mette una candela ogni dieci passi: la galleria ha le luci e l'oro si trova.",
     "Le candele di {A} piegano la fiamma tutte a sinistra: di là arriva aria, e di là si esce."
    ],
    "perde": [
     "{A} lascia le candele vicino alla stufa del campo: si fondono tutte in un'unica frittella di cera."
    ],
    "ferito": [
     "{A} si scotta il naso guardando la candela troppo da vicino: punta rossa da pagliaccio."
    ],
    "male": [
     "La grotta con le candele di {A} è così romantica che c'è la lista d'attesa per le nozze: vietato scavare."
    ]
   }
  },
  "Sasso": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} lancia il sasso al barattolo del forestiero: centro secco, e lui si toglie il cappello.",
     "{A} posa il sasso sulla strada: il rivale ci inciampa al primo passo e il duello è finito."
    ],
    "perde": [
     "Il rivale raccoglie il sasso di {A}, lo trova liscio e se lo mette in tasca come portafortuna."
    ],
    "ferito": [
     "{A} calcia il sasso per fare scena: saltella su un piede per tutta la mattina."
    ],
    "male": [
     "Il sasso di {A} manca il barattolo e centra la finestra del sindaco: un anno a fare da persiana."
    ]
   },
   "miniera": {
    "ok": [
     "{A} batte la parete col sasso: dove suona vuoto si scava, e dietro c'è l'oro.",
     "Il sasso di {A} messo sotto la ruota tiene fermo il carrello mentre si carica."
    ],
    "perde": [
     "{A} usa il sasso per segnare la strada: tra mille sassi uguali non si trova più."
    ],
    "ferito": [
     "Il sasso scivola di mano a {A} e atterra sul piede: l'alluce si gonfia come una susina."
    ],
    "male": [
     "{A} scopre che il suo sasso è un fossile: lo porta al museo, ci fa la guida e lascia la miniera."
    ]
   }
  },
  "Tunnel Sotto la Prigione": {
   "tag": "",
   "canyon": {
    "ok": [
     "Fuori il canyon gela, ma nel tunnel sotto la prigione di {A} c'è il caldo della stufa del secondino.",
     "Il temporale batte sopra: nel tunnel di {A} si sente solo il prigioniero che canta ninne nanne."
    ],
    "perde": [
     "Col temporale il tunnel di {A} si riempie come una grondaia: al mattino ci nuotano le papere."
    ],
    "ferito": [
     "Un tuono fa saltare {A} nel tunnel basso: in testa spunta un uovo che si vede anche al buio."
    ],
    "male": [
     "Il tunnel di {A} sbuca nella cucina della prigione: il cuoco ringrazia per l'aiuto e chiude la porta a chiave."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali scendono nel tunnel di {A}, sbucano in una cella e il secondino chiude la porta.",
     "Il tunnel di {A} ha un'uscita dietro il saloon: la banda se ne va mentre i rivali bussano."
    ],
    "perde": [
     "I rivali sbucano dal tunnel di {A} dritti in cella: lo sceriffo, furioso, mura il passaggio."
    ],
    "ferito": [
     "{A} scappa a gattoni nel tunnel coi rivali dietro: ginocchia lucide e rosse come due mele."
    ],
    "male": [
     "Il tunnel di {A} finisce nell'ufficio dello sceriffo, che regala il caffè e un lavoro: niente miniera."
    ]
   }
  },
  "Tendone della Carovana": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il vento ulula, ma il tendone della carovana di {A} regge e dentro si fa festa con la gazzosa.",
     "Sotto il tendone di {A} dormono in dieci, stretti: il freddo non trova un angolo."
    ],
    "perde": [
     "Una raffica solleva il tendone di {A} come una vela: lo si vede volare oltre il canyon."
    ],
    "ferito": [
     "Il vento piega il palo del tendone proprio sul piede di {A}: alluce grosso come una patata."
    ],
    "male": [
     "Il circo vede il tendone di {A}, ci appende la sua insegna e porta via tutto, banda compresa."
    ]
   },
   "rivali": {
    "ok": [
     "{A} spalanca il tendone e suona il tamburo: i rivali credono a un accampamento di cento e scappano.",
     "Il tendone di {A} cade addosso ai rivali: restano sotto la tela a chiedersi dov'è l'uscita."
    ],
    "perde": [
     "I rivali fanno del tendone di {A} un circo: ora ci dormono le capre ammaestrate."
    ],
    "ferito": [
     "{A} sguscia via sotto il telo e centra un picchetto col naso: rosso come quello di un pagliaccio."
    ],
    "male": [
     "I rivali vendono il tendone a una fiera con dentro i vestiti di {A}: in mutande non si scava."
    ]
   }
  },
  "Ponte Coperto": {
   "tag": "",
   "canyon": {
    "ok": [
     "Fuori urla il temporale: sul ponte coperto di {A} c'è il tetto, e si dorme tra le travi.",
     "Il vento passa sotto il ponte coperto, che dondola piano: la banda di {A} dorme come in amaca."
    ],
    "perde": [
     "La piena stacca il ponte coperto, che naviga via come un'arca: a {A} resta la riva."
    ],
    "ferito": [
     "{A} si sdraia sull'asse sbagliata e trova un chiodo: il sedere se lo ricorda per un pezzo."
    ],
    "male": [
     "Il padrone del ponte chiede il pedaggio a ogni passo: {A} finisce i soldi a metà, e di là c'era l'oro."
    ]
   },
   "rivali": {
    "ok": [
     "{A} toglie un'asse: i rivali fanno un tuffo nel fiume e la banda li saluta dall'alto.",
     "I rivali entrano dal ponte, {A} urla «Crolla!» e tutti tornano indietro correndo."
    ],
    "perde": [
     "I rivali mettono un casello sul ponte coperto e incassano: il covo di {A} ora è una biglietteria."
    ],
    "ferito": [
     "Scappando, {A} pesta un'asse del ponte che si alza dall'altra parte: botta secca sul mento."
    ],
    "male": [
     "I rivali smontano il ponte sotto i piedi di {A}: un bagno nel fiume, e la miniera se la prendono loro."
    ]
   }
  },
  "Cratere Spento": {
   "tag": "",
   "canyon": {
    "ok": [
     "Nel cratere spento di {A} il vento passa sopra: si dorme sulla terra ancora tiepida.",
     "La notte è gelata, ma in fondo al cratere di {A} si sta come sotto una coperta di lana."
    ],
    "perde": [
     "La pioggia riempie il cratere di {A} fino all'orlo: ora è un laghetto con le rane."
    ],
    "ferito": [
     "{A} scende nel cratere al buio a scivolo sul sedere: in fondo arriva con due chiappe che scottano."
    ],
    "male": [
     "Il cratere si scalda e sbuffa: la banda di {A} corre fino in città e della miniera non parla più."
    ]
   },
   "rivali": {
    "ok": [
     "{A} soffia fumo da una buca del cratere: i rivali credono che si risvegli e scappano.",
     "I rivali scivolano nel cratere uno dopo l'altro e non riescono più a risalire: {A} saluta dall'orlo."
    ],
    "perde": [
     "I rivali riempiono di terra il cratere di {A} e ci piantano zucche: ora è l'orto più tondo del West."
    ],
    "ferito": [
     "{A} spia i rivali dall'orlo del cratere e una pietra smossa schiaccia il dito: gonfio come un fico."
    ],
    "male": [
     "I rivali organizzano una gita nel cratere e {A} fa da guida a pagamento: l'oro non conta più."
    ]
   }
  },
  "Officina del Fabbro": {
   "tag": "r",
   "canyon": {
    "ok": [
     "Il vento ulula, ma nell'officina di {A} la forgia è calda come un forno: si dorme beati.",
     "Fuori piove, dentro l'officina di {A} brilla la brace e la banda si asciuga i calzini."
    ],
    "perde": [
     "Fa freddo, il fabbro attizza troppo la forgia e l'officina va in fumo: {A} resta senza covo."
    ],
    "ferito": [
     "{A} si scalda troppo vicino alla forgia: il ciuffo diventa un ricciolino fumante."
    ],
    "male": [
     "Il fabbro sente freddo da solo nell'officina e tiene {A} a battere il ferro: finché è caldo. È sempre caldo."
    ]
   },
   "rivali": {
    "ok": [
     "{A} batte il ferro sull'incudine: i rivali credono a una cannonata e tornano indietro.",
     "I rivali inciampano nei ferri di cavallo sulla soglia di {A} e scappano zoppicando."
    ],
    "perde": [
     "I rivali portano cento cavalli da ferrare: la fila dura mesi e nel covo di {A} non si entra più."
    ],
    "ferito": [
     "{A} si tuffa dietro l'incudine e ci arriva di stinco: si sente «den» fino in paese."
    ],
    "male": [
     "I rivali scommettono che {A} non sa fare un ferro di cavallo: esce un ombrello, e che vergogna."
    ]
   }
  },
  "Scuderia del Rodeo": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il temporale fa tremare il canyon, ma nella scuderia del rodeo {A} dorme sul fieno, al caldo.",
     "Nella scuderia di {A} il fiato dei tori scalda l'aria: si russa insieme fino a giorno."
    ],
    "perde": [
     "Un tuono spaventa il toro del rodeo: esce dalla scuderia di {A} portandosi la parete sulle corna."
    ],
    "ferito": [
     "Al buio {A} si corica su un ferro di cavallo: al mattino ha la schiena timbrata col portafortuna."
    ],
    "male": [
     "Il padrone del rodeo trova {A} nel fieno e assume la banda come pagliacci: si parte, altro che oro."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali entrano nella scuderia di {A}, sentono il toro sbuffare e tornano indietro di corsa.",
     "{A} apre il cancello e un puledro insegue i rivali per tutto il canyon."
    ],
    "perde": [
     "I rivali vincono a {A} la scuderia a una gara di lazo e ci portano dentro i loro cavalli."
    ],
    "ferito": [
     "{A} si ficca nella mangiatoia e un cavallo mordicchia l'orecchio scambiandolo per fieno."
    ],
    "male": [
     "I rivali mettono {A} su un toro, che galoppa per tre contee: la voglia di miniera resta per strada."
    ]
   }
  },
  "Capanna di Tronchi": {
   "tag": "",
   "canyon": {
    "ok": [
     "Nella capanna di tronchi di {A} crepita il fuoco: il canyon urla e nessuno se ne accorge.",
     "Il temporale batte, ma la capanna di {A} tiene duro e sul fuoco borbotta la cena."
    ],
    "perde": [
     "Un fulmine colpisce la capanna di {A}: resta solo il camino in piedi."
    ],
    "ferito": [
     "{A} abbraccia un ciocco per ravvivare il fuoco: scheggia nel pollice grossa come uno stuzzicadenti."
    ],
    "male": [
     "{A} sega un tronco per scaldarsi e il paese ordina trecento sedie: l'oro finisce prima delle sedie."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali bussano, {A} non apre e i tronchi spessi reggono ogni spallata.",
     "{A} accende il camino a più non posso: i rivali, affumicati, lasciano la capanna."
    ],
    "perde": [
     "I rivali sfilano un tronco alla volta e li rimontano a casa loro: a {A} resta lo zerbino."
    ],
    "ferito": [
     "{A} scappa dal retro, pesta un rastrello e si prende il manico in fronte: bernoccolo col segno del legno."
    ],
    "male": [
     "I rivali vincono la capanna alle carte e {A} parte a piedi per la città, senza più sognare oro."
    ]
   }
  },
  "Casa di Mattoni": {
   "tag": "",
   "canyon": {
    "ok": [
     "La casa di mattoni di {A} resiste al vento: dentro si dorme tranquilli, col letto rifatto.",
     "Il temporale sbraita, i mattoni di {A} non si muovono di un dito e la banda ronfa."
    ],
    "perde": [
     "In piena notte il muratore arriva col conto e, non pagato, riprende i mattoni uno a uno a {A}."
    ],
    "ferito": [
     "Un ululato sveglia {A}, che scatta dal letto e centra il muro col ginocchio: il muro sta benissimo."
    ],
    "male": [
     "La casa è così comoda che la banda di {A} apre una pensione: la miniera resta lì."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali soffiano, spingono e sbuffano: i mattoni di {A} reggono e loro se ne vanno.",
     "I rivali provano dal camino, {A} scuote la cappa e loro scappano neri di fuliggine."
    ],
    "perde": [
     "I rivali murano porta e finestre: ora il covo di {A} è solidissimo e non ci entra più nessuno."
    ],
    "ferito": [
     "{A} sbatte la porta in faccia ai rivali col pollice in mezzo: unghia viola come una prugna."
    ],
    "male": [
     "I rivali comprano l'ipoteca di {A}: per pagare la rata si va a lavorare in città e la miniera è loro."
    ]
   }
  },
  "Cava di Pietra": {
   "tag": "",
   "canyon": {
    "ok": [
     "Nella cava di {A} i massi fanno da muro al vento: si dorme dietro una pietra come in camera.",
     "Il temporale scroscia sulla cava, ma sotto una lastra la banda di {A} non prende una goccia."
    ],
    "perde": [
     "Un fulmine spacca la parete della cava: il covo di {A} finisce in ghiaia buona per i vialetti."
    ],
    "ferito": [
     "Per cuscino {A} sceglie un macigno: al mattino può salutare la gente soltanto di lato."
    ],
    "male": [
     "La banda di {A} trova lavoro a spaccare pietre con paga fissa: l'oro può restare dov'è."
    ]
   },
   "rivali": {
    "ok": [
     "{A} grida nella cava: l'eco moltiplica la banda per cento e i rivali fanno marcia indietro.",
     "Nella cava di {A} i massi sono tutti uguali: i rivali si perdono e ci girano fino a notte."
    ],
    "perde": [
     "I rivali portano via la cava sasso dopo sasso per lastricare il paese: il covo di {A} è una piazza."
    ],
    "ferito": [
     "Scappando tra i massi {A} centra una pietra con lo stinco: suona il «dong» e si balla su un piede."
    ],
    "male": [
     "I rivali coprono l'ingresso con un masso e {A} scappa dal retro fino in città: l'oro a loro."
    ]
   }
  },
  "Cesta della Biancheria": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il vento ulula, ma nella cesta della biancheria di {A} ci sono calzini caldi per tutta la banda.",
     "Fuori piove: {A} dorme tra lenzuola profumate di sapone, come in un nido."
    ],
    "perde": [
     "Comincia a piovere, la lavandaia svuota la cesta nel mastello: la banda di {A} esce pulita e senza covo."
    ],
    "ferito": [
     "{A} dorme sul sacco delle mollette: al mattino ne penzola una dall'orecchio, e pizzica da matti."
    ],
    "male": [
     "La lavandaia trova {A} tra i panni e consegna quattrocento camicie: quando sono asciutte, l'oro è finito."
    ]
   },
   "rivali": {
    "ok": [
     "{A} si infila sotto le calze sporche: i rivali annusano, tossiscono e se ne vanno.",
     "I rivali frugano nella cesta di {A}, trovano mutandoni rattoppati e scappano rossi di vergogna."
    ],
    "perde": [
     "I rivali scambiano il covo di {A} per bucato e lo portano al fiume: la cesta salpa con la corrente."
    ],
    "ferito": [
     "{A} si tuffa in fondo alla cesta dritto sul puntaspilli: ginocchio trapunto come una coperta."
    ],
    "male": [
     "I rivali stendono la banda di {A} al filo come calzini: mentre si asciuga, l'oro se lo prendono loro."
    ]
   }
  },
  "Camino Spento": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il canyon è freddo, ma nel camino spento di {A} il vento non entra: si dorme accoccolati.",
     "Una civetta guarda giù dal camino di {A} e fa la guardia tutta la notte."
    ],
    "perde": [
     "Fa un freddo cane e il padrone di casa accende il camino: la banda di {A} schizza fuori fumante."
    ],
    "ferito": [
     "{A} si scalda col naso nella cenere: al mattino tossisce nuvolette come una locomotiva."
    ],
    "male": [
     "Lo spazzacamino trova la banda di {A} così nera di fuliggine che la assume: tetti tutto l'anno, niente oro."
    ]
   },
   "rivali": {
    "ok": [
     "{A} soffia cenere dal camino: i rivali diventano neri come carbone e scappano.",
     "I rivali sbirciano nel camino di {A}, nel nero non vedono niente e se ne vanno."
    ],
    "perde": [
     "I rivali trovano il camino perfetto per le castagne: fuoco acceso, e il covo di {A} va in fumo."
    ],
    "ferito": [
     "{A} si arrampica nella canna fumaria e resta a metà: gomiti grattugiati dai mattoni."
    ],
    "male": [
     "I rivali accendono il camino: {A} esce dal tetto come un tappo e atterra sul treno per l'Est."
    ]
   }
  },
  "Sotto il Ponticello": {
   "tag": "",
   "canyon": {
    "ok": [
     "Sotto il ponticello di {A} il vento non arriva: la banda dorme cullata dal ruscello.",
     "Il temporale passa di sopra, la banda di {A} resta sotto il ponticello con la coperta."
    ],
    "perde": [
     "Il ruscello in piena porta via coperte e cuscini: sotto il ponticello di {A} ora abitano le trote."
    ],
    "ferito": [
     "{A} si alza di scatto sotto il ponticello e la testa suona come una pentola."
    ],
    "male": [
     "Le rane del ruscello gracidano tanto che la banda di {A} parte per la città: della miniera non si parla."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali passano sul ponticello di {A} senza sentire un fiato e vanno avanti.",
     "{A} fa un verso da orco sotto il ponticello: i rivali scappano senza nemmeno guardare."
    ],
    "perde": [
     "I rivali pescano dal ponticello tutto il giorno coi piedi in casa di {A}: il covo è andato."
    ],
    "ferito": [
     "{A} striscia sotto il ponticello e incontra un granchio: naso preso in una morsa."
    ],
    "male": [
     "I rivali tirano su {A} con la canna da pesca, ridono e mettono in mostra la preda in città: che figura!"
    ]
   }
  },
  "Dietro il Giornale": {
   "tag": "",
   "canyon": {
    "ok": [
     "La notte è gelida, ma {A} si copre con le pagine del giornale e dorme come un nababbo.",
     "Fuori piove, ma il giornale di {A} fa da tettuccio: fino all'alba la banda non prende una goccia."
    ],
    "perde": [
     "Il vento sfoglia il giornale di {A} e ne porta le pagine da un capo all'altro del canyon."
    ],
    "ferito": [
     "Contro il freddo {A} si rimbocca la pagina sotto il mento: taglietto sul naso, piccolo e cattivo."
    ],
    "male": [
     "Dietro il giornale {A} trova un annuncio: «Cercasi assaggiatore di torte». La valigia è già fatta."
    ]
   },
   "rivali": {
    "ok": [
     "{A} tiene il giornale davanti al naso senza muovere un dito: i rivali non vedono nessuno e passano.",
     "I rivali chiedono l'ora, {A} sfoglia una pagina senza alzare gli occhi e loro se ne vanno."
    ],
    "perde": [
     "I rivali usano il giornale per incartare il pesce fritto: il nascondiglio di {A} va al mercato."
    ],
    "ferito": [
     "{A} sbircia da un buco nel giornale e un rivale soffia la polvere nell'occhio."
    ],
    "male": [
     "{A} legge dietro il giornale che i rivali hanno già preso l'oro: si torna in città a mani vuote."
    ]
   }
  },
  "Sgabuzzino": {
   "tag": "",
   "canyon": {
    "ok": [
     "Fuori urla il vento, ma nello sgabuzzino di {A} c'è posto tra le scope e si dorme caldi.",
     "Il canyon gela, ma nello sgabuzzino la banda di {A} sta stretta stretta e si scalda a vicenda."
    ],
    "perde": [
     "La padrona cerca secchi per le perdite del tetto e sfratta la banda di {A} dallo sgabuzzino."
    ],
    "ferito": [
     "{A} si volta nello sgabuzzino stretto e un manico di scopa centra il naso."
    ],
    "male": [
     "La padrona trova {A} nello sgabuzzino con la scopa in mano: ventidue stanze da pulire, prima dell'oro."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali aprono lo sgabuzzino di {A}, crolla una montagna di scope e scappano dal disordine.",
     "{A} esce con uno straccio in testa: i rivali credono a un fantasma e fuggono."
    ],
    "perde": [
     "I rivali chiudono a chiave lo sgabuzzino di {A} e si portano via la chiave: lì non si entra più."
    ],
    "ferito": [
     "{A} si acquatta tra le scope e un secchio piomba in testa come un elmo: orecchie che fischiano."
    ],
    "male": [
     "I rivali sprangano lo sgabuzzino e aprono la miniera con calma: {A} intanto ordina i secchi per colore."
    ]
   }
  }
 },
 "senza": {
  "arrivo": {
   "ok": [
    "{A} entra in città a piedi, piano piano, in mezzo alla strada. Sembra fatto apposta: tutti si spostano.",
    "Senza cavallo, {A} arriva sul carretto del fieno di un contadino. Scende, paga con un sorriso, bella figura.",
    "{A} entra in città a piedi fischiettando. Un cane si mette accanto al passo giusto: sembrano in due.",
    "{A} arriva in città a piedi e lega all'abbeveratoio un cavallo che non c'è. Nessuno osa chiedere niente."
   ],
   "ferito": [
    "{A} attraversa il deserto a piedi con gli stivali nuovi: entra in città camminando sui talloni.",
    "Senza cavallo, {A} scende al volo dal treno in corsa. Il treno era fermo, la caviglia no.",
    "{A} arriva in città a piedi e guarda le finestre, non la strada: trova il palo del barbiere. Naso a righe.",
    "{A} entra a piedi e spinge le porte del saloon con decisione. Le porte tornano indietro: mento blu."
   ]
  },
  "diligenza": {
   "ok": [
    "Passa la diligenza dell'oro e {A} è a piedi: alza il pollice. Il cocchiere fa salire, e regala un sacchetto.",
    "{A} non ha un cavallo: mette un cartello «Fermata» sulla strada. La diligenza si ferma. ¦ In perfetto orario.",
    "La diligenza dell'oro perde una ruota proprio davanti a {A}, che la riporta e riceve un sacchetto di grazie.",
    "{A}, a piedi, ferma la diligenza dell'oro e chiede l'ora. Il cocchiere cerca l'orologio, e il sacco resta lì."
   ],
   "ferito": [
    "{A} rincorre a piedi la diligenza dell'oro per sei miglia: la prende, ma le ginocchia non le sente più.",
    "La diligenza passa e {A} si aggrappa al baule sul retro. Il baule resta, le braccia sono più lunghe.",
    "{A} salta sulla diligenza da un albero. La diligenza era già passata: cactus nel sedere, uno per lato.",
    "{A} corre dietro alla diligenza a bocca aperta: mangia tutta la polvere e per giorni tossisce sabbia."
   ],
   "male": [
    "{A} insegue a piedi la diligenza sbagliata, quella del mare. All'arrivo fa caldo e c'è il gelato: si resta lì.",
    "La diligenza si ferma e il cocchiere offre a {A} un posto vuoto: destinazione, il più lontano possibile.",
    "{A} insegue a piedi la diligenza dell'oro e arriva alla stazione. C'è un treno, c'è lo sconto: addio miniera.",
    "{A} ferma la diligenza a mani alzate. Dentro c'è la zia: «Finalmente!». Si torna a casa con lei."
   ]
  },
  "saloon": {
   "ok": [
    "Rissa di torte al saloon: {A}, senza nessuno accanto, si siede sotto il pianoforte con un cucchiaio.",
    "{A} resta senza soldi al saloon e lava i piatti. Con tanto impegno che l'oste offre cena e bagno caldo.",
    "Al saloon tutti litigano a carte. {A} ordina un latte e lo beve lentissimo: tornano tutti a sedersi.",
    "Al saloon nessuno conosce {A}: serata tranquilla, zuppa calda, letto alle nove. Forma smagliante."
   ],
   "ferito": [
    "Rissa di torte al saloon: {A} non ha chi avvisa e la prende in piena faccia. Panna nell'orecchio per giorni.",
    "{A} gioca a carte contro il campione del saloon: perde gli stivali e torna a letto sui sassi.",
    "Al saloon {A} balla da un tavolo all'altro. Il terzo tavolo era un disegno: osso sacro indolenzito.",
    "Gara di fagioli piccanti al saloon: {A} arriva fino in fondo e ora parla facendo il fumo."
   ],
   "male": [
    "Al saloon {A} canta per pagare il conto. Chiedono il bis per tre settimane: la miniera può aspettare.",
    "Rissa di torte: {A} vola fuori dalla finestra e atterra nell'abbeveratoio. L'acqua è tiepida: basta così.",
    "Il conto del saloon è lungo due metri. {A} paga coi piatti da lavare: finisce tra quattordici mesi.",
    "Al saloon {A} si gioca a carte anche la mappa della miniera, e la perde. Il treno parte alle sei."
   ]
  },
  "sceriffo": {
   "ok": [
    "Lo sceriffo cerca {A} e mostra il manifesto. Il disegno è così brutto che cercano un cavallo.",
    "Lo sceriffo bussa e {A} apre in camicia da notte. «Mi scusi, torno domani». Domani è domenica.",
    "Lo sceriffo interroga {A}, che risponde a ogni domanda con un'altra domanda. Se ne va con il mal di testa.",
    "Lo sceriffo arriva da {A} con le manette, ma ha perso le chiavi. Le cercano insieme fino al tramonto."
   ],
   "ferito": [
    "Arriva lo sceriffo e {A} si nasconde nel camino. Lui si siede a chiacchierare: tosse nera e cenere ovunque.",
    "Lo sceriffo cerca {A}, che si finge una statua per tre ore. Se ne va, ma il braccio resta alzato.",
    "Lo sceriffo prova le manette a {A} «solo per la misura». Si aprono, ma il polso fa ancora «clic».",
    "{A} scappa dallo sceriffo dalla finestra del primo piano. Il fieno era dall'altra parte: passo da papera."
   ],
   "male": [
    "Lo sceriffo trova {A} e consegna un biglietto del treno: «Regalo della città». Ed è solo andata.",
    "Lo sceriffo chiede a {A} di posare per il manifesto nuovo. Tre mesi in posa, e intanto addio oro.",
    "Lo sceriffo sequestra gli stivali a {A}: li riavrà lasciando la miniera. Sono troppo comodi: affare fatto.",
    "Lo sceriffo fa a {A} una multa per ogni passo. Al settimo conviene prendere il treno."
   ]
  },
  "mezzogiorno": {
   "ok": [
    "A mezzogiorno {A} si presenta al duello senza niente in mano. Il forestiero pensa a un trucco e se ne va.",
    "Duello a mezzogiorno, e {A} non ha niente nel fodero. Fissa il rivale finché suona l'una: ora di pranzo.",
    "Al duello {A} mette la mano in tasca e la muove piano. Era il fazzoletto, ma l'altro è già sul treno.",
    "A mezzogiorno {A} chiede al duellante: «Ma noi due perché litighiamo?». Non se lo ricorda. Limonata."
   ],
   "ferito": [
    "Al duello {A} non ha un arnese e resta a guardare il rivale contro sole: ora vede solo macchie verdi.",
    "A mezzogiorno {A}, a mani vuote, si butta a terra prima del via. A terra c'era un sasso: dente scheggiato.",
    "Senza niente in mano, {A} vince il duello di sguardi. Ma l'occhio sinistro da allora fa l'occhiolino.",
    "{A} finge di estrarre qualcosa al duello, così in fretta che la spalla fa «crac»: braccio al collo."
   ],
   "male": [
    "Al duello {A} non ha niente da estrarre. Arretra, arretra, arretra: «splash». Abbeveratoio, e fine dei sogni.",
    "Al duello {A} si presenta a mani vuote e il rivale si commuove: regala un biglietto del treno per tornare a casa.",
    "Senza un arnese, {A} propone di decidere il duello a testa o croce. Croce: valigia e primo treno.",
    "Il duello è a mezzogiorno, {A} non ha niente e si nasconde nella carrozza postale. Che parte. ¦ Per il Canada."
   ]
  },
  "miniera": {
   "ok": [
    "In miniera {A} non ha attrezzi: si appoggia alla parete per pensare. La parete cede: una pepita.",
    "La galleria è franata e {A} sposta i sassi a mano, uno alla volta, cantando. A sera si passa.",
    "Buio in miniera: {A}, senza niente in mano, segue un pipistrello che sa la strada. E trova anche l'oro.",
    "Il carrello della miniera è bloccato e {A} non ha attrezzi: ci si siede sopra. Parte da solo, in discesa."
   ],
   "ferito": [
    "{A} scava in miniera con le unghie. Trova una pepita piccola così e dieci dita grandi così.",
    "Al buio, in miniera, {A} cerca l'uscita con la fronte. La trova al quarto tentativo: bozzo in rilievo.",
    "Senza attrezzi, {A} soffia sulla polvere d'oro per vederla meglio. L'oro vola, gli occhi piangono per giorni.",
    "Il carrello della miniera non frena: {A} frena coi piedi. Suole fumanti e passi piccolissimi."
   ],
   "male": [
    "In miniera, senza attrezzi, {A} scava dalla parte sbagliata e sbuca alla stazione. Tanto vale partire.",
    "{A} passa un giorno in miniera a mani vuote, esce, vede il sole e decide: mai più sottoterra. Vende il posto.",
    "Il carrello della miniera porta {A} fuori, giù per la collina e dentro l'abbeveratoio. Il segno è chiaro.",
    "{A} trova in miniera solo una sorgente d'acqua calda. Ci si immerge, e dell'oro non parla più."
   ]
  },
  "canyon": {
   "ok": [
    "Notte gelida nel canyon, niente covo: {A} dorme in mezzo a una mandria di mucche. Caldo, e latte al mattino.",
    "Notte all'aperto nel canyon: i coyote ululano e {A} fa la seconda voce. Viene fuori un bel coro.",
    "Senza covo, {A} dorme sotto le stelle e ne conta trecento. Il temporale passa di fianco, per rispetto.",
    "Notte nel canyon senza un tetto: {A} bussa a una fattoria e dice «buonasera». Zuppa e divano."
   ],
   "ferito": [
    "{A} dorme all'aperto nel canyon, con la testa su un sasso morbido. Era un porcospino: guancia a puntini.",
    "Notte nel canyon senza covo: piove solo su {A}. Raffreddore, e starnuti che fanno l'eco.",
    "Nel canyon {A} dorme accanto al fuoco, un po' troppo: al mattino gli stivali sono sandali.",
    "Senza un covo, {A} dorme in piedi contro una roccia. Al mattino la schiena ha la forma del canyon."
   ],
   "male": [
    "Senza un tetto nel canyon, {A} segue una lucina: è la stazione. Sala d'aspetto calda, treno in arrivo.",
    "Senza covo, {A} passa la notte nel canyon coi pastori. Pecore, formaggio, tramonti: dell'oro non importa più.",
    "Il temporale nel canyon porta {A} giù per il torrente fino all'abbeveratoio del paese. Capita l'antifona.",
    "Al gelo del canyon {A} promette: «Se arrivo a domani torno da mamma». Arriva. Le promesse sono promesse."
   ]
  },
  "rivali": {
   "ok": [
    "La banda rivale cerca il covo di {A}, che non ce l'ha. Perquisiscono la prateria: è molto grande.",
    "La banda rivale circonda {A}, che sta all'aperto e chiede: «Cercate me? È andato di là». Ringraziano.",
    "Senza un covo, {A} si siede al bivacco dei rivali col cappello basso. Passano pure i fagioli.",
    "I rivali chiedono a {A} dov'è il covo. «Magari l'avessi». Si commuovono e lasciano una coperta."
   ],
   "ferito": [
    "La banda rivale arriva e {A}, senza covo, si infila in un cespuglio. Di rovi: graffi in ordine alfabetico.",
    "I rivali inseguono {A} per tutta la prateria. Si stancano prima loro, ma quel fiatone si sente ancora.",
    "Per sfuggire ai rivali {A} resta tre ore nello stagno con una canna in bocca: dita a prugna e una rana amica.",
    "I rivali cercano {A}, che si nasconde tra le api. Le api collaborano, ma chiedono un prezzo sul naso."
   ],
   "male": [
    "Senza covo, {A} chiede ospitalità proprio alla banda rivale. L'accompagnano al treno, con i panini.",
    "La banda rivale trova {A} all'aperto e tira a sorte: abbeveratoio. Un tuffo solo, ma convincente.",
    "I rivali inseguono {A} fino al confine della contea. Di là c'è un bel paese col mercato: perché tornare?",
    "Senza un covo dove scappare, {A} si arrende ai rivali e a carte perde anche il posto in miniera."
   ]
  }
 },
 "finale": {
  "alba": [
   "In città resta solo la banda di {A}: lo sceriffo consegna le chiavi della miniera. ¦ Pesano come l'oro.",
   "Le altre bande partono col treno. {A} saluta col fazzoletto e va ad aprire la miniera d'oro: finalmente!",
   "{A} pianta un cartello davanti alla miniera d'oro: «Occupato». Non resta più nessuno a cui dire il contrario.",
   "Il notaio chiede: «Qualcun altro vuole la miniera?». Silenzio, un cespuglio che rotola. Firma {A}.",
   "{A} dà il primo colpo alla parete e viene giù una pepita grande come un cavallo. La miniera è conquistata!",
   "Tutte le bande hanno mollato: {A} entra in miniera con la lampada, e la montagna comincia a luccicare.",
   "La miniera d'oro va a {A}, che offre fagioli a tutta la città. ¦ Il cucchiaio, ovvio, è d'oro.",
   "La banda di {A} è l'ultima rimasta: sulla mappa la miniera cambia nome, e in città cambia l'umore."
  ],
  "elicottero": [
   "Alla miniera arrivano in due, ma la porta è stretta: passa {A}. {B} tiene il posto fuori.",
   "Nella miniera c'è una sedia sola per chi comanda, e tocca a {A}. A {B} va lo sgabello, con vista sull'oro.",
   "Il notaio ha una penna sola e la dà a {A}, che firma. {B} asciuga l'inchiostro, con eleganza.",
   "La miniera si decide a testa o croce: testa, vince {A}. A {B} resta la monetina."
  ]
 },
 "eventi": {
  "incontro": {
   "intro": [
    "Le bande di {A} e {B} si accampano nello stesso canyon. Un fuoco solo, una pentola sola, tanti sguardi.",
    "{B} compare al bivacco di {A} «per scaldarsi le mani». Le mani girano parecchio.",
    "{A} e {B} si incontrano sul ponte stretto: non si passa in due. Nessuno torna, si tratta.",
    "{B} chiede a {A} un po' di sale per i fagioli. Intanto conta con gli occhi tutto il resto.",
    "Temporale: {A} e {B} si riparano sotto la stessa roccia. È lunga la notte, e {B} si annoia facilmente.",
    "{B} propone a {A} una partita a carte accanto al fuoco. In palio, dice, «quello che capita».",
    "{A} trova {B} che ammira le sue cose con le mani dietro la schiena. Per ora dietro la schiena.",
    "Alla fonte arrivano insieme {A} e {B}. C'è acqua per tutti, ma si guardano come se fosse oro."
   ],
   "ruba": {
    "cavallo": [
     "{B} offre una carota. Chi portava {A} in giro per la prateria la segue senza voltarsi.",
     "{A} perde a carte contro {B}, e in palio c'era proprio quello che cavalca. Si torna a piedi.",
     "{B} chiede a {A} un giro di prova «solo fino a quel sasso». Il sasso si allontana, e {B} pure.",
     "{A} dorme e {B} parte in sella «per non svegliare nessuno». ¦ Gentilissimo pensiero."
    ],
    "socio": [
     "{B} promette al socio di {A} ferie pagate e fagioli senza bruciato. Cambia banda in un minuto.",
     "{B} ride a tutte le battute che {A} interrompe sempre. Il socio cambia bivacco.",
     "{B} vince a braccio di ferro e il socio di {A} resta a bocca aperta. Poi fa le valigie.",
     "{B} suona l'armonica così bene che il socio di {A} resta ad ascoltare. ¦ E ci resta proprio."
    ],
    "ferro": [
     "«Me lo presti un minuto?» chiede {B}. {A} dice di sì. È il minuto più lungo del West.",
     "{A} lascia il ferro del mestiere accanto al fuoco. Al mattino c'è il fuoco, e {B} fischietta lontano.",
     "{B} scommette con {A} che quel coyote si volta. Si volta: il ferro del mestiere passa di mano.",
     "{B} scambia il ferro di {A} con una «pepita rarissima». È un sasso dipinto, e nemmeno bene."
    ],
    "covo": [
     "{A} va a prendere l'acqua e quando torna trova {B} nel covo, in pantofole: «Prego, si accomodi».",
     "{A} disegna a {B} la strada per il covo. {B} ci arriva in un lampo e cambia la serratura.",
     "{B} si offre di dare una pulita al covo di {A}. Pulisce benissimo, e ci appende il proprio cappello.",
     "{A} si gioca il covo a dadi e lo perde. {B} chiede solo dove sta la legna."
    ]
   },
   "guai": {
    "cavallo": [
     "Il socio di {A} toglie le briglie «per far prendere un po' d'aria». Se la prende {B}, al galoppo.",
     "Il socio di {A} scambia il mezzo di trasporto con {B} per un cappello. ¦ Gli sta benissimo."
    ],
    "socio": [
     "Il socio di {A} accompagna {B} al suo bivacco per cortesia. Lì fanno lo stufato: resta lì.",
     "{B} chiede un'informazione al socio di {A}. Tre ore di chiacchiere dopo, sono nella stessa banda."
    ],
    "ferro": [
     "Il socio di {A} regala a {B} il ferro del mestiere, col fiocco, per fare bella figura.",
     "Il socio di {A} presta il ferro a {B} e si fa fare la ricevuta. Firmata: «Grazie mille»."
    ],
    "covo": [
     "Il socio di {A} dice a {B}: «Fate come a casa vostra». {B} prende le frasi alla lettera.",
     "Il socio di {A} affitta il covo a {B} per tutta la stagione. In anticipo, e ha già speso tutto."
    ]
   },
   "difende": {
    "socio": [
     "{B} allunga la mano sulle cose di {A}, ma il socio fa «ehm ehm». {B} si ricorda di avere i fagioli sul fuoco.",
     "Il socio di {A} attacca a {B} il racconto della sua infanzia. Alla prima dentizione {B} scappa.",
     "{B} offre una torta al socio di {A} perché guardi altrove. Lui mangia la torta, e guarda benissimo.",
     "Il socio di {A} fa la guardia al sacco. {B} ci gira intorno due volte, poi augura la buonanotte."
    ],
    "ferro": [
     "{B} si avvicina alle cose di {A}, che lucida il ferro del mestiere senza dire niente. {B} saluta e va.",
     "{A} dorme col ferro del mestiere sotto il cappello. {B} vede la forma del cappello e torna a letto.",
     "{B} chiede a {A} a che cosa serve quel ferro. «Dipende da chi lo chiede». {B} non chiede altro.",
     "{B} ci prova, ma {A} fa cadere il ferro del mestiere: gran fracasso, bivacco sveglio, buonanotte."
    ],
    "fortuna": [
     "{B} allunga la mano al buio nel sacco di {A} e trova un porcospino. ¦ Era lì in affitto.",
     "Mentre {B} sceglie che cosa prendere a {A}, un coyote ulula vicinissimo. {B} dorme sull'albero.",
     "{B} porta via di corsa il sacco di {A}. Quello dei calzini da lavare.",
     "{B} striscia verso le cose di {A} e starnutisce. Risponde l'eco, sei volte: si svegliano tutti."
    ]
   },
   "allea": [
    "{A} ha i fagioli, {B} ha la pentola. La cena finisce in un patto: per un po' ci si dà una mano.",
    "{A} e {B} scoprono di essere sullo stesso manifesto, da due lati diversi. Tanto vale fare squadra.",
    "«Tu guardi a est, io a ovest», dice {A}. {B} stringe la mano, e per un po' le bande fanno pace.",
    "{A} e {B} cantano la stessa canzone, in due tonalità diverse. I coyote votano: insieme rendono meglio.",
    "{B} toglie una spina dallo stivale di {A}. Nel West certe cose non si dimenticano: tregua.",
    "Fuori piove e la coperta è una: {A} e {B} ne tirano metà per uno e smettono di litigare."
   ]
  },
  "duello": {
   "intro": [
    "Restano due bande e una miniera. {A} sta a un capo della strada, {B} all'altro. In mezzo, un cane che dorme.",
    "L'orologio della piazza segna mezzogiorno meno uno. {A} e {B} si guardano. Una finestra si chiude, poi tutte.",
    "Il notaio della miniera ha una firma da raccogliere: chi arriva davanti all'ingresso, {A} o {B}?",
    "In città non c'è più nessuna banda, tranne quelle di {A} e {B}. Il pianista smette di suonare.",
    "La miniera è in cima alla collina. {A} parte da destra, {B} da sinistra: la strada è una sola.",
    "«Questa miniera è troppo piccola per due», dice {A}. {B} è d'accordo. ¦ Almeno su questo."
   ],
   "corsa": {
    "con": [
     "{A} parte in sella verso la miniera e prende la scorciatoia. {B} vede solo la polvere.",
     "Chi porta in giro {A} conosce la strada della miniera a memoria. {B} chiede indicazioni a un avvoltoio.",
     "{A} arriva alla miniera al trotto e trova parcheggio davanti. {B} sta ancora cercando la staffa.",
     "{B} si ferma ad abbeverarsi. {A} passa in sella salutando col cappello: la collina è vicina.",
     "{A} dice una parola all'orecchio giusto e si parte di scatto. {B} resta con una frase a metà."
    ],
    "senza": [
     "{A} non ha niente da sellare: prende la collina a piedi, tagliando per i campi. {B} fa tutte le curve.",
     "{A} corre a piedi verso la miniera e i bambini fanno il tifo. {B} si ferma a salutare: grave errore.",
     "{A} si arrampica a piedi tra le rocce, dove {B} con le briglie in mano non passa.",
     "{A} sale su un carretto di zucche diretto alla collina. {B} supera il carretto, ma sbaglia bivio."
    ]
   },
   "scaletta": {
    "prima": {
     "con": [
      "Davanti alla miniera {A} appoggia la mano sul ferro del mestiere. {B} guarda, ci pensa e si toglie il cappello.",
      "La porta della miniera è bloccata: {A} usa il ferro del mestiere e si apre. {B} può solo tenere la lampada.",
      "{A} fa roteare il ferro del mestiere e lo riprende al volo. A {B} cade il suo su un piede: miniera assegnata.",
      "{B} arriva all'ingresso quando {A} ha già lavorato di ferro: sulla porta c'è inciso «Occupato»."
     ],
     "senza": [
      "{A} non ha niente in mano e lo mostra. {B} non sa come si sfida una stretta di mano: si arrende.",
      "{A} entra in miniera e si siede sulla prima pepita. {B} arriva e chiede se è libero lì accanto. No.",
      "{A} arriva davanti alla miniera e fissa {B} senza dire niente, per undici minuti. {B} doveva andare in bagno.",
      "«Senza ferro?» chiede {B}. «Senza paura», risponde {A}. Il notaio, commosso, fa firmare."
     ]
    },
    "dopo": {
     "con": [
      "{B} è davanti alla miniera, ma la porta non si apre. {A} arriva col ferro giusto, la sblocca ed entra.",
      "{B} ha un piede in miniera e si gira per la foto. {A}, col ferro in mano, entra dall'altro lato.",
      "{B} estrae il suo ferro, ma sbaglia tasca: è una spazzola. {A} non sbaglia, e la miniera ha un nome.",
      "{B} arriva alla miniera e trova una frana. {A} la sgombra col ferro del mestiere e, già che c'è, passa."
     ],
     "senza": [
      "{B} arriva alla miniera e fa un lungo discorso di vittoria. A pagina tre {A} firma dal notaio.",
      "{B} è davanti all'ingresso, ma ha paura del buio. {A} entra canticchiando: miniera assegnata.",
      "{B} chiede al notaio se si può pagare a rate. Intanto {A} prende la penna e firma.",
      "{B} lega il cavallo, lo saluta, torna a salutarlo. {A} non ha niente da legare: è già in miniera."
     ]
    }
   },
   "fine": [
    "La miniera è di {A}! {B} fa ciao dal treno, col naso contro il vetro e un sacchetto di fagioli.",
    "{A} esce dalla miniera con le tasche che luccicano. {B} sguazza nell'abbeveratoio e chiede il sapone.",
    "Il manifesto nuovo dice «{A}: ricchezza immensa». Sotto, in piccolo, {B} saluta.",
    "{A} accende la lampada e la miniera brilla. {B} compra una sedia a dondolo e guarda da lontano: bella luce.",
    "In città suonano le campane per {A}. {B} suona pure, il campanaccio della mucca: in fondo è una festa.",
    "{A} mette alla miniera un cartello col proprio nome. {B} regge la scala. ¦ E corregge l'accento."
   ]
  }
 }
};
window.SG_ASTA_MONDI = window.SG_ASTA_MONDI || {};
window.SG_ASTA_MONDI.farwest = {
 "id": "farwest",
 "nome": "Guerra tra Bande nel Far West",
 "icona": "🤠",
 "posti": [
  "cavallo",
  "socio",
  "ferro",
  "covo"
 ],
 "emergenze": {
  "arrivo": {
   "posto": "cavallo",
   "nome": "L'arrivo in città",
   "e": "🌵"
  },
  "diligenza": {
   "posto": "cavallo",
   "nome": "L'assalto alla diligenza",
   "e": "💰"
  },
  "saloon": {
   "posto": "socio",
   "nome": "La serata al saloon",
   "e": "🎹"
  },
  "sceriffo": {
   "posto": "socio",
   "nome": "Arriva lo sceriffo",
   "e": "⭐"
  },
  "mezzogiorno": {
   "posto": "ferro",
   "nome": "Il duello a mezzogiorno",
   "e": "🕛"
  },
  "miniera": {
   "posto": "ferro",
   "nome": "Dentro la miniera",
   "e": "⛏️"
  },
  "canyon": {
   "posto": "covo",
   "nome": "La notte nel canyon",
   "e": "🌙"
  },
  "rivali": {
   "posto": "covo",
   "nome": "La banda rivale ha trovato il covo",
   "e": "🔎"
  }
 },
 "primo": [
  "arrivo"
 ],
 "notte": [
  "saloon",
  "canyon",
  "rivali"
 ],
 "giorno": [
  "diligenza",
  "sceriffo",
  "mezzogiorno",
  "miniera"
 ],
 "diNotte": false,
 "pesante": "",
 "cura": "saloon",
 "inc": {
  "arma": "ferro",
  "comp": "socio"
 },
 "duello": {
  "tipo": "sfida",
  "nome": "Faccia a faccia",
  "e": "🎯",
  "corsa": "cavallo",
  "scaletta": "ferro"
 },
 "testi": {
  "fasi": [
   "Giorno 1",
   "Giorno 2",
   "Giorno 4",
   "Giorno 6",
   "Giorno 9",
   "Giorno 13",
   "Giorno 18",
   "Giorno 24",
   "Giorno 30",
   "Giorno 40"
  ],
  "fasiDuello": "La resa dei conti",
  "faseIcona": "🤠",
  "posto": {
   "cavallo": "🐎 Cavallo",
   "socio": "🤠 Socio",
   "ferro": "🎯 Ferro",
   "covo": "🏚️ Covo"
  },
  "spiega": {
   "arrivo": "Si entra in città e tutti guardano: tocca ai cavalli.",
   "diligenza": "Passa la diligenza dell'oro: tocca ai cavalli.",
   "saloon": "Serata agitata al saloon: tocca ai soci.",
   "sceriffo": "Lo sceriffo fa domande: tocca ai soci.",
   "mezzogiorno": "Duello in mezzo alla strada: tocca ai ferri del mestiere.",
   "miniera": "Si scende in miniera: tocca ai ferri del mestiere.",
   "canyon": "Notte fredda nel canyon: tocca ai covi.",
   "rivali": "Una banda rivale ha trovato i covi: reggeranno?",
   "sfida": "Due bande e una miniera sola: decidono il cavallo e il ferro del mestiere."
  },
  "ok": "✅ {n} se la cava",
  "cura": "💚 {n} torna in forma",
  "male": "🛁 {n} lascia la corsa all'oro",
  "ferito": "🤕 Un acciacco per {n}",
  "scappa": "👋 Il socio se ne va",
  "perde": {
   "cavallo": "❌ {n} senza cavallo",
   "socio": "❌ {n} senza socio",
   "ferro": "❌ {n} senza il ferro del mestiere",
   "covo": "❌ {n} senza covo"
  },
  "fuori": "🛁",
  "feritoIcona": "🤕",
  "vivi": [
   "🤠",
   "in corsa"
  ],
  "alba": "⛏️ La miniera ha un padrone",
  "vince": "🏆 La miniera è di {n}!",
  "att": "👀 Si fa notare: ",
  "coppia": "🤝 Ci si dà una mano: con ",
  "incontro": "🔥 Due bande, un bivacco",
  "allea": "🤝 Per un po' le bande fanno pace",
  "sale": "⛏️ {n} si prende la miniera",
  "senza": {
   "cavallo": "Senza cavallo",
   "ferro": "Senza ferro"
  },
  "classifica": {
   "vince": "⛏️ Miniera conquistata",
   "terra": "🥈 A un passo dall'oro",
   "fuori": "🛁 Rinuncia all'oro · "
  },
  "chi": "⛏️ Di chi è la miniera?",
  "aCheSiamo": "🤠 Il Far West: di chi è la miniera?",
  "maledetta": "attira lo sceriffo"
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
    "cavallo": 1.544,
    "socio": 0.772,
    "ferro": 0.82,
    "covo": 1.104
   },
   "medi": {
    "cavallo": 1.24,
    "socio": 0.896,
    "ferro": 0.843,
    "covo": 1.26
   },
   "tanti": {
    "cavallo": 1.378,
    "socio": 0.834,
    "ferro": 0.974,
    "covo": 1.055
   }
  },
  "fasi": 10,
  "eventi": {
   "incontro": 0.34,
   "incDa": 2,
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
window.SG_ASTA_MONDI.farwest.frasi = window.SG_ASTA_FARWEST;
