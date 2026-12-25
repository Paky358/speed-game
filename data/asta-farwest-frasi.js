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
  "Locomotiva a Vapore": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "La locomotiva di {A} entra sulla via principale fischiando: in città non si parla d'altro.",
     "La locomotiva si ferma davanti al saloon e scalda l'acqua per il tè di tutta la via. Grande {A}."
    ],
    "perde": [
     "La locomotiva di {A} entra in città senza binari e sprofonda nel fango fino al camino: lì rimane."
    ],
    "ferito": [
     "{A} tira il fischio della locomotiva per salutare la città e si ritrova con le orecchie che ronzano."
    ]
   },
   "diligenza": {
    "ok": [
     "La locomotiva di {A} fischia: il cocchiere si scansa così in fretta che perde un sacchetto d'oro.",
     "La locomotiva di {A} si mette di traverso sulla strada: la diligenza, per passare, paga in oro."
    ],
    "perde": [
     "La locomotiva di {A} finisce la carbonella in mezzo al deserto e diventa casa di una famiglia di gufi."
    ],
    "ferito": [
     "La locomotiva sbuffa accanto alla diligenza e {A} resta con la faccia nera di fuliggine."
    ],
    "male": [
     "La locomotiva di {A} non sa curvare e va dritta fino all'oceano. Lì si resta: niente miniera."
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
  "Mongolfiera": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "La mongolfiera di {A} scende in piazza tra le bandierine: tutta la città col naso all'insù.",
     "Dalla mongolfiera {A} lancia caramelle sulla via principale. I bambini sono già dalla sua parte."
    ],
    "perde": [
     "La mongolfiera di {A} si impiglia sul campanile e resta lì: ora è il nuovo orologio della città."
    ],
    "ferito": [
     "La mongolfiera atterra un po' forte, il cesto rimbalza e a {A} scricchiolano le ginocchia."
    ]
   },
   "diligenza": {
    "ok": [
     "Dalla mongolfiera {A} cala una canna da pesca e tira su il sacco dalla diligenza in corsa.",
     "L'ombra della mongolfiera copre la strada: il cocchiere va a dormire e {A} guida la diligenza per un tratto."
    ],
    "perde": [
     "Per scendere sulla diligenza {A} butta via zavorra e poi salta: la mongolfiera se ne va in cielo."
    ],
    "ferito": [
     "La mongolfiera scende a strappi sulla diligenza e {A} rimbalza sul tetto: lividi a puntini."
    ],
    "male": [
     "Un vento porta la mongolfiera di {A} su un'isola bellissima: la banda ci resta, e addio miniera."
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
  "Struzzo da Corsa": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Lo struzzo di {A} attraversa la città a falcate: i cani del paese restano a bocca aperta.",
     "Dallo struzzo di {A}, altissimo, si saluta chi sta al primo piano. Il sindaco risponde dalla finestra."
    ],
    "perde": [
     "Lo struzzo di {A} ficca la testa in un buco della piazza e decide di abitarci."
    ],
    "ferito": [
     "Lo struzzo inchioda davanti allo specchio del sarto e {A} vola tra i manichini: spalla ammaccata."
    ]
   },
   "diligenza": {
    "ok": [
     "Lo struzzo di {A} raggiunge la diligenza, infila il collo nel finestrino e tira fuori il sacco.",
     "Il cocchiere scommette che lo struzzo di {A} è un pollo gigante. Perde, e paga la banda."
    ],
    "perde": [
     "Lo struzzo di {A} scambia il sacco d'oro per un uovo, ci si siede sopra e non si alza più."
    ],
    "ferito": [
     "Lo struzzo curva di colpo dietro la diligenza e {A} prosegue dritto nei rovi: spine nei calzoni."
    ],
    "male": [
     "Lo struzzo si spaventa e corre fino a Panama con {A} in groppa. La miniera è troppo lontana."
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
  "Lama delle Ande": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città sul lama, che sorride a tutti con i denti di sotto: un successo.",
     "Il lama di {A} trotta in piazza con le ciglia lunghe e le signore gli portano sciarpe in regalo."
    ],
    "perde": [
     "Il lama di {A} sente l'odore della montagna e parte a piedi per le Ande. Buon viaggio."
    ],
    "ferito": [
     "Il lama di {A} sputa controvento in piazza, e il vento restituisce la cortesia: un occhio rosso per giorni."
    ]
   },
   "diligenza": {
    "ok": [
     "Il lama di {A} sputa sui finestrini: il cocchiere scende a pulire e il sacco resta incustodito.",
     "I passeggeri non hanno mai visto un lama: fermano la diligenza e pagano {A} un dollaro a carezza."
    ],
    "perde": [
     "Sulla diligenza viaggia un pastore: il lama di {A} lo riconosce e sale in carrozza con lui."
    ],
    "ferito": [
     "Il lama frena in salita e {A} scivola giù dal collo: ghiaia nelle ginocchia."
    ],
    "male": [
     "Il lama di {A} si offende col cocchiere e scappa in montagna con la banda addosso: oro addio."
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
  "Bicicletta col Ruotone": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "{A} entra in città sul ruotone, alto tre metri e col campanello: tutti corrono alle finestre.",
     "Sul ruotone {A} fa il giro della fontana senza mani e il barbiere chiede una dimostrazione."
    ],
    "perde": [
     "Il ruotone di {A} va dritto nel ruscello e la corrente se lo porta. ¦ Era ora di camminare."
    ],
    "ferito": [
     "Il ruotone prende un sasso in piazza e {A} finisce a testa in giù nella cesta delle mele."
    ]
   },
   "diligenza": {
    "ok": [
     "In discesa il ruotone di {A} raggiunge la diligenza e la banda salta a bordo col sacco.",
     "Il ruotone di {A} gira in tondo davanti ai cavalli, che si fermano incantati: il cocchiere paga lo spettacolo."
    ],
    "perde": [
     "Il ruotone di {A} finisce sotto la diligenza e ne esce piatto come una frittella."
    ],
    "ferito": [
     "Il ruotone non ha freni, la diligenza invece sì: {A} atterra di schiena sul baule."
    ],
    "male": [
     "Il ruotone non si ferma più in discesa: {A} finisce in un'altra contea e saluta la miniera."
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
  "Carretto del Lattaio": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il carretto del lattaio di {A} entra suonando il campanello: in città credono che sia la colazione.",
     "Dal carretto {A} distribuisce latte fresco alle finestre: la città offre subito biscotti."
    ],
    "perde": [
     "Il lattaio vero aspetta in piazza, riprende il carretto e saluta {A} con una bottiglia in regalo."
    ],
    "ferito": [
     "Il carretto del lattaio si impenna su un sasso in piazza: {A} finisce con la testa nel secchio."
    ]
   },
   "diligenza": {
    "ok": [
     "Il carretto di {A} rovescia il latte sulla strada: la diligenza slitta e si ferma col sacco in bella vista.",
     "Il carretto di {A} accosta la diligenza: il cocchiere ha sete e dà il sacco per due bottiglie."
    ],
    "perde": [
     "Una buca dopo l'altra, il carretto del lattaio perde ruote e bottiglie: {A} torna a piedi fischiettando."
    ],
    "ferito": [
     "Il carretto sobbalza dietro la diligenza e le bottiglie tamburellano sulla testa di {A}."
    ],
    "male": [
     "Il carretto arriva dopo la diligenza, ma in tempo per le consegne. {A} fa carriera nel latte."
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
  "Monociclo": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "{A} entra in città sul monociclo lanciando in aria tre mele: pioggia di applausi dalle finestre.",
     "Il monociclo di {A} percorre la via in perfetto equilibrio. Il sindaco batte il piede a tempo."
    ],
    "perde": [
     "Il monociclo scappa di sotto a {A}, imbocca la discesa e sparisce nel burrone. Si va a piedi."
    ],
    "ferito": [
     "Il monociclo pianta la ruota in una buca e {A} atterra di sedere sulla via principale."
    ]
   },
   "diligenza": {
    "ok": [
     "{A} pedala sul monociclo fino alla diligenza e, in equilibrio, stacca il sacco dal tetto.",
     "I passeggeri fermano la diligenza per vedere {A} sul monociclo e lanciano monete d'oro."
    ],
    "perde": [
     "Il monociclo si infila tra le ruote della diligenza e diventa un cerchio storto: {A} ci fa un portafiori."
    ],
    "ferito": [
     "Il monociclo sbanda sulla ghiaia e {A} fa una capriola dentro un cespuglio di spine."
    ],
    "male": [
     "In monociclo {A} segue la diligenza per dieci miglia: gambe di gelatina, va a letto e lascia la miniera."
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
  "Maiale da Corsa": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il maiale da corsa di {A} attraversa la città con la coccarda: i bambini lo seguono in corteo.",
     "Il maiale di {A} entra di volata, inchioda al banco delle torte e vince il premio della fiera."
    ],
    "perde": [
     "Il maiale da corsa di {A} trova la pozza più bella del West e decide di starci."
    ],
    "ferito": [
     "Il maiale parte verso il fango della piazza e {A} ci finisce dentro fino ai gomiti."
    ]
   },
   "diligenza": {
    "ok": [
     "Il maiale di {A} passa sotto i cavalli, che si impennano: dal tetto della diligenza cade il sacco.",
     "Il maiale di {A} grugnisce sotto il sedile del cocchiere: lui salta dallo spavento, il sacco pure."
    ],
    "perde": [
     "Il maiale di {A} salta in braccio a una signora della diligenza, che lo coccola fino a Boston."
    ],
    "ferito": [
     "Il maiale sterza verso un cespuglio di ortiche e {A} si gratta per tutta la strada."
    ],
    "male": [
     "Il maiale vince le corse in ogni fiera: {A} gira con lui e la miniera la lascia agli altri."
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
  "Carrello della Miniera": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il carrello di {A} scende la via principale sferragliando: la città esce tutta a vedere chi arriva.",
     "{A} entra in città sul carrello spingendosi col badile: tutti credono che arrivi un carico d'oro."
    ],
    "perde": [
     "La compagnia mineraria ricarica il carrello sul treno: {A} fa appena in tempo a saltare giù."
    ],
    "ferito": [
     "Il carrello prende velocità in discesa e si ferma contro l'abbeveratoio: ginocchia blu per {A}."
    ]
   },
   "diligenza": {
    "ok": [
     "Il carrello di {A} scende dalla collina e taglia la strada: la diligenza frena e perde un sacchetto.",
     "Il carrello si aggancia al retro della diligenza: {A} viaggia gratis e nel frattempo svuota il baule."
    ],
    "perde": [
     "Il carrello deraglia dietro la diligenza e va in mille pezzi di ferro. {A} si scuote la polvere."
    ],
    "ferito": [
     "Il carrello fa un salto su un sasso e {A} resta col sedere nel secchio di ferro."
    ],
    "male": [
     "Il carrello imbocca il tunnel sbagliato: {A} sbuca in un altro Stato e della miniera non parla più."
    ]
   }
  },
  "Zattera": {
   "tag": "",
   "arrivo": {
    "ok": [
     "La zattera di {A} arriva in città sul ruscello dietro le botteghe: un ingresso in barca mai visto.",
     "Un mulo tira per la via la zattera di {A}, quattro tronchi e una vela: la città chiede dov'è il mare."
    ],
    "perde": [
     "La zattera di {A} si incaglia in mezzo alla via e il falegname ne fa il suo balcone."
    ],
    "ferito": [
     "La zattera passa sotto il ponte, l'albero della vela no: bernoccolo sulla fronte di {A}."
    ]
   },
   "diligenza": {
    "ok": [
     "La diligenza resta impantanata nel guado: {A} si accosta in zattera e alleggerisce il baule.",
     "La zattera galleggia davanti al guado: la diligenza paga il passaggio in oro a {A}."
    ],
    "perde": [
     "La corrente si porta la zattera giù per le rapide: {A} fa appena in tempo a saltare a riva."
    ],
    "ferito": [
     "La zattera si scontra con la diligenza nel guado e {A} beve mezzo fiume: singhiozzo."
    ],
    "male": [
     "La corrente porta la zattera di {A} fino al mare: la banda ora va a pesca. Niente oro."
    ]
   }
  },
  "Renna": {
   "tag": "",
   "arrivo": {
    "ok": [
     "La renna di {A} entra con le corna piene di campanelli: i bambini pensano che sia già Natale.",
     "{A} entra in città sulla renna e il barbiere appende i cappelli dei clienti alle corna."
    ],
    "perde": [
     "La renna di {A} trova il caldo insopportabile e torna al Nord col primo carro."
    ],
    "ferito": [
     "La renna si incastra con le corna nell'arco della via e {A} scivola giù di schiena."
    ]
   },
   "diligenza": {
    "ok": [
     "La renna aggancia con le corna il sacco sul tetto della diligenza e lo porge a {A}.",
     "Le corna della renna di {A} incantano i cavalli: tutti fermi, e il cocchiere paga per toccarle."
    ],
    "perde": [
     "Sulla diligenza è dipinto un cervo: la renna di {A} se ne innamora e la segue fino al deposito."
    ],
    "ferito": [
     "La renna ha troppo caldo e si butta a terra: {A} rotola nella sabbia rovente e si scotta il sedere."
    ],
    "male": [
     "La renna parte verso il freddo e porta {A} fino in Canada. La miniera è troppo lontana."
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
  "Tartaruga": {
   "tag": "",
   "arrivo": {
    "ok": [
     "La tartaruga di {A} impiega un'ora per la via principale: la città la accompagna passo passo, tifando.",
     "La tartaruga di {A} avanza così piano che il sindaco ha il tempo di preparare un discorso."
    ],
    "perde": [
     "La tartaruga di {A} trova una foglia di lattuga enorme e decide di restare in quella piazza."
    ],
    "ferito": [
     "La tartaruga si ritira nel guscio mentre {A} ci fa scena sopra: botta al sedere."
    ]
   },
   "diligenza": {
    "ok": [
     "La tartaruga di {A} attraversa piano: la diligenza aspetta e c'è tutto il tempo di svuotare il baule.",
     "Il cocchiere scende per aiutare la tartaruga a girarsi: intanto {A} si serve dal baule."
    ],
    "perde": [
     "Un passeggero raccoglie la tartaruga per metterla al sicuro e se la porta a casa: {A} resta a piedi."
    ],
    "ferito": [
     "Spingendo la tartaruga fino alla diligenza, {A} fa crac con la schiena e cammina a uncino."
    ],
    "male": [
     "La tartaruga arriva alla diligenza sei mesi dopo: intanto {A} ha già messo su famiglia altrove."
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
  "Carriola": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Un compare spinge {A} nella carriola con la coperta: la città crede che arrivi gente ricca.",
     "La carriola di {A} entra carica di fiori raccolti per strada: le signore dalle finestre si sciolgono."
    ],
    "perde": [
     "In piazza il muratore si riprende la carriola e ci carica la sabbia: {A} deve saltare giù."
    ],
    "ferito": [
     "La carriola prende la discesa e rovescia {A} davanti al barbiere: livido sul mento."
    ]
   },
   "diligenza": {
    "ok": [
     "La carriola di {A} taglia la strada: la diligenza frena così forte che il sacco cade dentro.",
     "La diligenza perde il sacco a una buca e {A} lo raccoglie con la carriola. ¦ Lavoro pulito."
    ],
    "perde": [
     "La carriola finisce sotto la diligenza e a {A} resta in mano solo un manico."
    ],
    "ferito": [
     "Il compare spinge la carriola troppo in fretta e {A} fa tre capriole in un fosso: schiena storta."
    ],
    "male": [
     "La carriola perde la ruota a metà strada: {A} la aggiusta per tre mesi e diventa fabbro."
    ]
   }
  },
  "Barile che Rotola": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "{A} entra in città correndo sopra un barile che rotola, senza cadere: applausi dai balconi.",
     "Il barile si ferma davanti al saloon e {A} salta giù con un inchino: la città ride di gusto."
    ],
    "perde": [
     "Il barile di {A} rotola fino alla bottega del bottaio, che lo riempie di aringhe. Se lo tiene."
    ],
    "ferito": [
     "Dentro il barile {A} fa il giro della piazza tre volte: esce con gli occhi a girandola."
    ]
   },
   "diligenza": {
    "ok": [
     "Il barile rotola in mezzo alla strada: i cavalli si impennano, {A} sbuca fuori e prende il sacco.",
     "{A} corre sul barile accanto alla diligenza: il cocchiere scommette sulla caduta, perde e paga."
    ],
    "perde": [
     "Il barile sbatte contro la diligenza e va in doghe. {A} si spolvera e va avanti."
    ],
    "ferito": [
     "Il barile rotola giù per la collina dietro la diligenza e {A} ne esce con lo stomaco in gola."
    ],
    "male": [
     "Il barile rotola fino al molo e finisce su una nave: {A} salpa per il mondo senza oro."
    ]
   }
  },
  "Oca": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "L'oca di {A} marcia in testa alla banda e starnazza agli spettatori: nessuno osa avvicinarsi.",
     "L'oca entra in città, becca il cappello del sindaco e lo regala a {A}. Grande successo."
    ],
    "perde": [
     "L'oca di {A} trova lo stagno del parco e non ne vuole sapere di uscire."
    ],
    "ferito": [
     "L'oca si arrabbia con la sua ombra in piazza e {A}, lì vicino, si becca un pizzicotto al polpaccio."
    ]
   },
   "diligenza": {
    "ok": [
     "L'oca di {A} si piazza in mezzo alla strada: il cocchiere non passa e il sacco è la tassa.",
     "L'oca di {A} entra dal finestrino starnazzando: i passeggeri scappano e restano i loro sacchetti."
    ],
    "perde": [
     "L'oca di {A} si unisce a uno stormo che passa sopra la diligenza e parte per il Sud."
    ],
    "ferito": [
     "L'oca non distingue cocchiere e banda: becca prima lui e poi le caviglie di {A}."
    ],
    "male": [
     "L'oca insegue {A} per trenta miglia: la banda si ferma in un'altra contea e rinuncia all'oro."
    ]
   }
  },
  "Stivali Bucati": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città a piedi con gli stivali bucati che cigolano a tempo: sembra una banda musicale.",
     "Dai buchi degli stivali spuntano le calze a fiori di {A}: la sarta le vuole copiare."
    ],
    "perde": [
     "Il fango della piazza si tiene la suola destra, poi la sinistra: {A} resta con le sole calze."
    ],
    "ferito": [
     "Gli stivali bucati pescano tutti i sassolini della via: {A} cammina saltellando."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cocchiere vede i buchi negli stivali di {A}, si commuove e regala oro per un paio nuovo.",
     "Un buco dello stivale si aggancia al predellino della diligenza: {A} si fa trascinare e sale sul tetto."
    ],
    "perde": [
     "Uno stivale vola via nella corsa, l'altro pure: {A} continua in calzini. ¦ Più leggeri!"
    ],
    "ferito": [
     "Correndo dietro la diligenza gli stivali si riempiono di ghiaia e {A} ha i piedi a pallini."
    ],
    "male": [
     "Gli stivali si disfano per strada: {A} va dal calzolaio e resta in bottega a imparare il mestiere."
    ]
   }
  },
  "Armadillo": {
   "tag": "",
   "arrivo": {
    "ok": [
     "L'armadillo di {A} entra in città a palla e rotola fino al banco del saloon: tutti lo adorano.",
     "Un armadillo al guinzaglio! La città fa la fila per vederlo, e {A} riceve una torta di benvenuto."
    ],
    "perde": [
     "L'armadillo di {A} scava un buco in piazza e scompare dall'altra parte del mondo."
    ],
    "ferito": [
     "L'armadillo si appallottola in mezzo alla via e {A} inciampa e finisce di naso."
    ]
   },
   "diligenza": {
    "ok": [
     "L'armadillo di {A} si appallottola sotto i cavalli: la diligenza inchioda e le vola giù un sacchetto.",
     "L'armadillo si arrampica sul tetto della diligenza e spinge giù il sacco fino a {A}."
    ],
    "perde": [
     "L'armadillo di {A} scava una tana sotto la diligenza, con la ruota sopra, e decide di abitarci."
    ],
    "ferito": [
     "Sedersi sull'armadillo per andare veloce non funziona: {A} ha il sedere a squame."
    ],
    "male": [
     "L'armadillo di {A} scava finché trova acqua: la banda apre un pozzo e la miniera non serve più."
    ]
   }
  },
  "Cavalletta": {
   "tag": "",
   "arrivo": {
    "ok": [
     "La cavalletta di {A} salta di finestra in finestra: in città si ride e la banda è subito famosa.",
     "La cavalletta atterra sul naso del sindaco durante il discorso: {A} la recupera tra mille applausi."
    ],
    "perde": [
     "La cavalletta di {A} salta in un campo di grano e raggiunge le sue amiche. Ciao ciao."
    ],
    "ferito": [
     "Per non perdere la cavalletta {A} salta come lei e si ritrova in ginocchio sui ciottoli."
    ]
   },
   "diligenza": {
    "ok": [
     "La cavalletta salta nel naso del cocchiere: lui starnutisce, frena e il sacco cade a {A}.",
     "La cavalletta infastidisce un cavallo, la diligenza rallenta e {A} la raggiunge a passo d'uomo."
    ],
    "perde": [
     "La cavalletta di {A} salta dentro il cappello di un passeggero e parte con lui."
    ],
    "ferito": [
     "La cavalletta finisce nella camicia di {A}, che balla il solletico per mezz'ora in mezzo alla strada."
    ],
    "male": [
     "La cavalletta chiama a raccolta uno sciame di parenti: {A} scappa nella contea accanto e non torna."
    ]
   }
  },
  "Barboncino": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il barboncino di {A} entra col fiocco rosa e il passo altero: le signore si sciolgono.",
     "Il barboncino guida la banda di {A} lungo la via: tre cani randagi si mettono in fila."
    ],
    "perde": [
     "Una duchessa di passaggio si porta il barboncino alla toeletta, e {A} non lo rivede più."
    ],
    "ferito": [
     "Il barboncino si lancia dietro un gatto e {A}, al guinzaglio, finisce con le ginocchia sbucciate."
    ]
   },
   "diligenza": {
    "ok": [
     "Il barboncino di {A} salta in grembo alla signora della diligenza: lei dà il sacco per tenerlo.",
     "Il barboncino di {A} abbaia con voce da leone: il cocchiere lancia un sacchetto per farlo smettere."
    ],
    "perde": [
     "Il barboncino di {A} sale sulla diligenza, si accomoda sui cuscini e non scende più."
    ],
    "ferito": [
     "Il barboncino corre tra le gambe di {A} inseguendo la diligenza: capriola e naso sbucciato."
    ],
    "male": [
     "Il barboncino vince un concorso di bellezza: {A} lo porta di fiera in fiera e la miniera svanisce."
    ]
   }
  },
  "Marmotta": {
   "tag": "",
   "arrivo": {
    "ok": [
     "La marmotta di {A} entra in città con un fischio che apre tutte le finestre.",
     "La marmotta si alza in piedi a salutare il sindaco, e lui ricambia: che educazione, {A}!"
    ],
    "perde": [
     "La marmotta di {A} scava la tana in piazza e va in letargo anche d'estate."
    ],
    "ferito": [
     "La marmotta fischia all'orecchio di {A} appena varcata la città: un fischio resta per ore."
    ]
   },
   "diligenza": {
    "ok": [
     "La marmotta fischia l'allarme: il cocchiere si infila sotto il sedile e {A} alleggerisce il baule.",
     "La marmotta di {A} dorme in mezzo alla strada: la diligenza aspetta zitta e intanto si apre il baule."
    ],
    "perde": [
     "La marmotta si addormenta tra i bagagli della diligenza e parte: {A} le sventola il cappello."
    ],
    "ferito": [
     "La marmotta fa un buco nella strada e {A}, correndo dietro la diligenza, ci entra con un piede."
    ],
    "male": [
     "La marmotta si addormenta in braccio a {A}, che resta immobile fino a primavera: l'oro va ad altri."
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
  "Coniglio": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il coniglio di {A} entra saltellando: tutti i bambini della città gli corrono dietro, tifando.",
     "Dal cappello di {A} spunta il coniglio: la città crede a un mago e offre la cena."
    ],
    "perde": [
     "Il coniglio di {A} scopre l'orto del sindaco e si trasferisce tra le lattughe."
    ],
    "ferito": [
     "{A} rincorre il coniglio per la via principale e finisce nel carretto delle uova: tuorlo nelle orecchie."
    ]
   },
   "diligenza": {
    "ok": [
     "Il coniglio di {A} va a zig zag: i cavalli si incantano a guardarlo e c'è tempo per aprire il baule.",
     "Il coniglio si infila nella diligenza e spinge il sacco fino al bordo: {A} lo prende."
    ],
    "perde": [
     "Il coniglio salta in grembo a una bambina sulla diligenza e parte con lei, tra i saluti di {A}."
    ],
    "ferito": [
     "Il coniglio scava un buco sul sentiero e {A} ci infila il piede correndo: caviglia gonfia."
    ],
    "male": [
     "Il coniglio fa dieci coniglietti per strada: {A} li alleva tutti e alla miniera non ci pensa più."
    ]
   }
  },
  "Passeggino": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città nel passeggino, con la cuffietta: la città ride e offre la merenda.",
     "Il passeggino di {A} arriva cigolando e tutte le nonne della città offrono biscotti."
    ],
    "perde": [
     "Una mamma di corsa si riprende il passeggino e rovescia fuori {A} senza tanti complimenti."
    ],
    "ferito": [
     "Il passeggino si chiude di colpo in piazza con {A} dentro: ginocchia in faccia."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cocchiere vede il passeggino di {A} in strada, scende a cullarlo e lascia il baule incustodito.",
     "Il passeggino scende la discesa e affianca la diligenza: {A} sporge una mano e prende il sacco."
    ],
    "perde": [
     "Il passeggino parte vuoto giù per la collina e finisce nel fiume: {A} lo guarda dall'alto."
    ],
    "ferito": [
     "Il passeggino frena sulla ghiaia e {A} parte come un fagotto: ginocchia sbucciate."
    ],
    "male": [
     "Il compare spinge il passeggino verso casa: {A} si addormenta e al risveglio l'oro è andato ad altri."
    ]
   }
  },
  "Trampoli": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città sui trampoli e saluta chi sta al secondo piano: nessuno è mai stato così alto.",
     "Sui trampoli {A} attraversa la via senza toccare il fango: la città trova che sia un'idea geniale."
    ],
    "perde": [
     "I trampoli di {A} si spezzano sul gradino del saloon e il falegname li usa per lo steccato."
    ],
    "ferito": [
     "Un trampolo si infila tra le assi e {A} piomba di sedere sul marciapiede di legno."
    ]
   },
   "diligenza": {
    "ok": [
     "Sui trampoli {A} scavalca la diligenza in corsa e si porta via il sacco dal tetto.",
     "I cavalli vedono un gigante di legno e si fermano: per farli ripartire il cocchiere paga {A}."
    ],
    "perde": [
     "La diligenza prende in pieno i trampoli di {A} e ne fa due stuzzicadenti."
    ],
    "ferito": [
     "{A} inciampa con un trampolo e finisce in un cespuglio di more: macchie viola ovunque."
    ],
    "male": [
     "Un circo vede i trampoli di {A} e assume la banda intera: nessuna miniera, molti applausi."
    ]
   }
  },
  "Anatra": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "L'anatra di {A} entra in città in fila indiana con la banda dietro: tutti si fanno da parte.",
     "L'anatra di {A} fa il bagno nella fontana e la piazza batte il piede a ogni starnazzo."
    ],
    "perde": [
     "L'anatra di {A} trova il lago del mugnaio e non torna più indietro."
    ],
    "ferito": [
     "L'anatra si tuffa nell'abbeveratoio e {A} si becca l'onda in faccia: raffreddore."
    ]
   },
   "diligenza": {
    "ok": [
     "L'anatra di {A} attraversa con calma: il cocchiere aspetta, e la banda alleggerisce il baule.",
     "L'anatra di {A} salta a cassetta: il cocchiere scappa starnazzando e il baule resta aperto."
    ],
    "perde": [
     "Sotto il ponte della diligenza c'è un fiume: l'anatra di {A} si tuffa e nuota via."
    ],
    "ferito": [
     "L'anatra spaventa i cavalli, che scartano e buttano {A} a gambe all'aria nella melma."
    ],
    "male": [
     "L'anatra si mette a covare in mezzo alla strada: {A} fa la guardia un mese, e l'oro va altrove."
    ]
   }
  },
  "Gatto": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il gatto di {A} entra in città camminando sui tetti e atterra sulla spalla: che portamento.",
     "Il gatto di {A} si stende in mezzo alla via: la città intera lo accarezza e offre latte."
    ],
    "perde": [
     "Il gatto di {A} trova il cuscino più bello del saloon e decide che ora è casa sua."
    ],
    "ferito": [
     "Il gatto si spaventa di un cane in piazza e si aggrappa con le unghie alla schiena di {A}."
    ]
   },
   "diligenza": {
    "ok": [
     "Il gatto di {A} dorme in mezzo alla strada: il cocchiere paga la banda perché lo sposti senza graffi.",
     "Il gatto sale sulla diligenza, gioca col laccio del sacco e lo fa cadere ai piedi di {A}."
    ],
    "perde": [
     "Il gatto di {A} si accomoda in grembo a una signora della diligenza e va a vivere in città."
    ],
    "ferito": [
     "Il gatto, per non correre, si aggrappa alla testa di {A}: graffi sul naso."
    ],
    "male": [
     "Il gatto riporta a {A} un topo, poi cento: la banda apre una ditta di acchiappatopi e saluta l'oro."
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
  "Cervo Addomesticato": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cervo di {A} entra in città a passo leggero: i cacciatori del saloon si tolgono il cappello.",
     "I bambini appendono nastri alle corna del cervo di {A}: ora è la festa della via principale."
    ],
    "perde": [
     "Il cervo di {A} sente il richiamo del bosco, fa un inchino e sparisce tra gli alberi."
    ],
    "ferito": [
     "Il cervo di {A} si impiglia nel filo del bucato e la banda finisce tra le lenzuola stese."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cervo di {A} esce dal bosco davanti ai cavalli: tutti fermi a guardarlo, il sacco sparisce.",
     "Il cervo aggancia il sacco con le corna dal tetto della diligenza e lo porta a {A}."
    ],
    "perde": [
     "Il cervo di {A} vede una cerva dall'altro lato della strada e la segue fino in montagna."
    ],
    "ferito": [
     "Il cervo salta un fosso dietro la diligenza, {A} no: la banda finisce tra i giunchi."
    ],
    "male": [
     "Il cervo porta la banda di {A} nel folto del bosco, e da lì non si esce: si fa i boscaioli."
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
  "Treno Merci": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il treno merci di {A} fischia in pieno centro: in città non si era mai visto un ingresso così.",
     "Il treno di {A} scarica in piazza casse di arance, e la città fa festa prima ancora di salutare."
    ],
    "perde": [
     "Il capostazione riconosce il treno merci, fischia e se lo riporta via: {A} resta sul binario."
    ],
    "ferito": [
     "Il treno merci frena davanti al saloon: {A} fa tutta la lunghezza del vagone ruzzolando."
    ]
   },
   "diligenza": {
    "ok": [
     "Il treno merci di {A} affianca la diligenza e con un gancio porta via il sacco al volo.",
     "Il treno di {A} fischia: i cavalli della diligenza si impennano e il sacco vola nel vagone."
    ],
    "perde": [
     "Il treno di {A} prende il bivio sbagliato dietro la diligenza e finisce in Canada."
    ],
    "ferito": [
     "{A} salta dal treno alla diligenza, ma i vagoni frenano prima: livido da parte a parte."
    ],
    "male": [
     "Il treno merci tira dritto fino al capolinea: {A} resta lì a scaricare farina, la miniera va ad altri."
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
  "Vitello": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il vitello di {A} entra in città barcollando: le mamme del paese portano coperte e biscotti.",
     "Il vitello di {A} lecca la mano al sindaco, che ride e nomina la banda ospite d'onore."
    ],
    "perde": [
     "Il vitello di {A} trova la sua mamma nel recinto del mercato e non lascia più il recinto."
    ],
    "ferito": [
     "Il vitello sgroppa dietro una farfalla e {A} finisce col naso nella mangiatoia."
    ]
   },
   "diligenza": {
    "ok": [
     "Il vitello di {A} piange in mezzo alla strada: il cocchiere scende a consolarlo e il baule resta aperto.",
     "Il vitello mordicchia il sacco dell'oro e se lo trascina fino a {A}. ¦ Che tenero."
    ],
    "perde": [
     "Il vitello segue la diligenza cigolante come fosse la mamma, e {A} resta lì col secchio del latte."
    ],
    "ferito": [
     "Il vitello si spaventa della frusta e butta {A} dentro un secchio di calce."
    ],
    "male": [
     "Il vitello non vuole correre: {A} resta con lui a farlo crescere, e la miniera non la nomina più."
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
  "Cavallo Mancino": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo mancino di {A} entra girando sempre a sinistra e finisce dritto al saloon. Che intuito.",
     "Il cavallo di {A} saluta con la zampa sinistra: la città lo ricorda subito."
    ],
    "perde": [
     "Il cavallo mancino gira a sinistra anche in fondo alla via e sparisce, dopo aver scaricato {A}."
    ],
    "ferito": [
     "Il cavallo gira a sinistra quando serviva a destra: {A} si scontra con il palo della posta."
    ]
   },
   "diligenza": {
    "ok": [
     "La diligenza curva a destra, il cavallo di {A} a sinistra: trova la scorciatoia e riscuote il premio.",
     "Il cavallo mancino di {A} si accosta dal lato dove nessuno guarda: il baule si alleggerisce."
    ],
    "perde": [
     "Il cavallo gira in tondo a sinistra attorno alla diligenza, si aggancia e parte senza {A}."
    ],
    "ferito": [
     "Il cavallo di {A} confonde destra e sinistra: la banda finisce nel fosso, con un livido per ciascuno."
    ],
    "male": [
     "Il cavallo mancino gira sempre a sinistra: {A} passa tre giorni in cerchio e torna a casa."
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
  "Canguro": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "In tasca al canguro {A} entra in città a salti: nessuno ha mai visto niente di simile.",
     "Il canguro di {A} saluta a pugnetti chiusi e la città gli offre una fetta di torta."
    ],
    "perde": [
     "Il canguro di {A} vede un circo in partenza e salta dentro un carro. Addio."
    ],
    "ferito": [
     "Il canguro salta troppo e {A} sbatte la testa sull'insegna del forno."
    ]
   },
   "diligenza": {
    "ok": [
     "Il canguro di {A} salta sopra la diligenza, infila il sacco in tasca e scende di là.",
     "Il canguro di {A} sfida il cocchiere al salto in lungo: in palio un sacchetto. Partita già finita."
    ],
    "perde": [
     "Il canguro infila in tasca la borsa di una signora, poi la segue in diligenza e saluta {A}."
    ],
    "ferito": [
     "Il canguro dietro la diligenza fa salti di tre metri: {A} ha il fondoschiena in frantumi."
    ],
    "male": [
     "Il canguro si imbarca per l'Australia con {A} nella tasca: la miniera resta di qua."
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
  "Gallina": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "La gallina di {A} guida l'ingresso a piccoli passi: in città tutti si scansano per farla passare.",
     "La gallina di {A} fa l'uovo proprio davanti al saloon: il barista offre la colazione."
    ],
    "perde": [
     "La gallina di {A} trova un bel pollaio in piazza e decide di fare la signora di casa."
    ],
    "ferito": [
     "La gallina di {A} prende il volo in piazza e atterra su un naso, quello di chi la porta. Beccata compresa."
    ]
   },
   "diligenza": {
    "ok": [
     "La gallina di {A} attraversa la strada per andare dall'altra parte: la diligenza frena.",
     "La gallina di {A} fa l'uovo in mano al cocchiere, che si commuove e ricambia con un sacchetto d'oro."
    ],
    "perde": [
     "Una signora della diligenza si innamora della gallina e se la porta via: {A} resta con una piuma."
    ],
    "ferito": [
     "{A} rincorre la diligenza e la gallina becca a ogni passo: un calcagno a puntini. ¦ Pensava al mais."
    ],
    "male": [
     "{A} crede che la gallina faccia uova d'oro e resta ad aspettare la prossima: l'oro vero va ad altri."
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
  "Pecora": {
   "tag": "",
   "arrivo": {
    "ok": [
     "In sella alla pecora {A} entra in città: è così buffo che i duri del saloon offrono la limonata.",
     "La pecora di {A} bela davanti al sindaco, che apre il municipio per la merenda."
    ],
    "perde": [
     "La pecora di {A} ritrova il gregge sulla collina e non se ne separa più."
    ],
    "ferito": [
     "La pecora di {A} fa una capriola in piazza con tutto il carico: atterraggio morbido, ma sulle spine."
    ]
   },
   "diligenza": {
    "ok": [
     "La pecora di {A} e le sue cento amiche invadono la strada: la diligenza si ferma, sacco compreso.",
     "Il cocchiere conta la pecora: una. Riconta. Alla decima volta dorme e {A} prende il sacchetto. ¦ Classico."
    ],
    "perde": [
     "La pecora sale sulla diligenza perché è stanca, e paga pure il biglietto. {A} prosegue a piedi."
    ],
    "ferito": [
     "La pecora corre a zig zag dietro la diligenza e {A} scivola giù tra zampe e lana."
    ],
    "male": [
     "La pecora porta la banda al gregge: {A} si fa pastore e suona il flauto in collina."
    ]
   }
  },
  "Lumaca": {
   "tag": "",
   "arrivo": {
    "ok": [
     "La lumaca di {A} lascia una scia lucida per tutta la via: la città ringrazia, sembra appena lavata.",
     "Il banditore annuncia l'arrivo di {A} sulla lumaca: ha tempo per fare il discorso intero."
    ],
    "perde": [
     "La lumaca di {A} trova una lattuga nel vaso della fornaia e decide di abitarci."
    ],
    "ferito": [
     "Per non schiacciare la lumaca {A} fa un salto e si ritrova a gambe all'aria nel fango."
    ]
   },
   "diligenza": {
    "ok": [
     "La lumaca di {A} attraversa la strada: il cocchiere aspetta, si addormenta, e il sacco cambia carrozza.",
     "La diligenza slitta sulla scia della lumaca e perde un sacchetto in curva: {A} passa a raccoglierlo."
    ],
    "perde": [
     "La lumaca sale sul tetto della diligenza quando nessuno guarda: {A} se ne accorge a cento miglia."
    ],
    "ferito": [
     "Aspettare la lumaca sotto il sole ha arrostito il naso di {A} come un peperone."
    ],
    "male": [
     "La lumaca raggiunge la diligenza un anno dopo: ormai {A} ha una fattoria, tre mucche e poca fretta."
    ]
   }
  },
  "Pattini a Rotelle": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Coi pattini {A} fa la via principale piroettando: il barbiere grida bis dal negozio.",
     "I pattini di {A} scivolano dritti fino al banco del saloon e si fermano al momento giusto."
    ],
    "perde": [
     "Sull'acciottolato le rotelle dei pattini scappano una per una: {A} finisce la sfilata in calzini."
    ],
    "ferito": [
     "I pattini partono per conto loro sull'assito: {A} atterra di sedere davanti a tutti."
    ]
   },
   "diligenza": {
    "ok": [
     "{A} si aggancia coi pattini al predellino della diligenza, sale senza rumore e prende il sacco.",
     "In discesa {A} coi pattini supera la diligenza e le sbarra la strada con una giravolta."
    ],
    "perde": [
     "I pattini di {A} finiscono sotto la ruota della diligenza: si va avanti coi soli calzini."
    ],
    "ferito": [
     "I pattini incontrano la ghiaia dietro la diligenza e {A} striscia sul mento."
    ],
    "male": [
     "In pattini {A} scivola fino a un palco di un teatro: la banda diventa numero di varietà."
    ]
   }
  },
  "Procione": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il procione di {A} saluta la città con le zampine e tutti gli tirano noccioline.",
     "Il procione di {A} entra con la mascherina in testa alla banda: in città li credono banditi veri."
    ],
    "perde": [
     "Il procione di {A} si innamora della dispensa del saloon e ci resta."
    ],
    "ferito": [
     "Il procione si infila nella giacca di {A} che, per tirarlo fuori, inciampa in mezzo alla piazza."
    ]
   },
   "diligenza": {
    "ok": [
     "Il procione di {A} sale sulla diligenza di notte e torna con il sacco tra le zampe.",
     "Il procione di {A} rovista tra i bagagli della diligenza: panico, frenata, e un sacchetto vola in strada."
    ],
    "perde": [
     "Il procione di {A} trova i biscotti nel baule e viaggia con la diligenza fino in fondo."
    ],
    "ferito": [
     "Il procione stuzzica un alveare lungo la strada e le api scambiano {A} per il colpevole: due punture."
    ],
    "male": [
     "Il procione ruba il distintivo allo sceriffo e {A} lascia la contea di corsa, senza oro."
    ]
   }
  },
  "Cavallo Disegnato": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città con un cavallo disegnato su una tavola: il pittore della città lo invidia.",
     "Il cavallo disegnato da {A} è così bello che un bambino gli porge una carota. Vera, da mangiare."
    ],
    "perde": [
     "Una pioggia scioglie il cavallo disegnato di {A} in un arcobaleno sulla via."
    ],
    "ferito": [
     "La tavola col cavallo gira al vento e colpisce {A} dritto sul naso."
    ]
   },
   "diligenza": {
    "ok": [
     "{A} pianta il cavallo disegnato in mezzo alla strada: il cocchiere frena per non investirlo.",
     "Il cocchiere scambia il cavallo disegnato di {A} per un quadro famoso e paga in oro."
    ],
    "perde": [
     "La diligenza passa dritta attraverso il cavallo disegnato: a {A} restano la coda e un pezzo di cielo."
    ],
    "ferito": [
     "{A} corre con la tavola in braccio dietro la diligenza e si riempie di schegge le dita."
    ],
    "male": [
     "Un mercante vede il disegno di {A}: che talento! Lo porta a dipingere insegne in città."
    ]
   }
  },
  "Cactus con la Sella": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il cactus con la sella arriva su un carretto, e {A} gli cammina accanto come un generale.",
     "Il cactus con la sella è fiorito stamattina: le signore offrono a {A} una limonata per averne un fiore."
    ],
    "perde": [
     "Il giardiniere del municipio pianta il cactus nell'aiuola: {A} può passare a salutarlo la domenica."
    ],
    "ferito": [
     "{A} vuole fare un ingresso elegante e si siede in sella. Al cactus. Si cena in piedi."
    ]
   },
   "diligenza": {
    "ok": [
     "{A} mette il cactus in mezzo alla strada: i cavalli si bloccano e il sacco è a portata.",
     "Nel tramonto il cactus con la sella sembra un bandito a mani alzate: il cocchiere scappa, {A} ringrazia."
    ],
    "perde": [
     "Il cactus si impiglia nel telo della diligenza e parte con lei: a {A} resta qualche spina per ricordo."
    ],
    "ferito": [
     "Il cactus rotola in discesa dietro la diligenza, ma sceglie {A}: serata con le pinzette."
    ],
    "male": [
     "{A} abbraccia il cactus per caricarlo sulla diligenza: tre mesi a togliere spine, e la miniera ha un padrone."
    ]
   }
  },
  "Cavallo degli Scacchi": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} sposta il cavallo degli scacchi per la via, una mossa a elle alla volta: in piazza si fa il tifo.",
     "Il cavallo degli scacchi di {A} si posa sulla scacchiera del saloon e dà scacco al sindaco."
    ],
    "perde": [
     "Al campione di scacchi del paese mancava proprio quel cavallo: se lo riprende, e {A} perde il pezzo."
    ],
    "ferito": [
     "{A} entra in città con le mosse del cavallo, due avanti e una di lato: di lato c'era un fosso."
    ]
   },
   "diligenza": {
    "ok": [
     "{A} offre il cavallo al cocchiere, che ha la scacchiera senza un pezzo da anni: scambio con un sacchetto.",
     "{A} sfida il cocchiere con una mossa di cavallo: lui ci pensa un'ora, e il sacchetto intanto trasloca."
    ],
    "perde": [
     "Il cavallo degli scacchi cade sotto la ruota della diligenza: {A} ora ha due mezzi pedoni."
    ],
    "ferito": [
     "{A} fissa il cavallo degli scacchi per studiare l'assalto e centra la diligenza ferma: bernoccolo a elle."
    ],
    "male": [
     "{A} sfida a scacchi il cocchiere: la partita va avanti da anni, l'oro è arrivato il primo giorno."
    ]
   }
  },
  "Ferro di Cavallo e Basta": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città con un ferro di cavallo in mano: la città dice che porta fortuna e apre le porte.",
     "{A} batte il ferro di cavallo contro il palo come un gong: la gente si affaccia e applaude."
    ],
    "perde": [
     "Il maniscalco conosce quel ferro uno per uno: «È il mio!». {A} entra in città a mani vuote."
    ],
    "ferito": [
     "Il ferro di cavallo scivola di mano a {A} e atterra sul piede."
    ]
   },
   "diligenza": {
    "ok": [
     "Al cavallo della diligenza manca un ferro: {A} ha proprio quello, e il cocchiere paga con un sacchetto.",
     "{A} vende il ferro portafortuna al cocchiere: lui è superstizioso e paga con un sacchetto d'oro."
    ],
    "perde": [
     "{A} lancia il ferro alla diligenza, che ha una calamita sul tetto. Bel tiro, addio ferro."
    ],
    "ferito": [
     "Il ferro lanciato rimbalza sulla diligenza e torna sul ginocchio di {A}."
    ],
    "male": [
     "{A} vende il ferro di cavallo, ne fa un altro, vende pure quello: apre una fucina e scorda la miniera."
    ]
   }
  },
  "Rospo": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il rospo di {A} gracida forte all'ingresso: la città intera si affaccia per capire chi è.",
     "Il rospo salta sulla mano del sindaco: {A} lo recupera e riceve una torta di scuse."
    ],
    "perde": [
     "Il rospo di {A} sente cantare lo stagno, risponde e si tuffa: adesso è la prima voce del coro."
    ],
    "ferito": [
     "Il rospo salta dalla tasca in faccia a {A} appena entrati, nel mezzo della piazza."
    ]
   },
   "diligenza": {
    "ok": [
     "Il rospo di {A} salta sul naso del cocchiere: starnuto, frenata, e un sacchetto d'oro cade in strada.",
     "La signora della diligenza urla per il rospo di {A} e butta il sacco fuori dal finestrino."
    ],
    "perde": [
     "Il rospo salta nella tasca di un passeggero e parte in diligenza: {A} sente il «cra» che si allontana."
    ],
    "ferito": [
     "Correndo dietro al rospo {A} scivola nel fango e ne esce con un ginocchio gonfio."
    ],
    "male": [
     "{A} bacia il rospo, per sicurezza: niente principe, ma il rospo vuole sposarsi. Addio miniera, si organizza."
    ]
   }
  },
  "Cavallo di Peluche": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo di peluche di {A} entra in braccio alla banda: le mamme del paese si sciolgono.",
     "{A} entra in città abbracciando il cavallo di peluche: i duri del saloon hanno gli occhi lucidi."
    ],
    "perde": [
     "Una bimba in lacrime chiede il peluche di {A}: affare fatto, con un bacio."
    ],
    "ferito": [
     "Abbracciando il peluche, {A} non vede il gradino e finisce a faccia in giù."
    ]
   },
   "diligenza": {
    "ok": [
     "Il peluche di {A} è in mezzo alla strada: la diligenza frena per non investire un giocattolo.",
     "Un passeggero vede il peluche di {A}, ricorda l'infanzia, piange e consegna il sacco."
    ],
    "perde": [
     "Il peluche si impiglia nel baule della diligenza e va a Boston: a {A} arriverà una cartolina."
    ],
    "ferito": [
     "Stringendo il peluche dietro la diligenza, {A} si riempie di cotone il naso e starnutisce."
    ],
    "male": [
     "{A} abbraccia il peluche e fa un sonnellino di tre settimane: la miniera, al risveglio, ha già un padrone."
    ]
   }
  },
  "Talpa": {
   "tag": "",
   "arrivo": {
    "ok": [
     "La talpa di {A} scava un tunnel fino in piazza e sbuca tra i fiori: ingresso a sorpresa.",
     "La talpa di {A} mette il muso fuori davanti al sindaco, che la saluta con la tesa del cappello."
    ],
    "perde": [
     "La talpa di {A} trova una galleria comoda sotto la banca: ci ha già portato le pantofole."
    ],
    "ferito": [
     "La talpa scava sotto i piedi di {A} e la banda finisce nella buca fino alle ginocchia."
    ]
   },
   "diligenza": {
    "ok": [
     "La talpa di {A} scava una buca sulla strada: la diligenza si ferma e il sacco rotola giù.",
     "La talpa di {A} scava sotto la sosta della diligenza: una ruota affonda, il sacchetto scivola giù."
    ],
    "perde": [
     "La talpa di {A} scava dietro alla diligenza, ma sbaglia direzione: ultimo mucchietto avvistato in Messico."
    ],
    "ferito": [
     "{A} infila il piede in una buca della talpa correndo dietro la diligenza: caviglia a palla."
    ],
    "male": [
     "La talpa trova una vena d'acqua: {A} apre un bagno pubblico e dice addio alla miniera."
    ]
   }
  },
  "Fratello che Ti Porta in Spalla": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città sulle spalle del fratello, che nitrisce pure: la gente lo applaude.",
     "Il fratello trotta per la via con {A} in spalla e nitrisce agli incroci: la città apre le finestre."
    ],
    "perde": [
     "Il fratello posa {A} in piazza, si massaggia la schiena e va in vacanza per un mese."
    ],
    "ferito": [
     "Il fratello inciampa in piazza e {A} fa un salto in avanti, naso nella polvere."
    ]
   },
   "diligenza": {
    "ok": [
     "Il fratello corre con {A} in spalla dietro la diligenza: il cocchiere, impietosito, fa salire tutti e due.",
     "Il fratello si fa sgabello e {A} raggiunge il sacco sul tetto della diligenza."
    ],
    "perde": [
     "Il fratello è stufo: compra un biglietto e sale sulla diligenza. {A} lo vede salutare dal finestrino."
    ],
    "ferito": [
     "Il fratello galoppa a sobbalzi dietro la diligenza: {A} si morde la lingua e per giorni parla con la effe."
    ],
    "male": [
     "Il fratello scrive a casa: la mamma arriva col calesse e porta {A} a cena. Niente più miniera."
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
  "Castello dello Zio Eccentrico": {
   "tag": "r",
   "canyon": {
    "ok": [
     "Lo zio accende cento camini per la banda di {A}: fuori nevica, dentro si gira in pantofole.",
     "Nel castello il temporale non si sente: l'organo dello zio suona più forte e {A} si addormenta in poltrona."
    ],
    "perde": [
     "Lo zio vuole il castello di {A} più arioso e lo smonta pietra per pietra: restano il portone e lo zerbino."
    ],
    "ferito": [
     "Di notte {A} urta un'armatura nel corridoio del castello: elmo sul piede e saltelli per un'ora."
    ],
    "male": [
     "Lo zio insegna a {A} a suonare l'organo del castello: parte la tournée e della miniera non si parla più."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali bussano al castello di {A}: lo zio li riceve col tè e tre ore di foto di famiglia. Fuggono.",
     "Lo zio abbassa il ponte levatoio con i rivali sopra, poi lo rialza: a mollo nel fossato, e {A} saluta."
    ],
    "perde": [
     "I rivali fanno amicizia con lo zio, che regala loro il castello: {A} raccoglie i bagagli e cambia aria."
    ],
    "ferito": [
     "{A} si nasconde dai rivali in un'armatura dello zio, la visiera cala di colpo: naso schiacciato."
    ],
    "male": [
     "Lo zio mostra ai rivali la sua collezione di bottoni, {A} se ne innamora e parte a cercarne altri."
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
  "Osservatorio delle Stelle": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il temporale passa, il tetto dell'osservatorio si apre e {A} si addormenta contando le stelle.",
     "Dal cannocchiale {A} vede che il rumore strano è un coniglio nella pentola: tutti tornano a dormire."
    ],
    "perde": [
     "La cupola dell'osservatorio si incastra aperta e ci nidificano le cicogne: {A} lascia il covo a loro."
    ],
    "ferito": [
     "Tutta la notte con l'occhio al cannocchiale: {A} si sveglia con un cerchio nero che non va più via."
    ],
    "male": [
     "Dall'osservatorio {A} scopre una stella nuova, corre in città a darle il nome e la miniera non interessa più."
    ]
   },
   "rivali": {
    "ok": [
     "{A} li vede arrivare a due miglia col cannocchiale e fa trovare il portone sbarrato e le luci spente.",
     "{A} gira la lente verso i rivali: il sole concentrato fuma il cappello del capo, che ci ripensa."
    ],
    "perde": [
     "Arrivano i rivali con un astronomo vero, che ha le chiavi: l'osservatorio passa a lui, e {A} va via."
    ],
    "ferito": [
     "{A} si nasconde nel tubo del cannocchiale, ci si incastra e ne esce dopo un'ora coi fianchi indolenziti."
    ],
    "male": [
     "I rivali chiedono di vedere Saturno e {A} se ne innamora: ora dorme di giorno, e la miniera è chiusa di notte."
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
  "Carro del Circo": {
   "tag": "r",
   "canyon": {
    "ok": [
     "Il carro del circo di {A} ha il telo a strisce e i cuscini del pagliaccio: la pioggia scivola via.",
     "I coyote arrivano, vedono la gabbia dipinta col leone e se ne vanno in silenzio: {A} dorme tranquillamente."
    ],
    "perde": [
     "Il carro del circo di {A} perde una ruota dopo l'altra e finisce in legna da ardere: la banda resta a piedi."
    ],
    "ferito": [
     "Nel carro {A} si gira nel sonno, finisce sopra le palle del giocoliere e si sveglia con la schiena a pois."
    ],
    "male": [
     "Il direttore del circo vede {A} dormire sul naso del cannone, offre un posto fisso e la miniera saluta."
    ]
   },
   "rivali": {
    "ok": [
     "{A} si mette da domatore e spalanca la gabbia vuota: i rivali salgono in cima al carro e non scendono.",
     "I rivali trovano il carro, {A} fa suonare la grancassa e loro credono che arrivi la banda dello sceriffo."
    ],
    "perde": [
     "I rivali rivendono il carro a un circo vero, che parte con tromba e tamburo. {A} lo guarda andare."
    ],
    "ferito": [
     "{A} si nasconde nel cannone del carro: la banda tira per gli stivali e le caviglie restano lunghe un palmo."
    ],
    "male": [
     "I rivali applaudono il carro delle meraviglie: {A} fa l'inchino, il bis, e il circo riparte con tutti sopra."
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
  "Bottega del Barbiere": {
   "tag": "",
   "canyon": {
    "ok": [
     "{A} si stende sulla poltrona del barbiere, con gli asciugamani caldi addosso: la bufera non esiste.",
     "Dalla bottega di {A} esce il profumo di talco, e la banda dorme con le guance lisce e calde."
    ],
    "perde": [
     "Un fulmine fa cadere l'insegna e mezza bottega con sé: {A} scappa con un asciugamano in testa."
    ],
    "ferito": [
     "Di notte {A} si appoggia sulla boccetta di lozione che si rompe: profumo così forte da lacrimare."
    ],
    "male": [
     "Nella bottega {A} prova le forbici sulla banda, scopre un talento da parrucchiere e l'oro non serve più."
    ]
   },
   "rivali": {
    "ok": [
     "{A} mette il camice e insapona il capo rivale: con la faccia piena di schiuma non riconosce nessuno.",
     "I rivali entrano e {A} offre il taglio gratis: uno si addormenta, e gli altri aspettano il turno."
    ],
    "perde": [
     "Il barbiere torna dal viaggio, rivuole le forbici e chiude la porta: {A} deve trovare un altro covo."
    ],
    "ferito": [
     "Nascondendosi sotto l'asciugamano caldo, {A} si ritrova con la faccia rossa come un pomodoro."
    ],
    "male": [
     "{A} fa la barba al capo rivale così bene che arriva la fila: apre il salone e chiude con la miniera."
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
  "Palco della Banda Musicale": {
   "tag": "r",
   "canyon": {
    "ok": [
     "Sotto il palco di {A} il vento non passa e il tamburo coperto di teli fa da materasso.",
     "I coyote ululano sotto il palco, {A} dà un colpo di grancassa e quelli filano via: silenzio fino al mattino."
    ],
    "perde": [
     "Di notte i tarli si mangiano il palco di {A} come un biscotto: al mattino restano quattro chiodi."
    ],
    "ferito": [
     "Nel sonno {A} dà un calcio ai piatti sotto il palco: il frastuono lascia le orecchie che fischiano."
    ],
    "male": [
     "{A} prova il tamburo sul palco e sveglia il canyon intero: il maestro applaude, e si parte in tournée."
    ]
   },
   "rivali": {
    "ok": [
     "Arrivano i rivali e {A} attacca la marcia più forte della contea: si tappano le orecchie e scappano.",
     "I rivali si mettono in fila per ballare davanti al palco, mentre la banda di {A} sgattaiola di lato."
    ],
    "perde": [
     "Torna la banda musicale con tromboni e spartiti: il palco serve per le prove, e {A} deve sgomberare."
    ],
    "ferito": [
     "Per non farsi vedere {A} si nasconde nella custodia del tuba: ne esce con un crampo alla schiena."
    ],
    "male": [
     "I rivali spingono {A} sul palco a cantare: la stonatura è tale che si scappa col primo treno."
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
  "Pista da Ballo": {
   "tag": "r",
   "canyon": {
    "ok": [
     "Fa freddo? {A} chiama un valzer e la banda balla finché è calda come una stufa, poi crolla dal sonno.",
     "Il temporale fa da tamburo sul tetto della pista, e {A} si addormenta sulle panche come dopo una festa."
    ],
    "perde": [
     "La pista si riempie di ballerini e le assi sfondate finiscono in legna: il covo di {A} non c'è più."
    ],
    "ferito": [
     "Per scaldarsi {A} balla la polka tutta la notte: all'alba ha due piedi come due pagnotte."
    ],
    "male": [
     "{A} balla tutta la notte e scopre l'amore della vita: matrimonio a primavera e basta miniera."
    ]
   },
   "rivali": {
    "ok": [
     "Una vecchietta trascina i rivali a ballare sulla pista di {A} e non li lascia più uscire dal giro.",
     "{A} dà la cera alla pista: i rivali entrano, scivolano come sul ghiaccio e rotolano fuori."
    ],
    "perde": [
     "Il sindaco chiude la pista per lavori e ci mette le transenne: {A} non ha più dove stare."
    ],
    "ferito": [
     "Nascondendosi sotto le panche, {A} si prende una pestata di stivali sulle dita."
    ],
    "male": [
     "I rivali sfidano {A} a ballare: la sfida finisce in matrimonio con la loro cuoca, e addio oro."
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
  "Campo di Girasoli": {
   "tag": "",
   "canyon": {
    "ok": [
     "I girasoli di {A} sono alti due metri: il vento si ferma tra i gambi e la banda dorme riparata.",
     "Sotto la luna il campo di {A} è zitto e caldo: la banda si addormenta guardando le stelle tra i petali."
    ],
    "perde": [
     "La grandine spezza tutti i girasoli: il campo diventa un tappeto, e {A} non ha più dove nascondersi."
    ],
    "ferito": [
     "Di notte le api del campo trovano il berretto di {A} e ci fanno casa: due punture sul naso."
    ],
    "male": [
     "{A} raccoglie i semi dei girasoli per cena, ne fa olio, e il frantoio rende tanto che l'oro non serve."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali entrano nel campo e girano in tondo tra gambi tutti uguali: {A} mangia semi all'altro capo.",
     "I girasoli si piegano dove passano i rivali: {A} li vede arrivare e scivola via dall'altra parte."
    ],
    "perde": [
     "Il contadino passa con la falce e raccoglie tutto il campo: {A} resta in mezzo al prato nudo."
    ],
    "ferito": [
     "Nascondendosi tra i gambi {A} si prende un girasole in faccia a ogni passo: naso gonfio."
    ],
    "male": [
     "I rivali trovano {A} tra i girasoli e fanno un ritratto così bello che tutti i pittori vogliono il bis: addio miniera."
    ]
   }
  },
  "Pescheria": {
   "tag": "r",
   "canyon": {
    "ok": [
     "Nella pescheria di {A} c'è il ghiaccio, ma pure le cassette vuote: ci si fa un letto e si dorme.",
     "I coyote annusano la pescheria di {A}, sentono il pesce di ieri e preferiscono cenare altrove."
    ],
    "perde": [
     "Il ghiaccio della pescheria di {A} si scioglie tutto insieme e il banco galleggia via: covo sott'acqua."
    ],
    "ferito": [
     "{A} si addormenta sul ghiaccio e si sveglia col sedere gelato che non sente più."
    ],
    "male": [
     "{A} mette i pesci sul ghiaccio e passa un cliente, poi cento: la pescheria rende, e la miniera si scorda."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali aprono la porta, l'odore li stende e {A}, da dietro il banco, li saluta.",
     "{A} sparge ghiaccio davanti alla porta: i rivali entrano scivolando e finiscono nella cassa dei granchi."
    ],
    "perde": [
     "I rivali fanno una denuncia per la puzza: la pescheria viene chiusa, e {A} resta senza covo."
    ],
    "ferito": [
     "Per non farsi vedere {A} si nasconde in un barile di acciughe: puzza per una settimana."
    ],
    "male": [
     "I rivali comprano tutto il pesce di {A} e tornano ogni mattina: c'è la coda, e nessuno pensa più all'oro."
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
  "Giostra Smontata": {
   "tag": "",
   "canyon": {
    "ok": [
     "La banda di {A} si avvolge nel telone della giostra, tra cavallini di legno: nessuno sente il gelo.",
     "Il vento fa girare piano la giostra smontata e {A} si addormenta col carillon che suona da solo."
    ],
    "perde": [
     "I castori trovano la giostra smontata, ottimo legname, e se la portano via: {A} salva un cavallino."
    ],
    "ferito": [
     "Di notte la manovella scatta, la giostra parte e {A} fa cinquanta giri: stomaco sottosopra."
    ],
    "male": [
     "{A} rimonta la giostra pezzo per pezzo, arrivano i bambini della contea e la miniera non interessa più."
    ]
   },
   "rivali": {
    "ok": [
     "{A} gira la manovella e parte la musica: i rivali salgono sui cavallini e non scendono più.",
     "I rivali frugano nel telone, spunta un cavallo di legno e il capo se lo porta via felice: {A} è al sicuro."
    ],
    "perde": [
     "Il giostraio torna a riprendersi i pezzi: carica tutto sul carro e {A} saluta il suo covo."
    ],
    "ferito": [
     "Nascondendosi sotto il telone {A} si becca un pomello in testa da un cavallino di legno."
    ],
    "male": [
     "I rivali fanno partire la giostra con {A} sopra: cento giri. Della miniera non ricorda più nemmeno la strada."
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
  "Dietro il Cartello Stradale": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il cartello di {A} è grande quanto una porta: fa scudo al vento e la banda dorme a ridosso.",
     "Il cartello dice «Attenti al puma»: coyote e curiosi girano al largo, e {A} dorme in pace."
    ],
    "perde": [
     "Le termiti si sono mangiate il palo: il cartello di {A} si stende per terra e non nasconde più nessuno."
    ],
    "ferito": [
     "Il cartello sbatte nel vento tutta la notte e alla fine colpisce {A} sulla zucca."
    ],
    "male": [
     "Il cartello cade su {A}, il medico del paese prescrive un mese di riposo e la miniera non aspetta."
    ]
   },
   "rivali": {
    "ok": [
     "{A} gira il cartello: la freccia manda i rivali dalla parte sbagliata, a tre giorni di strada.",
     "I rivali si fermano a leggere il cartello e litigano sulla strada: {A} dietro resta zitto zitto."
    ],
    "perde": [
     "Il cantoniere porta via il cartello per rifarlo nuovo: {A} resta in mezzo alla strada, in vista."
    ],
    "ferito": [
     "Per non farsi vedere {A} resta di profilo dietro il palo tutto il giorno: crampo al polpaccio."
    ],
    "male": [
     "I rivali appendono sul cartello il manifesto di {A}: davanti e dietro. Meglio cambiare contea."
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
  "Sombrero Gigante": {
   "tag": "r",
   "canyon": {
    "ok": [
     "La banda si infila sotto il sombrero di {A} come sotto una tettoia: la pioggia scivola dalla tesa.",
     "Il sombrero di {A} è così largo che ci sta un fuocherello sotto: notte calda e asciutta."
    ],
    "perde": [
     "Una folata si porta il sombrero di {A} oltre le montagne: la banda torna a dormire all'aria aperta."
    ],
    "ferito": [
     "Il sombrero si riempie di pioggia e si rovescia di colpo dentro il colletto di {A}: che brividi!"
    ],
    "male": [
     "Un mariachi vede il sombrero, offre un posto in orchestra e {A} parte con la chitarra senza voltarsi."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali cercano dappertutto e uno si appoggia sul sombrero per riposare: sotto {A} non respira.",
     "{A} cammina piano sotto il sombrero: i rivali salutano il cappello che passa e gli cedono la strada."
    ],
    "perde": [
     "Il capo rivale si innamora del sombrero e se lo mette in testa: {A} deve cercarsi un altro tetto."
    ],
    "ferito": [
     "Restando accucciati sotto il sombrero tutto il giorno, {A} e la banda si fanno venire i crampi."
    ],
    "male": [
     "I rivali vincono il sombrero a carte e {A}, per la vergogna di andare a capo nudo, torna a casa."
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
  "Cassetta delle Lettere": {
   "tag": "",
   "canyon": {
    "ok": [
     "La cassetta delle lettere di {A} tiene asciutti fiammiferi e fagioli: fuori diluvia, ma si cena caldo.",
     "{A} accende un falò coi volantini trovati nella cassetta delle lettere: la banda si scalda e ronfa."
    ],
    "perde": [
     "Un fulmine centra la cassetta delle lettere e la riduce in cenere: {A} resta con un francobollo in mano."
    ],
    "ferito": [
     "{A} infila la mano nella cassetta per cercare i fiammiferi e lo sportello scatta: dita come salsicce."
    ],
    "male": [
     "Nella cassetta {A} trova un invito a nozze: parte, mangia la torta e della miniera non si ricorda più."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali aprono la cassetta di {A}, trovano una cartolina della mamma e corrono a casa commossi.",
     "I rivali frugano la cassetta di {A}, ci trovano solo pubblicità e decidono che qui non abita nessuno."
    ],
    "perde": [
     "Il postino passa, svuota la cassetta e la porta via per ripararla: {A} resta senza covo."
    ],
    "ferito": [
     "{A} sbircia nella fessura della cassetta proprio mentre il postino infila un pacco: centro sul naso."
    ],
    "male": [
     "I rivali consegnano a {A} una bolletta di dieci anni: per pagarla la banda va a lavorare in città."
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
  "Botola Finta": {
   "tag": "",
   "canyon": {
    "ok": [
     "La botola di {A} è finta, ma il coperchio di legno fa da paravento: dietro si dorme senza un filo d'aria.",
     "{A} si stende sul legno della botola finta, ancora caldo di sole, e la banda ronfa sopra."
    ],
    "perde": [
     "La bufera strappa la botola e la fa rotolare via come un coperchio di pentola: {A} resta all'aperto."
    ],
    "ferito": [
     "{A} dimentica che la botola è finta, ci salta dentro al buio e si siede di botto sul duro."
    ],
    "male": [
     "{A} porta la botola dal falegname per farla riparare, resta a imparare il mestiere e saluta la miniera."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali tirano per ore l'anello di una botola che non si apre, mentre dietro {A} fa merenda.",
     "I rivali vogliono tutti scendere per primi dalla botola, si azzuffano e {A} sguscia via."
    ],
    "perde": [
     "Un rivale stacca la botola di {A} e la porta via per farne un tavolino: il covo è finito lì."
    ],
    "ferito": [
     "Il capo rivale sbatte la botola proprio sulla testa di {A}, che stava per sbirciare."
    ],
    "male": [
     "La botola è finta, ma {A} ci si tuffa lo stesso davanti ai rivali: risate fino in Messico, e si cambia aria."
    ]
   }
  },
  "Panchina della Stazione": {
   "tag": "",
   "canyon": {
    "ok": [
     "{A} si stende sotto la panchina con il giornale addosso: la tettoia della stazione ripara da tutto.",
     "La stazione di notte ha la lampada accesa e il caffè del capostazione: {A} dorme sulla panchina."
    ],
    "perde": [
     "Il capostazione carica la panchina sul carro dei lavori, e {A} si ritrova con le gambe all'aria."
    ],
    "ferito": [
     "Le doghe della panchina stampano sei righe sulla schiena di {A} e un torcicollo in regalo."
    ],
    "male": [
     "Alle cinque passa un treno con la banda di ottoni, {A} sale a fare colazione e non scende più."
    ]
   },
   "rivali": {
    "ok": [
     "{A} si mette il giornale in faccia e russa: i rivali credono che aspetti il treno e passano oltre.",
     "{A} fischia come un treno: i rivali corrono al binario con le valigie e restano ad aspettare fino a sera."
    ],
    "perde": [
     "I rivali si siedono in quattro sulla panchina e la spezzano: {A} resta senza posto."
    ],
    "ferito": [
     "Infilandosi sotto la panchina {A} batte la fronte e resta col bernoccolo fino a domani."
    ],
    "male": [
     "Il capostazione sveglia {A} sulla panchina, offre un berretto e un posto fisso: la miniera può aspettare."
    ]
   }
  },
  "Ombrellone": {
   "tag": "",
   "canyon": {
    "ok": [
     "{A} pianta l'ombrellone inclinato contro il vento e la banda dorme dietro, come in spiaggia.",
     "Piove e l'ombrellone di {A} fa da tetto: sotto si sta stretti stretti, ma all'asciutto."
    ],
    "perde": [
     "Una raffica apre l'ombrellone come un paracadute e lo porta via: {A} resta con il manico in mano."
    ],
    "ferito": [
     "Il vento chiude l'ombrellone di colpo e schiaccia il naso di {A} tra le stecche."
    ],
    "male": [
     "Sotto l'ombrellone {A} beve una limonata, ne fa un chiosco e la coda è tale che l'oro non serve più."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali vedono un ombrellone e un cappello: pensano a un turista e si fermano solo a salutare {A}.",
     "{A} fa ruotare l'ombrellone a strisce: ai rivali gira la testa e si mettono seduti a vedere le stelle."
    ],
    "perde": [
     "Un rivale si porta via l'ombrellone per il suo banchetto: {A} rimane sotto il sole a picco."
    ],
    "ferito": [
     "Correndo dietro l'ombrellone che vola {A} inciampa nel puntale: alluce gonfio come una prugna."
    ],
    "male": [
     "I rivali chiedono un po' d'ombra e {A} fa posto. Arrivano altri cento: resta fuori, al sole, e rinuncia."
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
  "Tana del Coniglio": {
   "tag": "",
   "canyon": {
    "ok": [
     "Nella tana di {A} i conigli si accoccolano addosso: un caldo di pelliccia fino al mattino.",
     "{A} mette solo la testa nella tana e il resto si ripara dietro la roccia: il vento non lo sente."
    ],
    "perde": [
     "Il coniglio allarga la famiglia a quaranta figli e si riprende la tana: per {A} non c'è più posto."
    ],
    "ferito": [
     "Il coniglio di casa dà un calcio nel naso a {A} per far valere il posto."
    ],
    "male": [
     "{A} si affeziona a una nidiata di coniglietti, li porta in città e dell'oro non vuole più sapere."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali cercano la banda ovunque, ma non sotto terra: {A} li ascolta dalla tana a orecchie tese.",
     "Il coniglio schizza fuori davanti ai rivali: loro lo inseguono per un miglio e {A} si gode la pace."
    ],
    "perde": [
     "I rivali allargano la tana con la pala, il coniglio si offende e {A} deve cercare un altro posto."
    ],
    "ferito": [
     "{A} si infila nella tana fino alle spalle, la banda tira per i piedi: ne escono orecchie rosse fiammanti."
    ],
    "male": [
     "I rivali aspettano fuori dalla tana e {A} mangia carote per un mese: quando esce, l'oro ha già un padrone."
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
  "Poltrona del Barbiere": {
   "tag": "",
   "canyon": {
    "ok": [
     "La poltrona di {A} va giù come un letto, e con un asciugamano caldo in faccia si ronfa fino al mattino.",
     "{A} fa girare la poltrona per scaldarsi e si addormenta girando: il vento del canyon non conta."
    ],
    "perde": [
     "La bufera fa correre la poltrona sulle rotelle giù per il canyon: {A} la saluta col pettine."
    ],
    "ferito": [
     "Nel sonno la leva della poltrona scatta: la schiena di {A} va giù di botto e la testa batte."
    ],
    "male": [
     "La poltrona è così comoda che {A} decide di non muoversi più: che la miniera venga a domicilio."
    ]
   },
   "rivali": {
    "ok": [
     "{A} si mette sulla poltrona con la schiuma fino agli occhi: i rivali prenotano il turno e aspettano in coda.",
     "I rivali si litigano il turno per la barba gratis: {A} affila il rasoio e li fa aspettare fino a notte."
    ],
    "perde": [
     "Il barbiere torna col carretto, si riprende la poltrona e {A} resta in piedi senza covo."
    ],
    "ferito": [
     "{A} tira la leva per sbaglio, la poltrona fa da catapulta e l'atterraggio lascia il sedere indolenzito."
    ],
    "male": [
     "I rivali chiedono una barba a testa, pagano bene e tornano in dieci: {A} apre bottega e molla l'oro."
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
  "Faro sul Lago": {
   "tag": "r",
   "canyon": {
    "ok": [
     "In cima al faro di {A} c'è la stufa accesa: fuori è bufera, dentro si beve cioccolata.",
     "Il faro di {A} gira la luce nel buio e i rumori strani si rivelano due gufi: tutti a nanna."
    ],
    "perde": [
     "Un fulmine prende la lanterna e il faro si spegne e si sbriciola: {A} era in barca."
    ],
    "ferito": [
     "Il fascio di luce gira tutta la notte in faccia a {A}: all'alba vede pallini dappertutto."
    ],
    "male": [
     "{A} resta a guardare le stelle dal faro, ci compra sopra tre telescopi e la miniera non interessa più."
    ]
   },
   "rivali": {
    "ok": [
     "{A} punta la luce del faro sui rivali: abbagliati, finiscono tutti nel lago a sguazzare.",
     "I rivali arrivano in barca, ma {A} sta in cima alla scala strettissima del faro: rinunciano."
    ],
    "perde": [
     "I rivali si presentano con la licenza di guardiani del faro e le chiavi: {A} fa fagotto."
    ],
    "ferito": [
     "Scendendo di corsa la scala a chiocciola del faro {A} fa trenta giri e si ritrova con la testa che frulla."
    ],
    "male": [
     "I rivali chiamano il guardiano del faro, che assume {A} a pulire il vetro: ogni giorno, fino a Natale."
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
  "Lavanderia": {
   "tag": "",
   "canyon": {
    "ok": [
     "Nella lavanderia di {A} le caldaie sono ancora calde: la banda dorme tra lenzuola profumate.",
     "Fuori grandina ma i panni appesi di {A} fanno da tenda e la stufa asciuga pure le scarpe."
    ],
    "perde": [
     "La caldaia scoppia in una nuvola di schiuma che porta via il tetto: {A} scappa gocciolando."
    ],
    "ferito": [
     "{A} si asciuga i piedi troppo vicino alla caldaia: dita rosse come peperoni."
    ],
    "male": [
     "{A} stira per prova una camicia, arriva la fila di mezza contea: ora gestisce la lavanderia, niente oro."
    ]
   },
   "rivali": {
    "ok": [
     "{A} tende le lenzuola bagnate davanti alla porta: i rivali ci sbattono uno dopo l'altro.",
     "I rivali aprono la porta, {A} apre il vapore e loro escono con i baffi flosci, senza vedere nulla."
    ],
    "perde": [
     "I rivali comprano la lavanderia per farsi lavare i calzini: ciao covo, {A} parte col bucato."
    ],
    "ferito": [
     "Nascondendosi in una cesta di panni sporchi, {A} si becca un odore che dura tre giorni."
    ],
    "male": [
     "I rivali infilano la mappa di {A} nella tinozza della lavandaia: pulitissima, e tutta bianca."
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
  "Cucina da Campo": {
   "tag": "",
   "canyon": {
    "ok": [
     "Sotto il telo della cucina da campo {A} tiene il fuoco acceso: fagioli caldi e banda contenta.",
     "Il temporale fa baccano, {A} ne fa di più coi coperchi: i coyote ci rinunciano e si va a letto."
    ],
    "perde": [
     "Una folata rovescia pentole e telone, e il carro cucina corre in discesa: addio covo di {A}."
    ],
    "ferito": [
     "Di notte {A} assaggia la minestra ancora bollente e si brucia la lingua."
    ],
    "male": [
     "{A} cucina fagioli tutta la notte, al mattino c'è la fila fino al fiume: apre una mensa, addio miniera."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali arrivano affamati, {A} gli riempie i piatti di fagioli e loro si addormentano sotto un albero.",
     "{A} mette tanto peperoncino nella pentola: i rivali assaggiano e passano la notte con la testa nel secchio."
    ],
    "perde": [
     "I rivali si portano via pentole, fornello e tavolone: senza cucina il covo di {A} non c'è."
    ],
    "ferito": [
     "Nascondendosi tra i sacchi {A} si rovescia in testa la farina: starnuti e capelli bianchi."
    ],
    "male": [
     "I rivali lasciano a {A} una pila di piatti da lavare alta come il canyon: finirà a Natale."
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
  "Serra dei Fiori": {
   "tag": "",
   "canyon": {
    "ok": [
     "Sotto i vetri della serra di {A} l'aria è tiepida: la banda dorme tra i gerani come in estate.",
     "La grandine batte sui vetri di {A} e non li rompe: dentro profuma di rose e si russa bene."
    ],
    "perde": [
     "La grandine frantuma i vetri della serra: {A} salva un vaso di margherite e basta."
    ],
    "ferito": [
     "Di notte {A} si gira nel sonno sopra un cespuglio di rose: spine nel fianco."
    ],
    "male": [
     "{A} fa fiorire un fiore rarissimo, vince la mostra dei fiori e diventa giardiniere a tempo pieno."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali entrano nella serra di {A}, starnutiscono per il polline e perdono tutti le mappe nei vasi.",
     "{A} si nasconde dietro le palme: i rivali annusano le rose, si commuovono e ne portano un mazzo alla mamma."
    ],
    "perde": [
     "I rivali portano via fiori e serra per una festa di nozze: {A} resta con la terra in mano."
    ],
    "ferito": [
     "Nascondendosi tra i vasi {A} fa cadere un cactus proprio sul piede."
    ],
    "male": [
     "I rivali organizzano un matrimonio nella serra, {A} prende il bouquet al volo e si sposa: basta oro."
    ]
   }
  },
  "Studio del Fotografo": {
   "tag": "",
   "canyon": {
    "ok": [
     "{A} si mette sui cuscini da posa dello studio, sotto il fondale col tramonto, e dorme al caldo.",
     "La tenda nera del fotografo copre {A} come una coperta: il temporale non lo si vede nemmeno."
    ],
    "perde": [
     "Il lampo del magnesio scoppia da solo e manda in fumo lo studio: {A} esce col viso color carbone."
    ],
    "ferito": [
     "Di notte scatta il lampo della macchina e {A} resta con pallini negli occhi fino a domani."
    ],
    "male": [
     "{A} posa davanti alla macchina e il fotografo offre un contratto da modello: si parte, niente miniera."
    ]
   },
   "rivali": {
    "ok": [
     "{A} mette in vetrina la foto dello sceriffo: i rivali le si consegnano con le mani in alto.",
     "I rivali entrano, {A} li mette in posa e dice di stare fermi: restano immobili un'ora intera."
    ],
    "perde": [
     "I rivali vogliono un ritratto di gruppo e si prendono lo studio per un mese: {A} va altrove."
    ],
    "ferito": [
     "{A} si nasconde dietro il fondale, che crolla col palo sulla testa: un bel bernoccolo tondo."
    ],
    "male": [
     "I rivali fanno fare a {A} un ritratto coi baffi finti: piace tanto che arriva una parte a teatro. Addio miniera."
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
  "Ufficio Postale": {
   "tag": "",
   "canyon": {
    "ok": [
     "{A} si chiude nell'ufficio postale, accende la stufa e dorme beatamente tra i sacchi di lettere.",
     "Il telegrafo ticchetta tutta la notte nell'ufficio di {A}: è come una ninna nanna."
    ],
    "perde": [
     "La cassa delle lettere si rovescia e l'ufficio postale ne è pieno fino al tetto: {A} non ci entra più."
    ],
    "ferito": [
     "Nel buio {A} si siede sul tampone dell'inchiostro e si alza con un timbro viola sul sedere."
    ],
    "male": [
     "{A} legge gli indirizzi così bene che il direttore offre il posto da postino: addio miniera."
    ]
   },
   "rivali": {
    "ok": [
     "{A} dice dallo sportello «La posta apre domani»: i rivali aspettano seduti, poi tornano a casa.",
     "I rivali entrano e {A} consegna una pila di cartoline arretrate: si mettono a leggerle e restano lì."
    ],
    "perde": [
     "I rivali fanno un reclamo, il direttore chiude l'ufficio: {A} si ritrova in strada con un timbro."
    ],
    "ferito": [
     "Per non farsi vedere {A} si infila sotto il bancone e prende la scossa dal telegrafo."
    ],
    "male": [
     "I rivali lasciano un pacco per la zia: {A} lo porta di persona, resta a pranzo e basta oro."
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
  "Cappelleria": {
   "tag": "r",
   "canyon": {
    "ok": [
     "{A} si mette tre cappelli uno sopra l'altro e le orecchie stanno calde: il gelo del canyon non si sente.",
     "La banda di {A} si stende sulle scatole dei cappelli: fuori il vento non ha nulla da portare via."
    ],
    "perde": [
     "Il vento entra nella cappelleria e porta via cappelli, insegna e mezzo tetto: {A} cambia covo."
    ],
    "ferito": [
     "Di notte {A} si siede su uno spillone da cappello e balza in piedi con un gran strillo."
    ],
    "male": [
     "{A} si guarda con un cappello di piume, si piace moltissimo e va in città a sfilare: niente miniera."
    ]
   },
   "rivali": {
    "ok": [
     "{A} mette in vetrina una fila di manichini col cappello: i rivali credono sia una banda enorme.",
     "I rivali entrano, provano i cappelli, si guardano allo specchio e si dimenticano di {A}."
    ],
    "perde": [
     "I rivali comprano la cappelleria con tutto il contenuto: {A} esce con un solo berretto."
    ],
    "ferito": [
     "Nascondendosi in un cilindro gigante {A} si incastra: ne esce a sera con le spalle tutte indolenzite."
    ],
    "male": [
     "I rivali provano i cappelli, {A} dà consigli così bene che apre la sfilata in città: miniera addio."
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
  "Nido d'Aquila": {
   "tag": "",
   "canyon": {
    "ok": [
     "Nel nido d'aquila di {A} c'è un letto di rami soffici e il panorama: i coyote sono un puntino giù.",
     "L'aquila copre la banda di {A} con un'ala come un ombrello: notte asciutta e altissima."
    ],
    "perde": [
     "Un colpo di vento stacca il nido dalla roccia: {A} scivola su una cengia e il nido se ne va."
    ],
    "ferito": [
     "L'aquila torna di notte e dà a {A} una beccata sul naso per farsi fare posto."
    ],
    "male": [
     "{A} cova l'uovo per scaldarsi, nasce un aquilotto che chiama «mamma»: addio miniera, c'è da fare."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali provano a salire, l'aquila apre le ali e loro cambiano idea: la banda di {A} applaude.",
     "Dal nido {A} vede i rivali venire da lontano, tira su la corda e li lascia guardare in su."
    ],
    "perde": [
     "I rivali prendono le uova in cambio di un cesto di pesci: l'aquila cambia casa e {A} scende."
    ],
    "ferito": [
     "Scendendo dal nido {A} si graffia il ginocchio sulla roccia."
    ],
    "male": [
     "I rivali salgono al nido, l'aquila li accoglie e {A} apre un osservatorio per turisti: addio miniera."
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
  "Amaca": {
   "tag": "",
   "canyon": {
    "ok": [
     "L'amaca di {A} sta tra due rocce e si dondola col vento: con la coperta sopra si dorme da re.",
     "Di notte per terra scorre il fango, ma l'amaca di {A} sta in alto e nessuna goccia la raggiunge."
    ],
    "perde": [
     "Una folata strappa i nodi e l'amaca parte come una vela: {A} è già a terra con la coperta."
    ],
    "ferito": [
     "Di notte {A} si gira nell'amaca, che fa la capriola: atterraggio di fianco e un gran dolore all'anca."
    ],
    "male": [
     "{A} dondola nell'amaca, vede le stelle e si mette a scrivere poesie: dell'oro non importa più."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali passano sotto l'amaca e non guardano in su: {A} dondola e li saluta con un piede.",
     "Un rivale sbircia, {A} finge di russare con una foglia in faccia: pensa a un turista e va."
    ],
    "perde": [
     "Un rivale pigro taglia le corde e si porta l'amaca per le sue sieste: {A} resta a piedi."
    ],
    "ferito": [
     "{A} salta giù in fretta, si impiglia nella rete dell'amaca e ne esce con la schiena a quadretti."
    ],
    "male": [
     "I rivali spingono piano l'amaca e cantano la ninna nanna: {A} dorme beatamente finché la caccia è finita."
    ]
   }
  },
  "Casetta per gli Uccellini": {
   "tag": "",
   "canyon": {
    "ok": [
     "La casetta degli uccellini è minuscola: {A} ci ripara gli stivali e il cappello, e dorme sotto l'albero.",
     "Gli uccellini di {A} fanno da sveglia al primo rumore strano: la banda si gira e dorme tranquilla."
    ],
    "perde": [
     "Il vento stacca la casetta e la porta giù per il burrone: {A} resta col becchime in mano."
    ],
    "ferito": [
     "Un passerotto scambia il ciuffo di {A} per il nido e ci porta dentro tre rametti."
    ],
    "male": [
     "{A} promette agli uccellini di vegliare sul nido fino alla schiusa: ci vogliono mesi, e la gara finisce."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali ridono: «Lì non ci sta nessuno» e tirano dritto, mentre {A} fa merenda dietro il tronco.",
     "Dalla casetta scatta un corvo che ruba il cappello al capo rivale: corrono via e {A} resta."
    ],
    "perde": [
     "I rivali staccano la casetta per i loro canarini: {A} saluta il covo più piccolo del mondo."
    ],
    "ferito": [
     "Spiando dal buco della casetta {A} si prende una beccata sul naso dal padrone di casa."
    ],
    "male": [
     "I rivali sentono {A} fischiare con gli uccellini e offrono un posto al circo: addio miniera."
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
  "Paesaggio Dipinto su Tela": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il paesaggio dipinto di {A} mostra un prato col sole: a guardarlo sembra già fare meno freddo.",
     "La tela di {A} è grande e fa da parete: dietro non tira vento, e la banda russa."
    ],
    "perde": [
     "La pioggia scioglie i colori e il paesaggio di {A} diventa una pozza blu. Covo finito."
    ],
    "ferito": [
     "Nel sonno {A} si appoggia sulla tela fresca: al mattino ha una montagna dipinta in faccia."
    ],
    "male": [
     "{A} fissa il prato dipinto e gli viene nostalgia di casa: la banda fa i bagagli stanotte."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali vedono nella tela una strada lunghissima e ci si avviano: {A} sorride dal retro.",
     "I rivali giurano di aver visto muoversi una mucca dipinta: era {A}, e loro corrono via spaventati."
    ],
    "perde": [
     "Il capo rivale si innamora del quadro, lo arrotola e lo porta nel salotto: {A} resta senza muro."
    ],
    "ferito": [
     "Per nascondersi {A} attraversa la tela, ci lascia un buco e una botta sul ginocchio."
    ],
    "male": [
     "I rivali scambiano {A} per il pittore e chiedono il ritratto del capo: viene così male che si scappa."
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
  "Orologio a Pendolo": {
   "tag": "r",
   "canyon": {
    "ok": [
     "{A} si chiude nella cassa dell'orologio: il tic tac copre i coyote e culla il sonno.",
     "L'orologio di {A} batte le ore così bene che la banda sa sempre quanto manca all'alba: e dorme."
    ],
    "perde": [
     "Il vento rovescia l'orologio, che si sfascia in mille molle: {A} tiene in mano il pendolo."
    ],
    "ferito": [
     "A mezzanotte batte dodici colpi dritti nell'orecchio di {A}: fischio fino a colazione."
    ],
    "male": [
     "{A} promette al paese di riparare l'orologio della piazza: ci vorrà un anno, niente più miniera."
    ]
   },
   "rivali": {
    "ok": [
     "{A} fa cantare il cucù cento volte: i rivali credono che sia già giovedì e corrono a un appuntamento.",
     "I rivali aspettano i nove rintocchi per entrare: {A} ferma le lancette e loro aspettano tutta la notte."
    ],
    "perde": [
     "I rivali vendono l'orologio a un collezionista: {A} salta fuori in tempo, ma il covo parte in carro."
    ],
    "ferito": [
     "Il pendolo oscilla dentro la cassa e picchietta sulla pancia di {A} per un'ora."
    ],
    "male": [
     "I rivali fanno rintoccare l'orologio a ogni minuto: {A} va a dormire in città e alla miniera non torna."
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
  "Orologio da Taschino": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} mostra l'orologio: «Sono già le dodici e cinque, sei in ritardo!». Il forestiero si scusa e va.",
     "L'orologio di {A} dondola davanti al forestiero, che si incanta a guardarlo e perde il duello."
    ],
    "perde": [
     "Il rivale si innamora dell'orologio: {A} lo cede in cambio della resa e del cappello."
    ],
    "ferito": [
     "{A} apre il coperchio con uno scatto e ci si chiude dentro un dito: che pizzico!"
    ],
    "male": [
     "Il forestiero paga l'orologio di {A} così tanto che ci scappa un frutteto intero: addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Con l'orologio {A} dà i turni alla banda, un'ora per uno: la galleria si riapre prima di cena.",
     "La cassa lucida dell'orologio di {A} manda un riflesso in un angolo buio: lì c'è una pepita."
    ],
    "perde": [
     "L'orologio di {A} scivola nell'acqua della galleria: un ultimo tic, e poi silenzio."
    ],
    "ferito": [
     "Per leggere l'ora al buio {A} avvicina il naso all'orologio e sbatte contro una trave."
    ],
    "male": [
     "L'orologio di {A} ricorda che è quasi l'ora di cena della zia: si risale e non si torna più."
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
  "Cappello a Tesa Larga": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} abbassa il cappello sugli occhi con aria minacciosa: il forestiero ricorda la pentola sul fuoco.",
     "{A} posa il cappellone su un paletto: il forestiero si sdraia alla sua ombra e si addormenta."
    ],
    "perde": [
     "Prima ancora che conti fino a tre, il vento porta il cappello di {A} nella contea vicina."
    ],
    "ferito": [
     "Senza vedere oltre la tesa del cappello, {A} finisce nella mangiatoia: ciuffo pieno di paglia."
    ],
    "male": [
     "Il cappello di {A} incanta una modista di passaggio: si apre insieme una cappelleria, addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "La frana fa piovere sassolini: il cappello a tesa larga di {A} fa da tettoia e la testa resta sana.",
     "{A} usa il cappello come un setaccio e raccoglie l'acqua che brilla: dentro ci sono pagliuzze d'oro."
    ],
    "perde": [
     "Il cappello di {A} finisce sotto una ruota del carrello: piatto come una frittata."
    ],
    "ferito": [
     "Al buio {A} si china sulla candela e il cappello non basta: ciuffo bruciacchiato."
    ],
    "male": [
     "{A} porta l'acqua al mulo nel cappello: la bestia si affeziona e insieme partono in gita. Addio oro."
    ]
   }
  },
  "Scopa": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} spazza la strada davanti al rivale: la polvere lo fa starnutire e il duello è finito.",
     "Con la scopa {A} fa cadere il cappello del forestiero: lui lo insegue e non torna."
    ],
    "perde": [
     "La vedova del saloon vede la scopa di {A}, dice che è la sua e se la riprende."
    ],
    "ferito": [
     "{A} agita la scopa come una spada e le setole finiscono nel naso: starnuti a raffica."
    ],
    "male": [
     "{A} spazza così bene che il saloon offre un posto fisso, con la stanza sopra: la miniera si scorda."
    ]
   },
   "miniera": {
    "ok": [
     "Con la scopa {A} spazza la sabbia dal binario e il carrello torna a correre con l'oro.",
     "{A} spazza un angolo buio e sotto la polvere compaiono pepite che nessuno aveva visto."
    ],
    "perde": [
     "{A} usa la scopa per puntellare un sasso: il manico si spezza in due con un crac."
    ],
    "ferito": [
     "Spazzando nella galleria {A} alza un nuvolone: occhi rossi e tosse tutto il pomeriggio."
    ],
    "male": [
     "La scopa di {A} scopre dei topolini appena nati: per non svegliarli non si scava più. Addio oro."
    ]
   }
  },
  "Campanaccio": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} suona il campanaccio: tutte le mucche arrivano e il forestiero scappa sui tetti.",
     "{A} scuote il campanaccio proprio mentre il rivale mira: lui salta e fa centro su una nuvola."
    ],
    "perde": [
     "Una mucca si innamora del campanaccio di {A}: ci infila il collo e se ne va a pascolare."
    ],
    "ferito": [
     "{A} suona il campanaccio vicino all'orecchio: un din don che non smette più."
    ],
    "male": [
     "Il campanaccio di {A} attira una mandria intera: ora c'è da badarla tutti i giorni. Addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "{A} si perde al buio e suona il campanaccio: i compagni seguono il din don fino a lì.",
     "Il mulo sente il campanaccio di {A}, crede che sia ora di pranzo e tira fuori il carrello."
    ],
    "perde": [
     "Il campanaccio di {A} si sgancia e rotola nel pozzo: un ultimo don, e silenzio."
    ],
    "ferito": [
     "Nella galleria il campanaccio rimbomba così forte che a {A} viene un gran mal di testa."
    ],
    "male": [
     "Il din don del campanaccio fa crollare sassi: la banda esce di corsa e {A} non ci rientra mai più."
    ]
   }
  },
  "Specchio": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} punta lo specchio al sole e abbaglia il forestiero, che colpisce la cassetta delle lettere.",
     "{A} mostra lo specchio al rivale: lui vede i suoi baffi storti e scappa a sistemarli."
    ],
    "perde": [
     "Il forestiero si guarda nello specchio di {A}, si trova bellissimo e se lo porta via."
    ],
    "ferito": [
     "{A} si guarda allo specchio per provare la faccia feroce e inciampa nel secchio: ginocchio ammaccato."
    ],
    "male": [
     "Nello specchio {A} vede una faccia da teatro e corre a fare il provino in città."
    ]
   },
   "miniera": {
    "ok": [
     "Con lo specchio {A} porta un raggio di sole fino in fondo alla galleria: ecco il filone.",
     "{A} infila lo specchio dietro l'angolo e vede che il passaggio è libero: si va."
    ],
    "perde": [
     "Un sasso cade sullo specchio di {A}: tanti piccoli specchi, tutti inutili."
    ],
    "ferito": [
     "Lo specchio di {A} rimanda la fiamma della candela negli occhi: macchie verdi per un'ora."
    ],
    "male": [
     "Lo specchio di {A} si rompe: per superstizione la banda torna a casa e non scava più."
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
  "Megafono": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "{A} grida nel megafono «Ci sono ciambelle al saloon!»: il forestiero corre via a prenderle.",
     "Col megafono {A} conta il tre così forte che il rivale salta per aria e perde il cappello."
    ],
    "perde": [
     "{A} appoggia il megafono a terra e passa un carro: esce schiacciato come una frittella."
    ],
    "ferito": [
     "{A} urla nel megafono per due minuti e resta senza voce, solo un sibilo."
    ],
    "male": [
     "La voce di {A} al megafono piace al circo di passaggio: si parte col carrozzone, addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Con il megafono {A} chiama i compagni nel buio: l'eco risponde e tutti si ritrovano.",
     "Il mulo dorme sul binario: {A} fa «sveglia!» nel megafono e il carrello riparte."
    ],
    "perde": [
     "Il megafono di {A} fa crollare la polvere e un sasso lo ammacca: ora è solo un imbuto rotto."
    ],
    "ferito": [
     "L'eco del megafono torna indietro e fa fischiare le orecchie di {A} come una locomotiva."
    ],
    "male": [
     "Il vocione di {A} fa franare sassi: meglio cambiare aria e andare a cantare in città."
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
  "Mazzo di Carte": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} propone al forestiero una partita al posto del duello: perde tre volte e scappa dalla rabbia.",
     "Il mazzo di {A} si sparpaglia in strada, il rivale corre a raccogliere le carte e perde il turno."
    ],
    "perde": [
     "Il forestiero chiede di giocare: {A} punta il mazzo e lo perde alla prima mano."
    ],
    "ferito": [
     "{A} mescola le carte in modo spettacolare e rimedia un taglietto sul dito. Ahi!"
    ],
    "male": [
     "Il mazzo di {A} piace al saloon: un posto da croupier, con la stanza e le frittelle comprese."
    ]
   },
   "miniera": {
    "ok": [
     "{A} lascia una carta a ogni bivio: la banda torna indietro senza perdersi, con il sacco d'oro.",
     "Il buio è lungo: {A} fa un trucco di magia, tutti si calmano e aprono insieme la galleria."
    ],
    "perde": [
     "Un soffio di vento sotterraneo porta via le carte di {A}: ne resta solo il jolly."
    ],
    "ferito": [
     "Per leggere le carte al buio {A} avvicina la candela: ciuffo bruciacchiato."
    ],
    "male": [
     "Giocando a carte nella galleria {A} vince un ranch: si parte a contare le mucche."
    ]
   }
  },
  "Cucchiaino": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} offre un cucchiaino di marmellata: il forestiero assaggia, chiede il bis e scorda il duello.",
     "Il cucchiaino di {A} riflette un raggio nell'occhio del rivale, che starnutisce e perde."
    ],
    "perde": [
     "Il forestiero prende il cucchiaino di {A} per il suo caffè e non lo restituisce più."
    ],
    "ferito": [
     "{A} tiene il cucchiaino in equilibrio sul naso per fare scena e inciampa: mento ammaccato."
    ],
    "male": [
     "Con il cucchiaino {A} assaggia la torta del saloon e resta nella giuria delle torte. ¦ Per la gola."
    ]
   },
   "miniera": {
    "ok": [
     "Con il cucchiaino {A} gratta la parete piano piano e una pagliuzza d'oro finisce nella tasca.",
     "{A} batte il cucchiaino sul tubo: tin tin, e i compagni nel buio sanno dove andare."
    ],
    "perde": [
     "Il cucchiaino di {A} cade tra le rotaie e il carrello lo appiattisce come una moneta."
    ],
    "ferito": [
     "{A} scava col cucchiaino per ore: il polso fa male e il pollice ha la vescica."
    ],
    "male": [
     "Scavando col cucchiaino {A} fa due conti: ci vorrebbero trecento anni. Si passa a fare il pane."
    ]
   }
  },
  "Stuzzicadenti": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} mastica lo stuzzicadenti con aria minacciosa: il forestiero non regge lo sguardo e si ritira.",
     "Il forestiero gonfia un palloncino per fare scena: {A} lo buca con lo stuzzicadenti e lui sobbalza e va."
    ],
    "perde": [
     "{A} spezza lo stuzzicadenti fra i denti per il nervoso: addio arma segreta."
    ],
    "ferito": [
     "{A} mastica lo stuzzicadenti e inciampa: la punta pizzica il labbro. Ahi!"
    ],
    "male": [
     "{A} posa con lo stuzzicadenti per un pittore: il quadro piace e si parte per le mostre. Addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "Lo stuzzicadenti di {A} si infila nella serratura del vecchio baule: clic, e dentro c'è oro.",
     "{A} infila lo stuzzicadenti in una fessura per segnarla: lì basta un colpetto e l'oro si stacca."
    ],
    "perde": [
     "Lo stuzzicadenti di {A} si rompe nel chiavistello: metà dentro e metà persa nel buio."
    ],
    "ferito": [
     "Al buio {A} cerca lo stuzzicadenti in tasca e lo trova con il dito. Puntura!"
    ],
    "male": [
     "Con lo stuzzicadenti {A} fa modellini di ponti: un'idea così bella che si lascia la miniera."
    ]
   }
  },
  "Piuma": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si avvicina e fa il solletico al forestiero con la piuma: lui ride fino a cadere. Vinto.",
     "La piuma di {A} finisce sotto il naso del rivale: starnuto, sparo in aria, duello perso."
    ],
    "perde": [
     "Il vento porta via la piuma di {A} proprio al momento del duello: addio."
    ],
    "ferito": [
     "{A} si fa il solletico da sé provando la piuma: ride così tanto che scivola sul sedere."
    ],
    "male": [
     "Il sindaco ride tanto col solletico che {A} gli fa con la piuma: posto fisso in municipio, addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "{A} alza la piuma nel buio: si piega da una parte, e di lì arriva l'aria dell'uscita.",
     "Con la piuma {A} spolvera piano la parete e sotto la sabbia compare una vena d'oro."
    ],
    "perde": [
     "La piuma di {A} vola giù nel pozzo, lenta lenta, e non c'è modo di riprenderla."
    ],
    "ferito": [
     "La piuma solletica il naso di {A} in galleria: starnuto contro la trave, fronte rossa."
    ],
    "male": [
     "La piuma dà a {A} un'idea morbidissima: si apre un allevamento di oche e la miniera chi la vuole."
    ]
   }
  },
  "Carota": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} offre la carota al cavallo del forestiero: il cavallo cambia padrone e il duello salta.",
     "La carota di {A} attira un coniglio tra i piedi del forestiero, che finisce nella fontana."
    ],
    "perde": [
     "Un mulo affamato passa e si mangia la carota di {A} in un boccone solo."
    ],
    "ferito": [
     "{A} punta la carota come una pistola, fa un passo indietro di troppo e sbatte il gomito."
    ],
    "male": [
     "Con la carota {A} si ritrova dietro venti conigli affezionati: c'è un recinto da fare, addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "Il mulo non vuole muoversi: {A} agita la carota davanti e il carrello pieno d'oro riparte.",
     "La carota di {A} attira un topo che corre verso l'uscita: basta seguirlo."
    ],
    "perde": [
     "Il mulo mangia la carota di {A} appena nel buio si sente il profumo. Fine carota."
    ],
    "ferito": [
     "{A} sgranocchia la carota dura come un sasso: un dente traballa."
    ],
    "male": [
     "Con la carota {A} scopre che il mulo sa solo seguirla: parte con lui per le fiere di paese."
    ]
   }
  },
  "Spazzolino": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} si lava i denti in mezzo alla strada: il forestiero, imbarazzato, se ne va.",
     "Con lo spazzolino {A} pulisce la targa del saloon così bene che il riflesso acceca il rivale."
    ],
    "perde": [
     "Il forestiero non ha mai visto uno spazzolino: lo compra da {A} per non combattere."
    ],
    "ferito": [
     "Nel gran sorriso di sfida {A} si infila lo spazzolino nel naso. Ahi, che starnuto!"
    ],
    "male": [
     "Il sorriso lucido di {A} incanta il dentista: si parte in giro a fargli pubblicità. Addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "Con lo spazzolino {A} spolvera il fossile trovato nella parete: sotto brilla una pepita.",
     "La leva del carrello è piena di fango: {A} la spazzola bene e il meccanismo si sblocca."
    ],
    "perde": [
     "Lo spazzolino di {A} cade nel fango nero della galleria e non si vuole più usare."
    ],
    "ferito": [
     "{A} si lava i denti al buio con lo spazzolino caduto nella polvere: che gusto di terra."
    ],
    "male": [
     "Con lo spazzolino {A} lucida le pietre così bene che un gioielliere offre un posto: addio miniera."
    ]
   }
  },
  "Fagiolo Secco": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} lancia un fagiolo secco sul cappello del forestiero: lui guarda in alto e perde il duello.",
     "Con il fagiolo {A} fa giochi di prestigio: il forestiero vuole capire il trucco e scorda il duello."
    ],
    "perde": [
     "Una gallina arriva di corsa e becca il fagiolo di {A} in un colpo solo."
    ],
    "ferito": [
     "{A} morde il fagiolo secco per fare scena: un dente dà un gran dolore."
    ],
    "male": [
     "Il fagiolo di {A} cade a terra e germoglia: la banda si ferma a fare l'orto per sempre."
    ]
   },
   "miniera": {
    "ok": [
     "{A} lascia cadere il fagiolo in un buco e sente subito tic: il fondo è vicino, ci si può calare.",
     "Il topo della galleria segue il fagiolo di {A} e indica il buco da cui passare."
    ],
    "perde": [
     "Il fagiolo di {A} scivola in una crepa: nessuna lente lo ritroverà."
    ],
    "ferito": [
     "{A} si infila il fagiolo nell'orecchio per tenerlo al sicuro, e non sente più da quel lato."
    ],
    "male": [
     "{A} butta il fagiolo in pentola per prova: esce una zuppa tale che si apre una trattoria. Addio oro."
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
  "Cactus in Vaso": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} mette il cactus in mezzo alla strada: il rivale, che ha il terrore delle spine, scappa.",
     "Al momento del duello il cactus di {A} fiorisce: il forestiero si commuove e va a chiamare la mamma."
    ],
    "perde": [
     "Il rivale si innamora del cactus in vaso: {A} glielo lascia in cambio della resa."
    ],
    "ferito": [
     "{A} abbraccia il cactus per fare scena: spine nella guancia tutto il giorno."
    ],
    "male": [
     "Il cactus di {A} fiorisce così bene che il fioraio offre un posto in bottega: addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "{A} mostra il cactus al mulo fermo, che per non sfiorarlo parte di corsa col carrello d'oro.",
     "Con le spine del cactus {A} segna la strada nella galleria: nessuno si perde."
    ],
    "perde": [
     "Il vaso di {A} cade sul binario e il carrello fa una marmellata di cactus."
    ],
    "ferito": [
     "Al buio {A} scambia il cactus per un sedile: che urlo nella galleria!"
    ],
    "male": [
     "{A} scopre che il cactus sta meglio al sole: lo porta a casa e di miniera non si parla più."
    ]
   }
  },
  "Nastro per Capelli": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si lega i capelli col nastro e fa una faccia così seria che il forestiero ci ripensa e va.",
     "Il nastro di {A} svolazza, il gatto del saloon ci salta sopra e fa cadere il rivale."
    ],
    "perde": [
     "Il vento strappa il nastro a {A} e lo porta al collo di un'oca che se la dà a zampe levate."
    ],
    "ferito": [
     "Il nastro di {A} è troppo stretto: la testa pulsa come un tamburo."
    ],
    "male": [
     "Con quel nastro {A} finisce nel concorso di bellezza del paese, vince e parte in tournée."
    ]
   },
   "miniera": {
    "ok": [
     "Con il nastro {A} lega la lanterna al polso: le mani libere, e via a staccare l'oro.",
     "{A} annoda il nastro a un chiodo per segnare il bivio giusto, e la banda torna salva."
    ],
    "perde": [
     "Il nastro di {A} si aggancia al carrello in corsa e sparisce nella galleria."
    ],
    "ferito": [
     "{A} stringe il nastro così forte che il polso diventa viola per ore."
    ],
    "male": [
     "Con il nastro {A} fa fiocchi ai minatori: nasce un negozio di regali, e si smette di scavare."
    ]
   }
  },
  "Matita Spuntata": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} disegna i baffi sul manifesto del forestiero: lui corre a protestare e il duello salta.",
     "Con la matita {A} scrive «Hai perso» sul palo: il rivale legge, ci crede e se ne va."
    ],
    "perde": [
     "Il forestiero deve firmare la resa: prende la matita di {A} e non la riporta."
    ],
    "ferito": [
     "{A} mastica la matita spuntata pensando alla mossa: una scheggia sotto il labbro."
    ],
    "male": [
     "Con la matita {A} fa il ritratto del sindaco, che ne vuole cento: c'è lavoro per anni, addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "Con la matita {A} disegna sul muro le curve della galleria: la banda non si perde più.",
     "{A} segna una croce dove la roccia suona vuota: dietro c'era proprio l'oro."
    ],
    "perde": [
     "La matita di {A} si spezza tra due sassi: resta solo il mozzicone inutile."
    ],
    "ferito": [
     "Nel buio {A} mette la matita dietro l'orecchio e ci sbatte contro un palo: ahi."
    ],
    "male": [
     "Disegnando nel buio {A} scopre la passione per le case e parte per la città a progettarle."
    ]
   }
  },
  "Tappo di Sughero": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} lancia il tappo di sughero sul naso del forestiero: lui starnutisce e perde il duello.",
     "Il tappo di {A} chiude la canna della pistola a salve del rivale: fa pfff e lui si arrende."
    ],
    "perde": [
     "Il tappo di {A} rotola nel tombino della strada: fine del piano segreto."
    ],
    "ferito": [
     "{A} stappa la gazzosa col tappo puntato male: il tappo torna in fronte."
    ],
    "male": [
     "Il tappo di {A} è così fortunato che un collezionista offre un posto nel suo museo di tappi."
    ]
   },
   "miniera": {
    "ok": [
     "L'acqua sgorga da un buco nella roccia: {A} ci ficca il tappo e la galleria non si allaga.",
     "{A} getta il tappo nel ruscello sotterraneo e lo segue: porta dritto all'uscita."
    ],
    "perde": [
     "Il tappo di {A} finisce sotto il carrello: resta schiacciato come una frittella."
    ],
    "ferito": [
     "{A} si infila il tappo nell'orecchio contro il rumore: uscirà domani, se va bene."
    ],
    "male": [
     "Col tappo {A} fa una barchetta con la vela: i bambini ne vogliono cento, e addio miniera."
    ]
   }
  },
  "Dentiera": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} tira fuori la dentiera e la fa battere: clac clac, il forestiero scappa senza voltarsi.",
     "{A} fa scattare la dentiera sulla tesa del cappello del rivale: clac, e il duello finisce in risate."
    ],
    "perde": [
     "Il nonno del forestiero riconosce la dentiera di {A}: è proprio la sua, e se la riporta a casa."
    ],
    "ferito": [
     "{A} si siede con la dentiera in tasca: quella scatta e pizzica la coscia. Ahia!"
    ],
    "male": [
     "Il paese adora la dentiera parlante di {A}: si parte in carrozzone a fare spettacoli. Addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "La dentiera di {A} morde la corda del carrello e la tiene salda finché tutti salgono.",
     "Clac clac nel buio: i compagni seguono il rumore della dentiera di {A} e si ritrovano."
    ],
    "perde": [
     "La dentiera di {A} cade nel pozzo e laggiù mastica sassi da sola."
    ],
    "ferito": [
     "Al buio {A} si siede sulla dentiera: clac, un morso sul sedere."
    ],
    "male": [
     "La dentiera di {A} spaventa i pipistrelli, che cacciano la banda: meglio non tornare mai più."
    ]
   }
  },
  "Bottone": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Il bottone di {A} salta dalla giacca al momento giusto e colpisce il barattolo. Duello vinto.",
     "A mezzogiorno {A} luccica il bottone al sole: il forestiero lo crede una stella e si arrende."
    ],
    "perde": [
     "Il rivale colleziona bottoni: prende quello di {A} e in cambio non combatte."
    ],
    "ferito": [
     "{A} tira un bottone per fare scena: cadono i calzoni, ci inciampa e si sbuccia un ginocchio."
    ],
    "male": [
     "Senza quel bottone i calzoni di {A} cascano in piazza: per la vergogna si parte subito."
    ]
   },
   "miniera": {
    "ok": [
     "{A} lascia il bottone lucido sul bivio: al ritorno brilla e indica la strada giusta.",
     "Il bottone di {A} cade tra le rotaie, fa tic e scopre un vuoto dietro il muro: oro!"
    ],
    "perde": [
     "Il bottone di {A} salta nel buio e non si ritrova più, neppure con la candela."
    ],
    "ferito": [
     "{A} si china a raccogliere il bottone e sbatte la testa sulla trave."
    ],
    "male": [
     "Cercando il bottone {A} sbuca nella bottega di un sarto, che offre un posto: addio miniera."
    ]
   }
  },
  "Sonaglio": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "{A} agita il sonaglio e il forestiero crede a un serpente: sale su un barile e non scende più.",
     "Il sonaglio di {A} sveglia il bebè del rivale: deve correre a cullarlo, duello rinviato."
    ],
    "perde": [
     "Il bambino della locandiera vuole il sonaglio di {A}, e non lo lascia più."
    ],
    "ferito": [
     "{A} agita il sonaglio con foga e se lo dà sul naso. Che botta."
    ],
    "male": [
     "Il sonaglio di {A} piace a tutti i bambini del paese: le mamme offrono un posto fisso, addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "{A} agita il sonaglio nel buio: il mulo lo segue fino al carrello, e si riparte.",
     "Il sonaglio di {A} fa rimbombare la volta vuota: lì dietro c'è la camera con l'oro."
    ],
    "perde": [
     "Il sonaglio di {A} finisce sotto una frana: un ultimo trillo, poi solo sassi."
    ],
    "ferito": [
     "Il sonaglio di {A} rimbomba nella galleria e il mal di testa dura fino al tramonto."
    ],
    "male": [
     "Il sonaglio di {A} attira i coyote nella galleria: meglio tornare in città e restarci."
    ]
   }
  },
  "Pannocchia": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} fa scoppiettare la pannocchia sul fuoco: il forestiero crede a una sparatoria e scappa.",
     "Con la pannocchia {A} richiama le galline sotto i piedi del forestiero, che cade."
    ],
    "perde": [
     "Una mucca si mangia la pannocchia di {A} in un morso solo."
    ],
    "ferito": [
     "{A} mette la pannocchia nella fondina, si siede e se la trova sotto. Ahi!"
    ],
    "male": [
     "Con la pannocchia {A} fa popcorn per tutti e la fila non finisce mai: l'oro lo cerchino gli altri."
    ]
   },
   "miniera": {
    "ok": [
     "Il mulo si ferma in galleria: {A} gli agita la pannocchia davanti e riparte al trotto.",
     "I chicchi di {A} lasciati per terra segnano la strada fino all'uscita."
    ],
    "perde": [
     "I topi della miniera mangiano la pannocchia di {A} chicco dopo chicco."
    ],
    "ferito": [
     "{A} mordicchia la pannocchia al buio e si scheggia un dente su un chicco duro."
    ],
    "male": [
     "Un chicco di {A} germoglia in galleria: si torna su a coltivare il mais in campagna."
    ]
   }
  },
  "Uovo Sodo": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} offre l'uovo sodo al forestiero che ha fame: si fa la pace a tavola e niente duello.",
     "{A} fa rotolare l'uovo in strada: il forestiero lo pesta, scivola e va a pulirsi gli stivali."
    ],
    "perde": [
     "Il forestiero si mangia l'uovo di {A} con un pizzico di sale e ringrazia."
    ],
    "ferito": [
     "{A} rompe l'uovo sodo sulla propria fronte per spaventare il rivale: l'uovo resta intero, la fronte no."
    ],
    "male": [
     "L'uovo di {A} è il più perfetto mai visto: vince la fiera e si parte per una cucina di città."
    ]
   },
   "miniera": {
    "ok": [
     "Fame in galleria: {A} divide l'uovo sodo con tutti e la banda ritrova la forza di scavare.",
     "L'uovo rotola di mano a {A} e sparisce con un tonfo: c'è un buco nascosto, e la banda lo scansa."
    ],
    "perde": [
     "Un sasso cade sull'uovo di {A}: resta una poltiglia piena di polvere."
    ],
    "ferito": [
     "{A} mangia l'uovo di fretta nel buio e va di traverso: un singhiozzo lungo."
    ],
    "male": [
     "Sbucciando l'uovo {A} pensa che a casa c'è la frittata: si risale e non si scende più."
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
  "Boomerang": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} lancia il boomerang, che fa il giro del saloon e porta via il cappello del rivale.",
     "A mezzogiorno il boomerang di {A} torna fischiando: il forestiero scappa a gambe levate."
    ],
    "perde": [
     "Il boomerang di {A} fa un giro e finisce nel carro del latte, che se ne va al galoppo."
    ],
    "ferito": [
     "Al duello {A} lancia il boomerang per fare scena: esce dalla piazza, fa il giro e torna. Sulla nuca."
    ],
    "male": [
     "Il boomerang di {A} incanta i bambini del paese: ora tocca insegnare a tutti, uno per uno."
    ]
   },
   "miniera": {
    "ok": [
     "{A} lancia il boomerang nel tunnel: torna asciutto, quindi là davanti non c'è acqua.",
     "Il boomerang di {A} colpisce il masso in alto, che rotola via e libera il passaggio."
    ],
    "perde": [
     "Il boomerang di {A} entra in un cunicolo e da quel giorno non torna più."
    ],
    "ferito": [
     "Nella galleria stretta il boomerang di {A} rimbalza subito sul naso. Ahi!"
    ],
    "male": [
     "Il boomerang di {A} sveglia i pipistrelli, che inseguono la banda fin sotto il letto di casa."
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
  "Scudo di Ferro": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Il forestiero lancia pomodori: {A} li para con lo scudo di ferro e il rivale resta senza munizioni.",
     "Lo scudo di {A} riflette il sole: il forestiero non vede più niente e va a cercare un ombrello."
    ],
    "perde": [
     "Il forestiero usa lo scudo di {A} come vassoio per i pasticcini e se lo porta via."
    ],
    "ferito": [
     "Lo scudo di {A} è pesante: il braccio si addormenta e non si sveglia fino a cena."
    ],
    "male": [
     "Il barbiere usa lo scudo di {A} come specchio e offre un posto in bottega: addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Cadono sassi dal soffitto: {A} alza lo scudo e sotto ci sta tutta la banda.",
     "Con lo scudo {A} spinge la ghiaia davanti e apre un varco fino al filone."
    ],
    "perde": [
     "Un masso cade sullo scudo di {A} e lo piega in due: ormai è una ciotola, e nemmeno bella."
    ],
    "ferito": [
     "Lo scudo rimbomba sotto i sassi: a {A} fischiano le orecchie."
    ],
    "male": [
     "Lo scudo di {A} scivola come una slitta per la galleria: si sbuca sul fiume e si va dritti a pescare."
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
  "Banjo": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "{A} attacca una canzone col banjo: il forestiero non resiste, balla, e il duello salta.",
     "Col banjo {A} suona la marcia nuziale: il rivale si commuove e corre a sposarsi."
    ],
    "perde": [
     "{A} batte il tempo col banjo sul barile, la cassa si spacca in due e non suona più."
    ],
    "ferito": [
     "Una corda del banjo di {A} schiocca e colpisce il naso. Ahia!"
    ],
    "male": [
     "Il banjo di {A} piace così tanto che il saloon offre un palco ogni sera: la miniera non interessa più."
    ]
   },
   "miniera": {
    "ok": [
     "La lanterna è spenta e la banda si è sparsa: {A} suona il banjo e tutti tornano seguendo la musica.",
     "La musica del banjo di {A} sveglia il mulo, che ricomincia a tirare il carrello."
    ],
    "perde": [
     "Il banjo di {A} finisce in un pozzo e risponde con un lungo plin da laggiù."
    ],
    "ferito": [
     "{A} suona per ore per non pensare al buio: le dita sono tutte vesciche."
    ],
    "male": [
     "Il banjo di {A} fa cadere sassi a tempo di musica: si esce e si va a cantare in città."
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
  "Armonica": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} suona una melodia triste all'armonica: il forestiero piange e se ne va.",
     "L'armonica di {A} attira il cane del rivale, che ulula e il padrone si arrende per la vergogna."
    ],
    "perde": [
     "Il rivale chiede di provare l'armonica di {A} e, soffiando troppo, la rompe."
    ],
    "ferito": [
     "{A} soffia nell'armonica senza respirare: gira la testa e si cade seduti."
    ],
    "male": [
     "L'armonica di {A} commuove una vedova ricca, che invita a suonare in casa: addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "{A} suona l'armonica e l'eco indica quale tunnel è libero.",
     "La paura sale in galleria: {A} attacca un motivetto e tutti tornano a scavare di buon umore."
    ],
    "perde": [
     "L'armonica di {A} si riempie di polvere, fa solo un rantolo e va buttata."
    ],
    "ferito": [
     "{A} soffia nell'armonica piena di terra: un colpo di tosse che non finisce più."
    ],
    "male": [
     "L'orchestra del paese sente l'armonica di {A} fin dalla miniera e offre un posto: addio oro."
    ]
   }
  },
  "Ombrello": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} apre l'ombrello di colpo davanti al forestiero: lui salta indietro e finisce nel barile.",
     "Con l'ombrello {A} fa ombra al forestiero accaldato: lui ringrazia, si appisola e addio duello."
    ],
    "perde": [
     "Un colpo di vento porta l'ombrello di {A} sopra il campanile, e non scende più."
    ],
    "ferito": [
     "{A} apre l'ombrello per fare scena al duello: si chiude da solo, con il naso dentro."
    ],
    "male": [
     "Con l'ombrello aperto {A} cammina sul filo per gioco: il circo offre un posto, e si va."
    ]
   },
   "miniera": {
    "ok": [
     "Gocce e sassolini cadono dal soffitto: {A} apre l'ombrello e la banda passa senza bagnarsi.",
     "Con il manico dell'ombrello {A} aggancia la lanterna caduta e si torna a vedere."
    ],
    "perde": [
     "Un sasso bucherella l'ombrello di {A}: ormai è solo uno scheletro di ferro."
    ],
    "ferito": [
     "{A} apre l'ombrello nel tunnel stretto e le stecche pizzicano l'orecchio."
    ],
    "male": [
     "{A} ripara con l'ombrello un professore di grotte: si parte insieme a studiare stalattiti. Addio oro."
    ]
   }
  },
  "Barile": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} fa rotolare il barile per la strada: il forestiero salta sul portico e non scende più.",
     "A mezzogiorno {A} sbuca dal barile vuoto e urla: il rivale scappa col cappello in mano."
    ],
    "perde": [
     "Qualcuno di molto pesante si siede sul barile di {A}: restano solo le doghe."
    ],
    "ferito": [
     "{A} si infila nel barile per nascondersi e il coperchio pesta il sedere. Che male."
    ],
    "male": [
     "Nel barile di {A} l'oste mette la limonata: posto fisso da barista, addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "Il barile di {A} raccoglie l'acqua che gocciola e la galleria non si allaga.",
     "{A} fa rotolare il barile sul pavimento in discesa: sbatte sul muro vuoto, dietro c'è l'oro."
    ],
    "perde": [
     "Il barile di {A} parte in discesa nel tunnel: lo si sente rotolare ancora oggi, sempre più giù."
    ],
    "ferito": [
     "{A} spinge il barile pesante e si ritrova con la schiena curva."
    ],
    "male": [
     "{A} entra nel barile e scivola fino al fiume, dove un pescatore offre pane, sole e un mestiere."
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
  "Sella": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si siede sulla sella posata su un barile con aria minacciosa: al forestiero tremano le ginocchia.",
     "La sella di {A} è così bella che il forestiero vuole provarla: scivola e finisce nella fontana."
    ],
    "perde": [
     "Il cavallo del forestiero si innamora della sella di {A}: se ne va con quella in groppa."
    ],
    "ferito": [
     "{A} monta la sella sul barile per scherzo, il barile rotola: sedere dolorante."
    ],
    "male": [
     "Il sellaio vede la sella di {A} e offre un posto in bottega: addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "La scarpata della galleria è ripida: {A} usa la sella come slitta e arriva al filone.",
     "{A} mette la sella sul mulo stanco, che torna volentieri a tirare il carrello."
    ],
    "perde": [
     "La sella di {A} si aggancia al carrello in discesa e se ne va con lui."
    ],
    "ferito": [
     "{A} si siede sulla sella in discesa e sbatte la testa sulla trave."
    ],
    "male": [
     "Con la sella {A} cavalca il mulo fino alla fiera dei cavalli, se ne innamora e ci resta a lavorare."
    ]
   }
  },
  "Canna da Pesca": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Con la lenza {A} pesca il cappello del forestiero: senza quello lui non si batte.",
     "La canna di {A} aggancia la pipa del rivale e la porta via: lui la insegue fino al paese vicino."
    ],
    "perde": [
     "Un pesce nell'abbeveratoio tira la canna di {A} giù con sé, e non torna su."
    ],
    "ferito": [
     "L'amo della canna di {A} si impiglia nei pantaloni e punge il sedere: ahi!"
    ],
    "male": [
     "Il figlio del rivale vuole imparare a pescare: {A} parte con la canna e la miniera non interessa."
    ]
   },
   "miniera": {
    "ok": [
     "Con la canna {A} pesca il sacchetto d'oro caduto nel pozzo.",
     "{A} allunga la canna oltre la frana e aggancia la leva che apre il passaggio."
    ],
    "perde": [
     "{A} pesca nel pozzo della miniera e tira su un sasso enorme: vince il sasso, la canna è in due pezzi."
    ],
    "ferito": [
     "{A} lancia la lenza nel pozzo e pesca la propria orecchia: rossa e grossa come una trota."
    ],
    "male": [
     "Dal ruscello della galleria {A} tira su trote giganti: c'è la fila da friggere, addio miniera."
    ]
   }
  },
  "Cuscino": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si mette il cuscino in faccia e fa il fantasma: il forestiero, che ci crede, scappa.",
     "Il cuscino di {A} esplode di piume, il rivale starnutisce e il duello è finito."
    ],
    "perde": [
     "Il forestiero assonnato prende il cuscino di {A} per un riposino e lo tiene."
    ],
    "ferito": [
     "{A} si abbraccia il cuscino, ci inciampa sopra e batte il mento sul barile."
    ],
    "male": [
     "{A} posa il capo sul cuscino un attimo prima del duello: si risveglia a fine stagione."
    ]
   },
   "miniera": {
    "ok": [
     "Il mulo ha sonno: {A} gli mette il cuscino sotto la testa, lui fa un sonnellino e poi tira bene.",
     "{A} lega il cuscino alla testa e passa sotto le travi basse senza paura."
    ],
    "perde": [
     "Il cuscino di {A} finisce nell'acqua della galleria e diventa un macigno."
    ],
    "ferito": [
     "{A} si riposa in galleria sul cuscino, morbido fuori e col sasso dentro: collo storto da un lato."
    ],
    "male": [
     "Il cuscino di {A} è così morbido che la banda si addormenta in galleria e si rinuncia a scavare."
    ]
   }
  },
  "Pezzo di Sapone": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} fa scivolare il sapone sotto gli stivali del forestiero: gambe all'aria, duello rimandato a Natale.",
     "A mezzogiorno {A} fa bolle di sapone: il rivale ci soffia dentro come un bambino e perde."
    ],
    "perde": [
     "Il forestiero, che non si lava da un mese, si porta via il sapone di {A}."
    ],
    "ferito": [
     "{A} mette il sapone in tasca, ci scivola sopra e atterra sul gomito."
    ],
    "male": [
     "Col sapone di {A} si apre la prima lavanderia della contea: padroni, e addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "La ruota del carrello stride e non gira: {A} la insapona e riparte come seta.",
     "Con il sapone {A} unge il masso, che scivola via e libera il passaggio."
    ],
    "perde": [
     "{A} posa il sapone vicino all'acqua della miniera: la galleria si riempie di schiuma, il sapone è finito."
    ],
    "ferito": [
     "{A} si insapona la faccia in miniera e finisce l'acqua: occhi rossi come due pomodori."
    ],
    "male": [
     "Il sapone di {A} profuma tutta la galleria: i minatori vogliono bagni a turno, e c'è da gestirli."
    ]
   }
  },
  "Mazza da Croquet": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Con la mazza {A} centra il barattolo al primo colpo: il forestiero resta a bocca aperta e se ne va.",
     "{A} propone una partita a croquet al posto del duello: il rivale perde e se ne va offeso."
    ],
    "perde": [
     "Il rivale adora la mazza di {A} e se la porta via per il suo prato."
    ],
    "ferito": [
     "{A} prepara il colpo di mazza più elegante del West, manca la palla e prende uno stinco. Il proprio."
    ],
    "male": [
     "Con la mazza {A} vince il torneo del paese: si parte a giocare di contea in contea."
    ]
   },
   "miniera": {
    "ok": [
     "Con la mazza {A} dà un colpo secco al catenaccio arrugginito e il cancelletto si apre.",
     "Il carrello pieno d'oro non parte: {A} gli dà un colpo di mazza da croquet sulla ruota, ed è buca."
    ],
    "perde": [
     "{A} prova a scavare con la mazza da croquet: la testa di legno rotola via, resta un bastone."
    ],
    "ferito": [
     "La mazza di {A} rimbalza sul soffitto e torna sulla zucca."
    ],
    "male": [
     "{A} usa i sassi come palle e si fissa col gioco: si aprono i campi da croquet in pianura."
    ]
   }
  },
  "Vassoio del Saloon": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} fa girare il vassoio come uno specchio al sole: il forestiero non ci vede più.",
     "Il vassoio di {A} para le torte del rivale una a una, e lui resta senza."
    ],
    "perde": [
     "L'oste passa di lì, vede il suo vassoio in mano a {A} e lo riprende."
    ],
    "ferito": [
     "{A} fa girare il vassoio su un dito per stupire il rivale: tre giri perfetti, poi il piede."
    ],
    "male": [
     "Con quel vassoio {A} fa l'equilibrio perfetto: l'oste assume, con vitto e alloggio."
    ]
   },
   "miniera": {
    "ok": [
     "{A} mette il vassoio sopra la testa e la frana di sassolini scivola via.",
     "Il vassoio di {A} fa da setaccio: restano le briciole d'oro."
    ],
    "perde": [
     "Il vassoio di {A} fa da slittino, va troppo veloce e sparisce nel buio."
    ],
    "ferito": [
     "{A} usa il vassoio come slittino nella galleria in discesa: arriva in fondo coi calzoni che fumano."
    ],
    "male": [
     "Il vassoio di {A} porta panini ai minatori, che applaudono: tocca servirne altri cento ogni giorno."
    ]
   }
  },
  "Coperta": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} lancia la coperta in testa al forestiero, che gira in tondo cercando l'uscita fino a sera.",
     "A mezzogiorno {A} stende la coperta e apparecchia un picnic: il rivale si siede e la pace è fatta."
    ],
    "perde": [
     "Il rivale freddoloso si avvolge nella coperta di {A} e se la porta a casa."
    ],
    "ferito": [
     "{A} inciampa nella coperta e rotola fino al palo: fianco ammaccato."
    ],
    "male": [
     "{A} si avvolge nella coperta su un carro fermo: al risveglio la contea è lontanissima."
    ]
   },
   "miniera": {
    "ok": [
     "Il freddo sale in galleria: con la coperta {A} scalda tutti e si continua a scavare.",
     "{A} usa la coperta come sacco, ci carica le pepite e le porta fuori."
    ],
    "perde": [
     "{A} stende la coperta sul carrello per stare comodi: il carrello parte, comodissimo, senza nessuno."
    ],
    "ferito": [
     "Sotto la coperta {A} suda troppo, esce e prende un raffreddore."
    ],
    "male": [
     "Con la coperta {A} copre un cucciolo di coyote trovato in galleria: ora ha una mascotte da crescere."
    ]
   }
  },
  "Penna d'Oca": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} fa il solletico al forestiero con la penna: lui ride fino a perdere il cappello.",
     "Con la penna {A} scrive una lettera d'amore per il rivale: si commuove e se ne va."
    ],
    "perde": [
     "Il forestiero firma la resa e si tiene la penna d'oca di {A} come ricordo."
    ],
    "ferito": [
     "{A} punta la penna troppo in alto e l'inchiostro finisce negli occhi."
    ],
    "male": [
     "Con la penna {A} scrive una poesia sul duello: il giornale offre un posto, e addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "{A} disegna con la penna le svolte del tunnel: la banda torna indietro senza sbagliare.",
     "La penna di {A} si piega al soffio dell'aria: da quella parte c'è l'uscita."
    ],
    "perde": [
     "La penna di {A} finisce nella pozza nera e non scrive mai più."
    ],
    "ferito": [
     "{A} prende appunti al buio con la penna d'oca, sul foglio e poi sul pollice: puntura blu."
    ],
    "male": [
     "Con la penna {A} racconta la frana a un editore di passaggio: c'è un libro da finire, addio miniera."
    ]
   }
  },
  "Sacchetto di Biglie": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} sparge le biglie sulla strada: il forestiero fa un capitombolo e si arrende.",
     "Con le biglie {A} propone una partita per terra: il rivale perde e corre a casa a piangere."
    ],
    "perde": [
     "I bambini del paese vedono le biglie di {A}: ognuno ne prende una e sono finite."
    ],
    "ferito": [
     "Il sacchetto si rompe e {A} scivola sulle proprie biglie: sedere dolorante."
    ],
    "male": [
     "Le biglie di {A} conquistano i bambini del paese: ora c'è da arbitrare ogni partita, addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "{A} posa una biglia nella galleria: lei rotola, gira a destra e si ferma contro una pepita.",
     "Con le biglie {A} segna la strada e nel buio luccicano fino all'uscita."
    ],
    "perde": [
     "Il sacchetto si apre sull'orlo del pozzo: {A} sente le biglie cadere una per una, tin, tin, tin."
    ],
    "ferito": [
     "{A} perde una biglia al buio e la ritrova subito, col tallone: volo e caviglia gonfia."
    ],
    "male": [
     "Le biglie di {A} finiscono nel formicaio e tocca restare a cercarle: fine della caccia."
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
  "Fiore all'Occhiello": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} offre il fiore al forestiero: lui si intenerisce, piange e rinuncia al duello.",
     "Il fiore di {A} fa starnutire il rivale proprio mentre tira: colpisce la banderuola."
    ],
    "perde": [
     "Il rivale regala il fiore di {A} alla cameriera del saloon e se ne va con lei."
    ],
    "ferito": [
     "Un'ape viene al fiore di {A} e gli lascia un ricordo sul naso."
    ],
    "male": [
     "Il fiore di {A} fa innamorare la cameriera: si parte con lei per la città, e l'oro addio."
    ]
   },
   "miniera": {
    "ok": [
     "Il fiore di {A} si piega verso l'aria fresca: di là c'è l'uscita.",
     "Il mulo sente profumo di fiore e segue {A} fino in cima, col carrello d'oro."
    ],
    "perde": [
     "Il fiore di {A} al buio della miniera perde un petalo dopo l'altro: l'ultimo diceva «non m'ama»."
    ],
    "ferito": [
     "{A} si china sul fiore per sentirne il profumo e sbatte nella trave."
    ],
    "male": [
     "{A} annaffia il fiore con l'acqua della miniera e quello triplica: si apre un chiosco, addio oro."
    ]
   }
  },
  "Baffi Finti": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Con i baffi finti {A} sembra un pistolero famoso: il forestiero chiede l'autografo e va.",
     "I baffi di {A} volano col vento sotto il naso del forestiero, che starnutisce fino a sera."
    ],
    "perde": [
     "Il barbiere vede i baffi di {A}, li crede di un cliente e li porta via."
    ],
    "ferito": [
     "{A} stacca i baffi finti con uno strappo troppo energico: labbro in fiamme."
    ],
    "male": [
     "Con i baffi {A} vince il concorso di baffi della contea: ora si va in giro a mostrarli."
    ]
   },
   "miniera": {
    "ok": [
     "I baffi di {A} si muovono con l'aria: dove vibrano c'è l'uscita.",
     "Il mulo si spaventa dei baffi di {A} e scatta avanti col carrello d'oro."
    ],
    "perde": [
     "I baffi finti di {A} restano appiccicati alla parete: adesso quella roccia ha un'aria distinta."
    ],
    "ferito": [
     "In galleria fa caldo e la colla dei baffi cuoce: a {A} resta un labbro rosso a forma di baffo."
    ],
    "male": [
     "La scuola vede i baffi di {A}, si fida subito e affida una classe di bambini: addio miniera."
    ]
   }
  },
  "Calzino Bucato": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si toglie il calzino bucato e lo sventola: il forestiero scappa tappandosi il naso.",
     "Con il calzino pieno di sassi {A} fa cadere il barattolo al primo lancio."
    ],
    "perde": [
     "Il cane del rivale porta via il calzino di {A} e lo seppellisce in giardino."
    ],
    "ferito": [
     "Dal buco del calzino di {A} spunta un sassolino che fa venire una vescica."
    ],
    "male": [
     "{A} rammenda il calzino in pubblico: il sarto offre un posto e la caccia all'oro finisce."
    ]
   },
   "miniera": {
    "ok": [
     "{A} riempie il calzino di ghiaia dorata: ci sta più oro di quanto si pensava.",
     "Con il calzino appeso al chiodo {A} segna il bivio, e nessuno si perde."
    ],
    "perde": [
     "{A} mette il calzino bucato sulla lanterna per fare luce soffusa: soffusa un attimo, poi cenere."
    ],
    "ferito": [
     "{A} cammina col calzino bucato su ghiaia tagliente: alluce graffiato."
    ],
    "male": [
     "Il calzino di {A} si riempie d'oro e poi si rompe: di fronte a tanta sfortuna si parte per la città."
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
  "Pipa che Fa le Bolle": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Una bolla di {A} finisce sul naso del forestiero: lui starnutisce, spara al cielo e perde.",
     "A mezzogiorno {A} fa tante bolle: il rivale le insegue come un bambino, e il duello è vinto."
    ],
    "perde": [
     "Il figlio del forestiero vuole la pipa delle bolle: {A} gliela lascia per la resa."
    ],
    "ferito": [
     "{A} aspira la pipa al contrario e beve sapone: singhiozzo con le bolle."
    ],
    "male": [
     "Le bolle di {A} divertono così tanto il paese che i bambini non fanno più partire la banda."
    ]
   },
   "miniera": {
    "ok": [
     "{A} fa una bolla: galleggia verso l'aria fresca e indica la via d'uscita.",
     "Le bolle di {A} scoppiano sulla parete umida e scoprono una pepita lucida."
    ],
    "perde": [
     "Un sasso cade proprio sulla pipa: {A} fa l'ultima bolla e la guarda salire con commozione."
    ],
    "ferito": [
     "{A} fa una bolla enorme in galleria, si avvicina per ammirarla: scoppia, e un occhio piange sapone."
    ],
    "male": [
     "Le bolle di {A} finiscono nell'acqua sotterranea e la schiuma riempie la galleria: si va a fare il bucato."
    ]
   }
  },
  "Papillon": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si aggiusta il papillon con gran calma: il forestiero si sente fuori posto e se ne va.",
     "Il papillon a pois di {A} fa girare la testa al forestiero, che perde il conto e il duello."
    ],
    "perde": [
     "Il cuoco del saloon vede il papillon di {A}, dice che era il suo e se lo riprende."
    ],
    "ferito": [
     "{A} stringe il papillon troppo forte: faccia viola e voce da paperella."
    ],
    "male": [
     "Col papillon {A} pare di casa al saloon: l'oste mette in mano un vassoio, addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Con il papillon {A} lega la lanterna al petto, e le mani restano libere per scavare.",
     "{A} cerca l'uscita della miniera: il papillon svolazza verso destra, e a destra c'è l'aria buona."
    ],
    "perde": [
     "Il papillon di {A} finisce nella pozza più nera della miniera: ora è un pipistrello, e vola via."
    ],
    "ferito": [
     "{A} si aggiusta il papillon al buio e sbatte il gomito contro la trave."
    ],
    "male": [
     "Con il papillon {A} trova un vecchio teatro sotto terra: si riapre lo spettacolo, addio oro."
    ]
   }
  },
  "Pettine": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si pettina con calma mentre aspetta il rivale: quello perde la pazienza e va via.",
     "Con il pettine e un foglio {A} suona una marcetta: il forestiero marcia via dietro il suono."
    ],
    "perde": [
     "Il forestiero spettinato ruba il pettine di {A} e scappa a rifarsi il ciuffo."
    ],
    "ferito": [
     "{A} si pettina prima del duello e il pettine si incastra: ne viene via un ciuffo intero."
    ],
    "male": [
     "Il barbiere vede come {A} si pettina e offre le forbici: in coda ci sono già dieci teste."
    ]
   },
   "miniera": {
    "ok": [
     "Con i denti del pettine {A} raschia la sabbia e affiorano pagliuzze dorate.",
     "{A} passa il pettine sulle rotaie: il din din richiama il resto della banda."
    ],
    "perde": [
     "{A} prova a setacciare l'oro col pettine: al primo sasso i denti saltano tutti, uno dietro l'altro."
    ],
    "ferito": [
     "{A} si pettina al buio della miniera col pettine sbagliato, che era un riccio: testa a puntini."
    ],
    "male": [
     "Pettinando il mulo {A} scopre di amare gli animali: ora ci sono cavalli in fila per la piega."
    ]
   }
  },
  "Cavatappi": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} stappa la gazzosa del forestiero col cavatappi: lo spruzzo lo lava e il duello è finito.",
     "{A} stappa col cavatappi dieci gazzose di fila: il forestiero ne beve troppe e corre via."
    ],
    "perde": [
     "L'oste vede il cavatappi di {A} e se lo prende per il bancone."
    ],
    "ferito": [
     "{A} fa ruotare il cavatappi al dito come una pistola: al terzo giro stappa il dito."
    ],
    "male": [
     "Col cavatappi {A} è così veloce che il saloon offre un posto al banco: addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "Con il cavatappi {A} estrae la pietra che tappa il passaggio come fosse un sughero.",
     "{A} avvita il cavatappi nel vecchio tappo di un bidone: dentro c'è polvere d'oro."
    ],
    "perde": [
     "{A} gira il cavatappi nella roccia: entra benissimo. Uscire, invece, non esce più."
    ],
    "ferito": [
     "{A} si mette il cavatappi in tasca, ci si siede sopra in galleria e balza su fino al soffitto."
    ],
    "male": [
     "Col cavatappi {A} apre una sorgente di gazzosa: tocca imbottigliarla tutta, e ci vorranno anni."
    ]
   }
  },
  "Trombetta Stonata": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "A mezzogiorno {A} soffia la trombetta stonata: il forestiero si tappa le orecchie e scappa.",
     "Alla trombetta di {A} rispondono tutti gli asini della contea: nessuno sente il via, duello annullato."
    ],
    "perde": [
     "Il sindaco, assordato, sequestra la trombetta di {A} e la chiude in cassaforte."
    ],
    "ferito": [
     "{A} soffia così forte nella trombetta che resta senza fiato e con le guance doloranti."
    ],
    "male": [
     "La trombetta di {A} suona così male che il sindaco la vuole alla parata, per ridere: contratto a vita."
    ]
   },
   "miniera": {
    "ok": [
     "Persi nel buio? {A} suona la trombetta stonata e tutti accorrono, per farla smettere.",
     "Il mulo odia la trombetta di {A}: per sfuggirle tira il carrello fino in cima."
    ],
    "perde": [
     "Un sasso schiaccia la trombetta di {A}: fa un ultimo «perepè», stranamente intonato."
    ],
    "ferito": [
     "L'eco della trombetta di {A} rimbalza in galleria: orecchie che fischiano."
    ],
    "male": [
     "La trombetta di {A} fa crollare un po' di galleria: la banda vota, e si va a suonare altrove."
    ]
   }
  },
  "Fazzoletto": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si soffia il naso con un fragore: il forestiero crede a un cannone e si tuffa sotto un carro.",
     "{A} sventola un fazzoletto bianco, il rivale festeggia troppo presto e inciampa: duello vinto."
    ],
    "perde": [
     "Il forestiero ha il raffreddore: {A} presta il fazzoletto per educazione e non lo rivede più."
    ],
    "ferito": [
     "{A} si asciuga il sudore col fazzoletto pieno di sabbia: occhi irritati."
    ],
    "male": [
     "Una signora raccoglie il fazzoletto di {A}: un ballo tira l'altro, e la miniera si scorda."
    ]
   },
   "miniera": {
    "ok": [
     "Nel polverone {A} si copre il naso col fazzoletto e guida tutti fuori.",
     "{A} annoda il fazzoletto al palo del bivio giusto, e al ritorno nessuno sbaglia."
    ],
    "perde": [
     "{A} sventola il fazzoletto per farsi vedere dalla banda: una corrente d'aria se lo porta in fondo al pozzo."
    ],
    "ferito": [
     "{A} si asciuga la fronte col fazzoletto usato per le pepite: è come lavarsi con la grattugia."
    ],
    "male": [
     "Con il fazzoletto {A} fascia la zampa di un mulo, e il padrone lo regala: ora c'è da badargli."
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
  "Cappello di Paglia": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} lancia il cappello di paglia: il rivale lo crede un uccello e spara al cielo. Vinto.",
     "Sotto il cappello di paglia {A} fa un pisolino in piedi: il forestiero si annoia e va."
    ],
    "perde": [
     "Una capra di passaggio si mangia il cappello di paglia di {A}."
    ],
    "ferito": [
     "Il cappello di paglia di {A} punge la nuca: prurito tutto il giorno."
    ],
    "male": [
     "La fattoria vede il cappello di paglia di {A} e offre un posto al volo: addio miniera."
    ]
   },
   "miniera": {
    "ok": [
     "{A} usa il cappello di paglia come cesto e porta fuori le pepite.",
     "Il cappello di {A} fa da ventaglio: scaccia il fumo della lanterna e si vede l'uscita."
    ],
    "perde": [
     "Il cappello di {A} vola vicino alla lanterna e si accartoccia in cenere."
    ],
    "ferito": [
     "Un sassolino cade dal soffitto e {A} conta sul cappello di paglia: bernoccolo, con paglia intorno."
    ],
    "male": [
     "Con la paglia del cappello {A} fa un nido: le galline si affezionano, c'è un pollaio da tirare su."
    ]
   }
  },
  "Elastico": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} lancia l'elastico sul naso del forestiero: lui starnutisce e il duello è vinto.",
     "Con l'elastico {A} tira un sassolino al campanello: il rivale si volta e perde."
    ],
    "perde": [
     "L'elastico di {A} si spezza a metà sfida e resta un pezzetto in mano."
    ],
    "ferito": [
     "{A} tende l'elastico come una fionda, ma dalla parte sbagliata: segno rosso sulle dita."
    ],
    "male": [
     "Il sarto vede che {A} con l'elastico ha mira e pazienza: offre un posto in bottega, addio oro."
    ]
   },
   "miniera": {
    "ok": [
     "{A} lega con l'elastico la lanterna alla cintura e scava con due mani.",
     "Con l'elastico {A} tiene insieme il sacchetto d'oro che si stava aprendo."
    ],
    "perde": [
     "L'elastico di {A} chiude il sacco delle pepite: «flap», e scappa nel buio della galleria."
    ],
    "ferito": [
     "{A} tende l'elastico per misurare la galleria: è più corta del previsto, e il naso ne porta il segno."
    ],
    "male": [
     "Con l'elastico {A} inventa giochi per i figli dei minatori: nessun genitore lascia più partire."
    ]
   }
  },
  "Cartolina": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} mostra al rivale la cartolina del mare: lui si commuove e parte subito per la spiaggia.",
     "Con la cartolina {A} fa riflettere il sole sul viso del forestiero, che non vede più e perde."
    ],
    "perde": [
     "Il forestiero spedisce la cartolina di {A} alla sua mamma: non torna più."
    ],
    "ferito": [
     "{A} sventola la cartolina per distrarre il rivale e si taglia il dito col bordo: saluti e bacini."
    ],
    "male": [
     "Guardando la cartolina del mare {A} capisce che basta: biglietto di sola andata."
    ]
   },
   "miniera": {
    "ok": [
     "Sul retro della cartolina c'è la pianta della miniera: {A} trova il filone.",
     "{A} passa la cartolina nella fessura e sente l'aria: di là c'è l'uscita."
    ],
    "perde": [
     "La cartolina di {A} cade nell'acqua e l'inchiostro si scioglie in una macchia blu."
    ],
    "ferito": [
     "Per guardare la cartolina al buio {A} avvicina la candela: punta del naso scottata."
    ],
    "male": [
     "La cartolina della zia ricorda a {A} che c'è la torta a casa: si risale e si torna in famiglia."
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
  "Attrice Famosa": {
   "tag": "r",
   "saloon": {
    "ok": [
     "L'attrice sviene in modo magnifico sopra la rissa: tutti corrono a soccorrerla e {A} finisce la torta in pace. ¦ Applausi meritati.",
     "Il conto? L'attrice recita una scena madre, l'oste piange e strappa il foglio di {A}."
    ],
    "scappa": [
     "Un impresario al saloon applaude l'attrice e le offre una tournée. Due bauli, un inchino, e saluta {A}."
    ],
    "ferito": [
     "L'attrice insegna a {A} a schivare le torte con una piroetta: un giro di troppo, caviglia storta."
    ],
    "male": [
     "L'attrice scopre che {A} fa benissimo l'albero: contratto per cento recite, in giro per il West."
    ]
   },
   "sceriffo": {
    "ok": [
     "L'attrice traveste {A} da vecchia zia col cappellino: lo sceriffo offre il braccio per attraversare.",
     "Lo sceriffo chiede di {A}: l'attrice gli dedica un monologo, lui asciuga una lacrima e se ne va."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma si innamora dell'attrice: nozze e viaggio lontano. Restano due confetti."
    ],
    "ferito": [
     "Per nascondere {A} l'attrice mette il cerone da scena: faccia rigida come una maschera."
    ],
    "male": [
     "L'attrice giura in lacrime che {A} ha preso il treno. La città ci crede: tocca prenderlo davvero."
    ]
   }
  },
  "Astronoma": {
   "tag": "",
   "saloon": {
    "ok": [
     "L'astronoma guarda il baro col cannocchiale e vede le carte nella manica: {A} si riprende la posta.",
     "Al conto, l'astronoma annuncia un'eclissi: tutti escono a guardare e l'oste perde il filo. {A} non paga. ¦ L'eclissi era domani."
    ],
    "scappa": [
     "L'abbaino del saloon è perfetto per le stelle: l'astronoma saluta {A} e non scende più."
    ],
    "ferito": [
     "L'astronoma indica una cometa in piena rissa: {A} guarda in su e la torta va dritta su per il naso."
    ],
    "male": [
     "L'astronoma mostra a {A} gli anelli di Saturno: si compra un cannocchiale e la miniera non interessa più."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo cerca {A}, l'astronoma gli presta il cannocchiale: lui resta a fissare la luna fino a notte.",
     "L'astronoma giura che {A} ha le stelle a favore: lo sceriffo, superstizioso, lascia perdere."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma l'astronoma gli parla di stelle cadenti: partono a cercarne una e non tornano."
    ],
    "ferito": [
     "L'astronoma nasconde {A} sul tetto fino a sera: un raffreddore che fa tremare i vetri."
    ],
    "male": [
     "L'astronoma legge nelle stelle che a {A} tocca il mare. Con le stelle non si discute: si parte."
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
  "Mungitrice": {
   "tag": "",
   "saloon": {
    "ok": [
     "La mungitrice porta un secchio di latte fresco al tavolo: {A} si rimette in sesto e la rissa si ferma.",
     "La mungitrice mira col latte dritto negli occhi del baro: confessa tutto e {A} si riprende i soldi."
    ],
    "scappa": [
     "L'oste vuole latte fresco ogni mattina: la mungitrice lascia a {A} mezzo secchio e prende servizio."
    ],
    "ferito": [
     "La mungitrice lava la torta dalla faccia di {A} con un getto di latte su per il naso: starnuti a raffica."
    ],
    "male": [
     "La mungitrice presenta a {A} la sua mucca preferita: amore a prima vista, e nasce una latteria."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo cerca {A}, ma la mungitrice offre latte e biscotti: tre bicchieri e va a fare il pisolino.",
     "Lo sceriffo cerca {A}, ma la mungitrice lo siede sullo sgabello e gli insegna a mungere: ci prende gusto."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} e assaggia il latte: chiede in moglie la mungitrice, e lei dice subito sì."
    ],
    "ferito": [
     "La mungitrice nasconde {A} tra le mucche: una codata dopo l'altra, naso rosso tutto il pomeriggio."
    ],
    "male": [
     "La mungitrice, per una mucca nuova, dice allo sceriffo dove dorme {A}: la banda fa fagotto."
    ]
   }
  },
  "Pescatrice": {
   "tag": "",
   "saloon": {
    "ok": [
     "La pescatrice butta l'amo sopra la rissa e pesca il portafoglio di {A} prima che sparisca.",
     "La pescatrice vince la gara del racconto più grosso: il premio è un banco di torte per {A}."
    ],
    "scappa": [
     "Un pescatore promette alla pescatrice un lago pieno di trote: lei saluta {A} dalla canoa."
    ],
    "ferito": [
     "La pescatrice lancia la lenza per salvare {A} dalla mischia e aggancia il colletto: collo tirato."
    ],
    "male": [
     "La pescatrice porta {A} al fiume: tanta pace, tanti pesci, e l'oro non interessa più."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo cerca {A}, ma la pescatrice gli racconta di un luccio enorme: lui corre al fiume.",
     "La pescatrice sventola un pesce enorme davanti allo sceriffo: lui lo compra e non pensa a {A}."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} e sospira per un pesce d'oro mai preso: la pescatrice parte con lui a cercarlo."
    ],
    "ferito": [
     "La pescatrice nasconde {A} sotto le reti: odore di trota per tre giorni."
    ],
    "male": [
     "La pescatrice, per vendere una trota, regala allo sceriffo l'indirizzo di {A}: meglio remare lontano."
    ]
   }
  },
  "Panettiera": {
   "tag": "",
   "saloon": {
    "ok": [
     "La panettiera, abituata a infornare, non sbaglia un lancio di torta: {A} vince la battaglia.",
     "La panettiera sforna ciambelle calde per tutti: rissa finita, {A} si rimette in forze."
    ],
    "scappa": [
     "Il saloon vuole il pane fresco ogni alba: la panettiera saluta {A} e si mette ai forni."
    ],
    "ferito": [
     "La panettiera tira la torta per difendere {A} e sbaglia di poco: crema dentro le orecchie."
    ],
    "male": [
     "La panettiera offre a {A} metà del forno: tra lievito e zucchero, della miniera non si ricorda più."
    ]
   },
   "sceriffo": {
    "ok": [
     "La panettiera copre {A} con un sacco di farina: lo sceriffo vede un sacco e starnutisce.",
     "Lo sceriffo entra cercando {A}, la panettiera gli mette in mano una ciambella calda: ha finito il turno."
    ],
    "scappa": [
     "Tra una ciambella e l'altra lo sceriffo si dichiara alla panettiera: nozze, e {A} resta a digiuno."
    ],
    "ferito": [
     "La panettiera nasconde {A} nella madia: ne esce con l'impasto fino ai capelli."
    ],
    "male": [
     "La panettiera rivela allo sceriffo che {A} non ha pagato il pane: un mese a impastare, addio oro."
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
  "Violinista": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il violinista attacca un valzer e la rissa diventa un ballo: {A} si ritrova con la torta più grande.",
     "Il violinista vince la gara di musica del saloon: il premio va a pagare la cena di {A}."
    ],
    "scappa": [
     "Il saloon offre al violinista un palco fisso il sabato: lui accetta e lascia {A}."
    ],
    "ferito": [
     "Il violinista agita l'archetto tra le torte volanti e solletica il naso di {A}: starnuti a non finire."
    ],
    "male": [
     "Il violinista insegna a {A} una canzone tanto bella che si parte in giro a suonare: niente miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il violinista suona una serenata e lo sceriffo si commuove: asciuga l'occhio e lascia andare {A}.",
     "Lo sceriffo cerca {A}, ma il violinista attacca la sua canzone preferita: balla e dimentica il resto."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} canticchiando: il violinista scopre una voce d'oro e parte in tournée con lui."
    ],
    "ferito": [
     "Per coprire i passi di {A} il violinista suona fortissimo: orecchie che ronzano tutto il giorno."
    ],
    "male": [
     "Il violinista, per far tornare la rima, canta dov'è nascosta la banda di {A}: tutti a casa."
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
  "Ventriloquo": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il ventriloquo fa parlare la torta: «Non lanciatemi!», i litiganti si spaventano e {A} la mangia.",
     "Il ventriloquo fa dire al baro «Ho imbrogliato» con la sua bocca: {A} riprende tutta la posta."
    ],
    "scappa": [
     "Il padrone offre al ventriloquo uno spettacolo fisso: lui tira fuori il pupazzo e pianta {A}."
    ],
    "ferito": [
     "Il ventriloquo fa dire «fifone» a un cowboy: la torta di risposta prende {A}, occhi che bruciano di panna."
    ],
    "male": [
     "Il ventriloquo regala a {A} un pupazzo: amore a prima vista, e si parte in tournée."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il ventriloquo fa parlare il cavallo dello sceriffo: «Andiamo a casa!». Lui obbedisce, e {A} passa. ¦ Il cavallo aveva sonno.",
     "Il ventriloquo fa gridare «Al fuoco!» dalla banca: lo sceriffo corre là e si scorda di {A}."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma il pupazzo gli dà buoni consigli: se lo porta a casa, ventriloquo compreso."
    ],
    "ferito": [
     "Il ventriloquo fa parlare il baule con dentro {A}: lo spettacolo dura ore, crampo al polpaccio."
    ],
    "male": [
     "Il ventriloquo fa dire a {A} «Sono stato io!». Lo sceriffo ci crede: un mese a spazzare la piazza."
    ]
   }
  },
  "Direttore del Coro": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il direttore alza la bacchetta: i litiganti cantano in coro, la torta è salva e {A} fa il bis.",
     "Il direttore mette {A} nel coro per la gara di canto: vince il premio, e con quello la cena."
    ],
    "scappa": [
     "Il saloon vuole un coro fisso: il direttore lascia {A} e raduna venti cowboy stonati."
    ],
    "ferito": [
     "Il direttore fa fare a {A} l'acuto finale per fermare la rissa: senza voce fino a domani."
    ],
    "male": [
     "Il direttore scopre che {A} ha una voce d'oro: si parte in tournée, altro che miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il direttore invita lo sceriffo a cantare da basso: si emoziona, sbaglia il verso e dimentica {A}.",
     "Lo sceriffo cerca {A}, ma il direttore veste lo sceriffo da corista: quello canta e non fa domande."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} fischiettando stonato: il direttore non lo sopporta e va con lui a dargli lezioni."
    ],
    "ferito": [
     "Per coprire la fuga, il direttore fa cantare tutti nelle orecchie di {A}: un fischio che dura ore."
    ],
    "male": [
     "Il direttore nomina {A} solista del coro: prove mattina e sera, e per la miniera non resta tempo."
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
  "Il Coyote": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il coyote di {A} ruba la torta in volo, la mangia sul tavolo e tutti ridono: rissa finita.",
     "Il coyote fiuta salame nella manica del baro: tira, ed esce pure un mazzo di assi. {A} incassa."
    ],
    "scappa": [
     "Fuori dal saloon una coyotina ulula: il coyote saluta {A} e va a mettere su famiglia."
    ],
    "ferito": [
     "Il coyote corre a difendere {A} e sbaglia morso: uno strappo dietro e un pizzico sul sedere."
    ],
    "male": [
     "Il coyote convince {A} che la vita libera è meglio: si ulula insieme nella prateria, altro che miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il coyote porta allo sceriffo il suo cappello rubato: quello, commosso, lo ringrazia e lascia {A}.",
     "Lo sceriffo cerca {A}, il coyote gli sfila gli stivali e corre: la caccia cambia direzione."
    ],
    "scappa": [
     "Lo sceriffo offre al coyote una bistecca a sera: lui molla {A} senza guardarsi indietro."
    ],
    "ferito": [
     "Il coyote si mette a dormire addosso a {A} nel nascondiglio: peli e prurito per giorni."
    ],
    "male": [
     "Il coyote ulula davanti al nascondiglio di {A}: accorre tutta la città. Si scappa di notte."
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
  "Lo Spaventapasseri": {
   "tag": "",
   "saloon": {
    "ok": [
     "Lo spaventapasseri fa da scudo alle torte con pazienza di paglia: {A} finisce la merenda in pace.",
     "Lo spaventapasseri siede al posto di {A} e fissa il baro senza battere ciglio: quello smette di barare."
    ],
    "scappa": [
     "Un contadino riconosce lo spaventapasseri di {A} al bancone e se lo riporta nel campo di mais."
    ],
    "ferito": [
     "Lo spaventapasseri perde paglia addosso a {A}: prurito dalle orecchie alle caviglie."
    ],
    "male": [
     "{A} vede quanto è tranquillo lo spaventapasseri e sceglie la vita nei campi: niente miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "{A} si mette in posa accanto allo spaventapasseri: lo sceriffo saluta due pupazzi e va.",
     "Lo sceriffo cerca {A}, trova lo spaventapasseri con lo stesso cappello e fa il verbale a un sacco."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma i corvi lo assalgono: si porta via lo spaventapasseri per tenerli lontani."
    ],
    "ferito": [
     "{A} si nasconde dentro lo spaventapasseri: paglia in ogni tasca e starnuti a catena."
    ],
    "male": [
     "Un corvo gracchia sullo spaventapasseri che nasconde {A}: lo sceriffo sbircia, e la caccia è finita."
    ]
   }
  },
  "La Capra": {
   "tag": "r",
   "saloon": {
    "ok": [
     "La capra mangia in un boccone le carte segnate del baro: si ridanno le carte e {A} vince.",
     "La capra mangia il conto con gran gusto: l'oste non trova più il totale e offre tutto a {A}."
    ],
    "scappa": [
     "Fuori dal saloon c'è un orto pieno di cavoli: la capra saluta {A} e non si schioda più."
    ],
    "ferito": [
     "La capra carica a testa bassa e sbaglia bersaglio: a {A} resta il sedere indolenzito."
    ],
    "male": [
     "La capra convince {A} che in montagna si sta meglio: si apre un caseificio, altro che miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "La capra mangia il manifesto di {A} e il mandato: lo sceriffo, senza carte, torna a casa. ¦ Niente carte, niente legge.",
     "Lo sceriffo entra a cercare {A}, la capra gli mangia la cravatta: esce a comprarne una nuova."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} con un cavolo in tasca: la capra segue il cavolo fino in caserma e ci resta."
    ],
    "ferito": [
     "{A} si nasconde dietro la capra: un calcetto nello stinco e un passo zoppo."
    ],
    "male": [
     "La capra bela felice dove si nasconde {A}: lo sceriffo accorre, e la banda va a mungere altrove."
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
  "Il Testimone di Nozze": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il testimone si alza per un brindisi di gazzosa lunghissimo: la rissa si ferma ad ascoltare e {A} cena. ¦ Discorso di quaranta minuti.",
     "Il testimone usa i confetti che ha in tasca per fermare la rissa: tutti a raccoglierli, {A} passa."
    ],
    "scappa": [
     "Al saloon c'è un matrimonio: il testimone piange, lancia il riso e parte con gli sposi. {A} resta col riso."
    ],
    "ferito": [
     "Il testimone festeggia {A} con una pioggia di riso: chicchi negli stivali, si cammina sulle punte."
    ],
    "male": [
     "Il testimone trascina {A} a un banchetto di nozze di tre giorni: si mangia e la miniera si dimentica."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il testimone giura che {A} era in chiesa con lui: con quella faccia seria, lo sceriffo ci crede.",
     "Lo sceriffo cerca {A}, il testimone gli mostra l'album delle nozze: dopo pagina trenta se ne va."
    ],
    "scappa": [
     "Lo sceriffo si sposa sabato e cerca un testimone: lui accetta subito e abbandona {A}."
    ],
    "ferito": [
     "Il testimone nasconde {A} sotto il velo della sposa: starnuti e un fiocco sulla testa."
    ],
    "male": [
     "Il testimone, abituato a dire il vero davanti a tutti, rivela dove sta {A}: la banda prende il treno."
    ]
   }
  },
  "Il Serpente a Sonagli": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il serpente scuote la coda e i litiganti restano immobili: {A} si prende la torta più bella.",
     "Il serpente sbuca dalla manica del baro e le carte volano: {A} si riprende quello che aveva perso."
    ],
    "scappa": [
     "Il serpente trova una crepa calda dietro la stufa, ci si infila e saluta {A} con un sonaglio."
    ],
    "ferito": [
     "Il serpente si arrotola al braccio di {A} per consolazione e ci si addormenta: formicolio per ore."
    ],
    "male": [
     "Il serpente spaventa tutto il saloon e il conto dei danni va a {A}: un anno di lavoro per saldare."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo entra cercando {A}, sente i sonagli e sale su una sedia: non scende più per la paura.",
     "Il serpente si arrotola sugli stivali dello sceriffo: lui resta fermo e {A} passa di lato."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma offre al serpente il suo cassetto caldo: il serpente non esce più."
    ],
    "ferito": [
     "Il serpente si nasconde nello stivale di {A}: un solletico che fa saltare su un piede solo."
    ],
    "male": [
     "Il serpente suona i sonagli proprio dove sta {A}: accorrono tutti, e bisogna cambiare città."
    ]
   }
  },
  "Il Rospo": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il rospo salta sul tavolo, gracida e la torta finisce sul baro: {A} vince la mano.",
     "Il rospo prende le mosche attorno alla torta: l'oste è così contento che offre la cena a {A}."
    ],
    "scappa": [
     "Il rospo sente l'acqua fresca dell'abbeveratoio e ci si tuffa: a {A} arriva l'ultimo schizzo."
    ],
    "ferito": [
     "Il rospo salta in testa a {A} per scampare alle torte: ciuffo appiccicoso tutto il giorno."
    ],
    "male": [
     "{A} bacia il rospo in cerca di magia: niente. Si parte a baciare rospi in tutti gli stagni del West."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il rospo salta nel cappello dello sceriffo: lui corre fuori urlando e {A} finisce la cena.",
     "Lo sceriffo cerca {A}, il rospo lo fissa senza battere ciglio: a disagio, se ne va."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, vede il rospo e se lo tiene come barometro: se gracida, piove."
    ],
    "ferito": [
     "{A} si nasconde nello stagno col rospo: scarpe piene d'acqua fino al tramonto."
    ],
    "male": [
     "Il rospo gracida fortissimo proprio dove sta {A}: lo sceriffo arriva, e la banda torna a casa."
    ]
   }
  },
  "Quello delle Barzellette": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il barzellettiere racconta quella del cammello: i litiganti ridono, mollano le torte e {A} mangia.",
     "Il barzellettiere fa ridere il baro che lascia cadere le carte dalla manica: {A} riprende i soldi."
    ],
    "scappa": [
     "Il saloon paga a risata: il barzellettiere lascia {A} e sale su un tavolo come spettacolo fisso."
    ],
    "ferito": [
     "La barzelletta è così lunga che {A} si addormenta sulle carte: al risveglio ha un asso stampato in fronte."
    ],
    "male": [
     "Una barzelletta sul conto arriva all'oste, che se la prende: {A} paga lavorando, addio miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il barzellettiere attacca quella del pappagallo: lo sceriffo ride fino alle lacrime e non vede {A}.",
     "Lo sceriffo chiede di {A}, il barzellettiere risponde con una barzelletta: quello ride e perde il filo."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma vuole sapere come finisce la barzelletta: se la fa raccontare a casa sua."
    ],
    "ferito": [
     "Il barzellettiere, nascosto con {A}, sussurra la sua migliore: a forza di non ridere, viene il singhiozzo."
    ],
    "male": [
     "Il barzellettiere scherza sul naso dello sceriffo, che per ripicca trova {A} e sequestra tutte le pale."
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
  "Venditore di Cappelli": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il cappellaio mette un cappellone su {A}: la torta si spiaccica sulla tesa e la faccia è salva.",
     "Il cappellaio vede tre assi sotto il cappello del baro: {A} si riprende la posta."
    ],
    "scappa": [
     "Al saloon sono tutti a testa nuda: il venditore ci apre un negozio, e a {A} fa lo sconto da ex."
    ],
    "ferito": [
     "Il venditore calca su {A} un cappello contro le torte, ma è stretto: segno rosso sulla fronte."
    ],
    "male": [
     "Il venditore offre a {A} di girare il West vendendo cappelli: un mestiere troppo elegante."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il venditore regala allo sceriffo un cappello nuovo: lui si specchia e non vede {A} passare. ¦ Gli sta benissimo.",
     "Lo sceriffo cerca {A}, ma il cappellaio calca allo sceriffo tre cappelli: quello non vede più niente."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} con un cappello nuovo messo storto: il venditore lo segue per insegnargli a portarlo."
    ],
    "ferito": [
     "Il cappellaio nasconde {A} in una pila di cappelliere: crollo, e una scatola in testa."
    ],
    "male": [
     "Il cappellaio descrive allo sceriffo il cappello di {A}, misura compresa: preso, e tanti saluti."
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
  "Mugnaio": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il mugnaio scuote il grembiule: nuvola di farina, la rissa non vede più niente e {A} cena.",
     "Il mugnaio pesa la posta del baro sulla bilancia del mulino e trova l'imbroglio: {A} incassa."
    ],
    "scappa": [
     "Il vento si alza e le pale girano: il mugnaio si scusa con {A} e torna al mulino."
    ],
    "ferito": [
     "Il mugnaio difende {A} con un sacco di farina che si apre: un attacco di starnuti."
    ],
    "male": [
     "Il mugnaio offre a {A} un posto a macinare: pane caldo tutti i giorni, l'oro non serve."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il mugnaio infarina {A} da capo a piedi: lo sceriffo vede un fantasma e scappa.",
     "Lo sceriffo cerca {A}, il mugnaio lo invita a girare la macina: dopo un'ora lo sceriffo non ha più fiato."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} e confida che sogna un mulino: il mugnaio parte con lui per insegnargli."
    ],
    "ferito": [
     "Il mugnaio nasconde {A} tra i sacchi del mulino: un topolino gli dà un morsetto al naso di passaggio."
    ],
    "male": [
     "Il mugnaio fa notare allo sceriffo le impronte di farina di {A}: la banda finisce dritta in caserma."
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
  "Bibliotecaria": {
   "tag": "",
   "saloon": {
    "ok": [
     "La bibliotecaria fa «ssh!»: la rissa si zittisce come in sala di lettura e {A} finisce la torta. ¦ Vale anche per le torte.",
     "La bibliotecaria trova in un manuale il trucco del baro: {A} riprende tutta la posta."
    ],
    "scappa": [
     "Nel saloon c'è uno scaffale di libri in disordine: la bibliotecaria si mette all'opera e pianta {A}."
    ],
    "ferito": [
     "La bibliotecaria alza un'enciclopedia contro le torte, ma il tomo scivola sul piede di {A}."
    ],
    "male": [
     "La bibliotecaria presta a {A} un romanzo lunghissimo: tre mesi di lettura, miniera scordata."
    ]
   },
   "sceriffo": {
    "ok": [
     "La bibliotecaria chiede allo sceriffo il libro in prestito da nove anni: lui scappa e lascia {A}.",
     "La bibliotecaria presta allo sceriffo un romanzo d'amore: tra una lacrima e l'altra si scorda di {A}."
    ],
    "scappa": [
     "Lo sceriffo vuole imparare a leggere: la bibliotecaria accetta di insegnargli e lascia {A}."
    ],
    "ferito": [
     "La bibliotecaria nasconde {A} dietro lo scaffale: polvere di un secolo e starnuti."
    ],
    "male": [
     "La bibliotecaria consulta il registro e dice allo sceriffo dove abita {A}: la caccia finisce qui."
    ]
   }
  },
  "Apicoltore": {
   "tag": "r",
   "saloon": {
    "ok": [
     "L'apicoltore apre un vasetto di miele: tutti fanno pace intorno al cucchiaio e {A} si rimette.",
     "L'apicoltore lascia ronzare un'ape sul baro: agitando le braccia fa cadere gli assi, {A} vince."
    ],
    "scappa": [
     "Uno sciame lascia il tetto del saloon: l'apicoltore gli corre dietro nei campi, e {A} non lo rivede."
    ],
    "ferito": [
     "L'apicoltore toglie la torta dalla faccia di {A} col miele: un'ape gradisce, e il naso diventa una prugna."
    ],
    "male": [
     "L'apicoltore mostra a {A} le sue arnie in fiore: miele e sole, e nessuno si muove più di lì."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo cerca {A}, ma l'apicoltore apre un'arnia: quello scappa agitando il cappello.",
     "L'apicoltore offre allo sceriffo pane e miele: con le dita appiccicose strappa il manifesto di {A}."
    ],
    "scappa": [
     "Allo sceriffo piace il miele e l'apicoltore, felice, va a mettergli le arnie in ufficio: {A} resta senza."
    ],
    "ferito": [
     "L'apicoltore veste {A} con la tuta a rete: caldo da forno e sudore."
    ],
    "male": [
     "Un'ape dell'apicoltore guida lo sceriffo dritto al nascondiglio di {A}. Tanti saluti alla miniera."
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
  "Calzolaio": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il calzolaio inchioda al pavimento gli stivali dei litiganti: {A} finisce la torta in pace.",
     "Il calzolaio trova assi nascosti nel tacco del baro: {A} si riprende la posta."
    ],
    "scappa": [
     "Il saloon è pieno di suole bucate: il calzolaio tira fuori il martello e si scorda di {A}."
    ],
    "ferito": [
     "Il calzolaio presta a {A} stivali nuovi per scappare dalle torte: vesciche ai talloni."
    ],
    "male": [
     "Il calzolaio insegna a {A} a cucire il cuoio: la prima scarpa riesce, e si apre bottega."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il calzolaio ripara lo stivale dello sceriffo e lo lascia senza un tacco: lui zoppica, {A} passa.",
     "Lo sceriffo cerca {A}, il calzolaio sfila allo sceriffo gli stivali per le misure: scalzo non insegue."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} con le suole bucate: il calzolaio non lo lascia andare così e va con lui."
    ],
    "ferito": [
     "Il calzolaio nasconde {A} tra le forme di legno: una puntina nel sedere."
    ],
    "male": [
     "Il calzolaio riconosce le impronte di {A} e le indica allo sceriffo: la banda corre lontano, scalza."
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
  "Fruttivendola": {
   "tag": "",
   "saloon": {
    "ok": [
     "La fruttivendola centra ogni torta volante con una mela: {A} finisce la merenda in pace.",
     "La fruttivendola offre fette d'anguria a tutti: pace, e {A} si rimette in forze."
    ],
    "scappa": [
     "La fruttivendola vende tutto il carretto al saloon in un'ora: torna a rifornirsi e pianta in asso {A}."
    ],
    "ferito": [
     "La fruttivendola para le torte con un cocomero, che poi le scivola: dritto sul piede di {A}."
    ],
    "male": [
     "La fruttivendola propone a {A} di vendere pesche insieme: affari d'oro, quello vero."
    ]
   },
   "sceriffo": {
    "ok": [
     "La fruttivendola offre allo sceriffo ciliegie a volontà: lui sputa i noccioli e non vede {A}.",
     "Lo sceriffo cerca {A}, la fruttivendola gli fa scegliere il melone: ci mette tutto il giorno."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} e sogna la marmellata della nonna: la fruttivendola va a casa sua a farla."
    ],
    "ferito": [
     "La fruttivendola nasconde {A} sotto le cassette: una prugna schiacciata nel colletto."
    ],
    "male": [
     "La fruttivendola, per due monete, indica {A} dietro le zucche: caccia all'oro finita tra gli ortaggi."
    ]
   }
  },
  "Gatto del Saloon": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il gatto del saloon rovescia il latte sul baro: scappa a lavarsi e {A} riprende la posta.",
     "Il gatto porta a {A} un topo come regalo, i litiganti si spaventano e la torta resta intatta."
    ],
    "scappa": [
     "Il gatto trova un cuscino al sole accanto alla stufa: resta lì e non guarda più {A}."
    ],
    "ferito": [
     "Il gatto salta in braccio a {A} durante la rissa e ci affonda le unghie: graffi sulla pancia."
    ],
    "male": [
     "Il gatto si addormenta sulle gambe di {A}: nessuno osa alzarsi, e la miniera la prende un altro."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il gatto si sdraia sul manifesto di {A}: lo sceriffo non osa svegliarlo e va a casa.",
     "Il gatto si strofina sugli stivali dello sceriffo, che è allergico: quello fugge e {A} resta a casa."
    ],
    "scappa": [
     "Lo sceriffo offre pesce fresco: il gatto, senza cuore, lascia {A} e si trasferisce in caserma."
    ],
    "ferito": [
     "{A} si nasconde col gatto, che fa le fusa dritto sul viso: peli in bocca per ore."
    ],
    "male": [
     "Il gatto miagola a squarciagola dove sta {A}: tutti accorrono, e la banda si scioglie."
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
  "Il Poeta": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il poeta declama una rima sulla torta: i litiganti piangono, se la dividono e {A} ne ha la fetta grande.",
     "Il poeta scrive un sonetto all'oste, che incorniciandolo cancella il conto di {A}."
    ],
    "scappa": [
     "Il poeta trova al saloon una musa che gli paga il caffè: saluta {A} e non torna più."
    ],
    "ferito": [
     "Il poeta cerca la rima per «torta» e {A} aspetta in piedi: la torta arriva e tappa il naso."
    ],
    "male": [
     "Il poeta vuole {A} come musa: tramonti e versi su una panchina da cui non ci si alza più."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il poeta legge allo sceriffo trenta strofe sul tramonto: lui dorme e {A} passa in punta di piedi.",
     "Lo sceriffo cerca {A}, il poeta gli dedica un'ode: commosso fino alle lacrime, lascia perdere."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma è innamorato e non trova le parole: il poeta va con lui a scrivere lettere."
    ],
    "ferito": [
     "Il poeta nasconde {A} dietro un foglio gigante: il vento lo sbatte sul naso, che diventa rosso."
    ],
    "male": [
     "Il poeta appende in piazza un sonetto sul nascondiglio di {A}: lo sceriffo legge e arriva subito."
    ]
   }
  },
  "La Gallina": {
   "tag": "r",
   "saloon": {
    "ok": [
     "La gallina fa l'uovo nel cappello del baro: lui si agita, cadono le carte e {A} si riprende la posta.",
     "La gallina becca le briciole sul tavolo e i litiganti ridono: rissa finita, {A} finisce la torta."
    ],
    "scappa": [
     "Fuori dal saloon un gallo canta una serenata: la gallina saluta {A} con un coccodè e va."
    ],
    "ferito": [
     "La gallina salta sulla testa di {A} per evitare le torte: piume dappertutto e starnuti."
    ],
    "male": [
     "La gallina cova sulla sedia di {A}: nessuno può alzarsi, e la miniera la trova un altro. ¦ Ordini della gallina."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo cerca {A}, la gallina gli depone un uovo nel taschino: resta fermo per non romperlo.",
     "La gallina becca il manifesto proprio sulla faccia di {A}: lo sceriffo non riconosce più nessuno."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma la gallina gli fa l'uovo in mano: innamorato, se la porta a casa."
    ],
    "ferito": [
     "La gallina si siede sopra {A} nel fienile per non far vedere niente: caldo, piume e prurito."
    ],
    "male": [
     "La gallina fa coccodè a squarciagola dal nascondiglio di {A}: la banda esce con le mani in alto."
    ]
   }
  },
  "Il Turista": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il turista chiede «un ricordo» a ogni litigante: posano sorridenti e {A} finisce la torta.",
     "Il turista paga il conto di {A} come «esperienza tipica del West», e lascia pure la mancia."
    ],
    "scappa": [
     "Passa la gita alle cascate: il turista si mette la guida sotto il braccio e saluta {A} dal carro."
    ],
    "ferito": [
     "Il turista ferma {A} per un ritratto proprio nel mezzo della rissa: torta sull'orecchio."
    ],
    "male": [
     "Il turista invita {A} a fare il giro delle contee: si parte col carro e una pila di cartoline."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il turista chiede allo sceriffo di posare col cappello per un'ora: {A} ha tempo di andare.",
     "Lo sceriffo cerca {A}, il turista gli chiede la strada per le cascate: lo accompagna fin là."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma il turista chiede cosa c'è da vedere: partono a visitare tutto il West."
    ],
    "ferito": [
     "Il turista presta a {A} la camicia a fiori: un'ape la scambia per un prato, e punge il naso."
    ],
    "male": [
     "Il turista mostra allo sceriffo il ritratto del nascondiglio di {A}: riconosciuto, si sloggia."
    ]
   }
  },
  "Il Cactus con gli Occhiali": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il cactus fa da guardia del corpo: nessuno osa avvicinarsi e {A} finisce la torta in santa pace.",
     "Il cactus, con gli occhiali sul naso, legge il conto e i numeri gonfiati: l'oste si arrende a {A}."
    ],
    "scappa": [
     "Il saloon mette il cactus in un bel vaso alla finestra col sole: non si muove più, addio {A}."
    ],
    "ferito": [
     "Il cactus abbraccia {A} per consolare: spine dappertutto."
    ],
    "male": [
     "Il cactus dà a {A} una gran voglia di deserto: si va a vivere dove non passa nessuno."
    ]
   },
   "sceriffo": {
    "ok": [
     "{A} si mette gli occhiali del cactus e resta immobile: lo sceriffo saluta due cactus e va.",
     "Lo sceriffo si appoggia al cactus mentre cerca {A}: salta in aria e torna a casa a togliere spine."
    ],
    "scappa": [
     "Lo sceriffo lo pianta davanti alla caserma come guardiano: il cactus lascia {A}."
    ],
    "ferito": [
     "{A} si nasconde dietro il cactus, troppo vicino: un ago sul sedere."
    ],
    "male": [
     "Il cactus, senza gli occhiali, scambia lo sceriffo per un amico e gli indica {A}: che tradimento."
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
  "La Zia in Visita": {
   "tag": "r",
   "saloon": {
    "ok": [
     "La zia apre le marmellate di casa: si smette di litigare e {A} fa la prima cucchiaiata.",
     "La zia racconta al saloon di quando {A} portava il pannolino: la rissa si scioglie in risate."
    ],
    "scappa": [
     "La zia scopre il circolo del ricamo al saloon: prende l'ago e non pensa più a {A}."
    ],
    "ferito": [
     "La zia pizzica le guance di {A} davanti a tutti: due mele rosse per ore."
    ],
    "male": [
     "La zia annuncia che {A} viene a stare da lei in città, coi pasti garantiti: non si discute."
    ]
   },
   "sceriffo": {
    "ok": [
     "La zia mostra allo sceriffo le foto di {A} nella culla: dopo tre ore lo sceriffo scappa.",
     "Lo sceriffo cerca {A}, ma la zia misura lo sceriffo per una maglia: quello resta immobile per ore."
    ],
    "scappa": [
     "La zia si affeziona allo sceriffo, che ha il calzino bucato: va a vivere in caserma, addio {A}."
    ],
    "ferito": [
     "La zia nasconde {A} sotto la sua crinolina: caldo, buio e un profumo di lavanda pesante."
    ],
    "male": [
     "La zia spiega allo sceriffo che a {A} serve una lezione: si corre al treno prima del castigo."
    ]
   }
  },
  "Il Mimo": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il mimo fa finta di essere dietro un vetro: le torte si fermano per rispetto e {A} cena.",
     "Il mimo imita il baro che nasconde le carte: tutti capiscono, lui restituisce e {A} incassa."
    ],
    "scappa": [
     "Il saloon paga il mimo per ogni risata: tira su il cappello e saluta {A} senza una parola."
    ],
    "ferito": [
     "Il mimo apre una porta invisibile per {A}, che ci crede: capocciata nel muro vero. ¦ Il muro invece era vero."
    ],
    "male": [
     "Il mimo coinvolge {A} nello spettacolo di strada: il cappello si riempie, miniera scordata."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo chiede di {A}, il mimo indica il cielo: lui guarda su e cammina dritto nell'abbeveratoio.",
     "Il mimo imita lo sceriffo passo per passo: lui ride tanto che lascia andare {A}."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma ride come un matto: il mimo va a casa sua a far ridere tutta la famiglia."
    ],
    "ferito": [
     "Il mimo traveste {A} da statua viva: dopo ore immobili, un crampo alla gamba."
    ],
    "male": [
     "Il mimo fa un gesto chiarissimo verso il nascondiglio di {A}: lo sceriffo capisce, caccia finita."
    ]
   }
  },
  "Il Vicino Impiccione": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il vicino sa tutto di tutti: racconta un segreto del baro, che scappa e lascia la posta a {A}.",
     "Il vicino origlia il padrone che gonfia il conto e lo dice ad alta voce: {A} non paga."
    ],
    "scappa": [
     "Il vicino scopre i pettegolezzi del saloon: si sistema dietro la tenda e saluta {A}."
    ],
    "ferito": [
     "Il vicino vuole sapere cosa c'è nella tasca di {A}: a forza di domande la torta arriva sul naso."
    ],
    "male": [
     "Il vicino racconta a tutti i debiti di {A}: tocca trasferirsi dove nessuno fa i conti."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il vicino racconta allo sceriffo la vita di tutta la strada: dopo due ore di {A} non sa più nulla.",
     "Il vicino scopre che lo sceriffo si tinge i baffi: per il silenzio, lui lascia in pace {A}."
    ],
    "scappa": [
     "Lo sceriffo cerca una spia: il vicino accetta di corsa e saluta {A} dalla finestra."
    ],
    "ferito": [
     "Il vicino fa spiare {A} da dietro le tende: casca il bastone, dritto sull'alluce."
    ],
    "male": [
     "Il vicino fa la spia con gioia e indica la porta di {A}: si cambia quartiere e pure mestiere."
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
  "L'Avvoltoio": {
   "tag": "r",
   "saloon": {
    "ok": [
     "L'avvoltoio si posa sul tavolo e guarda il baro: a lui tremano le mani, gli assi cadono, {A} vince.",
     "L'avvoltoio porta a {A} un cappello pieno di bottoni luccicanti: li vende all'oste e paga il conto."
    ],
    "scappa": [
     "L'avvoltoio trova sul tetto del saloon un nido comodo: si sistema lì e non guarda più {A}."
    ],
    "ferito": [
     "L'avvoltoio apre le ali contro le torte, ma centra in pieno il naso di {A}."
    ],
    "male": [
     "L'avvoltoio invita {A} a guardare il mondo dall'alto del campanile: la miniera non interessa più."
    ]
   },
   "sceriffo": {
    "ok": [
     "L'avvoltoio ruba la stella allo sceriffo e vola via: lui la insegue e dimentica {A}.",
     "Lo sceriffo cerca {A}, l'avvoltoio lo fissa come se fosse un pranzo: a disagio, se ne va."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma offre all'avvoltoio il tetto della caserma e bistecche: l'avvoltoio resta lì."
    ],
    "ferito": [
     "L'avvoltoio copre {A} con le ali, così lo sceriffo non vede niente: piume che pizzicano."
    ],
    "male": [
     "L'avvoltoio gira in cerchio proprio sopra {A}: lo sceriffo guarda in su e capisce. Caccia finita."
    ]
   }
  },
  "La Signora della Tombola": {
   "tag": "r",
   "saloon": {
    "ok": [
     "La signora grida «Ambo!» e tutti smettono di litigare per controllare le cartelle: {A} cena.",
     "La signora della tombola pesca il premio grosso e lo regala a {A}: il conto è pagato."
    ],
    "scappa": [
     "La signora apre la tombola nel saloon: tutto pieno fino a Natale, e per {A} non ha più un minuto."
    ],
    "ferito": [
     "La signora agita il sacco dei numeri per fermare la rissa e lo batte sulla testa di {A}."
    ],
    "male": [
     "La signora assume {A} per estrarre i numeri tutte le sere: si sta seduti, la miniera salta."
    ]
   },
   "sceriffo": {
    "ok": [
     "La signora dà allo sceriffo una cartella: manca un numero solo, non può muoversi, e {A} va. ¦ Mancava il novanta.",
     "La signora avvisa che chi si muove perde la tombola: lo sceriffo resta impalato, e {A} sfila."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma vince un prosciutto, chiede la signora in moglie e lei dice sì."
    ],
    "ferito": [
     "La signora nasconde {A} sotto il tavolo dei premi: un salame in testa."
    ],
    "male": [
     "La signora, tra un numero e l'altro, dice allo sceriffo dove abita {A}: tombola, banda presa."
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
  "Il Maggiordomo Inglese": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il maggiordomo intercetta la torta con un vassoio d'argento e la serve a {A} come dessert.",
     "Il maggiordomo presenta il conto con tanti inchini che l'oste si vergogna e lo straccia: {A} non paga."
    ],
    "scappa": [
     "Il saloon manca di buone maniere: il maggiordomo si offre di restare e lascia {A}."
    ],
    "ferito": [
     "Il maggiordomo pulisce la torta a {A} con un guanto inamidato: mento rosso come un pomodoro."
    ],
    "male": [
     "Il maggiordomo convince {A} che il tè di Londra vale più dell'oro: si salpa per l'Inghilterra."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il maggiordomo annuncia che la signoria di {A} oggi non riceve: lo sceriffo si scusa. ¦ Molto distinto.",
     "Lo sceriffo cerca {A}, il maggiordomo lo riempie di tè e inchini: quello se ne va stordito."
    ],
    "scappa": [
     "Lo sceriffo cerca {A} con la giacca stropicciata: il maggiordomo, inorridito, va a casa sua a stirare."
    ],
    "ferito": [
     "Il maggiordomo nasconde {A} nell'armadio dell'argenteria: un mestolo sul naso."
    ],
    "male": [
     "Il maggiordomo, incapace di mentire, annuncia: «{A} è di là». La banda si arrende e prende il treno."
    ]
   }
  },
  "L'Armadillo": {
   "tag": "",
   "saloon": {
    "ok": [
     "L'armadillo rotola sotto il tavolo: il baro ci inciampa, le carte volano, e {A} vince.",
     "L'armadillo fa da palla in mezzo alla rissa: tutti ridono e {A} finisce la torta."
    ],
    "scappa": [
     "L'armadillo scava sotto il pavimento del saloon una tana fresca: ci si infila, addio {A}."
    ],
    "ferito": [
     "L'armadillo rotola addosso a {A} per schivare le torte: un livido sul ginocchio."
    ],
    "male": [
     "L'armadillo porta {A} a scavare tane: passatempo così bello che la miniera si dimentica."
    ]
   },
   "sceriffo": {
    "ok": [
     "L'armadillo rotola tra i piedi dello sceriffo: lui cade, ride e di {A} non parla più.",
     "Lo sceriffo cerca {A}, l'armadillo gli fa un buco davanti: ci finisce dentro fino al ginocchio."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma si innamora dell'armadillo e gli offre un cuscino: quello va con lui."
    ],
    "ferito": [
     "{A} si siede senza guardare sull'armadillo appallottolato: sedere ammaccato."
    ],
    "male": [
     "L'armadillo scava proprio sotto la porta di {A}: lo sceriffo segue la buca e trova tutta la banda."
    ]
   }
  },
  "Il Parcheggiatore di Cavalli": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il parcheggiatore grida «Cavalli slegati!»: i litiganti corrono fuori tutti, e {A} cena.",
     "Il parcheggiatore fa pagare al baro la sosta di dieci cavalli: per saldare, quello rende tutto a {A}."
    ],
    "scappa": [
     "Fuori dal saloon ci sono cinquanta cavalli in doppia fila: il parcheggiatore molla {A} e rimbocca le maniche."
    ],
    "ferito": [
     "Il parcheggiatore fischia nell'orecchio di {A} per fermare la rissa: un ronzio che non se ne va."
    ],
    "male": [
     "Il parcheggiatore offre a {A} metà dei posti cavallo: mance ogni sera, e chi scava più?"
    ]
   },
   "sceriffo": {
    "ok": [
     "Il parcheggiatore fa la multa al cavallo dello sceriffo: litigano un'ora e {A} se ne va. ¦ Il cavallo non paga.",
     "Lo sceriffo cerca {A}, il parcheggiatore vuole il biglietto del cavallo: lo sceriffo va a cercarlo a casa."
    ],
    "scappa": [
     "Lo sceriffo cerca {A}, ma ha perso il cavallo: il parcheggiatore va con lui a cercarlo e non torna."
    ],
    "ferito": [
     "Il parcheggiatore nasconde {A} dietro i cavalli legati: uno zoccolo sul piede."
    ],
    "male": [
     "Il parcheggiatore, per la mancia, indica allo sceriffo dove sta {A}: si scappa a piedi, addio oro."
    ]
   }
  },
  "Canoa del Fiume": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Sulla strada principale diventata un torrente, {A} passa in canoa davanti ai carri impantanati.",
     "La banda di {A} attraversa la città in canoa trascinata da un mulo: tutti escono a godersi lo spettacolo."
    ],
    "perde": [
     "Il fabbro vede la canoa di {A}: per farci bere i cavalli è perfetta, e se la compra subito."
    ],
    "ferito": [
     "La canoa urta un'insegna e gira su se stessa: {A} si prende il remo sul naso, rosso come un peperone."
    ]
   },
   "diligenza": {
    "ok": [
     "La diligenza si pianta in mezzo al guado: {A} accosta in canoa e traghetta a riva il sacco dell'oro.",
     "La diligenza deve fare il giro lungo, la canoa di {A} taglia per il fiume e aspetta al ponte: sacco preso."
    ],
    "perde": [
     "{A} salta dalla canoa sulla diligenza. La corrente si porta via la canoa, che non torna indietro."
    ],
    "ferito": [
     "La canoa si arena nel fango: a forza di remare verso la diligenza, {A} ha braccia molli come tagliatelle."
    ],
    "male": [
     "La canoa prende la rapida e porta {A} fino al mare: per tornare alla miniera c'è da remare sei mesi in salita."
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
  "Battello a Vapore": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "{A} arriva in battello al molo e tira la sirena: la città intera corre a vedere chi è il pezzo grosso.",
     "Sul ponte del battello {A} fa suonare l'orchestrina di bordo: si entra in città ballando."
    ],
    "perde": [
     "Appena attraccato, il battello di {A} piace tanto al sindaco che diventa il nuovo teatro galleggiante."
    ],
    "ferito": [
     "La sirena del battello suona dritta nell'orecchio di {A}, che saluta la città senza sentire niente."
    ]
   },
   "diligenza": {
    "ok": [
     "La diligenza deve passare il fiume sul battello di {A}: il cocchiere paga il viaggio con un sacchetto d'oro.",
     "Il battello di {A} fischia dal fiume: i cavalli della diligenza si inchiodano e il sacco cade a bordo."
    ],
    "perde": [
     "Per inseguire la diligenza il battello sale sulla sabbia e ci resta. {A} scende e lo saluta."
    ],
    "ferito": [
     "La caldaia sbuffa mentre {A} punta la diligenza: faccia nera di fumo, si vedono solo gli occhi."
    ],
    "male": [
     "Il battello passa la diligenza e continua giù per il fiume: {A} si mette il berretto da capitano e addio oro."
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
  "Slitta coi Cani": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "La slitta di {A} frena davanti allo sceriffo: i cani lo riempiono di leccate e lui dà il benvenuto alla banda.",
     "Niente neve, ma i cani di {A} tirano la slitta con tale foga che la città si affaccia a fare il tifo."
    ],
    "perde": [
     "In città passa il carro del macellaio: i cani tirano dietro le salsicce, e la slitta di {A} se ne va."
    ],
    "ferito": [
     "I cani di {A} vedono un gatto e curvano di colpo: la slitta centra un barile di farina, e giù starnuti."
    ]
   },
   "diligenza": {
    "ok": [
     "I cani di {A} fermano la diligenza a forza di scodinzolare: mentre tutti li coccolano, il sacco sparisce.",
     "Il cocchiere lancia un osso lontano: i cani di {A} glielo riportano, e per premio si prendono il sacco."
    ],
    "perde": [
     "La slitta di {A} corre sui sassi dietro la diligenza finché restano due stecchini: si prosegue a piedi."
    ],
    "ferito": [
     "I cani puntano la diligenza e scartano un cactus: la slitta ci passa accanto, il polpaccio di {A} no."
    ],
    "male": [
     "I cani sentono odore di neve e trascinano {A} fino al Polo Nord: la miniera è dall'altra parte del mondo."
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
  "Elefante del Circo": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "L'elefante di {A} entra in città e lava tutte le vetrine con la proboscide: bella figura.",
     "Al tetto del saloon è volata una bandiera: l'elefante di {A} la rimette a posto e la città applaude."
    ],
    "perde": [
     "In città l'elefante di {A} sente l'orchestrina del circo, barrisce e torna a fare il numero."
    ],
    "ferito": [
     "L'elefante si inchina alle finestre senza avvisare: {A} scivola giù dalla proboscide, sedere indolenzito."
    ]
   },
   "diligenza": {
    "ok": [
     "L'elefante di {A} si siede in mezzo alla strada: la diligenza aspetta e paga il permesso di passare.",
     "Con la proboscide l'elefante solleva il sacco dal tetto della diligenza e lo porge a {A}."
    ],
    "perde": [
     "Sulla diligenza c'è una cassa di noccioline: l'elefante di {A} la segue fino in Oklahoma."
    ],
    "ferito": [
     "L'elefante starnutisce davanti alla diligenza e {A} rimbalza sulla sua schiena: singhiozzo da terremoto."
    ],
    "male": [
     "L'elefante trova uno stagno e non ne esce più: {A} resta a fargli il bagnetto e alla miniera non ci pensa."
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
  "Carrello su Rotaie": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il carrello di {A} sfreccia sulle rotaie fino al centro della piazza, e frena proprio sul tappeto rosso.",
     "La banda di {A} arriva in carrello spingendo la leva a tempo: in città credono sia una parata."
    ],
    "perde": [
     "Il carrello di {A} imbocca il binario sbagliato ed entra nel capanno del capostazione, che se lo tiene."
    ],
    "ferito": [
     "Il carrello inchioda alla stazione: {A} vola su un baule di pentole, gran baccano e un gomito dolorante."
    ]
   },
   "diligenza": {
    "ok": [
     "La strada costeggia le rotaie: {A} affianca in carrello e sfila il sacco dal tetto della diligenza.",
     "Al passaggio a livello il carrello di {A} si ferma di traverso: la diligenza aspetta e paga il pedaggio."
    ],
    "perde": [
     "Le rotaie finiscono nel vuoto: la banda di {A} salta giù e il carrello continua da solo nel burrone."
    ],
    "ferito": [
     "{A} pompa la leva del carrello per prendere la diligenza: spalle dure come due assi da bucato."
    ],
    "male": [
     "Il binario gira in tondo: {A} rivede la diligenza tre volte, scende col mal di mare e torna a casa."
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
  "Carro degli Attori": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Dal carro degli attori di {A} spunta un re di cartapesta: la città ci casca e offre il pranzo a sua maestà.",
     "Il carro di {A} apre il sipario in piazza: la banda recita male, ma la vecchietta piange e offre la torta."
    ],
    "perde": [
     "Il primo attore scappa con la cassa e il carro di scena: {A} resta sul marciapiede col costume da fata."
    ],
    "ferito": [
     "Il carro frena e il fondale col castello dipinto crolla in testa a {A}: un bernoccolo grosso come una torre."
    ]
   },
   "diligenza": {
    "ok": [
     "La banda di {A} esce dal carro in costume da sceriffi: il cocchiere consegna il sacco per prudenza.",
     "La banda di {A} recita in mezzo alla strada: la diligenza si ferma a guardare e nel cappello finisce dell'oro."
    ],
    "perde": [
     "Inseguendo la diligenza il carro di {A} perde ruote, parrucche e sipario: resta un mucchio di assi."
    ],
    "ferito": [
     "Sul carro in corsa si apre il baule dei trucchi: {A} arriva alla diligenza col naso finto incollato."
    ],
    "male": [
     "I passeggeri della diligenza chiedono il bis: {A} parte in tournée col carro e saluta la miniera."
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
  "Carretto dei Gelati": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il carretto di {A} suona la campanella: in città fa un caldo da forno e tutti adorano la banda.",
     "Lo sceriffo stava per fare domande: il carretto di {A} gli porge un cono e lui si commuove."
    ],
    "perde": [
     "I bambini della città assaltano il carretto di {A} e non lasciano nemmeno le ruote."
    ],
    "ferito": [
     "In discesa il carretto prende velocità e {A} ci finisce a faccia nella crema: naso gelato."
    ]
   },
   "diligenza": {
    "ok": [
     "Sentendo la campanella di {A}, i passeggeri sudati fermano la diligenza e pagano il gelato a peso d'oro.",
     "Il ghiaccio del carretto di {A} fa slittare la diligenza in un fosso: per un cono il cocchiere dà il sacco."
    ],
    "perde": [
     "Il sole squaglia il carretto di {A}: resta una pozza di crema che un mulo goloso lecca fino alle ruote."
    ],
    "ferito": [
     "Per frenare il carretto {A} abbraccia il blocco di ghiaccio: braccia intirizzite come baccalà."
    ],
    "male": [
     "Alla diligenza tutti vogliono il bis di gelato: {A} apre un chiosco sul posto e dell'oro non si ricorda più."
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
  "Cavallo Daltonico": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo di {A} scambia il mantello rosso della sarta per un prato verde: lei ride e offre il tè.",
     "Il cavallo daltonico di {A} scambia il bucato rosso del corso per erba e sfila con una sottana in bocca."
    ],
    "perde": [
     "Il cavallo di {A} scambia il cappotto verde del pittore per un prato e lo segue fino a casa sua."
    ],
    "ferito": [
     "Il cavallo scambia un barile di vernice per l'abbeveratoio e {A} smonta a chiazze rosse."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cocchiere sventola una bandiera rossa per fermarlo: il cavallo di {A} non la vede e tira dritto al sacco.",
     "La strada è piena di bivi colorati e il cavallo di {A} li ignora tutti: dritto per i campi fino al sacco."
    ],
    "perde": [
     "La diligenza è verde come l'erba: il cavallo la insegue per cento miglia per brucarla, e {A} resta a piedi."
    ],
    "ferito": [
     "Il cavallo scambia un cactus per un ciuffo d'erba e inchioda per mangiarlo: {A} ci atterra, quante spine."
    ],
    "male": [
     "Il cavallo scambia il rosso per verde: {A} finisce a un matrimonio lontano, e l'oro lo trovano altri."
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
  "Tandem": {
   "tag": "",
   "arrivo": {
    "ok": [
     "La banda di {A} entra in tandem suonando il campanello: in città non si è mai visto niente così.",
     "Il tandem di {A} dà un passaggio alla nonnina con la spesa: la città decide che è gente perbene."
    ],
    "perde": [
     "Il postino chiede il tandem di {A} per un giro con la sua bella: non sono più tornati."
    ],
    "ferito": [
     "La catena del tandem afferra i pantaloni di {A} davanti a tutti: polpaccio a strisce d'olio."
    ]
   },
   "diligenza": {
    "ok": [
     "In discesa il tandem di {A} sorpassa la diligenza scampanellando: il cocchiere frena dallo stupore.",
     "I passeggeri vogliono provare il tandem: scendono tutti, e {A} si carica il sacco sul manubrio."
    ],
    "perde": [
     "In salita il tandem di {A} si piega in due come una sedia rotta: resta sul sentiero."
    ],
    "ferito": [
     "Alla diligenza la banda di {A} salta giù dal tandem, ma le ginocchia tremano come budini."
    ],
    "male": [
     "Il tandem di {A} perde i freni, passa la diligenza e finisce al paese accanto: c'è la sagra, si resta."
    ]
   }
  },
  "Carro del Barbiere": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il carro di {A} entra con le forbici che tintinnano: la città si mette in fila per un taglio.",
     "Il sindaco ha un ciuffo ribelle: dal carro di {A} esce la spazzola e lo doma davanti a tutti."
    ],
    "perde": [
     "In piazza il barbiere vero riconosce il suo carro e se lo riprende: {A} va avanti a piedi."
    ],
    "ferito": [
     "Il carro frena di colpo in piazza: la sedia del barbiere gira e {A} scende camminando a zigzag."
    ]
   },
   "diligenza": {
    "ok": [
     "Sul carro c'è lo specchio: {A} abbaglia il cocchiere, che frena e scende a sistemarsi i baffi.",
     "I passeggeri vogliono una spuntatina: {A} li insapona fino agli occhi e intanto si prende il sacco."
    ],
    "perde": [
     "Il carro di {A} perde la bottega per strada: saponi, pettini e ruote sparsi per tutto il deserto."
    ],
    "ferito": [
     "In corsa il pentolino della schiuma si rovescia in testa a {A}: occhi che bruciano e lacrimoni."
    ],
    "male": [
     "Alla stazione di posta tutti chiedono barba e capelli: {A} mette l'insegna e saluta la miniera."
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
  "Tacchino Gigante": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "Il tacchino gigante di {A} fa la ruota con la coda in piazza: la città applaude la parata.",
     "Il tacchino di {A} gonfia il petto davanti al toro del mercato: il toro arretra e la città respira."
    ],
    "perde": [
     "Una tacchina alla fattoria fa glu glu: il tacchino di {A} scavalca lo steccato e si accasa."
    ],
    "ferito": [
     "Il tacchino vede il vestito rosso di una signora e parte: {A} finisce col naso nel mangime e starnutisce."
    ]
   },
   "diligenza": {
    "ok": [
     "Il tacchino gigante di {A} corre gloglottando: i cavalli scappano dall'altra parte e lasciano il sacco.",
     "Il cocchiere scambia il tacchino di {A} per un mostro di piume e gli lancia il sacco come offerta."
    ],
    "perde": [
     "Il tacchino di {A} salta nel baule dei viveri della diligenza e si fa portare fino in città."
    ],
    "ferito": [
     "In corsa il tacchino perde piume che finiscono in gola a {A}: tosse per tutto il giorno."
    ],
    "male": [
     "Il tacchino gigante si siede a covare il sacco: {A} aspetta che nasca qualcosa e perde la miniera."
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
  "Alce": {
   "tag": "",
   "arrivo": {
    "ok": [
     "L'alce di {A} entra con le corna cariche di bucato: le massaie ringraziano, è già tutto asciutto.",
     "Il cappellaio appende i cappelli sulle corna dell'alce e invita la banda di {A} a pranzo."
    ],
    "perde": [
     "L'alce di {A} sente il richiamo di un'innamorata dai boschi: si mette in cammino e non si volta più."
    ],
    "ferito": [
     "L'alce si incastra con le corna nella porta del saloon: {A} vola avanti tra le sedie, schiena a pezzi."
    ]
   },
   "diligenza": {
    "ok": [
     "L'alce di {A} si piazza in mezzo alla strada: il cocchiere non osa suonare e paga per passare.",
     "L'alce infilza con le corna il sacco sul tetto della diligenza e lo porta dritto in grembo a {A}."
    ],
    "perde": [
     "L'alce di {A} aggancia la diligenza con le corna e se ne va con il suo nuovo rimorchio."
    ],
    "ferito": [
     "L'alce passa sotto un ramo in piena corsa: {A} ci sbatte contro e scende con un bernoccolo a forma di pigna."
    ],
    "male": [
     "L'alce porta {A} a un lago nel bosco, senza un grammo d'oro: ci si sta così bene che ci pianta la tenda."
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
  "Carretto del Fruttivendolo": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "La banda di {A} entra col carretto gridando «angurie!»: fa caldo e tutti diventano amici.",
     "Dal carretto di {A} rotola una mela fino ai piedi del sindaco: la trova squisita e invita la banda."
    ],
    "perde": [
     "In piazza i cavalli della città assaltano il carretto di {A}: restano solo i manici."
    ],
    "ferito": [
     "Il carretto perde una cassa in piazza: {A} scivola su una banana e batte il sedere."
    ]
   },
   "diligenza": {
    "ok": [
     "{A} rovescia il carretto di pomodori sulla strada: la diligenza pattina e si ferma di lato.",
     "I passeggeri affamati vedono il carretto di {A}, fermano la diligenza e pagano un melone a peso d'oro."
    ],
    "perde": [
     "Il carretto di {A} rotola giù dal pendio con tutta la frutta: in fondo è rimasta solo macedonia."
    ],
    "ferito": [
     "Sui sassi le mele saltano dal carretto e {A} le prende tutte in testa."
    ],
    "male": [
     "I passeggeri della diligenza adorano le pesche di {A}: la banda apre il banco di frutta e scorda l'oro."
    ]
   }
  },
  "Slitta d'Estate": {
   "tag": "",
   "arrivo": {
    "ok": [
     "La slitta d'estate di {A} scivola sulle bucce d'anguria del mercato: arrivo liscio e applausi.",
     "{A} porta in città i bidoni del lattaio sulla slitta d'estate: in premio, latte fresco per tutti."
    ],
    "perde": [
     "Il falegname vede la slitta d'estate di {A}, la scambia per legna da ardere e la paga due monete."
    ],
    "ferito": [
     "{A} spinge la slitta d'estate sul selciato rovente: piedi che friggono e saltelli per tutto il corso."
    ]
   },
   "diligenza": {
    "ok": [
     "In discesa sull'erba secca la slitta di {A} va come un fulmine e si piazza davanti alla diligenza.",
     "La slitta di {A} si pianta di traverso: il cocchiere paga un sacchetto d'oro perché la banda la sposti."
    ],
    "perde": [
     "La slitta di {A} scende il pendio verso la diligenza, la manca e finisce in fondo al burrone."
    ],
    "ferito": [
     "Sui sassi la slitta d'estate sobbalza a ogni metro: {A} arriva con il sedere a puntini."
    ],
    "male": [
     "La slitta senza freni finisce nel lago: {A} prende un raffreddore tale che torna a casa per sempre."
    ]
   }
  },
  "Balla di Fieno": {
   "tag": "",
   "arrivo": {
    "ok": [
     "La balla di {A} rotola in città spinta dal vento: tutti i cavalli escono a salutare.",
     "In piazza fa freddo: la balla di fieno di {A} diventa il divano di mezza città, con coperte e tè."
    ],
    "perde": [
     "La mucca del lattaio trova la balla di {A} e se la mastica piano piano, fino all'ultimo filo."
    ],
    "ferito": [
     "Una folata porta via la balla con {A} in cima: capriole fino al barile, paglia nel naso."
    ]
   },
   "diligenza": {
    "ok": [
     "La balla di {A} piomba sul cocchiere dalla collina: lui, coperto di paglia fino al naso, molla il sacco.",
     "I cavalli della diligenza vedono il fieno, si mettono a mangiare e non si muovono: {A} prende il sacco."
    ],
    "perde": [
     "La balla di {A} rotola oltre la diligenza, oltre la collina, e nessuno la rivede: si prosegue a piedi."
    ],
    "ferito": [
     "{A} scende in groppa alla balla di fieno e ci rotola insieme: paglia nella camicia e un prurito tremendo."
    ],
    "male": [
     "Sotto la balla di {A} nascono sei gattini: la banda resta a cullarli e dell'oro non parla più."
    ]
   }
  },
  "Cavallo di Carta": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo di carta di {A} sventola per la strada come un aquilone: i bambini lo seguono in festa.",
     "Sul cavallo di carta di giornale il sindaco legge le notizie e offre il caffè alla banda di {A}."
    ],
    "perde": [
     "Scoppia un acquazzone: il cavallo di carta di {A} diventa una polpetta grigia in mezzo alla piazza."
    ],
    "ferito": [
     "Un colpo di vento solleva il cavallo di carta: {A} atterra tra le cipolle e piange come una fontana."
    ]
   },
   "diligenza": {
    "ok": [
     "Il vento spiaccica il cavallo di carta sul muso dei cavalli: si fermano e {A} sfila il sacco.",
     "Il cocchiere vede il cavallo di carta di {A} venirgli addosso, crede a un mostro e lascia il sacco."
    ],
    "perde": [
     "Il cavallo di carta di {A} si incolla al finestrino della diligenza e se ne va con lei."
    ],
    "ferito": [
     "Il cavallo di carta si piega a fisarmonica in pieno galoppo: {A} ruzzola sui sassi, sedere indolenzito."
    ],
    "male": [
     "Il sigaro di un passeggero sfiora il cavallo di {A}, che va in fumo: a piedi non si prende nessuna miniera."
    ]
   }
  },
  "Criceto": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città col criceto nella ruota portatile che gira e gira: i curiosi fanno la fila.",
     "Il criceto di {A} riempie le guance di noccioline del droghiere che ride e gli regala il sacchetto."
    ],
    "perde": [
     "Il criceto di {A} trova un cassetto di stoffa dal sarto, ci fa il nido e chiude per ferie."
    ],
    "ferito": [
     "Il criceto si spaventa della folla e morde il dito di {A}: dito gonfio come una salsiccia."
    ]
   },
   "diligenza": {
    "ok": [
     "Il criceto di {A} entra nella diligenza e rosicchia la cinghia: il sacco cade sulla strada.",
     "La signora con l'oro vede il criceto di {A} e scende a coccolarlo, lasciando il sacco sul sedile."
    ],
    "perde": [
     "Il criceto di {A} salta nella cappelliera di un passeggero e se ne va col cappello."
    ],
    "ferito": [
     "{A} si china a recuperare il criceto proprio quando la diligenza frena: testata sul predellino."
    ],
    "male": [
     "Il criceto di {A} mangia la mappa della miniera fino all'ultimo angolo: non resta che aprire un negozio."
    ]
   }
  },
  "Scala con le Ruote": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "{A} entra in città in cima alla scala con le ruote e saluta tutte le finestre del primo piano.",
     "Un gatto è bloccato sul campanile: la scala di {A} arriva proprio in tempo e la città fa festa."
    ],
    "perde": [
     "Il pompiere della città vede la scala con le ruote di {A} e la requisisce per le emergenze."
    ],
    "ferito": [
     "{A} passa con la scala a ruote sotto il bucato steso: la corda lascia una bella riga rossa sul naso."
    ]
   },
   "diligenza": {
    "ok": [
     "Dall'alto della scala con le ruote {A} si allunga sul tetto della diligenza e si prende il sacco.",
     "La scala di {A} si mette di traverso sulla strada: la diligenza non ci passa sotto e paga pegno."
    ],
    "perde": [
     "La scala di {A} parte giù per la discesa per conto suo, supera la diligenza e finisce nel fiume."
    ],
    "ferito": [
     "La scala sbanda in curva e {A} resta a cavalcioni di un piolo: camminata da anatra."
    ],
    "male": [
     "La scala si apre in due e {A} piomba sul tetto della diligenza, che non fa fermate fino al mare."
    ]
   }
  },
  "Vasca da Bagno": {
   "tag": "r",
   "arrivo": {
    "ok": [
     "{A} entra in città nella vasca con la schiuma, manda baci a destra e a sinistra e fa ridere tutta la via.",
     "La banda di {A} arriva in una vasca da bagno montata su ruote: il barbiere offre l'acqua calda."
    ],
    "perde": [
     "La locanda ha la vasca rotta: compra quella di {A} e ci mette subito il primo cliente."
    ],
    "ferito": [
     "La vasca frena sulla salita della chiesa e {A} si ritrova col sapone negli occhi."
    ]
   },
   "diligenza": {
    "ok": [
     "La vasca di {A} scende la collina a razzo e si piazza davanti alla diligenza: tutti fermi a ridere.",
     "Dalla vasca {A} schizza acqua insaponata: la diligenza pattina, gira e si ferma al lato."
    ],
    "perde": [
     "La vasca di {A} prende un masso e si spacca in due: un pezzo di qua, l'altro nel fiume."
    ],
    "ferito": [
     "La vasca prende la buca accanto alla diligenza e {A} rimbalza sul bordo: sedere ammaccato."
    ],
    "male": [
     "La vasca finisce nel fiume e porta {A} fino alle terme: il conto è così salato che ci si resta a lavorare."
    ]
   }
  },
  "Passerotto": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il passerotto di {A} si posa sul cappello del sindaco e cinguetta: il sindaco, lusingato, saluta la banda.",
     "La banda di {A} segue il passerotto, che la porta dritta alle briciole del fornaio: pane caldo per tutti."
    ],
    "perde": [
     "Il passerotto di {A} trova un davanzale con le briciole e una passerotta: resta lì a metter su famiglia."
    ],
    "ferito": [
     "La banda cittadina suona forte: il passerotto si tuffa nel colletto di {A}, e il solletico non passa più."
    ]
   },
   "diligenza": {
    "ok": [
     "Il passerotto di {A} becca il nodo del sacco sul tetto della diligenza: le monete cadono tintinnando.",
     "Il passerotto si posa sul naso del cocchiere, che resta immobile per non disturbarlo: {A} prende il sacco."
    ],
    "perde": [
     "Il passerotto di {A} si appisola nel manicotto di una passeggera e riparte con la diligenza."
    ],
    "ferito": [
     "{A} insegue il passerotto che insegue la diligenza: finisce in un cespuglio di more, naso tutto graffiato."
    ],
    "male": [
     "Il passerotto affida a {A} il nido con le uova: si cova a turno, e intanto l'oro lo trovano altri."
    ]
   }
  },
  "Cavallo di Sapone": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo di sapone di {A} lascia una scia profumata: le signore si affacciano tutte a ringraziare.",
     "Piove sulla città: il cavallo di sapone di {A} fa le bolle e i bambini ci saltano dentro."
    ],
    "perde": [
     "Il lavandaio vede il cavallo di sapone di {A}, lo compra a scaglie e lo scioglie nel mastello."
    ],
    "ferito": [
     "Il cavallo di sapone è così liscio che {A} scivola giù in piazza e batte il sedere sul selciato."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cavallo di {A} si squaglia un po' sulla strada: la diligenza pattina e il sacco salta fuori.",
     "Il cocchiere sente profumo di lavanda, si incanta e rallenta: {A} allunga la mano sul sacco."
    ],
    "perde": [
     "Passando il guado il cavallo di sapone di {A} diventa schiuma e il fiume lo porta via."
    ],
    "ferito": [
     "Il cavallo di sapone galoppa e fa schiuma: {A} arriva alla diligenza con gli occhi che bruciano."
    ],
    "male": [
     "Il cavallo di {A} si scioglie tutto: con le bolle la banda apre una lavanderia e butta il piccone."
    ]
   }
  },
  "Topolino": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città col topolino sul palmo: il droghiere, che ha paura, offre tutto purché se ne vada.",
     "Il topolino di {A} si inchina dalla tasca: la figlia del sarto gli cuce un gilet su misura."
    ],
    "perde": [
     "Il topolino di {A} annusa il formaggio della bottega e ci si trasferisce con le valigie."
    ],
    "ferito": [
     "Un gatto punta il topolino in tasca a {A}: graffietto sul fianco e fuga in mezzo ai barili."
    ]
   },
   "diligenza": {
    "ok": [
     "Il topolino di {A} sale sulla diligenza e rosicchia il nodo del sacco: l'oro piove sulla strada.",
     "La passeggera trova il topolino di {A} sul sedile, strilla e scappa giù: lascia la borsetta piena d'oro."
    ],
    "perde": [
     "Il topolino di {A} parte nel baule della diligenza in mezzo al formaggio: destinazione ignota."
    ],
    "ferito": [
     "Il topolino si infila nella camicia di {A} in piena corsa: ruzzolone e gomito sbucciato."
    ],
    "male": [
     "Il topolino scende dalla diligenza tra le gambe dei cavalli e {A} lo cerca tutta l'estate: addio oro."
    ]
   }
  },
  "Formica": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città tenendo la formica sul cappello: il farmacista la scambia per un gioiello.",
     "La formica di {A} porta in trionfo una briciola grande il doppio di lei: la piazza fa il tifo."
    ],
    "perde": [
     "La formica di {A} trova il formicaio della piazza e scompare in mezzo alle sorelle."
    ],
    "ferito": [
     "La formica cammina sul collo di {A} proprio davanti a tutti: balletto di solletico in piazza."
    ]
   },
   "diligenza": {
    "ok": [
     "La formica di {A} sale sul naso del cocchiere: lui si agita, molla le redini e il sacco è libero.",
     "La formica di {A} chiama le colleghe: in fila indiana portano giù il sacco un granello alla volta."
    ],
    "perde": [
     "La formica di {A} sale sulla ruota della diligenza e gira via insieme a lei."
    ],
    "ferito": [
     "La formica di {A} si arrampica dentro lo stivale in corsa: saltelli su un piede fino al tramonto."
    ],
    "male": [
     "La formica trova il miele sulla diligenza: {A} sale a riprenderla e si ritrova in un'altra contea."
    ]
   }
  },
  "Cavallo di Zucchero": {
   "tag": "",
   "arrivo": {
    "ok": [
     "Il cavallo di zucchero di {A} entra in città luccicando: i bambini lo credono un premio e fanno festa.",
     "La pasticciera vede il cavallo di zucchero, lo trova un capolavoro e offre torte alla banda di {A}."
    ],
    "perde": [
     "Due gocce di pioggia e il cavallo di zucchero di {A} diventa sciroppo sul selciato."
    ],
    "ferito": [
     "Il sole ammorbidisce il cavallo di zucchero: {A} smonta con i pantaloni incollati e cammina rigido."
    ]
   },
   "diligenza": {
    "ok": [
     "I cavalli della diligenza si fermano a leccare il cavallo di zucchero: {A} intanto carica il sacco.",
     "Il cocchiere goloso vuole il cavallo di zucchero di {A} per le nozze della figlia: lo paga a peso d'oro."
    ],
    "perde": [
     "Le api scoprono il cavallo di zucchero di {A} e ci fanno sopra l'alveare: di salirci non se ne parla più."
    ],
    "ferito": [
     "Un'ape segue il cavallo di zucchero fino alla diligenza e sbaglia bersaglio: il naso di {A}."
    ],
    "male": [
     "Il cavallo di zucchero richiama tutte le formiche della contea: {A} scappa col treno e non torna più."
    ]
   }
  },
  "Bastone da Passeggio": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città a passo lento col bastone: la nonnina di turno porta una sedia, anzi un pranzo.",
     "Il vento porta via il cappello del sindaco: {A} lo ripesca col bastone e riceve una stretta di mano."
    ],
    "perde": [
     "Il vecchio giudice in piazza zoppica: {A} gli lascia il bastone, e lui se lo tiene."
    ],
    "ferito": [
     "Il bastone si infila tra le assi del marciapiede: {A} fa mezzo giro e atterra sul fianco."
    ]
   },
   "diligenza": {
    "ok": [
     "Col bastone {A} aggancia il sacco dal tetto della diligenza mentre passa al trotto.",
     "{A} infila il bastone tra i raggi della ruota: la diligenza si ferma e il sacco rotola giù."
    ],
    "perde": [
     "Il bastone di {A} finisce tra i raggi della diligenza e diventa un mucchio di stuzzicadenti."
    ],
    "ferito": [
     "{A} corre appoggiandosi al bastone, che scivola su un sasso: ginocchio a melanzana."
    ],
    "male": [
     "Una passeggera vede {A} col bastone e offre un mese alle terme a tutta la banda: l'oro intanto finisce."
    ]
   }
  },
  "Cavallo Invisibile": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} trotta a cavalcioni del nulla schioccando la lingua: la città, per educazione, fa i complimenti.",
     "Il matto del paese giura che il cavallo invisibile di {A} è bellissimo: lo seguono tutti curiosi."
    ],
    "perde": [
     "{A} lega il cavallo invisibile al palo del saloon e poi non lo trova più."
    ],
    "ferito": [
     "{A} monta il cavallo invisibile proprio dove non c'è: gran botta di sedere davanti a tutti."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cocchiere vede {A} galoppare sul niente, crede ai fantasmi e butta giù il sacco.",
     "{A} grida «fermi, il mio cavallo è in mezzo!» e la diligenza si inchioda per non investirlo."
    ],
    "perde": [
     "Accanto alla diligenza {A} giura di sentire nitrire lontano: il cavallo invisibile è andato per i fatti suoi."
    ],
    "ferito": [
     "Sul cavallo invisibile {A} piega le ginocchia per tutta la corsa: gambe a fiocco fino a sera."
    ],
    "male": [
     "Lo sceriffo trova {A} che striglia l'aria e propone una lunga vacanza tranquilla dal dottore."
    ]
   }
  },
  "Tappeto": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} stende il tappeto in mezzo alla strada e ci si siede a bere il tè: la città viene a sedersi.",
     "La banda di {A} entra srotolando il tappeto rosso davanti a sé: tutti pensano a un ospite illustre."
    ],
    "perde": [
     "La moglie del sindaco vede il tappeto di {A}: perfetto per il salotto, e paga due monete."
    ],
    "ferito": [
     "Il tappeto si arriccia in piazza e {A} ci inciampa a faccia in giù: naso gonfio come una patata."
    ]
   },
   "diligenza": {
    "ok": [
     "{A} stende il tappeto sulla strada: la diligenza ci scivola sopra come sul burro e si ferma.",
     "Il cocchiere vede il tappeto di {A}, crede a una cerimonia, scende col cappello in mano e lascia il sacco."
    ],
    "perde": [
     "La diligenza passa sul tappeto di {A} e se lo porta via arrotolato intorno alla ruota."
    ],
    "ferito": [
     "La diligenza parte col tappeto e {A} non lo molla: strisciata fino alla curva, pancia che brucia."
    ],
    "male": [
     "{A} si arrotola nel tappeto per nascondersi e finisce nel bagagliaio della diligenza: destinazione Boston."
    ]
   }
  },
  "Pesce nel Secchio": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città col secchio sottobraccio: il pesce salta e schizza i curiosi, che ridono e applaudono.",
     "Il pesce fa le bolle a tempo con i tamburi del paese: la città offre il pranzo agli artisti di {A}."
    ],
    "perde": [
     "Alla fontana il pesce di {A} salta dal secchio e si trasferisce: finalmente spazio."
    ],
    "ferito": [
     "Il pesce dà un colpo di coda entrando in città: {A} si bagna da capo a piedi e starnutisce a raffica."
    ]
   },
   "diligenza": {
    "ok": [
     "Il pesce salta dal secchio in grembo al cocchiere: lui molla le redini e {A} si prende il sacco.",
     "Il cocchiere assetato beve dal secchio di {A}, si trova il pesce in bocca e molla il sacco."
    ],
    "perde": [
     "Il secchio si rovescia nel torrente vicino alla diligenza: il pesce di {A} saluta con la coda."
    ],
    "ferito": [
     "{A} insegue la diligenza col secchio pieno, se lo versa nelle scarpe e si prende un bel raffreddore."
    ],
    "male": [
     "Il pesce scappa nel fiume: {A} lo cerca con la canna, apre una pescheria e alla miniera non torna."
    ]
   }
  },
  "Cavalluccio Marino": {
   "tag": "",
   "arrivo": {
    "ok": [
     "{A} entra in città col cavalluccio marino nella boccia: nessuno ne ha mai visto uno, fila lunghissima.",
     "Il cavalluccio di {A} fa un ricciolo con la coda nella boccia: la maestra ci porta tutti gli scolari."
    ],
    "perde": [
     "Il farmacista offre un sacco di monete per il cavalluccio di {A}: ora sta in vetrina tra le ampolle."
    ],
    "ferito": [
     "L'acqua della boccia schizza in faccia a {A} mentre la città guarda: starnuti a non finire."
    ]
   },
   "diligenza": {
    "ok": [
     "Il cocchiere scende per vedere il cavalluccio di mare: intanto la banda di {A} si prende il sacco.",
     "La signora della diligenza non ha mai visto il mare: paga in oro per guardare il cavalluccio di {A}."
    ],
    "perde": [
     "La boccia di {A} si rovescia nel torrente: il cavalluccio marino va a cercare il mare."
    ],
    "ferito": [
     "{A} corre stringendo la boccia e non guarda dove va: ginocchia sbucciate e camicia zuppa."
    ],
    "male": [
     "Il cavalluccio marino vuole il mare vero: {A} parte per la costa e la miniera resta lì."
    ]
   }
  },
  "Un Paio di Scarpe Buone": {
   "tag": "",
   "arrivo": {
    "ok": [
     "La banda di {A} entra in città a piedi, con le scarpe buone lucidate: la sarta crede a un matrimonio.",
     "La nonnina vede le scarpe buone di {A}, pulite e belle, e decide che è una persona da invitare a pranzo."
    ],
    "perde": [
     "Il calzolaio di città offre tanto per le scarpe buone di {A}: affare fatto, si va in calzini."
    ],
    "ferito": [
     "Le scarpe buone di {A} sono strette: vesciche a ogni passo, e si entra in città camminando sulle uova."
    ]
   },
   "diligenza": {
    "ok": [
     "Con le scarpe buone {A} corre tra i sassi, raggiunge la diligenza in salita e apre lo sportello.",
     "Le scarpe di {A} luccicano tanto che il cocchiere resta abbagliato e frena: il sacco è lì."
    ],
    "perde": [
     "Correndo {A} perde una scarpa nel fango, poi l'altra: la diligenza va, le scarpe restano lì."
    ],
    "ferito": [
     "Le scarpe buone non sono fatte per la corsa: dopo la diligenza {A} cammina sulle punte."
    ],
    "male": [
     "Sulla diligenza un maestro di ballo vede le scarpe di {A} e cerca un aiuto: si va a New York, l'oro no."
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
  "Sarto dei Cowboy": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il sarto ricuce in un lampo il gilet di {A}, rimasto a brandelli: più bello di prima, tutti lo invidiano.",
     "Il sarto attacca un bottone al baro e dalla manica piovono assi: {A} si riprende tutta la posta."
    ],
    "scappa": [
     "Uno sposo ha il vestito che scoppia: il sarto di {A} lo accompagna all'altare tenendo le cuciture per anni."
    ],
    "ferito": [
     "Il sarto prende le misure a {A} per una camicia nuova: spillo nel fianco."
    ],
    "male": [
     "Il sarto veste {A} di pizzi per le nozze del paese: tra balli e torte passa il mese, e l'oro è finito."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il sarto cambia a {A} giacca e cappello: lo sceriffo cerca una giacca blu e passa oltre.",
     "Lo sceriffo ha i pantaloni strappati: il sarto li cuce con calma, e intanto {A} scompare."
    ],
    "scappa": [
     "Il sarto vede la divisa sformata dello sceriffo e va in caserma a rifarle tutte: {A} resta senza sarto."
    ],
    "ferito": [
     "Il sarto infila {A} in un manichino per sfuggire allo sceriffo: spilli dappertutto."
    ],
    "male": [
     "Il sarto dimentica sul vestito di {A} l'etichetta col nome: lo sceriffo legge e tanti saluti alla banda."
    ]
   }
  },
  "Architetta": {
   "tag": "",
   "saloon": {
    "ok": [
     "La rissa sfonda il tetto: l'architetta ridisegna due travi e l'oste offre la cena a {A}.",
     "L'architetta costruisce un muro di tavoli tra le torte e {A}: neanche uno schizzo."
    ],
    "scappa": [
     "L'architetta vede il saloon tutto storto e resta a rifarlo da cima a fondo: a {A} regala il primo mattone."
    ],
    "ferito": [
     "L'architetta mostra la trave maestra a {A}, che la trova con la fronte: bel bollo tondo."
    ],
    "male": [
     "L'architetta disegna a {A} una casetta col portico così bella che la banda la costruisce e ci resta."
    ]
   },
   "sceriffo": {
    "ok": [
     "L'architetta prova allo sceriffo, pianta alla mano, che la stanza di {A} non esiste: lui ci crede e va via.",
     "L'architetta mostra allo sceriffo la crepa nella sua cella: lui scappa a ripararla e dimentica {A}."
    ],
    "scappa": [
     "L'architetta vede la prigione tutta storta e resta lì a rifarla: a {A} lascia la sua matita spuntata."
    ],
    "ferito": [
     "L'architetta fa passare {A} dalla finestra che ha disegnato stretta: spalle incastrate un'ora."
    ],
    "male": [
     "L'architetta mostra con vanto il passaggio segreto allo sceriffo, che lo mura: la banda di {A} molla tutto."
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
  "Nuotatrice di Fiume": {
   "tag": "",
   "saloon": {
    "ok": [
     "Scoppia la caldaia e il saloon si allaga: la nuotatrice porta {A} a riva col suo vassoio di frittelle.",
     "Gara di chi beve più limonata senza respirare: la nuotatrice vince per {A} e nessuno paga."
    ],
    "scappa": [
     "La nuotatrice di {A} sente parlare di una gara fino al mare: si tuffa e la vedono solo i pesci."
    ],
    "ferito": [
     "La nuotatrice fa fare a {A} il bagno nel barile per lavar via la torta: raffreddore immediato."
    ],
    "male": [
     "La nuotatrice insegna a {A} il dorso: la banda va in gara per tutta la contea e scorda la miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "La nuotatrice sfida lo sceriffo a raggiungerla in mezzo al fiume: lui annaspa e di {A} non chiede più.",
     "La nuotatrice soffia il mandato allo sceriffo e se lo porta a nuoto: non si legge più, e {A} è a posto."
    ],
    "scappa": [
     "Per sfuggire allo sceriffo la nuotatrice si tuffa nel fiume: a {A} arriva una cartolina dal mare."
    ],
    "ferito": [
     "La nuotatrice fa guadare il fiume a {A}: un granchio si appende al dito del piede e non lo molla più."
    ],
    "male": [
     "La nuotatrice porta via {A} sul fiume in piena: la corrente li scarica al mare, a un mese dalla miniera."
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
  "Fotografa": {
   "tag": "",
   "saloon": {
    "ok": [
     "La fotografa urla «fermi tutti!» col lampo: i rissosi restano in posa e {A} prende la torta.",
     "La fotografa fa il ritratto all'oste: lui è così felice del risultato che offre la cena a {A}."
    ],
    "scappa": [
     "La fotografa di {A} sente di un matrimonio con cento invitati e corre via col treppiede."
    ],
    "ferito": [
     "La fotografa accende il magnesio troppo vicino a {A}: occhi a stelline per un'ora."
    ],
    "male": [
     "La fotografa appende in piazza la foto di {A} con la torta in faccia: dalla vergogna, addio miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "La fotografa fa al manifesto un ritocco: ora il ricercato ha le orecchie a sventola, e {A} no.",
     "Lo sceriffo vuole un ritratto col cavallo: la fotografa lo tiene fermo mezz'ora, {A} se ne va."
    ],
    "scappa": [
     "La fotografa vede un tramonto perfetto e gli corre dietro: {A} è ancora in posa."
    ],
    "ferito": [
     "La fotografa mette {A} dietro il telo nero per nascondersi: un quarto d'ora di crampi."
    ],
    "male": [
     "La fotografa mostra le sue foto allo sceriffo: in una {A} tiene la mappa, che viene subito sequestrata."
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
  "Orologiaia": {
   "tag": "",
   "saloon": {
    "ok": [
     "L'orologiaia manda avanti l'orologio del saloon: è l'ora di chiusura, tutti fuori, e {A} si salva.",
     "L'orologiaia ripara il cucù dell'oste, che piange di gioia e cancella il conto di {A}."
    ],
    "scappa": [
     "L'orologiaia scopre che il campanile è fermo da Natale, sale a ripararlo e resta lassù: {A} la sente ogni ora."
    ],
    "ferito": [
     "La molla carica dell'orologiaia scatta in mano a {A} e rimbalza dritta sul naso, ahi che naso."
    ],
    "male": [
     "L'orologiaia insegna a {A} a montare ingranaggi: tre mesi a cercare una rotellina, miniera persa."
    ]
   },
   "sceriffo": {
    "ok": [
     "L'orologiaia fa suonare tutte le sveglie insieme: lo sceriffo si confonde e {A} fila.",
     "L'orologiaia porta indietro l'orologio: lo sceriffo va a fare colazione e lascia {A} in pace."
    ],
    "scappa": [
     "L'orologiaia parte per la Svizzera a sentire il cucù più grande del mondo: a {A} regala una lancetta."
    ],
    "ferito": [
     "L'orologiaia nasconde {A} nella cassa del pendolo: a ogni ora, un rintocco sulla testa."
    ],
    "male": [
     "L'orologiaia dice allo sceriffo l'ora esatta del colpo di {A}: la banda rinuncia alla miniera."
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
  "Vasaia": {
   "tag": "",
   "saloon": {
    "ok": [
     "La vasaia para le torte volanti coi suoi piatti fondi e le serve in tavola: {A} ha la cena gratis.",
     "La vasaia modella un bicchiere bellissimo, che l'oste compra: paga tutto il conto di {A}."
    ],
    "scappa": [
     "Dopo la rissa l'oste non ha più un piatto: la vasaia resta lì a rifarne mille, e a {A} spedisce una tazza."
    ],
    "ferito": [
     "La vasaia passa a {A} la creta da tirare: dita impastate e crampi."
    ],
    "male": [
     "La vasaia insegna il tornio a {A}: trecento brocche dopo, della miniera resta solo il disegno sul vaso."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo cerca {A} e rompe un vaso: per ripagarlo smette di indagare e spazza i cocci.",
     "La vasaia mette {A} dentro la giara più grande e la chiude: lo sceriffo passa davanti fischiettando."
    ],
    "scappa": [
     "La vasaia vede le brocche sbeccate della prigione e apre lì il suo forno: a {A} lascia un portacenere storto."
    ],
    "ferito": [
     "La vasaia fa a {A} una maschera di argilla per non farsi riconoscere: la pelle tira tutto il giorno."
    ],
    "male": [
     "La vasaia cuoce la mappa di {A} nel forno per nasconderla: ne esce cenere, e la banda torna a casa."
    ]
   }
  },
  "Spazzacamino": {
   "tag": "",
   "saloon": {
    "ok": [
     "Lo spazzacamino sbuffa fuliggine nel saloon: la rissa diventa gara di starnuti e {A} la vince.",
     "Lo spazzacamino pulisce il camino del saloon e trova un sacchetto di monete: metà è di {A}."
    ],
    "scappa": [
     "Lo spazzacamino sale sul campanile, si innamora della vista e non scende più: {A} lo saluta col binocolo."
    ],
    "ferito": [
     "Lo spazzacamino dà a {A} una pacca sulla spalla: resta un'impronta nera e lo starnuto dura un'ora."
    ],
    "male": [
     "Lo spazzacamino convince {A} a fare il mestiere: camini tutto il giorno, l'oro non lo cerca più."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo spazzacamino infila {A} nella canna fumaria: lo sceriffo guarda sotto, non sopra.",
     "Lo spazzacamino soffia una nuvola nera addosso allo sceriffo, che va a lavarsi e si scorda di {A}."
    ],
    "scappa": [
     "Lo spazzacamino vede cento camini nella città vicina e ci va di tetto in tetto: a {A} resta la fuliggine."
    ],
    "ferito": [
     "Lo spazzacamino fa salire {A} sul tetto per nascondersi: scivolata e sedere nero di fuliggine."
    ],
    "male": [
     "Le impronte nere dello spazzacamino portano lo sceriffo fino a {A}: la banda è scoperta e molla tutto."
    ]
   }
  },
  "Giocoliere": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il giocoliere acchiappa al volo tutte le torte e le rimette sul bancone: {A} ne mangia tre.",
     "Il baro lascia cadere un asso dalla manica, preso dal giocoliere al volo: {A} si riprende la posta."
    ],
    "scappa": [
     "L'oste vuole il numero delle palline ogni sera: il giocoliere di {A} firma il contratto e resta al saloon."
    ],
    "ferito": [
     "Il giocoliere lancia tre bottiglie di gazzosa: la terza cade sul piede di {A}, alluce gonfio come un uovo."
    ],
    "male": [
     "Il giocoliere insegna a {A} il numero con sei uova: si rompono tutte e per ripagarle si lavora un anno."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il giocoliere fa volare le manette dello sceriffo insieme alle mele: non si trovano più, e {A} è a posto.",
     "Lo sceriffo fissa le palline che girano, gli si incrociano gli occhi e scorda di cercare {A}."
    ],
    "scappa": [
     "Un impresario vede il giocoliere al saloon e lo porta in tournée: {A} ha un posto in prima fila, pagando."
    ],
    "ferito": [
     "Il giocoliere usa {A} come quarta palla: giravolte e nausea."
    ],
    "male": [
     "Il giocoliere fa volare anche la mappa di {A}: il vento se la porta, e la banda torna a casa."
    ]
   }
  },
  "Portinaia": {
   "tag": "",
   "saloon": {
    "ok": [
     "La portinaia sa dove l'oste nasconde i biscotti: per non farlo sapere, lui cancella il conto di {A}.",
     "La portinaia chiude la porta in faccia ai rissosi: «Non si passa» e {A} cena tranquillamente."
    ],
    "scappa": [
     "La portinaia sente mezzo pettegolezzo e insegue l'altra metà per la contea: {A} non saprà mai la fine."
    ],
    "ferito": [
     "La portinaia spazza via la rissa e con la scopa pesta un alluce di {A}: saltelli per tutto il saloon."
    ],
    "male": [
     "La portinaia racconta a tutti dove {A} nasconde i soldi: la banda resta senza un centesimo e si scioglie."
    ]
   },
   "sceriffo": {
    "ok": [
     "«{A}? Mai sentito quel nome», dice la portinaia, e gli racconta di tutta la contea: lo sceriffo fugge.",
     "La portinaia manda lo sceriffo a fare la spesa per lei: lui obbedisce, e {A} può uscire."
    ],
    "scappa": [
     "La portinaia scopre un palazzo con quaranta inquilini da spiare e trasloca: a {A} lascia lo zerbino."
    ],
    "ferito": [
     "La portinaia nasconde {A} tra le scope: una cade e il manico lascia in fronte un bel bernoccolo."
    ],
    "male": [
     "La portinaia non sa tenere la bocca chiusa: a metà domanda dice tutto di {A} e la banda è finita."
    ]
   }
  },
  "Idraulico": {
   "tag": "",
   "saloon": {
    "ok": [
     "Lo scarico del saloon esplode: l'idraulico lo ripara e l'oste cancella il conto di {A}.",
     "L'idraulico apre un tubo sopra la rissa: tutti fradici e calmi, e {A} sotto il tavolo con la crostata."
    ],
    "scappa": [
     "Scoppia un tubo in fondo alla via, poi un altro, poi un altro: l'idraulico li segue e {A} lo perde di vista."
    ],
    "ferito": [
     "L'idraulico chiede a {A} di tenere il tubo: schizzo in faccia e singhiozzo per un'ora."
    ],
    "male": [
     "L'idraulico rompe il serbatoio del saloon: la banda di {A} passa l'estate ad asciugare il pavimento."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo ha il rubinetto che gocciola: l'idraulico lo aggiusta e in cambio lui ignora {A}.",
     "L'idraulico smonta il rubinetto sotto il naso dello sceriffo: lui si distrae a guardare e {A} fila."
    ],
    "scappa": [
     "L'idraulico sente gocciolare sotto la città e si cala nel pozzo: a {A} risponde solo l'eco. E una goccia."
    ],
    "ferito": [
     "L'idraulico nasconde {A} in un tubo di scarico: ne esce con le spalle piegate a parentesi."
    ],
    "male": [
     "L'idraulico allaga la via per fermare lo sceriffo: si scioglie anche la mappa, e {A} torna a casa."
    ]
   }
  },
  "Guardiano di Oche": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Le oche del guardiano irrompono starnazzando: i rissosi scappano dalle finestre e {A} mangia in pace.",
     "Un'oca del guardiano depone un uovo nel piatto di {A}: frittata gratis per tutta la banda."
    ],
    "scappa": [
     "In cucina c'è becchime gratis: le oche non si muovono più, il guardiano nemmeno, e {A} perde ai voti."
    ],
    "ferito": [
     "Un'oca gelosa pizzica il polpaccio di {A} sotto il tavolo."
    ],
    "male": [
     "Le oche scelgono {A} come mamma: ottanta piccole in fila per lo stagno, e in miniera non ci stanno."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo vede le oche e scappa sul tetto: {A} può finire la colazione.",
     "Il guardiano lancia il granturco sul mandato: le oche si mangiano tutto e {A} saluta lo sceriffo."
    ],
    "scappa": [
     "Le oche partono verso il lago e il guardiano le insegue col bastone senza tornare: a {A} resta un uovo."
    ],
    "ferito": [
     "Il guardiano nasconde {A} in mezzo alle oche: beccata sul gomito."
    ],
    "male": [
     "Le oche circondano {A} e starnazzano tanto che arriva lo sceriffo: banda scoperta e mappa sequestrata."
    ]
   }
  },
  "Pittrice di Insegne": {
   "tag": "",
   "saloon": {
    "ok": [
     "La pittrice rifà l'insegna del saloon in cinque minuti: l'oste si commuove e offre a {A} la cena.",
     "La pittrice dipinge una finta porta sul muro: i rissosi ci sbattono, e {A} esce da quella vera."
    ],
    "scappa": [
     "Ogni paese della contea vuole un'insegna nuova: la pittrice parte coi pennelli, e {A} trova la firma ovunque."
    ],
    "ferito": [
     "La pittrice rovescia il barattolo di rosso: {A} ci scivola sopra e batte il sedere, a strisce fino al collo."
    ],
    "male": [
     "La pittrice fa un ritratto così bello di {A} che lo vuole un museo di Parigi, con l'originale accanto."
    ]
   },
   "sceriffo": {
    "ok": [
     "La pittrice ridipinge il manifesto: ora il ricercato ha i baffi e {A} non c'entra più nulla.",
     "Lo sceriffo entra: la pittrice gli fa il ritratto. Mezz'ora fermo in posa, e {A} intanto se ne va."
    ],
    "scappa": [
     "La pittrice vede le celle grigie e resta in prigione a dipingerci il mare: a {A} arriva l'invito alla mostra."
    ],
    "ferito": [
     "La pittrice dipinge {A} come il muro per non farsi vedere: la vernice secca e tira la pelle per tre giorni."
    ],
    "male": [
     "La pittrice rifà il manifesto troppo somigliante: per la vergogna {A} si trasferisce in un altro paese."
    ]
   }
  },
  "Gelataio": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il gelataio serve coni a tutti i rissosi: con la bocca piena non si litiga, e {A} si gode il suo.",
     "Il gelataio offre a {A} una coppa gigante alla crema: passa ogni acciacco e si balla."
    ],
    "scappa": [
     "Con il gran caldo la piazza fa la fila dal gelataio, che resta lì: {A} riparte con un solo cono."
    ],
    "ferito": [
     "Il gelataio infila un cubetto di ghiaccio nel colletto di {A}: singhiozzo per un'ora."
    ],
    "male": [
     "Il gelataio inventa il gusto «{A}», che va a ruba: a forza di firmare coni, l'oro passa di mente."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo sudato riceve un cono gratis: occhi lucidi, saluta {A} e va a mangiarlo all'ombra.",
     "Il gelataio promette allo sceriffo un gusto col suo nome: lui corre ad assaggiarlo e scorda {A}."
    ],
    "scappa": [
     "Il gelataio sente dire che al nord la neve è gratis e parte col carretto: {A} trova solo una pozzanghera."
    ],
    "ferito": [
     "Il gelataio nasconde {A} nel baule del ghiaccio: orecchie gelate fino a domani."
    ],
    "male": [
     "Il gelataio offre un cono allo sceriffo con la mappa del covo di {A} come carta: la banda è scoperta."
    ]
   }
  },
  "Tessitrice": {
   "tag": "",
   "saloon": {
    "ok": [
     "La tessitrice cuce al volo una rete tra i pilastri: le torte ci restano appese e {A} le raccoglie.",
     "La tessitrice ricama un fiore sul tovagliolo dell'oste, che si scioglie e regala la cena a {A}."
    ],
    "scappa": [
     "La tessitrice trova nel retro un telaio grande come un carro e resta lì: a {A} spedirà una sciarpa."
    ],
    "ferito": [
     "La tessitrice avvolge {A} in una coperta per proteggere dalle torte: caldo da svenire."
    ],
    "male": [
     "La tessitrice convince {A} a filare lana: la banda ora ha un gregge e la miniera non serve."
    ]
   },
   "sceriffo": {
    "ok": [
     "La tessitrice copre {A} con un tappeto arrotolato: lo sceriffo ci inciampa, si scusa e se ne va.",
     "Lo sceriffo ha un buco sui pantaloni: la tessitrice lo rammenda e lui, grato, non vede {A}."
    ],
    "scappa": [
     "La tessitrice si innamora dello sceriffo dalla divisa strappata e lo sposa: {A} manda i confetti."
    ],
    "ferito": [
     "La tessitrice infila {A} in un fagotto di lana: prurito dalla testa ai piedi."
    ],
    "male": [
     "La tessitrice ha ricamato l'indirizzo sulla bandana di {A}: arriva lo sceriffo e la banda molla tutto."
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
  "Burattinaio": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il burattino racconta una barzelletta: i rissosi ridono, posano le sedie e {A} cena in pace.",
     "Il burattinaio mette in scena un oste generoso: quello vero si commuove e cancella il conto di {A}."
    ],
    "scappa": [
     "Il saloon paga una commedia ogni sera: il burattinaio monta lì il teatrino, e {A} ha il biglietto scontato."
    ],
    "ferito": [
     "Il burattinaio lega i fili ai polsi di {A} per prova: braccia annodate fino a domani."
    ],
    "male": [
     "Il burattinaio affida a {A} la voce narrante e ci prendono gusto: la miniera la lasciano ad altri."
    ]
   },
   "sceriffo": {
    "ok": [
     "Un burattino sceriffo ordina di lasciare stare {A}: quello vero si mette sull'attenti e obbedisce.",
     "Il burattinaio veste un pupazzo come {A}: lo sceriffo ammanetta il pupazzo e torna soddisfatto."
    ],
    "scappa": [
     "I bambini del paese non hanno mai visto uno spettacolo: il burattinaio resta, e a {A} fa ciao un pupazzo."
    ],
    "ferito": [
     "Il burattinaio nasconde {A} dietro il teatrino: il palo crolla e sulla testa spunta un bel bernoccolo."
    ],
    "male": [
     "Il burattinaio recita il colpo alla miniera davanti allo sceriffo: il piano è svelato, {A} lascia stare."
    ]
   }
  },
  "Cioccolataia": {
   "tag": "",
   "saloon": {
    "ok": [
     "La cioccolataia passa un cioccolatino ai due rissosi: si commuovono, si abbracciano e {A} cena.",
     "La cioccolataia scioglie cioccolata calda nella tazza di {A}: passa ogni acciacco."
    ],
    "scappa": [
     "La cioccolataia trova un forno enorme nel retro, ci apre bottega e saluta {A} dalla vetrina."
    ],
    "ferito": [
     "La cioccolataia fa assaggiare a {A} il pezzo al peperoncino: bocca in fiamme fino a domattina."
    ],
    "male": [
     "La cioccolataia chiede a {A} di assaggiare tutti i gusti: tre mesi di cioccolato, miniera scordata."
    ]
   },
   "sceriffo": {
    "ok": [
     "La cioccolataia porge allo sceriffo una scatola col fiocco: occhi lucidi, se ne va senza {A}.",
     "La cioccolataia dipinge di cacao il viso di {A}: lo sceriffo cerca una faccia pulita."
    ],
    "scappa": [
     "Lo sceriffo chiede in moglie la cioccolataia di {A}: lei dice sì tra due scatole col fiocco."
    ],
    "ferito": [
     "La cioccolataia nasconde {A} nel pentolone tiepido: appiccicume fin dietro le orecchie."
    ],
    "male": [
     "La cioccolataia regala allo sceriffo una tavoletta avvolta nella mappa di {A}: fine dell'oro."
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
  "Meteorologo": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il meteorologo annuncia un tornado: tutti giù in cantina, rissa compresa, e {A} resta a cenare.",
     "Il meteorologo scommette, per {A}, che pioverà nel saloon: cede il tetto e la posta è vinta."
    ],
    "scappa": [
     "Il meteorologo vede una nuvola strana a est e corre a studiarla: {A} può aspettarlo fino a Natale."
    ],
    "ferito": [
     "Il meteorologo dice che non pioverà: {A} esce senza cappello e prende un raffreddore."
    ],
    "male": [
     "Il meteorologo convince {A} che pioverà oro nell'orto: la banda aspetta lì e l'oro vero va ad altri."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il meteorologo avvisa lo sceriffo di una bufera in arrivo: lui corre a ritirare il bucato e {A} fila.",
     "Il meteorologo grida «eclissi!»: lo sceriffo resta col naso in aria e {A} esce dal retro."
    ],
    "scappa": [
     "Il meteorologo insegue un arcobaleno oltre le colline: a {A} aveva giurato «resto qui»."
    ],
    "ferito": [
     "Il meteorologo nasconde {A} in un barile durante la grandine: ne esce con tre bernoccoli."
    ],
    "male": [
     "Il meteorologo giura che è il giorno giusto per confessare: {A} dice tutto allo sceriffo, e il colpo salta."
    ]
   }
  },
  "Pappagallo": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il pappagallo grida «il baro ha l'asso nella manica!» e il tavolo restituisce le fiches a {A}.",
     "Il pappagallo canta la canzone più stonata del West: la gara è sua, e {A} incassa il premio."
    ],
    "scappa": [
     "Il pappagallo vede la pappagalla del pianista e vola via dalla spalla di {A} senza un «ciao»."
    ],
    "ferito": [
     "Il pappagallo vuole il biscotto e becca l'orecchio di {A}, che diventa rosso come un pomodoro."
    ],
    "male": [
     "Il pappagallo ripete a tutti la mappa segreta della banda: {A} si ritrova senza miniera."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo chiede di {A}: il pappagallo risponde «a Santa Fe!», e lo sceriffo galoppa via.",
     "Il pappagallo imita la moglie dello sceriffo: lui corre a casa a spazzare e si scorda di {A}."
    ],
    "scappa": [
     "Lo sceriffo offre un trespolo d'argento e i biscotti: il pappagallo di {A} trasloca gridando «evviva!»."
    ],
    "ferito": [
     "Per confondere lo sceriffo, il pappagallo strilla nell'orecchio di {A}, che fischia per un'ora."
    ],
    "male": [
     "Il pappagallo ripete allo sceriffo tutto il piano di {A} per la miniera: colpo annullato, tutti a casa."
    ]
   }
  },
  "Ombrellaio": {
   "tag": "",
   "saloon": {
    "ok": [
     "L'ombrellaio apre il suo ombrello più grande: le torte rimbalzano e {A} resta senza una macchia.",
     "L'ombrellaio lancia un ombrello tra i due rissosi: si girano tutti a guardarlo e {A} vince la mano."
    ],
    "scappa": [
     "Comincia il diluvio: l'ombrellaio corre a vendere in un paese più bagnato e {A} resta senza ombrello."
    ],
    "ferito": [
     "L'ombrello si apre di colpo al tavolo di {A}: una stecca dritta nell'orecchio."
    ],
    "male": [
     "L'ombrellaio convince {A} a vendere ombrelli nel deserto: la banda gira le fiere e scorda l'oro."
    ]
   },
   "sceriffo": {
    "ok": [
     "L'ombrellaio apre un ombrello sulla porta di {A}: lo sceriffo bussa sulla stoffa e se ne va perplesso.",
     "Lo sceriffo ha il suo ombrello bucato: l'ombrellaio lo ripara con un sorriso, e lui ignora {A}."
    ],
    "scappa": [
     "Il vento gonfia l'ombrello e porta via l'ombrellaio come un palloncino: {A} agita la mano."
    ],
    "ferito": [
     "L'ombrellaio nasconde {A} dentro un ombrello gigante: schiena a manico di ombrello."
    ],
    "male": [
     "{A} si nasconde sotto un ombrello con scritto il nome della banda: lo sceriffo sa leggere, e il colpo salta."
    ]
   }
  },
  "Il Topo del Saloon": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il topo del saloon conosce ogni buco: porta a {A} una crosta di formaggio e la carta del baro.",
     "Il topo del saloon sbuca sul tavolo dell'oste, che scappa strillando: conto dimenticato e {A} non paga."
    ],
    "scappa": [
     "Il topo trova sotto il bancone una forma di cacio enorme, ci si sistema dentro e lascia {A} senza saluti."
    ],
    "ferito": [
     "Il topo corre su per la manica di {A} durante la partita: per il solletico si ribalta, che botta alla schiena."
    ],
    "male": [
     "Il topo rosicchia il barile di limonata e allaga il saloon: {A} lava pavimenti finché la miniera è vuota."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo vede il topo di {A}, salta sulla sedia e strilla finché la banda non è lontana.",
     "Il topo rosicchia il manifesto proprio sulla faccia: ora nessuno sa chi sia {A}."
    ],
    "scappa": [
     "Il topo sente la banda del paese e si mette a marciare dietro il tamburo: a {A} resta mezza crosta."
    ],
    "ferito": [
     "Il topo si infila nello stivale di {A} mentre passa lo sceriffo: balletto e ginocchio sbucciato."
    ],
    "male": [
     "Il topo porta allo sceriffo un bottone perso da {A}: la legge bussa al covo e la banda si scioglie."
    ]
   }
  },
  "Lo Sposo in Fuga": {
   "tag": "",
   "saloon": {
    "ok": [
     "Lo sposo in fuga sale sul tavolo e racconta perché scappa: tutti piangono e pagano la cena a {A}.",
     "Entra la sposa con la scopa: la rissa si ferma, lo sposo si nasconde e {A} finisce la torta in pace."
    ],
    "scappa": [
     "La sposa trova lo sposo al saloon con un mazzo enorme: lui ci ripensa, e {A} fa gli auguri a tutti e due."
    ],
    "ferito": [
     "Lo sposo si tuffa sotto il tavolo tirando la tovaglia: la zuppa bollente finisce in grembo a {A}, che salta."
    ],
    "male": [
     "Lo sposo convince {A} a scappare con lui verso le montagne: là non ci sono mogli né miniere."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo è il fratello della sposa: corre dietro allo sposo e di {A} non si ricorda più.",
     "Lo sposo piange così forte per le nozze che lo sceriffo lo consola un'ora e scorda {A}."
    ],
    "scappa": [
     "La sposa arriva insieme al giudice: lo sposo salta dalla finestra, e a {A} resta in mano il bouquet."
    ],
    "ferito": [
     "Lo sposo trascina {A} nella siepe per scappare dallo sceriffo: graffi sulle braccia."
    ],
    "male": [
     "Lo sceriffo scopre che {A} aiuta lo sposo a scappare: la banda fa i camerieri alle nozze per un anno."
    ]
   }
  },
  "La Lumaca": {
   "tag": "",
   "saloon": {
    "ok": [
     "La lumaca passa sulle carte del baro, che si incollano tutte al tavolo: la posta va a {A}.",
     "La lumaca di {A} vince la gara di lentezza: l'oste, che aveva scommesso contro, paga la cena."
    ],
    "scappa": [
     "La lumaca esce dal saloon e tira dritto per la sua strada: {A} la saluta per tutta la sera."
    ],
    "ferito": [
     "{A} scivola sulla scia della lumaca col piatto in mano: sedere in terra e fagioli sul cappello."
    ],
    "male": [
     "La lumaca finisce nel piatto del giudice di gara: {A} deve lasciare il paese per la vergogna."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo fissa la lumaca che attraversa la porta, per non pestarla aspetta un'ora e {A} fila dal retro.",
     "La lumaca si arrampica sul manifesto e copre il nome di {A} con la sua scia."
    ],
    "scappa": [
     "La lumaca decide di vedere il mondo: {A} l'accompagna al cancello, ci vogliono tre settimane."
    ],
    "ferito": [
     "{A} resta immobile per non calpestare la lumaca mentre passa lo sceriffo: un crampo eterno."
    ],
    "male": [
     "La scia della lumaca porta lo sceriffo al nascondiglio di {A}: ci mette una settimana, ma la mappa la prende."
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
  "Il Ragazzo dei Giornali": {
   "tag": "r",
   "saloon": {
    "ok": [
     "Il ragazzo grida «Edizione straordinaria! L'oste offre a tutti!»: l'oste ci casca e {A} cena gratis.",
     "Il ragazzo piega un giornale a cappellone per {A}: le torte ci rimbalzano sopra, che eleganza."
    ],
    "scappa": [
     "Il giornale cerca un cronista: il ragazzo di {A} si mette la matita sull'orecchio e comincia subito."
    ],
    "ferito": [
     "Il ragazzo lancia un fascio di giornali che centra il naso di {A}: rosso come un pomodoro."
    ],
    "male": [
     "Il ragazzo stampa «Banda di {A} sciolta» per vendere di più: e la banda ci crede e si scioglie."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il ragazzo urla che assaltano la banca del paese vicino: lo sceriffo parte al galoppo e lascia {A}.",
     "Il ragazzo offre il giornale con lo sceriffo in prima pagina: lui si siede a leggere, {A} fila."
    ],
    "scappa": [
     "Il ragazzo è chiamato a dirigere il giornale della città e parte: {A} lo saluta alla stazione."
    ],
    "ferito": [
     "Il ragazzo nasconde {A} sotto la pila dei giornali: il peso è tale che la schiena resta a pezzi."
    ],
    "male": [
     "Il ragazzo vende il giornale con il piano della banda in prima pagina: {A} rinuncia alla miniera."
    ]
   }
  },
  "Il Pesce Rosso": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il pesce rosso guarda fisso il baro: il baro non regge lo sguardo e confessa, {A} incassa.",
     "Il pesce rosso si fa il bagno nella zuppa fredda di {A}: l'oste, mortificato, offre una cena intera."
    ],
    "scappa": [
     "L'oste mette il pesce in una grande boccia sul bancone: con tanto spazio, di {A} non si ricorda."
    ],
    "ferito": [
     "Il pesce dà un colpo di coda nella boccia: a {A} entra l'acqua nel naso e partono gli starnuti."
    ],
    "male": [
     "{A} scommette sul pesce alla gara di nuoto: perde la mappa e torna a casa."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo interroga il pesce per un'ora: risponde solo blub, e {A} intanto se ne va.",
     "Lo sceriffo si specchia nella boccia, si vede enorme, si spaventa e lascia in pace {A}."
    ],
    "scappa": [
     "Il pesce vede il torrente dietro la prigione e ci si tuffa: {A} resta con la boccia, ottima per i fiori."
    ],
    "ferito": [
     "{A} nasconde la boccia sotto il cappello davanti allo sceriffo: doccia nel colletto e gran raffreddore."
    ],
    "male": [
     "La boccia si rovescia sul mandato e sullo sceriffo: {A} lava e stira divise per un anno, altro che scavare."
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
  "L'Influencer del 1880": {
   "tag": "r",
   "saloon": {
    "ok": [
     "L'influencer del 1880 mostra il piatto a tutti: l'oste, per la pubblicità, offre a {A} una cena di lusso.",
     "L'influencer fa posare i rissosi per il dagherrotipo: tutti immobili, e {A} cena in pace."
    ],
    "scappa": [
     "Il saloon offre all'influencer un contratto d'oro e addio banda: a {A} restano gli annunci sui muri."
    ],
    "ferito": [
     "L'influencer chiede a {A} di ripetere la caduta per il dagherrotipo: tre volte sul sedere."
    ],
    "male": [
     "L'influencer scrive sul giornale che {A} dorme con l'orsetto: dalla vergogna, via col primo treno."
    ]
   },
   "sceriffo": {
    "ok": [
     "L'influencer convince lo sceriffo a posare col cappello di lato: un'ora di pose, e {A} fila.",
     "Lo sceriffo vuole finire sul giornale: l'influencer gli detta un articolo e lui dimentica {A}."
    ],
    "scappa": [
     "Lo sceriffo sogna un libro sulla sua vita: l'influencer va a scriverlo, e {A} compare solo nelle note."
    ],
    "ferito": [
     "L'influencer fa un lampo di magnesio per confondere lo sceriffo, ma {A} lo fissa: occhi a pallini."
    ],
    "male": [
     "L'influencer stampa in prima pagina la miniera segreta di {A}: il giorno dopo ci scavano in seimila."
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
  "La Tartaruga": {
   "tag": "",
   "saloon": {
    "ok": [
     "Volano le torte: {A} si ripara dietro il guscio della tartaruga, che non fa una piega.",
     "La tartaruga si addormenta sul conto: l'oste non osa svegliarla, chiude bottega e {A} non paga."
    ],
    "scappa": [
     "La tartaruga scopre la fontana del cortile, ci si tuffa e non ne esce più: {A} la saluta dal bordo."
    ],
    "ferito": [
     "{A} si siede sul guscio credendolo uno sgabello, la tartaruga parte: sedere sul pavimento."
    ],
    "male": [
     "La tartaruga impiega un anno a uscire dal saloon e {A} l'aspetta: intanto la miniera l'ha presa un altro."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo inciampa nella tartaruga, finisce nel barile e del mandato non si parla più: {A} respira.",
     "La tartaruga si siede sul manifesto e non si muove: lo sceriffo aspetta un'ora, poi rinuncia a {A}."
    ],
    "scappa": [
     "La tartaruga si addormenta nel cassetto dello sceriffo: per non svegliarla {A} la lascia lì per sempre."
    ],
    "ferito": [
     "Lo sceriffo si avvicina e la tartaruga, spaventata, pizzica il dito di {A}."
    ],
    "male": [
     "La tartaruga si sdraia sulla mappa e non si muove più: {A} aspetta, e intanto la miniera va ad altri."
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
  "Il Manichino della Sartoria": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il manichino si prende tutte le torte al posto di {A}, senza lamentarsi neanche una volta.",
     "Il manichino seduto al tavolo sembra un giocatore serissimo: il baro si arrende e {A} incassa."
    ],
    "scappa": [
     "La sarta del saloon riconosce il manichino di {A} e se lo riporta in bottega, cappello compreso."
    ],
    "ferito": [
     "Il manichino cade dalla sedia e il braccio di legno centra la testa di {A}."
    ],
    "male": [
     "Il saloon prende il manichino per un cliente che non paga: il conto, salatissimo, finisce a {A}."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il manichino con il cappello di {A} sta alla finestra: lo sceriffo lo arresta e se ne va contento.",
     "Lo sceriffo interroga il manichino per un'ora: non parla. Lui si arrende e {A} è al sicuro."
    ],
    "scappa": [
     "Lo sceriffo trova che il manichino di {A} regge benissimo il suo cappello e se lo porta in caserma."
    ],
    "ferito": [
     "{A} si nasconde dietro il manichino e si ritrova con uno spillo dimenticato nel fianco."
    ],
    "male": [
     "Nella tasca del manichino lo sceriffo trova l'indirizzo di {A} e bussa: la banda rinuncia al colpo."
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
  "Il Filosofo": {
   "tag": "",
   "saloon": {
    "ok": [
     "Il filosofo chiede ai rissosi: «Ma cos'è una torta?». Restano a pensarci, e {A} la mangia.",
     "Il filosofo dimostra all'oste che il conto non esiste: l'oste ci pensa e {A} esce senza pagare."
    ],
    "scappa": [
     "Il filosofo trova al banco gente che lo ascolta e non si muove più: {A} esce in punta di piedi."
    ],
    "ferito": [
     "Il filosofo, assorto, sposta la sedia proprio mentre ci si siede {A}: osso sacro in subbuglio."
    ],
    "male": [
     "Il filosofo chiede a {A} a che serve l'oro: la banda ci pensa tanto che torna a casa a coltivare."
    ]
   },
   "sceriffo": {
    "ok": [
     "Il filosofo chiede allo sceriffo se esiste davvero la legge: lui si siede a piangere e scorda {A}.",
     "Il filosofo spiega che il ricercato di ieri non è la persona di oggi: lo sceriffo ci pensa e lascia {A}."
    ],
    "scappa": [
     "Il filosofo si chiede se la banda esista davvero: nel dubbio se ne va, e {A} si dà un pizzicotto."
    ],
    "ferito": [
     "{A} ascolta il filosofo a occhi chiusi mentre cammina e centra un palo col naso, che gonfiore."
    ],
    "male": [
     "Il filosofo non sa mentire e spiega allo sceriffo il piano di {A}, con note a piè di pagina: tutto annullato."
    ]
   }
  },
  "La Mosca": {
   "tag": "",
   "saloon": {
    "ok": [
     "La mosca si posa sul naso del baro, che si schiaffeggia e gli cadono tre assi: {A} incassa.",
     "La mosca vola nell'orecchio di chi porta il conto: lui lo butta per scacciarla, e {A} non paga."
    ],
    "scappa": [
     "La mosca trova una torta rimasta sul banco e ci si sistema per sempre, dimenticando {A}."
    ],
    "ferito": [
     "La mosca si posa sulla fronte di {A}, che si dà uno schiaffo fortissimo: un'impronta di mano rossa."
    ],
    "male": [
     "La mosca finisce nel piatto del padrone della miniera, che incolpa {A} e caccia via tutta la banda."
    ]
   },
   "sceriffo": {
    "ok": [
     "La mosca ronza attorno allo sceriffo mentre legge il mandato: perde il segno e {A} sgattaiola.",
     "La mosca si infila nel baffo dello sceriffo: lui balla per liberarsene e {A} se ne va."
    ],
    "scappa": [
     "La mosca segue lo sceriffo fin dentro la prigione, dove c'è la marmellata: {A} resta senza mosca."
    ],
    "ferito": [
     "Per non scacciare la mosca davanti allo sceriffo, {A} resiste un'ora immobile: crampo al collo."
    ],
    "male": [
     "La mosca ronza sul nascondiglio, lo sceriffo la insegue col giornale e trova tutta la banda di {A}."
    ]
   }
  },
  "Il Sasso col Cappello": {
   "tag": "",
   "saloon": {
    "ok": [
     "{A} mette il sasso col cappello al posto a tavola: l'oste gli parla per ore e il conto si perde.",
     "Il sasso col cappello tiene aperta la porta, la rissa esce in strada e {A} cena in pace."
    ],
    "scappa": [
     "Il sasso di {A} finisce sul bancone come portafortuna e nessuno osa più spostarlo."
    ],
    "ferito": [
     "{A} inciampa nel sasso col cappello in mezzo al saloon: alluce in fiamme."
    ],
    "male": [
     "Il sasso col cappello cade sul piede del padrone del saloon: {A} serve ai tavoli al posto suo, per un anno."
    ]
   },
   "sceriffo": {
    "ok": [
     "Lo sceriffo saluta il sasso col cappello credendolo il nonno di {A}: se ne va commosso.",
     "Il sasso col cappello fa da fermacarte al mandato: lo sceriffo non lo ritrova e lascia stare {A}."
    ],
    "scappa": [
     "Il sasso col cappello rotola giù dalla collina e non si ferma più: a {A} resta il cappello."
    ],
    "ferito": [
     "{A} nasconde il sasso col cappello sotto la giacca davanti allo sceriffo: scivola giù e schiaccia un alluce."
    ],
    "male": [
     "Lo sceriffo solleva il cappello del sasso: sotto c'è la mappa di {A}, e la banda si arrende."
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
  "Balestra": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Al duello {A} tira con la balestra una freccia che inchioda al palo il cappello del forestiero.",
     "{A} infilza con la balestra una mela sul tetto del saloon: il rivale scopre di avere fretta."
    ],
    "perde": [
     "{A} posa la balestra sulla diligenza per prendere la mira: quella parte, e l'arma va in gita coi passeggeri."
    ],
    "ferito": [
     "{A} carica la balestra con troppa foga e la corda scatta sul dito: pollice gonfio come un fico."
    ],
    "male": [
     "La freccia di {A} buca la botte della limonata: c'è da spremere limoni fino a Natale, altro che oro."
    ]
   },
   "miniera": {
    "ok": [
     "La frana lascia un buco stretto: {A} ci tira con la balestra una corda, aggancia i sassi e apre il varco.",
     "Con la balestra {A} centra la leva dello scambio da lontano: il carrello svolta verso una vena d'oro."
    ],
    "perde": [
     "{A} lega la balestra al carrello per non perderlo: il carrello parte e se la trascina giù nel buio."
    ],
    "ferito": [
     "La freccia della balestra rimbalza sulla roccia e stacca un sasso: bernoccolo in fronte per {A}."
    ],
    "male": [
     "La freccia di {A} buca un vecchio tubo e allaga la miniera: la banda torna in città a nuoto e molla tutto."
    ]
   }
  },
  "Tromba della Cavalleria": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "{A} suona la carica con la tromba: il forestiero crede che arrivi l'esercito e scappa sul tetto.",
     "A mezzogiorno {A} suona una nota così acuta che il rivale si tappa le orecchie e molla la pistola."
    ],
    "perde": [
     "La banda del paese sente la tromba di {A} e la vuole per la sfilata: nessuno la riporta."
    ],
    "ferito": [
     "{A} soffia nella tromba con tutto il fiato: guance a palloncino e giramento di testa."
    ],
    "male": [
     "La tromba di {A} sveglia il paese alle quattro: la banda è invitata, con garbo e trombone, a cambiare contea."
    ]
   },
   "miniera": {
    "ok": [
     "{A} suona la tromba davanti alla frana: da dietro i minatori rispondono e si scava nel punto giusto.",
     "La nota della tromba fa tremare la parete e {A} raccoglie le pepite cadute."
    ],
    "perde": [
     "La tromba di {A} rotola sui binari e finisce sotto il carrello, piatta come una focaccia."
    ],
    "ferito": [
     "La tromba rimbomba nella galleria: a {A} resta un fischio nelle orecchie per tutto il giorno."
    ],
    "male": [
     "La tromba di {A} sveglia diecimila pipistrelli: la miniera è loro, e lo fanno capire benissimo."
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
  "Bacchetta da Rabdomante": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "La bacchetta di {A} punta l'abbeveratoio: il forestiero ci si china a cercare un tesoro e casca dentro.",
     "Al duello la bacchetta di {A} vibra sotto i piedi del rivale: lui teme un pozzo senza fondo e scappa."
    ],
    "perde": [
     "In pieno duello la bacchetta di {A} si tuffa nella tinozza del barbiere, che la tiene per mescolare l'acqua."
    ],
    "ferito": [
     "La bacchetta di {A} scatta verso terra e tira giù anche chi la regge: due ginocchia sbucciate."
    ],
    "male": [
     "La bacchetta trova acqua in mezzo alla strada: {A} apre un bagno pubblico e regala la mappa a un cliente."
    ]
   },
   "miniera": {
    "ok": [
     "La bacchetta di {A} si piega verso una parete: sotto c'è una sorgente che lava la roccia e mostra l'oro.",
     "Al buio la bacchetta punta verso il torrente che scorre fuori: {A} la segue e la banda trova l'uscita."
    ],
    "perde": [
     "La bacchetta di {A} si inchina così forte verso il pozzo che scappa di mano e va a fare il bagno sul fondo."
    ],
    "ferito": [
     "La bacchetta tira {A} dritto contro una stalattite: un bernoccolo che sembra un uovo."
    ],
    "male": [
     "La bacchetta indica un geyser: la doccia calda è così bella che {A} ci mette un lettino e lascia l'oro."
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
  "Mantello Nero": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si avvolge nel mantello e sventola il bordo come un corvo: il forestiero rimanda il duello a mai.",
     "A mezzogiorno il mantello di {A} si gonfia al vento: il rivale vede un gigante e sbaglia il barattolo."
    ],
    "perde": [
     "{A} lancia il mantello in faccia al rivale: lui se lo mette, gli piace e se ne va così vestito."
    ],
    "ferito": [
     "{A} si drappeggia il mantello con un bel gesto, lo pesta e finisce lungo: naso scorticato."
    ],
    "male": [
     "Un impresario vede il mantello di {A}: contratto da vampiro e quaranta città, tutte senza miniere."
    ]
   },
   "miniera": {
    "ok": [
     "{A} riempie di pepite il mantello e lo trascina fuori come una slitta, senza spaccarsi la schiena.",
     "La galleria è piena di polvere: {A} la sventola via col mantello e sotto brilla l'oro."
    ],
    "perde": [
     "Il mantello di {A} si impiglia nel carrello, che parte e se lo porta giù fino al centro della montagna."
    ],
    "ferito": [
     "Il mantello nero al buio non si vede: {A} lo pesta e rotola, e ora ha il sedere a macchie blu."
    ],
    "male": [
     "Col mantello nel buio {A} sembra un fantasma: c'è la fila per le visite col brivido, altro che miniera."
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
  "Tamburo da Segnali": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "{A} batte il tamburo col ritmo dell'ora del pranzo: il forestiero corre alla tavola più vicina.",
     "Il rullo del tamburo di {A} fa cadere il barattolo senza sparare: il rivale si inchina e se ne va."
    ],
    "perde": [
     "Il circo passa in strada, sente il tamburo di {A} e se lo porta in tournée."
    ],
    "ferito": [
     "{A} batte il tamburo con troppa foga e si prende una bacchetta in fronte: bernoccolo a ritmo."
    ],
    "male": [
     "La banda municipale arruola {A} col tamburo: sfilate, sagre, e il piccone usato come bacchetta."
    ]
   },
   "miniera": {
    "ok": [
     "Dalla frana {A} batte sul tamburo: dall'altra parte rispondono e il passaggio si apre.",
     "{A} fa rimbombare il tamburo: dove il suono cambia c'è una grotta col filone d'oro."
    ],
    "perde": [
     "Il tamburo di {A} rotola giù per la galleria rullando da solo, e non torna."
    ],
    "ferito": [
     "Il rimbombo nel tunnel fa vibrare la testa di {A}: mal di capo fino a sera."
    ],
    "male": [
     "Il rullo del tamburo sveglia un orso che vuole il bis: {A} parte col circo e la miniera resta lì."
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
  "Macchina Fotografica col Lampo": {
   "tag": "r",
   "mezzogiorno": {
    "ok": [
     "Mentre il forestiero estrae, {A} scatta il lampo: lui non vede niente e spara a un palo.",
     "{A} chiede al rivale un sorriso per la foto: lui si sistema i capelli e il duello salta."
    ],
    "perde": [
     "Il rivale adora la foto che gli fa {A}: si prende macchina e treppiede per farsene altre cento."
    ],
    "ferito": [
     "{A} si scatta per sbaglio il lampo in faccia: un'ora di pallini verdi e testate contro i pali."
    ],
    "male": [
     "La foto di {A} finisce sul giornale: tutte le spose della contea ne vogliono una, e addio piccone."
    ]
   },
   "miniera": {
    "ok": [
     "Al buio {A} scatta il lampo e per un istante la parete luccica: oro, proprio lì davanti.",
     "Il lampo di {A} fa scappare tutti i pipistrelli dalla galleria: ora si scava in santa pace."
    ],
    "perde": [
     "Il lampo abbaglia {A}, la macchina fotografica cade nel pozzo e scatta l'ultima foto in volo."
    ],
    "ferito": [
     "Il lampo nel buio acceca {A}, che va a sbattere di naso contro il carrello."
    ],
    "male": [
     "In galleria il lampo fa la foto a un topo col cappello: {A} va in tour con la mostra, altro che miniera."
    ]
   }
  },
  "Manifesto «Ricercato»": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} srotola il manifesto col muso del forestiero: lui vede la taglia e scappa prima di sparare.",
     "{A} appende il manifesto a un palo: il rivale, offeso dal ritratto, se la prende col foglio tutto il giorno."
    ],
    "perde": [
     "Il rivale si riconosce nel manifesto di {A}, lo trova bellissimo e se lo porta a casa da appendere."
    ],
    "ferito": [
     "Il vento sbatte il manifesto in faccia a {A}: la colla fresca si porta via mezzo sopracciglio."
    ],
    "male": [
     "Sul manifesto c'è per sbaglio il muso di {A}: lo sceriffo vuole spiegazioni e la miniera sfuma."
    ]
   },
   "miniera": {
    "ok": [
     "{A} arrotola il manifesto a tromba e chiama nel buio: l'eco torna dall'uscita buona.",
     "Con il manifesto {A} soffia via la polvere dalla parete e spunta una riga d'oro."
    ],
    "perde": [
     "{A} accende il manifesto per far luce: un bel falò, poi solo cenere."
    ],
    "ferito": [
     "Il vento arrotola il manifesto sugli occhi di {A}: una testata contro la roccia e un naso a patata."
    ],
    "male": [
     "{A} mostra il manifesto ai minatori: credono alla taglia e inseguono il falso ricercato fuori contea."
    ]
   }
  },
  "Aquilone": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} fa volare l'aquilone davanti al sole: il forestiero alza gli occhi, si incanta e il duello salta.",
     "Il filo dell'aquilone di {A} si impiglia nel cappello del rivale e glielo porta in cielo."
    ],
    "perde": [
     "Una raffica strappa l'aquilone di {A} e lo porta oltre le montagne con un saluto di coda."
    ],
    "ferito": [
     "{A} corre con l'aquilone guardando in su e finisce contro l'abbeveratoio: stinco ammaccato."
    ],
    "male": [
     "L'aquilone di {A} entra dalla finestra della figlia del sindaco: due chiacchiere, e sabato ci sono le nozze."
    ]
   },
   "miniera": {
    "ok": [
     "Lo spago dell'aquilone di {A} serve da filo nel buio: la banda ritrova la strada con l'oro.",
     "{A} manda l'aquilone su per un vecchio pozzo: il vento lo tira fuori, e si scopre che di lì si esce."
    ],
    "perde": [
     "{A} fa volare l'aquilone in galleria: il soffitto basso vince, e resta un mucchietto di stecche."
    ],
    "ferito": [
     "Lo spago dell'aquilone si tende sulle dita di {A}: una riga rossa che brucia."
    ],
    "male": [
     "In fondo alla galleria c'è un camino pieno di vento: {A} apre una scuola di aquiloni e saluta l'oro."
    ]
   }
  },
  "Pallone": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} calcia il pallone contro il barattolo del forestiero: centro pieno e lui chiede il bis.",
     "A mezzogiorno {A} palleggia davanti a tutti: il rivale dimentica il duello e si mette in porta."
    ],
    "perde": [
     "Il rivale tira fuori uno spillone e il pallone di {A} fa pfff: resta un cencio sul selciato."
    ],
    "ferito": [
     "{A} calcia il pallone contro il muro e se lo riprende sul naso: rosso come un pomodoro."
    ],
    "male": [
     "Il pallone di {A} sfonda la vetrata del sindaco: un anno a fargli da maggiordomo, e niente miniera."
    ]
   },
   "miniera": {
    "ok": [
     "{A} manda avanti il pallone nel buio: dove rimbalza il pavimento regge, e la banda arriva fino all'oro.",
     "{A} calcia il pallone contro la leva degli scambi: centro, e il carrello bloccato riparte."
    ],
    "perde": [
     "Il pallone di {A} finisce nel pozzo e fa pluf, poi pluf, poi niente più."
    ],
    "ferito": [
     "{A} tira di testa il pallone contro un sasso che cade: vince il sasso, e la fronte si gonfia."
    ],
    "male": [
     "I minatori vedono {A} palleggiare al buio e nasce una squadra: ora c'è il campionato, non la miniera."
    ]
   }
  },
  "Catino": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} mette il catino in testa: il barattolo lanciato ci rimbalza con un gong e il rivale si scusa.",
     "{A} riempie il catino e lava i baffi al forestiero: fresco e contento, lui lascia il duello."
    ],
    "perde": [
     "La lavandaia riconosce il catino di {A} come il suo e se lo riporta a casa a passo di carica."
    ],
    "ferito": [
     "{A} batte il catino contro un palo: rimbalzo, gong e orecchio che ronza."
    ],
    "male": [
     "Il forestiero chiede a {A} di lavargli il cavallo nel catino: nasce una lavanderia e chi scava più."
    ]
   },
   "miniera": {
    "ok": [
     "{A} lava la sabbia del fondo nel catino e restano due pepite lucide come monete nuove.",
     "Con il catino in testa {A} attraversa i sassi che cadono e raggiunge l'uscita buona."
    ],
    "perde": [
     "Il catino di {A} scivola sul fango e prende la via del pozzo, gong dopo gong."
    ],
    "ferito": [
     "{A} si siede nel catino per scendere come una slitta: un sasso, ahi, e sedere ammaccato."
    ],
    "male": [
     "In una grotta c'è una sorgente calda: {A} ci apre le terme col catino e il piccone arrugginisce."
    ]
   }
  },
  "Grembiule da Fabbro": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Il forestiero tira un barattolo: rimbalza sul grembiule di {A} e gli torna sul cappello. Duello finito.",
     "Il rivale vede il grembiule da fabbro di {A}, immagina due braccia da incudine e offre una limonata."
    ],
    "perde": [
     "{A} sventola il grembiule, olé: una mucca se lo porta via al galoppo."
    ],
    "ferito": [
     "{A} inciampa nel grembiule, lungo fino ai piedi, proprio in mezzo alla strada: due ginocchia sbucciate."
    ],
    "male": [
     "Il forestiero vede il grembiule di {A} e ordina cento ferri di cavallo: il piccone finisce fuso pure lui."
    ]
   },
   "miniera": {
    "ok": [
     "{A} usa il grembiule come sacco e porta fuori le pepite senza perderne neanche una.",
     "La frana schizza pietrisco: col grembiule davanti {A} scava avanti e riapre la galleria."
    ],
    "perde": [
     "Il grembiule di {A} si impiglia nel carrello e resta lì sotto, strappato a fettuccine."
    ],
    "ferito": [
     "{A} si lega il grembiule stretto stretto e scava per ore: un nodo sulla schiena da non stare dritti."
    ],
    "male": [
     "I minatori vogliono un grembiule come quello di {A}: tocca cucirne trecento, e il piccone va in soffitta."
    ]
   }
  },
  "Violino": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} suona il violino così dolce che il forestiero si commuove e dice che spara domani.",
     "Il violino di {A} fa una nota così stridula che il rivale si tappa le orecchie e manca il barattolo."
    ],
    "perde": [
     "Il maestro del paese sente il violino di {A} e se lo prende per la scuola: non lo restituisce più."
    ],
    "ferito": [
     "La corda del violino di {A} salta e schiocca sulla guancia: un segno rosso per giorni."
    ],
    "male": [
     "Il violino di {A} commuove il sindaco: suonerà a tutti i matrimoni, e in paese ce n'è uno al giorno."
    ]
   },
   "miniera": {
    "ok": [
     "Al buio {A} suona il violino: l'eco torna più forte dalla galleria giusta, quella con l'oro.",
     "Il violino di {A} calma i pipistrelli, che si appendono e lasciano scavare in pace."
    ],
    "perde": [
     "{A} posa il violino sul carrello: parte la corsa e il violino se ne va stonando."
    ],
    "ferito": [
     "La nota acuta del violino stacca un sassolino dal soffitto: centro perfetto in testa a {A}."
    ],
    "male": [
     "I minatori vogliono la serenata di {A} ogni sera: di giorno dormono tutti, e l'oro pure."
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
  "Palla da Bowling": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} lancia la palla da bowling lungo la strada: centra tutti i barattoli del rivale in fila.",
     "La palla di {A} rotola verso il forestiero, che salta di lato e finisce nella botte della limonata."
    ],
    "perde": [
     "La palla di {A} prende la discesa della chiesa, rimbalza e va a finire nel fiume."
    ],
    "ferito": [
     "{A} infila le dita nella palla e non le sfila più: due ore con un peso al braccio."
    ],
    "male": [
     "La palla di {A} abbatte il chiosco delle limonate: un anno a venderne per pagarlo, altro che oro."
    ]
   },
   "miniera": {
    "ok": [
     "{A} rotola la palla contro l'asse che blocca il passaggio: strike, e si passa.",
     "La palla di {A} scende nella galleria al buio e si ferma dove c'è la buca con l'oro."
    ],
    "perde": [
     "La palla finisce nel pozzo senza fondo: {A} aspetta il tonfo per un bel pezzo, invano."
    ],
    "ferito": [
     "La palla rotola indietro e passa sull'alluce di {A}: gonfio come una melanzana."
    ],
    "male": [
     "La palla di {A} fa crollare la pila dei picconi: il capo minatore vieta l'ingresso a tutta la banda."
    ]
   }
  },
  "Pentola": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si mette la pentola in testa e ci batte col mestolo: il forestiero ride tanto che rinuncia.",
     "A mezzogiorno {A} batte sulla pentola: il rivale crede che il pranzo sia in tavola e corre a casa."
    ],
    "perde": [
     "Il rivale annusa il fondo della pentola di {A}, sente profumo di sugo e se la porta in cucina."
    ],
    "ferito": [
     "La pentola di {A} scivola giù sugli occhi: duello al buio e un naso che sbatte sul palo."
    ],
    "male": [
     "Per i fagioli nella pentola di {A} c'è la fila fino in stazione: il piccone, ormai, fa da mestolo."
    ]
   },
   "miniera": {
    "ok": [
     "{A} usa la pentola come elmo: il sasso che cade rimbalza con un bel dong e si tira avanti.",
     "Nella pentola di {A} l'acqua del torrente lava la sabbia: in fondo restano le pagliuzze d'oro."
    ],
    "perde": [
     "La pentola di {A} rotola nel pozzo suonando come un campanone, sempre più lontana."
    ],
    "ferito": [
     "{A} scalda i fagioli e al buio afferra la pentola dalla parte sbagliata: dita rosse da soffiarci sopra."
    ],
    "male": [
     "I minatori assaggiano la zuppa di {A} e nascondono il piccone: da oggi si cucina, e basta."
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
  "Ventaglio": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si sventola col ventaglio con aria di sfida: il forestiero suda e scappa a cercare ombra.",
     "Dietro il ventaglio {A} fa un occhiolino: il rivale arrossisce e lascia cadere la pistola."
    ],
    "perde": [
     "Il vento del mezzogiorno porta via il ventaglio di {A}, che plana sul cappello di una vecchietta e resta lì."
    ],
    "ferito": [
     "{A} si sventola con troppa foga e il ventaglio finisce sul naso: un bel peperone in faccia."
    ],
    "male": [
     "La sarta ammira il ventaglio e porta {A} a sfilare in città: applausi, inchini, e l'oro resta sottoterra."
    ]
   },
   "miniera": {
    "ok": [
     "La polvere acceca tutti: {A} la spazza via col ventaglio e ritrova la galleria dell'oro.",
     "{A} sventola il ventaglio sulla lampada che si spegne: la fiamma riprende e si va avanti."
    ],
    "perde": [
     "{A} ferma il carrello col ventaglio sotto la ruota: il carrello si ferma, ma restano solo le stecche."
    ],
    "ferito": [
     "Il ventaglio di {A} solleva una nuvola di polvere: tosse da cane per tutta la giornata."
    ],
    "male": [
     "I minatori fanno la fila per il ventaglio di {A}: si sventola tutto il giorno, e l'oro lo prendono loro."
    ]
   }
  },
  "Dadi": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} propone di risolvere il duello ai dadi: esce il doppio sei e il forestiero offre la limonata.",
     "{A} lancia i dadi nel cappello del rivale, che si mette a contare i punti e si scorda del duello."
    ],
    "perde": [
     "Il rivale sfida {A} ai dadi, vince i dadi stessi e si allontana lanciandoli in aria."
    ],
    "ferito": [
     "{A} scuote i dadi con troppo impeto e il gomito batte sul palo: ahi, che formicolio."
    ],
    "male": [
     "{A} vince ai dadi un negozio di bottoni intero: deve aprire al mattino e la miniera resta lì."
    ]
   },
   "miniera": {
    "ok": [
     "Due gallerie uguali: {A} tira i dadi, segue il numero più alto e finisce sull'oro.",
     "{A} fa rotolare un dado in discesa: dove si ferma c'è un filone."
    ],
    "perde": [
     "I dadi di {A} rotolano dentro una crepa e si sente solo il loro ticchettio allontanarsi."
    ],
    "ferito": [
     "{A} si china al buio a cercare un dado e prende una capocciata sul carrello."
    ],
    "male": [
     "{A} si gioca il piccone a dadi con un vecchio minatore e perde: senza attrezzi si torna a casa."
    ]
   }
  },
  "Salsiccia Lunghissima": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} sventola la salsiccia: il cane del forestiero le corre dietro e trascina via il padrone al guinzaglio.",
     "{A} stende la salsiccia fino al saloon: il rivale la segue col naso e del duello si scorda."
    ],
    "perde": [
     "Il cane della piazza afferra la salsiccia di {A} e la trascina per tre isolati: non torna più."
    ],
    "ferito": [
     "{A} mangia la salsiccia prima del duello per farsi coraggio: mal di pancia da record."
    ],
    "male": [
     "Tutti i cani della contea inseguono la salsiccia e {A}: corrono ancora, e la miniera resta lì."
    ]
   },
   "miniera": {
    "ok": [
     "{A} fa un cappio con la salsiccia, lo cala nel pozzo e pesca il sacco d'oro rimasto laggiù.",
     "Un topo scappa con un pezzetto di salsiccia: {A} segue le briciole fino alla tana, piena di pepite."
    ],
    "perde": [
     "La salsiccia di {A} si annoda sul carrello in corsa e sparisce in fondo alla galleria."
    ],
    "ferito": [
     "{A} scivola sulla salsiccia unta: una schienata che si sente fino al paese."
    ],
    "male": [
     "I minatori affamati fanno la fila per la salsiccia di {A}: nasce una paninoteca e il piccone si vende."
    ]
   }
  },
  "Lavagna": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} disegna sulla lavagna il forestiero coi baffi storti: lui ride, si arrende e vuole il ritratto.",
     "{A} scrive sulla lavagna «Il pranzo è pronto»: il rivale corre via senza pensarci."
    ],
    "perde": [
     "La maestra del villaggio porta via la lavagna di {A}: dice che le serve per le tabelline."
    ],
    "ferito": [
     "{A} stride il gessetto sulla lavagna per far scena: brividi e denti che fanno male."
    ],
    "male": [
     "La maestra vede la lavagna di {A} e affida alla banda le lezioni di tutta la scuola fino all'estate."
    ]
   },
   "miniera": {
    "ok": [
     "{A} disegna sulla lavagna la mappa della galleria e la banda non si perde più.",
     "{A} mette la lavagna come ponte sui binari rotti: il carrello passa e arriva fino al filone."
    ],
    "perde": [
     "Un masso cade sulla lavagna di {A}: ora è un mosaico di cocci."
    ],
    "ferito": [
     "{A} porta la lavagna davanti agli occhi, non vede la trave e ci batte la fronte: un bozzo tondo."
    ],
    "male": [
     "Sulla lavagna {A} fa i conti della miniera: l'oro non basta per le spese, e si chiude tutto."
    ]
   }
  },
  "Racchetta": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Il forestiero lancia un barattolo e {A} lo ribatte con la racchetta sul suo cappello: lui si arrende.",
     "{A} palleggia un sasso sulla racchetta: il rivale chiede di provare e il duello si scorda."
    ],
    "perde": [
     "Il rivale prende la racchetta di {A}, scopre il tennis e parte per i tornei dell'est."
    ],
    "ferito": [
     "{A} mena un gran colpo di racchetta nel vuoto: il polso fa crac e resta gonfio."
    ],
    "male": [
     "La racchetta di {A} spedisce un sasso nella vetrata del saloon: il conto si porta via picconi e mappa."
    ]
   },
   "miniera": {
    "ok": [
     "I pipistrelli scendono addosso a tutti: {A} li allontana a colpetti di racchetta e si scava.",
     "{A} usa la racchetta come setaccio e tra la sabbia restano tre pepitine."
    ],
    "perde": [
     "Il carrello parte di colpo e aggancia la racchetta di {A}, che se ne va in fondo alla galleria."
    ],
    "ferito": [
     "Un sasso cade, {A} lo ribatte con la racchetta e se lo riprende sul ginocchio: gonfio come un melone."
    ],
    "male": [
     "{A} gioca a racchetta contro la parete con un minatore: diventano una coppia da torneo, e la miniera chiude."
    ]
   }
  },
  "Metro da Sarto": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} misura i passi del duello col metro e trova che il forestiero bara: lui arrossisce e va via.",
     "{A} fa schioccare il metro come una frusta: il rivale salta sulla botte e non scende più."
    ],
    "perde": [
     "La sarta del paese acchiappa il metro di {A}, dice che era suo e lo rimette nel cestino."
    ],
    "ferito": [
     "Il metro di {A} si arrotola di scatto e frusta il naso: striscia rossa in mezzo alla faccia."
    ],
    "male": [
     "{A} prende per scherzo le misure al rivale, che ordina cento abiti: si cuce, e il duello è scordato."
    ]
   },
   "miniera": {
    "ok": [
     "{A} misura l'apertura col metro, capisce che il carrello passa e lo spinge fino al filone.",
     "{A} cala il metro nel pozzo: tocca un gradino nascosto e la banda scende al sicuro."
    ],
    "perde": [
     "Il metro di {A} si impiglia nella ruota del carrello, che parte e se lo porta via nel buio."
    ],
    "ferito": [
     "{A} fa schioccare il metro per misurare e la fettuccia colpisce un dito: rosso e gonfio."
    ],
    "male": [
     "{A} misura la galleria col metro da sarto: dopo tre mesi non ha finito, e la miniera se la prendono altri."
    ]
   }
  },
  "Biscotto Duro": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} lancia il biscotto duro nel barattolo del forestiero: fa un buco e lui si arrende senza parlare.",
     "{A} offre il biscotto al rivale: un morso, un dente che traballa e il duello si rimanda."
    ],
    "perde": [
     "Il biscotto di {A} finisce a terra e un corvo se lo porta sul campanile, da dove non torna."
    ],
    "ferito": [
     "{A} morde il biscotto per fare la faccia feroce: un dente dondola tutto il giorno."
    ],
    "male": [
     "Il forestiero si rompe un dente sul biscotto di {A}: per pagare il dentista si vendono picconi e mappa."
    ]
   },
   "miniera": {
    "ok": [
     "{A} batte la roccia col biscotto duro: si stacca un pezzetto con dentro una scaglia d'oro.",
     "Il biscotto incastrato sotto la ruota tiene fermo il carrello: {A} lo carica con calma."
    ],
    "perde": [
     "Un topo di miniera trascina via il biscotto di {A} e non lo restituisce più."
    ],
    "ferito": [
     "{A} rosicchia il biscotto al buio: mascella indolenzita fino a domani."
    ],
    "male": [
     "{A} scopre che il biscotto spacca i sassi: apre un banco di biscotti da miniera e non scava più."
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
  "Girandola": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} gira la girandola sotto il naso del forestiero: lui la fissa, si incanta e il duello è saltato.",
     "La girandola di {A} segna il vento: il barattolo lanciato al momento giusto porta via il cappello al rivale."
    ],
    "perde": [
     "Il figlio del forestiero vede la girandola di {A} e piange finché non se la porta a casa."
    ],
    "ferito": [
     "{A} soffia troppo sulla girandola: giramento di testa e un bel capitombolo in strada."
    ],
    "male": [
     "La girandola di {A} incanta i bambini della fiera: tocca aprire una giostra, e la miniera chi la pensa più."
    ]
   },
   "miniera": {
    "ok": [
     "Al buio la girandola di {A} si mette a girare: c'è corrente d'aria, e di là si esce.",
     "La girandola di {A} gira vicino a una fessura: dietro c'è una grotta che luccica."
    ],
    "perde": [
     "Una folata di galleria strappa la girandola a {A} e la porta nel buio, girando allegra."
    ],
    "ferito": [
     "La girandola di {A} si impiglia nel ciuffo e strappa via un bel ricciolo: che bruciore."
    ],
    "male": [
     "{A} scopre con la girandola una galleria ventosissima: ci apre una stenderia per lenzuola e lascia l'oro."
    ]
   }
  },
  "Foglia": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} fischia con la foglia così forte che il forestiero sobbalza e gli cade la pistola nell'abbeveratoio.",
     "{A} regala la foglia al rivale come pegno: lui si commuove e rimanda il duello a primavera."
    ],
    "perde": [
     "Una capra passa, annusa la foglia di {A} e se la mangia in un boccone."
    ],
    "ferito": [
     "{A} si fa ombra con la foglia, che era ortica: fronte piena di bolle."
    ],
    "male": [
     "{A} si appisola con la foglia sugli occhi e si sveglia a sera: la miniera ha già altri padroni."
    ]
   },
   "miniera": {
    "ok": [
     "La foglia di {A} trema verso una fessura: di lì viene aria, e si esce col sacchetto d'oro.",
     "{A} piega la foglia a coppetta e raccoglie l'acqua che gocciola: la banda si rimette al lavoro."
    ],
    "perde": [
     "Un soffio di galleria porta via la foglia di {A} e nessuno la ritrova."
    ],
    "ferito": [
     "La foglia, secca, fa starnutire {A} dieci volte di fila: il naso è tutto rosso."
    ],
    "male": [
     "La foglia di {A} è di una pianta rarissima: un professore porta la banda a curare la sua serra."
    ]
   }
  },
  "Ditale": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "Mentre il forestiero conta i passi, {A} batte il ditale su un barattolo: lui perde il conto e si arrende.",
     "Al duello {A} beve un sorso d'acqua dal ditale per rinfrescarsi: il rivale ride tanto che rinuncia."
    ],
    "perde": [
     "Il ditale di {A} salta via al primo passo e una gazza lo porta al nido sul campanile."
    ],
    "ferito": [
     "{A} tamburella col ditale per fare paura: il ditale si incastra e il dito diventa blu."
    ],
    "male": [
     "La sarta vede il ditale di {A} e tira fuori mille bottoni da attaccare: finiti quelli, è finito anche l'oro."
    ]
   },
   "miniera": {
    "ok": [
     "Col ditale {A} tasta le pietre al buio: quella che suona diversa nasconde una pepita.",
     "{A} beve dal ditale l'acqua che gocciola e resiste fino alla riapertura della galleria."
    ],
    "perde": [
     "Il ditale di {A} scivola in una crepa strettissima: nessuno ha le dita abbastanza sottili per riprenderlo."
    ],
    "ferito": [
     "{A} scava con il ditale per un'ora: il dito resta gonfio come un fagiolo."
    ],
    "male": [
     "Col ditale {A} rammenda i calzoni di un minatore: si forma la fila e il cucito rende più che scavare."
    ]
   }
  },
  "Monocolo": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} mette il monocolo e fissa il forestiero come un giudice: lui si sente in colpa e se ne va.",
     "Il sole nel monocolo di {A} lampeggia negli occhi del rivale, che manca il barattolo."
    ],
    "perde": [
     "Il banchiere riconosce il monocolo di {A} come il suo e lo rimette al panciotto."
    ],
    "ferito": [
     "{A} stringe il monocolo con l'occhio per un'ora: la faccia resta storta."
    ],
    "male": [
     "Col monocolo {A} pare così nobile che il sindaco vuole un maestro di cerimonie fisso: la miniera sfuma."
    ]
   },
   "miniera": {
    "ok": [
     "Col monocolo {A} distingue un sasso che brilla davvero in mezzo agli altri: è oro.",
     "{A} legge col monocolo la vecchia scritta sul muro, che indica la galleria buona."
    ],
    "perde": [
     "{A} si piega a guardare nel pozzo e il monocolo cade giù con un tintinnio."
    ],
    "ferito": [
     "Il monocolo si appanna e {A}, alla cieca, batte il naso contro la trave."
    ],
    "male": [
     "Col monocolo {A} legge la lettera di un vecchio zio: c'è un'eredità in città, altro che scavare."
    ]
   }
  },
  "Tovagliolo": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si annoda il tovagliolo e pranza con calma prima del duello: il forestiero si stufa e va via.",
     "{A} copre col tovagliolo il barattolo del forestiero: senza bersaglio lui si offende e va via."
    ],
    "perde": [
     "Il vento porta il tovagliolo di {A} sul muso di un mulo, che se lo mangia senza pensarci."
    ],
    "ferito": [
     "{A} stringe troppo il tovagliolo al collo per sembrare un signore: faccia blu e tosse."
    ],
    "male": [
     "La cuoca vede {A} col tovagliolo e serve dodici portate: da tavola non ci si alza più, altro che oro."
    ]
   },
   "miniera": {
    "ok": [
     "{A} annoda il tovagliolo al piccone come segnale: nel buio la banda lo vede e ritrova la strada.",
     "Con il tovagliolo {A} lucida un sasso opaco e scopre che sotto è oro."
    ],
    "perde": [
     "{A} si asciuga il sudore col tovagliolo, lo appoggia sul carrello e il carrello se ne va."
    ],
    "ferito": [
     "Il tovagliolo al collo di {A} si impiglia in una trave: uno strattone e il collo resta rigido come un palo."
    ],
    "male": [
     "{A} apre il tovagliolo e scopre il pranzo di mamma: si mette a fare picnic e la miniera non conta più."
    ]
   }
  },
  "Patata": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} lancia la patata sul barattolo del forestiero: centro molle ma centro, e lui si arrende.",
     "{A} infila la patata nella canna della pistola del rivale: lui ride tanto che rinuncia."
    ],
    "perde": [
     "Un maiale del paese strappa la patata a {A} e se la divora di corsa."
    ],
    "ferito": [
     "{A} si mette la patata calda in tasca per scaldarsi le mani: ora ha la coscia che brucia."
    ],
    "male": [
     "Il forestiero assaggia la patata di {A} e ne ordina mille: si scava sì, ma per seminarle."
    ]
   },
   "miniera": {
    "ok": [
     "Nel buio {A} posa la patata a terra: rotola in discesa e mostra la strada verso la galleria giusta.",
     "Con la patata infilata sotto la ruota il carrello si ferma, {A} carica e riparte."
    ],
    "perde": [
     "La patata di {A} rotola fino al pozzo e fa pluf in fondo al buio."
    ],
    "ferito": [
     "{A} scivola sulla buccia della patata e atterra di schiena sui sassi."
    ],
    "male": [
     "La patata germoglia nella galleria: {A} si affeziona alla piantina e la porta al sole, lontano da qui."
    ]
   }
  },
  "Molla": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "La molla di {A} parte come una cavalletta e finisce nel cappello del forestiero: che risate, fine duello.",
     "{A} si lega la molla alle scarpe e fa un salto sopra il barattolo: il rivale non sa più cosa dire."
    ],
    "perde": [
     "La molla di {A} scatta troppo forte e rimbalza oltre il tetto del saloon: mai più vista."
    ],
    "ferito": [
     "{A} comprime la molla, la lascia andare e se la prende in fronte: resta un bel cerchio rosso."
    ],
    "male": [
     "La molla lancia {A} sul tetto del municipio: la scala per scendere arriva col treno, in primavera."
    ]
   },
   "miniera": {
    "ok": [
     "Un sasso sta per cadere: {A} ci infila sotto la molla, che lo tiene su finché tutti passano.",
     "{A} fa rimbalzare la molla sulla parete: dove suona vuoto si scava, e c'è oro."
    ],
    "perde": [
     "La molla di {A} scappa boing boing giù per il pozzo e non si sente più nemmeno l'eco."
    ],
    "ferito": [
     "La molla di {A} torna indietro di scatto e pizzica un dito: viola come una prugna."
    ],
    "male": [
     "La molla di {A} fa scattare il piccone del capo minatore nella sua torta: banda cacciata dalla miniera."
    ]
   }
  },
  "Corona di Carta": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} si mette la corona di carta con aria da sovrano: il forestiero si inchina ridendo e il duello finisce.",
     "La corona di carta di {A} fa ridere così tanto il rivale che sbaglia il barattolo di un metro."
    ],
    "perde": [
     "Una folata porta la corona di carta di {A} sul tetto della chiesa, dove resta."
    ],
    "ferito": [
     "{A} porta una corona troppo stretta: un solco rosso in fronte per un giorno intero."
    ],
    "male": [
     "La corona di {A} incanta i bambini della fiera: tocca regnare sulla giostra, altro che miniera."
    ]
   },
   "miniera": {
    "ok": [
     "I minatori ridono tanto della corona di {A} che lasciano alla banda la galleria migliore.",
     "La corona bianca di {A} si vede nel buio: la banda segue e arriva al filone."
    ],
    "perde": [
     "{A} usa la corona per accendere una fiammella: fa luce tre secondi e poi è cenere."
    ],
    "ferito": [
     "Il bordo della corona taglia la mano di {A} come un foglio nuovo: ahi."
    ],
    "male": [
     "I minatori vedono la corona di {A} e pretendono un ballo di corte ogni sera: di scavare non c'è tempo."
    ]
   }
  },
  "Campanellino": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} suona il campanellino: il forestiero crede che il pranzo sia in tavola e se ne va a mangiare.",
     "Il tintinnio del campanellino di {A} fa abbaiare i cani: il rivale, assediato, si arrende."
    ],
    "perde": [
     "Il gatto del paese acchiappa il campanellino di {A} e se lo porta via per giocarci."
    ],
    "ferito": [
     "{A} agita il campanellino vicino all'orecchio con tanta forza che per ore sente un fischio."
    ],
    "male": [
     "Il campanellino di {A} richiama le capre, che mangiano l'unica mappa: la caccia all'oro finisce lì."
    ]
   },
   "miniera": {
    "ok": [
     "La galleria è buia: {A} suona il campanellino, gli amici seguono il tintinnio e nessuno si perde.",
     "Il campanellino di {A} risuona forte in una nicchia: dietro c'è una stanza piena di pepite."
    ],
    "perde": [
     "{A} lega il campanellino al carrello, che parte giù per la galleria: scampanella via e non torna più."
    ],
    "ferito": [
     "{A} scuote il campanellino e un pipistrello offeso risponde con un colpo d'ala sul naso."
    ],
    "male": [
     "I minatori nominano {A} sveglia ufficiale: campanellino all'alba e pisolino di giorno, altro che oro."
    ]
   }
  },
  "Orsetto di Pezza": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} mette l'orsetto in mezzo alla strada: il forestiero lo abbraccia e scorda il duello.",
     "{A} fa parlare l'orsetto con una vocina: il rivale si scioglie in lacrime e si arrende."
    ],
    "perde": [
     "La figlia del forestiero vede l'orsetto di {A}, lo stringe forte e nessuno riesce a toglierglielo."
    ],
    "ferito": [
     "{A} stringe l'orsetto così forte che il bottone dell'occhio pizzica il dito: ahi."
    ],
    "male": [
     "L'orsetto commuove il paese, che apre un museo delle coccole e ci mette {A} di guardia: niente più oro."
    ]
   },
   "miniera": {
    "ok": [
     "La banda ha paura del buio: {A} passa l'orsetto, tutti si calmano e scavano fino all'oro.",
     "{A} mette l'orsetto su una sporgenza come vedetta: quando cade, la roccia trema e ci si scansa in tempo."
    ],
    "perde": [
     "L'orsetto di {A} salta sul carrello, che parte e sfonda un muro verso chissà dove: mai più visto."
    ],
    "ferito": [
     "{A} usa l'orsetto come cuscino sui sassi: collo duro al risveglio."
    ],
    "male": [
     "Un orso vero si innamora dell'orsetto di {A} e segue la banda ovunque: si torna in paese, niente oro."
    ]
   }
  },
  "Cipolla": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} affetta la cipolla davanti al forestiero: lui piange tanto che non vede il barattolo.",
     "Al duello {A} morde la cipolla e soffia: il rivale si tappa il naso e scappa via."
    ],
    "perde": [
     "La cuoca del saloon vede la cipolla di {A} e la chiede per il sugo: nessuno la rivede più."
    ],
    "ferito": [
     "{A} taglia la cipolla per spaventare il rivale e finisce per piangere più di tutti, con gli occhi rossi."
    ],
    "male": [
     "La cipolla di {A} fa piangere il sindaco nel giorno della sua festa: la banda è accompagnata al confine."
    ]
   },
   "miniera": {
    "ok": [
     "Col profumo di cipolla {A} fa scappare i topi dalle provviste: si scava a pancia piena.",
     "{A} segna il cammino con bucce di cipolla e ritrova la galleria dell'oro."
    ],
    "perde": [
     "La cipolla di {A} rotola nel pozzo, rimbalza tre volte e sparisce nell'acqua nera."
    ],
    "ferito": [
     "{A} si strofina gli occhi dopo aver sbucciato la cipolla al buio: ora ci vede a quadretti."
    ],
    "male": [
     "La cipolla di {A} è così forte che la banda torna a casa in lacrime e non vuole più sentir parlare di oro."
    ]
   }
  },
  "Gomitolo": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} tira il gomitolo tra le gambe del forestiero: lui si annoda come un salame e si arrende.",
     "Il gatto del rivale corre dietro al gomitolo di {A} e il rivale corre dietro al gatto."
    ],
    "perde": [
     "La nonna del paese acchiappa il gomitolo di {A} per finire il calzino, e addio gomitolo."
    ],
    "ferito": [
     "{A} si arrotola il filo al dito per concentrarsi: il dito diventa viola."
    ],
    "male": [
     "Il gomitolo di {A} annoda lo sceriffo come un salame: tre mesi per sbrogliarlo, e l'oro è già di altri."
    ]
   },
   "miniera": {
    "ok": [
     "{A} srotola il gomitolo nella galleria e ritrova l'uscita con il sacchetto d'oro.",
     "Il filo del gomitolo di {A} si impiglia in un sasso, lo sfila e scopre la venatura."
    ],
    "perde": [
     "Il gomitolo di {A} rotola nel pozzo tutto intero, e il capo del filo pure."
    ],
    "ferito": [
     "{A} inciampa nel proprio filo teso nel buio: ginocchio sbucciato."
    ],
    "male": [
     "Il gomitolo di {A} si srotola per tutta la galleria: per ritrovarne il capo ci vuole un mese, a oro finito."
    ]
   }
  },
  "Noce": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} lancia la noce sul barattolo del forestiero, che cade con un toc: lui si complimenta e va via.",
     "Il rivale non riesce a schiacciare la noce di {A}: ci prova tutto il pomeriggio e scorda il duello."
    ],
    "perde": [
     "Uno scoiattolo scende dal tetto, ruba la noce a {A} e se la nasconde chissà dove."
    ],
    "ferito": [
     "{A} schiaccia la noce a mano nuda per fare scena: la noce resta intera e il palmo diventa viola."
    ],
    "male": [
     "Gli scoiattoli assediano {A} per la noce e non lasciano passare verso la miniera: tocca arrendersi."
    ]
   },
   "miniera": {
    "ok": [
     "{A} schiaccia la noce e unge col suo olio la ruota bloccata del carrello: gira che è una bellezza.",
     "{A} lascia cadere la noce in una crepa: il toc arriva da lontano, si scava lì e spunta l'oro."
    ],
    "perde": [
     "Il topo della miniera porta via la noce di {A} dentro la sua tana stretta stretta."
    ],
    "ferito": [
     "{A} mastica la noce al buio col guscio: un dente scheggiato e un fischio quando parla."
    ],
    "male": [
     "{A} pianta la noce davanti alla miniera: spunta un albero enorme e l'ingresso è chiuso per sempre."
    ]
   }
  },
  "Portachiavi": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} agita il portachiavi: il forestiero si ricorda di aver lasciato la porta aperta e corre a casa.",
     "{A} gira le chiavi al dito con aria da sceriffo: il rivale rimette la pistola in tasca."
    ],
    "perde": [
     "Il barista prende il portachiavi di {A} come pegno per la limonata e non lo ridà più."
    ],
    "ferito": [
     "{A} fa roteare il portachiavi e una chiave batte sull'orecchio: ahi, che pizzico."
    ],
    "male": [
     "Il portachiavi di {A} apre per sbaglio la gabbia dell'orso del circo: la banda corre ancora."
    ]
   },
   "miniera": {
    "ok": [
     "Una chiave del portachiavi di {A} apre il lucchetto del vecchio baule: dentro c'è un sacco d'oro.",
     "{A} fa tintinnare le chiavi nel buio: il vecchio mulo della miniera crede sia la biada e fa strada."
    ],
    "perde": [
     "Il portachiavi di {A} scivola tra le assi del binario e finisce nel nulla."
    ],
    "ferito": [
     "{A} cerca a tastoni la chiave giusta e infila un dito nella serratura: gonfio come un salame."
    ],
    "male": [
     "Una chiave di {A} apre la cassaforte del sindaco: la pena è contare i suoi fagioli per tutto l'anno."
    ]
   }
  },
  "Pesce Secco": {
   "tag": "",
   "mezzogiorno": {
    "ok": [
     "{A} brandisce il pesce secco come una spada: il forestiero ride così tanto che gli cade la pistola.",
     "L'odore del pesce secco arriva prima di {A}: il rivale si tappa il naso e si ritira in casa."
    ],
    "perde": [
     "Il gatto del saloon afferra il pesce secco di {A} e scappa sul tetto: piovono solo le lische."
    ],
    "ferito": [
     "{A} mena il pesce secco a vuoto e se lo dà sulla guancia: segno di lisca per tutto il giorno."
    ],
    "male": [
     "Il pesce secco chiama tutti i gatti della contea: seguono {A} fino in città, e al pozzo non si torna."
    ]
   },
   "miniera": {
    "ok": [
     "{A} usa il pesce secco come leva tra due sassi: duro com'è, li smuove e la galleria si apre.",
     "Il gatto della miniera assaggia il pesce secco di {A}, ringrazia e fa strada fino all'uscita buona."
    ],
    "perde": [
     "Un ratto grosso come un cane scappa col pesce secco di {A} in fondo al tunnel."
    ],
    "ferito": [
     "{A} assaggia il pesce secco salato e non ha acqua: la lingua resta di cartone."
    ],
    "male": [
     "{A} mette a mollo il pesce secco nel lago sotterraneo: torna morbido, nasce una trattoria."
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
  "Tempio Antico": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il vento del canyon urla, ma tra le colonne del tempio di {A} si dorme come mummie.",
     "Nel tempio antico di {A} le pietre restano tiepide di sole: la banda russa senza pensieri."
    ],
    "perde": [
     "Un fulmine illumina il tempio, un professore grida «È un museo!» e la banda di {A} è fuori."
    ],
    "ferito": [
     "{A} si appoggia a una pietra del tempio e scatta la trappola di sabbia: orecchie piene fino a domani."
    ],
    "male": [
     "{A} legge le iscrizioni e scopre che il tempio cerca un custode: si accetta, e l'oro resta lì."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali entrano nel tempio di {A}, pestano una mattonella e scappano sotto una pioggia di sabbia.",
     "{A} parla da dietro la statua con voce profonda: i rivali chiedono scusa e se ne vanno."
    ],
    "perde": [
     "I rivali si portano via le colonne per il portico della suocera: il covo di {A} viene giù piano piano."
    ],
    "ferito": [
     "{A} si appiattisce dietro un idolo a bocca aperta, che morde il gomito con l'unico dente di pietra."
    ],
    "male": [
     "Un «uuuh» dietro la colonna: {A} crede al fantasma del tempio e corre fino al mare, altro che oro."
    ]
   }
  },
  "Terme Naturali": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il vento del canyon fischia, ma la banda di {A} è a mollo nelle terme e sorride fino all'alba.",
     "Con il freddo fuori le terme di {A} fumano: i coyote si fermano a guardare invidiosi."
    ],
    "perde": [
     "La notte gelata fa delle terme di {A} una pista di ghiaccio: arrivano i pattinatori col biglietto."
    ],
    "ferito": [
     "{A} si addormenta nelle terme e si sveglia con la pelle a prugna e le dita a fisarmonica."
    ],
    "male": [
     "Il dottore scopre le terme di {A} e ci manda trecento malati: si distribuiscono asciugamani, non si scava più."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali vedono il vapore, pensano a un drago e scappano. {A} resta a mollo.",
     "{A} invita i rivali a mettersi in ammollo: si addormentano e la banda nasconde le loro scarpe."
    ],
    "perde": [
     "I rivali lavano nelle terme di {A} un anno di calzini: lì dentro non ci rientrerà anima viva."
    ],
    "ferito": [
     "{A} esce dalle terme di corsa e scivola sul bordo: un sedere rosso come un gambero."
    ],
    "male": [
     "I rivali rubano i vestiti di {A} dal bordo delle terme: si torna a casa in asciugamano, passando dai campi."
    ]
   }
  },
  "Ufficio del Telegrafo": {
   "tag": "",
   "canyon": {
    "ok": [
     "Fuori gela, ma l'ufficio del telegrafo di {A} ha la stufa accesa: il tic-tic culla tutti.",
     "Il temporale scuote i fili, ma nell'ufficio del telegrafo la banda di {A} dorme sul bancone."
    ],
    "perde": [
     "Il temporale abbatte i pali, il telegrafista si precipita e la banda di {A} finisce sul marciapiede."
    ],
    "ferito": [
     "{A} tocca il tasto del telegrafo nel sonno e una scintilla arriccia il ciuffo."
    ],
    "male": [
     "Il telegrafista scopre che {A} batte i tasti a razzo: parte in pensione e lascia il lavoro in eredità."
    ]
   },
   "rivali": {
    "ok": [
     "{A} telegrafa allo sceriffo «Ladri in zona»: i rivali vedono le stelle di latta e scappano.",
     "I rivali sentono il tic-tic nell'ufficio di {A}, pensano all'esercito e se ne vanno di corsa."
    ],
    "perde": [
     "I rivali spediscono un telegramma a nome del padrone: «Fuori tutti». La banda di {A} ci casca."
    ],
    "ferito": [
     "{A} si nasconde sotto il bancone, il nastro del telegrafo si srotola e lega un piede: che formicolio."
    ],
    "male": [
     "I rivali spediscono a {A} un telegramma finto: «Zia in arrivo». Di zie ne ha undici, e va ad accoglierle."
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
  "Teatro dell'Opera": {
   "tag": "r",
   "canyon": {
    "ok": [
     "Il temporale urla, ma la banda di {A} dorme nei palchi di velluto del teatro, sotto il lampadario.",
     "I coyote cantano fuori: il teatro di {A} ha l'acustica giusta e si addormentano tutti insieme."
    ],
    "perde": [
     "Il temporale sfonda il tetto del teatro: sul palco di {A} piove a dirotto e cantano solo le rane."
    ],
    "ferito": [
     "Un coyote fa l'acuto, {A} sobbalza nel palco e atterra in platea: sedere a forma di bracciolo."
    ],
    "male": [
     "Il direttore sente {A} cantare nel sonno e offre la parte del protagonista: prove ogni giorno, sonno compreso."
    ]
   },
   "rivali": {
    "ok": [
     "{A} spunta dal sipario con un'armatura di cartone: i rivali la credono vera e scappano a gambe levate.",
     "I rivali entrano nel teatro di {A}, si siedono a vedere lo spettacolo e si scordano dell'oro."
    ],
    "perde": [
     "I rivali trasformano il teatro di {A} in un pollaio per galline cantanti: lì non si dorme più."
    ],
    "ferito": [
     "{A} si nasconde dietro il sipario e tira la corda sbagliata: il sacco di sabbia cade sul piede."
    ],
    "male": [
     "I rivali vogliono {A} nella loro commedia: si parte tutti in tournée e la miniera resta lì."
    ]
   }
  },
  "Palazzo del Municipio": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il freddo morde, ma nella sala del municipio di {A} ci sono il camino acceso e le poltrone del sindaco.",
     "Fuori diluvia: la banda di {A} dorme sul tappeto rosso, sotto i ritratti dei sindaci."
    ],
    "perde": [
     "Il temporale sveglia il sindaco, che scende in camicia da notte e trova {A} sulla sua poltrona: fuori."
    ],
    "ferito": [
     "{A} si addormenta col timbro sulla guancia: stampato «APPROVATO» per due giorni."
    ],
    "male": [
     "Il sindaco trova {A} alla sua scrivania e affida le scartoffie per quattro anni: la miniera sfuma."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali chiedono di entrare e {A} li mette in coda allo sportello: ci restano fino a sera.",
     "{A} apre ai rivali con la fascia del sindaco addosso: loro si scusano per il disturbo e se ne vanno."
    ],
    "perde": [
     "I rivali vincono le elezioni per un voto e come prima legge sfrattano la banda di {A}."
    ],
    "ferito": [
     "{A} apre l'armadio delle multe arretrate e ne piovono trent'anni in testa: passetti da pinguino."
    ],
    "male": [
     "I rivali denunciano {A} per tasse arretrate: a pagare si vende il piccone e la miniera salta."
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
  "Scuola del Villaggio": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il canyon è gelido, ma nella scuola di {A} c'è la stufa e la lavagna fa da paravento.",
     "Si dorme sui banchi della scuola di {A} e alla campanella la banda si alza di buon umore."
    ],
    "perde": [
     "La maestra corre a chiudere le finestre per la pioggia e mette {A} alla porta, senza ricreazione."
    ],
    "ferito": [
     "{A} si addormenta col naso sul calamaio: naso blu per tre giorni."
    ],
    "male": [
     "La maestra mette {A} a ripetere l'alfabeto da capo: di miniera se ne parla in pensione."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali bussano alla scuola di {A}: c'è l'interrogazione sulle tabelline, e scappano.",
     "{A} suona la campanella e i rivali, per abitudine, corrono in cortile."
    ],
    "perde": [
     "I rivali si iscrivono tutti in prima elementare: la scuola è piena e la banda di {A} resta fuori."
    ],
    "ferito": [
     "{A} striscia sotto un banco e si siede sul compasso: un buco sul sedere che brucia come il fuoco."
    ],
    "male": [
     "I rivali fanno scrivere a {A} cento volte «Non cerco oro»: alla fine ci crede e torna a casa."
    ]
   }
  },
  "Casa del Dottore": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il vento del canyon è gelido, ma a casa del dottore la banda di {A} ha coperte e tisana.",
     "Temporale: il dottore mette tutta la banda di {A} a letto, con la borsa dell'acqua calda."
    ],
    "perde": [
     "Il temporale riempie di raffreddati la casa del dottore: la banda di {A} finisce in coda, fuori."
    ],
    "ferito": [
     "Contro il freddo il dottore usa un impiastro di senape: a {A} resta un petto giallo che pizzica."
    ],
    "male": [
     "Il dottore dichiara {A} «da tenere a letto un anno»: la miniera la scaverà qualcun altro."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali bussano: il dottore dice «Varicella!» e loro scappano senza neanche vedere {A}.",
     "{A} si mette il camice e offre ai rivali un'iniezione: corrono via senza fare domande."
    ],
    "perde": [
     "I rivali tossiscono in coro e il dottore dà a loro ogni letto: la banda di {A} sloggia in pigiama."
    ],
    "ferito": [
     "{A} si alza troppo presto da sotto il lettino: in testa un bozzo che vuole subito il dottore."
    ],
    "male": [
     "I rivali raccontano al dottore che {A} ha la febbre: un mese di cure e la miniera è loro."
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
  "Forno del Paese": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il canyon gela, ma nel forno del paese la banda di {A} dorme sul tepore delle pagnotte.",
     "Il temporale fuori, il profumo di pane dentro: la banda di {A} si sveglia con la colazione pronta."
    ],
    "perde": [
     "Alle quattro il fornaio riempie il forno di pagnotte: per la banda di {A} non resta un centimetro."
    ],
    "ferito": [
     "{A} scalda il fondoschiena contro il forno acceso: i pantaloni fumano come pane appena sfornato."
    ],
    "male": [
     "Il fornaio trova {A} accanto al forno e aspettava giusto un aiuto: sveglia alle tre, per sempre."
    ]
   },
   "rivali": {
    "ok": [
     "{A} soffia farina in faccia ai rivali: diventano fantasmi e si spaventano a vicenda.",
     "I rivali sentono odore di ciambelle nel forno di {A}, ne mangiano tre e si scordano del covo."
    ],
    "perde": [
     "I rivali si presentano col lievito della nonna: il fornaio, commosso, dà a loro il covo di {A}."
    ],
    "ferito": [
     "{A} si nasconde nella madia e ne esce con la pasta nei capelli e uno starnuto."
    ],
    "male": [
     "I rivali ordinano cento torte: la banda di {A} le deve sfornare e la miniera va a loro."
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
  "Sartoria": {
   "tag": "",
   "canyon": {
    "ok": [
     "Fuori gela, ma la banda di {A} dorme tra i rotoli di flanella della sartoria, calda come una torta.",
     "Il temporale batte sui vetri e {A} si fa un pigiama nuovo con la stoffa avanzata."
    ],
    "perde": [
     "Il sarto accorre a salvare le stoffe dalla pioggia e spazza via la banda di {A} insieme ai ritagli."
    ],
    "ferito": [
     "{A} si gira nel sonno sopra il puntaspilli: la schiena sembra un istrice."
    ],
    "male": [
     "Il sarto trova {A} tra i manichini e prende le misure: sfilata a New York, partenza immediata."
    ]
   },
   "rivali": {
    "ok": [
     "La banda di {A} si mette immobile tra i manichini: i rivali passano senza guardare due volte.",
     "I rivali entrano e {A} li cuce insieme per i pantaloni: se ne vanno in quattro a passetti."
    ],
    "perde": [
     "I rivali ordinano un abito da sposo a testa e si accampano per le prove: la banda di {A} è fuori."
    ],
    "ferito": [
     "{A} si tuffa tra le stoffe dove dorme un ago: salto fino al soffitto e sedere offesissimo."
    ],
    "male": [
     "I rivali ordinano dodici vestiti a {A}: tra aghi e orli passa l'anno e la miniera è loro."
    ]
   }
  },
  "Gelateria": {
   "tag": "",
   "canyon": {
    "ok": [
     "Nella notte afosa del canyon la banda di {A} dorme nella gelateria, fresca tra i gusti.",
     "Fuori il vento, dentro i barattoli di panna: la banda di {A} fa uno spuntino e si addormenta."
    ],
    "perde": [
     "Un fulmine scalda la ghiacciaia: la gelateria di {A} scende per il canyon in un fiume di fragola."
    ],
    "ferito": [
     "Con quel freddo {A} si fa lo stesso tre coppe: testa congelata e denti che suonano le nacchere."
    ],
    "male": [
     "Il gelataio lascia a {A} il carretto per le fiere: fragola, limone, e l'oro è un gusto che non chiede nessuno."
    ]
   },
   "rivali": {
    "ok": [
     "{A} offre ai rivali un cono gigante: si sporcano i baffi, ridono e se ne vanno.",
     "I rivali vedono i gusti della gelateria di {A}, non sanno scegliere e a notte se ne tornano a casa."
    ],
    "perde": [
     "I rivali portano tutte le scolaresche nella gelateria di {A}: non c'è più posto e la banda se ne va."
    ],
    "ferito": [
     "{A} si nasconde nella ghiacciaia finché i rivali se ne vanno: ne esce col naso blu che tintinna."
    ],
    "male": [
     "I rivali ordinano tutti i gusti, {A} li deve preparare e si scorda della miniera."
    ]
   }
  },
  "Casa delle Api": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il vento urla, ma la casa delle api di {A} è piena di miele caldo e ronzio: si dorme dolce.",
     "I coyote si avvicinano, sentono le api e fanno marcia indietro: la banda di {A} russa in pace."
    ],
    "perde": [
     "Al primo tuono rientrano diecimila api bagnate: per la banda di {A} non resta un centimetro."
    ],
    "ferito": [
     "{A} si gira nel sonno e un'ape punge il naso: un bel peperone."
    ],
    "male": [
     "{A} assaggia il miele del covo e apre un banco al mercato: è oro anche quello, e non c'è da scavare."
    ]
   },
   "rivali": {
    "ok": [
     "Il primo rivale bussa e uno sciame esce a salutare: {A} li guarda correre fino al fiume.",
     "I rivali entrano da duri, sentono ronzare le api di {A} e scappano con le braccia in alto."
    ],
    "perde": [
     "I rivali arrivano in tuta da apicoltore e ci stanno comodi: la banda di {A}, senza, deve andarsene."
    ],
    "ferito": [
     "Scappando dalle api {A} si ritrova tre punture sul collo, in fila come i bottoni di un gilè."
    ],
    "male": [
     "I rivali aprono le arnie: {A} corre con lo sciame dietro e non si ferma più, altro che miniera."
    ]
   }
  },
  "Zattera Ormeggiata": {
   "tag": "",
   "canyon": {
    "ok": [
     "La zattera di {A} dondola sul fiume: coyote a riva e la banda dorme come in una culla.",
     "Il temporale passa, la zattera di {A} resta ormeggiata e si pesca la colazione."
    ],
    "perde": [
     "La corda si rompe nella notte e la zattera di {A} parte per il mare senza nessuno."
    ],
    "ferito": [
     "{A} si gira nel sonno e finisce nel fiume: al mattino ogni starnuto fa dondolare la zattera."
    ],
    "male": [
     "Il temporale scioglie la corda della zattera: {A} si sveglia sull'oceano, con un delfino che guarda."
    ]
   },
   "rivali": {
    "ok": [
     "{A} molla la cima: la zattera scivola via e i rivali restano a riva a sbracciarsi.",
     "I rivali saltano sulla zattera di {A} e la fanno ribaltare da soli: bagno collettivo."
    ],
    "perde": [
     "I rivali slegano la zattera di {A} per andare a pesca: tornano senza pesci e pure senza zattera."
    ],
    "ferito": [
     "{A} salta a prua coi rivali alle spalle, inciampa nel remo e ci lascia un alluce grosso come un uovo."
    ],
    "male": [
     "I rivali legano la zattera di {A} dietro al vapore di linea: prossima fermata, New Orleans."
    ]
   }
  },
  "Tipografia": {
   "tag": "",
   "canyon": {
    "ok": [
     "Fuori diluvia, ma la banda di {A} dorme sui fogli di giornale, che tengono più caldo di una coperta.",
     "Il torchio della tipografia di {A} scricchiola piano e culla la banda fino a mattina."
    ],
    "perde": [
     "Il vento strappa la tenda, l'acqua entra in tipografia e il tipografo chiude tutto: {A} resta fuori."
    ],
    "ferito": [
     "{A} abbraccia al buio il rullo inchiostrato: la faccia sembra il titolo di un giornale."
    ],
    "male": [
     "Il tipografo scopre che {A} scrive bene e offre una rubrica: l'oro adesso si racconta, non si cerca."
    ]
   },
   "rivali": {
    "ok": [
     "{A} stampa un manifesto con «Morbillo» e lo attacca alla porta: i rivali girano al largo.",
     "I rivali leggono il falso giornale di {A}: l'oro è a cento miglia, e partono di corsa."
    ],
    "perde": [
     "I rivali rovesciano un quintale di lettere di piombo sulla porta: il covo di {A} è murato."
    ],
    "ferito": [
     "{A} si infila sotto il torchio e urta la leva con la testa: un dito resta piatto come un volantino."
    ],
    "male": [
     "I rivali stampano mille manifesti con la faccia di {A} e «Stasera cena gratis»: meglio cambiare Stato."
    ]
   }
  },
  "Palestra dei Cowboy": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il canyon è gelido, ma nella palestra dei cowboy di {A} si dorme sui sacchi di paglia.",
     "Nella palestra di {A} si fanno venti flessioni prima di dormire: la banda russa calda fino a tardi."
    ],
    "perde": [
     "Il temporale scoperchia la palestra: i pesi nuotano, il maestro chiude e la banda di {A} è fuori."
    ],
    "ferito": [
     "{A} dorme in bilico sulla sbarra e al primo tuono vola giù: sedere piatto come un disco da un chilo."
    ],
    "male": [
     "L'allenatore vede {A} sollevare la stufa e porta la banda ai campionati: si torna d'estate, a oro finito."
    ]
   },
   "rivali": {
    "ok": [
     "{A} mette in fila i pesi e i rivali inciampano uno dopo l'altro sul pavimento.",
     "I rivali vedono i pesi enormi di cartapesta nella palestra di {A} e se la battono in punta di piedi."
    ],
    "perde": [
     "I rivali mandano la nonna a braccio di ferro: vince col mignolo e {A} deve liberare la palestra."
    ],
    "ferito": [
     "{A} solleva un peso per spaventare i rivali: schiena bloccata a punto interrogativo."
    ],
    "male": [
     "{A} batte i rivali alla sbarra e loro chiedono la rivincita ogni giorno: a turno, così gli altri scavano."
    ]
   }
  },
  "Negozio di Stivali": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il freddo morde, ma la banda di {A} infila i piedi in stivali di pelliccia e dorme beata.",
     "Il temporale fuori, dentro tante scatole: {A} si fa un letto di stivali morbidi."
    ],
    "perde": [
     "Col temporale tutto il paese corre a comprare stivali: nella ressa {A} finisce in strada col cuscino."
    ],
    "ferito": [
     "{A} si gira nel sonno su uno sperone dimenticato: ahi, che sveglia per il sedere."
    ],
    "male": [
     "Il calzolaio paga {A} per ammorbidire le scarpe nuove: diecimila passi al giorno, mai verso la miniera."
    ]
   },
   "rivali": {
    "ok": [
     "{A} rovescia le scatole sulla soglia: i rivali inciampano uno sull'altro e fuggono.",
     "I rivali vedono mille stivali in fila nel negozio di {A}, pensano a un'armata e se la battono."
    ],
    "perde": [
     "I rivali vogliono provare tremila stivali a testa: la banda di {A} capisce che non se ne andranno più."
    ],
    "ferito": [
     "{A} si nasconde nello stivale gigante dell'insegna e ne esce col piede girato, a passo di papera."
    ],
    "male": [
     "I rivali vogliono provare cento stivali: {A} li serve fino a Natale e la miniera sfuma."
    ]
   }
  },
  "Biblioteca": {
   "tag": "",
   "canyon": {
    "ok": [
     "Fuori tuona, ma nella biblioteca di {A} i libri fanno da muro e si dorme in silenzio.",
     "La banda di {A} dorme sui cuscini di lettura: il freddo del canyon non sfiora nessuno."
    ],
    "perde": [
     "La bibliotecaria riapre presto e caccia la banda di {A} con un «Shh» lungo un chilometro."
    ],
    "ferito": [
     "Un tuono scuote gli scaffali e il vocabolario atterra sul piede di {A}, che non trova le parole."
    ],
    "male": [
     "{A} apre un romanzo di duemila pagine e non riesce più a smettere: l'oro se lo prenda chi vuole."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali urlano entrando e la bibliotecaria di {A} li butta fuori col ditino alzato.",
     "{A} legge ad alta voce un racconto di paura: i rivali scappano prima ancora del finale."
    ],
    "perde": [
     "I rivali prendono in prestito tutti i libri, scaffali compresi: nel covo di {A} è rimasta solo l'eco."
    ],
    "ferito": [
     "{A} si schiaccia tra due scaffali per non farsi vedere e per un'ora riesce a camminare solo di profilo."
    ],
    "male": [
     "I rivali chiedono a {A} di catalogare i libri: sono diecimila e l'oro lo prendono loro."
    ]
   }
  },
  "Vivaio": {
   "tag": "",
   "canyon": {
    "ok": [
     "Nel vivaio di {A} le serre tengono il caldo: la banda dorme tra i pomodori, coi coyote fuori.",
     "Il temporale passa sui vetri, ma sotto le piante del vivaio di {A} si sta asciutti."
    ],
    "perde": [
     "La grandine fa coriandoli dei vetri del vivaio: nel covo di {A} ora piove esattamente come fuori."
    ],
    "ferito": [
     "{A} dorme appoggiando la testa a un cactus in vaso: la guancia sembra un porcospino."
    ],
    "male": [
     "Le zucche di {A} vincono il premio della contea: tocca coltivarne per tutti, altro che scavare."
    ]
   },
   "rivali": {
    "ok": [
     "{A} si mette un vaso in testa: i rivali passano tra le piante senza accorgersi di nulla.",
     "I rivali starnutiscono per il polline e scappano: il vivaio di {A} li ha sconfitti."
    ],
    "perde": [
     "I rivali trapiantano tutto il vivaio in piazza per il sindaco: a {A} resta un vaso vuoto."
    ],
    "ferito": [
     "Scappando tra i vasi {A} fa la spaccata sul concime: per ore si cammina a gambe larghe."
    ],
    "male": [
     "I rivali comprano il vivaio e affidano a {A} tutte le innaffiature: la miniera non conta più."
    ]
   }
  },
  "Latteria": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il temporale tuona fuori, ma nella latteria di {A} si beve latte caldo e si sta al riparo.",
     "La notte è lunga, ma tra i bidoni di latte della latteria di {A} si dorme come vitelli."
    ],
    "perde": [
     "La mucca, spaventata dai tuoni, occupa tutta la latteria di {A}: la banda deve cercarsi un altro covo."
    ],
    "ferito": [
     "{A} si alza al buio e pattina sul latte rovesciato: una schienata con gli schizzi."
    ],
    "male": [
     "Il lattaio insegna a {A} a fare il burro: si gira, si gira, e quando si smette la miniera ha un altro padrone."
    ]
   },
   "rivali": {
    "ok": [
     "{A} rovescia un bidone di latte: i rivali scivolano e se ne vanno bianchi come fantasmi.",
     "I rivali bevono latte a litri, si addormentano e la banda di {A} li mette sul carro."
    ],
    "perde": [
     "I rivali sbattono panna tutta la notte e riempiono di burro il covo di {A}: non ci si sta in piedi."
    ],
    "ferito": [
     "{A} si nasconde in un bidone del latte troppo stretto e ne esce con le spalle su fino alle orecchie."
    ],
    "male": [
     "I rivali versano il latte in testa a {A}: trenta gatti dietro, dappertutto, e in miniera non si entra."
    ]
   }
  },
  "Campo da Bocce": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il vento fischia sul campo da bocce, ma la banda di {A} si stringe nella baracchetta e gioca.",
     "Notte fredda: la banda di {A} si scalda a forza di partite a bocce e dorme di sasso."
    ],
    "perde": [
     "Il temporale trasforma il campo in un lago: le bocce galleggiano via e {A} resta senza covo."
    ],
    "ferito": [
     "Un coyote ulula, {A} scatta al buio e pattina su una boccia: caviglia gonfia e tonda uguale."
    ],
    "male": [
     "La banda di {A} vince il torneo di bocce: si parte per il giro del mondo e la miniera resta lì."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali arrivano e {A} fa rotolare le bocce: inciampano tutti e se ne vanno zoppicando.",
     "{A} sfida i rivali a bocce, vince tre a zero e li rimanda a casa senza oro."
    ],
    "perde": [
     "I rivali coi nonni in gilè stravincono a bocce e si prendono il campo: {A} raccoglie le coperte e sloggia."
    ],
    "ferito": [
     "La boccia tirata da {A} batte sulla staccionata, torna indietro e atterra dritta sull'alluce."
    ],
    "male": [
     "I rivali sfidano {A} a una partita che finisce ai mille punti: arrivato Natale, l'oro è già loro."
    ]
   }
  },
  "Recinto dei Bisonti": {
   "tag": "",
   "canyon": {
    "ok": [
     "I bisonti stretti fanno da muro al vento: la banda di {A} dorme al calduccio del recinto.",
     "Il coyote si avvicina al recinto di {A}, un bisonte starnutisce e lui sparisce nel buio."
    ],
    "perde": [
     "I bisonti sfondano il recinto di {A} per andare a fare una passeggiata, e non tornano."
    ],
    "ferito": [
     "Per scaldarsi un bisonte si sdraia sul piede di {A}: ditone grosso come una pera."
    ],
    "male": [
     "{A} calma i bisonti con una ninna nanna: ora non dormono senza, e la miniera resta agli altri."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali vedono i bisonti di {A}, sbiancano e vanno a cercare una strada più lunga.",
     "Un bisonte del recinto di {A} sbuffa in faccia al capo dei rivali, che scappa con la compagnia."
    ],
    "perde": [
     "I rivali sventolano un mazzo d'erba: i bisonti li seguono e si portano dietro il recinto di {A}."
    ],
    "ferito": [
     "{A} si mimetizza tra i bisonti e prende una codata col fango: un occhio resta a mezz'asta."
    ],
    "male": [
     "I rivali invitano la banda di {A} a fare i mandriani: paga alta e miniera dimenticata."
    ]
   }
  },
  "Sala da Tè": {
   "tag": "",
   "canyon": {
    "ok": [
     "Fuori ulula il vento, ma nella sala da tè la banda di {A} dorme abbracciata alla teiera calda.",
     "Il canyon è gelido, ma nella sala da tè la banda di {A} si fa le coperte con le tovaglie ricamate."
    ],
    "perde": [
     "Piove, le amiche della padrona corrono a prendere il tè: la banda di {A} è di troppo e va fuori."
    ],
    "ferito": [
     "{A} si scotta la lingua con il tè bollente e parla col sibilo per due giorni."
    ],
    "male": [
     "La signora trova {A} coi gomiti sul tavolo: corso di buone maniere, tre anni, e poi l'esame."
    ]
   },
   "rivali": {
    "ok": [
     "{A} offre ai rivali il tè con le paste: si siedono, chiacchierano e non ricordano più perché sono lì.",
     "I rivali entrano col fango sugli stivali, la signora li caccia con la scopa e {A} ride."
    ],
    "perde": [
     "I rivali ordinano un caffè e occupano ogni tavolo fino a Natale: per la banda di {A} non c'è posto."
    ],
    "ferito": [
     "{A} si infila sotto il tavolino e il tè di una signora cola giù nel colletto: schiena a chiazze rosa."
    ],
    "male": [
     "La signora vede {A} bere col mignolo alzato e offre un posto fisso: miniera addio, ci sono i pasticcini."
    ]
   }
  },
  "Frutteto": {
   "tag": "",
   "canyon": {
    "ok": [
     "La notte è fredda, ma sotto i meli di {A} c'è un fuocherello e le mele cotte per cena.",
     "Il vento passa sopra, la banda di {A} dorme tra le cassette di frutta."
    ],
    "perde": [
     "La grandine butta giù i rami: il frutteto di {A} è un campo di marmellata."
    ],
    "ferito": [
     "Il vento scrolla il melo e una mela centra il naso di {A}: ora naso e mela sono identici."
    ],
    "male": [
     "{A} fa la marmellata con le mele cadute e arrivano ordini per duemila vasetti: per scavare non c'è più tempo."
    ]
   },
   "rivali": {
    "ok": [
     "{A} scuote un ramo e le mele piovono sui rivali: fuggono con la mano in testa.",
     "I rivali si abbuffano di ciliegie nel frutteto di {A} e tornano a casa col mal di pancia."
    ],
    "perde": [
     "I rivali appendono le amache tra i meli e russano beati: svegliarli è impossibile e {A} cambia covo."
    ],
    "ferito": [
     "{A} si arrampica su un albero per spiare e un ramo si piega: che botta al sedere."
    ],
    "male": [
     "I rivali vincono il premio della torta con le mele di {A}: per l'offesa si parte subito, e senza salutare."
    ]
   }
  },
  "Caseificio": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il temporale sfoga fuori, ma nel caseificio di {A} si dorme sulle forme di formaggio.",
     "La notte è lunga, il latte è tiepido: la banda di {A} fa uno spuntino e russa felice."
    ],
    "perde": [
     "Col tuono il latte va a male e il casaro dà la colpa a {A}: fuori tutti e porta sbarrata."
    ],
    "ferito": [
     "{A} dorme con la testa su una forma di formaggio stagionato: collo duro come il cacio."
    ],
    "male": [
     "Il formaggio di {A} vince la fiera e arrivano mille ordini: si resta in cantina, e l'oro lo scavano altri."
    ]
   },
   "rivali": {
    "ok": [
     "{A} rotola una forma di formaggio verso la porta: i rivali scappano dal mostro rotondo.",
     "L'odore del caseificio di {A} è così forte che i rivali girano sui tacchi."
    ],
    "perde": [
     "I rivali fanno rotolare via le forme di cacio per usarle come ruote: a {A} restano le mensole."
    ],
    "ferito": [
     "{A} pattina sul siero davanti ai rivali: sul pavimento resta lo stampo, sul sedere il livido."
    ],
    "male": [
     "I rivali chiudono {A} nella cantina dei formaggi: si esce a primavera e l'oro è loro."
    ]
   }
  },
  "Bottega dell'Orologiaio": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il canyon è buio, ma nella bottega di {A} il tic tac degli orologi fa dormire tutta la banda.",
     "Il temporale tuona, gli orologi a cucù di {A} rispondono in coro e tutti si addormentano ridendo."
    ],
    "perde": [
     "A mezzanotte duecento cucù cantano insieme, l'orologiaio si precipita e la banda di {A} è fuori."
    ],
    "ferito": [
     "Un cucù della bottega scatta fuori e becca il naso di {A}: resta un bel puntino rosso."
    ],
    "male": [
     "L'orologiaio mette {A} a ordinare mille rotelline: finita l'ultima, la miniera è già vuota."
    ]
   },
   "rivali": {
    "ok": [
     "I cucù della bottega di {A} suonano insieme: i rivali pensano a un allarme e corrono via.",
     "{A} manda avanti gli orologi: i rivali credono sia ora di cena e se ne vanno."
    ],
    "perde": [
     "I rivali caricano tutte le molle: cucù senza sosta, e la banda di {A} scappa con le mani sulle orecchie."
    ],
    "ferito": [
     "{A} si nasconde nella cassa del grande orologio: il pendolo suona le tre sul ginocchio, din don dan."
    ],
    "male": [
     "I rivali chiedono di riparare cento orologi: {A} ci mette una vita e la miniera è loro."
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
  "Vetrina del Negozio": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il vento urla, ma nella vetrina del negozio di {A} si dorme sui velluti, con la stufetta accesa.",
     "Fuori piove, dentro la vetrina di {A} brilla il lume: la banda fa i manichini e sonnecchia."
    ],
    "perde": [
     "Grandina: il negoziante mette al riparo i manichini in vetrina e la banda di {A} è di troppo."
    ],
    "ferito": [
     "Il vetro della vetrina è gelato e il naso di {A} ci resta incollato per ore: punta rossa come una ciliegia."
    ],
    "male": [
     "Il negoziante vede quanta gente attira {A} in vetrina: contratto da manichino, vietato muoversi."
    ]
   },
   "rivali": {
    "ok": [
     "{A} resta immobile come un manichino: i rivali guardano dentro, ammirano il cappello e vanno.",
     "I rivali premono il naso sul vetro, {A} fa una boccaccia e loro scappano spaventati."
    ],
    "perde": [
     "I rivali si mettono in posa da manichini e il negoziante ne va pazzo: in vetrina per {A} non c'è posto."
    ],
    "ferito": [
     "Scappando dal retro {A} abbraccia un manichino e ci ruzzola insieme: gomito ammaccato."
    ],
    "male": [
     "I rivali appendono a {A} il cartello «In saldo»: una sarta ci crede, offre un posto e la miniera sfuma."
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
  "Tra le Statue di Cera": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il canyon è freddo, ma tra le statue di cera di {A} si dorme in buona compagnia.",
     "Una statua di cera tiene il cappello a {A}, che russa tra un generale e una ballerina."
    ],
    "perde": [
     "Per il freddo si accende la stufa: le statue si squagliano e il covo di {A} è un lago di cera."
    ],
    "ferito": [
     "{A} dorme con la guancia contro una statua tiepida: al mattino si stacca con uno strappo che brucia."
    ],
    "male": [
     "Il padrone del museo scambia {A} per una statua e chiude la teca a chiave: visite tutti i giorni, uscita mai."
    ]
   },
   "rivali": {
    "ok": [
     "{A} si mette in posa tra le statue: i rivali salutano la cera e non vedono niente.",
     "{A} starnutisce tra le statue: i rivali credono alle statue vive e scappano."
    ],
    "perde": [
     "I rivali disegnano i baffi a tutte le statue, il custode si offende, chiude tutto e {A} resta fuori."
    ],
    "ferito": [
     "{A} si nasconde dietro un re di cera e si pianta in fronte una punta della corona."
    ],
    "male": [
     "I rivali portano la banda di {A} al museo come statue nuove: la paga è buona e nessuno torna alla miniera."
    ]
   }
  },
  "Pozzanghera": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il caldo della notte è terribile, ma la banda di {A} sta a mollo nella pozzanghera e dorme fresca.",
     "I coyote bevono dall'orlo, la banda di {A} russa nel fango: nessuno fa caso a nessuno."
    ],
    "perde": [
     "La notte sottozero gela la pozzanghera di {A}: i bambini ci pattinano e il covo è una giostra."
    ],
    "ferito": [
     "{A} dorme a mollo sotto il temporale e si sveglia col raffreddore: ogni starnuto alza un'onda marrone."
    ],
    "male": [
     "Il fango della pozzanghera è una crema di bellezza: {A} apre un salone per signore e lascia l'oro."
    ]
   },
   "rivali": {
    "ok": [
     "{A} si rotola nel fango e diventa una roccia: i rivali ci si siedono sopra e ripartono.",
     "I rivali arrivano di corsa e scivolano nella pozzanghera di {A}: si ritirano gocciolando."
    ],
    "perde": [
     "I rivali portano dieci maiali a fare il bagno nel covo di {A}: di posto non ne resta un dito."
    ],
    "ferito": [
     "{A} si immerge fino al naso e una rana ci si accomoda sopra: ora ogni starnuto fa «cra»."
    ],
    "male": [
     "I rivali fotografano {A} coi baffi di fango e la foto va in prima pagina: si cambia Stato, e pettinatura."
    ]
   }
  },
  "Sacco a Pelo Bucato": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il sacco a pelo di {A} è bucato, ma dal buco entra solo l'aria buona: si dorme fino all'alba.",
     "Nel sacco bucato di {A} si infila un coniglio e scalda i piedi: russata doppia."
    ],
    "perde": [
     "Il vento entra dal buco, gonfia il sacco a pelo come un pallone e {A} lo vede sparire oltre i monti."
    ],
    "ferito": [
     "Dal buco del sacco di {A} entra una formica rossa: pizzico e salto notturno."
    ],
    "male": [
     "Il vento entra dal buco e gonfia il sacco come una vela: {A} atterra in un'altra contea, lontano dall'oro."
    ]
   },
   "rivali": {
    "ok": [
     "{A} infila la testa nel buco e sembra un fagotto di patate: i rivali passano oltre.",
     "I rivali aprono il sacco di {A}, sentono l'odore dei calzini e scappano turandosi il naso."
    ],
    "perde": [
     "I rivali infilano braccia e gambe nei buchi del sacco a pelo di {A} e ci vanno a ballare."
    ],
    "ferito": [
     "{A} scappa saltellando dentro il sacco e frena col naso: ora pare una patata novella."
    ],
    "male": [
     "I rivali chiudono il sacco con dentro {A} e lo danno al postino: destinazione «lontano», affrancatura giusta."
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
  },
  "Banco del Mercato": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il temporale batte, ma sotto il banco del mercato di {A} si sta al riparo con le angurie.",
     "La notte è lunga: la banda di {A} dorme sul banco, tra sacchi di fagioli tiepidi."
    ],
    "perde": [
     "Alle prime gocce il fruttivendolo ripiega il banco come una sedia: la banda di {A} resta sotto il cielo."
    ],
    "ferito": [
     "{A} si gira sul banco e un melone centra il piede: saltelli al buio."
    ],
    "male": [
     "{A} grida «tre per due!» nel sonno, vende tutto il banco e scopre un mestiere: la miniera chi la vuole più."
    ]
   },
   "rivali": {
    "ok": [
     "{A} si nasconde sotto i sacchi: i rivali comprano cipolle e se ne vanno.",
     "{A} grida i saldi: la folla travolge i rivali e li porta lontano."
    ],
    "perde": [
     "I rivali ci aprono un mercatino e vendono pure le coperte di {A}: covo svenduto pezzo a pezzo."
    ],
    "ferito": [
     "{A} si infila sotto il telo e un rivale ci pesa sopra le angurie: schiena piatta come il banco."
    ],
    "male": [
     "I rivali fanno contare a {A} ogni carota del banco: tra zeri e riporti passa l'anno, niente oro."
    ]
   }
  },
  "Sotto il Cappello": {
   "tag": "",
   "canyon": {
    "ok": [
     "Arriva il temporale: il cappellone di {A} fa da ombrello alla banda, che non prende una goccia.",
     "La notte è fredda, ma il cappello di {A} è grande: la banda ci sta tutta raccolta."
    ],
    "perde": [
     "Il vento del canyon porta via il cappello di {A}: non atterra mai più."
    ],
    "ferito": [
     "Al buio il cappello cala sugli occhi di {A}: appuntamento con un palo e fronte a melanzana."
    ],
    "male": [
     "Una signora vede la banda sotto il cappello di {A} e lo crede l'ultima moda: domani si sfila a Boston."
    ]
   },
   "rivali": {
    "ok": [
     "{A} abbassa il cappello sugli occhi e russa forte: i rivali non riconoscono nessuno e passano oltre.",
     "I rivali alzano il cappello di {A} e ci trovano solo un fagiolo: confusi, se ne vanno."
    ],
    "perde": [
     "I rivali scoprono il nascondiglio e appendono il cappello di {A} al saloon per raccogliere le mance."
    ],
    "ferito": [
     "Un rivale si siede sul cappello senza guardare che sotto c'è {A}: testa schiacciata a frittella."
    ],
    "male": [
     "{A} saluta i rivali col cappello con tanto garbo che si fidano: «Ci tieni la porta?». E scavano loro."
    ]
   }
  },
  "Altalena": {
   "tag": "",
   "canyon": {
    "ok": [
     "La notte è fredda, ma la banda di {A} si dondola sull'altalena e scalda i piedi.",
     "I coyote guardano, {A} dondola piano sull'altalena e si addormenta come un bebè."
    ],
    "perde": [
     "Il vento spezza la corda dell'altalena di {A} e il sedile vola nel canyon."
    ],
    "ferito": [
     "{A} si appisola sull'altalena, il vento dà una spinta di troppo: atterraggio sulle ginocchia."
    ],
    "male": [
     "I bambini del paese trovano {A} sull'altalena: tocca spingerli a turno, e intanto l'oro lo scavano altri."
    ]
   },
   "rivali": {
    "ok": [
     "{A} si lancia in alto sull'altalena: i rivali guardano su e giù, gli gira la testa e se ne vanno.",
     "L'altalena di {A} ritorna di colpo e spazza via tutti i rivali come birilli."
    ],
    "perde": [
     "I rivali fanno la fila per dondolarsi e chiamano pure i cugini: alla banda di {A} non tocca più."
    ],
    "ferito": [
     "{A} si nasconde dietro l'altalena che torna indietro: sedere colpito in pieno."
    ],
    "male": [
     "I rivali spingono forte l'altalena con sopra {A}: volo fino alla stazione, dritto sul primo treno."
    ]
   }
  },
  "Gabbia del Canarino": {
   "tag": "r",
   "canyon": {
    "ok": [
     "Fuori urla il vento, ma nella gabbia del canarino di {A} si dorme al riparo, col canto in sottofondo.",
     "Il canarino di {A} canta la ninna nanna dal trespolo: la banda, stesa tutt'attorno, dorme beata."
    ],
    "perde": [
     "Il canarino si riprende la gabbia e chiude la porta: la banda di {A} resta fuori."
    ],
    "ferito": [
     "{A} si sveglia con i segni delle sbarre stampati sulla guancia."
    ],
    "male": [
     "Il canarino insegna a {A} il gorgheggio: parte il duetto in tournée e la miniera resta lì."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali vedono il canarino di {A}, gli fanno le feste e se ne vanno senza guardare dietro.",
     "Il canarino di {A} strilla così forte che i rivali scappano coprendosi le orecchie."
    ],
    "perde": [
     "I rivali promettono miglio fresco al canarino: lui cambia banda e la gabbia di {A} va con loro."
    ],
    "ferito": [
     "{A} si arrampica sulla gabbia del canarino per spiare e si prende una beccata sul naso."
    ],
    "male": [
     "I rivali sfidano {A} a cantare col canarino: la stecca è tale che la banda scappa per la vergogna."
    ]
   }
  },
  "Cassetto del Comò": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il canyon gela, ma nel cassetto del comò di {A} le calze di lana fanno da piumone.",
     "Il vento fuori, il profumo di lavanda dentro: la banda di {A} dorme nel cassetto."
    ],
    "perde": [
     "Fa freddo, la nonna cerca i mutandoni di lana nel cassetto e sfratta la banda di {A}."
    ],
    "ferito": [
     "{A} dorme ad angolo retto nel cassetto: al mattino ha il collo piegato a squadra."
    ],
    "male": [
     "La nonna trova {A} tra le calze del comò: ago, filo e mille calzini. Si finisce quando la miniera è vuota."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali aprono il primo cassetto, poi il secondo, e {A} è nel terzo: si stancano e vanno.",
     "I rivali frugano nel cassetto di {A}, trovano le mutande della nonna e scappano rossi."
    ],
    "perde": [
     "I rivali caricano il comò su un carretto e lo regalano a due sposi: {A} saluta il covo dalla strada."
    ],
    "ferito": [
     "{A} chiude il cassetto da dentro col naso in mezzo: ora è viola e profuma di naftalina."
    ],
    "male": [
     "I rivali chiudono il cassetto con {A} dentro e spediscono il comò alla zia di Boston. ¦ Fragile."
    ]
   }
  },
  "Dietro la Fisarmonica": {
   "tag": "r",
   "canyon": {
    "ok": [
     "Fa freddo, ma la fisarmonica di {A} si apre e si chiude come un mantice e scalda la banda.",
     "I coyote cantano, {A} suona la fisarmonica sottovoce e tutti si addormentano in coro."
    ],
    "perde": [
     "Il temporale gonfia la fisarmonica di {A} come una spugna: fa «splash», si scuce e addio covo."
    ],
    "ferito": [
     "{A} si appisola contro la fisarmonica, il mantice si chiude sul dito: parte un acuto da tenore."
    ],
    "male": [
     "Il padrone del saloon sente {A} suonare nel canyon e ingaggia la banda: uno spettacolo a sera, per anni."
    ]
   },
   "rivali": {
    "ok": [
     "{A} suona una polka: i rivali si mettono a ballare e ballano fino a casa loro.",
     "La fisarmonica di {A} fa un sospiro tremendo: i rivali pensano a un orso e scappano."
    ],
    "perde": [
     "I rivali scoprono di saper suonare e portano il covo di {A} a fare i matrimoni per tutta la contea."
    ],
    "ferito": [
     "{A} si rannicchia dietro la fisarmonica, un rivale tira il mantice e lo molla: naso pizzicato."
    ],
    "male": [
     "I rivali chiedono un bis di un'ora e poi un altro: {A} resta a suonare e l'oro se lo prendono."
    ]
   }
  },
  "Portaombrelli": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il temporale tuona, ma la banda di {A} sta nel portaombrelli, con un ombrello a testa.",
     "Fuori piove, ma l'unico asciutto nel raggio di un miglio è il portaombrelli di {A}."
    ],
    "perde": [
     "Diluvia, un cliente afferra l'ombrello di furia e il portaombrelli rotola via col covo di {A}."
    ],
    "ferito": [
     "{A} dorme stretto nel portaombrelli e la punta di un ombrello pizzica il fianco."
    ],
    "male": [
     "La padrona trova {A} nel portaombrelli e assume la banda per aprire la porta agli ospiti: niente più oro."
    ]
   },
   "rivali": {
    "ok": [
     "{A} si mette in testa l'ombrello aperto: i rivali vedono un attaccapanni e se ne vanno.",
     "I rivali allungano la mano verso il portaombrelli di {A}: un ombrello si apre di botto e scappano."
    ],
    "perde": [
     "I rivali piantano un cactus nel portaombrelli di {A}: starci in due è impossibile, e il cactus non esce."
    ],
    "ferito": [
     "{A} si incastra nel portaombrelli e ci vogliono quattro persone a tirare: gambe lunghe e doloranti."
    ],
    "male": [
     "I rivali regalano il portaombrelli, con {A} dentro, a un signore che parte in treno per l'altra costa."
    ]
   }
  },
  "Formicaio": {
   "tag": "",
   "canyon": {
    "ok": [
     "Il temporale spazza il canyon, ma nel formicaio di {A} non piove: si dorme tra le formiche.",
     "Le formiche fanno un cuscino di foglie e la banda di {A} russa come ghiri."
    ],
    "perde": [
     "Con l'acquazzone le formiche traslocano portandosi via anche il tetto: covo di {A} spianato."
    ],
    "ferito": [
     "{A} si sveglia con le formiche nei pantaloni e saltella per tutto il canyon grattandosi."
    ],
    "male": [
     "Le formiche arruolano la banda di {A} a portare briciole tutto il giorno: per l'oro non c'è un minuto."
    ]
   },
   "rivali": {
    "ok": [
     "I rivali infilano un piede nel formicaio di {A} e saltano via come cavallette.",
     "Le formiche in fila fanno il solletico ai rivali: scappano ridendo, e {A} applaude."
    ],
    "perde": [
     "I rivali apparecchiano un picnic: le formiche passano dalla loro parte e chiudono fuori {A}."
    ],
    "ferito": [
     "{A} avvicina il naso al formicaio per guardare meglio e riceve un pizzico proprio sulla punta."
    ],
    "male": [
     "I rivali spargono zucchero fino in città: le formiche partono e portano {A} a spalla fin là, niente oro."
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
