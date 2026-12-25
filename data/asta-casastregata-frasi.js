/* =========================================================
   👻 L'ASTA · UNA NOTTE NELLA CASA STREGATA · il mondo e le frasi del racconto (25 dic 2026, il Cervello per il proprietario; bozze di un'altra chat).
   IN PROVA: lo vede solo IL PAPPONE (TEMI_IN_PROVA in js/games/asta.js). Lo stesso motore e lo stesso disegno dello zombie: qui il MONDO
   (SG_ASTA_MONDI.casastregata) e le FRASI (SG_ASTA_CASASTREGATA). Le carte: data/asta-casastregata.js.
   LA STORIA: amici che hanno scommesso di passare la notte in una villa stregata. 🔦 la luce (il portone che si chiude, sempre per primo, e le luci che saltano), 🧄 la protezione
   (fantasma, quadro), 🐈 il compagno (passi in soffitta, fifa = la cura), 🚪 il nascondiglio (cantina, bambola e il finale: chi vince lo deve al suo nascondiglio). Nessuno si fa male: chi esce torna a casa (🏡).
   Le sorgenti e la guida: D:/SG-asta-prove/casastregata/ (LEGGIMI.md); questi due file li rifà D:/SG-asta-prove/monta-tema.js casastregata.
   ========================================================= */
window.SG_ASTA_CASASTREGATA = {
 "ogg": {
  "Torcia da Minatore": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude con un botto e {A} accende la torcia da minatore: un fascio dritto fino al divano.",
     "Il portone sbatte e {A} accende la torcia da minatore: la prima cosa che trova è il frigo."
    ],
    "perde": [
     "{A} sobbalza per il botto del portone e la torcia da minatore cade in una fessura del pavimento, per sempre."
    ],
    "ferito": [
     "Quando il portone sbatte, a {A} cade sul naso la torcia da minatore: adesso parla come col raffreddore."
    ]
   },
   "luci": {
    "ok": [
     "Di colpo salta la corrente e sotto il tavolo si mastica: la torcia da minatore di {A} becca un topo goloso.",
     "La villa resta senza corrente, ma la torcia da minatore di {A} abbaglia il fantasma del Conte. ¦ «Mi arrendo!»"
    ],
    "perde": [
     "Di colpo è notte fonda: il fantasma del Conte si fa prestare la torcia da minatore di {A} e non la rende più."
    ],
    "ferito": [
     "Saltano le luci e la torcia da minatore illumina un ragno gigante: da allora {A} parla in falsetto."
    ],
    "male": [
     "Il contatore è in giardino: {A} esce con la torcia da minatore, il portone si richiude, e la gara è finita."
    ]
   }
  },
  "Lampada da Sala Operatoria": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude con un botto, {A} accende la lampada da sala operatoria e nell'atrio non resta un'ombra.",
     "Il fantasma del Conte vede la lampada da sala operatoria di {A}, si sdraia e chiede un controllino."
    ],
    "perde": [
     "{A} sobbalza per il portone che sbatte e la lampada da sala operatoria va in pezzi sul pavimento."
    ],
    "ferito": [
     "Il portone sbatte, {A} si punta per sbaglio la lampada da sala operatoria in faccia e vede tutto bianco."
    ]
   },
   "luci": {
    "ok": [
     "Manca la corrente, ma la lampada da sala operatoria di {A} è così forte che i fantasmi strizzano gli occhi.",
     "Senza corrente, la lampada da sala operatoria di {A} scova sotto l'armadio una ciabatta persa dal 1920."
    ],
    "perde": [
     "Al buio il fantasma del Conte, abbagliato, si mangia la lampada da sala operatoria di {A}: ora brilla lui."
    ],
    "ferito": [
     "Al buio il fantasma del Conte visita {A} sotto la lampada da sala operatoria: cerottone sul naso."
    ],
    "male": [
     "Saltano le luci, dall'ospedale vedono la lampada di {A}: «Ci serve!». Un'ambulanza li porta via tutti e due."
    ]
   }
  },
  "Faro da Stadio": {
   "tag": "r",
   "portone": {
    "ok": [
     "Sbam, il portone! {A} accende il faro da stadio e il fantasma del Conte esulta come dopo un gol.",
     "Il portone si chiude, {A} accende il faro da stadio e l'atrio è così chiaro che si contano le briciole."
    ],
    "perde": [
     "Il portone trancia il cavo del faro da stadio di {A}: la spina resta fuori, in giardino, per sempre."
    ],
    "ferito": [
     "Il portone sbatte, {A} accende il faro da stadio a un palmo dal naso e adesso vede palloni dappertutto."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, {A} accende il faro da stadio e i fantasmi entrano in salotto in pantaloncini: si gioca.",
     "Nella villa senza corrente il faro da stadio di {A} becca il fantasma della soffitta in mutandoni. ¦ Rosso!"
    ],
    "perde": [
     "Al buio il faro da stadio di {A} attira il fantasma di un arbitro, che fischia e se lo porta via."
    ],
    "ferito": [
     "Saltano le luci, il faro da stadio di {A} scalda come un forno: ora ha la faccia color pomodoro."
    ],
    "male": [
     "Saltano le luci, il faro da stadio di {A} si vede dal paese: arriva una squadra intera, e serve un portiere."
    ]
   }
  },
  "Visore Notturno dei Soldati": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} abbassa il visore notturno e vede il fantasma del Conte che ride dietro la tenda.",
     "Sbam, il portone! Col visore notturno dei soldati {A} schiva al volo tre rastrelli che aspettavano nell'atrio."
    ],
    "perde": [
     "Il portone sbatte, il visore notturno vola di mano a {A} e si infrange sul lampadario. ¦ Nemmeno lui l'ha visto."
    ],
    "ferito": [
     "Al botto del portone {A} stringe troppo il visore notturno e gli occhialoni lasciano due cerchi da panda."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} col visore notturno dei soldati scopre il fantasma che ruba la marmellata.",
     "Villa nera, {A} infila il visore notturno e gioca a mosca cieca coi fantasmi: vince, perché ci vede."
    ],
    "perde": [
     "Al buio la bambola vuole fare la soldatessa: prende il visore notturno di {A} e marcia via."
    ],
    "ferito": [
     "Saltano le luci e col visore notturno {A} scambia l'appendiabiti per un orso: capelli dritti fino al mattino."
    ],
    "male": [
     "Al buio {A} col visore notturno parte in missione: siepe, cancello, campo di patate. Base raggiunta: casa."
    ]
   }
  },
  "Faro del Porto Portatile": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} accende il faro del porto e nell'atrio è mezzogiorno. ¦ I mostri cercano la crema.",
     "Che botto, il portone! Il faro del porto di {A} gira e scopre scale, cucina e fantasmi in ciabatte."
    ],
    "perde": [
     "Il portone sbatte, {A} accende il faro del porto e una nave di passaggio viene a riprendersi il suo faro."
    ],
    "ferito": [
     "Per vedere chi ha chiuso il portone, {A} accende il faro del porto guardandoci dentro: ora vede palline verdi."
    ]
   },
   "luci": {
    "ok": [
     "Nel mezzo della notte salta tutto, ma {A} accende il faro del porto e i mostri si mettono in fila come barche.",
     "Mentre la villa è al buio, il faro del porto di {A} becca il fantasma del Conte che ruba i biscotti."
    ],
    "perde": [
     "Quando manca la luce, {A} spinge al massimo il faro del porto: la lampadina scoppia, e non esistono ricambi."
    ],
    "ferito": [
     "Il faro del porto, unica luce rimasta, gira a mille: {A} gira insieme a lui e ora cammina a zigzag."
    ],
    "male": [
     "Saltano le luci: {A} accende il faro del porto, e una barca di pescatori offre un passaggio a casa."
    ]
   }
  },
  "Torcia da Sub": {
   "tag": "",
   "portone": {
    "ok": [
     "La torcia da sub di {A} fa luce nell'atrio chiuso: sembra un fondale da esplorare fino alle scale.",
     "C'è una pozzanghera nell'atrio: la torcia da sub di {A} la scova in tempo e le calze sono salve."
    ],
    "perde": [
     "Il portone sbatte, la torcia da sub scivola di mano a {A} e finisce nel tombino della cantina, per sempre."
    ],
    "ferito": [
     "Il portone sbatte e {A}, per lo spavento, stringe tra i denti la torcia da sub: ora parla facendo le bolle."
    ]
   },
   "luci": {
    "ok": [
     "Al buio {A} esplora il salotto con la torcia da sub e sul fondo del divano ritrova il telecomando perduto.",
     "Al fantasma del Conte, illuminato nel buio dalla torcia da sub di {A}, viene il mal di mare."
    ],
    "perde": [
     "Al buio un fantasma pirata chiede a {A} la torcia da sub per cercare un tesoro. Lo sta ancora cercando."
    ],
    "ferito": [
     "La torcia da sub lampeggia nel buio come un faro in tempesta e {A} resta col mal di mare tutta la notte."
    ],
    "male": [
     "Manca la luce: {A} segue la torcia da sub fino al laghetto del giardino, si mette a pescare e non rientra."
    ]
   }
  },
  "Riflettore da Teatro": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude: {A} accende il riflettore da teatro, fa un inchino e la paura diventa uno spettacolo.",
     "Dopo il botto del portone, il riflettore da teatro di {A} scova il fantasma del Conte che prova la parte."
    ],
    "perde": [
     "Sbatte il portone e il riflettore da teatro cade a {A}: vetro in briciole, sipario calato per sempre."
    ],
    "ferito": [
     "Il portone sbatte e {A} si abbaglia col riflettore da teatro: ora saluta l'attaccapanni come fosse la zia."
    ]
   },
   "luci": {
    "ok": [
     "La villa piomba nel buio, {A} punta il riflettore da teatro sulla bambola: lei, timida, si ferma subito.",
     "Saltano le luci, {A} punta il riflettore da teatro sul fantasma del Conte: lui recita poesie per ore, felice."
    ],
    "perde": [
     "Il fantasma del Conte, al buio, si prende il riflettore da teatro di {A} per il suo grande monologo."
    ],
    "ferito": [
     "Sotto il riflettore da teatro, unica luce, a {A} viene la paura del palco: balbetta anche per dire «ciao»."
    ],
    "male": [
     "Il riflettore da teatro si vede dalla piazza: una compagnia cerca proprio qualcuno come {A}. Si va in tournée."
    ]
   }
  },
  "Generatore con Dieci Lampade": {
   "tag": "r",
   "portone": {
    "ok": [
     "BUM, portone chiuso: {A} avvia il generatore e dieci lampade fanno dell'atrio un giorno d'estate.",
     "Sbam, il portone! Poi brum: il generatore di {A} parte e il fantasma del Conte chiede di abbassare."
    ],
    "perde": [
     "Che colpo, il portone: il generatore di {A} sussulta, sputa una nuvola nera e non riparte più."
    ],
    "ferito": [
     "Il portone sbatte, {A} accende il generatore e l'atrio balla: adesso ogni parola esce a scatti."
    ]
   },
   "luci": {
    "ok": [
     "La villa resta nera, ma {A} accende il generatore: dieci lampade, e i fantasmi scappano in soffitta offesi.",
     "Saltano le luci, {A} attacca le dieci lampade al generatore: la Contessa del quadro ne chiede una per leggere."
    ],
    "perde": [
     "A luci saltate, il fantasma della soffitta trascina via il generatore di {A} per accendere il suo frigorifero."
    ],
    "ferito": [
     "{A} inciampa al buio nei fili delle dieci lampade e si ritrova con un bernoccolo a forma di spina."
    ],
    "male": [
     "Il generatore di {A} resta a secco: il benzinaio sta tornando in paese, e ha un posto in macchina."
    ]
   }
  },
  "Lampada a Olio Sempre Accesa": {
   "tag": "",
   "portone": {
    "ok": [
     "Il vento chiude il portone e spegne tutto, tranne la lampada a olio di {A}, che non fa una piega.",
     "Il portone si chiude e fa un gran freddo: vicino alla lampada a olio di {A} viene a scaldarsi un fantasma."
    ],
    "perde": [
     "Il portone sbatte e la lampada a olio di {A} cade nel portaombrelli pieno d'acqua: spenta per sempre."
    ],
    "ferito": [
     "Il portone sbatte, {A} guarda la lampada a olio troppo da vicino e si ritrova due baffi di fumo."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente in tutta la villa, ma la lampada a olio di {A} resta accesa: si continua a giocare a carte.",
     "Quando tutto diventa nero, la lampada a olio di {A} scopre un fantasma che cerca il calzino sotto il letto."
    ],
    "perde": [
     "Approfittando del buio, la Contessa del quadro prende la lampada a olio di {A} e se la porta nella tela."
    ],
    "ferito": [
     "La lampada a olio disegna nel buio un'ombra mostruosa sul muro e a {A} viene il tic all'occhio."
    ],
    "male": [
     "Con la lampada a olio {A} esce a vedere se manca la luce anche dai vicini. A loro non manca: resta da loro."
    ]
   }
  },
  "Casco da Speleologo": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} si mette il casco da speleologo e l'atrio buio diventa una grotta da esplorare.",
     "{A} accende il casco da speleologo appena sbatte il portone e schiva per un pelo un lampadario basso."
    ],
    "perde": [
     "Il portone sbatte e il casco da speleologo vola via dalla testa di {A}: un ghiro ci ha già messo su casa."
    ],
    "ferito": [
     "Al botto del portone {A} si cala troppo il casco da speleologo e ora cammina con le orecchie piegate."
    ]
   },
   "luci": {
    "ok": [
     "Luce saltata? {A} ha il casco da speleologo e guida tutti i fantasmi in fila come in una gita.",
     "Il casco da speleologo di {A} fa luce nel buio proprio sulla bambola, che alza le mani e confessa."
    ],
    "perde": [
     "Dal buio il fantasma della soffitta prende il casco da speleologo di {A}: gli serve per il trasloco."
    ],
    "ferito": [
     "Al buio {A} si infila il casco da speleologo in fretta: c'era un ragnetto dentro, e ora si gratta senza fine."
    ],
    "male": [
     "Il contatore è nell'orto: {A} esce col casco da speleologo, illumina casa propria in fondo alla via, e ci va."
    ]
   }
  },
  "Fari di un'Auto Sportiva": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone sbatte: {A} accende i fari di un'auto sportiva dalla finestra e il fantasma si ferma sulle strisce.",
     "Il portone sbatte, ma i fari dell'auto sportiva di {A} entrano dalla finestra e mostrano la scala. ¦ Vroom."
    ],
    "perde": [
     "Il portone sbatte, scatta l'antifurto e i fari di un'auto sportiva di {A} vanno via col carro attrezzi."
    ],
    "ferito": [
     "Il portone sbatte e {A}, invece dei fari dell'auto sportiva, schiaccia il clacson: ora sente «pepè» ovunque."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci e {A} fa gli abbaglianti coi fari dell'auto sportiva: un fantasma accosta e mostra la patente.",
     "Saltano le luci, i fari dell'auto sportiva di {A} illuminano il salone, e coi fantasmi si gioca a nascondino."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte sale sull'auto sportiva di {A} e parte per il mare, fari compresi."
    ],
    "ferito": [
     "Saltano le luci, i fari dell'auto sportiva lampeggiano per ore e a {A} viene un tic all'occhio a tempo."
    ],
    "male": [
     "Saltano le luci, {A} sale in macchina per accendere i fari: sedile caldo, radio accesa, strada di casa."
    ]
   }
  },
  "Torcia dei Pompieri": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone sbatte: {A} accende la torcia dei pompieri e un fantasma lascia subito libera la scala.",
     "Il portone sbatte, {A} illumina l'angolo con la torcia dei pompieri: era il fantasma, e chiede scusa."
    ],
    "perde": [
     "Il portone si chiude di botto e la torcia dei pompieri di {A} resta fuori, in mezzo alle rose."
    ],
    "ferito": [
     "Il portone sbatte e {A} si abbaglia con la torcia dei pompieri: ora vede fiammelle ovunque e ci soffia sopra."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci: con la torcia dei pompieri {A} trova un gattino sopra l'armadio e lo fa scendere. ¦ Eroico.",
     "In mezzo al nero, {A} fa da capo squadra con la torcia dei pompieri e i fantasmi si mettono in fila ordinati."
    ],
    "perde": [
     "Al buio il fantasma del Conte trova la torcia dei pompieri di {A} e se la mette in tasca. Addio."
    ],
    "ferito": [
     "La torcia dei pompieri rimbalza dallo specchio nel buio e a {A} viene un singhiozzo a sirena."
    ],
    "male": [
     "I pompieri vedono la loro torcia alla finestra e alzano la scala: {A} scende in braccio, tra gli applausi."
    ]
   }
  },
  "Lampadario di Cristallo a Batteria": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende il lampadario di cristallo: l'atrio pare un salone da ballo.",
     "Con un botto il portone si chiude, {A} accende il lampadario di cristallo e il fantasma del Conte applaude."
    ],
    "perde": [
     "Il lampadario di cristallo di {A} non regge il colpo del portone e si sbriciola in mille gocce. ¦ Tin!"
    ],
    "ferito": [
     "Tutto trema quando si chiude il portone, e a {A} resta impigliato nei capelli un ciondolo del lampadario."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente e {A} accende il lampadario di cristallo: il fantasma del Conte passa un'ora a specchiarsi.",
     "Al buio {A} si mette il lampadario in testa: i fantasmi credono che sia tornato il re e si inchinano."
    ],
    "perde": [
     "Nell'oscurità il fantasma del Conte scambia il lampadario di cristallo di {A} per un cappello: addio."
    ],
    "ferito": [
     "{A} trascina il lampadario di cristallo per le stanze buie e ora nelle orecchie ha solo «tin tin tin»."
    ],
    "male": [
     "Il lampadario di cristallo illumina la villa, i vicini credono a una festa e portano {A} a ballare da loro."
    ]
   }
  },
  "Lampada Frontale da Alpinista": {
   "tag": "",
   "portone": {
    "ok": [
     "{A} accende la lampada frontale da alpinista e affronta le scale dell'atrio come fossero una vetta.",
     "La lampada frontale da alpinista si accende appena si chiude il portone: {A} ha le mani libere per la merenda."
    ],
    "perde": [
     "Il colpo del portone strappa l'elastico della lampada frontale di {A}, che rotola giù in cantina."
    ],
    "ferito": [
     "L'elastico della lampada frontale scatta per lo spavento e a {A} resta il segno in fronte come un timbro."
    ]
   },
   "luci": {
    "ok": [
     "Mentre la villa è nera, {A} scala la libreria con la lampada frontale e recupera i biscotti. ¦ Vetta!",
     "Con la lampada frontale accesa nel buio, {A} guarda in faccia il fantasma del Conte: lui si copre gli occhi."
    ],
    "perde": [
     "Il fantasma del Conte vuole fare l'alpinista, si prende la lampada frontale di {A} e va sul tetto."
    ],
    "ferito": [
     "La lampada frontale punta in alto nel buio, {A} la segue col naso e ora ha il torcicollo."
    ],
    "male": [
     "Al buio la lampada frontale illumina in fondo alla valle un rifugio con la polenta. {A} è già in marcia."
    ]
   }
  },
  "Proiettore del Cinema": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone sbatte, {A} accende il proiettore del cinema e il fantasma del Conte si siede: «Ssh, comincia!».",
     "Col portone che sbatte, il proiettore del cinema di {A} fa apparire un leone gigante: i fantasmi scappano."
    ],
    "perde": [
     "Il colpo del portone fa cadere il proiettore del cinema di {A}: la pellicola si srotola in cantina."
    ],
    "ferito": [
     "Il portone sbatte, {A} inciampa nel proiettore del cinema e da allora si muove al rallentatore."
    ]
   },
   "luci": {
    "ok": [
     "Salta ogni lampadina, ma il proiettore del cinema di {A} va a manovella: i mostri portano i popcorn.",
     "Nell'oscurità {A} proietta un cartone: la bambola si siede in prima fila e smette di avvicinarsi."
    ],
    "perde": [
     "Al buio la Contessa del quadro pretende un film d'amore e si porta il proiettore del cinema di {A} in tela."
    ],
    "ferito": [
     "Nella villa nera, il proiettore del cinema mostra un ragno grosso come un divano: a {A} parte il singhiozzo."
    ],
    "male": [
     "Il proiettore del cinema si è bloccato sul più bello: {A} corre in sala a vedere come va a finire."
    ]
   }
  },
  "Torcia Medievale Infuocata": {
   "tag": "r",
   "portone": {
    "ok": [
     "Che botto, il portone! Così {A} stacca la torcia medievale dal muro, l'accende e pare di stare in un castello.",
     "La torcia medievale di {A} fa luce al botto del portone e il fantasma del Conte s'inchina come a un cavaliere."
    ],
    "perde": [
     "BUM! Per il botto del portone una folata spegne la torcia medievale di {A} e il legno resta un bastone nero."
    ],
    "ferito": [
     "La torcia medievale infuocata di {A} sbuffa al botto del portone: faccia nera come un caminetto."
    ]
   },
   "luci": {
    "ok": [
     "Puf, villa spenta: {A} accende la torcia medievale e i fantasmi fanno il torneo dei cavalieri.",
     "Nella villa nera {A} alza la torcia medievale e i ragni, educati, sgombrano tutto il corridoio."
    ],
    "perde": [
     "Al buio il fantasma del Conte riconosce la torcia medievale di famiglia e se la riprende. {A} si inchina."
    ],
    "ferito": [
     "La torcia medievale scoppietta nel buio e una scintilla fa il ciuffo a {A}: ora sembra un galletto."
    ],
    "male": [
     "Al borgo aspettavano solo una torcia medievale per la sfilata: {A} apre il corteo, e la villa resta indietro."
    ]
   }
  },
  "Drone con la Luce": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} fa decollare il drone con la luce, che va avanti a controllare ogni angolo.",
     "Il portone sbatte, buio totale: il drone con la luce di {A} trova l'interruttore, e già che c'è un salame."
    ],
    "perde": [
     "Al botto del portone {A} sbaglia tasto e il drone con la luce schizza su per il camino, senza ritorno."
    ],
    "ferito": [
     "Al botto del portone il drone con la luce si infila nei capelli di {A} e lascia una pettinatura a vortice."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente e il drone con la luce di {A} insegue il fantasma del Conte su per le scale. ¦ «Niente foto!»",
     "Con la villa al buio, {A} manda in cucina il drone con la luce, che torna con un sacchetto di patatine."
    ],
    "perde": [
     "La bambola approfitta del buio, acchiappa al volo il drone con la luce di {A} e se lo tiene come canarino."
    ],
    "ferito": [
     "Senza corrente il drone con la luce ronza attorno a {A}, che da ora schiaffeggia l'aria per abitudine."
    ],
    "male": [
     "{A} rincorre nel buio il drone con la luce fuori dalla finestra, fino al paese, e va a dormire da un amico."
    ]
   }
  },
  "Lampada a Energia Solare": {
   "tag": "",
   "portone": {
    "ok": [
     "La lampada a energia solare di {A} ha fatto il pieno: nell'atrio chiuso sembra mezzogiorno di agosto.",
     "La lampada a energia solare di {A} si accende appena sbatte il portone e il gatto ci si sdraia sotto."
    ],
    "perde": [
     "La lampada a energia solare di {A} non regge il colpo del portone: pannello in due, non si accende più."
    ],
    "ferito": [
     "Il portone sbatte, {A} si abbraccia alla lampada a energia solare: guance rosse come due pomodori."
    ]
   },
   "luci": {
    "ok": [
     "La corrente salta, ma {A} non si scompone: la lampada a energia solare è ancora carica da stamattina.",
     "Il fantasma del Conte, davanti alla lampada a energia solare di {A}, si mette gli occhiali e prende il sole."
    ],
    "perde": [
     "Saltano le luci e la lampada a energia solare di {A} finisce la carica: per farla ripartire ci vuole il sole."
    ],
    "ferito": [
     "Saltano le luci e {A} si addormenta sotto la lampada a energia solare: al risveglio, abbronzatura a strisce."
    ],
    "male": [
     "{A} porta la lampada a energia solare in giardino ad aspettare il sole, e l'aspetta dormendo in una sdraio."
    ]
   }
  },
  "Spada Laser": {
   "tag": "",
   "portone": {
    "ok": [
     "Alle spalle sbatte il portone: {A} sfodera la spada laser, vzzz, e il fantasma del Conte chiede l'autografo.",
     "Buio dietro il portone chiuso: con la spada laser {A} fa strada e affetta solo l'aria. ¦ Vuuum."
    ],
    "perde": [
     "Il portone che si chiude trancia la spada laser di {A}: fuori la lama, dentro solo il manico spento."
    ],
    "ferito": [
     "Al botto del portone {A} rotea la spada laser troppo in fretta e da allora fa «vzzz» a ogni passo."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} accende la spada laser e il fantasma della soffitta accetta una sfida di scherma.",
     "Nelle stanze ormai nere la spada laser di {A} brilla blu, e la bambola si inginocchia come una scudiera."
    ],
    "perde": [
     "Saltata la luce, il fantasma del Conte chiede di provare la spada laser di {A}, e se la infila nel lenzuolo."
    ],
    "ferito": [
     "Saltano le luci, {A} impugna la spada laser al contrario e si ritrova con mezzo ciuffo in meno."
    ],
    "male": [
     "La spada laser di {A} si vede dallo spazio: un'astronave si ferma in giardino e offre un passaggio."
    ]
   }
  },
  "Torcia da Poliziotto": {
   "tag": "",
   "portone": {
    "ok": [
     "Portone chiuso, atrio nero: {A} punta la torcia da poliziotto, «Documenti!», e il fantasma li cerca.",
     "Il portone sbatte: con la torcia da poliziotto {A} scopre il colpevole, uno spiffero. Rilasciato."
    ],
    "perde": [
     "Il portone sbatte, la torcia da poliziotto rimbalza via da {A} e un ghiro la porta nel suo nido."
    ],
    "ferito": [
     "Il portone sbatte e {A} si punta in faccia la torcia da poliziotto: da allora confessa cose a chiunque."
    ]
   },
   "luci": {
    "ok": [
     "Si fulmina ogni lampadina: {A} con la torcia da poliziotto becca la bambola con le mani nel barattolo.",
     "Nelle stanze spente, {A} fa la ronda con la torcia da poliziotto e multa un fantasma per schiamazzi."
    ],
    "perde": [
     "Saltata la luce, il fantasma del Conte vuole fare il vigile e sequestra a {A} la torcia da poliziotto."
    ],
    "ferito": [
     "La torcia da poliziotto mostra nel buio a {A} un'ombra enorme: è la sua, ma i denti battono lo stesso."
    ],
    "male": [
     "Casa nera come la pece: {A} con la torcia insegue un ladro di calzini fino alla stazione e non torna."
    ]
   }
  },
  "Lampada da Astronauta": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si sigilla come un portellone: {A} accende la lampada da astronauta e parte in esplorazione.",
     "Appena si chiude il portone, {A} accende la lampada da astronauta: il fantasma del Conte crede agli alieni."
    ],
    "perde": [
     "Il portone sbatte, a {A} cade la lampada da astronauta e un ghiro se la porta nella tana per sempre."
    ],
    "ferito": [
     "Con il portone ormai chiuso, {A} infila la testa nel casco con la lampada da astronauta e ora rimbomba."
    ]
   },
   "luci": {
    "ok": [
     "Salta la luce, la lampada da astronauta di {A} fa il conto alla rovescia e i mostri scappano prima dello zero.",
     "La villa è al buio, ma la lampada da astronauta di {A} illumina la dispensa: la cena è salva."
    ],
    "perde": [
     "Approfittando del buio, il fantasma del Conte si fa prestare la lampada da astronauta di {A} e va sulla Luna."
    ],
    "ferito": [
     "Saltano le luci e {A}, con la lampada da astronauta, si vede allo specchio: pare un alieno, e batte i denti."
    ],
    "male": [
     "Senza luci in casa le stelle si vedono meglio: {A} esce con la lampada da astronauta e dorme sul prato."
    ]
   }
  },
  "Luce da Cantiere": {
   "tag": "r",
   "portone": {
    "ok": [
     "Si chiude il portone e {A} accende la luce da cantiere: tutto giallo, e il fantasma del Conte mette il casco.",
     "Il portone sbatte, la luce da cantiere di {A} lampeggia e un fantasma frena di colpo, come davanti a una buca."
    ],
    "perde": [
     "La porta si richiude così forte che la luce da cantiere di {A} si rovescia: vetro rotto, lampeggio finito."
    ],
    "ferito": [
     "La luce da cantiere suona insieme al portone e {A} da ora fa «bip bip» camminando all'indietro."
    ]
   },
   "luci": {
    "ok": [
     "Con la corrente saltata {A} piazza la luce da cantiere: i fantasmi girano al largo, «lavori in corso».",
     "La luce da cantiere di {A} buca il buio e becca la bambola che scava in salotto."
    ],
    "perde": [
     "Dal buio spunta un fantasma in gilet arancione, si riporta via la luce da cantiere di {A} e saluta."
    ],
    "ferito": [
     "La luce da cantiere lampeggia nel buio e a {A} resta il tic all'occhio a intermittenza."
    ],
    "male": [
     "Al buio {A} accende la luce da cantiere e arrivano gli operai: «Villa chiusa per lavori, tutti fuori»."
    ]
   }
  },
  "Torcia a Manovella": {
   "tag": "",
   "portone": {
    "ok": [
     "Che botto, il portone! Così {A} gira la manovella: zzz, la torcia si accende e il fantasma vuole girare lui.",
     "Sbatte il portone, ma la torcia a manovella di {A} non ha bisogno di pile: tre giri e c'è la scala."
    ],
    "perde": [
     "{A} gira la torcia a manovella come una furia per il botto del portone: la manovella si stacca e addio."
    ],
    "ferito": [
     "Chiuso il portone, {A} gira la torcia a manovella così tanto che il braccio non smette più di ruotare."
    ]
   },
   "luci": {
    "ok": [
     "Di colpo è tutto nero: {A} macina la torcia a manovella e il fantasma del Conte, contagiato, fa ginnastica.",
     "Con tutto spento, la torcia a manovella di {A} frulla e la bambola si mette a ballare al ritmo del cigolio."
    ],
    "perde": [
     "Il fantasma della soffitta, al buio, scambia la torcia a manovella di {A} per un macinino e se la tiene."
    ],
    "ferito": [
     "Saltano le luci, {A} gira la torcia a manovella per un'ora: ora ha un braccio grosso il doppio dell'altro."
    ],
    "male": [
     "Al buio {A} gira la torcia a manovella fino a non poterne più, e si addormenta: sveglia all'ora di pranzo."
    ]
   }
  },
  "Faro da Ambulanza": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} accende il faro da ambulanza e il fantasma si accosta al muro per far passare.",
     "Il portone sbatte, il faro da ambulanza di {A} gira e un fantasma tossisce: «È per me?». Si mette a letto."
    ],
    "perde": [
     "Il portone sbatte sul filo del faro da ambulanza di {A}: un lampo blu, uno scoppio, e si spegne per sempre."
    ],
    "ferito": [
     "Il portone sbatte, il faro da ambulanza di {A} si accende e la voce fa da sirena: «uiuu» a ogni frase."
    ]
   },
   "luci": {
    "ok": [
     "Black-out in villa: {A} fa girare il faro da ambulanza e i fantasmi, per rispetto, si mettono in coda.",
     "Nella villa nera, il faro da ambulanza di {A} fa discoteca blu: la bambola balla e si scorda del nascondino."
    ],
    "perde": [
     "Appena va via la luce, un fantasma con la febbre prende il faro da ambulanza di {A} e corre in ospedale."
    ],
    "ferito": [
     "Il faro da ambulanza gira nel buio e {A} gira con gli occhi: ora cammina storto come un granchio."
    ],
    "male": [
     "Un'ambulanza vera vede il faro di {A} e si ferma: «Tutto bene?». No, troppo buio: un passaggio a casa, grazie."
    ]
   }
  },
  "Fiaccola Olimpica": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} alza la fiaccola olimpica: giro dell'atrio tra gli applausi dei quadri.",
     "Con un botto il portone si chiude, {A} entra di corsa con la fiaccola olimpica e accende il camino. ¦ Oro!"
    ],
    "perde": [
     "Una ventata dal portone spegne la fiaccola olimpica di {A}, e senza cerimonia non si riaccende mai più."
    ],
    "ferito": [
     "Il colpo del portone irrigidisce {A}: il braccio con la fiaccola olimpica resta in alto e non scende più."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente e {A} corre per le stanze con la fiaccola olimpica, mentre i fantasmi fanno il tifo.",
     "Al buio resta solo la fiaccola olimpica di {A}: il fantasma del Conte si mette sull'attenti e canta l'inno."
    ],
    "perde": [
     "Manca la luce e il fantasma del Conte strappa a {A} la fiaccola olimpica: sognava di fare il tedoforo."
    ],
    "ferito": [
     "Va via la luce, {A} fa di corsa tutta la villa con la fiaccola olimpica e adesso ha il fiatone da maratona."
    ],
    "male": [
     "Saltano le luci e {A} parte di corsa con la fiaccola olimpica: salotto, portone, cancello. ¦ Oro nella fuga."
    ]
   }
  },
  "Lampada del Genio": {
   "tag": "",
   "portone": {
    "ok": [
     "{A} strofina la lampada del genio al botto del portone: un fumo luminoso rischiara l'atrio.",
     "Il genio esce dalla lampada di {A} appena il portone si chiude e tiene la luce in mano come un cameriere."
    ],
    "perde": [
     "Il portone sbatte, a {A} cade la lampada del genio e lui ne approfitta: ferie per altri mille anni."
    ],
    "ferito": [
     "{A} strofina la lampada del genio mentre sbatte il portone: esce solo uno sbuffo, e ora starnutisce."
    ]
   },
   "luci": {
    "ok": [
     "Manca la corrente, {A} chiede al genio della lampada un po' di luce e riceve anche una pizza calda.",
     "Il genio della lampada di {A} riaccende la villa e poi si siede a giocare a carte col fantasma."
    ],
    "perde": [
     "{A} usa l'ultimo desiderio per la luce: la villa si riaccende, e il genio se ne va per sempre con la lampada."
    ],
    "ferito": [
     "Saltano le luci, {A} chiede al genio una «lampada», lui capisce «barba»: ora arriva fino a terra."
    ],
    "male": [
     "Basta buio! {A} chiede al genio della lampada di tornare a casa, e il genio obbedisce subito."
    ]
   }
  },
  "Lampada da Dentista": {
   "tag": "",
   "portone": {
    "ok": [
     "Portone chiuso, atrio nero: {A} punta la lampada da dentista e il fantasma del Conte apre la bocca da solo.",
     "Il portone sbatte, {A} accende la lampada da dentista: il fantasma ha paura del trapano e scappa nel muro."
    ],
    "perde": [
     "Il portone sbatte, la lampada da dentista sfugge a {A} e si schianta: il braccio snodato non si snoda più."
    ],
    "ferito": [
     "Il portone sbatte, {A} accende la lampada da dentista e apre la bocca per abitudine: adesso non si chiude più."
    ]
   },
   "luci": {
    "ok": [
     "Al buio sotto la lampada da dentista di {A} il fantasma apre la bocca, e dentro ha i biscotti rubati.",
     "Nella casa nera la lampada da dentista di {A} mostra alla bambola un dentino: lei corre a lavarlo."
    ],
    "perde": [
     "Al buio il fantasma del Conte ha mal di dente e si porta via la lampada da dentista di {A} per curarsi."
    ],
    "ferito": [
     "Al buio il fantasma del Conte gioca al dentista con la lampada di {A}, che ora parla come dopo l'anestesia."
    ],
    "male": [
     "Con la villa al buio {A} si siede sotto la lampada da dentista, si rilassa e russa fino a colazione inoltrata."
    ]
   }
  },
  "Fari del Trattore": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} accende i fari del trattore da fuori la finestra: l'atrio pare un campo a giugno.",
     "Il portone sbatte: i fari del trattore di {A} entrano dai vetri e il fantasma del Conte alza le mani."
    ],
    "perde": [
     "Il portone sbatte, il trattore si spaventa e parte per i campi coi fari accesi: a {A} resta la chiave."
    ],
    "ferito": [
     "Il portone sbatte, {A} accende i fari del trattore dalla parte sbagliata: ora vede solo papaveri."
    ]
   },
   "luci": {
    "ok": [
     "Al buio i fari del trattore di {A} entrano dalla finestra e un gallo fantasma ci casca: canta e va a letto.",
     "Senza corrente, i fari del trattore di {A} sbucano dalla finestra e il Conte chiede se può guidare un giro."
    ],
    "perde": [
     "Con la casa spenta, il fantasma della soffitta mette in moto il trattore di {A} e va ad arare la luna."
    ],
    "ferito": [
     "I fari del trattore abbagliano {A} nel buio e per la paura spunta una ciocca bianca."
    ],
    "male": [
     "Va via la luce, {A} sale sul trattore per accendere i fari e guida fino alla fiera del paese."
    ]
   }
  },
  "Lampione Staccato dalla Strada": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} pianta il lampione in mezzo all'atrio: c'è luce come in piazza.",
     "Sbattuto il portone, il lampione di strada di {A} si accende e un fantasma ci si appoggia a chiacchierare."
    ],
    "perde": [
     "Il portone taglia in due il lampione di strada di {A}: la metà con la lampadina resta fuori per sempre."
    ],
    "ferito": [
     "Il portone sbatte e {A} si aggrappa così forte al lampione che adesso il collo pende da una parte."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, ma sotto il lampione di strada di {A} i fantasmi giocano a carte, buoni buoni.",
     "Nel buio della villa il lampione di strada di {A} attira mille falene, e la bambola scappa via."
    ],
    "perde": [
     "Due fantasmi vigili, sbucati dal buio, multano {A} e riportano in strada il lampione. ¦ Divieto di sosta."
    ],
    "ferito": [
     "A forza di fissare il lampione nel buio, a {A} l'occhio sinistro lampeggia come un semaforo."
    ],
    "male": [
     "Saltano le luci, {A} accende il lampione in salotto e alla finestra si ferma l'ultimo autobus: si sale e via."
    ]
   }
  },
  "Faro Antinebbia": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende il faro antinebbia: buca pure la polvere dell'atrio fino al fondo.",
     "Dietro il portone sbattuto c'è una nuvola di polvere, ma il faro antinebbia di {A} la taglia in due."
    ],
    "perde": [
     "Il portone si chiude sul faro antinebbia di {A} e lo incastra nel legno per sempre."
    ],
    "ferito": [
     "Il portone sbatte e {A} si abbaglia col faro antinebbia: ora saluta l'appendiabiti come un vecchio amico."
    ]
   },
   "luci": {
    "ok": [
     "Il faro antinebbia di {A} apre una strada nel buio e il fantasma del Conte ci si incammina buono buono.",
     "Con il faro antinebbia {A} trova nel buio la dentiera del fantasma, che per ringraziare canta una canzone."
    ],
    "perde": [
     "Il fantasma del Conte, che vive di nebbia, rompe per dispetto il faro antinebbia di {A} nel buio."
    ],
    "ferito": [
     "Saltano le luci, il faro antinebbia scalda l'aria umida del bagno e {A} ne esce coi capelli da pecora."
    ],
    "male": [
     "Saltano le luci, un camionista vede il faro antinebbia alla finestra e si ferma: {A} accetta il passaggio."
    ]
   }
  },
  "Telecamera che Vede al Buio": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, ma la telecamera che vede al buio di {A} scopre il fantasma, che si credeva invisibile.",
     "Dietro il portone chiuso la telecamera che vede al buio di {A} scova il fantasma che fa le linguacce. ¦ Ciak!"
    ],
    "perde": [
     "Il portone sbatte sulla telecamera che vede al buio di {A}: l'obiettivo si spacca, resta solo il nero."
    ],
    "ferito": [
     "Sbam, il portone: {A} si vede nella telecamera che vede al buio, verde come un ranocchio, e gracida."
    ]
   },
   "luci": {
    "ok": [
     "Spariscono tutte le luci e la telecamera che vede al buio di {A} trova il fantasma sotto il tappeto.",
     "La villa è tutta nera, ma {A} guarda la telecamera che vede al buio e schiva la bambola passo per passo."
    ],
    "perde": [
     "Il fantasma del Conte si rivede in canottiera, al buio, e nasconde la telecamera di {A} per sempre."
    ],
    "ferito": [
     "La telecamera che vede al buio mostra a {A} un topo che pare un orso: spunta una ciocca bianca."
    ],
    "male": [
     "Al buio {A} segue un gatto con la telecamera che vede al buio e arriva in una cuccia: ci sta comodamente."
    ]
   }
  },
  "Luci da Fotografo Professionista": {
   "tag": "",
   "portone": {
    "ok": [
     "BUM, portone chiuso: {A} accende le luci da fotografo e il fantasma del Conte si mette in posa.",
     "Il portone sbatte: {A} accende le luci da fotografo e fa il ritratto ai ragni. Ne vogliono una copia ciascuno."
    ],
    "perde": [
     "Il portone sbatte e le luci da fotografo di {A} cadono una sull'altra come birilli: non si salva niente."
    ],
    "ferito": [
     "Appena sbatte il portone, parte il lampo delle luci da fotografo e a {A} resta la faccia da foto tessera."
    ]
   },
   "luci": {
    "ok": [
     "La corrente salta, {A} accende le luci da fotografo e la Contessa del quadro vuole il suo servizio.",
     "Saltano le luci, {A} accende quelle da fotografo sulla bambola: «Sorridi e non muoverti». Obbedisce per ore."
    ],
    "perde": [
     "Al buio il fantasma del Conte si porta via le luci da fotografo di {A} per il suo calendario in lenzuolo."
    ],
    "ferito": [
     "Il lampo delle luci da fotografo nel buio lascia a {A} due pallini verdi davanti agli occhi."
    ],
    "male": [
     "In paese c'è un matrimonio senza fotografo: vedono le luci di {A} e vengono di corsa. La torta è a tre piani."
    ]
   }
  },
  "Lanterna del Vecchio Capitano": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende la lanterna del vecchio capitano: l'ottone brilla e l'atrio si scalda.",
     "Sbatte il portone, {A} alza la lanterna del vecchio capitano e il fantasma del Conte scatta sull'attenti."
    ],
    "perde": [
     "Colpa del portone che sbatte: la lanterna del vecchio capitano scivola a {A} e sparisce nella tana dei topi."
    ],
    "ferito": [
     "Il portone sbatte, la lanterna del vecchio capitano cigola e {A} si mette a parlare come un pirata."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, la lanterna del vecchio capitano dondola e {A} trova la rotta per la dispensa. ¦ Terra!",
     "Al buio il fantasma del Conte riconosce la lanterna del vecchio capitano e racconta a {A} di quando navigava."
    ],
    "perde": [
     "Saltano le luci e dal buio sbuca il vecchio capitano, fantasma: ringrazia {A} e si riprende la sua lanterna."
    ],
    "ferito": [
     "Saltano le luci e resta la lanterna del vecchio capitano, che puzza di sardine: {A} parla col naso tappato."
    ],
    "male": [
     "Al buio la lanterna del vecchio capitano dondola tanto che a {A} viene il mal di mare: serve aria, fuori."
    ]
   }
  },
  "Raggio Traente di un Disco Volante": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende il raggio traente: l'atrio si fa verde e una pantofola vola su.",
     "Il portone sbatte e {A} accende il raggio traente: tutte le chiavi della villa arrivano volando."
    ],
    "perde": [
     "Il portone sbatte e, per il botto, il raggio traente di {A} richiama il disco volante, che se lo riporta."
    ],
    "ferito": [
     "Il portone sbatte, {A} preme il tasto del raggio traente e si solleva di un metro: caduta sul sedere."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente e il raggio traente di {A} tira su il fantasma del Conte e lo parcheggia sul tetto.",
     "Saltano le luci, il raggio traente di {A} fa giorno e attira pure il vassoio dei pasticcini."
    ],
    "perde": [
     "Saltano le luci e gli alieni bussano alla finestra: rivogliono il raggio traente, e {A} lo restituisce."
    ],
    "ferito": [
     "Nel buio il raggio traente risucchia i capelli di {A} verso l'alto: ora stanno dritti come antenne."
    ],
    "male": [
     "Saltano le luci, il raggio traente aspira {A} dalla finestra: atterraggio in giardino e notte finita."
    ]
   }
  },
  "Luci della Pista d'Atterraggio": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende le luci della pista: l'atrio si riga di bianco fino alle scale.",
     "Il portone sbatte e {A} accende le luci d'atterraggio: il fantasma del Conte si allinea per atterrare."
    ],
    "perde": [
     "Il portone trancia il cavo delle luci della pista di {A}: scintille, buio e niente più lampadine."
    ],
    "ferito": [
     "Il portone sbatte, {A} accende tutte le luci della pista e le guarda: per un'ora vede solo pallini."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, le luci della pista di {A} restano accese e i fantasmi atterrano in ordine.",
     "La villa è al buio, ma le luci d'atterraggio di {A} segnano la rotta fino alla dispensa."
    ],
    "perde": [
     "Saltano le luci, un aereo vede la pista e scende: {A} strappa il cavo appena in tempo, e addio luci."
    ],
    "ferito": [
     "Saltano le luci, {A} mostra le uscite come sugli aerei, braccia di qua e di là: gomito sul comò."
    ],
    "male": [
     "Saltano le luci, un aereo atterra in giardino: {A} ha acceso la pista, e ora ha pure il posto finestrino."
    ]
   }
  },
  "Faro della Barca dei Pescatori": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende il faro della barca: l'atrio si illumina come il porto di notte.",
     "Il portone sbatte e il faro della barca di {A} scopre un fantasma che dormiva sull'appendiabiti."
    ],
    "perde": [
     "Il portone si chiude di schianto e il faro della barca di {A} va a pezzi contro lo stipite."
    ],
    "ferito": [
     "Il portone sbatte e {A} si punta il faro in faccia: ora vede puntini verdi e saluta il portaombrelli."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente e {A} fa girare il faro della barca: i fantasmi tornano in porto, in fila.",
     "La villa resta al buio, ma il faro della barca di {A} mostra la strada fino alla credenza dei biscotti."
    ],
    "perde": [
     "Saltano le luci, arriva un vecchio pescatore che cerca il suo faro da anni: {A} glielo rende. ¦ In cambio: due sarde."
    ],
    "ferito": [
     "Saltano le luci, il faro della barca gira, e {A} con lui: capogiro, e di colpo ci si siede per terra."
    ],
    "male": [
     "Saltano le luci, un peschereccio segue il faro e arriva nello stagno: {A} sale a bordo, si salpa."
    ]
   }
  },
  "Vetrata Magica che Brilla": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} tocca la vetrata magica: l'atrio si riempie di rosso, verde e oro.",
     "Il portone sbatte e la vetrata magica di {A} disegna un cavaliere di luce: il fantasma del Conte saluta."
    ],
    "perde": [
     "Il portone sbatte, la vetrata magica di {A} si crepa da cima a fondo e smette di brillare."
    ],
    "ferito": [
     "Il portone sbatte, {A} corre verso la luce e la luce è una vetrata: naso piatto, a colori."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, la vetrata magica di {A} brilla da sé e i fantasmi si fermano ad ammirare i colori.",
     "La villa è al buio, ma la vetrata di {A} fa colori vivaci e il quadro della Contessa si mette a posare."
    ],
    "perde": [
     "Saltano le luci, il cavaliere disegnato sulla vetrata di {A} scende, saluta e va via con tutti i colori."
    ],
    "ferito": [
     "Saltano le luci, nella vetrata il drago fa l'occhiolino a {A}: capelli dritti, a tre colori."
    ],
    "male": [
     "Saltano le luci, {A} apre la vetrata magica per vedere cosa c'è dietro: c'è il giardino, un piano più giù."
    ]
   }
  },
  "Lampada a Raggi X": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende la lampada a raggi X: nell'armadio si vede uno scheletro di cartone.",
     "Il portone sbatte e la lampada a raggi X di {A} mostra che dietro la tenda c'è solo un ombrello."
    ],
    "perde": [
     "Il portone sbatte, la lampada a raggi X sfugge a {A} e il vetro finisce in mille pezzi."
    ],
    "ferito": [
     "Il portone sbatte, {A} si guarda la mano con la lampada a raggi X, vede le ossicine e strilla: voce finita."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} accende la lampada a raggi X e scopre che il mostro è il gatto dei vicini.",
     "Nel buio la lampada a raggi X di {A} guarda dentro il baule: solo caramelle, che bel bottino."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte vuole una radiografia e tiene la lampada di {A}: non trova le ossa."
    ],
    "ferito": [
     "Nel buio la lampada a raggi X mostra a {A} le proprie costole: singhiozzo dallo spavento."
    ],
    "male": [
     "Saltano le luci, i raggi X mostrano a {A} le ossa che tremano: decisione presa, si va a casa."
    ]
   }
  },
  "Uovo di Drago Luminoso": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende l'uovo di drago: un bagliore arancio e l'atrio si scalda.",
     "Il portone sbatte e l'uovo di drago di {A} fa «toc»: il fantasma del Conte scappa dalla paura."
    ],
    "perde": [
     "Il portone sbatte, l'uovo di drago di {A} si apre per il botto: il draghetto saluta e vola via."
    ],
    "ferito": [
     "Il portone sbatte, {A} abbraccia l'uovo di drago, che è caldo come un forno: pigiama stirato, pancia rossa."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, l'uovo di drago di {A} brilla e i fantasmi si mettono in cerchio per scaldarsi.",
     "La villa è al buio, l'uovo di {A} fa luce e il draghetto dentro russa piano: anche la bambola si calma."
    ],
    "perde": [
     "Saltano le luci, bussa la mamma del draghetto: {A} restituisce l'uovo, con tante scuse."
    ],
    "ferito": [
     "Nel buio l'uovo di drago si apre un pochino e il piccolo starnutisce in faccia a {A}: fuliggine."
    ],
    "male": [
     "Saltano le luci, il draghetto esce dall'uovo e porta {A} in volo fino al tetto di casa."
    ]
   }
  },
  "Bracciere di Bronzo": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende il bracciere di bronzo: fiamme dorate e l'atrio sembra un tempio.",
     "Il portone sbatte e il bracciere di bronzo di {A} scalda i piedi al fantasma del Conte, che ringrazia."
    ],
    "perde": [
     "Il portone sbatte, il vento rovescia il bracciere di {A} nel secchio dell'acqua: tsss, spento."
    ],
    "ferito": [
     "Il portone sbatte e {A} soffia sul bracciere: la cenere vola e il naso diventa tutto grigio."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente e il bracciere di bronzo di {A} resta acceso: i fantasmi arrostiscono le castagne.",
     "La villa è al buio, ma il bracciere di {A} fa un bagliore rosso e la Contessa del quadro si sventola."
    ],
    "perde": [
     "Saltano le luci e il fantasma del Conte, che ha freddo da trecento anni, si porta via il bracciere di {A}."
    ],
    "ferito": [
     "Saltano le luci, {A} soffia sul bracciere e il fumo torna indietro: starnuti a raffica, tutti neri."
    ],
    "male": [
     "Saltano le luci, il bracciere di {A} fa un gran fumo: arrivano i pompieri e fanno uscire chi lo ha acceso."
    ]
   }
  },
  "Luce del Palco dei Cantanti": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende la luce del palco: un cerchio bianco, e parte un applauso. ¦ Di chi?",
     "Il portone sbatte, la luce del palco di {A} punta il fantasma del Conte che si mette a cantare."
    ],
    "perde": [
     "Il portone sbatte e la luce del palco di {A} si stacca dal soffitto: lampadina fulminata per sempre."
    ],
    "ferito": [
     "Il portone sbatte, {A} si mette sotto la luce del palco e si emoziona: voce sparita, che tremano le ginocchia."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, {A} punta la luce del palco sul fantasma: lui, timidissimo, scappa dietro le quinte.",
     "La villa è al buio e {A} accende la luce del palco: il quadro della Contessa vuole il microfono."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte ha un concerto e niente faro: ora ha quello di {A}."
    ],
    "ferito": [
     "Nel buio {A} guarda dritto il faro del palco: per un'ora vede solo un pallino bianco."
    ],
    "male": [
     "Saltano le luci, {A} canta sotto il faro e un impresario la sente dalla strada: tournée, si parte subito."
    ]
   }
  },
  "Cavallo di Giostra Illuminato": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende il cavallo di giostra: lucine a tutto spiano e la musichetta.",
     "Il portone sbatte e il cavallo di giostra di {A} si illumina: il fantasma del Conte batte le mani."
    ],
    "perde": [
     "Il portone sbatte sul cavallo di giostra di {A}: lucine rotte, musichetta stonata e buio."
    ],
    "ferito": [
     "Il portone sbatte, {A} sale sul cavallo di giostra che parte a dondolare: ora ha il mal di mare."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, il cavallo di giostra di {A} parte a girare e i fantasmi fanno la fila per un giro.",
     "Nel buio della villa il cavallo di giostra di {A} brilla come una fiera: la bambola ci sale e si calma."
    ],
    "perde": [
     "Saltano le luci, la bambola sale sul cavallo di giostra di {A} e galoppa via, lucine comprese."
    ],
    "ferito": [
     "Nel buio il cavallo di giostra parte al galoppo e {A} scende con le ginocchia a molla."
    ],
    "male": [
     "Saltano le luci, il cavallo di giostra parte con {A} in sella e galoppa fino al luna park del paese."
    ]
   }
  },
  "Lampada del Museo Egizio": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} accende la lampada del museo egizio: l'atrio pare la stanza del faraone.",
     "Il portone sbatte e la lampada del museo di {A} scopre un gatto di pietra che fa le fusa."
    ],
    "perde": [
     "Il portone sbatte, la lampada del museo di {A} va in mille cocci: per tremila anni aveva resistito."
    ],
    "ferito": [
     "Il portone sbatte, {A} resta di profilo, come nei disegni egizi: il collo non torna più dritto."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci e la lampada del museo di {A} brilla: i fantasmi seguono in fila, zitti, la visita guidata.",
     "La villa è al buio, ma la lampada egizia di {A} trova il passaggio segreto dietro il divano."
    ],
    "perde": [
     "Saltano le luci, dal buio esce il custode del museo: «Ecco dov'era». E la lampada di {A} torna in vetrina."
    ],
    "ferito": [
     "Nel buio {A} strofina la lampada egizia e ne esce un soffio di sabbia: starnuti a ripetizione."
    ],
    "male": [
     "Saltano le luci, {A} riporta la lampada al museo, per scrupolo: e lo chiudono dentro fino a mezzogiorno."
    ]
   }
  },
  "Sfera di Fulmini": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende la sfera di fulmini: scintille viola e l'atrio si vede tutto.",
     "Il portone sbatte e {A} posa la mano sulla sfera di fulmini: un fulmine indica dritto la cucina."
    ],
    "perde": [
     "Il portone sbatte, la sfera di fulmini di {A} rotola giù per le scale: all'ultimo gradino, crac."
    ],
    "ferito": [
     "Il portone sbatte e {A} tocca la sfera di fulmini nel momento sbagliato: capelli a pan di zucchero."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, la sfera di fulmini di {A} scoppietta e il fantasma del Conte fa la permanente.",
     "La villa resta al buio e la sfera di fulmini di {A} fa da lampadario: il quadro si mette in posa."
    ],
    "perde": [
     "Saltano le luci e la sfera di fulmini di {A} prova a riaccendere la villa: ci mette tutto, e si spegne."
    ],
    "ferito": [
     "Nel buio una scintilla della sfera di fulmini fa il solletico al naso di {A}: singhiozzo elettrico."
    ],
    "male": [
     "Saltano le luci, la sfera di fulmini fa lampi alle finestre: i pompieri vedono, corrono e portano fuori {A}."
    ]
   }
  },
  "Corona di Luce della Regina": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} si mette la corona di luce: si illumina tutto, e i ritratti fanno l'inchino.",
     "Il portone sbatte, la corona di luce di {A} brilla e il fantasma del Conte fa la riverenza."
    ],
    "perde": [
     "Il portone sbatte, la corona di luce di {A} vola dalla testa e si sbriciola sul pavimento."
    ],
    "ferito": [
     "Il portone sbatte e la corona di luce scende a {A} fin sulle orecchie: ora ci sente a metà."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, la corona di {A} fa luce e il fantasma del Conte chiede udienza con l'inchino.",
     "La villa è al buio, ma la corona di luce di {A} illumina il tavolo: tè a corte con la bambola."
    ],
    "perde": [
     "Saltano le luci, la Contessa del quadro riconosce la sua vecchia corona e la prende dalla testa di {A}."
    ],
    "ferito": [
     "Nel buio la corona si scalda e {A} si ritrova con un cerchio stampato sulla fronte."
    ],
    "male": [
     "Saltano le luci, sotto la finestra si ferma una carrozza: con quella corona in testa {A} non può dire di no."
    ]
   }
  },
  "Meteora in Miniatura": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} libera la meteora in miniatura: attraversa l'atrio con la coda di fuoco.",
     "Il portone sbatte e la meteora in miniatura di {A} illumina il soffitto come una notte di San Lorenzo."
    ],
    "perde": [
     "Il portone sbatte, la meteora in miniatura di {A} esce dalla finestra e torna nello spazio."
    ],
    "ferito": [
     "Il portone sbatte, {A} acchiappa la meteora a mani nude, ed è bollente: dita a mollo per un'ora."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente e la meteora di {A} gira per la stanza: il fantasma del Conte esprime un desiderio.",
     "La villa è al buio, ma la meteora in miniatura di {A} fa luce e riscalda pure il tè."
    ],
    "perde": [
     "Saltano le luci, la meteora di {A} sbaglia curva e finisce nel vaso dei fiori: tsss, spenta."
    ],
    "ferito": [
     "Nel buio la meteora ronza troppo vicina e a {A} arrostisce un po' la frangetta."
    ],
    "male": [
     "Saltano le luci, la meteora scappa dalla finestra e {A} la rincorre col naso in su, fino in paese."
    ]
   }
  },
  "Lanterna Magica dei Cinema Antichi": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} gira la manovella della lanterna magica: un cavallo galoppa sul muro.",
     "Il portone sbatte, la lanterna magica di {A} proietta un clown, e il fantasma del Conte stacca i biglietti."
    ],
    "perde": [
     "Il portone sbatte, la lanterna magica di {A} cade e le lastre di vetro finiscono in briciole."
    ],
    "ferito": [
     "Il portone sbatte e {A} si guarda nella lente della lanterna magica: l'occhio resta abbagliato."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, la lanterna magica di {A} proietta un film muto e la bambola si siede in prima fila.",
     "La villa è al buio, ma la lanterna magica di {A} mostra un mostro buffo sul muro: tutti a ridere."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte apre un cinema all'aperto con la lanterna magica di {A}."
    ],
    "ferito": [
     "Nel buio la lanterna magica proietta un ragno gigante e {A} salta sul divano: caviglia storta."
    ],
    "male": [
     "Saltano le luci, la lanterna magica proietta «FINE»: {A}, per abitudine, prende il cappotto ed esce."
    ]
   }
  },
  "Guanti che Fanno Luce": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} batte le mani: i guanti che fanno luce illuminano tutto l'atrio.",
     "Il portone sbatte e {A} agita i guanti luminosi come un vigile: si vede la scala fino in cima."
    ],
    "perde": [
     "Il portone sbatte sui guanti che fanno luce di {A}: restano incastrati lì, a salutare da fuori."
    ],
    "ferito": [
     "Il portone sbatte, {A} si copre gli occhi per la paura, ma coi guanti accesi: vede solo macchie gialle."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente e i guanti luminosi di {A} fanno le ombre cinesi: il fantasma del Conte applaude.",
     "La villa è al buio, ma coi guanti che fanno luce {A} fruga nel frigo e trova la torta."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte chiede i guanti a {A} per la festa e non li riporta più."
    ],
    "ferito": [
     "Saltano le luci, i guanti di {A} fanno sul muro l'ombra di un mostro: capelli dritti, per colpa propria."
    ],
    "male": [
     "Saltano le luci, {A} agita i guanti dalla finestra e un taxi di passaggio si ferma: si sale."
    ]
   }
  },
  "Insegna Gigante della Farmacia": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende l'insegna della farmacia: lampi verdi fino al soffitto.",
     "Il portone sbatte, l'insegna di {A} lampeggia verde e il fantasma del Conte chiede lo sciroppo."
    ],
    "perde": [
     "Il portone sbatte, l'insegna gigante di {A} si stacca dalla catena e si rompe in due."
    ],
    "ferito": [
     "Il portone sbatte, l'insegna della farmacia lampeggia, e adesso anche l'occhio di {A}, a tempo."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, l'insegna di {A} resta accesa: i fantasmi si mettono in fila col numerino. ¦ Tutti pallidi.",
     "La villa è al buio, ma l'insegna della farmacia di {A} fa un verde così forte che la bambola chiude gli occhi."
    ],
    "perde": [
     "Saltano le luci, arriva il farmacista del paese: senza insegna non lo trova nessuno, e {A} la restituisce."
    ],
    "ferito": [
     "Saltano le luci, l'insegna fa verde, buio, verde, buio: a {A} viene il mal di mare."
    ],
    "male": [
     "Saltano le luci, sotto l'insegna si forma la fila: {A} è di turno, in strada, fino a mezzogiorno."
    ]
   }
  },
  "Torcia Subacquea del Sommergibile": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende la torcia del sommergibile: un fascio blu che buca ogni angolo.",
     "Il portone sbatte e la torcia subacquea di {A} scopre un fantasma che nuota nell'acquario."
    ],
    "perde": [
     "Il portone si chiude, la torcia del sommergibile rotola in cantina e {A} non la recupera più."
    ],
    "ferito": [
     "Il portone sbatte e {A} lascia cadere sul piede la torcia del sommergibile: pesa come un'ancora."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente: la torcia del sommergibile di {A} fa sembrare la villa un fondale, fantasmi a mollo.",
     "Nel buio la torcia subacquea di {A} fa un fascio così lungo che si trova pure il gatto perso."
    ],
    "perde": [
     "Saltano le luci, un fantasma marinaio chiede in prestito la torcia di {A}: è salpato, con la torcia."
    ],
    "ferito": [
     "Nel buio la torcia subacquea illumina il soffitto così forte che a {A} restano due cerchi agli occhi."
    ],
    "male": [
     "Saltano le luci, {A} prova la torcia subacquea dove funziona meglio: nel laghetto. Il portone si chiude."
    ]
   }
  },
  "Torcia del Telefono": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende la torcia del telefono: piccola, ma trova il corrimano.",
     "Con la torcia del telefono {A} legge il cartello nell'atrio appena chiuso: «Cucina di là»."
    ],
    "perde": [
     "Il portone sbatte e il telefono di {A} finisce nel vaso dei fiori pieno d'acqua: torcia spenta per sempre."
    ],
    "ferito": [
     "Al botto del portone {A} si punta la torcia del telefono in un occhio e ora fa l'occhiolino a chiunque."
    ]
   },
   "luci": {
    "ok": [
     "Manca la luce? {A} accende la torcia del telefono e con l'altra mano scatta un selfie col fantasma.",
     "La torcia del telefono di {A} scova nel buio il fantasma del Conte che si mette i bigodini."
    ],
    "perde": [
     "Saltano le luci, {A} accende la torcia del telefono: «batteria finita», e il caricatore è rimasto a casa."
    ],
    "ferito": [
     "Saltano le luci e, con la torcia accesa, il telefono squilla in mano a {A}: da allora parla in falsetto."
    ],
    "male": [
     "Al buio sul telefono di {A} chiama la mamma: «La cena è pronta». Certe cose vengono prima dei fantasmi."
    ]
   }
  },
  "Candelabro a Cinque Bracci": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} accende il candelabro a cinque bracci e il fantasma del Conte apparecchia per cena.",
     "Sbatte il portone, quattro candele si spengono, ma la quinta del candelabro di {A} regge e fa strada."
    ],
    "perde": [
     "Il portone sbatte, il candelabro a cinque bracci di {A} rotola giù in cantina e finisce in una botte di aceto."
    ],
    "ferito": [
     "Il portone sbatte, {A} alza di scatto il candelabro a cinque bracci e si ritrova un cappellino di cera."
    ]
   },
   "luci": {
    "ok": [
     "Va via la luce e {A} gira col candelabro a cinque bracci: il fantasma del Conte suona il pianoforte.",
     "Tutto nero? Col candelabro a cinque bracci {A} trova il barattolo dei cetrioli e fa merenda."
    ],
    "perde": [
     "La Contessa del quadro, al buio, dice che il candelabro è di famiglia e lo sfila di mano a {A}."
    ],
    "ferito": [
     "Saltano le luci e il fumo del candelabro a cinque bracci finisce nel naso di {A}: starnuti fino al mattino."
    ],
    "male": [
     "Saltano le luci, il candelabro di {A} è così romantico che arriva un violinista: li invitano a un matrimonio."
    ]
   }
  },
  "Abat-jour della Nonna": {
   "tag": "",
   "portone": {
    "ok": [
     "Si chiude il portone, {A} accende l'abat-jour della nonna: l'atrio diventa un salotto della domenica.",
     "Il portone sbatte, {A} accende l'abat-jour della nonna: il fantasma si toglie le scarpe ed entra piano."
    ],
    "perde": [
     "Sbatte il portone e il paralume dell'abat-jour della nonna di {A} rotola giù in cantina per sempre."
    ],
    "ferito": [
     "Il portone sbatte e il paralume dell'abat-jour finisce in testa a {A}: ora ha i capelli a frangia di pizzo."
    ]
   },
   "luci": {
    "ok": [
     "Che buio, di colpo! Ma l'abat-jour della nonna resta acceso e {A} fa la calza con la Contessa del quadro.",
     "Nel buio, sotto l'abat-jour della nonna, la bambola si siede sulle ginocchia di {A} e si fa fare le trecce."
    ],
    "perde": [
     "A luci saltate, il fantasma del Conte vuole leggere il giornale e si porta via l'abat-jour della nonna di {A}."
    ],
    "ferito": [
     "Saltano le luci, {A} si addormenta sull'abat-jour della nonna: adesso ha il ricamo stampato sulla guancia."
    ],
    "male": [
     "Che buio in villa! Così {A} va dalla nonna a chiedere una lampadina nuova e ci resta a dormire."
    ]
   }
  },
  "Luci dell'Albero di Natale": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende le luci dell'albero di Natale: l'atrio si fa allegro come a dicembre.",
     "Che spavento il portone! Ma {A} accende le luci dell'albero di Natale e il fantasma del Conte cerca i regali."
    ],
    "perde": [
     "Il portone si chiude sul filo delle luci dell'albero di Natale: {A} tira, tira e le strappa per sempre."
    ],
    "ferito": [
     "Il portone sbatte e {A} si arrotola nelle luci dell'albero di Natale: adesso cammina a saltelli."
    ]
   },
   "luci": {
    "ok": [
     "La villa resta al buio, ma le luci dell'albero di Natale di {A} vanno a pile: tutti cantano lì sotto.",
     "Tutto nero? {A} avvolge il fantasma del Conte nelle luci dell'albero di Natale e lui resta in posa. ¦ Una star."
    ],
    "perde": [
     "La bambola sbuca dal buio, si mette al collo le luci dell'albero di Natale di {A} e se le porta via."
    ],
    "ferito": [
     "Le luci dell'albero di Natale lampeggiano a raffica nell'oscurità e a {A} parte l'occhiolino a ritmo."
    ],
    "male": [
     "Al buio il vicino vede le luci dell'albero di Natale di {A} e lancia l'invito al cenone: da lui c'è l'arrosto."
    ]
   }
  },
  "Lucciole in un Barattolo": {
   "tag": "",
   "portone": {
    "ok": [
     "Si chiude il portone, ma le lucciole nel barattolo di {A} si accendono tutte insieme: atrio da fiaba.",
     "Il portone sbatte, {A} alza il barattolo di lucciole e il fantasma del Conte smette di ululare: «Che carine»."
    ],
    "perde": [
     "Al colpo del portone salta il coperchio e le lucciole di {A} scappano dalla finestra a fare la loro vita."
    ],
    "ferito": [
     "Spaventate dal portone, le lucciole nel barattolo ronzano e a {A} viene un gran prurito al naso."
    ]
   },
   "luci": {
    "ok": [
     "{A} libera una lucciola dal barattolo: fa strada nel buio fino ai biscotti e poi torna a casa.",
     "Il fantasma del Conte trova nel buio le lucciole di {A} e, per non disturbarle, smette di ululare."
    ],
    "perde": [
     "Le lucciole di {A} si innamorano di quelle del giardino e volano via tutte insieme nel buio."
    ],
    "ferito": [
     "Le lucciole nel barattolo lampeggiano al buio e {A}, a furia di contarle, ha la testa che gira."
    ],
    "male": [
     "Al buio le lucciole hanno sonno e {A} le riaccompagna nel prato: si sdraia un attimo, ed è mezzogiorno."
    ]
   }
  },
  "Lampada con le Bolle Colorate": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone sbatte, {A} accende la lampada con le bolle colorate e il fantasma si incanta: «Blop».",
     "Con il portone ormai chiuso, la lampada con le bolle colorate di {A} tinge l'atrio di arancione e viola."
    ],
    "perde": [
     "Il portone sbatte, la lampada con le bolle colorate di {A} si rovescia: le bolle vanno in giro da sole."
    ],
    "ferito": [
     "Col portone che si chiude, {A} agita la lampada con le bolle colorate e da allora ondeggia come una bolla."
    ]
   },
   "luci": {
    "ok": [
     "La corrente salta, ma le bolle colorate di {A} restano accese: il fantasma del Conte si addormenta.",
     "Saltano le luci e la bambola fissa le bolle colorate della lampada di {A}: non muove più un passo."
    ],
    "perde": [
     "Il fantasma della soffitta, al buio, beve la lampada con le bolle colorate di {A} come una gassosa."
    ],
    "ferito": [
     "Nel nero totale {A} fissa la lampada con le bolle colorate e adesso fa «blop» a ogni parola."
    ],
    "male": [
     "Saltano le luci, {A} fissa le bolle colorate della lampada, su e giù, su e giù… e dorme fino a mezzogiorno."
    ]
   }
  },
  "Insegna al Neon del Bar": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone sbatte: {A} accende l'insegna al neon e il fantasma del Conte ordina un cappuccino, per favore.",
     "Sbatte il portone, l'insegna al neon del bar di {A} fa «APERTO» e i fantasmi si mettono al banco."
    ],
    "perde": [
     "Il portone sbatte, l'insegna al neon del bar cade a {A}: una B di qua, una R di là. ¦ La A non si trova."
    ],
    "ferito": [
     "Quando il portone sbatte, {A} tocca il neon dell'insegna del bar e i capelli si drizzano come spaghetti."
    ]
   },
   "luci": {
    "ok": [
     "Le lampadine fanno pof, l'insegna al neon del bar di {A} resta rosa e si fa colazione alle tre.",
     "Nel buio l'insegna di {A} lampeggia «BAR», la bambola ordina una cioccolata e si scorda di avvicinarsi."
    ],
    "perde": [
     "Al buio il fantasma della soffitta apre un bar lassù e si porta l'insegna al neon di {A}."
    ],
    "ferito": [
     "Il neon ronza nel buio e {A} comincia a parlare come un barista: «Cosa le do?» a tutti."
    ],
    "male": [
     "L'insegna al neon era del bar di fronte: {A} la riporta, e il barista offre colazione e brandina."
    ]
   }
  },
  "Palla da Discoteca": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} accende la palla da discoteca e il fantasma del Conte balla il liscio tra i pallini.",
     "Il portone sbatte: la palla da discoteca di {A} scopre un fantasma che prova i passi dietro la tenda."
    ],
    "perde": [
     "Il portone sbatte, la palla da discoteca salta dalle mani di {A} e va in mille specchietti."
    ],
    "ferito": [
     "{A} fissa troppo la palla da discoteca mentre il portone si chiude: ora vede pallini su ogni muro."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} accende la palla da discoteca e i fantasmi scambiano la paura per un sabato sera.",
     "Al buio, sotto la palla da discoteca di {A}, la bambola fa la mossa del robot e smette di avanzare."
    ],
    "perde": [
     "Il fantasma del Conte approfitta del buio e porta la palla da discoteca di {A} alla sua festa in soffitta."
    ],
    "ferito": [
     "Con la villa al buio parte la palla da discoteca, {A} balla dalla paura e ora cammina a passo di danza."
    ],
    "male": [
     "Al buio un pullman vede la palla da discoteca di {A} e si ferma: vanno a ballare, c'è un posto libero."
    ]
   }
  },
  "Lanterna Cinese": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende la lanterna cinese: l'atrio si tinge di rosso, che eleganza.",
     "La lanterna cinese di {A} dondola appena sbatte il portone e il fantasma del Conte fa un inchino."
    ],
    "perde": [
     "Il portone sbatte e la lanterna cinese di {A} si strappa: resta solo un brandello di carta rossa."
    ],
    "ferito": [
     "Il portone sbatte e {A} finisce con la testa nella lanterna cinese: ora la voce rimbomba come in un tamburo."
    ]
   },
   "luci": {
    "ok": [
     "Al buio {A} alza la lanterna cinese e i fantasmi, in fila, fanno il drago per il salotto.",
     "La lanterna cinese di {A} illumina il buio e la Contessa del quadro chiede il nome del negozio."
    ],
    "perde": [
     "La lanterna cinese di {A} prende il volo nel buio, esce dal camino e va a fare la turista."
    ],
    "ferito": [
     "Al buio {A} soffia sulla lanterna cinese per ravvivarla e la polvere del soffitto cade tutta sulla testa."
    ],
    "male": [
     "La lanterna cinese vola fuori dalla finestra e {A} la segue fino alla festa dei vicini: c'è anche il karaoke."
    ]
   }
  },
  "Scatola di Fiammiferi Lunghi": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude: {A} sfrega un fiammifero lungo, poi un altro, e accende tutte le candele dell'atrio.",
     "Col portone che sbatte, {A} apre la scatola di fiammiferi lunghi e accende il camino senza bruciarsi le dita."
    ],
    "perde": [
     "Il portone fa volare la scatola di fiammiferi lunghi di {A}: tutti a terra, nella pozzanghera dell'atrio."
    ],
    "ferito": [
     "Il portone sbatte, {A} accende un fiammifero lungo troppo vicino al viso: ora ha un sopracciglio solo."
    ]
   },
   "luci": {
    "ok": [
     "Va via la luce, {A} accende un fiammifero lungo e sorprende la Contessa del quadro che sbadiglia.",
     "Saltano le luci, {A} fa il gioco dei fiammiferi lunghi col fantasma: «Spostane due». È ancora lì che pensa."
    ],
    "perde": [
     "Al buio il fantasma del Conte prende la scatola di fiammiferi lunghi di {A} per accendere la pipa a bolle."
    ],
    "ferito": [
     "Con le luci saltate, un fiammifero lungo si spegne sotto il naso di {A}, che ora ha i baffi neri da pirata."
    ],
    "male": [
     "I fiammiferi lunghi finiscono e {A} va a comprarne altri: in negozio c'è una poltrona in offerta. Comodissima."
    ]
   }
  },
  "Faro della Bicicletta": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone sbatte, {A} pedala sul posto e il faro della bicicletta illumina tutta la scala.",
     "Sbam: col faro della bicicletta e il campanello, drin, {A} fa scansare il fantasma del Conte."
    ],
    "perde": [
     "Che colpo, il portone: il faro della bicicletta di {A} si stacca e va a rotolare nella botola."
    ],
    "ferito": [
     "Il portone sbatte, {A} pedala all'impazzata per fare luce: ora le gambe mulinano anche sul divano."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} gira per i corridoi in bici col faro acceso e i fantasmi fanno il tifo da tappa.",
     "Senza corrente, il faro della bicicletta di {A} sorprende la Contessa del quadro in bigodini, che si nasconde."
    ],
    "perde": [
     "Saltata la luce, il fantasma del Conte prende la bici di {A}, faro compreso, e scende le scale per sempre."
    ],
    "ferito": [
     "{A} pedala al buio per non far spegnere il faro e adesso ha il fiatone e le guance viola."
    ],
    "male": [
     "La villa resta al buio: {A} inforca la bici col faro, imbocca la discesa e si ritrova sotto casa."
    ]
   }
  },
  "Torcia a Pila": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, clic: la torcia a pila di {A} si accende e trova la strada per il divano.",
     "{A} si punta sotto il mento la torcia a pila, proprio mentre il portone sbatte: il fantasma del Conte scappa."
    ],
    "perde": [
     "Il portone sbatte, la torcia a pila di {A} cade, si apre e le pile rotolano sotto il pavimento per sempre."
    ],
    "ferito": [
     "Il portone sbatte mentre {A} tiene la torcia a pila tra i denti: da allora parla fischiando."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente e con la torcia a pila {A} fa le ombre cinesi: la Contessa del quadro applaude.",
     "Qualcuno fruga nel buio: la torcia a pila di {A} sorprende la bambola nella borsa delle merende. ¦ Beccata."
    ],
    "perde": [
     "Al buio {A} punta la torcia a pila negli occhi al fantasma del Conte, che la prende e la butta dalla finestra."
    ],
    "ferito": [
     "La torcia a pila fa acceso e spento per conto suo nel buio, e a {A} battono i denti allo stesso ritmo."
    ],
    "male": [
     "Saltano le luci e {A} esce a comprare le pile di scorta: passa davanti a casa, vede il letto, e buonanotte."
    ]
   }
  },
  "Frigorifero Portatile con la Luce": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} apre il frigorifero portatile: la lucina trova la strada e pure uno yogurt.",
     "Appena sbatte il portone la luce del frigorifero portatile di {A} si accende, e l'ansia passa con una merenda."
    ],
    "perde": [
     "Il portone sbatte sul frigorifero portatile di {A}: sportello piegato e lucina rotta per sempre."
    ],
    "ferito": [
     "{A} si spaventa col portone, ficca il viso nel frigorifero portatile e ora batte i denti."
    ]
   },
   "luci": {
    "ok": [
     "La cucina è nera, ma {A} apre il frigorifero portatile: luce e salame per tutti, fantasmi compresi.",
     "Al buio il fantasma del Conte vede il frigorifero acceso di {A}, prende un budino e ringrazia col cucchiaino."
    ],
    "perde": [
     "Al buio un fantasma goloso svuota il frigorifero portatile di {A}, poi se lo porta via per fare il bis."
    ],
    "ferito": [
     "Per farsi luce, {A} tiene aperto il frigorifero portatile tutta la notte e ora parla col raffreddore."
    ],
    "male": [
     "Saltano le luci e nel frigorifero portatile c'è solo un limone: {A} esce in cerca di una pizzeria aperta."
    ]
   }
  },
  "Lampada da Scrivania": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone sbatte: {A} gira la lampada da scrivania come un periscopio e scopre il colpevole, uno spiffero.",
     "Sbam, il portone! La lampada da scrivania di {A} fa il terzo grado al fantasma, che confessa subito."
    ],
    "perde": [
     "Sbam, il portone, e la lampada da scrivania di {A} perde il collo: la testa rotola sotto un mobile."
    ],
    "ferito": [
     "Il portone sbatte, {A} si piega sotto la lampada da scrivania e adesso cammina col collo tutto in avanti."
    ]
   },
   "luci": {
    "ok": [
     "Puf, villa spenta: {A} accende la lampada da scrivania a pile, fa i compiti e il fantasma corregge.",
     "Nella villa nera, {A} dirige la lampada da scrivania sul fantasma: «Nome e cognome?». Il fantasma scappa."
    ],
    "perde": [
     "Il fantasma del Conte, al buio, si porta la lampada da scrivania di {A} in soffitta per le parole crociate."
    ],
    "ferito": [
     "Saltano le luci, {A} si mette a studiare sotto la lampada da scrivania: ora ha due occhiaie da esame."
    ],
    "male": [
     "Casa nera come la pece: {A} si siede alla scrivania con la lampada e dorme fino all'ora di pranzo."
    ]
   }
  },
  "Laser per Presentazioni": {
   "tag": "",
   "portone": {
    "ok": [
     "Che botto, il portone! Così {A} accende il laser per presentazioni e il gatto della villa insegue il puntino.",
     "Sbam! Col laser per presentazioni {A} spiega al fantasma, con un grafico, che gli spaventi sono in calo."
    ],
    "perde": [
     "Il portone sbatte, a {A} cade il laser per presentazioni e il gatto lo porta sotto l'armadio per sempre."
    ],
    "ferito": [
     "Il portone sbatte, {A} agita il laser per presentazioni e da allora dice solo «passiamo alla prossima»."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, {A} muove il puntino del laser sul pavimento: la bambola ci salta dietro tutta la notte.",
     "Tra le ombre, {A} punta il laser per presentazioni sul fantasma: «Prossima slide». Il fantasma sbadiglia."
    ],
    "perde": [
     "Appena va via la luce, il fantasma del Conte prende il laser di {A} per fare il professore e sale in soffitta."
    ],
    "ferito": [
     "Il puntino del laser rimbalza nel buio, {A} lo insegue con lo sguardo e ora vede sempre pallini rossi."
    ],
    "male": [
     "Saltano le luci, {A} accende il laser per presentazioni e si ricorda della riunione alle otto: via di corsa."
    ]
   }
  },
  "Fuochi d'Artificio da Giardino": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende i fuochi d'artificio da giardino: l'atrio si riempie di verde e oro.",
     "Il fantasma del Conte, dopo il botto del portone, vede la fontana di fuochi d'artificio di {A} e vuole il bis."
    ],
    "perde": [
     "Il portone sbatte e {A}, per lo spavento, accende tutti i fuochi d'artificio insieme: bellissimi, e finiti."
    ],
    "ferito": [
     "I fuochi d'artificio di {A} partono insieme al botto del portone: ora ci sente solo da un orecchio."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, i fuochi d'artificio di {A} fischiano in salone e i mostri corrono a tapparsi le orecchie.",
     "Al buio i fuochi d'artificio di {A} disegnano un cuore e la Contessa del quadro si asciuga una lacrima."
    ],
    "perde": [
     "Il fantasma del Conte, al buio, versa la tisana sui fuochi d'artificio di {A}: ormai fanno solo puzza."
    ],
    "ferito": [
     "Saltano le luci, {A} accende un fuoco d'artificio in salotto e adesso ha i capelli pettinati all'insù."
    ],
    "male": [
     "Al buio {A} esce ad accendere i fuochi d'artificio: arriva mezzo paese, e finisce in una festa sul prato."
    ]
   }
  },
  "Zucca di Halloween Accesa": {
   "tag": "",
   "portone": {
    "ok": [
     "{A} accende la zucca di Halloween al botto del portone e il fantasma del Conte la prende per un parente.",
     "La zucca di Halloween di {A} sorride nel buio appena sbatte il portone, e i quadri le ridono dietro."
    ],
    "perde": [
     "Il portone sbatte, a {A} cade la zucca di Halloween e si spiaccica: ormai è solo un buon risotto."
    ],
    "ferito": [
     "Il portone sbatte e {A} infila la testa nella zucca di Halloween: è uscita, ma il profumo di minestrone no."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci e la zucca di Halloween di {A} fa una faccia così brutta che i fantasmi girano al largo.",
     "La zucca accesa di {A} fa un'ombra buffa nel buio, e il fantasma del Conte scoppia a ridere."
    ],
    "perde": [
     "Saltano le luci e il fantasma del Conte adotta la zucca di Halloween di {A}: le ha già preparato la cameretta."
    ],
    "ferito": [
     "Saltano le luci, {A} soffia sulla zucca di Halloween per ravvivarla e si ritrova il naso tutto nero."
    ],
    "male": [
     "La zucca di Halloween si spegne e {A} va a chiedere un fiammifero alla vicina, che stava sfornando una torta."
    ]
   }
  },
  "Lampada Abbronzante": {
   "tag": "",
   "portone": {
    "ok": [
     "Che botto, il portone! Così {A} accende la lampada abbronzante e il fantasma del Conte chiede la crema solare.",
     "Si chiude il portone e la villa si fa gelida: con la lampada abbronzante {A} apre una spiaggia nell'atrio."
    ],
    "perde": [
     "Il portone sbatte e la lampada abbronzante di {A} fa un lampo, puzza di toast e non si accende più."
    ],
    "ferito": [
     "Al botto del portone {A} si addormenta un attimo sotto la lampada abbronzante: naso rosso come un peperone."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le lampadine di casa e {A} accende la lampada abbronzante: la bambola si mette gli occhialini.",
     "Senza corrente, la lampada abbronzante di {A} trova il fantasma sotto il lenzuolo, bianco come il latte. ¦ Vergogna."
    ],
    "perde": [
     "Al buio il fantasma del Conte vuole diventare marroncino e si porta in soffitta la lampada abbronzante di {A}."
    ],
    "ferito": [
     "Con la lampada abbronzante come unica luce, a {A} restano i segni bianchi degli occhialini."
    ],
    "male": [
     "Saltano le luci, {A} si stende sotto la lampada abbronzante, si crede in ferie e dorme fino all'ora di pranzo."
    ]
   }
  },
  "Candele Profumate alla Vaniglia": {
   "tag": "",
   "portone": {
    "ok": [
     "Portone chiuso, atrio nero: {A} accende le candele alla vaniglia e l'atrio sa di pasticceria. ¦ Gnam.",
     "Sbam! Al profumo delle candele alla vaniglia di {A} il fantasma del Conte chiede se ci sono i biscotti."
    ],
    "perde": [
     "Il portone sbatte e le candele alla vaniglia di {A} finiscono una dopo l'altra nel tombino."
    ],
    "ferito": [
     "BUM, il portone, e {A} annusa troppo da vicino le candele alla vaniglia e starnutisce senza sosta."
    ]
   },
   "luci": {
    "ok": [
     "Va via la luce: {A} accende le candele alla vaniglia e la bambola si addormenta col profumo.",
     "Al buio {A} accende le candele alla vaniglia e la Contessa del quadro smette di sbuffare: «Finalmente»."
    ],
    "perde": [
     "A luci saltate, il fantasma della soffitta scambia le candele alla vaniglia di {A} per budini e le porta su."
    ],
    "ferito": [
     "Senza una lampadina, la cera delle candele alla vaniglia cola e {A} ha un baffo bianco che profuma."
    ],
    "male": [
     "Il profumo di vaniglia mette fame a {A}: la pasticceria in piazza sforna i cornetti, addio villa."
    ]
   }
  },
  "Lampada da Acquario": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende la lampada da acquario: l'atrio diventa blu e calmo come il mare.",
     "Il portone sbatte: la lampada da acquario di {A} fa le onde sui muri, e un fantasma si mette le pinne."
    ],
    "perde": [
     "Il portone sbatte, {A} perde la presa e la lampada da acquario va in frantumi: addio onde blu."
    ],
    "ferito": [
     "{A} stringe la lampada da acquario per lo spavento del portone e per tutta la sera dice solo «blub»."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, la lampada da acquario di {A} fa ondeggiare i muri e ai fantasmi viene il mal di mare.",
     "Al buio, nella luce blu della lampada da acquario di {A}, la bambola si mette a nuotare sul tappeto."
    ],
    "perde": [
     "La Contessa del quadro, col favore del buio, prende la lampada da acquario di {A} per il suo pesce finto."
    ],
    "ferito": [
     "La lampada da acquario gorgoglia nel silenzio buio e a {A} vengono le guance da pesce palla."
    ],
    "male": [
     "La villa resta al buio, {A} fissa la lampada da acquario, si rilassa troppo e dorme fino a mezzogiorno."
    ]
   }
  },
  "Semaforo": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende il semaforo: atrio verde, i fantasmi attraversano sulle strisce.",
     "Il semaforo di {A} scatta sul rosso appena sbatte il portone, e il fantasma del Conte si ferma a aspettare."
    ],
    "perde": [
     "Il portone sbatte contro il semaforo di {A}: vetri colorati ovunque e nessuna luce mai più."
    ],
    "ferito": [
     "Il semaforo suona il cicalino al botto del portone e {A} da ora si ferma a ogni porta."
    ]
   },
   "luci": {
    "ok": [
     "Il semaforo di {A} va per conto suo nel buio: quando è rosso i fantasmi si mettono in fila.",
     "Giallo! Il semaforo di {A} lampeggia nel buio e la bambola, prudente, rallenta fino a fermarsi."
    ],
    "perde": [
     "Due fantasmi vigili, sbucati dal buio, si riportano il semaforo di {A} al suo incrocio."
    ],
    "ferito": [
     "Saltano le luci, il semaforo lampeggia giallo e {A} comincia a parlare al rallentatore."
    ],
    "male": [
     "Saltano le luci, il semaforo di {A} diventa verde proprio verso il portone. ¦ Il codice è codice."
    ]
   }
  },
  "Torta con Trenta Candeline": {
   "tag": "",
   "portone": {
    "ok": [
     "Portone chiuso, atrio nero: {A} accende le trenta candeline della torta e tutti i fantasmi cantano «auguri».",
     "Sbatte il portone, ma con la torta a trenta candeline {A} vede anche i ragni e offre una fetta."
    ],
    "perde": [
     "Il portone sbatte, la torta con trenta candeline finisce in faccia a {A}: buona, ma ormai è finita."
    ],
    "ferito": [
     "Quando il portone sbatte, {A} soffia tutte le trenta candeline insieme e resta senza fiato per un'ora."
    ]
   },
   "luci": {
    "ok": [
     "Si fulmina ogni lampadina e il Conte vede la torta con trenta candeline di {A}: crede sia per lui.",
     "Tra le ombre, la bambola vede la torta con trenta candeline di {A}, si siede e aspetta il suo pezzo, zitta."
    ],
    "perde": [
     "Saltata la luce, il fantasma della soffitta si porta di sopra la torta di {A} e si sente solo masticare."
    ],
    "ferito": [
     "Saltano le luci, {A} soffia sulle trenta candeline della torta: adesso ha la panna fin dentro le orecchie."
    ],
    "male": [
     "Saltano le luci e {A} mangia tutta la torta con trenta candeline: dorme come un ghiro fino a mezzogiorno."
    ]
   }
  },
  "Televisore Portatile": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} accende il televisore portatile e il fantasma del Conte si siede per il quiz.",
     "Sbam! Lo schermo del televisore portatile illumina l'atrio: {A} e due fantasmi guardano la partita."
    ],
    "perde": [
     "Il portone sbatte sul televisore portatile di {A}: schermo a ragnatela, e niente più programmi."
    ],
    "ferito": [
     "Il televisore di {A} urla la sigla sul botto del portone, e la sigla resta in testa per ore."
    ]
   },
   "luci": {
    "ok": [
     "Puf, villa spenta: il televisore portatile di {A} manda una telenovela e la Contessa del quadro piange.",
     "In mezzo al nero, il televisore di {A} dà le previsioni del tempo: il fantasma prende l'ombrello ed esce."
    ],
    "perde": [
     "Al buio il fantasma del Conte si porta in soffitta il televisore di {A}: c'è il festival, e non invita."
    ],
    "ferito": [
     "Saltano le luci, il televisore portatile fa le righe e a {A} viene un tic: ogni tre parole cambia canale."
    ],
    "male": [
     "Niente più corrente: {A} cerca il segnale col televisore portatile, arriva al bar e lì si ferma."
    ]
   }
  },
  "Tablet al Massimo della Luce": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} spara il tablet al massimo della luce e l'atrio pare un negozio di lampadine.",
     "Il fantasma del Conte, ripreso dal tablet acceso di {A}, smette di ululare e si sistema il lenzuolo."
    ],
    "perde": [
     "Il portone si chiude proprio sul tablet di {A}: metà dentro, metà fuori, nessuna delle due accesa."
    ],
    "ferito": [
     "Il portone sbatte e {A} accende il tablet a un palmo dal naso: ora strizza gli occhi come una talpa."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci e {A} mostra al fantasma del Conte un video di gattini sul tablet: ne chiede altri dodici.",
     "Qualcosa si muove nel buio, {A} videochiama la mamma col tablet: la mamma strilla e la bambola scappa."
    ],
    "perde": [
     "Proprio al buio il tablet di {A} annuncia «batteria all'uno per cento», saluta e non si riaccende più."
    ],
    "ferito": [
     "Va via la luce, il tablet suona un allarme assurdo e a {A} viene il singhiozzo."
    ],
    "male": [
     "Al buio pure il wifi: {A} esce col tablet a cercarlo, lo trova al bar in piazza e ci resta fino a mezzogiorno."
    ]
   }
  },
  "Mappamondo Luminoso": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende il mappamondo luminoso: l'atrio si illumina di azzurro.",
     "Il portone sbatte, {A} accende il mappamondo e il fantasma del Conte cerca con il dito la sua vecchia casa."
    ],
    "perde": [
     "Il portone sbatte, il mappamondo luminoso scappa a {A} e rotola in cantina, perso per sempre."
    ],
    "ferito": [
     "Il portone sbatte e il mappamondo luminoso si mette a girare come una trottola: a {A} viene il mal d'auto."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci e col mappamondo luminoso {A} porta il fantasma del Conte in giro per il mondo, dal divano.",
     "La bambola vede il mappamondo di {A} girare nel buio e si mette a scegliere dove andare in vacanza."
    ],
    "perde": [
     "Il fantasma del Conte, al buio, parte in viaggio e si porta il mappamondo di {A} come guida."
    ],
    "ferito": [
     "Saltano le luci, {A} fissa il mappamondo luminoso che gira e adesso barcolla anche da fermo sul divano."
    ],
    "male": [
     "Saltano le luci, {A} chiude gli occhi e punta il dito sul mappamondo: «Spagna». Il volo parte all'alba."
    ]
   }
  },
  "Lampada Antizanzare": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende la lampada antizanzare: luce viola, e perfino i ragni si fanno da parte.",
     "Il portone sbatte, il fantasma del Conte arriva, sente lo «zzz» della lampada antizanzare di {A} e frena."
    ],
    "perde": [
     "Che colpo, il portone: la lampada antizanzare di {A} cade e fa un ultimo «zzzt»: fine del viola."
    ],
    "ferito": [
     "Col portone che si chiude, {A} tocca la griglia della lampada antizanzare e i capelli restano a istrice."
    ]
   },
   "luci": {
    "ok": [
     "Buio in tutta la casa: la lampada antizanzare di {A} frigge un moscone e i fantasmi stanno alla larga.",
     "Nel nero la lampada antizanzare di {A} fa brillare di viola i calzini del fantasma: beccato mentre spia."
    ],
    "perde": [
     "Al buio il fantasma del Conte, tormentato da una zanzara, si porta a letto la lampada antizanzare di {A}."
    ],
    "ferito": [
     "La lampada antizanzare fa «zzz» nel buio e ora {A} schiaffeggia zanzare che non ci sono."
    ],
    "male": [
     "Al buio {A} spegne per sbaglio la lampada antizanzare: arrivano tutte insieme, e si scappa dal cancello."
    ]
   }
  },
  "Scarpe con le Lucine": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} batte i piedi e le scarpe con le lucine segnano la via come una pista.",
     "Il portone sbatte: {A} fa il tip tap con le scarpe con le lucine e il fantasma del Conte balla pure lui."
    ],
    "perde": [
     "Il portone si chiude su una scarpa con le lucine di {A}: l'altra da sola non lampeggia più."
    ],
    "ferito": [
     "Il portone sbatte, {A} fa un salto con le scarpe con le lucine e adesso saltella a ogni passo."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, {A} manda le scarpe con le lucine giù per le scale: la bambola segue quelle, e va in cantina.",
     "Al buio {A} corre con le scarpe con le lucine: il fantasma del Conte le rincorre, poi si siede col fiatone."
    ],
    "perde": [
     "Saltano le luci, la bambola vuole le scarpe con le lucine e {A} le cede in cambio di un tè. ¦ Il tè era finto."
    ],
    "ferito": [
     "Le scarpe con le lucine lampeggiano nel buio a tempo di spavento e {A} ha il singhiozzo."
    ],
    "male": [
     "Alle scarpe con le lucine parte la musica dentro: portano {A} a ballare in piazza, e non sanno tornare."
    ]
   }
  },
  "Jukebox": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende il jukebox: luci colorate, liscio a tutto volume e atrio in festa.",
     "Basta un colpetto di {A} al jukebox perché parta la mazurca: il fantasma del Conte chiede un ballo."
    ],
    "perde": [
     "Il portone sbatte, il jukebox di {A} dallo spavento suona l'ultima canzone e si rompe per sempre."
    ],
    "ferito": [
     "Il jukebox parte a tradimento insieme al botto del portone e a {A} resta il piede che batte il tempo."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, il jukebox di {A} continua con le sue pile e i mostri fanno il trenino. ¦ Pepepè!",
     "Al buio {A} mette nel jukebox una ninna nanna e il fantasma in soffitta crolla a russare."
    ],
    "perde": [
     "Il fantasma del Conte infila nel jukebox di {A} una moneta di cioccolato: ingranaggi andati per sempre."
    ],
    "ferito": [
     "Nel silenzio della notte il jukebox sceglie un lamento d'amore e {A} non smette più di cantarlo."
    ],
    "male": [
     "Al buio {A} spinge il jukebox fuori in cerca di una presa: la trova in piazza, e si balla fino a giorno."
    ]
   }
  },
  "Fornello da Campeggio": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} accende il fornello da campeggio: fiammella blu e profumo di caffellatte.",
     "Sbattuto il portone, il fantasma del Conte scalda la tisana sul fornello da campeggio di {A}."
    ],
    "perde": [
     "Il portone sbatte, a {A} cade il fornello da campeggio e la bombola fa «pfff» fino a svuotarsi."
    ],
    "ferito": [
     "{A} si spaventa al portone col fornello acceso e la frangetta prende una piega da porcospino."
    ]
   },
   "luci": {
    "ok": [
     "Niente luce? {A} accende il fornello da campeggio, butta la pasta e il fantasma chiede il bis.",
     "Il fornello da campeggio di {A} fa luce blu nel buio, e i mostri, per il profumo, diventano gentili."
    ],
    "perde": [
     "Finisce il gas del fornello proprio al buio: {A} non ha bombole di ricambio e la luce è persa."
    ],
    "ferito": [
     "Al buio {A} scalda il sugo sul fornello da campeggio e un «plop» lascia i puntini rossi su tutto il naso."
    ],
    "male": [
     "Al buio {A} porta il fornello da campeggio in giardino per la pasta: cena sotto le stelle, e gara finita."
    ]
   }
  },
  "Stelle Fosforescenti da Soffitto": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} attacca le stelle fosforescenti al soffitto dell'atrio: che bel cielo!",
     "Il portone sbatte, {A} attacca una stella fosforescente al fantasma del Conte: adesso fa luce lui."
    ],
    "perde": [
     "Il portone sbatte e le stelle fosforescenti di {A} si staccano tutte: piovono in una fessura, per sempre."
    ],
    "ferito": [
     "Per il botto del portone {A} si ritrova una stella fosforescente sulla fronte, e non si stacca più."
    ]
   },
   "luci": {
    "ok": [
     "Black-out in villa, le stelle fosforescenti di {A} brillano e il fantasma si sdraia a esprimere desideri.",
     "Con la casa al buio, le stelle fosforescenti lasciate da {A} segnano la via del bagno. ¦ Capolavoro."
    ],
    "perde": [
     "Approfittando del nero, la bambola stacca le stelle fosforescenti di {A} e se le cuce sul vestitino."
    ],
    "ferito": [
     "A forza di contare le stelle fosforescenti nel buio, {A} si ritrova col torcicollo da astronomo."
    ],
    "male": [
     "Che buio in villa! Così {A} si sdraia sotto le stelle fosforescenti e russa fino all'ora di pranzo."
    ]
   }
  },
  "Macchina Fotografica col Flash": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone sbatte, clic: nella foto di {A} col flash si vede il fantasma del Conte con la mano sulla maniglia.",
     "Il portone sbatte: il flash di {A} riprende il fantasma a bocca aperta, che paga per cancellare la foto. ¦ Affare."
    ],
    "perde": [
     "Il portone sbatte, la macchina fotografica col flash di {A} vola via e l'obiettivo si stacca."
    ],
    "ferito": [
     "Per colpa del portone che sbatte, {A} scatta un selfie col flash e resta con gli occhi rossi da coniglio."
    ]
   },
   "luci": {
    "ok": [
     "La casa piomba nel buio: {A} fa un flash dopo l'altro e a ogni lampo la bambola deve restare immobile.",
     "Con le luci saltate, il flash di {A} becca il fantasma in pigiama a fiori: per la vergogna sparisce nel muro."
    ],
    "perde": [
     "Saltata la luce, la Contessa del quadro si vede brutta in foto e sequestra la macchina col flash di {A}."
    ],
    "ferito": [
     "Il flash, partito al buio verso lo specchio, lascia a {A} due palline luminose negli occhi."
    ],
    "male": [
     "Il contatore si arrende e {A} esce a far sviluppare le foto, incontra gli amici e finisce in gelateria."
    ]
   }
  },
  "Braccialetti Luminosi del Concerto": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} piega i braccialetti luminosi del concerto e l'atrio si colora di verde.",
     "Il fantasma del Conte vede {A} agitare i braccialetti luminosi del concerto e grida «bis!»."
    ],
    "perde": [
     "Il portone sbatte e i braccialetti luminosi volano via dal polso di {A}, giù per una grata."
    ],
    "ferito": [
     "Al botto del portone {A} scuote troppo forte i braccialetti luminosi e il braccio continua a salutare."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, i braccialetti luminosi di {A} fanno la ola e i fantasmi si mettono in fila a imitarli.",
     "Al buio {A} infila un braccialetto luminoso alla bambola: così si vede sempre dov'è. ¦ Furbata."
    ],
    "perde": [
     "La bambola vede brillare al buio i braccialetti di {A}, se li mette tutti e se ne va scintillando."
    ],
    "ferito": [
     "Saltano le luci, {A} si vede nello specchio coi braccialetti luminosi e da allora parla da presentatore."
    ],
    "male": [
     "Dal paese vedono i braccialetti luminosi di {A} e gridano «manchi solo tu!»: concerto fino a mattina."
    ]
   }
  },
  "Cappello con la Candela": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} infila il cappello con la candela e l'atrio si illumina davanti a ogni passo.",
     "Il fantasma del Conte, al botto del portone, ammira il cappello con la candela di {A} e chiede il sarto."
    ],
    "perde": [
     "Una ventata porta il cappello con la candela di {A} su per il camino, e dal camino non scende più."
    ],
    "ferito": [
     "Il portone sbatte e la candela cola sul viso di {A}, che adesso porta un bellissimo naso di cera."
    ]
   },
   "luci": {
    "ok": [
     "Il cappello con la candela di {A} fa sembrare la testa una torta: nel buio tutti le cantano «auguri».",
     "Per salutare la bambola {A} solleva il cappello con la candela: lei fa la riverenza e se ne va."
    ],
    "perde": [
     "Il fantasma del Conte nel buio prova il cappello di {A}, gli piace e non lo restituisce più."
    ],
    "ferito": [
     "Saltano le luci, la candela sul cappello fa un filo di fumo e {A} starnutisce per tutta la notte."
    ],
    "male": [
     "Saltano le luci e il cappello con la candela attira tutte le falene del giardino: {A} scappa per i campi."
    ]
   }
  },
  "Lanterna di Carta Fatta in Casa": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone sbatte, {A} accende la lanterna di carta fatta in casa e il fantasma chiede come si piega.",
     "Sbatte il portone, ma la lanterna di carta fatta in casa di {A} resiste, con tutta la sua colla stick."
    ],
    "perde": [
     "Il portone si chiude con uno spostamento d'aria e la lanterna di carta di {A} diventa una palla stropicciata."
    ],
    "ferito": [
     "BUM, il portone, e {A} stringe la lanterna di carta fatta in casa e si ritrova le dita incollate."
    ]
   },
   "luci": {
    "ok": [
     "La casa piomba nel buio: la lanterna di carta di {A} fa ombre di dragone e il fantasma si nasconde in un vaso.",
     "Nel buio la Contessa del quadro vede la lanterna di carta di {A} e si commuove: «Che mani d'oro!»."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte prende la lanterna di carta di {A} per un fazzoletto. ¦ Etciù."
    ],
    "ferito": [
     "La lanterna di carta perde le frange nel buio e {A} se ne ritrova le ciglia piene."
    ],
    "male": [
     "Saltano le luci, una corrente porta via la lanterna di carta e {A} la rincorre: tetto, giardino, piazza."
    ]
   }
  },
  "Lampada a Forma di Fenicottero": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende il fenicottero: tutto rosa, l'atrio pare una piscina d'agosto.",
     "Il portone sbatte, il fenicottero luminoso di {A} sta su una zampa e il fantasma del Conte lo imita."
    ],
    "perde": [
     "Il portone sbatte, il fenicottero di {A} perde la zampa e la luce, e non si aggiusta più."
    ],
    "ferito": [
     "Il portone sbatte, {A} per lo spavento resta su una gamba sola, come il fenicottero: crampo."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, il fenicottero di {A} va a pile: il fantasma del Conte si fa un selfie col becco.",
     "La villa è al buio, ma il fenicottero rosa di {A} fa da faro e il quadro della Contessa si ammorbidisce."
    ],
    "perde": [
     "Al buio la bambola fa il bagnetto al fenicottero di {A}, che andava a corrente: ora è solo un fenicottero."
    ],
    "ferito": [
     "Nel buio {A} urta il becco del fenicottero con la fronte: bozzo rosa."
    ],
    "male": [
     "Saltano le luci, il fenicottero vola allo stagno, dai suoi: {A} lo aspetta sulla riva fino a giorno."
    ]
   }
  },
  "Lucine del Balcone": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende le lucine del balcone: l'atrio pare una sera d'estate.",
     "Il portone sbatte e {A} srotola le lucine del balcone lungo la scala: la strada è segnata."
    ],
    "perde": [
     "Il portone sbatte sul filo delle lucine di {A}: si spegne la prima, e con lei tutte le altre."
    ],
    "ferito": [
     "Il portone sbatte e {A} inciampa nel filo delle lucine del balcone: caviglie impacchettate."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, le lucine del balcone di {A} restano accese a pile: i fantasmi ci stendono i lenzuoli.",
     "La villa è al buio, ma {A} appende le lucine del balcone e il fantasma del Conte porta la sedia."
    ],
    "perde": [
     "Saltano le luci, la bambola si avvolge nelle lucine di {A} e fa l'albero di Natale: guai a toccarla."
    ],
    "ferito": [
     "Nel buio {A} si impiglia tra le lucine del balcone e cammina come un pacco."
    ],
    "male": [
     "Saltano le luci, {A} appende le lucine fuori, sul balcone, e la porta si chiude: si scende dalla grondaia."
    ]
   }
  },
  "Luce della Cappa da Cucina": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende la luce della cappa: la cucina si vede tutta, biscotti compresi.",
     "Il portone sbatte, la cappa di {A} si accende e l'odore di soffritto attira il fantasma del Conte."
    ],
    "perde": [
     "Il portone sbatte, la cappa di {A} si stacca dal muro con un tonfo: lampadina in frantumi."
    ],
    "ferito": [
     "Il portone sbatte e {A} si alza di scatto sotto la cappa: bernoccolo di acciaio inox."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, la luce della cappa di {A} è a batteria: il fantasma cuoce la polenta per tutti.",
     "Saltano le luci e {A} accende la cappa: fa luce, e aspira pure un fantasmino di passaggio."
    ],
    "perde": [
     "Saltano le luci, {A} accende la cappa al massimo: si aspira da sola la lampadina, e buonanotte."
    ],
    "ferito": [
     "Saltano le luci, {A} accende la cappa al massimo, da sotto: capelli dritti, aspirati verso l'alto."
    ],
    "male": [
     "Saltano le luci, la cappa illumina un frigo vuoto: {A} va a cena dalla vicina, e c'è pure il dolce."
    ]
   }
  },
  "Distributore di Merendine Acceso": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende il distributore di merendine: luce bianca e la caramella gratis.",
     "Il portone sbatte e il vetro del distributore di {A} illumina l'atrio, merendine in bella mostra."
    ],
    "perde": [
     "Il portone sbatte contro il distributore di merendine di {A}: vetro in pezzi e lampadina andata."
    ],
    "ferito": [
     "Il portone sbatte e {A} si aggrappa allo sportello: una lattina cade dritta sul piede."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, il distributore di {A} va a batteria: il fantasma del Conte chiede una cioccolata.",
     "La villa è al buio e il distributore di merendine di {A} brilla: tutti i fantasmi in fila con le monetine."
    ],
    "perde": [
     "Saltano le luci, un fantasma goloso scuote il distributore di {A} e la luce si spegne per sempre."
    ],
    "ferito": [
     "Saltano le luci, la merendina resta incastrata e {A} infila il braccio: ora sono incastrati in due."
    ],
    "male": [
     "Saltano le luci, il distributore vuole monete e {A} va a cambiarle al bar: aperto, caldo, coi cornetti."
    ]
   }
  },
  "Flipper": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende il flipper: lucine e «dling dling», l'atrio prende vita.",
     "Il portone sbatte, il flipper di {A} dice «palla nuova!» e il fantasma del Conte vuole provare."
    ],
    "perde": [
     "Il portone sbatte, il flipper di {A} trema e va in tilt: luci spente, partita finita."
    ],
    "ferito": [
     "Il portone sbatte, {A} per lo spavento preme i tasti del flipper a mille: pollici che scattano da soli."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, il flipper di {A} va a batteria: fantasmi in fila per la partita.",
     "La villa è al buio, ma il flipper di {A} lampeggia e la bambola, ipnotizzata, segue la pallina."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte fa il record sul flipper di {A} e pretende la rivincita. All'infinito."
    ],
    "ferito": [
     "Saltano le luci, la pallina del flipper scappa e rimbalza: muro, lampadario, fronte di {A}. Mille punti."
    ],
    "male": [
     "Saltano le luci, la pallina del flipper scappa giù per le scale: {A} la rincorre fino in strada."
    ]
   }
  },
  "Monopattino col Faretto": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende il faretto del monopattino: giro dell'atrio in un attimo.",
     "Il portone sbatte e il faretto del monopattino di {A} scopre la scala. In tempo per frenare."
    ],
    "perde": [
     "Il portone sbatte sul monopattino di {A}: una ruota di qua, il faretto di là, spento."
    ],
    "ferito": [
     "Il portone sbatte e {A} parte col monopattino di scatto: capitombolo sul tappeto persiano."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} sfreccia sul monopattino col faretto e il fantasma del Conte resta indietro.",
     "La villa è al buio, ma il faretto del monopattino di {A} trova il contatore e la dispensa."
    ],
    "perde": [
     "Saltano le luci, il monopattino di {A} va giù per le scale senza nessuno: in cantina, un gran botto."
    ],
    "ferito": [
     "Nel buio {A} frena col monopattino troppo forte e fa la capriola: sedere sul pavimento."
    ],
    "male": [
     "Saltano le luci, il monopattino col faretto di {A} infila il portone e non si ferma fino al paese."
    ]
   }
  },
  "Lampada di Sale Rosa": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende la lampada di sale: un rosa morbido calma pure l'atrio.",
     "Il portone sbatte, la lampada di sale di {A} brilla rosa e il fantasma del Conte fa yoga."
    ],
    "perde": [
     "Il portone sbatte, la lampada di sale di {A} cade nella pentola della pasta: buio, ma saporito."
    ],
    "ferito": [
     "Il portone sbatte, {A} per la paura morde la lampada di sale: una sete tremenda fino all'alba."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente e la lampada di sale di {A} resta accesa: la bambola si addormenta in cerchio rosa.",
     "La villa è al buio, ma la lampada di sale di {A} calma tutti, anche il quadro, che sbadiglia."
    ],
    "perde": [
     "Saltano le luci, una capra entra dal giardino e lecca la lampada di sale di {A}: ne resta la spina."
    ],
    "ferito": [
     "Saltano le luci, {A} abbraccia la lampada di sale, poi si strofina gli occhi: lacrime a fontana."
    ],
    "male": [
     "Saltano le luci, la lampada di sale rosa rilassa {A}: troppo. Sonno profondo fino a mezzogiorno."
    ]
   }
  },
  "Orologio da Parete Luminoso": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende l'orologio da parete: le lancette verdi illuminano l'atrio.",
     "Il portone sbatte e l'orologio luminoso di {A} fa cucù: il fantasma del Conte scappa al secondo cucù."
    ],
    "perde": [
     "Il portone sbatte, l'orologio da parete di {A} si stacca dal chiodo e le lancette schizzano via."
    ],
    "ferito": [
     "Il portone sbatte, l'orologio luminoso si stacca e trova la testa di {A}: era l'una, in punto."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, l'orologio da parete di {A} segna l'ora della merenda: i fantasmi si fermano.",
     "La villa è al buio, ma l'orologio luminoso di {A} fa tic tac e il quadro della Contessa si assopisce."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte ha un orologio fermo da trecento anni: ora ha quello di {A}."
    ],
    "ferito": [
     "Nel buio l'orologio di {A} suona le dodici a volume pieno: orecchie che ronzano."
    ],
    "male": [
     "Saltano le luci, l'orologio di {A} si vede benissimo: «Già le tre? Domani si lavora». E va a casa."
    ]
   }
  },
  "Carrello dei Gelati con le Luci": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende il carrello dei gelati: lampadine gialle e musica da spiaggia.",
     "Il portone sbatte, il carrello di {A} si illumina e il fantasma del Conte chiede due gusti."
    ],
    "perde": [
     "Il portone sbatte sul carrello dei gelati di {A}: ruote per aria, lampadine rotte e pistacchio a terra."
    ],
    "ferito": [
     "Il portone sbatte, {A} si nasconde nel carrello dei gelati: naso al limone, orecchie di ghiaccio."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, il carrello dei gelati di {A} brilla: i fantasmi mettono in fila le monetine.",
     "La villa è al buio, ma il carrello di {A} fa luce e campanellino: gelati per tutti e paura sciolta."
    ],
    "perde": [
     "Saltano le luci, i fantasmi vogliono il gelato e spingono via il carrello di {A}: fa il giro dei piani."
    ],
    "ferito": [
     "Nel buio {A} assaggia tutti i gusti del carrello: mal di testa gelato."
    ],
    "male": [
     "Saltano le luci, il carrello dei gelati prende la discesa, e {A} con lui: si fermano in piazza, alla festa."
    ]
   }
  },
  "Medusa Luminosa in Boccia": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e la medusa in boccia di {A} si accende rosa: l'atrio sembra un acquario.",
     "Il portone sbatte e la medusa luminosa di {A} ondeggia: il fantasma del Conte si mette a ondeggiare anche lui."
    ],
    "perde": [
     "Il portone sbatte, la boccia di {A} si rovescia: la medusa va a stare nella vasca, a luci spente."
    ],
    "ferito": [
     "Il portone sbatte e {A} abbraccia la boccia: l'acqua si rovescia nel colletto, brividi."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente e la medusa di {A} fa luce blu: il fantasma del Conte sta a guardarla incantato.",
     "La villa è al buio, ma la medusa luminosa di {A} rilassa anche la bambola, che si siede."
    ],
    "perde": [
     "Saltano le luci, la medusa di {A} trova il lavandino e lo prende per il mare: buon viaggio."
    ],
    "ferito": [
     "Nel buio {A} fissa la medusa che pulsa e si sente ondeggiare: mal di mare in salotto."
    ],
    "male": [
     "Saltano le luci, la medusa ha un'aria triste e {A} la riporta al mare: è lontano, ci vuole tutta la notte."
    ]
   }
  },
  "Ventaglio Luminoso": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} apre il ventaglio luminoso: scia di colori e un bel fresco.",
     "Il portone sbatte, {A} sventaglia e il fantasma del Conte, col lenzuolo al vento, fa la diva."
    ],
    "perde": [
     "Il portone sbatte, il ventaglio luminoso di {A} si rompe a metà e le lucine si spengono."
    ],
    "ferito": [
     "Il portone sbatte e {A} si dà il ventaglio sul naso: segno rosso a righe."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, {A} apre il ventaglio luminoso e fa vento: il fantasma, leggerissimo, vola via.",
     "La villa è al buio, ma il ventaglio di {A} fa vento e spinge la bambola fino in un angolo."
    ],
    "perde": [
     "Saltano le luci, la Contessa del quadro strappa il ventaglio luminoso a {A} per il suo ballo."
    ],
    "ferito": [
     "Saltano le luci, {A} sventola il ventaglio luminoso senza fermarsi mai: polso di gomma fino a domani."
    ],
    "male": [
     "Saltano le luci, il ventaglio cade dal balcone: {A} scende a prenderlo, e il portone si chiude."
    ]
   }
  },
  "Lampada dell'Ufficio Oggetti Smarriti": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende la lampada dell'ufficio oggetti smarriti: ecco anche un ombrello!",
     "Il portone sbatte, la lampada degli oggetti smarriti di {A} scopre un guanto perso dal Settecento."
    ],
    "perde": [
     "Il portone sbatte, {A} posa un attimo la lampada degli oggetti smarriti: e chi la trova più."
    ],
    "ferito": [
     "Il portone sbatte, la lampada degli oggetti smarriti cade su {A}, che per un'ora ha smarrito il proprio nome."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, la lampada degli oggetti smarriti di {A} trova pure l'interruttore, perso dal Conte nel 1700.",
     "La villa è al buio, ma la lampada di {A} ritrova il calzino spaiato del fantasma: lui piange di gioia."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte riconosce la lampada di {A}: era sua, smarrita da un secolo."
    ],
    "ferito": [
     "Saltano le luci, la lampada mostra a {A} un occhio di vetro, smarrito, che guarda: singhiozzo per un'ora."
    ],
    "male": [
     "Saltano le luci, la lampada ritrova le chiavi di casa che {A} cercava da mesi: bisogna provarle subito."
    ]
   }
  },
  "Aquilone Luminoso": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} fa volare l'aquilone luminoso nell'atrio: luce fin sul soffitto.",
     "Il portone sbatte, lo spiffero solleva l'aquilone di {A} e il fantasma del Conte lo rincorre ridendo."
    ],
    "perde": [
     "Il portone si chiude sul filo dell'aquilone di {A}: tac, e l'aquilone resta fuori per sempre."
    ],
    "ferito": [
     "Il portone sbatte e {A} si attorciglia nel filo dell'aquilone: salame luminoso."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente e l'aquilone di {A} brilla sul soffitto: i fantasmi lo guardano come i fuochi.",
     "La villa è al buio, ma l'aquilone di {A} traccia la strada fino alla cucina."
    ],
    "perde": [
     "Saltano le luci, una corrente d'aria aspira l'aquilone di {A} su per il camino: resta solo il filo."
    ],
    "ferito": [
     "Saltano le luci, {A} corre guardando in alto l'aquilone luminoso: la porta era in basso, e chiusa."
    ],
    "male": [
     "Saltano le luci, l'aquilone luminoso prende il vento e porta su anche {A}: atterraggio nel paese vicino."
    ]
   }
  },
  "Luce per Leggere a Letto": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende la lucetta per leggere: piccola, ma trova il corrimano.",
     "Il portone sbatte e {A} legge ad alta voce con la lucetta da letto: il fantasma del Conte si siede."
    ],
    "perde": [
     "Il portone sbatte, la lucetta da letto di {A} si sgancia e finisce tra le assi del pavimento."
    ],
    "ferito": [
     "Il portone sbatte, {A} per la fretta si attacca al naso la molletta della lucetta: naso rosso."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} accende la lucetta per leggere e racconta una storia: la bambola si assopisce.",
     "La villa è al buio, ma la lucetta da letto di {A} trova il libro e il quadro chiede il capitolo due."
    ],
    "perde": [
     "Saltano le luci, la batteria della lucetta di {A} si scarica a pagina tre e non si ricarica più."
    ],
    "ferito": [
     "Saltano le luci, {A} si calma leggendo con la lucetta. ¦ Racconti di fantasmi: capelli dritti."
    ],
    "male": [
     "Saltano le luci, {A} si infila sotto le coperte con la lucetta a leggere e dorme fino a mezzogiorno."
    ]
   }
  },
  "Cuffie con le Luci Colorate": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} mette le cuffie luminose: la canzone preferita e le scale a colori.",
     "Il portone sbatte, ma {A} ha le cuffie luminose e la musica alta: non sente niente, e balla."
    ],
    "perde": [
     "Il portone sbatte, le cuffie di {A} si incastrano nello stipite e le lucine si spezzano."
    ],
    "ferito": [
     "Il portone sbatte e {A} alza il volume delle cuffie per paura: orecchie che fischiano."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, le cuffie colorate di {A} lampeggiano a ritmo e il fantasma del Conte balla.",
     "La villa è al buio, ma le cuffie di {A} fanno luce: la bambola crede che sia una festa e si mette a ballare."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte vuole sentire la playlist e si tiene le cuffie di {A}."
    ],
    "ferito": [
     "Saltano le luci, le cuffie lampeggiano a ritmo di samba, e {A} cammina così anche senza musica."
    ],
    "male": [
     "Saltano le luci, {A} balla con le cuffie fino in giardino: e non sente il portone che si chiude."
    ]
   }
  },
  "Girandola Luminosa": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, lo spiffero fa girare la girandola luminosa di {A} e l'atrio si colora.",
     "Il portone sbatte e {A} soffia sulla girandola luminosa: arcobaleno sui muri e fantasma incantato."
    ],
    "perde": [
     "Il portone sbatte, la girandola di {A} finisce schiacciata nella porta: pale piatte, luce spenta."
    ],
    "ferito": [
     "Il portone sbatte, {A} soffia sulla girandola luminosa finché non resta più fiato: capogiro."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente e {A} fa girare la girandola luminosa: la bambola la vuole e si distrae a giocarci.",
     "La villa è al buio, ma la girandola di {A} gira e la Contessa del quadro segue i colori con gli occhi."
    ],
    "perde": [
     "Saltano le luci, una folata prende la girandola di {A} dalla finestra: ora gira sul campanile."
    ],
    "ferito": [
     "Nel buio {A} fissa la girandola che gira e gira: occhi a spirale."
    ],
    "male": [
     "Saltano le luci, {A} corre in giardino a far girare la girandola col vento e il portone si richiude."
    ]
   }
  },
  "Fiammifero Bagnato": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone sbatte: il fiammifero bagnato di {A} fa solo fumo, il fantasma tossisce e apre le tende. ¦ Luna piena.",
     "Il portone sbatte: il fiammifero bagnato di {A} fa «pfff», e i ragni cadono dalla ragnatela dal ridere."
    ],
    "perde": [
     "Il portone sbatte, il fiammifero sfugge a {A} e torna nella pozza da cui era venuto."
    ],
    "ferito": [
     "Sfregando il fiammifero bagnato davanti al portone chiuso, {A} si ritrova un dito verde e appiccicoso."
    ]
   },
   "luci": {
    "ok": [
     "Al buio il fiammifero bagnato di {A} non si accende: il fantasma, gentile, porta un candelabro acceso.",
     "Al buio {A} strofina il fiammifero per un'ora: la bambola si annoia a guardare e va a dormire."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte soffia sul fiammifero di {A} per asciugarlo: è volato dalla finestra."
    ],
    "ferito": [
     "Saltano le luci, il fiammifero non parte e {A} strofina per un'ora: il polso adesso va avanti da solo."
    ],
    "male": [
     "{A} porta il fiammifero ad asciugare in giardino, aspetta con pazienza e dorme sul prato fino a mezzogiorno."
    ]
   }
  },
  "Candelina di Compleanno": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} accende la candelina di compleanno e un fantasma attacca «tanti auguri».",
     "Il portone sbatte e la candelina di compleanno di {A} fa luce per tre secondi: bastano per vedere il gradino."
    ],
    "perde": [
     "Il portone sbatte, a {A} cade la candelina di compleanno e un topo la porta via: oggi fa gli anni."
    ],
    "ferito": [
     "Il portone sbatte, {A} soffia sulla candelina di compleanno per abitudine e si ritrova il naso nero di fumo."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} accende la candelina di compleanno e trova in tempo una fetta di torta.",
     "Il fantasma del Conte, al buio, vede la candelina di compleanno di {A} e piange: nessuno lo festeggia mai."
    ],
    "perde": [
     "Nel buio la candelina di compleanno di {A} si consuma fino in fondo: resta solo una macchia di cera."
    ],
    "ferito": [
     "Saltano le luci e, con la candelina di compleanno in mano, {A} dice ogni cosa cantando «tanti auguri»."
    ],
    "male": [
     "Saltano le luci, {A} soffia sulla candelina di compleanno ed esprime un desiderio: il proprio letto. Taxi."
    ]
   }
  },
  "Lucina a Forma di Papera": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} strizza la lucina a forma di papera e il «quack» illumina il primo gradino.",
     "La lucina a forma di papera di {A} si accende al botto del portone e il fantasma del Conte fa «ooh»."
    ],
    "perde": [
     "Il portone sbatte, a {A} cade la lucina a forma di papera e fa il tuffo in un secchio: non si accende più."
    ],
    "ferito": [
     "Il portone sbatte e {A} strizza fortissimo la lucina a forma di papera: da allora risponde a tutti «quack»."
    ]
   },
   "luci": {
    "ok": [
     "La paperella luminosa di {A} fa «quack» nel buio e i fantasmi si mettono in fila come anatroccoli.",
     "Saltano le luci: con la lucina a forma di papera {A} trova sotto il divano l'ultimo cioccolatino. ¦ È del 1980."
    ],
    "perde": [
     "La bambola sbuca nel buio, vuole la lucina a forma di papera di {A} per il bagnetto e se la porta via."
    ],
    "ferito": [
     "La paperella lampeggia nel buio e {A}, a furia di seguirla, cammina ondeggiando come un'anatra."
    ],
    "male": [
     "Al buio la lucina a forma di papera di {A} fa «quack» e risponde lo stagno del parco: vanno a salutare."
    ]
   }
  },
  "Una Lucciola Sola": {
   "tag": "",
   "portone": {
    "ok": [
     "Si chiude da solo il portone e la lucciola di {A} si accende proprio sul gradino, giusto in tempo.",
     "Il portone sbatte: la lucciola di {A} si posa sul naso del fantasma, che starnutisce fino al piano di sopra."
    ],
    "perde": [
     "Col portone che sbatte, la lucciola di {A} scappa dal buco della serratura a cercare un fidanzato."
    ],
    "ferito": [
     "Il portone sbatte e {A} strizza gli occhi per vedere la sua unica lucciola: adesso restano due fessure."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci e la bambola si mette a rincorrere la lucciola di {A}: dalla parte opposta.",
     "La villa è nera, ma la lucciola sola di {A} chiama le cugine: ora sono cento e sembra estate."
    ],
    "perde": [
     "Appena va via la luce, il fantasma del Conte chiude la lucciola di {A} in un barattolo per la sua collezione."
    ],
    "ferito": [
     "Saltano le luci e la lucciola fa il nido nei capelli di {A}: adesso la testa va a intermittenza."
    ],
    "male": [
     "La villa resta al buio: {A} rincorre la lucciola tra i campi fino a casa e si infila sotto il piumone."
    ]
   }
  },
  "Orologio con le Lancette Luminose": {
   "tag": "",
   "portone": {
    "ok": [
     "Alle spalle sbatte il portone: l'orologio con le lancette luminose di {A} fa da bussola fino al divano.",
     "Il portone sbatte, {A} mostra al fantasma le lancette luminose: è l'ora del pisolino, e va a letto."
    ],
    "perde": [
     "Il portone sbatte e l'orologio con le lancette luminose di {A} finisce in un buco del pavimento. ¦ Si sente solo il tic."
    ],
    "ferito": [
     "Al botto del portone {A} fissa l'orologio luminoso per contare i secondi e ora dice solo «tic tac»."
    ]
   },
   "luci": {
    "ok": [
     "Che buio, di colpo! Ma {A} fa dondolare l'orologio luminoso: il fantasma, ipnotizzato, fa la ninna.",
     "Al buio la bambola fissa le lancette luminose dell'orologio di {A}, gira la testa in tondo e cade sul cuscino."
    ],
    "perde": [
     "Al buio il fantasma del Conte, sempre in ritardo, sfila l'orologio dal polso di {A}."
    ],
    "ferito": [
     "Nel buio {A} guarda l'orologio ogni due secondi e il collo resta piegato verso il polso."
    ],
    "male": [
     "Le lancette luminose dicono che tra due minuti passa l'ultimo autobus: {A} ci arriva in uno e mezzo."
    ]
   }
  },
  "Accendino Quasi Scarico": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, clic clic: l'accendino quasi scarico di {A} fa una fiammella giusto fino all'uscio.",
     "Il portone sbatte: l'accendino di {A} fa solo scintille, ma il fantasma le crede fuochi d'artificio. Applausi."
    ],
    "perde": [
     "Il portone sbatte e dall'accendino di {A} esce l'ultimo soffio di gas: ormai è un soprammobile."
    ],
    "ferito": [
     "{A} fa scattare l'accendino quasi scarico cento volte davanti al portone: ora il pollice scatta da sé."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente: l'accendino quasi scarico di {A} dura tre secondi, quanto basta per trovare il divano.",
     "Al buio {A} fa clic clic con l'accendino quasi scarico e il fantasma, gentile, offre i suoi fiammiferi."
    ],
    "perde": [
     "Il fantasma del Conte prova al buio l'accendino di {A}, si arrabbia e lo butta nel pozzo."
    ],
    "ferito": [
     "Saltano le luci e {A} soffia sull'accendino quasi scarico per incoraggiarlo: adesso gira la testa."
    ],
    "male": [
     "Al buio l'accendino di {A} fa «clic» e basta: il tabaccaio apre alle sette, meglio mettersi in fila fuori."
    ]
   }
  },
  "Torcia con le Pile Scariche": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e la torcia con le pile scariche di {A} fa un ultimo lampo: proprio sul gradino.",
     "Il portone sbatte e {A} scuote la torcia scarica: fa un baccano tale che i topolini liberano le scale."
    ],
    "perde": [
     "Il portone sbatte, {A} dà un colpetto alla torcia scarica per svegliarla e le restano in mano solo i pezzi."
    ],
    "ferito": [
     "Il portone sbatte e {A} scuote la torcia scarica così a lungo che il braccio continua a shakerare da solo."
    ]
   },
   "luci": {
    "ok": [
     "Al buio la torcia scarica di {A} fa un lumino piccolissimo: il fantasma del Conte la culla con un «ninna oh».",
     "Il fantasma del Conte vede {A} scuotere la torcia scarica nel buio, si impietosisce e accende un candelabro."
    ],
    "perde": [
     "La torcia scarica di {A} fa l'ultimo lumicino nel buio, sospira e nessuno la riaccenderà mai più."
    ],
    "ferito": [
     "Saltano le luci, {A} assaggia una pila per capire se è carica: lo è, e la smorfia non va più via."
    ],
    "male": [
     "Saltano le luci, {A} esce a comprare le pile per la torcia: il primo negozio aperto è in un'altra città."
    ]
   }
  },
  "Peluche che si Illumina": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone fa sbam: {A} stringe la pancia del peluche che si illumina e il buio diventa rosa.",
     "Per colpa del portone che sbatte, il peluche di {A} si accende e canta: il fantasma del Conte fa la nanna."
    ],
    "perde": [
     "Il portone sbatte sul peluche che si illumina di {A}: fuori le pile, dentro solo un orecchio."
    ],
    "ferito": [
     "Il portone sbatte, il peluche che si illumina dice «Pappa!» e a {A} brontola la pancia senza più smettere."
    ]
   },
   "luci": {
    "ok": [
     "Al buio {A} accende il peluche che si illumina: la bambola vuole solo diventare la sua migliore amica.",
     "Senza corrente, il peluche di {A} brilla e il fantasma, commosso, ricorda il suo orsetto di trecento anni fa."
    ],
    "perde": [
     "A luci saltate, la bambola chiede il peluche che si illumina di {A} per la nanna e non c'è verso di riaverlo."
    ],
    "ferito": [
     "Il peluche si spegne e si accende nel buio come un faro e a {A} viene il singhiozzo."
    ],
    "male": [
     "Di colpo non si vede niente: {A} abbraccia il peluche, chiude gli occhi e li riapre a ora di merenda."
    ]
   }
  },
  "Calcolatrice": {
   "tag": "",
   "portone": {
    "ok": [
     "Che botto, il portone! Così lo schermino della calcolatrice di {A} fa luce quanto basta per i tre gradini.",
     "Il portone sbatte, {A} scrive una parola a testa in giù sulla calcolatrice: il fantasma ride fino a piegarsi."
    ],
    "perde": [
     "Col portone che sbatte, a {A} sfugge la calcolatrice e i tasti volano ovunque come popcorn."
    ],
    "ferito": [
     "Quando il portone sbatte, {A} fa i conti sulla calcolatrice e adesso aggiunge «più uno» a ogni frase."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, {A} mostra al fantasma una divisione sulla calcolatrice: scappa a gambe levate, che non ha.",
     "Al buio {A} conta sulla calcolatrice i passi della bambola: ne mancano cento, c'è tempo per spostarsi."
    ],
    "perde": [
     "Approfittando del nero, il fantasma del Conte chiede la calcolatrice di {A} per le bollette e non la riporta."
    ],
    "ferito": [
     "La calcolatrice segna «ERRORE» nel buio e {A} comincia a dire «errore» a ogni rumore."
    ],
    "male": [
     "Saltano le luci, {A} fa il conto sulla calcolatrice: villa buia meno letto caldo uguale casa. Conto giusto."
    ]
   }
  },
  "Specchietto da Borsetta": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} acchiappa un raggio di luna con lo specchietto da borsetta e lo punta sul gradino.",
     "Il portone sbatte: nello specchietto da borsetta di {A} il fantasma si vede stropicciato, e va a stirarsi."
    ],
    "perde": [
     "Il portone sbatte e lo specchietto da borsetta di {A} si spacca in due: non riflette più niente."
    ],
    "ferito": [
     "Al botto del portone {A} si guarda nello specchietto, si spaventa e resta col sopracciglio alzato."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} fa rimbalzare la luna con lo specchietto da borsetta dritta in faccia ai mostri.",
     "Al buio la Contessa del quadro vede lo specchietto da borsetta di {A} e si ferma a rifarsi il trucco."
    ],
    "perde": [
     "La Contessa del quadro, nel buio, sfila a {A} lo specchietto da borsetta e se lo tiene. ¦ «Grazie.»"
    ],
    "ferito": [
     "Un raggio di luna rimbalza dallo specchietto negli occhi di {A}, che adesso vede pallini ovunque."
    ],
    "male": [
     "Al buio {A} vede le proprie occhiaie nello specchietto da borsetta: «Io vado a letto». Il proprio, però."
    ]
   }
  },
  "Telecomando": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone sbatte: {A} preme il telecomando, in salotto si accende una vecchia tv e l'atrio non è più buio.",
     "Il portone sbatte, {A} punta il telecomando sul fantasma e preme «pausa»: lui, educato, resta fermo."
    ],
    "perde": [
     "Il portone sbatte, il telecomando sfugge a {A} e finisce tra i cuscini del divano: nessuno lo ritroverà mai."
    ],
    "ferito": [
     "Il portone sbatte e {A} preme tutti i tasti del telecomando insieme: adesso parla cambiando canale."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, {A} punta il telecomando e preme «on»: il fantasma, per cortesia, riattacca la corrente.",
     "Il telecomando lampeggia in mano a {A} e la bambola si siede ad aspettare la sua puntata preferita."
    ],
    "perde": [
     "Il fantasma del Conte, al buio, confisca il telecomando di {A}: vuole decidere lui cosa si guarda."
    ],
    "ferito": [
     "Saltano le luci, {A} cerca il tasto giusto del telecomando e si preme il naso: da allora fa «bip»."
    ],
    "male": [
     "Saltano le luci e stasera c'è la finale: {A} prende il telecomando e va dove c'è una tv che funziona."
    ]
   }
  },
  "Bastoncino Luminoso del Luna Park": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si sbarra e {A} spezza il bastoncino luminoso del luna park, crac, e compare un verde da giostra.",
     "Il portone sbatte, {A} fa il solletico al fantasma col bastoncino luminoso: lui ride e apre la strada."
    ],
    "perde": [
     "Il portone si chiude sul bastoncino luminoso del luna park di {A}: resta una chiazza verde."
    ],
    "ferito": [
     "Il portone sbatte e {A} fa cadere il bastoncino luminoso nella maglietta: adesso la pancia è verde."
    ]
   },
   "luci": {
    "ok": [
     "Le lampadine fanno pof: {A} fa roteare il bastoncino luminoso del luna park e il Conte salta nel cerchio.",
     "Saltano le luci, {A} fa l'autostop col bastoncino luminoso e un fantasma offre un passaggio fino al divano."
    ],
    "perde": [
     "Al buio il fantasma del Conte prende il bastoncino luminoso di {A} e lo mette nella tisana per girarla."
    ],
    "ferito": [
     "Saltano le luci, {A} fa girare il bastoncino luminoso finché gira tutta la stanza: adesso cammina a zigzag."
    ],
    "male": [
     "Al buio il bastoncino luminoso ricorda a {A} il luna park: stanotte è aperto, e c'è la ruota panoramica."
    ]
   }
  },
  "Adesivo Fosforescente": {
   "tag": "",
   "portone": {
    "ok": [
     "Portone chiuso, atrio nero: {A} attacca l'adesivo fosforescente sulla maniglia e la ritrova al primo colpo.",
     "BUM, portone chiuso! {A} appiccica l'adesivo fosforescente sul naso del fantasma, che resta lì a guardarselo."
    ],
    "perde": [
     "Il portone sbatte: {A} aveva la mano fuori, e l'adesivo fosforescente resta sul batacchio."
    ],
    "ferito": [
     "Il portone sbatte, {A} si dà una pacca in fronte con l'adesivo fosforescente in mano: non si stacca più."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, {A} mette l'adesivo fosforescente sulla bambola: ora si vede benissimo quando arriva.",
     "Senza corrente, l'adesivo fosforescente di {A} brilla e il fantasma, credendo sia un divieto, torna indietro."
    ],
    "perde": [
     "Saltata la luce, il fantasma del Conte si appiccica l'adesivo di {A} al lenzuolo come medaglia."
    ],
    "ferito": [
     "L'adesivo fosforescente si incolla nel buio ai capelli di {A}, che ora ha una ciocca verde."
    ],
    "male": [
     "Saltano le luci, {A} va a comprare altri adesivi fosforescenti: l'edicola è aperta e sono arrivati i fumetti."
    ]
   }
  },
  "Catarifrangente della Bici": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, il catarifrangente della bici di {A} acchiappa un filo di luna e segna la scala.",
     "Il portone sbatte: nel catarifrangente di {A} brillano due occhi. È il gatto di casa, che fa strada."
    ],
    "perde": [
     "Il portone sbatte, il catarifrangente salta di mano a {A} e rotola in una fessura del pavimento per sempre."
    ],
    "ferito": [
     "{A} stringe così forte il catarifrangente, al botto del portone, che la mano non si apre fino a colazione."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, il catarifrangente di {A} luccica e il fantasma frena: pensa che arrivi un ciclista.",
     "Al buio un raggio di luna sul catarifrangente di {A} finisce negli occhi della bambola, che si volta."
    ],
    "perde": [
     "Al buio il fantasma del Conte prende il catarifrangente di {A}: è una medaglia, dice, e se l'appunta."
    ],
    "ferito": [
     "{A} fissa il catarifrangente che brilla nel buio e adesso vede puntini rossi dappertutto."
    ],
    "male": [
     "Al buio {A} rimette il catarifrangente sulla bici per provarlo, fa due pedalate e poi altre tremila: casa."
    ]
   }
  },
  "Filo di Lucine con Una Sola Accesa": {
   "tag": "",
   "portone": {
    "ok": [
     "Si chiude il portone, {A} alza il filo di lucine con una sola accesa: quella basta per il gradino.",
     "Il fantasma del Conte, al botto del portone, si commuove per l'unica lucina accesa sul filo di {A}."
    ],
    "perde": [
     "Sbatte il portone, {A} strattona il filo di lucine e anche l'ultima lampadina si fulmina."
    ],
    "ferito": [
     "Il portone sbatte, {A} si annoda nel filo di lucine e adesso cammina per la villa a passettini."
    ]
   },
   "luci": {
    "ok": [
     "Quell'unica lucina accesa sul filo di {A} pare una stella cadente e i fantasmi esprimono desideri.",
     "Al buio {A} appende il filo di lucine: la bambola si siede a fissare l'unica accesa e non si sposta più."
    ],
    "perde": [
     "Il fantasma del Conte, nel buio, si porta via il filo di lucine di {A} per il suo lenzuolo elegante."
    ],
    "ferito": [
     "{A} inciampa al buio nel filo di lucine e si ritrova la caviglia impacchettata come un regalo."
    ],
    "male": [
     "Al buio {A} cerca una presa per il filo di lucine: la prima che funziona è al bar, accanto ai cornetti."
    ]
   }
  },
  "Candela a Forma di Sette": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone sbatte, {A} accende la candela a forma di sette: il fantasma conta fino a sette e si addormenta.",
     "Col portone sbattuto, la candela a forma di sette di {A} trova la porta numero sette: la cucina."
    ],
    "perde": [
     "Il portone sbatte, la candela a forma di sette si spezza in mano a {A}: ora è un uno e mezzo."
    ],
    "ferito": [
     "Il portone sbatte, {A} stringe la candela a forma di sette e adesso il dito resta piegato a sette."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, {A} accende la candela a forma di sette: la bambola compie proprio sette anni, e fa festa.",
     "Nel buio {A} mostra la candela a sette al fantasma, che si ricorda l'appuntamento alle sette e corre via."
    ],
    "perde": [
     "Saltata la luce, il fantasma della soffitta prende la candela a sette di {A} per il compleanno di una mummia."
    ],
    "ferito": [
     "La candela a forma di sette sgocciola nel buio e a {A} resta il nasino di cera."
    ],
    "male": [
     "Al buio {A} bussa coi vicini del numero sette con la candela in mano: «Giusto in tempo per il dolce!»."
    ]
   }
  },
  "Semaforo Giocattolo": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} accende il semaforo giocattolo sul verde e i topolini liberano la scala.",
     "Portone sbarrato! Col rosso del semaforo giocattolo {A} ferma il fantasma del Conte, che aspetta disciplinato."
    ],
    "perde": [
     "Il portone sbatte, il semaforo giocattolo di {A} si spezza e le tre palline rotolano in cantina."
    ],
    "ferito": [
     "Il portone sbatte, il semaforo giocattolo si blocca sul rosso e pure {A}: riparte solo se dicono «verde»."
    ]
   },
   "luci": {
    "ok": [
     "Va via la luce, {A} mette il semaforo giocattolo sul rosso e la bambola si ferma, obbediente.",
     "Tra le ombre, il semaforo giocattolo di {A} fa giallo e i fantasmi rallentano tutti, anche quelli pigri."
    ],
    "perde": [
     "A luci saltate, il fantasma della soffitta porta il semaforo giocattolo di {A} a regolare il traffico lassù."
    ],
    "ferito": [
     "Il semaforo giocattolo cambia colore nel buio e la faccia di {A} cambia con lui: verde di paura."
    ],
    "male": [
     "La villa resta al buio, il semaforo giocattolo fa verde e {A} obbedisce: dritto fino a casa."
    ]
   }
  },
  "Sveglia Digitale": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e coi numeri verdi della sveglia digitale {A} trova la strada per la cucina.",
     "Il portone sbatte e parte la sveglia digitale di {A}: il fantasma del Conte salta fino al soffitto. ¦ Buongiorno!"
    ],
    "perde": [
     "Il portone sbatte, la sveglia digitale di {A} vola nel vaso dei fiori e fa l'ultimo «bip» sott'acqua."
    ],
    "ferito": [
     "Suona la sveglia digitale proprio col botto del portone: {A} da ora risponde a tutti «cinque minuti»."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, la sveglia digitale di {A} segna mezzanotte e il fantasma, preciso, va a dormire.",
     "Al buio {A} fa trillare la sveglia digitale e il fantasma della soffitta scende a protestare in vestaglia."
    ],
    "perde": [
     "Il fantasma del Conte, che vuole dormire, sotterra la sveglia digitale di {A} nel vaso delle felci."
    ],
    "ferito": [
     "La sveglia digitale suona nel buio proprio nell'orecchio di {A}, che risponde «pronto?» al vuoto."
    ],
    "male": [
     "Saltano le luci e la sveglia digitale di {A} si azzera: non suona più, e si dorme fino a mezzogiorno."
    ]
   }
  },
  "Naso Rosso da Renna": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} accende il naso rosso da renna e l'atrio si illumina un naso alla volta.",
     "Il portone sbatte, il naso rosso da renna di {A} si accende e il fantasma chiede notizie di Babbo Natale."
    ],
    "perde": [
     "Il portone sbatte, a {A} scappa uno starnuto e il naso rosso da renna vola giù per una grata, per sempre."
    ],
    "ferito": [
     "Il portone sbatte e il naso rosso da renna si incastra sul naso di {A}: a ogni starnuto suona un campanellino."
    ]
   },
   "luci": {
    "ok": [
     "Col naso rosso da renna {A} fa da capofila nel buio, e i fantasmi seguono come una slitta.",
     "La bambola ride così tanto del naso rosso da renna di {A} che si dimentica di avanzare."
    ],
    "perde": [
     "Il fantasma del Conte, al buio, si mette il naso da renna di {A} e va a fare il clown in soffitta."
    ],
    "ferito": [
     "Il naso da renna lampeggia davanti agli occhi di {A}, che ora vede rosso ovunque."
    ],
    "male": [
     "Saltano le luci, dal cielo vedono il naso rosso di {A}: «Ci manca una renna!». La slitta riparte al completo."
    ]
   }
  },
  "Stellina di Capodanno": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone sbatte e {A} disegna un cuore di luce con la stellina di Capodanno: il fantasma arrossisce.",
     "Sbatte il portone, ma la stellina di Capodanno di {A} sfrigola allegra e tutti contano: tre, due, uno!"
    ],
    "perde": [
     "Quando il portone sbatte, {A} accende la stellina di Capodanno: brucia in un soffio e resta un filo nero."
    ],
    "ferito": [
     "La stellina di Capodanno scoppietta al botto del portone e {A} si ritrova le lentiggini di fuliggine."
    ]
   },
   "luci": {
    "ok": [
     "Di colpo è tutto nero e {A} scrive «VIA» in aria con la stellina di Capodanno: il fantasma obbedisce.",
     "La casa è nera, ma la stellina di Capodanno di {A} fa scappare la bambola, che teme per i riccioli."
    ],
    "perde": [
     "Senza una lampadina, il fantasma del Conte soffia sulla stellina di Capodanno di {A}: finita, ed era l'ultima."
    ],
    "ferito": [
     "La stellina di Capodanno sibila nel buio e a {A} restano le orecchie che fischiano."
    ],
    "male": [
     "Casa nera come la pece: {A} esce a finire la stellina in piazza, parte il veglione e balla fino al sole."
    ]
   }
  },
  "Portachiavi con la Lucina": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} accende il portachiavi con la lucina: un puntino, proprio sull'interruttore.",
     "Il portone sbatte: la lucina del portachiavi di {A} scopre il fantasma col lenzuolo preso nella porta. ¦ Ahia!"
    ],
    "perde": [
     "Il portone sbatte e il portachiavi con la lucina di {A} resta nella serratura. Dalla parte di fuori."
    ],
    "ferito": [
     "Il portone sbatte, {A} preme così forte la lucina del portachiavi che il pollice ha preso la forma del tasto."
    ]
   },
   "luci": {
    "ok": [
     "Al buio {A} fa tintinnare il portachiavi: il fantasma pensa che sia tornato il padrone e rimette in ordine.",
     "Nel buio la lucina del portachiavi di {A} trova il gettone perduto della bambola, che ringrazia."
    ],
    "perde": [
     "Al buio il fantasma del Conte prende il portachiavi di {A}: cerca la chiave del frigorifero da un secolo."
    ],
    "ferito": [
     "La lucina del portachiavi si spegne ogni tre secondi, {A} fa un salto ogni volta: adesso ha il singhiozzo."
    ],
    "male": [
     "Di colpo non si vede niente: {A} ha in mano le chiavi di casa e, già che c'è, va ad aprire la propria porta."
    ]
   }
  },
  "Ombrello con le Lucine": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} apre l'ombrello con le lucine e gira per l'atrio sotto il proprio cielo stellato.",
     "Il portone sbatte e {A} apre l'ombrello con le lucine: il fantasma chiede se piove e si infila sotto."
    ],
    "perde": [
     "Il portone si chiude sull'ombrello con le lucine di {A}: stecche piegate e lucine addio."
    ],
    "ferito": [
     "L'ombrello si apre di scatto col botto del portone e a {A} resta una ciocca dritta come un'antenna."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, l'ombrello con le lucine di {A} gira e la bambola si ferma a contare le stelline.",
     "Al buio {A} balla con l'ombrello con le lucine come in un film e il fantasma suona il violino."
    ],
    "perde": [
     "Il fantasma del Conte, col favore del buio, prende l'ombrello con le lucine di {A} e va sul tetto."
    ],
    "ferito": [
     "Saltano le luci e l'ombrello con le lucine si richiude sul naso di {A}, che ora parla come una paperella."
    ],
    "male": [
     "Al buio {A} apre l'ombrello con le lucine e una folata porta via tutti e due, fino alla fermata del tram."
    ]
   }
  },
  "Macchinina coi Fari": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} fa partire la macchinina coi fari: va avanti e suona il clacson ai quadri.",
     "La macchinina coi fari di {A} scatta al botto del portone e il fantasma del Conte salta di lato."
    ],
    "perde": [
     "Il portone si chiude sulla macchinina coi fari di {A}: ruote storte e fari spenti per sempre."
    ],
    "ferito": [
     "Il portone sbatte, {A} mette un piede sulla macchinina coi fari e adesso cammina come un pinguino."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, {A} manda la macchinina coi fari in cucina: torna con un biscotto sul cofano.",
     "La macchinina coi fari di {A} gira attorno al fantasma del Conte finché lui deve sedersi."
    ],
    "perde": [
     "La macchinina coi fari di {A} imbocca il buco del topo nel buio e non torna più indietro."
    ],
    "ferito": [
     "La macchinina suona il clacson nel buio, {A} fa un salto e adesso ha la voce da trombetta."
    ],
    "male": [
     "Al buio la macchinina coi fari infila il portone e {A} la rincorre: alle otto sono ancora in tangenziale."
    ]
   }
  },
  "Tostapane Rovente": {
   "tag": "",
   "portone": {
    "ok": [
     "Si chiude da solo il portone e {A} accende il tostapane rovente: la griglia rossa fa luce e profumo di pane.",
     "Sbatte il portone, saltano le fette dal tostapane di {A}, e il fantasma del Conte si ferma a fare colazione."
    ],
    "perde": [
     "Che colpo, il portone, e il tostapane rovente di {A} vola nella pozzanghera: fzzz, fine dei toast."
    ],
    "ferito": [
     "Per il tonfo del portone il tostapane rovente sputa una fetta sulla fronte di {A}: impronta a quadretti."
    ]
   },
   "luci": {
    "ok": [
     "Va via la luce, ma il tostapane di {A} resta rosso e il fantasma ci si scalda le mani. ¦ Grazie.",
     "Saltano le luci, il tostapane di {A} lancia una fetta e la bambola la prende al volo: fa merenda e si siede."
    ],
    "perde": [
     "A luci saltate, il fantasma della soffitta porta di sopra il tostapane di {A} per i suoi spuntini notturni."
    ],
    "ferito": [
     "Saltano le luci, {A} si specchia nel tostapane rovente: adesso ha la frangia tostata."
    ],
    "male": [
     "Il contatore si arrende e {A} porta il tostapane alla vicina per una presa e resta lì a fare colazione."
    ]
   }
  },
  "Spazzolino che Lampeggia": {
   "tag": "",
   "portone": {
    "ok": [
     "BUM, portone chiuso: {A} accende lo spazzolino che lampeggia e al Conte viene voglia di lavarsi i denti.",
     "Sbam! Lo spazzolino di {A} lampeggia e il fantasma, fissato con l'igiene, fa strada fino al lavandino."
    ],
    "perde": [
     "Che colpo, il portone: lo spazzolino che lampeggia cade a {A} e finisce in un vaso pieno di terra."
    ],
    "ferito": [
     "Il portone sbatte mentre {A} usa lo spazzolino che lampeggia: ora ha la schiuma fino alle orecchie."
    ]
   },
   "luci": {
    "ok": [
     "Black-out in villa, e {A} insegna alla bambola a lavarsi i denti a tempo di lampeggio: che pace.",
     "Saltano le luci, il fantasma del Conte prova lo spazzolino di {A}: denti pulitissimi, e poi si va a letto."
    ],
    "perde": [
     "Saltata la luce, il fantasma della soffitta chiede in prestito lo spazzolino di {A} e ci pulisce le catene."
    ],
    "ferito": [
     "Al buio {A} scambia lo spazzolino che lampeggia per il pettine: ora i capelli sanno di menta e stanno dritti."
    ],
    "male": [
     "Con lo spazzolino in mano {A} si lava i denti, e per abitudine poi va a letto: il proprio, a tre isolati."
    ]
   }
  },
  "Bacchetta da Fatina": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} agita la bacchetta da fatina e la stellina colora l'atrio di rosa. ¦ Trilin!",
     "Davanti alla bacchetta da fatina di {A} il fantasma del Conte, per educazione, si finge rana."
    ],
    "perde": [
     "Il portone sbatte, la stellina della bacchetta da fatina di {A} si stacca e finisce in un tombino."
    ],
    "ferito": [
     "Il portone sbatte, {A} agita la bacchetta da fatina al contrario e si ritrova con la voce da cartone animato."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} dà un colpo di bacchetta da fatina proprio mentre la luce torna: applausi.",
     "Al buio {A} tocca la bambola con la bacchetta da fatina: lei si crede Cenerentola e va a cercare la scarpetta."
    ],
    "perde": [
     "La bambola vuole fare la principessa: chiede in prestito la bacchetta da fatina di {A} e non la ridà."
    ],
    "ferito": [
     "La bacchetta da fatina fa «trilin» a raffica nel buio e a {A} viene il singhiozzo a ritmo."
    ],
    "male": [
     "Saltano le luci, {A} agita la bacchetta da fatina e dice «a casa!»: fuori suona il clacson, è il papà."
    ]
   }
  },
  "Lume Fatto con un Mandarino": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} accende il lume di mandarino: profumo di agrumi e il gradino si vede.",
     "Il fantasma del Conte, al botto del portone, annusa il lume di mandarino di {A} e torna bambino."
    ],
    "perde": [
     "Sbatte il portone, il lume di mandarino si spiaccica e a {A} resta in mano solo una spremuta."
    ],
    "ferito": [
     "Il portone sbatte e {A} strizza il lume di mandarino: uno schizzo nell'occhio, che ora resta chiuso a metà."
    ]
   },
   "luci": {
    "ok": [
     "Al buio il lume di mandarino di {A} profuma di Natale: i fantasmi si siedono intorno a raccontare storie.",
     "{A} accende il lume di mandarino e offre uno spicchio alla bambola, che si mette buona."
    ],
    "perde": [
     "Saltano le luci e la bambola sbuccia il lume di mandarino di {A}: era proprio l'ora della sua merenda."
    ],
    "ferito": [
     "Saltano le luci, {A} si china sul lume di mandarino e una nuvoletta di fumo porta uno starnuto dietro l'altro."
    ],
    "male": [
     "Il lume di mandarino si spegne, {A} esce a prendere altra frutta e trova il mercato aperto: spesa e colazione."
    ]
   }
  },
  "Giubbino Catarifrangente": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone sbatte, {A} infila il giubbino catarifrangente: il fantasma crede che arrivi un vigile e si scusa.",
     "Dopo il botto del portone, un filo di luna sul giubbino catarifrangente di {A} mostra la via della cucina."
    ],
    "perde": [
     "Il portone sbatte sul giubbino catarifrangente di {A}: la zip si impiglia e resta appeso fuori."
    ],
    "ferito": [
     "Appena sbatte il portone, {A} tira su la zip del giubbino fino al naso e ora parla a denti stretti."
    ]
   },
   "luci": {
    "ok": [
     "Puf, villa spenta, e {A} col giubbino catarifrangente dirige il traffico: tre fantasmi stanno al rosso.",
     "Nel buio un raggio di luna sul giubbino di {A} fa da faro e la bambola, abbagliata, cambia strada."
    ],
    "perde": [
     "Al buio il fantasma del Conte sequestra il giubbino di {A} per andare in bicicletta di notte."
    ],
    "ferito": [
     "Saltano le luci, {A} si vede nello specchio col giubbino catarifrangente e lancia un urlo: voce finita."
    ],
    "male": [
     "Il giubbino catarifrangente di {A} si vede dalla strada: c'è un ingorgo, e qualcuno deve dirigere il traffico."
    ]
   }
  },
  "Unghie Fosforescenti": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone fa sbam: {A} alza le unghie fosforescenti e il fantasma, credendo siano stelle, applaude.",
     "Sbam, il portone! Con le unghie fosforescenti {A} fa il segno «di qua» e trova le scale."
    ],
    "perde": [
     "BUM! Per il botto del portone {A} si aggrappa alla maniglia e le unghie fosforescenti restano tutte lì."
    ],
    "ferito": [
     "Il portone sbatte, {A} si mangia le unghie fosforescenti per lo spavento: ora brilla il sorriso."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, {A} agita le unghie fosforescenti come lucciole e la bambola vuole la stessa manicure.",
     "Senza una lampadina, le unghie di {A} disegnano in aria un mostro, e il Conte scappa dal suo stesso ritratto."
    ],
    "perde": [
     "Saltano le luci, la Contessa del quadro vuole le unghie fosforescenti di {A}: erano finte, e adesso sono sue."
    ],
    "ferito": [
     "In mezzo al nero, {A} si gratta il naso con le unghie fosforescenti e si spaventa della sua stessa mano."
    ],
    "male": [
     "Niente più corrente: {A} va dall'estetista a rifare le unghie fosforescenti e si addormenta in poltrona."
    ]
   }
  },
  "Pennello con la Vernice Fosforescente": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} intinge il pennello nella vernice fosforescente e traccia frecce fino al divano.",
     "Col pennello fosforescente {A} disegna i baffi al ritratto dell'atrio, che ora si vede benissimo."
    ],
    "perde": [
     "Il portone sbatte e il pennello fosforescente di {A} cade nella fontana dell'atrio: ora brilla lei."
    ],
    "ferito": [
     "Il portone fa schizzare il pennello e {A} si ritrova con le sopracciglia verdi che brillano."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci e {A} dipinge un sorriso fosforescente sul fantasma del Conte: ora si vede sempre dov'è.",
     "Al buio le impronte fosforescenti fatte da {A} col pennello svelano il giro della bambola. ¦ Beccata."
    ],
    "perde": [
     "Il fantasma del Conte ruba a {A} il pennello fosforescente per rinfrescarsi il lenzuolo."
    ],
    "ferito": [
     "{A} si gratta il naso col pennello fosforescente e ora, nel buio, fa lume come una lucciola."
    ],
    "male": [
     "Al buio {A} dipinge frecce fosforescenti per ritrovare la cucina, ma le segue al contrario: è in strada."
    ]
   }
  },
  "Cartello «Uscita» Staccato dal Muro": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} alza il cartello «Uscita»: la freccia verde illumina la via del divano.",
     "{A} agita il cartello «Uscita» e il fantasma del Conte, educatissimo, lascia libero l'atrio."
    ],
    "perde": [
     "Sbatte il portone, il cartello «Uscita» cade di mano a {A} e si spacca in due pezzi spenti."
    ],
    "ferito": [
     "Il portone sbatte e {A} si abbaglia col cartello «Uscita»: adesso va solo nella direzione della freccia."
    ]
   },
   "luci": {
    "ok": [
     "I mostri leggono il cartello «Uscita» in mano a {A} e, obbedienti, se ne vanno in soffitta.",
     "Saltano le luci: {A} gira il cartello «Uscita» verso il giardino, e tre fantasmi escono in fila, ringraziando."
    ],
    "perde": [
     "Il fantasma del Conte reclama nel buio il cartello «Uscita» di {A}: era il suo, e se lo riprende."
    ],
    "ferito": [
     "Saltano le luci e il cartello «Uscita» colora {A} di verde da capo a piedi: per un'ora sembra un pisello."
    ],
    "male": [
     "Saltano le luci, si vede solo il cartello «Uscita»: {A} fa quello che c'è scritto."
    ]
   }
  },
  "Videogioco Tascabile": {
   "tag": "",
   "portone": {
    "ok": [
     "Che botto, il portone! Così {A} accende il videogioco tascabile e il suo schermino illumina il primo scalino.",
     "Il portone sbatte, {A} passa il videogioco tascabile al fantasma del Conte: ora pensa solo al livello due."
    ],
    "perde": [
     "BUM! Per il botto del portone il videogioco tascabile di {A} cade e la cartuccia salta nel camino."
    ],
    "ferito": [
     "Col portone che sbatte, {A} preme i tasti a raffica e il pollice continua a giocare da solo."
    ]
   },
   "luci": {
    "ok": [
     "Black-out in villa: lo schermo del videogioco tascabile di {A} illumina il fantasma, che vuole il turno.",
     "Saltano le luci, il videogioco tascabile di {A} fa «pling» e la bambola corre a cercare la moneta. In cantina."
    ],
    "perde": [
     "Saltata la luce, il fantasma della soffitta chiede una partita e non restituisce più il videogioco di {A}."
    ],
    "ferito": [
     "Saltano le luci, sul videogioco compare «game over» e a {A} resta il broncio per tutta la notte."
    ],
    "male": [
     "Tutto spento: il videogioco si scarica, {A} va a casa a ricaricarlo e si addormenta lì."
    ]
   }
  },
  "Torcia da Bambola": {
   "tag": "",
   "portone": {
    "ok": [
     "Che botto, il portone! Così {A} accende la torcia da bambola e il fascio, piccino, trova giusto la pantofola.",
     "Il portone sbatte: la bambola vede in mano a {A} la torcia della sua misura e fa da guida. ¦ Che gentile."
    ],
    "perde": [
     "Si chiude di schianto il portone: la torcia da bambola cade a {A} e un topo la porta nella sua casetta."
    ],
    "ferito": [
     "Al botto del portone {A} stringe la torcia da bambola tra due dita e la mano resta a pinzetta."
    ]
   },
   "luci": {
    "ok": [
     "Che buio, di colpo! Ma la torcia da bambola di {A} illumina il servizio da tè e la bambola offre una tazzina.",
     "Nelle stanze spente, {A} punta la torcia da bambola sul muro e il ragno, ingigantito, saluta e se ne va."
    ],
    "perde": [
     "Con la casa spenta, la bambola si riprende la torcia da bambola, che era sua, e {A} non discute."
    ],
    "ferito": [
     "Saltano le luci, {A} strizza gli occhi per vedere con la torcia da bambola: ora restano due fessure."
    ],
    "male": [
     "Al buio la torcia da bambola fa un puntino solo: {A} lo segue fuori dal cancello prima di accorgersene."
    ]
   }
  },
  "Lampadina Senza Lampada": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} tiene in mano la lampadina senza lampada: fa un lampo e illumina per un secondo.",
     "Il portone sbatte, {A} agita la lampadina e il fantasma del Conte, credendola accesa, si mette in posa."
    ],
    "perde": [
     "Il portone sbatte, la lampadina senza lampada scivola a {A}: «ploc», vetro ovunque."
    ],
    "ferito": [
     "Il portone sbatte, {A} cerca una presa con la lampadina in mano: trova il tavolo, col ginocchio."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, {A} si mette la lampadina sulla testa: il fantasma crede che abbia un'idea, e scappa.",
     "Saltano le luci, {A} strofina la lampadina sul maglione: fa una scintilla, e la bambola dice «Oooh»."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte chiede la lampadina di {A}: gli serve per il suo lampadario."
    ],
    "ferito": [
     "Nel buio {A} inciampa con la lampadina in mano e, per salvarla, batte il gomito."
    ],
    "male": [
     "Saltano le luci, a {A} viene un'idea: andare a casa a prendere la lampada. ¦ E restarci."
    ]
   }
  },
  "Brillantini": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} lancia una manciata di brillantini: l'atrio scintilla come una torta.",
     "Il portone sbatte, {A} soffia sui brillantini e il fantasma del Conte, ricoperto, si vede benissimo."
    ],
    "perde": [
     "Il portone sbatte, il vento soffia via i brillantini di {A}: sono dappertutto, uno per stanza."
    ],
    "ferito": [
     "Il portone sbatte e {A} si riempie il naso di brillantini: starnuti luccicanti a raffica."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente e {A} sparge brillantini sul pavimento: si vedono le orme del fantasma.",
     "La villa è al buio, ma i brillantini di {A} luccicano alla luna e la bambola si ferma ad ammirarli."
    ],
    "perde": [
     "Saltano le luci, {A} butta tutti i brillantini addosso al fantasma: lui adesso brilla, e se ne va contento."
    ],
    "ferito": [
     "Saltano le luci, {A} si mette i brillantini in faccia per farsi vedere: ora prudono anche le ciglia."
    ],
    "male": [
     "Saltano le luci, {A} segue una scia di brillantini: era quella dell'andata, e riporta a casa."
    ]
   }
  },
  "Tazza che Brilla al Buio": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} alza la tazza che brilla al buio: si vedono le scale, e la cioccolata è calda.",
     "Il portone sbatte, la tazza luminosa di {A} indica la strada per la cucina, col profumo di latte."
    ],
    "perde": [
     "Il portone sbatte, la tazza che brilla di {A} si sfascia sul pavimento: verde finito."
    ],
    "ferito": [
     "Il portone sbatte, {A} sobbalza e la cioccolata pure: dita scottate, che però sanno di cacao."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} riempie la tazza luminosa di latte: la bambola chiede la merenda e si siede.",
     "La villa è al buio, ma la tazza di {A} brilla: il fantasma del Conte offre tè con lo zucchero."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte si prende la tazza di {A} per il tè delle cinque di notte."
    ],
    "ferito": [
     "Al buio {A} beve dalla tazza che brilla: brillava la tazza, ma anche quello che c'era dentro. Lingua verde."
    ],
    "male": [
     "Saltano le luci, la tazza di {A} è vuota e il latte è finito: a casa ce n'è, e c'è pure il letto."
    ]
   }
  },
  "Termometro Luminoso": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} scuote il termometro luminoso: un bastoncino verde guida fino al camino.",
     "Il portone sbatte e il termometro luminoso di {A} indica il punto più caldo: la cucina."
    ],
    "perde": [
     "Il portone sbatte, il termometro luminoso di {A} cade e si spezza: lucina finita."
    ],
    "ferito": [
     "Il portone sbatte, {A} col termometro luminoso in bocca stringe i denti: lingua verde fino a domani."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} misura la febbre al fantasma del Conte col termometro: freddissimo, va a letto.",
     "Saltano le luci, {A} segue il termometro luminoso dove segna più caldo: ecco il camino acceso."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte ha il raffreddore e si prende il termometro di {A}."
    ],
    "ferito": [
     "Nel buio il termometro di {A} segna 40: sarà la paura, ma ora si suda a fontana."
    ],
    "male": [
     "Saltano le luci, il termometro di {A} segna trentotto di fifa: a casa, a letto, col brodino."
    ]
   }
  },
  "Bottone Luccicante": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} lucida il bottone luccicante: un puntino d'oro fa da guida.",
     "Il portone sbatte, {A} mostra il bottone luccicante: il fantasma ne ha perso uno, e fa strada, gentile."
    ],
    "perde": [
     "Il portone sbatte, il bottone luccicante di {A} salta via dalle dita e va sotto il termosifone."
    ],
    "ferito": [
     "Il portone sbatte e {A} stringe il bottone così forte che resta il disegno nel palmo."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} fa girare il bottone sul tavolo: tutti i fantasmi guardano la trottola.",
     "Saltano le luci, il bottone di {A} luccica: la Contessa del quadro controlla se è suo, e si distrae."
    ],
    "perde": [
     "Saltano le luci, la Contessa del quadro riconosce il bottone del suo vestito e lo riprende da {A}."
    ],
    "ferito": [
     "Saltano le luci, {A} si cuce il bottone al buio: adesso è cucito al pigiama, e il pollice pure."
    ],
    "male": [
     "Saltano le luci, il bottone rotola fuori dalla porta: {A} lo rincorre per tutta la discesa, fino in paese."
    ]
   }
  },
  "Carta delle Caramelle Lucida": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} alza la carta delle caramelle e la luna ci rimbalza fin sulle scale.",
     "Il portone sbatte e {A} fa crocchiare la carta lucida: il fantasma del Conte si volta per la caramella."
    ],
    "perde": [
     "Il portone sbatte, uno spiffero porta via la carta lucida dalle dita di {A} fin dentro il camino."
    ],
    "ferito": [
     "Il portone sbatte e {A} si taglia il dito con la carta delle caramelle: cerottino urgente."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente e la carta lucida di {A} riflette la luna: il quadro della Contessa si fa lo specchio.",
     "La villa è al buio, ma {A} crocchia la carta delle caramelle e la bambola si gira per averne una."
    ],
    "perde": [
     "Saltano le luci, un topo sente odore di zucchero: la carta lucida di {A} adesso è una coperta da topo."
    ],
    "ferito": [
     "Saltano le luci, {A} si mette la carta lucida davanti agli occhi: mondo a colori, spigolo compreso."
    ],
    "male": [
     "Saltano le luci, {A} non lascia cartacce in giro: esce a cercare un cestino, e il portone si chiude."
    ]
   }
  },
  "Cucchiaio Lucidato": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} alza il cucchiaio lucidato: la luna ci si specchia e le scale si vedono.",
     "Il portone sbatte, {A} mostra il cucchiaio al fantasma del Conte che si vede al contrario e ride."
    ],
    "perde": [
     "Il portone sbatte, il cucchiaio di {A} vola sotto il pavimento e sparisce per sempre."
    ],
    "ferito": [
     "Il portone sbatte, {A} si guarda nel cucchiaio e si vede a testa in giù: capogiro."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} batte il cucchiaio sul bicchiere: i fantasmi si mettono a tavola e tacciono.",
     "La villa è al buio, ma il cucchiaio di {A} riflette la luna fin dentro la dispensa: trovata la marmellata."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte ha un budino e niente posate: ora ha il cucchiaio di {A}."
    ],
    "ferito": [
     "Saltano le luci, {A} si appende il cucchiaio al naso per ridere: non viene più via."
    ],
    "male": [
     "Saltano le luci, {A} col cucchiaio in mano ha fame: la minestra della mamma è a due strade da lì."
    ]
   }
  },
  "Anello Fosforescente della Merendina": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} alza il dito con l'anello fosforescente: un puntino verde guida la mano.",
     "Il portone sbatte e {A} agita l'anello della merendina: il fantasma del Conte fa un inchino al re."
    ],
    "perde": [
     "Il portone sbatte, l'anello della merendina di {A} sfila via e rotola in un buco del muro."
    ],
    "ferito": [
     "Il portone sbatte e {A} si stringe l'anello di plastica troppo forte: dito gonfio come un salsicciotto."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} fa segnali con l'anello fosforescente e il fantasma del Conte risponde a gesti.",
     "La villa è al buio, ma l'anello della merendina di {A} brilla: la bambola lo crede un anello vero."
    ],
    "perde": [
     "Saltano le luci, la bambola vede l'anello di {A} e dice «Sì, lo voglio». ¦ L'anello."
    ],
    "ferito": [
     "Nel buio {A} fissa l'anello verde così da vicino che gli occhi si incrociano."
    ],
    "male": [
     "Saltano le luci, l'anello della merendina fa venire fame a {A}: fuori c'è un distributore, dentro no."
    ]
   }
  },
  "Yo-yo Luminoso": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} fa scendere lo yo-yo luminoso: il raggio va su e giù per le scale.",
     "Il portone sbatte, {A} fa il giro del mondo con lo yo-yo luminoso e il fantasma del Conte applaude."
    ],
    "perde": [
     "Il portone si chiude sul filo dello yo-yo di {A}: lo yo-yo resta di là, per sempre."
    ],
    "ferito": [
     "Il portone sbatte e {A} lancia lo yo-yo troppo forte: torna dritto sulla fronte."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente e lo yo-yo di {A} disegna cerchi di luce: la bambola li conta e si calma.",
     "La villa è al buio, ma {A} fa il cagnolino con lo yo-yo luminoso: il quadro lo segue con gli occhi."
    ],
    "perde": [
     "Saltano le luci, il gatto nero vede una pallina che sale e scende: lo yo-yo di {A} è suo."
    ],
    "ferito": [
     "Saltano le luci, lo yo-yo si arrotola intorno a {A}, dieci giri: cammina a passettini."
    ],
    "male": [
     "Saltano le luci, lo yo-yo scappa giù per la collina: {A} ha il filo al dito, e va dove va lui."
    ]
   }
  },
  "Calzini Fluorescenti": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} si toglie le scarpe: i calzini fluorescenti illuminano ogni passo.",
     "Il portone sbatte e {A} fa la scivolata coi calzini fluorescenti: il fantasma del Conte applaude."
    ],
    "perde": [
     "Il portone sbatte e pizzica i calzini fluorescenti di {A}: restano lì sotto, si va avanti a piedi nudi."
    ],
    "ferito": [
     "Il portone sbatte e {A} scivola sul parquet con i calzini fluorescenti: gambe all'aria."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} mette i calzini fluorescenti sulle mani: due mostri di lana che spaventano il Conte.",
     "La villa è al buio, ma i calzini fluorescenti di {A} camminano da soli: il quadro ne resta incantato."
    ],
    "perde": [
     "Al buio {A} si toglie i calzini fluorescenti un minuto: la villa ne fa sparire uno, come le lavatrici."
    ],
    "ferito": [
     "Saltano le luci, {A} si guarda i calzini fluorescenti camminando, e non guarda lo stipite."
    ],
    "male": [
     "Saltano le luci, {A} esce coi calzini fluorescenti sull'erba: un gufo li segue, e la corsa finisce a casa."
    ]
   }
  },
  "Lumachina Luminosa": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} posa la lumachina luminosa sulla mano: piano piano fa strada.",
     "Il portone sbatte, la lumachina di {A} si accende e il fantasma del Conte, incantato, aspetta."
    ],
    "perde": [
     "Il portone sbatte e la lumachina di {A} si offende, si chiude nel guscio e spegne la luce per sempre."
    ],
    "ferito": [
     "Il portone sbatte e {A} si spaventa: la lumachina finisce sul naso e lascia la scia."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, la bambola segue la scia luminosa della lumachina di {A}: arriverà domani.",
     "La villa è al buio, ma {A} segue la scia della lumachina e ritrova il contatore."
    ],
    "perde": [
     "Saltano le luci, la lumachina di {A} trova una foglia di lattuga in giardino e non torna più."
    ],
    "ferito": [
     "Saltano le luci, la lumachina fa una passeggiata sul viso di {A}: solletico, e un sopracciglio incollato."
    ],
    "male": [
     "Saltano le luci, {A} segue la lumachina fuori dal cancello e, al suo passo, arriva a casa a mezzogiorno."
    ]
   }
  },
  "Tasto del Citofono Illuminato": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} preme il tasto del citofono: si accende e lo sente tutta la villa.",
     "Il portone sbatte e {A} suona il citofono illuminato: il fantasma del Conte risponde «Chi è?»."
    ],
    "perde": [
     "Il portone sbatte e il tasto del citofono di {A} cade dentro il muro: si sente «Chi è?», ma non si vede."
    ],
    "ferito": [
     "Il portone sbatte, {A} preme il tasto del citofono e non lo molla più: denti che ronzano."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, resta acceso solo il tasto del citofono di {A}: i fantasmi in cerchio, come a un falò.",
     "La villa è al buio e {A} suona il citofono: il quadro della Contessa risponde e racconta pettegolezzi."
    ],
    "perde": [
     "Saltano le luci, {A} preme troppe volte il citofono e il tasto si stacca in mano."
    ],
    "ferito": [
     "Saltano le luci, {A} preme il citofono e una voce risponde «Sono dietro di te»: singhiozzo per un'ora."
    ],
    "male": [
     "Saltano le luci, al citofono dicono «Scendi?», e {A} scende. ¦ Erano gli amici del bar."
    ]
   }
  },
  "Dadi Fosforescenti": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} tira i dadi fosforescenti: due puntini verdi mostrano la strada.",
     "Il portone sbatte, {A} lancia i dadi fosforescenti: il fantasma del Conte vuole la rivincita, e accende lui."
    ],
    "perde": [
     "Il portone sbatte, i dadi di {A} finiscono in un buco del pavimento, uno dietro l'altro."
    ],
    "ferito": [
     "Il portone sbatte, i dadi cadono e {A} ci cammina sopra, a piedi nudi: doppio ahi."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, {A} fa doppio sei coi dadi fosforescenti: il fantasma ha perso, e salta un turno.",
     "La villa è al buio, ma i dadi di {A} brillano: la bambola vuole giocare e si siede buona."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte bara al gioco e si tiene i dadi di {A}."
    ],
    "ferito": [
     "Saltano le luci, a {A} finisce un dado nella pantofola: zoppica, ogni passo un numero diverso."
    ],
    "male": [
     "Saltano le luci, {A} tira i dadi: «Pari resto, dispari vado». ¦ Sette."
    ]
   }
  },
  "Fischietto con la Lucina": {
   "tag": "r",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} soffia nel fischietto: lampi rossi e il fantasma del Conte si ferma.",
     "Il portone sbatte e il fischietto con la lucina di {A} dà il via: l'atrio si illumina a ogni fischio."
    ],
    "perde": [
     "Il portone sbatte e {A} fischia così forte che il fischietto si rompe e la lucina si spegne."
    ],
    "ferito": [
     "Il portone sbatte, {A} soffia nel fischietto con tutto il fiato: ora parla fischiando."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} fischia e fa lampeggiare: il fantasma del Conte si mette in fila come alla partita.",
     "La villa è al buio e il fischietto di {A} fa lampi: la bambola si ferma, rispetta l'arbitro."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte chiede il fischietto di {A} per arbitrare i lenzuoli."
    ],
    "ferito": [
     "Nel buio il fischietto lampeggia in faccia a {A}: puntini rossi agli occhi fino all'alba."
    ],
    "male": [
     "Saltano le luci, {A} fischia tre volte: fine della partita. È il regolamento, si va a casa."
    ]
   }
  },
  "Stella di Carta Argentata": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} alza la stella di carta argentata: un raggio di luna la fa brillare.",
     "Il portone sbatte, {A} appende la stella argentata e il fantasma del Conte esprime un desiderio."
    ],
    "perde": [
     "Il portone sbatte, lo spiffero accartoccia la stella di carta di {A} e la porta via."
    ],
    "ferito": [
     "Il portone sbatte e {A} si punge con una punta della stella: taglietto da carta."
    ]
   },
   "luci": {
    "ok": [
     "Saltano le luci, la stella di {A} riflette la luna: il fantasma esprime un desiderio, e se ne va pensieroso.",
     "La villa è al buio, ma la stella di {A} riflette la luce della finestra: fantasmi in fila a sognare."
    ],
    "perde": [
     "Saltano le luci, la bambola fa l'albero e le manca la punta: ora c'è la stella di {A}."
    ],
    "ferito": [
     "Saltano le luci, {A} si attacca la stella in fronte per farsi vedere: per staccarla, addio sopracciglia."
    ],
    "male": [
     "Saltano le luci, {A} segue la stella più luminosa: era un lampione, quello sotto casa."
    ]
   }
  },
  "Moneta Lucidissima": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude e {A} alza la moneta lucidissima: un raggio di luna rimbalza sulle scale.",
     "Il portone sbatte e {A} lancia la moneta lucidissima: dal «dlin» si capisce dove sono le scale."
    ],
    "perde": [
     "Il portone sbatte, la moneta lucidissima di {A} scivola e rotola sotto il pavimento."
    ],
    "ferito": [
     "Il portone sbatte, {A} lancia la moneta lucidissima in aria, al buio: torna giù, sul naso."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} lucida la moneta e il raggio di luna finisce dritto sul contatore.",
     "La villa è al buio, ma la moneta di {A} brilla: il fantasma del Conte la prende per un tesoro e si inchina."
    ],
    "perde": [
     "Saltano le luci, il fantasma del Conte, avaro da trecento anni, si prende la moneta di {A}."
    ],
    "ferito": [
     "Saltano le luci, {A} si mette la moneta sull'occhio come il Conte: ora il monocolo non si stacca."
    ],
    "male": [
     "Saltano le luci, {A} tira la moneta: «Se cade, si va a casa». ¦ È caduta."
    ]
   }
  },
  "Foto di una Lampada": {
   "tag": "",
   "portone": {
    "ok": [
     "Il portone si chiude, {A} mostra la foto di una lampada: il fantasma del Conte ha pietà, e accende lui.",
     "Il portone sbatte, {A} mostra la foto di una lampada e il quadro della Contessa scoppia a ridere."
    ],
    "perde": [
     "Il portone sbatte, la foto di una lampada di {A} vola nel camino e diventa cenere."
    ],
    "ferito": [
     "Il portone sbatte e {A} si taglia il pollice sul bordo della foto di una lampada."
    ]
   },
   "luci": {
    "ok": [
     "Salta la corrente, {A} tiene in alto la foto di una lampada: il fantasma, confuso, cerca l'interruttore.",
     "La villa è al buio, ma {A} mostra la foto di una lampada: la bambola ride tanto che resta seduta."
    ],
    "perde": [
     "Saltano le luci, la Contessa si annoia da sola sul muro: ora ha accanto la foto di {A}."
    ],
    "ferito": [
     "Saltano le luci, {A} fissa la foto della lampada aspettando che si accenda: occhi incrociati."
    ],
    "male": [
     "Saltano le luci, {A} guarda la foto della lampada, bella, accesa: è quella del suo salotto. Nostalgia, e via."
    ]
   }
  },
  "Aspirafantasmi dell'Inventore": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva ululando e {A} accende l'aspirafantasmi: gli risucchia mezzo lenzuolo.",
     "{A} punta il tubo sul fantasma del corridoio, che si aggrappa al lampadario e chiede scusa. ¦ Tre volte."
    ],
    "perde": [
     "L'aspirafantasmi ingoia il fantasma del corridoio, singhiozza e scoppia in mille viti: {A} ha solo il tubo."
    ],
    "ferito": [
     "{A} monta l'aspirafantasmi al contrario: il fantasma ride, e la polvere fa una parrucca grigia in testa."
    ],
    "male": [
     "L'aspirafantasmi parte da solo, trascina {A} giù per le scale e fino al cancello: la villa è già lontana."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro sospira: {A} accende l'aspirafantasmi e le ruba il sospiro a mezz'aria.",
     "La Contessa allunga la mano dal quadro e {A} le aspira il guanto: lei si ricompone in fretta."
    ],
    "perde": [
     "La Contessa allunga il cappello di piume nel tubo di {A}: l'aspirafantasmi tossisce e si ferma per sempre."
    ],
    "ferito": [
     "L'aspirafantasmi soffia indietro la polvere del quadro in faccia a {A}: starnuti a catena."
    ],
    "male": [
     "La Contessa, spettinata dal tubo, strilla così forte che {A} fugge in strada e ferma un autobus."
    ]
   }
  },
  "Armatura da Cavaliere": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del corridoio si lancia su {A}, sbatte contro l'armatura e suona come una pentola.",
     "{A} fa cigolare l'armatura: il fantasma del Conte la scambia per un vecchio amico e si mette a chiacchierare."
    ],
    "perde": [
     "Il fantasma del Conte vuole fare il cavaliere: si infila nell'armatura di {A} e marcia via."
    ],
    "ferito": [
     "Il fantasma bussa sull'elmo di {A}, dong dong: adesso le orecchie suonano da sole."
    ],
    "male": [
     "L'armatura pesa troppo: {A} cade a pancia in su davanti al fantasma e russa fino a mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce a pizzicare {A}: trova ferro ovunque e si sbuccia un'unghia.",
     "{A} abbassa la visiera con un CLANG: la Contessa non ha più nessuno da fissare e sbadiglia."
    ],
    "perde": [
     "La Contessa vuole l'armatura di {A} e la tira nel quadro pezzo per pezzo, con un bel CLANG."
    ],
    "ferito": [
     "Fare l'inchino alla Contessa in armatura costa caro: a {A} si blocca la schiena a squadra."
    ],
    "male": [
     "La Contessa ride del rumore di ferraglia: {A}, per la vergogna, marcia via fino in paese."
    ]
   }
  },
  "Treccia di Cento Agli": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva ululando: {A} gli sventola sotto il naso cento agli e lui fugge nel camino.",
     "Il fantasma del corridoio è raffreddato: {A} gli avvicina la treccia d'agli e il naso si stappa. Ringrazia."
    ],
    "perde": [
     "Il fantasma del Conte stacca gli agli uno a uno per il suo sugo: a {A} resta in mano solo lo spago."
    ],
    "ferito": [
     "Il fantasma scappa dalla treccia, ma {A} l'ha tenuta al collo troppo: ora profuma di bruschetta."
    ],
    "male": [
     "Il fantasma del Conte non sopporta la puzza: accompagna {A} fuori dal cancello e chiude a chiave."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa {A}, che le appende la treccia d'agli alla cornice: lei chiude occhi e naso.",
     "{A} si avvolge nella treccia come in una sciarpa: la Contessa del quadro, disgustata, guarda il soffitto."
    ],
    "perde": [
     "La Contessa allunga la mano, prende la treccia di {A} e la indossa come collana di gala. ¦ Profumata."
    ],
    "ferito": [
     "{A} si ripara dal quadro dietro la treccia d'agli: dopo un'ora gli occhi piangono a fontana."
    ],
    "male": [
     "La Contessa del quadro sventola il ventaglio contro la puzza d'aglio: {A} e la treccia volano in strada."
    ]
   }
  },
  "Talismano d'Oro Antico": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il talismano d'oro di {A} manda un bagliore: il fantasma del Conte si copre gli occhi e fa retromarcia.",
     "Il fantasma vede il talismano di {A} e ci si specchia: si trova bello, e per stanotte non ulula più."
    ],
    "perde": [
     "Arriva il fantasma, {A} stringe forte il talismano d'oro, che si scioglie: era cioccolato nella stagnola."
    ],
    "ferito": [
     "{A} scappa dal fantasma col talismano al collo, che pesa dieci chili: ora ha un collo da giraffa."
    ],
    "male": [
     "Il fantasma dice «Secondo me è finto». {A} vuole saperlo subito, e va a svegliare l'orefice in città."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro allunga la mano: il talismano di {A} brilla e lei si ritira, abbagliata.",
     "{A} fa dondolare il talismano davanti al quadro: la Contessa lo segue e si ipnotizza da sola."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro, prende il talismano di {A} e lascia lo scontrino. ¦ Del 1724."
    ],
    "ferito": [
     "Il riflesso del talismano rimbalza sulla cornice e centra {A} in un occhio: lacrime."
    ],
    "male": [
     "La Contessa del quadro riconosce il talismano: «È mio!». {A} lo lascia sul tavolo e corre fino in paese."
    ]
   }
  },
  "Specchio che Mostra i Fantasmi": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} mostra lo specchio al fantasma del corridoio: lui si vede il lenzuolo stropicciato e corre a stirarlo.",
     "Nello specchio {A} scopre che il fantasma ha le ciabatte coi pompon: lui arrossisce e se ne va."
    ],
    "perde": [
     "Il fantasma del Conte si prende lo specchio per farsi il ciuffo e non lo restituisce più a {A}."
    ],
    "ferito": [
     "Nello specchio {A} vede il fantasma a un centimetro dal naso: per lo spavento parte il singhiozzo."
    ],
    "male": [
     "Lo specchio mostra quaranta fantasmi in fila dietro {A}, che li conta, saluta e va a dormire in macchina."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa {A}, che le mette davanti lo specchio: si fanno gli occhiacci tra loro.",
     "{A} guarda il quadro nello specchio: la Contessa ha i bigodini. Per la vergogna non fissa più."
    ],
    "perde": [
     "La Contessa si vede nello specchio senza parrucca, urla e lo specchio di {A} va in mille pezzi."
    ],
    "ferito": [
     "{A} scruta il quadro nello specchio per un'ora senza battere ciglio: ora ha un tic all'occhio."
    ],
    "male": [
     "{A} guarda il quadro nello specchio: la Contessa fa l'occhiolino. Basta così, si va a dormire in albergo."
    ]
   }
  },
  "Cerchio di Sale Grosso": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} si mette dentro il cerchio di sale: il fantasma gira intorno, non trova l'entrata e rinuncia.",
     "Il fantasma del Conte chiede a {A} «Permesso?» sul bordo del cerchio di sale. La risposta: no."
    ],
    "perde": [
     "Il fantasma del Conte prende scopa e paletta e porta via tutto il sale di {A}. ¦ Tiene molto al pavimento."
    ],
    "ferito": [
     "Il fantasma arriva, {A} corre nel cerchio e scivola sul sale: atterraggio di sedere, e che ammaccatura."
    ],
    "male": [
     "Il fantasma gira intorno al cerchio, {A} si accorge che manca un pezzo e va a comprare altro sale. A piedi."
    ]
   },
   "quadro": {
    "ok": [
     "{A} traccia un cerchio di sale sotto il quadro: la Contessa, fissata con le pulizie, guarda solo quello.",
     "La mano della Contessa si allunga oltre il sale: {A} ci versa un pizzico e lei la ritira."
    ],
    "perde": [
     "La Contessa raccoglie tutto il sale con la mano: le serve per la pasta. {A} resta senza cerchio."
    ],
    "ferito": [
     "{A} resta in piedi nel cerchio per ore per non pestare il sale: ora ha le gambe di legno."
    ],
    "male": [
     "La Contessa urla che il sale sul tappeto persiano non si fa: {A} corre fuori e non rientra."
    ]
   }
  },
  "Contratto Firmato col Fantasma": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte sta per ululare: {A} gli mostra il contratto con la sua firma e lui tace subito.",
     "{A} legge la clausola tre: «Il venerdì non si spaventa». Il fantasma controlla il calendario e va via."
    ],
    "perde": [
     "Il fantasma del Conte controlla la data: il contratto di {A} è scaduto ieri. Ne fa mille coriandoli."
    ],
    "ferito": [
     "Il contratto era firmato con l'inchiostro simpatico: il fantasma ulula libero, e a {A} viene un ciuffo bianco."
    ],
    "male": [
     "{A} legge al fantasma anche le righe piccole: «Chi legge fin qui va a casa». Un contratto è un contratto."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa {A}, che le sventola il contratto: lei controlla il timbro e si gira.",
     "Il contratto del fantasma vale pure per i quadri: {A} lo incolla sulla tela e la Contessa sta zitta."
    ],
    "perde": [
     "La mano della Contessa prende il contratto di {A} e ci scrive la lista della spesa. ¦ Dipinta."
    ],
    "ferito": [
     "La Contessa del quadro vuole sentire tutte le clausole: {A} legge per ore, con voce da porta che cigola."
    ],
    "male": [
     "La Contessa del quadro cerca la sua firma sul contratto: non c'è. {A} ha dieci minuti per lasciare la villa."
    ]
   }
  },
  "Ferro di Cavallo Gigante": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte è pieno di catene: {A} alza il ferro di cavallo, e lui inciampa solo a guardarlo.",
     "{A} appende il ferro di cavallo sulla porta: il fantasma, superstizioso, gira i tacchi e va altrove."
    ],
    "perde": [
     "Arriva il fantasma, a {A} scivola il ferro di cavallo gigante: buca il pavimento e finisce in cantina."
    ],
    "ferito": [
     "{A} alza il ferro di cavallo contro il fantasma e se lo fa cadere sul piede: ora si va a saltelli."
    ],
    "male": [
     "Il fantasma ulula e il ferro porta fortuna: suona il telefono, {A} ha vinto un viaggio. Partenza ora."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa {A}, che appende il ferro di cavallo alla cornice: pesa, e lei guarda per terra.",
     "La mano della Contessa esce con gli anelli: il ferro di {A} li attira uno a uno, lei rinuncia."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro e prende il ferro di {A}: nel ritratto accanto c'è un cavallo scalzo."
    ],
    "ferito": [
     "{A} tiene il ferro alzato contro il quadro per un'ora: ora le braccia stanno a U."
    ],
    "male": [
     "La Contessa del quadro sente puzza di stalla: {A} riporta il ferro al cavallo, che sta in campagna."
    ]
   }
  },
  "Campana d'Argento": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula: {A} suona la campana d'argento e lui scatta sull'attenti, come a scuola.",
     "{A} fa din don con la campana: il fantasma del corridoio crede sia pronta la cena e va a sedersi."
    ],
    "perde": [
     "Il fantasma del Conte si innamora del suono, ruba la campana a {A} e se la lega al collo. ¦ Din."
    ],
    "ferito": [
     "{A} suona la campana in faccia al fantasma, che scappa. Il «din don» però resta nelle orecchie."
    ],
    "male": [
     "{A} suona la campana e arrivano tutti i fantasmi della villa, puntualissimi: corsa a casa della nonna."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa {A}: un colpo di campana e chiude gli occhi, le è venuto mal di testa.",
     "{A} suona la campana d'argento e la Contessa, per educazione, si alza in piedi dentro la cornice."
    ],
    "perde": [
     "La Contessa esce dalla cornice con un braccio e si tiene la campana di {A} per chiamare la serva."
    ],
    "ferito": [
     "{A} scuote la campana con troppa foga davanti al quadro: ora ha il braccio che dondola da solo."
    ],
    "male": [
     "{A} suona la campana e per la Contessa del quadro è ora di nanna: ninna nanna, e si dorme fino a pranzo."
    ]
   }
  },
  "Scudo del Re": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} alza lo scudo del Re: il fantasma del Conte riconosce lo stemma e fa un inchino fino a terra.",
     "Il fantasma vola addosso a {A}, rimbalza sullo scudo del Re e finisce nel cesto della biancheria."
    ],
    "perde": [
     "Il fantasma del Conte dice che lo scudo è di suo zio, lo strappa a {A} e se lo porta via."
    ],
    "ferito": [
     "{A} regge lo scudo del Re contro il fantasma per un'ora: ora ha un braccio più lungo dell'altro."
    ],
    "male": [
     "{A} scappa dal fantasma con lo scudo sulla schiena, come una tartaruga, fino in paese."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa vede il leone sullo scudo di {A} e abbassa gli occhi: col Re non si scherza.",
     "La mano della Contessa esce dal quadro: {A} le mette davanti lo scudo lucido e lei si vede le rughe."
    ],
    "perde": [
     "La Contessa allunga la mano e appende lo scudo di {A} nel quadro, sopra il camino. ¦ Era ora."
    ],
    "ferito": [
     "{A} alza lo scudo davanti al quadro e se lo dà sul mento: adesso i denti fanno «clac»."
    ],
    "male": [
     "«Quello scudo è della mia famiglia!», grida la Contessa del quadro: {A} lo molla e scappa in bici."
    ]
   }
  },
  "Acchiappasogni Gigante": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del corridoio carica e finisce nell'acchiappasogni di {A}: penzola tra le piume.",
     "{A} dondola l'acchiappasogni: il fantasma del Conte crede di sognare e va a coricarsi in soffitta."
    ],
    "perde": [
     "Il fantasma ci passa attraverso e si porta via la rete come cappello: a {A} resta il cerchio."
    ],
    "ferito": [
     "Il fantasma soffia sull'acchiappasogni e le piume arrivano al naso di {A}: starnuti a raffica."
    ],
    "male": [
     "{A} alza l'acchiappasogni contro il fantasma: dentro c'era un sogno bellissimo, e si dorme fino a mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa: {A} le mette davanti l'acchiappasogni e lei conta i buchi fino a crollare.",
     "La mano della Contessa esce a pizzicare {A} e si impiglia tra le piume: per liberarsi chiede scusa."
    ],
    "perde": [
     "La Contessa tira l'acchiappasogni di {A} nel quadro: farà da retina per la parrucca. ¦ Di gala."
    ],
    "ferito": [
     "La Contessa sospira forte e le piume volano in bocca a {A}: tosse fino a tardi."
    ],
    "male": [
     "La Contessa sbuffa, l'acchiappasogni fa vela e trascina {A} fuori dalla finestra, fino in paese."
    ]
   }
  },
  "Mantello dell'Invisibilità": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} si avvolge nel mantello invisibile: il fantasma del Conte ulula a una sedia e si sente ridicolo.",
     "Sotto il mantello {A} fa il solletico al fantasma del corridoio, che ride senza capire da dove."
    ],
    "perde": [
     "{A} si toglie il mantello invisibile un attimo per ridere del fantasma: chi lo ritrova più?"
    ],
    "ferito": [
     "Dal mantello spunta solo il naso di {A}: il fantasma, curioso, lo tira. Rosso e lungo."
    ],
    "male": [
     "Col mantello invisibile {A} esce dalla villa senza che nessuno lo noti, e va a dormire a casa."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro cerca {A} a destra e a sinistra: col mantello non c'è nessuno, e lei si stufa.",
     "Col mantello addosso {A} raddrizza la parrucca alla Contessa: lei crede sia il vento."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro e prende il mantello di {A}: adesso la cornice sembra vuota."
    ],
    "ferito": [
     "Con il mantello sugli occhi {A} non vede più la cornice e ci sbatte la fronte: bozzo."
    ],
    "male": [
     "Col mantello {A} sfugge al quadro, e pure all'appello: gli amici chiudono fuori chi non risponde."
    ]
   }
  },
  "Libro delle Formule Magiche": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} legge dal libro «Abracadabra, a cuccia!» e il fantasma del corridoio si accuccia scodinzolando.",
     "Il fantasma del Conte arriva: {A} trova la formula del solletico e lui si rotola a mezz'aria dal ridere."
    ],
    "perde": [
     "Il fantasma del Conte strappa il libro di mano a {A}: cercava da secoli una ricetta per il budino."
    ],
    "ferito": [
     "{A} legge la formula al contrario: il fantasma resta com'era, e in faccia spuntano due baffi verdi."
    ],
    "male": [
     "{A} sbaglia una sillaba del libro, finisce nel proprio letto a casa e ci resta fino a mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro sbuffa: {A} legge la formula della ninna nanna e lei russa nella cornice.",
     "{A} recita la formula del sorriso: la Contessa del quadro sfoggia un dentone d'oro e si copre la bocca."
    ],
    "perde": [
     "La Contessa allunga la mano, sfila il libro a {A} e lo sistema sotto il tavolo che zoppica."
    ],
    "ferito": [
     "{A} legge la formula sbagliata al quadro: la Contessa non cambia, la voce di chi legge sì. ¦ Quack."
    ],
    "male": [
     "{A} legge la ninna nanna al quadro, ad alta voce: si addormenta prima chi legge, fino a mezzogiorno."
    ]
   }
  },
  "Anello Antifantasmi": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} punta l'anello sul fantasma del corridoio: la gemma lampeggia, e lui si infila nel primo muro.",
     "Il fantasma del Conte si china a fare il baciamano all'anello di {A} e perde il filo dello spavento."
    ],
    "perde": [
     "Il fantasma del Conte chiede di vedere l'anello, lo infila al dito e {A} lo vede volare via."
    ],
    "ferito": [
     "L'anello si scalda appena arriva il fantasma: {A} passa la notte a soffiare sul dito."
    ],
    "male": [
     "Arriva il fantasma e l'anello, che ha paura, tira {A} per il dito: portone, cancello, casa."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa allunga la mano: l'anello di {A} fa un lampo verde e lei la nasconde dietro la schiena.",
     "La Contessa del quadro adora i gioielli: fissa l'anello di {A} e dimentica di fare paura."
    ],
    "perde": [
     "La Contessa sfila l'anello dal dito di {A}, se lo mette e lo ammira per tutta la notte."
    ],
    "ferito": [
     "{A} gira e rigira l'anello davanti al quadro: non esce più, e il dito diventa una melanzana."
    ],
    "male": [
     "La Contessa vede l'anello e dice «Sì, lo voglio!». {A} non aveva chiesto niente, e prende il primo treno."
    ]
   }
  },
  "Elmo Vichingo": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte piomba dall'alto e resta appeso per il lenzuolo alle corna dell'elmo di {A}.",
     "{A} calca l'elmo, urla come un vichingo e carica a testa bassa: il fantasma scappa nel muro."
    ],
    "perde": [
     "Il fantasma del Conte prova l'elmo di {A}, si sente un condottiero e parte a conquistare la cantina."
    ],
    "ferito": [
     "Il fantasma dà un colpetto a un corno: l'elmo gira come una trottola, e adesso gira tutto anche a {A}."
    ],
    "male": [
     "Con l'elmo calato sugli occhi {A} scappa dal fantasma, infila il portone e corre dritto fino a casa."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa l'elmo cornuto di {A}, crede sia entrata una mucca e sviene.",
     "{A} fa un inchino al quadro e le corna dell'elmo agganciano la cornice: la Contessa chiede pietà."
    ],
    "perde": [
     "La Contessa stacca i due corni dall'elmo di {A} e li usa come bigodini. ¦ Che riccioli."
    ],
    "ferito": [
     "A furia di fare il vichingo davanti al quadro, {A} perde la voce e può soltanto muggire."
    ],
    "male": [
     "La Contessa ride tanto dell'elmo che la villa trema: {A} se ne va in bici, con le corna in testa."
    ]
   }
  },
  "Tuta Spaziale": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte soffia gelo sulla tuta spaziale di {A}: dentro c'è un tepore da spiaggia.",
     "{A} in tuta spaziale fa un passo lento: il fantasma crede sia un alieno e chiede un selfie."
    ],
    "perde": [
     "Il fantasma trova la cerniera della tuta, ci entra e parte per la Luna: {A} resta in pigiama."
    ],
    "ferito": [
     "Arriva il fantasma, il casco della tuta si appanna e {A} non vede lo stipite: bernoccolo."
    ],
    "male": [
     "La tuta spaziale si gonfia e solleva {A} dal tetto: atterra nel prato del vicino e la notte è finita."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce a pizzicare: la tuta di {A} è così imbottita che lei pizzica solo aria.",
     "La Contessa del quadro fissa la tuta di {A}, crede che sia l'idraulico e gli indica il bagno."
    ],
    "perde": [
     "La mano della Contessa punge la tuta di {A} con la spilla: PSSS, ed è un palloncino sgonfio."
    ],
    "ferito": [
     "{A} fa un passo lunare davanti al quadro, ma qui la gravità c'è: ginocchio a melone."
    ],
    "male": [
     "{A} nella tuta spaziale sente la mamma alla radio: «Cena!». Parte a razzo verso casa."
    ]
   }
  },
  "Bacchetta del Grande Mago": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} agita la bacchetta: il lenzuolo del fantasma diventa rosa a pois e lui corre a nascondersi.",
     "Il fantasma del Conte ulula, {A} fa un giro di bacchetta e dall'ululato escono solo coriandoli."
    ],
    "perde": [
     "Il fantasma del Conte chiede di provare la bacchetta di {A} e sparisce nel muro senza renderla."
    ],
    "ferito": [
     "Dalla bacchetta parte una scintilla: il fantasma ride e a {A} restano le sopracciglia bruciacchiate."
    ],
    "male": [
     "{A} agita la bacchetta e il pigiama diventa un costume da pollo: così non si può restare, e via a casa."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa {A}: un colpo di bacchetta e le spuntano gli occhiali da sole.",
     "{A} punta la bacchetta sul quadro: la Contessa si ritrova in cuffia e grembiule, e si volta di vergogna."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro, prende la bacchetta di {A} e la usa per grattarsi la schiena."
    ],
    "ferito": [
     "La magia rimbalza sulla cornice e torna su {A}, che ora starnutisce bolle colorate."
    ],
    "male": [
     "{A} punta la bacchetta sul quadro e sbaglia mira: puff, in pigiama davanti al fornaio del paese."
    ]
   }
  },
  "Rete Acchiappafantasmi": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} lancia la rete: il fantasma del Conte finisce impigliato come un salame e chiede aiuto.",
     "Il fantasma attraversa i muri, ma la rete di {A} lo acciuffa per il lenzuolo: stavolta si arrende."
    ],
    "perde": [
     "Il fantasma si porta via la rete di {A} per andare a pescare nella fontana del giardino."
    ],
    "ferito": [
     "{A} lancia la rete al fantasma, la rete torna indietro: naso a quadretti."
    ],
    "male": [
     "{A} lancia la rete e ci finisce dentro: il fantasma, gentile, la fa rotolare fino alla fermata del bus."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce dal quadro: {A} le mette la rete intorno al polso e lei si arrende.",
     "{A} copre il quadro con la rete: la Contessa guarda fuori a quadretti e le viene il mal di testa."
    ],
    "perde": [
     "La Contessa ruba la rete di {A} e ci fa un velo da sposa. ¦ Con le maglie larghe."
    ],
    "ferito": [
     "{A} fa roteare la rete per spaventare il quadro, si avvolge e resta col capogiro."
    ],
    "male": [
     "La Contessa tira la rete da dentro il quadro. {A} non ci tiene a diventare un ritratto: primo autobus."
    ]
   }
  },
  "Erbe della Strega Buona": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva raffreddato: {A} gli prepara un infuso d'erbe e lui ringrazia commosso.",
     "{A} sparge le erbe della strega: il fantasma del corridoio starnutisce tanto da volare in soffitta."
    ],
    "perde": [
     "Il fantasma del Conte si mangia le erbe della strega come insalata: a {A} resta il sacchetto vuoto."
    ],
    "ferito": [
     "{A} brucia le erbe e il fantasma scappa, ma che fumo: ora c'è una voce da rana."
    ],
    "male": [
     "Le erbe calmano troppo: mentre il fantasma ulula, {A} si appisola e dorme fino a mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa, {A} le soffia vicino il profumo delle erbe: lei si rilassa e ronfa.",
     "Alla Contessa che sospira {A} offre una tisana d'erbe: lei racconta i suoi guai e smette di far paura."
    ],
    "perde": [
     "La mano della Contessa si prende le erbe di {A} per il cuscino profumato. ¦ E non ringrazia."
    ],
    "ferito": [
     "{A} si strofina le erbe sul viso per farsi coraggio davanti al quadro: ora ha il naso verde."
    ],
    "male": [
     "La Contessa del quadro annusa le erbe e ne ordina un altro mazzo: {A} va a raccoglierle nel bosco, al buio."
    ]
   }
  },
  "Pozione del Coraggio": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} beve un sorso di pozione e fa «BOO» al fantasma del Conte, che si rifugia dietro una tenda.",
     "Con la pozione in corpo {A} abbraccia il fantasma del corridoio, che da secoli non riceveva abbracci."
    ],
    "perde": [
     "Il fantasma si scola la pozione di {A}, diventa coraggiosissimo e va a sfidare la cantina."
    ],
    "ferito": [
     "{A} beve la pozione contro il fantasma in un sorso solo: frizza, e il singhiozzo non passa più."
    ],
    "male": [
     "La pozione dà a {A} troppo coraggio: basta fantasmi, si va a svegliare il sindaco per dirgliene quattro."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa, {A} beve la pozione e la fissa più forte: lei batte le palpebre per prima.",
     "Col coraggio in pancia {A} chiede alla Contessa l'età: lei si offende e si gira di spalle."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro e prende la pozione di {A}: deve parlare con suo marito."
    ],
    "ferito": [
     "{A} beve e fissa il quadro, poi la pozione finisce sul più bello: denti che battono fino a mattina."
    ],
    "male": [
     "{A} beve la pozione, saluta la Contessa del quadro e trova il coraggio di dirlo: «Ho sonno, vado a casa»."
    ]
   }
  },
  "Gong di Bronzo": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} fa BONG sul gong e il lenzuolo gli vola fino al soffitto.",
     "{A} picchietta il gong e il fantasma del corridoio, vanitoso, fa l'inchino: crede sia il suo ingresso."
    ],
    "perde": [
     "Il fantasma del Conte prende il gong di {A}: era il coperchio che gli mancava da trecento anni."
    ],
    "ferito": [
     "{A} suona il gong con la testa troppo vicina: il fantasma fugge, il BONG resta nelle orecchie."
    ],
    "male": [
     "Il BONG sveglia il paese: la mamma di {A} arriva in vestaglia e fine della nottata."
    ]
   },
   "quadro": {
    "ok": [
     "Ogni volta che la Contessa sbircia, {A} suona il gong: lei salta nella cornice e guarda altrove.",
     "BONG davanti al quadro: la Contessa sobbalza, perde la parrucca e {A} la vede pelata."
    ],
    "perde": [
     "La Contessa non sopporta il baccano: strappa il gong a {A} e lo butta dalla finestra."
    ],
    "ferito": [
     "{A} suona il gong davanti al quadro, il martello rimbalza e torna indietro: bernoccolo a forma di uovo."
    ],
    "male": [
     "{A} suona il gong e la Contessa del quadro urla più forte: si perde la gara, e si va a dormire dai vicini."
    ]
   }
  },
  "Cintura Nera di Karate": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} si stringe la cintura nera e fa un «KIAI!»: il fantasma del Conte salta fino al soffitto.",
     "Il fantasma ulula, {A} gli fa l'inchino da karateka: lui, educatissimo, deve ricambiare e se ne va."
    ],
    "perde": [
     "Il fantasma del corridoio prende la cintura di {A} per chiudersi il lenzuolo e sparisce."
    ],
    "ferito": [
     "{A} tira un calcio volante al fantasma, che è trasparente: atterra a gambe larghe, e ci resta."
    ],
    "male": [
     "La cintura si slaccia, i pantaloni cadono: {A} fugge in mutande fino a casa."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa allunga la mano: {A} fa una mossa di karate nell'aria e lei la ritira di scatto.",
     "La Contessa del quadro fissa la cintura nera di {A} e, per prudenza, finge di dormire."
    ],
    "perde": [
     "La mano della Contessa sfila la cintura di {A} e la usa per chiudersi la vestaglia."
    ],
    "ferito": [
     "{A} spacca un biscotto col taglio della mano davanti al quadro e la mano resta rossa."
    ],
    "male": [
     "La Contessa del quadro chiede di vedere il diploma di karate: {A} va a cercarlo dai nonni, e ci dorme."
    ]
   }
  },
  "Occhiali che Vedono i Fantasmi": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Con quegli occhiali {A} vede il Conte in agguato e lo anticipa con un «bu»: lui sviene.",
     "Il fantasma del corridoio fa il terribile, ma con gli occhiali {A} vede che ha i calzini spaiati: fugge."
    ],
    "perde": [
     "Il fantasma del Conte prende gli occhiali di {A} per leggere il giornale e sparisce nel muro."
    ],
    "ferito": [
     "Con gli occhiali il fantasma sembra grande il doppio: a {A} viene il singhiozzo, doppio pure quello."
    ],
    "male": [
     "Con gli occhiali {A} vede il fantasma, poi gli altri trenta in fila per il bagno: saluta, e va a casa."
    ]
   },
   "quadro": {
    "ok": [
     "Con gli occhiali {A} vede la Contessa fuori dal quadro in punta di piedi: beccata, torna dentro.",
     "Dietro le lenti {A} scopre che la Contessa del quadro ha la dentiera: lei chiude bocca e occhi."
    ],
    "perde": [
     "La Contessa prova gli occhiali di {A}, si vede finalmente le rughe e li butta nel camino spento."
    ],
    "ferito": [
     "{A} fissa la Contessa del quadro con quelle lenti spesse, per un'ora: occhi incrociati."
    ],
    "male": [
     "Con gli occhiali {A} vede una Contessa su ogni muro, almeno cinquanta: meglio dormire in macchina."
    ]
   }
  },
  "Statua del Drago Guardiano": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: la statua del drago di {A} apre un occhio e il lenzuolo si arriccia.",
     "La statua del drago starnutisce fumo mentre il fantasma ulula: {A} e il fantasma tossiscono insieme."
    ],
    "perde": [
     "La statua del drago di {A} si sveglia, rincorre il fantasma in soffitta e decide di restare là."
    ],
    "ferito": [
     "{A} sposta la statua del drago contro il fantasma, ma pesa come un frigorifero: schiena a crac."
    ],
    "male": [
     "La statua del drago sputa fumo al fantasma: arrivano i pompieri e portano {A} a casa col camion."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce dal quadro: la statua del drago di {A} le fa «grr» e lei la ritira.",
     "{A} mette il drago davanti al quadro: la Contessa e il drago si fissano tutta la notte, immobili."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro e gratta il drago sotto il mento: ora segue lei, e non più {A}."
    ],
    "ferito": [
     "{A} accarezza la statua del drago per farsi coraggio col quadro: mordicchia, e il dito è gonfio."
    ],
    "male": [
     "Il drago di pietra vola dalla finestra con {A} in groppa e atterra al luna park in città."
    ]
   }
  },
  "Bottiglia Intrappola-Fantasmi": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte si china a ululare: {A} stappa la bottiglia e gli acchiappa il codino di lenzuolo.",
     "{A} apre la bottiglia, il fantasma del corridoio ci finisce dentro e chiede almeno un cuscino."
    ],
    "perde": [
     "Il fantasma entra nella bottiglia di {A}, la trova comoda, si tappa da dentro e rotola in cantina."
    ],
    "ferito": [
     "{A} stappa la bottiglia davanti al fantasma: il tappo schizza e il naso diventa un pomodoro."
    ],
    "male": [
     "Il fantasma soffia nella bottiglia di {A} e fa «uuuh» il doppio più forte: corsa fino in paese."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa sospira: {A} raccoglie il sospiro nella bottiglia e lei, offesa, chiude gli occhi.",
     "La mano della Contessa esce dal quadro per pizzicare {A}: il dito finisce nella bottiglia e non esce più."
    ],
    "perde": [
     "La Contessa scambia la bottiglia di {A} per un profumo, la porta nel quadro e la spruzza."
    ],
    "ferito": [
     "{A} spia il quadro attraverso la bottiglia, troppo a lungo: resta il cerchio stampato intorno all'occhio."
    ],
    "male": [
     "La Contessa soffia nella bottiglia e ne esce un fischio tremendo: {A} fugge fino al capolinea."
    ]
   }
  },
  "Lasciapassare del Fantasma Capo": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} mostra il lasciapassare: il fantasma del Conte legge la firma del capo e si mette sull'attenti.",
     "Il fantasma vede il timbro del capo: chiede scusa a {A} e gli porta pure una sedia."
    ],
    "perde": [
     "Il fantasma del Conte strappa il lasciapassare di {A}: «È scaduto ieri», e lo mangia."
    ],
    "ferito": [
     "Sventolando il lasciapassare in faccia al fantasma, {A} si taglia il naso con la carta."
    ],
    "male": [
     "Il lasciapassare dice «Valido anche per uscire»: {A} ne approfitta e va a mangiare una pizza."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro legge il lasciapassare di {A} e, sbuffando, gira il quadro verso il muro.",
     "{A} appiccica il lasciapassare sulla cornice: la Contessa deve timbrarlo e non ha tempo di fissare."
    ],
    "perde": [
     "La mano della Contessa prende il lasciapassare di {A} e lo usa come segnalibro. ¦ Pagina 300."
    ],
    "ferito": [
     "{A} discute il lasciapassare con la Contessa del quadro per un'ora: vince, ma non ha più voce."
    ],
    "male": [
     "«Questo vale per la villa accanto», dice la Contessa del quadro. {A} controlla: è vero, e ci va."
    ]
   }
  },
  "Campanellini Scaccia-Fantasmi": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma arriva in punta di piedi: i campanellini di {A} trillano e lui scappa, beccato.",
     "{A} fa tintinnare i campanellini: il fantasma del Conte si mette a ballare il valzer e scorda di ululare."
    ],
    "perde": [
     "Il fantasma del Conte si lega i campanellini alle caviglie, balla fino in soffitta e {A} li perde."
    ],
    "ferito": [
     "Il fantasma scappa, ma il «din din» dei campanellini resta nelle orecchie di {A} per ore."
    ],
    "male": [
     "I campanellini suonano come il camion dei gelati: {A} corre a cercarlo in strada e finisce in paese."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro sospira: {A} agita i campanellini e lei si distrae cercando la renna.",
     "{A} appende i campanellini alla cornice: a ogni mossa la Contessa fa din, e smette per pudore."
    ],
    "perde": [
     "La mano della Contessa acchiappa i campanellini di {A} per chiamare il maggiordomo. ¦ Din, din."
    ],
    "ferito": [
     "{A} agita i campanellini davanti al quadro tutta la notte: la mano adesso continua da sola."
    ],
    "male": [
     "{A} suona i campanellini per addormentare la Contessa e crolla insieme a lei fino a mezzogiorno."
    ]
   }
  },
  "Martello di Thor": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "{A} alza il martello di Thor: fuori scoppia un tuono e il fantasma del Conte corre sotto il letto.",
     "Il fantasma ulula, {A} batte il martello per terra: un lampo, e il lenzuolo è stirato. Lui va a farsi vedere."
    ],
    "perde": [
     "Il martello di Thor scappa da solo di mano a {A} e torna dal suo padrone, sfondando il tetto."
    ],
    "ferito": [
     "{A} alza il martello contro il fantasma e arriva un lampo: lui fugge, qui i capelli restano dritti."
    ],
    "male": [
     "Arriva il fantasma, il martello di Thor torna dal suo padrone e {A} non molla la presa: Norvegia."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa: {A} batte il martello e il tuono le fa chiudere gli occhi per la paura.",
     "{A} dà due colpi di martello al chiodo del quadro: la Contessa, finalmente dritta, ringrazia e tace."
    ],
    "perde": [
     "La mano della Contessa prende il martello di {A} per appendere il ritratto della suocera. ¦ Molto in basso."
    ],
    "ferito": [
     "{A} prova ad alzare il martello davanti al quadro e la schiena dice «no»: cammina a squadra."
    ],
    "male": [
     "{A} alza il martello davanti al quadro e scoppia un temporale: si corre a casa a ritirare i panni."
    ]
   }
  },
  "Cappello da Strega Autentico": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} si calca il cappello da strega: il fantasma si scusa, «Credevo che lei fosse in ferie», e sparisce.",
     "Il fantasma del Conte ulula, {A} si toglie il cappello e ne esce un pipistrello che lo fa scappare."
    ],
    "perde": [
     "Il fantasma del Conte prova il cappello di {A}, si trova bellissimo e se lo porta via."
    ],
    "ferito": [
     "Il cappello da strega scende fino al mento: {A} non vede il fantasma, e nemmeno lo stipite. Naso a patata."
    ],
    "male": [
     "Il cappello prende il volo, si porta via {A} e atterra sul balcone del dentista, in paese."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa il cappello di {A}: la moda la distrae, e si scorda di fare paura.",
     "{A} tira la falda del cappello giù fino al mento: la Contessa non ha più niente da fissare."
    ],
    "perde": [
     "La mano della Contessa toglie il cappello a {A} e se lo mette: nel quadro sta benissimo."
    ],
    "ferito": [
     "Il cappello stregato si stringe davanti al quadro: a {A} resta un segno rosso come una corona."
    ],
    "male": [
     "La Contessa del quadro conosce la padrona del cappello e la chiama: {A} non aspetta la strega, e corre a casa."
    ]
   }
  },
  "Pietra di Luna": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} alza la pietra di luna: il fantasma del Conte si incanta, la guarda e sospira come un innamorato.",
     "La pietra di luna si accende in mano a {A}: il fantasma vede la sua ombra e se la dà a gambe."
    ],
    "perde": [
     "Il fantasma del corridoio si ingoia la pietra di luna di {A} e se ne va brillando come un lampione."
    ],
    "ferito": [
     "La pietra di luna abbaglia il fantasma, ma pure {A}: pallini verdi dappertutto."
    ],
    "male": [
     "La pietra di luna calma il fantasma e fa venire sonno a {A}: si dorme sul divano fino a mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "{A} punta la pietra di luna sul quadro: la Contessa si crede sotto la luna piena e scrive poesie.",
     "La mano della Contessa esce a toccare la pietra: {A} la nasconde e lei resta a bocca aperta."
    ],
    "perde": [
     "La Contessa si prende la pietra di luna di {A} e la incastona nella sua corona. ¦ Perfetta."
    ],
    "ferito": [
     "{A} fissa la pietra troppo a lungo davanti al quadro: ora ha gli occhi incrociati."
    ],
    "male": [
     "La pietra di luna illumina la strada fino a casa di {A}. Col quadro che fissa, la tentazione è troppa."
    ]
   }
  },
  "Sfera di Cristallo": {
   "tag": "",
   "fantasma": {
    "ok": [
     "La sfera di cristallo avvisa: il fantasma sbuca a destra. {A} lo aspetta lì e lui ci resta male.",
     "Il fantasma del Conte si guarda nella sfera di {A}, si vede un naso enorme e corre a coprirselo."
    ],
    "perde": [
     "Il fantasma del Conte prende la sfera di {A} per una palla da bowling e la spedisce giù per le scale."
    ],
    "ferito": [
     "La sfera di cristallo avvisa {A}: «Dietro di te». ¦ Un attimo dopo. Singhiozzo."
    ],
    "male": [
     "Arriva il fantasma, {A} guarda nella sfera e vede il proprio letto, col piumone: è un segno, e va a casa."
    ]
   },
   "quadro": {
    "ok": [
     "La sfera mostra alla Contessa del quadro il suo futuro: appesa in un bagno. {A} non riceve più occhiatacce.",
     "Nella sfera {A} indovina ogni mossa della Contessa del quadro: lei si sente spiata e chiude gli occhi."
    ],
    "perde": [
     "La mano della Contessa afferra la sfera di {A} e la mette sul suo comodino dipinto. ¦ Addio."
    ],
    "ferito": [
     "La sfera rimanda lo sguardo della Contessa dritto negli occhi di {A}: adesso vede doppio."
    ],
    "male": [
     "{A} chiede alla sfera come finisce col quadro: «Con te a casa». La sfera non sbaglia mai."
    ]
   }
  },
  "Amuleto degli Antichi Egizi": {
   "tag": "",
   "fantasma": {
    "ok": [
     "L'amuleto di {A} fa uscire un po' di sabbia: il fantasma del Conte starnutisce e torna nel muro.",
     "Il fantasma vede lo scarabeo sull'amuleto di {A}, crede sia vivo e scappa sopra una sedia."
    ],
    "perde": [
     "L'amuleto di {A} si apre ed esce una mummia: prende sottobraccio il fantasma, l'amuleto, e vanno a ballare."
    ],
    "ferito": [
     "L'amuleto fa la sua magia al contrario: il fantasma sparisce e {A} parla in geroglifici."
    ],
    "male": [
     "Arriva il fantasma, l'amuleto avvolge {A} in cento bende: si rotola giù per il viale fino al cancello."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce dal quadro verso {A}: l'amuleto brilla, e lei resta di profilo, come gli egizi.",
     "La Contessa fissa l'amuleto di {A}: la incanta il disegno e passa la notte a copiarlo."
    ],
    "perde": [
     "La Contessa prende l'amuleto di {A} e diventa una regina egizia di profilo. Non lo rende più."
    ],
    "ferito": [
     "L'amuleto soffia sabbia negli occhi di {A}, che davanti al quadro avanza a tentoni."
    ],
    "male": [
     "L'amuleto ha visto troppi quadri e ha nostalgia del museo: tira {A} fin là, e ci si dorme dentro."
    ]
   }
  },
  "Mappa di Tutti i Fantasmi della Casa": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Sulla mappa {A} vede il Conte in arrivo e gli spunta alle spalle con un «cucù»: lui sviene.",
     "La mappa dice che il fantasma compie gli anni: {A} fa gli auguri e lui scoppia a piangere."
    ],
    "perde": [
     "Il fantasma del Conte strappa la mappa a {A}: vuole cancellare il puntino di dove si fa la doccia."
    ],
    "ferito": [
     "{A} segue il fantasma sulla mappa, col naso sul foglio: l'armadio però non era segnato. Bernoccolo."
    ],
    "male": [
     "La mappa segna «fantasmi: duecento, tutti qui»: {A} la ripiega, saluta e va a dormire dalla vicina."
    ]
   },
   "quadro": {
    "ok": [
     "La mappa rivela che il quadro della Contessa ha una porticina dietro: {A} la chiude a chiave.",
     "La Contessa del quadro fissa {A}, che le legge dalla mappa dove nasconde i dolci: lei abbassa gli occhi."
    ],
    "perde": [
     "La Contessa allunga la mano dal quadro, prende la mappa di {A} e ci si soffia il naso."
    ],
    "ferito": [
     "{A} tiene la mappa aperta per ore davanti al quadro: ora ha il torcicollo."
    ],
    "male": [
     "La mappa dice che sotto il quadro c'è un corridoio: {A} lo segue e sbuca in pizzeria."
    ]
   }
  },
  "Occhio di Drago Finto": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula e {A} gli punta l'occhio di drago finto: lui chiede scusa al drago.",
     "{A} si mette l'occhio di drago in mezzo alla fronte: il fantasma ne conta tre e scappa."
    ],
    "perde": [
     "Il fantasma del corridoio scambia l'occhio di drago di {A} per una biglia e se lo gioca in cantina."
    ],
    "ferito": [
     "Arriva il fantasma, {A} si mette l'occhio di drago come un monocolo: resta il segno, tondo, per ore."
    ],
    "male": [
     "Il fantasma legge «fatto in fabbrica» sull'occhio finto e ride: {A} va a farsi ridare i soldi in città."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa {A}, che alza l'occhio di drago finto: lei abbassa i suoi per prima.",
     "{A} appoggia l'occhio di drago sulla cornice: la Contessa crede di avere un corteggiatore e arrossisce."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro, prende l'occhio di drago di {A} e se lo cuce come spilla."
    ],
    "ferito": [
     "{A} sfida il quadro a chi sbatte prima gli occhi, con l'occhio di drago: vince, ma ora vede doppio."
    ],
    "male": [
     "L'occhio di drago rotola, la Contessa ride: {A} lo rincorre per le scale, l'atrio, il viale. Ciao villa."
    ]
   }
  },
  "Fischio Magico del Pastore": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} fischia e lui trotta nel ripostiglio, come una pecora all'ovile.",
     "{A} fischia, e arriva un cane pastore: prende il fantasma per l'orlo del lenzuolo e lo riporta nel muro."
    ],
    "perde": [
     "Il fantasma del corridoio si prende il fischio di {A} per radunare i suoi amici fantasmi e far festa."
    ],
    "ferito": [
     "{A} fischia al fantasma fortissimo: ora ha le orecchie che sibilano come un bollitore."
    ],
    "male": [
     "{A} fischia al fantasma, e arrivano cento pecore vere: la corrente porta tutti fuori, verso il prato."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce: {A} fischia e la mano torna al suo posto come un cane ubbidiente.",
     "{A} fischia davanti al quadro: nel prato dipinto passano le pecore, e la Contessa si mette a contarle."
    ],
    "perde": [
     "La mano della Contessa strappa il fischio dal collo di {A} per chiamare la servitù."
    ],
    "ferito": [
     "{A} fischia al quadro finché resta fiato: guance gonfie, e non si sgonfiano."
    ],
    "male": [
     "{A} fischia, nel quadro le pecore passano una a una: a contarle ci si addormenta, fino a mezzogiorno."
    ]
   }
  },
  "Fontanella di Acqua di Luna": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} lo schizza con l'acqua di luna e il lenzuolo diventa d'argento.",
     "{A} apre la fontanella di acqua di luna e il fantasma del corridoio si ferma a farsi un pediluvio."
    ],
    "perde": [
     "Il fantasma fa il bagno nella fontanella e la porta via piena di schiuma: {A} ha solo il tappetino."
    ],
    "ferito": [
     "La fontanella bagna il fantasma, che si scansa: tutta su {A}. Raffreddore d'argento."
    ],
    "male": [
     "Il gorgoglio della fontanella concilia il sonno: fantasma o no, {A} ronfa sul bordo fino a mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro allunga la mano verso {A}: la fontanella la spruzza, e lei salva lo smalto.",
     "{A} mostra la fontanella alla Contessa: lei si specchia nell'acqua di luna e si scorda di spaventare."
    ],
    "perde": [
     "La Contessa trascina la fontanella nel suo quadro, che ora è un bel giardino, e a {A} non resta niente."
    ],
    "ferito": [
     "{A} beve alla fontanella per calmarsi davanti al quadro: l'acqua è ghiacciata, mal di denti."
    ],
    "male": [
     "{A} fissa il quadro, la fontanella fa glu glu, glu glu: occhi chiusi, e si arriva a mezzogiorno."
    ]
   }
  },
  "Scettro del Faraone": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} alza lo scettro d'oro e lui, sottomesso, fa l'inchino fino a terra.",
     "{A} agita lo scettro del faraone: il fantasma prende una palma dal salotto e si mette a fare aria."
    ],
    "perde": [
     "Il fantasma vuole provare a fare il re: prende lo scettro di {A} e va a regnare in soffitta."
    ],
    "ferito": [
     "{A} batte lo scettro a terra per fermare il fantasma. ¦ A terra c'era il piede."
    ],
    "male": [
     "Il fantasma dice che lo scettro va al museo: {A} lo accompagna allo sportello, in città, di notte."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa {A}: vede lo scettro d'oro, crede sia un re in visita e si inchina.",
     "La mano della Contessa esce: {A} la tocca appena con lo scettro e lei la tiene bene in vista, composta."
    ],
    "perde": [
     "La mano della Contessa afferra lo scettro di {A}: nel suo quadro ora è lei la regina d'Egitto."
    ],
    "ferito": [
     "{A} fissa il quadro in posa da faraone, braccia incrociate, per un'ora: non si aprono più."
    ],
    "male": [
     "La Contessa si inchina allo scettro, e fuori aspetta un cammello: {A} non sa dire di no alla corte."
    ]
   }
  },
  "Arpa che Addormenta i Fantasmi": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma arriva ululando, {A} pizzica l'arpa e l'ululato diventa uno sbadiglio lunghissimo.",
     "Tre note sull'arpa e il fantasma del Conte si sdraia sul tappeto: {A} gli tira il lenzuolo fino al mento."
    ],
    "perde": [
     "Il fantasma del corridoio si innamora dell'arpa di {A} e se la porta nel muro per le sue serate."
    ],
    "ferito": [
     "Arriva il fantasma e {A} suona l'arpa troppo forte: salta una corda, giusto sul naso."
    ],
    "male": [
     "{A} suona l'arpa al fantasma, si addormenta prima di lui e russa fino all'ora di pranzo."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa {A}, che attacca la ninna nanna all'arpa: palpebre giù, mano ferma.",
     "La mano della Contessa si ferma a metà: l'arpa di {A} suona il valzer dei suoi tempi e lei piange."
    ],
    "perde": [
     "La Contessa esce con la mano dalla cornice e strappa le corde dell'arpa di {A} per farci una collana."
    ],
    "ferito": [
     "{A} suona l'arpa al quadro per un'ora intera: ora le dita si muovono da sole."
    ],
    "male": [
     "{A} suona l'arpa al quadro, ma la Contessa mette i tappi: si addormenta chi suona, fino a mezzogiorno."
    ]
   }
  },
  "Orologio che Ferma i Fantasmi": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} schiaccia il pulsante dell'orologio e lui si pianta a metà ululato.",
     "{A} ferma il fantasma con l'orologio, gli mette un cappellino in testa e lo fa ripartire."
    ],
    "perde": [
     "Il fantasma del corridoio smonta l'orologio di {A} per capire come funziona: ora non funziona."
    ],
    "ferito": [
     "{A} ferma il fantasma con l'orologio, ma anche il proprio braccio: resta su, a salutare."
    ],
    "male": [
     "{A} preme il tasto e il tempo si ferma: il fantasma passa, e quando riparte è mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce: clic, l'orologio di {A} la ferma a mezz'aria e lei sembra una statua.",
     "{A} ferma col suo orologio la Contessa del quadro mentre sbadiglia: resta lì, a bocca aperta."
    ],
    "perde": [
     "La mano della Contessa prende l'orologio di {A} per non invecchiare più: lo tiene nella cornice."
    ],
    "ferito": [
     "{A} preme l'orologio al contrario davanti al quadro: occhi spalancati, bloccati fino all'alba."
    ],
    "male": [
     "{A} ferma la Contessa, poi si mette a guardarla: a orologio fermo si perde l'ora. Mezzogiorno."
    ]
   }
  },
  "Stella dello Sceriffo dei Fantasmi": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula e {A} gli mostra la stella da sceriffo: multa per schiamazzi.",
     "«Mani in alto!», dice {A} con la stella sul petto: il fantasma alza il lenzuolo e si arrende."
    ],
    "perde": [
     "Il fantasma dice che la legge ora è lui, si appunta la stella di {A} sul lenzuolo e va di ronda."
    ],
    "ferito": [
     "Arriva il fantasma e {A} si appunta la stella da sceriffo, di fretta: la spilla trova anche il petto."
    ],
    "male": [
     "Il fantasma si fa arrestare da {A}: tocca portarlo in prigione, giù in paese, a piedi. ¦ Lui canta."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro allunga la mano: {A} mostra la stella da sceriffo e lei giura che non voleva.",
     "{A} interroga il quadro con la stella sul petto: la Contessa confessa un furto di biscotti e tace."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro, stacca la stella dal petto di {A} e la usa da fermaglio."
    ],
    "ferito": [
     "{A} fa roteare le manette davanti al quadro, da vero sceriffo: ora il polso gira da solo."
    ],
    "male": [
     "La Contessa denuncia il furto della collana, nel 1720: {A} ha la stella, e deve indagare fuori fino a tardi."
    ]
   }
  },
  "Porta Blindata Portatile": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} gli chiude in faccia la porta blindata, lui bussa educatamente.",
     "Il fantasma del corridoio passa i muri, ma non la porta di {A}: c'è scritto «Bussare», e lui è educato."
    ],
    "perde": [
     "Il fantasma trova la chiave sotto lo zerbino, smonta la porta di {A} e la mette in soffitta."
    ],
    "ferito": [
     "Arriva il fantasma, {A} chiude la porta blindata di corsa: mancava solo un dito del piede."
    ],
    "male": [
     "La porta blindata sbatte davanti al fantasma, {A} resta dalla parte sbagliata: fuori dalla villa."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa: {A} mette la porta blindata davanti alla cornice, si chiude la mostra.",
     "La mano della Contessa esce dal quadro e bussa alla porta di {A}: «Non c'è nessuno». Ci crede."
    ],
    "perde": [
     "La mano della Contessa si fa un duplicato della chiave: la porta blindata di {A} ora è sua."
    ],
    "ferito": [
     "{A} trasporta la porta blindata davanti al quadro: pesa quanto un pianoforte, schiena a ponte."
    ],
    "male": [
     "{A} si chiude con la porta blindata per non vedere il quadro, silenzio perfetto: si sveglia a mezzogiorno."
    ]
   }
  },
  "Ombrello Magico": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Arriva il fantasma e {A} apre l'ombrello magico: lui ci rimbalza contro e rotola giù per le scale.",
     "Il fantasma del Conte fa piovere in casa, ma {A} apre l'ombrello magico e la nuvola piove solo su di lui."
    ],
    "perde": [
     "Il fantasma soffia fortissimo, l'ombrello magico si rovescia e vola via dal camino senza {A}."
    ],
    "ferito": [
     "Arriva il fantasma, {A} apre l'ombrello magico in fretta: nella molla c'era ancora un dito."
    ],
    "male": [
     "Arriva il fantasma soffiando, {A} apre l'ombrello magico: su per il camino, giù nel paese vicino."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce dal quadro: {A} apre l'ombrello di scatto e lei ci dà sopra solo una ditata.",
     "{A} si ripara dagli sguardi della Contessa dietro l'ombrello aperto: senza pubblico, lei smette."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro e si prende l'ombrello di {A} per la prossima gita in carrozza."
    ],
    "ferito": [
     "L'ombrello di {A} scatta a tradimento davanti al quadro: una stecca pizzica il naso, ora è un pomodoro."
    ],
    "male": [
     "{A} si ripara dal quadro con l'ombrello magico, che si crede un paracadute: finestra, volo, aiuola."
    ]
   }
  },
  "Bussola che Evita i Fantasmi": {
   "tag": "",
   "fantasma": {
    "ok": [
     "L'ago della bussola punta lontano dal fantasma: {A} segue l'ago e lui si trova davanti solo un muro.",
     "La bussola fa girare l'ago sul fantasma del Conte: {A} gira al largo, e lui ulula al vuoto."
    ],
    "perde": [
     "Il fantasma aveva addosso trecento anni di catene, tutte di ferro: la bussola di {A} impazzisce e si rompe."
    ],
    "ferito": [
     "{A} fissa la bussola per fuggire il fantasma, non guarda avanti e prende lo stipite in pieno."
    ],
    "male": [
     "La bussola porta {A} il più lontano possibile dal fantasma: giardino, strada, paese. Funziona benissimo."
    ]
   },
   "quadro": {
    "ok": [
     "L'ago della bussola indica il lato opposto al quadro: {A} va là e la Contessa fissa il nulla.",
     "La mano della Contessa esce da destra, la bussola di {A} dice sinistra: la mano acchiappa un vaso."
    ],
    "perde": [
     "La mano della Contessa prende la bussola di {A}: la vuole per trovare il suo ventaglio perduto."
    ],
    "ferito": [
     "{A} segue la bussola camminando all'indietro davanti al quadro e finisce a gambe all'aria."
    ],
    "male": [
     "Per la bussola il quadro è a nord, quindi {A} va a sud. ¦ A sud c'è il mare. Bello."
    ]
   }
  },
  "Piuma di Fenice": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del corridoio arriva e {A} lo solletica con la piuma di fenice: ride fino a svanire.",
     "La piuma di fenice si accende in mano a {A}: il fantasma, freddoloso, si mette lì a scaldarsi le mani."
    ],
    "perde": [
     "Il fantasma del Conte ruba la piuma di fenice a {A} e se la infila nel cappello: ora è elegante."
    ],
    "ferito": [
     "{A} agita la piuma di fenice contro il fantasma e si solletica il naso: starnuti a mitraglia."
    ],
    "male": [
     "Arriva il fantasma, la piuma di fenice si spaventa e vola via: {A} non molla la presa, e atterra in paese."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce dal quadro e {A} le solletica il polso con la piuma: la ritira ridendo.",
     "{A} regala al quadro la piuma di fenice per un momento: la Contessa fa la diva e dimentica di spaventare."
    ],
    "perde": [
     "La mano della Contessa prende la piuma di {A} e la usa per spolverare la cornice: poi la tiene."
    ],
    "ferito": [
     "{A} fa il solletico al quadro con la piuma di fenice, che si accende: un sopracciglio in meno."
    ],
    "male": [
     "La piuma di fenice fa fumo sotto il quadro: suona l'allarme, e i pompieri portano fuori {A}, in braccio."
    ]
   }
  },
  "Telecomando dei Fantasmi": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula: {A} preme «muto» sul telecomando e lui muove solo la bocca.",
     "{A} preme «indietro veloce»: il fantasma del corridoio torna di corsa dentro il muro da cui è uscito."
    ],
    "perde": [
     "Il fantasma del corridoio ruba le pile al telecomando di {A}: gli servivano per la torcia."
    ],
    "ferito": [
     "{A} preme «luminosità» contro il fantasma, fino in fondo: un lampo, e ora vede solo pallini."
    ],
    "male": [
     "{A} punta il telecomando al fantasma, preme un tasto e si apre il cancello: preme ancora, e si trova fuori."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce dal quadro: {A} preme «pausa» e lei rimane col dito a mezz'aria.",
     "{A} cambia canale alla Contessa del quadro: ora è un documentario sulle papere, e lei non stacca gli occhi."
    ],
    "perde": [
     "La mano della Contessa prende il telecomando di {A} e si guarda la sua telenovela."
    ],
    "ferito": [
     "{A} preme tutti i tasti insieme davanti al quadro: il pollice ora scatta da solo."
    ],
    "male": [
     "{A} mette il quadro sul canale delle aste di tappeti: sonno istantaneo, fino a mezzogiorno."
    ]
   }
  },
  "Ampolla di Risate": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva serio: {A} stappa l'ampolla di risate e lui si piega dal ridere.",
     "{A} apre l'ampolla e il fantasma del corridoio si mette a ridere così forte che perde il lenzuolo."
    ],
    "perde": [
     "Il fantasma infila il naso nell'ampolla di {A}, si beve le risate e non lascia neanche l'eco."
    ],
    "ferito": [
     "Arriva il fantasma, {A} stappa l'ampolla di risate e ne respira troppa: singhiozzo per un'ora."
    ],
    "male": [
     "Arriva il fantasma, l'ampolla si rompe e {A} ride troppo: esce a prendere fiato, e il portone si chiude."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fa la severa, {A} stappa l'ampolla di risate: le scappa un grugnito, e si nasconde.",
     "{A} apre appena l'ampolla sotto il quadro: la mano della Contessa trema troppo per afferrare."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro, afferra l'ampolla e la rovescia: a {A} resta il tappo."
    ],
    "ferito": [
     "{A} stappa l'ampolla davanti al quadro: ride tanto che adesso le guance non tornano giù."
    ],
    "male": [
     "Davanti al quadro {A} ride con l'ampolla finché può: ridere stanca, e si dorme fino a mezzogiorno."
    ]
   }
  },
  "Tappeto Volante": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} salta sul tappeto volante e gli gira in tondo finché gli gira la testa.",
     "Il fantasma vuole un passaggio: {A} lo carica sul tappeto volante e gli fa fare il giro del lampadario."
    ],
    "perde": [
     "Il fantasma del corridoio si siede sul tappeto e decolla dal camino, salutando: {A} resta a piedi."
    ],
    "ferito": [
     "{A} scappa dal fantasma sul tappeto volante e sbatte la testa sul soffitto: bernoccolo."
    ],
    "male": [
     "Il tappeto di {A} schizza via dalla finestra per fuggire il fantasma e atterra in un altro paese."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce, ma {A} sfreccia via sul tappeto volante e lei afferra solo aria.",
     "La Contessa del quadro fissa il tappeto di {A} che gira in cerchio: le viene il mal di mare."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro, afferra le frange e si tiene il tappeto di {A} per il salotto."
    ],
    "ferito": [
     "Il tappeto frena davanti al quadro e {A} rotola: un bel livido a forma di frangia."
    ],
    "male": [
     "La Contessa grida «Al ballo!», il tappeto volante obbedisce: {A} atterra in un castello, lontano."
    ]
   }
  },
  "Statua del Leone di Pietra": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma arriva e il leone di pietra di {A} fa un ruggito: lui torna dentro il muro di corsa.",
     "Il fantasma del Conte si siede sul leone di pietra di {A}: il leone si alza, e lui no."
    ],
    "perde": [
     "Il leone di pietra si mette a rincorrere il fantasma su per le scale e {A} non lo rivede più."
    ],
    "ferito": [
     "{A} spinge il leone di pietra contro il fantasma, ma quello non si muove: schiena bloccata."
    ],
    "male": [
     "Il leone di pietra sbadiglia davanti al fantasma e {A} gli si addormenta nella criniera fino a tardi."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce verso {A}, il leone di pietra ringhia: la mano ci ripensa.",
     "{A} mette il leone di pietra sotto il quadro: la Contessa, che ama i gatti, gli fa le moine e basta."
    ],
    "perde": [
     "La Contessa del quadro adotta il leone: lo tira dentro la cornice e a {A} resta il piedistallo."
    ],
    "ferito": [
     "{A} si nasconde dal quadro dietro il leone di pietra e batte il naso sulla zampa: bozzo."
    ],
    "male": [
     "La Contessa dice «Che bel micio», il leone di pietra si offende ed esce: {A} lo rincorre nel parco."
    ]
   }
  },
  "Chitarra Elettrica": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva, {A} attacca un assolo: il lenzuolo si gonfia come una vela, e lui vola via.",
     "Con un accordo della chitarra {A} fa tremare la casa: il fantasma del corridoio si mette le cuffie."
    ],
    "perde": [
     "Il fantasma del corridoio attacca la chitarra di {A} al parafulmine, «Così si sente»: un accordo, poi fumo."
    ],
    "ferito": [
     "{A} suona al fantasma scuotendo la testa, da vero rock: ora il collo dice sempre di sì."
    ],
    "male": [
     "Il fantasma dice «Qui si dorme»: {A} va a suonare la chitarra in garage, e il garage è fuori."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa {A}, che attacca un rock: lei si toglie la parrucca e la fa girare.",
     "La mano della Contessa esce dal quadro: un accordo fortissimo di {A} e lei corre a tapparsi le orecchie."
    ],
    "perde": [
     "La mano della Contessa trascina la chitarra di {A} nel quadro e ci fa un valzer d'epoca."
    ],
    "ferito": [
     "{A} suona davanti al quadro col volume al massimo: restano le orecchie che fischiano."
    ],
    "male": [
     "La Contessa urla «Bis!», poi «Ancora!»: {A} finisce il concerto a mezzogiorno, sul tappeto, a occhi chiusi."
    ]
   }
  },
  "Tamburo della Giungla": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} batte il tamburo e lui si mette a ballare in mutandoni.",
     "Al rullo del tamburo di {A} risponde un elefante dal giardino: il fantasma scappa nel muro."
    ],
    "perde": [
     "Il fantasma del corridoio entra nel tamburo di {A}, ci fa casa e chiude il coperchio."
    ],
    "ferito": [
     "{A} suona il tamburo contro il fantasma con troppa foga: ora le orecchie fanno bum bum da sole."
    ],
    "male": [
     "Arriva il fantasma, {A} batte il tamburo e rispondono le scimmie: gita sugli alberi, fino a giorno."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce dal quadro, ma {A} batte il tamburo e lei tiene il tempo con le dita.",
     "{A} suona il tamburo della giungla sotto il quadro: la Contessa si toglie la parrucca e balla."
    ],
    "perde": [
     "La mano della Contessa sbuca dal quadro con uno spillone e buca il tamburo di {A}: addio suono."
    ],
    "ferito": [
     "{A} batte il tamburo sotto il quadro, che si stacca dal muro: la cornice ora è un colletto."
    ],
    "male": [
     "La Contessa si lamenta del tamburo coi vicini, tutti: {A} ha un invito a suonare altrove, subito."
    ]
   }
  },
  "Coperta della Nonna": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} si tira la coperta della nonna fin sul naso: il fantasma non trova nessuno e se ne va.",
     "Il fantasma del Conte trema dal freddo: {A} gli mette la coperta sulle spalle e lui si scioglie in lacrime."
    ],
    "perde": [
     "Il fantasma del corridoio si innamora della coperta di {A}, ci si avvolge e vola via al calduccio."
    ],
    "ferito": [
     "{A} scappa dal fantasma con la coperta in testa e finisce nella cesta dei panni: calzino sul naso."
    ],
    "male": [
     "Sotto la coperta della nonna si sta troppo bene: {A} russa fino a mezzogiorno, fantasma o no."
    ]
   },
   "quadro": {
    "ok": [
     "{A} appende la coperta della nonna sul quadro: la Contessa, al buio e al caldo, si appisola.",
     "La mano della Contessa trova la coperta così morbida che la accarezza e si scorda di {A}."
    ],
    "perde": [
     "La Contessa tira la coperta di {A} nel quadro: da trecento anni aveva freddo."
    ],
    "ferito": [
     "La coperta pizzica tantissimo: davanti al quadro {A} si gratta tutta la notte."
    ],
    "male": [
     "La Contessa vuole il disegno della coperta: {A} va a chiederlo alla nonna e si ferma a dormire."
    ]
   }
  },
  "Quadrifoglio Secco": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte carica, {A} alza il quadrifoglio secco e lui inciampa nel lenzuolo. Che fortuna.",
     "Il fantasma vede il quadrifoglio di {A} e si commuove: ne cercava uno da trecento anni. Pace fatta."
    ],
    "perde": [
     "Il fantasma del Conte starnutisce sul quadrifoglio di {A}: resta solo polvere verde."
    ],
    "ferito": [
     "Il quadrifoglio è secco e la fortuna a metà: il fantasma va via, ma {A} scivola. Bernoccolo."
    ],
    "male": [
     "Il fantasma arriva, {A} stringe il quadrifoglio: che fortuna, passa un taxi libero. ¦ Di notte. In campagna."
    ]
   },
   "quadro": {
    "ok": [
     "{A} stringe il quadrifoglio: proprio allora cede il chiodo e la Contessa finisce faccia al muro.",
     "La Contessa chiede cos'è quella fogliolina: {A} le spiega del quadrifoglio e lei conta le foglie per ore."
    ],
    "perde": [
     "La Contessa prende il quadrifoglio di {A} e lo mette a seccare in un libro dipinto. ¦ Per sempre."
    ],
    "ferito": [
     "{A} fissa il quadrifoglio da vicino per non guardare il quadro: ora ha gli occhi incrociati."
    ],
    "male": [
     "La Contessa soffia: il quadrifoglio vola via e {A} lo insegue fino ai campi oltre il paese."
    ]
   }
  },
  "Cuscino di Piume": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte carica e affonda nel cuscino di {A}: «Cinque minuti», dice. Russa ancora.",
     "{A} scuote il cuscino di piume: il fantasma, allergico, starnutisce fino a girarsi sottosopra."
    ],
    "perde": [
     "Il fantasma del corridoio si butta sul cuscino di {A}: PUF, piume ovunque e nient'altro."
    ],
    "ferito": [
     "{A} dà una cuscinata al fantasma, il cuscino si apre: una piuma nel naso, e starnuti a raffica."
    ],
    "male": [
     "Il cuscino è troppo morbido: mentre il fantasma ulula, {A} ci affonda la guancia fino a mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa: {A} le appoggia il cuscino sotto il mento e lei si addormenta di schianto.",
     "La mano della Contessa esce a pizzicare e {A} le porge il cuscino: lei lo strizza e si rilassa."
    ],
    "perde": [
     "La Contessa ficca le unghie nel cuscino di {A}: scoppia una nevicata e resta solo la fodera."
    ],
    "ferito": [
     "{A} abbraccia il cuscino davanti al quadro, troppo forte: PUF, e tosse di piume per tutta la notte."
    ],
    "male": [
     "La Contessa del quadro sbadiglia, {A} ha il cuscino in mano: un attimo solo, e si riaprono gli occhi a pranzo."
    ]
   }
  },
  "Spray Antizanzare": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} spruzza lo spray: il fantasma del corridoio, convinto di essere un insetto, vola via di corsa.",
     "Il fantasma del Conte ulula, {A} preme lo spray e lui tossisce: «Che maleducazione!», e se ne va."
    ],
    "perde": [
     "{A} spruzza fino all'ultima goccia: il fantasma se ne va, ma la bombola vuota non serve più."
    ],
    "ferito": [
     "{A} spruzza lo spray contro il fantasma, ma dalla parte sbagliata: ora sa di citronella e starnutisce."
    ],
    "male": [
     "Il fantasma prende lo spray e insegue {A} fino al cancello, spruzzando. La villa resta là."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce dal quadro e {A} le spruzza lo spray sul polso: prurito e ritirata.",
     "La Contessa del quadro fissa {A}, che spruzza lo spray: lei si tappa il naso e guarda il soffitto."
    ],
    "perde": [
     "La Contessa acchiappa la bombola di {A} e la usa come lacca per la parrucca. ¦ Fino in fondo."
    ],
    "ferito": [
     "{A} spruzza il quadro, lo spray rimbalza sulla tela: ora c'è un occhio che si strizza da solo."
    ],
    "male": [
     "La Contessa starnutisce così forte per lo spray che spara {A} fuori dalla finestra, sul prato."
    ]
   }
  },
  "Cornetto Rosso Portafortuna": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte si tuffa su {A}: il cornetto rosso dondola, lui inciampa nel lenzuolo.",
     "{A} punta il cornetto rosso sul fantasma: lui fa le corna di risposta e tutti e due scoppiano a ridere."
    ],
    "perde": [
     "Il fantasma ruba il cornetto a {A}: «A me serve più fortuna», se lo mette al collo e sparisce."
    ],
    "ferito": [
     "{A} stringe il cornetto rosso per paura del fantasma, dalla parte della punta: mano a pois."
    ],
    "male": [
     "Il fantasma arriva, {A} stringe il cornetto e ha una fortuna sfacciata: passa l'ultimo autobus. Al volo."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa allunga la mano: {A} le mostra il cornetto rosso e lei, superstiziosa, la ritrae.",
     "{A} appende il cornetto alla cornice: la Contessa lo guarda dondolare e le viene il sonno."
    ],
    "perde": [
     "La mano della Contessa prende il cornetto di {A} e se lo mette come orecchino. ¦ Uno solo."
    ],
    "ferito": [
     "{A} si siede sul cornetto rosso davanti al quadro: ora cammina di traverso come un granchio."
    ],
    "male": [
     "La Contessa del quadro strofina il cornetto e vince una vacanza: la regala a {A}. Partenza subito."
    ]
   }
  },
  "Occhio Blu Portafortuna": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma arriva: l'occhio blu di {A} lo fissa senza battere ciglio e lui si vergogna.",
     "{A} appoggia l'occhio blu sul buco del lenzuolo: il fantasma vede azzurro, crede sia giorno e va a letto."
    ],
    "perde": [
     "Il fantasma del Conte si appende al collo l'occhio blu di {A} e va al ballo. ¦ Non lo rende."
    ],
    "ferito": [
     "L'occhio blu ferma il fantasma, ma {A} non batte più le palpebre nemmeno per sbaglio."
    ],
    "male": [
     "Il fantasma ci alita sopra e l'occhio blu non vede più: {A} lo porta dall'oculista, in paese."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa {A}, ma l'occhio blu fissa lei: gara di sguardi, e perde la Contessa.",
     "La Contessa sospira: {A} le avvicina l'occhio blu e lei scopre che si abbina al suo abito. Si calma."
    ],
    "perde": [
     "La mano della Contessa prende l'occhio blu di {A} e se lo appunta sul petto come spilla."
    ],
    "ferito": [
     "La gara di sguardi col quadro la vince l'occhio blu, ma a {A} resta un tic alla palpebra."
    ],
    "male": [
     "La Contessa lancia l'occhio blu dalla finestra: {A} gli corre dietro fino in paese e non rientra."
    ]
   }
  },
  "Cuffie con la Musica a Palla": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula, {A} ha la musica a palla e balla: lui, dopo un po', batte il piede.",
     "{A} passa un auricolare al fantasma del corridoio: dopo trecento anni scopre il rock e non ulula più."
    ],
    "perde": [
     "Il fantasma si prende le cuffie di {A} per sentire la musica in soffitta: ora balla col lampadario."
    ],
    "ferito": [
     "{A} canta con le cuffie, si gira e c'è il fantasma: l'acuto è uscito, la voce non è più rientrata."
    ],
    "male": [
     "{A} balla con le cuffie, segue il ritmo giù per le scale e si ferma solo alla discoteca del paese."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro borbotta, {A} non la sente e canta a squarciagola: lei si tappa le orecchie.",
     "{A} appoggia le cuffie sul quadro: la Contessa ascolta il ritmo e muove la testa, felice e innocua."
    ],
    "perde": [
     "La mano della Contessa strappa il filo delle cuffie di {A}: silenzio per sempre."
    ],
    "ferito": [
     "{A} alza la musica per non sentire i sospiri del quadro: ora ha un «bum bum» fisso nelle orecchie."
    ],
    "male": [
     "La Contessa del quadro urla «Chi resta?», {A} ha le cuffie e non risponde: segnato assente, fuori."
    ]
   }
  },
  "Casco da Motociclista": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula nell'orecchio di {A}: col casco non si sente niente e lui si scoraggia.",
     "{A} abbassa la visiera: il fantasma del corridoio ci si specchia e si fa paura da solo."
    ],
    "perde": [
     "Il fantasma del Conte trova il casco bellissimo, lo sfila a {A} e sfreccia via sul passamano."
    ],
    "ferito": [
     "Il fantasma alita sulla visiera di {A}, che non vede più niente: dentro l'armadio, tra le grucce."
    ],
    "male": [
     "Col casco {A} non vede il fantasma e nemmeno il portone: esce, attraversa il paese e arriva a casa."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa, {A} abbassa la visiera scura: lei si ritrova a guardare sé stessa.",
     "La Contessa allunga il dito per pizzicare la guancia di {A} e trova solo il casco: si offende."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro e prende il casco di {A}: ora il ritratto è pronto a partire."
    ],
    "ferito": [
     "{A} dice di no alla Contessa scuotendo la testa col casco, che pesa: ora il collo gira solo a sinistra."
    ],
    "male": [
     "Col casco non si sente e non si vede: davanti al quadro {A} chiude gli occhi un attimo, ed è mezzogiorno."
    ]
   }
  },
  "Fischietto dell'Arbitro": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma si lancia e {A} fischia il fallo: lui si ferma, alza le mani e protesta.",
     "{A} fischia la fine del primo tempo: il fantasma del Conte va a bere il tè negli spogliatoi."
    ],
    "perde": [
     "Il fantasma del Conte si fa consegnare il fischietto da {A}: ora arbitra le partite in soffitta."
    ],
    "ferito": [
     "{A} fischia contro il fantasma con tutto il fiato: le guance restano gonfie come due palloni."
    ],
    "male": [
     "Tre fischi di {A} e la partita è finita: vince il fantasma, si esce dal campo e dalla villa."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa si allunga: {A} fischia, mostra il cartellino giallo e lei la ritira.",
     "{A} fischia in faccia al quadro: la Contessa sobbalza e si volta dall'altra parte, offesa."
    ],
    "perde": [
     "La Contessa strappa il fischietto a {A} e fischia fino all'alba per chiamare il maggiordomo."
    ],
    "ferito": [
     "{A} fischia davanti al quadro e il fischio torna indietro: nelle orecchie passa un treno."
    ],
    "male": [
     "La Contessa del quadro tira fuori un cartellino rosso dipinto: {A} deve lasciare il campo, e la villa."
    ]
   }
  },
  "Padella della Zia": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "DONG! Il fantasma arriva di corsa e si spalma sulla padella della zia che {A} tiene alzata.",
     "{A} fa le frittelle nella padella della zia: il fantasma smette di ululare e si mette in fila."
    ],
    "perde": [
     "Il fantasma si prende la padella di {A} per farsi l'omelette in soffitta. ¦ Non la lava."
    ],
    "ferito": [
     "{A} dà una padellata al fantasma, che è trasparente: la padella fa il giro e torna. DONG."
    ],
    "male": [
     "La zia sente ululare al telefono: piomba lì in vestaglia e si riporta a casa padella e {A}."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa allunga la mano: {A} ci mette la padella della zia, troppo pesante, e lei la ritira.",
     "{A} lucida il fondo della padella: la Contessa ci si vede larga come una ciambella e gira la faccia."
    ],
    "perde": [
     "La Contessa tira la padella di {A} nel suo quadro: accanto alla frutta dipinta ora c'è una frittata."
    ],
    "ferito": [
     "{A} si ripara dal quadro con la padella ancora unta: adesso ha la frangia tutta oliata."
    ],
    "male": [
     "La Contessa del quadro ordina una frittata: {A} esce a cercare le uova, e le galline dormono fino all'alba."
    ]
   }
  },
  "Scopa di Casa": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} spazza il corridoio con la scopa: il fantasma del Conte, spolverato, fa etciù e si ritira.",
     "Il fantasma si stende sul pavimento per fare lo spiritoso: {A} lo spazza sotto il tappeto."
    ],
    "perde": [
     "Il fantasma del Conte monta la scopa di {A} come un cavallo e vola fuori dal comignolo."
    ],
    "ferito": [
     "{A} dà una scopata al fantasma, lo attraversa e il manico torna indietro: bozzo in fronte."
    ],
    "male": [
     "Il fantasma arriva e la scopa di casa vuole tornare a casa: {A} si tiene al manico, fino al ripostiglio."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce a pizzicare: {A} le fa il solletico con la saggina e lei ridendo si ritira.",
     "{A} spazza la polvere sotto il quadro: la Contessa, fissata con la pulizia, approva e smette di fissare."
    ],
    "perde": [
     "La Contessa agguanta la scopa di {A} e la spezza sul ginocchio dipinto. ¦ Che modi."
    ],
    "ferito": [
     "La scopa solleva un nuvolone davanti al quadro: {A} tossisce e la voce diventa da papera."
    ],
    "male": [
     "La Contessa ordina di pulire tutto il viale: {A} parte con la scopa e spazza fino in paese."
    ]
   }
  },
  "Racchetta da Tennis": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte si fa a palla e si lancia: {A} lo rimanda in soffitta con un rovescio.",
     "{A} agita la racchetta: il fantasma del corridoio la scambia per una sfida e perde sei a zero."
    ],
    "perde": [
     "{A} dà una racchettata al fantasma, che è pieno di catene: delle corde non resta niente."
    ],
    "ferito": [
     "{A} tira una racchettata al fantasma, lo attraversa e fa tre giri: adesso gira tutto il corridoio."
    ],
    "male": [
     "Il fantasma vuole la rivincita al circolo del tennis: {A} accetta, esce e non torna più."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce dal quadro: {A} le tira una pallina e lei la rilancia. Altro che spaventare.",
     "{A} fa un diritto davanti al quadro: la Contessa gira gli occhi a destra e sinistra fino a crollare."
    ],
    "perde": [
     "La Contessa afferra la racchetta di {A} e ci stende sopra i calzini ad asciugare. ¦ Per secoli."
    ],
    "ferito": [
     "La Contessa risponde con un volano dipinto: {A} si ritrova con il naso gonfio come una patata."
    ],
    "male": [
     "La Contessa vuole giocare ancora, e ancora: {A} esce a cercare le palline nel prato e non rientra più."
    ]
   }
  },
  "Aspirapolvere": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} accende l'aspirapolvere: il fantasma del corridoio resta attaccato al tubo per il lenzuolo.",
     "Il fantasma del Conte ulula, l'aspirapolvere di {A} ulula più forte: lui ammette la sconfitta."
    ],
    "perde": [
     "Il fantasma del Conte annoda il filo dell'aspirapolvere di {A} al lampadario: fa puff e addio."
    ],
    "ferito": [
     "{A} inciampa nel filo dell'aspirapolvere davanti al fantasma: ginocchio a melanzana."
    ],
    "male": [
     "L'aspirapolvere parte a tutta, trascina {A} per il filo giù in cortile e fino al mercato."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce dal quadro: l'aspirapolvere di {A} le succhia il guanto, e lei si ritira.",
     "{A} passa l'aspirapolvere sul quadro: la Contessa adora il massaggio e chiude gli occhi beata."
    ],
    "perde": [
     "La Contessa prende l'aspirapolvere di {A} per le pulizie di primavera. ¦ Dura secoli."
    ],
    "ferito": [
     "Davanti al quadro scoppia il sacchetto dell'aspirapolvere: {A} starnutisce a raffica."
    ],
    "male": [
     "La Contessa vede l'aspirapolvere e ordina le pulizie di tutta la villa: {A} preferisce tornare a casa."
    ]
   }
  },
  "Ventilatore": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte avanza: {A} accende il ventilatore e lui sventola come un bucato sul filo.",
     "{A} accende il ventilatore: il fantasma, vanitoso, si mette in posa come in una pubblicità."
    ],
    "perde": [
     "Il fantasma infila il lenzuolo nelle pale del ventilatore di {A}: rumore di frullatore e fine."
    ],
    "ferito": [
     "Il ventilatore soffia via il fantasma e pettina {A}: una cresta da gallo che non scende più."
    ],
    "male": [
     "{A} accende il ventilatore al massimo contro il fantasma: volano in due, oltre il cancello."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa: il ventilatore di {A} le scompiglia la parrucca e lei bada solo a quella.",
     "{A} punta il ventilatore sulla cornice: la Contessa chiude gli occhi al fresco e si appisola."
    ],
    "perde": [
     "La Contessa tira il ventilatore di {A} per il filo e se lo porta nel quadro. ¦ Lì fa caldo."
    ],
    "ferito": [
     "{A} tiene il ventilatore acceso davanti al quadro per ore: la Contessa sta bene, qui è raffreddore."
    ],
    "male": [
     "La Contessa starnutisce nel ventilatore: la tempesta spara {A} fuori dalla porta, fino al bus."
    ]
   }
  },
  "Mazzo di Carte da Gioco": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula: {A} propone una scopa a carte e lui si siede, serio, a giocare.",
     "{A} fa un trucco di magia col mazzo: il fantasma, a bocca aperta, chiede di rifarlo cento volte."
    ],
    "perde": [
     "Il fantasma del corridoio soffia sul mazzo di {A}: le carte volano in giardino e restano lì."
    ],
    "ferito": [
     "{A} mischia le carte davanti al fantasma con le mani che tremano: carta nel dito. ¦ L'asso, per giunta."
    ],
    "male": [
     "Il fantasma e {A} giocano a briscola: chi perde dorme in giardino. ¦ Aveva tre assi. Trasparenti."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro sbircia le carte di {A} e suggerisce la giocata: diventano una squadra.",
     "{A} fa un castello di carte sotto il quadro: la Contessa trattiene il respiro e non fa più paura."
    ],
    "perde": [
     "La mano della Contessa si prende il mazzo di {A}: finalmente ha qualcosa da fare di notte."
    ],
    "ferito": [
     "La Contessa del quadro bara a scopa, {A} strilla per un'ora: non c'è più voce."
    ],
    "male": [
     "{A} perde a carte con la Contessa del quadro: pegno, comprarle i cornetti. Il forno apre alle sei."
    ]
   }
  },
  "Ombrello Nero": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del corridoio carica: {A} apre l'ombrello di scatto e lui rimbalza come su un tappeto.",
     "{A} fa roteare l'ombrello nero: il fantasma del Conte crede che piova e va a ritirare il bucato."
    ],
    "perde": [
     "Il fantasma del Conte fa vento, l'ombrello di {A} si rovescia e vola su per il camino."
    ],
    "ferito": [
     "{A} apre l'ombrello contro il fantasma, ma al contrario: il manico arriva sul naso. Pomodoro."
    ],
    "male": [
     "Una folata spettrale gonfia l'ombrello: {A} vola fuori dalla finestra e atterra nel pollaio del vicino."
    ]
   },
   "quadro": {
    "ok": [
     "{A} apre l'ombrello nero davanti al quadro: la Contessa sbircia sopra, sotto e poi rinuncia.",
     "La mano della Contessa esce per pizzicare {A}, che la aggancia col manico dell'ombrello: tregua."
    ],
    "perde": [
     "La Contessa tira l'ombrello di {A} dentro il quadro e se ne va a passeggio nel parco dipinto."
    ],
    "ferito": [
     "Chiudendo l'ombrello di scatto, {A} si pizzica il dito davanti al quadro: la Contessa ridacchia."
    ],
    "male": [
     "«Aperto in casa porta male!», strilla la Contessa: {A} la prende sul serio e scappa sul marciapiede."
    ]
   }
  },
  "Deodorante alla Lavanda": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} spruzza la lavanda sul fantasma: lui si annusa il lenzuolo e va in giro a farsi annusare.",
     "Il fantasma del Conte arriva puzzando di cantina: {A} lo deodora e lui si commuove."
    ],
    "perde": [
     "Il fantasma del Conte trova la lavanda così buona che si porta via la bomboletta di {A}."
    ],
    "ferito": [
     "{A} si spruzza il deodorante negli occhi per errore: piange a fontana davanti al fantasma."
    ],
    "male": [
     "La nuvola di lavanda è così fitta che {A} esce a prendere fiato e in villa non ci torna più."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa si avvicina: {A} la profuma di lavanda e lei se la annusa per ore.",
     "{A} spruzza la lavanda davanti al quadro: la Contessa crede di essere in Provenza e sogna."
    ],
    "perde": [
     "La mano della Contessa prende il deodorante di {A} e si profuma l'ascella finché finisce."
    ],
    "ferito": [
     "La Contessa soffia la nuvola indietro: {A} ha la tosse da profumeria per tutta la notte."
    ],
    "male": [
     "«Sa di armadio di mia suocera!», strilla la Contessa del quadro. {A} si offende e va a dormire in albergo."
    ]
   }
  },
  "Lenzuolo per Fingersi Fantasma": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} si infila il lenzuolo e fa «uuuh»: il fantasma crede sia arrivato un cugino e offre il tè.",
     "Sotto il lenzuolo {A} fa «buu» al fantasma del corridoio, che scappa urlando: «Un fantasma!»."
    ],
    "perde": [
     "Il fantasma del Conte trova il lenzuolo di {A} più stirato del suo: fa cambio e sparisce."
    ],
    "ferito": [
     "{A} carica il fantasma col lenzuolo in testa, ma i buchi sono finiti dietro: muro, e bernoccolo."
    ],
    "male": [
     "Il fantasma del Conte prende {A} per il collega del turno di notte: lo saluta e lo manda alla villa accanto."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa scambia {A} nel lenzuolo per il Conte e finge di dormire per non doverci parlare.",
     "La mano della Contessa esce a pizzicare: {A} fa «uuuh» da sotto il lenzuolo e lei la ritira strillando."
    ],
    "perde": [
     "La Contessa prende il lenzuolo di {A} per fare la tenda alla finestra dipinta. ¦ Su misura."
    ],
    "ferito": [
     "La Contessa non ci casca e ride del lenzuolo: a {A} restano le guance rosso fuoco."
    ],
    "male": [
     "«Niente fantasmi in salotto!», strilla la Contessa del quadro: {A} è il più credibile, e finisce fuori."
    ]
   }
  },
  "Tamburello": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula: {A} suona il tamburello e lui, per la vergogna di stonare, smette.",
     "{A} batte il tamburello: il fantasma del corridoio si lancia in una tarantella e scorda lo spavento."
    ],
    "perde": [
     "Il fantasma infila la testa nel tamburello di {A}, STRAP: adesso è un colletto, e gli sta bene."
    ],
    "ferito": [
     "{A} suona il tamburello contro il fantasma fino a farsi venire i crampi al polso."
    ],
    "male": [
     "Il fantasma balla, {A} suona il tamburello, passa la banda del paese: ci si accoda, e la villa resta là."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa: {A} attacca un ritmo e lei, contro voglia, batte il piede.",
     "La mano della Contessa esce a pizzicare: {A} la usa come batacchio sul tamburello e lei la ritira."
    ],
    "perde": [
     "La mano della Contessa buca il tamburello di {A} con un anello: dentro resta solo il cerchio."
    ],
    "ferito": [
     "I sonagli del tamburello rimbombano sulla cornice e le orecchie di {A} fischiano."
    ],
    "male": [
     "La Contessa detesta la musica popolare: fa suonare lo sfratto e {A} se ne va al bar del paese."
    ]
   }
  },
  "Macchina per le Bolle di Sapone": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula: {A} accende le bolle e lui si mette a scoppiarle una a una, felice.",
     "{A} punta le bolle sul corridoio: il fantasma scivola sul sapone e finisce dritto nel bagno."
    ],
    "perde": [
     "Il fantasma del corridoio usa la macchina di {A} per farsi il bagno, e se la porta via col sapone."
    ],
    "ferito": [
     "{A} soffia bolle al fantasma e una torna indietro nell'occhio: ora lo strizza come un pirata."
    ],
    "male": [
     "{A} riempie il corridoio di schiuma: il fantasma scivola, poi anche chi ha soffiato, fino in fondo al viale."
    ]
   },
   "quadro": {
    "ok": [
     "Una bolla si posa sul naso della Contessa: lei starnutisce e {A} si gode la figuraccia.",
     "La Contessa del quadro segue le bolle con gli occhi invece di {A}, e si addormenta contandole."
    ],
    "perde": [
     "La mano della Contessa prende la macchina di {A} per il suo bagno di schiuma. ¦ Privato."
    ],
    "ferito": [
     "Davanti al quadro {A} scivola sul sapone e finisce col sedere per terra: ora cammina a papera."
    ],
    "male": [
     "Il quadro si riempie di schiuma, la Contessa starnutisce e {A} vola dalla finestra fino al prato."
    ]
   }
  },
  "Trombetta da Stadio": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "{A} suona la trombetta in faccia al fantasma: PEEE! Il lenzuolo gli si arriccia tutto.",
     "Il fantasma ulula, {A} risponde con la trombetta da stadio: lui parte a fare la ola."
    ],
    "perde": [
     "Il fantasma del Conte toglie la trombetta a {A} per tifare la sua squadra di fantasmi."
    ],
    "ferito": [
     "{A} suona la trombetta contro il fantasma, ma girata: lui fugge, il PEEE resta nell'orecchio."
    ],
    "male": [
     "La trombetta sveglia i vicini: arrivano in ciabatte e portano {A} a fare la tisana da loro."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa sta per sospirare: {A} suona la trombetta e il sospiro le resta di traverso.",
     "{A} fa PEEE davanti al quadro: la parrucca della Contessa schizza via e lei la cerca."
    ],
    "perde": [
     "La mano della Contessa prende la trombetta di {A} e la usa per chiamare la cameriera."
    ],
    "ferito": [
     "{A} si spaventa del quadro e soffia al contrario: la trombetta suona a ogni respiro."
    ],
    "male": [
     "La Contessa del quadro tifa per l'altra squadra: {A} deve lasciare la curva, e pure la villa."
    ]
   }
  },
  "Vestaglia di Flanella": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte soffia aria gelida, {A} stringe la vestaglia di flanella e non sente niente.",
     "Il fantasma vede {A} in vestaglia, crede sia ora di dormire e per educazione dà la buonanotte."
    ],
    "perde": [
     "Il fantasma ha freddo da trecento anni: sfila la vestaglia a {A} e sparisce nel muro."
    ],
    "ferito": [
     "{A} scappa dal fantasma e inciampa nella cintura della vestaglia: ginocchio a melone."
    ],
    "male": [
     "La vestaglia è così calda che {A} si appisola davanti al fantasma e dorme fino a mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro critica i fiorellini sulla vestaglia di {A} e si scorda di fare paura.",
     "La Contessa sospira dal freddo: {A} appoggia la vestaglia sulla cornice e lei si commuove."
    ],
    "perde": [
     "La mano della Contessa prende la vestaglia di {A} per le serate in cornice. ¦ La flanella dona."
    ],
    "ferito": [
     "{A} si nasconde al quadro ritirando la testa nella vestaglia, come una tartaruga: torcicollo."
    ],
    "male": [
     "«Vestaglia? Allora è ora di andare a letto», dice la Contessa del quadro. {A} va, ma nel letto di casa."
    ]
   }
  },
  "Impermeabile Giallo": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte sputa nebbia umida: {A} tira su il cappuccio giallo e non ne sente una goccia.",
     "Il fantasma vede l'impermeabile giallo di {A}, crede che sia sorto il sole e corre a dormire."
    ],
    "perde": [
     "Il fantasma del corridoio si infila nell'impermeabile di {A} e se ne va sotto la pioggia."
    ],
    "ferito": [
     "{A} scappa dal fantasma con l'impermeabile addosso, su e giù per le scale: faccia lessa."
    ],
    "male": [
     "Il fantasma vede il giallo e fischia: «Taxi!». {A} per educazione l'accompagna in paese."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro guarda l'impermeabile giallo di {A}, resta abbagliata e chiude gli occhi.",
     "La Contessa sospira così forte che piove: {A} col cappuccio non si bagna e lei si offende."
    ],
    "perde": [
     "La mano della Contessa prende l'impermeabile di {A}: nel suo quadro piove dal 1724."
    ],
    "ferito": [
     "Il cappuccio scivola sugli occhi di {A} davanti al quadro: naso contro la cornice."
    ],
    "male": [
     "«Se ha l'impermeabile, fuori piove», dice la Contessa del quadro. {A} apre per controllare, e la porta sbatte."
    ]
   }
  },
  "Cartello «Vietato Spaventare»": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte legge il cartello di {A}, si scusa in latino e torna a fare il bravo.",
     "{A} alza il cartello: il fantasma mostra il permesso di spaventare, ma è scaduto. Va a rinnovarlo."
    ],
    "perde": [
     "Il fantasma del Conte timbra il cartello con «Abolito», lo strappa a {A} e lo appende in bagno."
    ],
    "ferito": [
     "{A} alza il cartello davanti al fantasma e se lo fa cadere sul piede: ora saltella su una gamba."
    ],
    "male": [
     "Il fantasma aggiunge al cartello «Vietato restare». {A} è una persona rispettosa delle regole, e va a casa."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa: {A} le mostra il cartello e lei, educata, si gira verso il muro.",
     "La Contessa sospira: {A} batte il dito sul divieto e lei si copre la bocca col ventaglio."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro, prende il cartello di {A} e ne fa un sottopentola."
    ],
    "ferito": [
     "{A} tiene alto il cartello davanti al quadro per un'ora: adesso le braccia non scendono più."
    ],
    "male": [
     "La Contessa del quadro gira il cartello di {A}: dietro c'è scritto «Uscita». E una freccia."
    ]
   }
  },
  "Maschera da Mostro": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} si mette la maschera e salta fuori: il fantasma del corridoio strilla e gli cade il lenzuolo.",
     "Il fantasma vede la maschera di {A}, la scambia per un cugino e chiede notizie della zia."
    ],
    "perde": [
     "Il fantasma del Conte chiede in prestito la maschera a {A} per il carnevale e non la rende."
    ],
    "ferito": [
     "La maschera da mostro si incolla per il sudore: a {A} restano i segni verdi sul viso."
    ],
    "male": [
     "Con la maschera {A} non vede né il fantasma né la porta finestra: finisce in piazza, e vince un premio."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa fissa: {A} mette la maschera da mostro e lei si copre gli occhi con il ventaglio.",
     "{A} fa una linguaccia con la maschera: la Contessa, scandalizzata, si gira di spalle."
    ],
    "perde": [
     "La Contessa sfila la maschera a {A}, la prova e si piace tanto che se la tiene."
    ],
    "ferito": [
     "{A} respira dentro la maschera davanti al quadro e suda: ora ha i capelli a cespuglio."
    ],
    "male": [
     "La Contessa del quadro scambia la maschera per un mostro vero e urla. {A} si spaventa, e corre in paese."
    ]
   }
  },
  "Libro di Barzellette": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula annoiato: {A} legge una barzelletta e lui ride fino a sgonfiarsi.",
     "{A} legge la barzelletta del lenzuolo in lavatrice: il fantasma vuole il finale e si siede buono."
    ],
    "perde": [
     "Il fantasma del Conte si tiene il libro di barzellette di {A}: ha trecento anni di noia da smaltire."
    ],
    "ferito": [
     "Il fantasma ride e chiede «Un'altra!» per ore: {A} finisce con la voce di un gabbiano."
    ],
    "male": [
     "Il fantasma non capisce la battuta e si infuria: {A} corre via e va a spiegarla al bar del paese."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa: {A} legge una barzelletta e lei ride così tanto da chiudere gli occhi.",
     "{A} legge una barzelletta sui quadri: la Contessa fa l'offesa, si mette di profilo e non guarda più."
    ],
    "perde": [
     "La mano della Contessa si prende il libro di {A}: vuole fare la spiritosa con gli altri ritratti."
    ],
    "ferito": [
     "{A} legge cento barzellette alla Contessa del quadro, che non ride mai: orecchie rosse dalla vergogna."
    ],
    "male": [
     "La Contessa sbadiglia alla terza barzelletta, {A} si contagia e russa fino a mezzogiorno."
    ]
   }
  },
  "Teglia di Lasagne": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte sente il profumo delle lasagne di {A}, depone lo spavento e chiede il bis.",
     "{A} offre un quadrato di lasagne al fantasma del corridoio: lui piange dalla commozione, sa di casa."
    ],
    "perde": [
     "Il fantasma si tuffa nella teglia di {A}, la vuota fino alla crosticina e lascia solo il fondo."
    ],
    "ferito": [
     "{A} scappa dal fantasma con la teglia bollente in mano: dito a salsicciotto."
    ],
    "male": [
     "Dopo tre porzioni {A} dimentica il fantasma e dorme sul divano fino a mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa la teglia di {A}: le viene l'acquolina e non pensa più a fare paura.",
     "La mano della Contessa esce con la forchetta: {A} le dà un angolino e lei si ritira felice."
    ],
    "perde": [
     "La Contessa trascina la teglia di {A} nella cornice: ora è la cena di gala dei ritratti."
    ],
    "ferito": [
     "La mano della Contessa e {A} tirano la teglia, uno di qua e una di là: besciamella sui capelli."
    ],
    "male": [
     "La Contessa vuole la ricetta: {A} va dalla nonna a copiarla, si ferma a cena e non rientra."
    ]
   }
  },
  "Minestrone all'Aglio": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} soffia sul minestrone all'aglio: la puzza investe il fantasma del Conte, che scappa dal camino.",
     "Il fantasma ulula, {A} gli offre il minestrone: lui ne prende tre scodelle e si addormenta."
    ],
    "perde": [
     "Il fantasma del corridoio si tuffa nel pentolone di {A}, beve fino al fondo e lascia il mestolo."
    ],
    "ferito": [
     "{A} minaccia il fantasma col mestolo e il minestrone vola sui capelli: si sente da cento metri."
    ],
    "male": [
     "Il minestrone puzza così tanto che il fantasma resiste e {A} no: esce a prendere aria, fino al mattino."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa allunga la mano e {A} ci mette dentro un mestolo di minestrone: lei si ritira schizzando.",
     "La Contessa del quadro annusa il minestrone di {A}: si tappa il naso e non guarda più nessuno."
    ],
    "perde": [
     "La mano della Contessa ruba il pentolone di {A} e nel quadro comincia una cena di gala."
    ],
    "ferito": [
     "{A} mangia il minestrone davanti al quadro per farsi coraggio: adesso ha un alito che appassisce le piante."
    ],
    "male": [
     "La Contessa chiede il bis, {A} va al mercato a comprare altro aglio e non torna alla villa."
    ]
   }
  },
  "Retino per Farfalle": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} cala il retino sulla testa del fantasma, che non vede più la strada e torna indietro.",
     "Il fantasma del Conte volteggia, {A} lo rincorre col retino e lui, lusingato, fa la farfalla."
    ],
    "perde": [
     "Il fantasma del Conte infila la testa nel retino di {A}, gli piace come cuffia da notte e se lo tiene."
    ],
    "ferito": [
     "Rincorrendo il fantasma col retino, {A} acciuffa un attaccapanni: ora ha il collo storto."
    ],
    "male": [
     "{A} col retino manca il fantasma e prende una falena, che è fortissima: volano insieme oltre il cancello."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce dal quadro: {A} la acchiappa col retino e lei chiede pace.",
     "{A} agita il retino davanti al quadro: la Contessa insegue la rete con gli occhi e si addormenta."
    ],
    "perde": [
     "La mano della Contessa prende il retino di {A} per pescare i suoi pesci dipinti."
    ],
    "ferito": [
     "{A} si nasconde al quadro con la testa nel retino: ora ha la faccia a quadretti."
    ],
    "male": [
     "La Contessa del quadro ordina «una farfalla gialla». {A} la cerca nel prato, e al buio sono tutte nere."
    ]
   }
  },
  "Cipolla a Fette": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte si avvicina: {A} gli sventola la cipolla a fette e lui piange come una fontana.",
     "Con la cipolla di {A} il fantasma scoppia in lacrime e confessa che si annoia solo da secoli."
    ],
    "perde": [
     "Il fantasma del Conte si porta via la cipolla di {A} per la sua insalata. ¦ Con l'aceto."
    ],
    "ferito": [
     "{A} sventola la cipolla e il fantasma piange, ma qui si piange di più: occhi come due pomodori."
    ],
    "male": [
     "{A} piange per la cipolla, il fantasma si commuove e chiama un taxi: «Torna a casa, su, su»."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa: {A} le avvicina la cipolla e il trucco le cola fino alla cornice.",
     "{A} strofina la cipolla sotto il quadro: la Contessa piange così tanto che non vede più niente."
    ],
    "perde": [
     "La mano della Contessa prende la cipolla di {A} per il soffritto del suo pranzo dipinto."
    ],
    "ferito": [
     "La Contessa del quadro piange a secchiate per la cipolla: {A} scivola nella pozza, e resta il segno."
    ],
    "male": [
     "«Quella puzza fuori di qui!», grida la Contessa del quadro. La cipolla è in mano a {A}, che esce con lei."
    ]
   }
  },
  "Zaino Pieno di Merendine": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte vola addosso a {A} e finisce nello zaino: esce dopo un'ora, col cioccolato sul lenzuolo.",
     "{A} dà una merendina al cioccolato al fantasma: lui la mangia piano e promette di fare il bravo."
    ],
    "perde": [
     "Il fantasma del corridoio porta via lo zaino di {A} a spalle, briciole comprese."
    ],
    "ferito": [
     "{A} scappa dal fantasma con lo zaino pesante e finisce a pancia in su, come una tartaruga."
    ],
    "male": [
     "{A} mangia tutte le merendine per la paura, poi crolla e dorme fino a mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro allunga la mano: {A} le mette un biscotto e lei smette di fissare per mangiare.",
     "{A} scarta una merendina davanti al quadro: la Contessa fissa solo quella e scorda di fare paura."
    ],
    "perde": [
     "La mano della Contessa s'infila nello zaino di {A} e lo svuota: resta l'incarto."
    ],
    "ferito": [
     "{A} mastica troppe merendine sotto lo sguardo del quadro: adesso ha il singhiozzo alla fragola."
    ],
    "male": [
     "Le merendine finiscono: {A} va a fare rifornimento al supermercato e chiude la nottata là."
    ]
   }
  },
  "Calzini Portafortuna": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} si toglie i calzini portafortuna e li sventola: il fantasma del Conte scappa a naso tappato.",
     "Il fantasma ulula, {A} gli mostra i calzini coi buchi: commosso, lui si mette a rammendarli."
    ],
    "perde": [
     "Il fantasma del Conte ha freddo ai piedi da trecento anni: si prende i calzini di {A} e se ne va."
    ],
    "ferito": [
     "{A} scappa dal fantasma coi calzini lisci, sul marmo: una spaccata perfetta, e ora cammina a X."
    ],
    "male": [
     "I calzini portafortuna portano {A} dritto alla porta, al bus e al divano di casa."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa allunga la mano: {A} le infila un calzino fino al gomito e lei la ritira schifata.",
     "La Contessa fissa {A}, che si scalza e appoggia i calzini sotto il quadro: occhi chiusi all'istante."
    ],
    "perde": [
     "La mano della Contessa ruba i calzini di {A} e li usa come guanti per la serata di gala."
    ],
    "ferito": [
     "Senza calzini sul pavimento gelato, davanti al quadro, {A} comincia a battere i denti."
    ],
    "male": [
     "La Contessa del quadro sviene per la puzza dei calzini: {A} corre a lavarli, e la lavanderia chiude all'alba."
    ]
   }
  },
  "Palla da Bowling": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} fa rotolare la palla in corridoio: il fantasma del Conte salta come un birillo. STRIKE!",
     "Il fantasma si lancia e {A} gli porge la palla da bowling: pesa tanto che lui sprofonda nel pavimento."
    ],
    "perde": [
     "{A} tira la palla contro il fantasma: lo attraversa, scende le scale e rotola fino al paese."
    ],
    "ferito": [
     "Arriva il fantasma e a {A} scivola la palla da bowling, sul piede: ora si va a saltelli."
    ],
    "male": [
     "{A} rincorre la palla giù per le scale e fuori dal portone: finisce al bowling e non torna."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa allunga la mano: {A} ci mette dentro la palla da bowling e il braccio crolla.",
     "{A} fa girare la palla lucida davanti al quadro: la Contessa si ipnotizza e chiude gli occhi."
    ],
    "perde": [
     "La Contessa afferra la palla di {A} e la usa come mappamondo. ¦ E non la molla."
    ],
    "ferito": [
     "{A} minaccia il quadro con la palla da bowling, le dita restano nei buchi: mano a pinza."
    ],
    "male": [
     "La palla buca la cornice: la Contessa chiede i danni e {A} fugge fino al capolinea."
    ]
   }
  },
  "Tappi per le Orecchie": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula a squarciagola: {A} ha i tappi nelle orecchie e gli sorride gentilmente.",
     "Il fantasma ulula per un quarto d'ora, {A} coi tappi non sente: lui resta senza voce e si arrende."
    ],
    "perde": [
     "Il fantasma del Conte ruba i tappi a {A}: non sopporta più il rumore delle proprie catene."
    ],
    "ferito": [
     "Coi tappi {A} non sente il fantasma arrivare da dietro: salto, lampadario, bernoccolo."
    ],
    "male": [
     "Coi tappi {A} si addormenta in piedi mentre il fantasma ulula, e dorme fino a mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro sospira e sospira: {A} coi tappi non sente e lei alla fine si stufa.",
     "La Contessa borbotta critiche sul pigiama: {A} coi tappi la saluta felice e lei ci resta di stucco."
    ],
    "perde": [
     "La mano della Contessa sfila i tappi a {A} e li usa per non sentire il marito russare. ¦ Finalmente."
    ],
    "ferito": [
     "Davanti al quadro {A} spinge i tappi troppo in fondo: adesso parla urlando, e risponde «Eh?»."
    ],
    "male": [
     "La Contessa del quadro dice «Chi resta alzi la mano». {A} ha i tappi, non sente, e finisce fuori."
    ]
   }
  },
  "Carrello della Spesa Corazzato": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} parte col carrello corazzato e lui salta di lato come un torero.",
     "Il fantasma vuole un giro: {A} lo mette nel carrello corazzato e lo spinge fino in fondo al corridoio."
    ],
    "perde": [
     "Il fantasma del corridoio salta nel carrello di {A}, prende la discesa delle scale e non frena."
    ],
    "ferito": [
     "{A} spinge il carrello contro il fantasma: la ruota storta sterza e la caviglia prende il colpo."
    ],
    "male": [
     "{A} scappa dal fantasma dentro il carrello corazzato, e davanti ci sono le scale. ¦ Poi il viale, poi il paese."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce verso {A}, ma trova le sbarre del carrello: conta le dita e rientra.",
     "La Contessa del quadro fissa il carrello di {A}, crede sia il banco del mercato e chiede due mele."
    ],
    "perde": [
     "La mano della Contessa afferra il carrello di {A} e lo tira nel quadro: serve per le sue spese."
    ],
    "ferito": [
     "{A} si nasconde dal quadro nel carrello corazzato: esce coi quadretti stampati in faccia."
    ],
    "male": [
     "La Contessa detta la lista della spesa: {A} ha il carrello, e va. ¦ C'è la coda."
    ]
   }
  },
  "Tuta da Apicoltore": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva e {A}, con la tuta da apicoltore, lo affumica: tossisce e se ne va.",
     "Il fantasma vede {A} con la retina in faccia, la prende per una zanzariera e bussa per entrare."
    ],
    "perde": [
     "Il fantasma del corridoio cercava un vestito nuovo da trecento anni: ora ha la tuta da apicoltore di {A}."
    ],
    "ferito": [
     "Arriva il fantasma e {A} scopre che nella tuta da apicoltore c'è ancora un'ape. ¦ Dalla parte del sedere."
    ],
    "male": [
     "Arriva il fantasma, e con lui uno sciame che riconosce la tuta: {A} corre fino allo stagno, e ci entra."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa prova a pizzicare {A}, ma trova i guanti da apicoltore: si arrende annoiata.",
     "La Contessa cerca gli occhi di {A}, ma c'è la retina: rinuncia, e fissa l'attaccapanni."
    ],
    "perde": [
     "La mano della Contessa sfila il cappello con la retina a {A}: diventa il suo velo da sposa."
    ],
    "ferito": [
     "{A} nella tuta suda davanti al quadro: la faccia è un pomodoro e la retina si appiccica."
    ],
    "male": [
     "{A} fissa il quadro nella tuta da apicoltore, caldissima: sonno da sauna fino a mezzogiorno."
    ]
   }
  },
  "Peperoncino Piccantissimo": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} gli fa assaggiare il peperoncino e lui scappa soffiando fiamme.",
     "{A} morde il peperoncino e sbuffa una fiammata: il fantasma si scusa e cambia corridoio."
    ],
    "perde": [
     "Il fantasma del corridoio ha freddo da trecento anni, e si mangia il peperoncino di {A}: ora sta benissimo."
    ],
    "ferito": [
     "{A} morde il peperoncino per darsi coraggio contro il fantasma: lacrime e lingua rossa."
    ],
    "male": [
     "Arriva il fantasma, {A} morde il peperoncino e corre a cercare acqua: la trova nello stagno del vicino."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa prende il peperoncino di {A}: lei lo lecca, fa «ahi» e si chiude nel quadro.",
     "{A} passa il peperoncino sotto il naso del quadro: la Contessa starnutisce e gira la faccia."
    ],
    "perde": [
     "La mano della Contessa esce, ruba il peperoncino di {A} e lo mette nel suo ragù."
    ],
    "ferito": [
     "{A} si strofina l'occhio col dito del peperoncino davanti al quadro: occhio rosso come un semaforo."
    ],
    "male": [
     "{A} fissa il quadro masticando il peperoncino, da duri: poi corre fuori a mangiare la neve. ¦ È estate."
    ]
   }
  },
  "Formaggio Puzzolente": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} scarta il formaggio puzzolente e lui si tappa il naso e scappa.",
     "{A} offre il formaggio al fantasma: lui, che non mangia da trecento anni, si siede e ringrazia."
    ],
    "perde": [
     "Il fantasma del corridoio adora il formaggio di {A}: lo mangia tutto, crosta compresa, e si sente meglio."
    ],
    "ferito": [
     "Contro il fantasma {A} apre il formaggio troppo vicino: ora ha il naso tappato e la voce nasale."
    ],
    "male": [
     "Il fantasma dichiara il formaggio di {A} arma non permessa e accompagna tutti e due fuori dal cancello."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro storce il naso: {A} le mette il formaggio sotto e lei ritira pure la mano.",
     "La mano della Contessa esce verso {A}, incontra il formaggio puzzolente e torna dentro a lavarsi."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro, prende il formaggio di {A} e lo grattugia sul tè."
    ],
    "ferito": [
     "{A} assaggia il formaggio puzzolente davanti al quadro: lingua in fiamme e un alito che fa eco."
    ],
    "male": [
     "La Contessa sviene per il formaggio, e la puzza resta: {A} esce a prendere aria, fino a mezzogiorno."
    ]
   }
  },
  "Guantoni da Boxe": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} saltella sul posto coi guantoni e lui scappa senza provare.",
     "{A} tende un guantone al fantasma, da sportivi: lui lo tocca, «pof», e il match finisce lì."
    ],
    "perde": [
     "Il fantasma ci si infila dentro, si mette a fare il campione e se ne va coi guantoni di {A}."
    ],
    "ferito": [
     "Arriva il fantasma, a {A} prude il naso, e ha i guantoni da boxe: si gratta, e va al tappeto."
    ],
    "male": [
     "Arriva il fantasma, {A} coi guantoni non riesce a girare la chiave: quella del portone, per rientrare."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce: {A} la prende fra i guantoni e la rimette nella cornice con garbo.",
     "La Contessa del quadro fissa {A}, che saltella sul posto coi guantoni: lei fa da arbitro e conta."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro e sfila i guantoni a {A}: le servono da scaldamani."
    ],
    "ferito": [
     "{A} saltella coi guantoni davanti al quadro e si strofina un occhio: ora è un occhio nero, e di gomma."
    ],
    "male": [
     "La Contessa conta: «Uno, due, tre...». {A}, sul tappeto, arriva a dieci e resta giù, fino a mezzogiorno."
    ]
   }
  },
  "Palloncini d'Acqua": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula e {A} gli tira un palloncino: il lenzuolo gocciola e va a stendersi.",
     "Un palloncino di {A} scoppia sul fantasma, che ride come un bambino e chiede il bis per ore."
    ],
    "perde": [
     "Il fantasma del corridoio prende la busta dei palloncini di {A} e va a fare la guerra in soffitta."
    ],
    "ferito": [
     "{A} tira un palloncino al fantasma, che è trasparente: colpisce il muro e torna indietro. Doccia gelata."
    ],
    "male": [
     "Il fantasma risponde ai palloncini con un secchio: {A} ha perso la guerra, e va a casa ad asciugarsi."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro sbuffa: {A} agita un palloncino pieno e lei si ritrae per la messa in piega.",
     "La mano della Contessa esce verso {A} e trova un palloncino: lo stringe, splash, e corre dentro ad asciugarsi."
    ],
    "perde": [
     "La mano della Contessa esce con uno spillo e buca uno per uno i palloncini di {A}: finita la scorta."
    ],
    "ferito": [
     "Davanti al quadro {A} stringe troppo un palloncino d'acqua: è gelata, e parte il singhiozzo."
    ],
    "male": [
     "I palloncini hanno sciolto i colori della Contessa: {A} porta il quadro dal restauratore, che apre alle nove."
    ]
   }
  },
  "Coriandoli": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva serio: {A} lancia coriandoli e lui crede che sia la sua festa.",
     "{A} butta una manciata di coriandoli al fantasma: si attaccano al lenzuolo e lui diventa a pois."
    ],
    "perde": [
     "Il fantasma del corridoio si porta via il sacchetto dei coriandoli di {A} per la sua sfilata."
    ],
    "ferito": [
     "{A} tira i coriandoli al fantasma, ma controvento: li ritrova nel naso, uno per colore."
    ],
    "male": [
     "Il fantasma vede i coriandoli e apre la sfilata: {A} dietro, a passo di danza, fino in piazza."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce: {A} le riempie il palmo di coriandoli e lei si ferma a guardarli.",
     "La Contessa del quadro sospira: {A} le lancia i coriandoli e lei ride come a Carnevale."
    ],
    "perde": [
     "La mano della Contessa prende tutti i coriandoli di {A} e li appiccica sul suo abito."
    ],
    "ferito": [
     "{A} soffia i coriandoli al quadro, poi prende fiato troppo presto: tosse a colori."
    ],
    "male": [
     "«Chi pulisce?», chiede la Contessa. {A} raccoglie i coriandoli uno a uno, e la scia porta fino al cancello."
    ]
   }
  },
  "Asciugacapelli": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} accende l'asciugacapelli e il lenzuolo vola su come una gonna.",
     "{A} spara aria calda sul fantasma gelato del corridoio: «Aaah», fa lui, e si addormenta sul posto."
    ],
    "perde": [
     "Il fantasma appende al lampadario il filo dell'asciugacapelli di {A} e ci dondola finché si strappa."
    ],
    "ferito": [
     "L'asciugacapelli va al massimo contro il fantasma e a {A} resta una cotonatura da anni Ottanta."
    ],
    "male": [
     "Il fantasma stacca la corrente: {A} esce con l'asciugacapelli in mano a cercare una presa e non torna."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce dal quadro: un soffio dell'asciugacapelli di {A} e si asciuga lo smalto.",
     "La Contessa del quadro sospira, {A} le soffia in faccia: la parrucca le vola e lei corre a cercarla."
    ],
    "perde": [
     "La mano della Contessa prende l'asciugacapelli di {A} e si fa la piega: la spina è nel quadro."
    ],
    "ferito": [
     "Davanti al quadro, l'asciugacapelli risucchia una ciocca a {A}: esce riccia come un pompon."
    ],
    "male": [
     "{A} asciuga la Contessa, il quadro si secca, la villa salta: serve un fusibile, e il negozio è in paese."
    ]
   }
  },
  "Tovaglia a Quadri": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} stende la tovaglia a quadri per terra e lui si siede al picnic.",
     "{A} sventola la tovaglia a quadri come un torero: il fantasma carica, olé, e finisce nel muro."
    ],
    "perde": [
     "Il fantasma vede la tovaglia di {A}, la preferisce al suo lenzuolo e se la mette addosso."
    ],
    "ferito": [
     "{A} si nasconde dal fantasma sotto la tovaglia a quadri, e cammina: capitombolo sull'orlo."
    ],
    "male": [
     "{A} scappa dal fantasma con la tovaglia sulla testa, senza vedere niente: si ferma in un picnic. In un parco."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa: {A} copre la cornice con la tovaglia e lei resta a contare i quadretti.",
     "La mano della Contessa esce verso {A}, trova la tovaglia a quadri e si mette ad apparecchiare."
    ],
    "perde": [
     "La mano della Contessa tira la tovaglia di {A} dentro il quadro: la vuole sul suo tavolo."
    ],
    "ferito": [
     "{A} si avvolge nella tovaglia davanti al quadro e rimane a rotolino: si cammina a passetti."
    ],
    "male": [
     "La Contessa ha voglia di un picnic: {A} stende la tovaglia a quadri in giardino, e il portone si chiude."
    ]
   }
  },
  "Tombola": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} gli dà una cartella della tombola e lui si siede buono ad aspettare.",
     "{A} canta i numeri al fantasma del corridoio: gli manca il 77, e non spaventa più nessuno finché non esce."
    ],
    "perde": [
     "Il fantasma fa cinquina, vince il sacchetto coi numeri e si porta via tutta la tombola di {A}."
    ],
    "ferito": [
     "{A} gioca a tombola col fantasma, coi fagioli per segnare: uno, chissà come, finisce nel naso."
    ],
    "male": [
     "Il fantasma vuole un'altra partita di tombola, e un'altra: {A} crolla sulla cartella, fino a mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa la cartella di {A}: le manca il 47, e si mette ad aspettarlo con ansia.",
     "{A} chiama «ambo!» sotto il quadro: la Contessa conta le sue caselle e non guarda più nessuno."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro e prende le cartelle di {A}: giocherà con le sue amiche."
    ],
    "ferito": [
     "La Contessa grida «Tombola!» all'improvviso e {A} salta: capelli dritti, e fagioli dappertutto."
    ],
    "male": [
     "La Contessa vince la tombola, in palio c'era un'uscita: {A} deve accompagnare il quadro a cena fuori."
    ]
   }
  },
  "Fisarmonica": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva ululando: {A} apre la fisarmonica e lui si mette a ballare il liscio.",
     "{A} apre la fisarmonica e poi la chiude in faccia al fantasma: il soffio lo spedisce in soffitta."
    ],
    "perde": [
     "Il fantasma del corridoio resta chiuso nella fisarmonica di {A}: ora ulula lei, e non si può suonare."
    ],
    "ferito": [
     "{A} chiude il mantice sul naso mentre suona al fantasma: naso schiacciato, voce da papera."
    ],
    "male": [
     "Il fantasma chiede un ballo, poi un altro: {A} lo accompagna suonando fino alla sagra del paese."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa: {A} suona il valzer e lei chiude gli occhi per ballarlo in testa.",
     "La mano della Contessa esce: {A} la mette tra le pieghe del mantice, lei sente il solletico e la ritira."
    ],
    "perde": [
     "La mano della Contessa strappa la fisarmonica a {A}, la porta nel quadro e non la molla."
    ],
    "ferito": [
     "{A} suona per un'ora davanti al quadro, apri e chiudi: le braccia vanno avanti da sole."
    ],
    "male": [
     "{A} suona al quadro una ninna nanna di montagna: la Contessa resta sveglia, chi suona no. Mezzogiorno."
    ]
   }
  },
  "Regole della Villa Incorniciate": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} mostra la regola 3, «vietato ululare», e lui chiude la bocca.",
     "{A} legge al fantasma la regola sulle ciabatte: lui scopre di essere scalzo e va a cercarle."
    ],
    "perde": [
     "Il fantasma del corridoio prende il quadretto delle regole di {A} e ne scrive di nuove a suo favore."
    ],
    "ferito": [
     "{A} legge le regole al fantasma, tutte le quaranta: ora ha la voce di un citofono rotto."
    ],
    "male": [
     "Il fantasma trova la regola 8: «di notte gli ospiti dormono a casa loro». {A} va, per rispetto."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro allunga la mano: {A} indica «vietato toccare gli ospiti» e lei la ritira.",
     "{A} mette le regole davanti al quadro: la Contessa legge, piano, senza occhiali, e ne ha per tutta la notte."
    ],
    "perde": [
     "La mano della Contessa esce e prende le regole: le appende nel suo quadro e {A} non le rivede più."
    ],
    "ferito": [
     "Davanti al quadro, il quadretto delle regole cade sul piede di {A}: saltelli a una gamba."
    ],
    "male": [
     "La Contessa indica la regola 12: «Chi fissa i quadri dorme fuori». {A} aveva appena finito di leggerla."
    ]
   }
  },
  "Mazza da Baseball di Spugna": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} gli sventola la mazza di spugna e lui, offeso, torna nel muro.",
     "{A} lancia una pallina, il fantasma prova la mazza di spugna: fuori campo. È così contento che se ne va."
    ],
    "perde": [
     "{A} dà un colpo al fantasma, la mazza di spugna gli passa attraverso e finisce nel camino. Acceso."
    ],
    "ferito": [
     "{A} mena la mazza di spugna, il fantasma è trasparente: tre giri a vuoto, e capogiro."
    ],
    "male": [
     "Il fantasma lancia, {A} batte: la pallina vola fuori dalla finestra. Chi batte va a riprenderla. ¦ Regola antica."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce: {A} la rimanda indietro con un «pof» di spugna e lei ride.",
     "La Contessa del quadro fissa la mazza di {A}, allunga un dito, la schiaccia: è spugna. Ride mezz'ora."
    ],
    "perde": [
     "La mano della Contessa prende la mazza di spugna di {A} per lavare la carrozza."
    ],
    "ferito": [
     "{A} si appoggia alla mazza di spugna davanti al quadro, con aria sicura: si piega. Sedere a terra."
    ],
    "male": [
     "{A} mette la mazza di spugna sotto la testa, solo un momento, davanti al quadro: mezzogiorno."
    ]
   }
  },
  "Karaoke Portatile": {
   "tag": "r",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula, {A} accende il karaoke: duetto, e lui si commuove al ritornello.",
     "{A} canta al karaoke, il fantasma del corridoio si tappa le orecchie e rientra nel muro."
    ],
    "perde": [
     "Il fantasma del Conte vince il duetto e si porta via il karaoke di {A} per il suo debutto."
    ],
    "ferito": [
     "{A} canta più forte del fantasma: la voce va via e ora esce solo un fischio di teiera."
    ],
    "male": [
     "Il fantasma sceglie una lagna di quaranta strofe: {A} cede alla terza e dorme fino a mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa {A}, che accende il karaoke: lei si mette a segnare i punti.",
     "{A} canta al quadro una canzone del 1700: la Contessa chiude gli occhi, canta anche lei e si scorda del resto."
    ],
    "perde": [
     "La mano della Contessa esce dalla cornice, strappa il microfono a {A} e non glielo ridà più."
    ],
    "ferito": [
     "{A} fa l'acuto davanti al quadro, a bocca spalancata: ora la mascella non si chiude."
    ],
    "male": [
     "La Contessa alza la paletta: zero. {A}, col karaoke sottobraccio, esce di scena, e pure dalla villa."
    ]
   }
  },
  "Accappatoio di Spugna": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte soffia gelo: {A} si stringe nell'accappatoio e lui sente invidia del calduccio.",
     "{A} presta l'accappatoio al fantasma, che è gelato: lui ci si avvolge e rimane buono in poltrona."
    ],
    "perde": [
     "Il fantasma del corridoio indossa l'accappatoio di {A} e va a farsi il bagno: non torna più."
    ],
    "ferito": [
     "{A} scappa dal fantasma nell'accappatoio troppo lungo e pesta la cintura: ginocchio gonfio."
    ],
    "male": [
     "Arriva il fantasma e {A}, in accappatoio, scappa in giardino: partono gli irrigatori. Bagno fatto."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce verso {A}, tocca l'accappatoio di spugna: «Che morbido». E resta ad accarezzarlo.",
     "La Contessa del quadro fissa l'accappatoio di {A} e si ricorda delle terme: chiude gli occhi, beata."
    ],
    "perde": [
     "La mano della Contessa sfila la cintura e tira: l'accappatoio di {A} sparisce nel quadro."
    ],
    "ferito": [
     "{A} si tira su il cappuccio per non vedere il quadro: non vede più neanche lo stipite."
    ],
    "male": [
     "{A} si stringe nell'accappatoio davanti al quadro: caldo, soffice, un attimo solo. ¦ Sono le dodici."
    ]
   }
  },
  "Cappello di Paglia": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} gli calza il cappello di paglia e lui, sentendosi in ferie, si sdraia.",
     "{A} sventola il cappello di paglia: il fantasma, leggero com'è, vola via in un soffio dalla finestra."
    ],
    "perde": [
     "Il fantasma prova il cappello di {A}, si trova bellissimo e se lo tiene per il resto dei secoli."
    ],
    "ferito": [
     "{A} si cala il cappello di paglia sugli occhi per non vedere il fantasma. ¦ Nemmeno la colonna."
    ],
    "male": [
     "Arriva il fantasma, {A} si cala il cappello di paglia sugli occhi, da spiaggia: siesta fino a mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce per toccare {A}, ma la falda del cappello di paglia è larga: tocca paglia.",
     "La Contessa fissa {A}, che abbassa il cappello di paglia: lei fissa la falda, poi si stufa."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro e prende il cappello di {A} per le domeniche in campagna."
    ],
    "ferito": [
     "{A} si sventola col cappello sotto il quadro: un filo di paglia entra nell'orecchio e prude."
    ],
    "male": [
     "La Contessa soffia, il cappello di paglia vola dalla finestra: {A} lo insegue nel vento, campo dopo campo."
    ]
   }
  },
  "Paperella di Gomma": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} schiaccia la paperella, QUACK: il fantasma del Conte fa un salto e finisce sul lampadario.",
     "Il fantasma vede la paperella di {A}, gli viene voglia di bagnetto e corre a riempire la vasca."
    ],
    "perde": [
     "Il fantasma del corridoio adotta la paperella di {A} come animale da compagnia e la porta a spasso."
    ],
    "ferito": [
     "Arriva il fantasma, {A} stringe la paperella e si spaventa del QUACK: singhiozzo, con l'eco."
    ],
    "male": [
     "Il fantasma lancia la paperella dalla finestra: {A} la segue nel ruscello, fino al paese."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro sospira, la paperella di {A} fa QUACK ogni volta: lei si vergogna e smette.",
     "La mano della Contessa esce e {A} ci mette la paperella: lei la coccola e non fa più paura."
    ],
    "perde": [
     "La Contessa prende la paperella di {A} per il suo bagnetto reale. ¦ Senza restituzione."
    ],
    "ferito": [
     "La Contessa del quadro sospira, {A} risponde «quack» per un'ora: adesso esce solo quello."
    ],
    "male": [
     "«Quella bestia allo stagno!», ordina la Contessa del quadro. {A} l'accompagna, e fa il bagno anche lei."
    ]
   }
  },
  "Uno Spicchio d'Aglio Solo": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} mostra lo spicchio d'aglio: il fantasma ride così tanto che si sgonfia come un palloncino.",
     "Il fantasma del Conte ulula a bocca aperta, {A} ci lancia dentro lo spicchio: alito da buttare."
    ],
    "perde": [
     "Il fantasma del corridoio si prende lo spicchio di {A} per la sua insalata e se ne va fischiando."
    ],
    "ferito": [
     "{A} strizza lo spicchio d'aglio contro il fantasma e si centra gli occhi: ora piange a fontana."
    ],
    "male": [
     "Il fantasma vede lo spicchio, ride e chiama gli amici a guardarlo: {A} va a comprarne altri, in città."
    ]
   },
   "quadro": {
    "ok": [
     "{A} sbuccia lo spicchio sotto il quadro: la Contessa sente l'odore e gira la testa dall'altra parte.",
     "La mano della Contessa si avvicina: {A} le strofina lo spicchio sul polso, e lei corre a lavarsi."
    ],
    "perde": [
     "La mano della Contessa prende lo spicchio di {A} e lo mette nell'arrosto dipinto. ¦ Mancava."
    ],
    "ferito": [
     "{A} mastica lo spicchio crudo davanti al quadro: l'occhio comincia a lacrimare."
    ],
    "male": [
     "La Contessa deride lo spicchio unico: {A} va a cercare una treccia intera dal fruttivendolo e sparisce."
    ]
   }
  },
  "Cerotto con gli Orsetti": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ha il lenzuolo strappato: {A} ci mette il cerotto con gli orsetti e lui si scioglie.",
     "Il fantasma ulula, {A} gli appiccica il cerotto sulla bocca: lui ammutolisce e se ne va."
    ],
    "perde": [
     "Il fantasma del Conte vuole l'orsetto per il suo livido: prende il cerotto di {A} e non lo ridà."
    ],
    "ferito": [
     "{A} si mette il cerotto sugli occhi per non vedere il fantasma e trova la porta. Col naso."
    ],
    "male": [
     "Il fantasma vuole un cerotto anche lui, poi tutta la famiglia: {A} va in farmacia, e c'è la fila."
    ]
   },
   "quadro": {
    "ok": [
     "{A} mette il cerotto con gli orsetti su un occhio del quadro: con uno solo la Contessa non fa paura.",
     "La mano della Contessa si sbuccia sulla cornice: {A} le mette l'orsetto e lei diventa dolcissima."
    ],
    "perde": [
     "La Contessa ruba il cerotto a {A} e se lo mette sul neo. ¦ Sparito."
    ],
    "ferito": [
     "{A} si strappa il cerotto per attaccarlo al quadro: via i peli, e la voce resta in falsetto."
    ],
    "male": [
     "«Gli orsetti sono da bambini, e i bambini vanno a letto», dice la Contessa. {A} ubbidisce: letto di casa."
    ]
   }
  },
  "Bustina di Sale del Bar": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula a bocca aperta: {A} ci versa la bustina di sale e lui va a cercare l'acqua.",
     "{A} strappa la bustina del bar: il fantasma, che ha fissazione per le buone maniere, chiede il pepe."
    ],
    "perde": [
     "Il fantasma prende la bustina di sale di {A} per la sua frittata e se la porta nel muro."
    ],
    "ferito": [
     "{A} tira il sale contro il fantasma, ma è contro vento: ora piange da un occhio solo."
    ],
    "male": [
     "Una bustina non basta: {A} torna al bar a prenderne altre e resta lì fino al cappuccino del mattino."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce a pizzicare: {A} le sparge il sale sopra e lei si ritira di scatto.",
     "La Contessa del quadro fissa la bustina di {A}, legge l'oroscopo stampato sopra e si distrae."
    ],
    "perde": [
     "La Contessa prende la bustina di sale di {A} per la sua minestra dipinta. ¦ Era sciapa."
    ],
    "ferito": [
     "{A} si butta il sale dietro la spalla per non farsi fissare dal quadro: finisce nel colletto, e prude."
    ],
    "male": [
     "La Contessa del quadro legge sulla bustina «Bar Centrale» e ordina un caffè: {A} deve andare a prenderlo."
    ]
   }
  },
  "Coperchio della Pentola": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte carica, {A} alza il coperchio come uno scudo: DONG, lui rimbalza indietro.",
     "{A} batte il coperchio con un dito: il fantasma crede sia l'ora di pranzo e va in cucina."
    ],
    "perde": [
     "Il fantasma arriva, a {A} scappa il coperchio: rotola per le scale, per il viale, ed è ancora in viaggio."
    ],
    "ferito": [
     "{A} si ripara dal fantasma col coperchio, di corsa e troppo vicino: naso piatto."
    ],
    "male": [
     "Il fantasma ulula, squilla il telefono: è la mamma, rivuole il coperchio. {A} corre, e resta a pranzo."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce a pizzicare: {A} la ferma sotto il coperchio come una mosca.",
     "{A} fa specchiare la Contessa nel coperchio lucido: lei si vede storta e si mette a sistemarsi."
    ],
    "perde": [
     "La Contessa strappa il coperchio a {A} per coprire la sua zuppiera dipinta. ¦ Finalmente."
    ],
    "ferito": [
     "Lo sguardo della Contessa rimbalza sul coperchio e torna su {A}: occhi incrociati."
    ],
    "male": [
     "{A} fa cadere il coperchio davanti al quadro, che baccano: la Contessa manda fuori tutti e due."
    ]
   }
  },
  "Fazzoletto di Carta": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte è raffreddato: {A} offre il fazzoletto e lui fa un soffio che sembra un tuono.",
     "{A} sventola il fazzoletto bianco, il fantasma lo scambia per un parente e gli fa ciao ciao."
    ],
    "perde": [
     "Il fantasma del Conte soffia il naso così forte che il fazzoletto di {A} diventa coriandoli."
    ],
    "ferito": [
     "{A} si nasconde dietro il fazzoletto di carta: il fantasma soffia, e il raffreddore passa di qua."
    ],
    "male": [
     "{A} sventola il fazzoletto bianco: il fantasma accetta la resa e apre gentilmente il portone."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa sospira piangendo: {A} le allunga il fazzoletto e lei, commossa, smette di fissare.",
     "{A} copre gli occhi del quadro col fazzoletto: la Contessa non fissa più nessuno, e brontola."
    ],
    "perde": [
     "La mano della Contessa prende il fazzoletto di {A}, ci piange dentro e se lo tiene nel quadro."
    ],
    "ferito": [
     "{A} si copre gli occhi col fazzoletto per non vedere il quadro, e lo trova con la fronte."
    ],
    "male": [
     "La Contessa chiede un fazzoletto ricamato: {A} va a cercarlo dalla nonna e ci resta a cena."
    ]
   }
  },
  "Pantofole a Coniglio": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} fa saltellare le pantofole a coniglio: il fantasma vede due conigli e perde la concentrazione.",
     "Il fantasma del Conte insegue {A}, che scivola sul parquet in pantofole: lui resta indietro."
    ],
    "perde": [
     "Il fantasma si prende le pantofole di {A}: da trecento anni girava coi piedi freddi."
    ],
    "ferito": [
     "{A} scappa dal fantasma e inciampa nelle orecchie delle pantofole: ginocchia viola."
    ],
    "male": [
     "Le pantofole a coniglio hanno paura del fantasma e saltano via da sole: {A} ci sta dentro, fino a casa."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa le pantofole di {A}: le sfugge un «che carine» e perde la faccia.",
     "La mano della Contessa esce a pizzicare: {A} le mette una pantofola e lei accarezza il coniglio."
    ],
    "perde": [
     "La mano della Contessa sfila le pantofole a {A}: «Finalmente un animale di compagnia!»."
    ],
    "ferito": [
     "{A} passa davanti al quadro in punta di pantofola per non farsi vedere: crampo al polpaccio."
    ],
    "male": [
     "La Contessa non vuole conigli in salotto: {A} se ne va saltellando fino al pullman."
    ]
   }
  },
  "Cappello di Carta Stagnola": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte si specchia nella stagnola sulla testa di {A} e si spaventa della sua faccia.",
     "{A} fa fruscio con il cappello di stagnola: il fantasma crede sia un cioccolatino e gli gira intorno."
    ],
    "perde": [
     "Il fantasma del Conte scambia il cappello di {A} per l'involucro di un panino e lo appallottola."
    ],
    "ferito": [
     "{A} scappa dal fantasma e la stagnola tocca il lampadario: capelli dritti come spaghetti crudi."
    ],
    "male": [
     "Il fantasma ulula, il cappello di stagnola prende la radio del paese: c'è il ballo in piazza, e {A} ci va."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa la stagnola di {A}, crede sia un cappello parigino e lo ammira in silenzio.",
     "La mano della Contessa esce a pizzicare: la stagnola di {A} frigge al tocco e lei la ritira."
    ],
    "perde": [
     "La mano della Contessa ruba il cappello di stagnola di {A} e lo indossa al ballo dei ritratti."
    ],
    "ferito": [
     "La Contessa del quadro ride del cappello, {A} se lo cala sul naso per la vergogna e trova la porta."
    ],
    "male": [
     "La Contessa del quadro prende la stagnola per un avanzo: «In frigo!». {A} va fino a quello di casa."
    ]
   }
  },
  "Biglietto «Torno Subito»": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} mostra il biglietto «Torno subito»: il fantasma, educato, si siede ad aspettare e si annoia.",
     "Il fantasma del Conte legge «Torno subito» e, fissato con le buone maniere, fa la guardia a {A}."
    ],
    "perde": [
     "Il fantasma ci scrive sotto «Anch'io», si porta via il biglietto di {A} e sparisce."
    ],
    "ferito": [
     "{A} si incolla il biglietto in fronte: il fantasma se ne va, il biglietto no."
    ],
    "male": [
     "Arriva il fantasma, {A} appende «Torno subito» e va a prendere un caffè. ¦ Il «subito» era una bugia."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa: {A} attacca sulla tela «Torno subito» e lei, delusa, chiude gli occhi.",
     "{A} infila il biglietto nella cornice: la Contessa lo legge e va a cercare il pittore. Silenzio."
    ],
    "perde": [
     "La mano della Contessa prende il biglietto di {A}, lo appende alla cornice ed esce a passeggio."
    ],
    "ferito": [
     "{A} scrive il biglietto di fretta sotto gli occhi del quadro: penna che scoppia, naso blu."
    ],
    "male": [
     "La Contessa del quadro legge «Torno subito» e fa chiudere a chiave: {A} era sul pianerottolo."
    ]
   }
  },
  "Ciuccio": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula a bocca aperta: {A} ci infila il ciuccio e lui si zittisce, beato.",
     "{A} mette il ciuccio in bocca: il fantasma crede di avere davanti un neonato e fa piano."
    ],
    "perde": [
     "Il fantasma del corridoio si gode il ciuccio di {A} e lo porta in soffitta per il pisolino."
    ],
    "ferito": [
     "Il fantasma ulula e {A} succhia il ciuccio dalla paura: ora parla come un neonato."
    ],
    "male": [
     "Il fantasma vede il ciuccio e chiama la mamma di {A}, che arriva di corsa col passeggino."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa fissa il ciuccio di {A}: le viene nostalgia dell'infanzia e si asciuga una lacrima.",
     "La mano della Contessa esce per pizzicare: {A} le dà il ciuccio, e nel quadro torna il silenzio."
    ],
    "perde": [
     "La mano della Contessa ruba il ciuccio di {A}, se lo mette in bocca e non lo molla più."
    ],
    "ferito": [
     "{A} stringe il ciuccio tra i denti davanti al quadro: ora ha le labbra a papera."
    ],
    "male": [
     "La Contessa canta una ninna nanna a {A}, che dorme col ciuccio fino a mezzogiorno."
    ]
   }
  },
  "Centesimo Portafortuna": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} lancia il centesimo portafortuna: il fantasma lo rincorre, è tirchio da trecento anni.",
     "Il fantasma del Conte ulula, il centesimo di {A} gli finisce in gola: tossisce e si scusa."
    ],
    "perde": [
     "Il fantasma del Conte chiede il pedaggio, intasca il centesimo di {A} e se ne va fischiettando."
    ],
    "ferito": [
     "Arriva il fantasma e {A} morde il centesimo dalla paura: ora fischia a ogni parola."
    ],
    "male": [
     "Il fantasma soffia, il centesimo rotola fuori: {A} passa la notte a cercarlo nei tombini del paese."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa allunga la mano: {A} ci mette il centesimo e lei se ne va a contarlo.",
     "{A} fa brillare il centesimo davanti al quadro: la Contessa si incanta, convinta che sia oro."
    ],
    "perde": [
     "La Contessa prende il centesimo di {A}, lo aggiunge al suo tesoro e chiude la cassa."
    ],
    "ferito": [
     "{A} stringe il centesimo davanti al quadro con tutte le forze: resta stampato sulla mano, prezzo compreso."
    ],
    "male": [
     "La Contessa del quadro offre un taxi per un centesimo: è un affare, e {A} non se lo lascia scappare."
    ]
   }
  },
  "Cucchiaio da Minestra": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} batte il cucchiaio sul bicchiere: il fantasma crede che si brindi a lui e si mette a ringraziare.",
     "Il fantasma del Conte si guarda nel cucchiaio di {A}, si vede a testa in giù e va a controllare."
    ],
    "perde": [
     "Il fantasma ruba il cucchiaio di {A}: da trecento anni non trovava il suo per il brodo."
    ],
    "ferito": [
     "{A} brandisce il cucchiaio contro il fantasma e se lo dà sulla fronte: bozzo a forma di uovo."
    ],
    "male": [
     "Il fantasma vede il cucchiaio e invita {A} a cena: in trattoria, giù in paese. ¦ Tre portate."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce a pizzicare: {A} le dà un colpetto di cucchiaio sulle dita e lei smette.",
     "{A} tiene il cucchiaio in equilibrio sul naso: la Contessa del quadro ride e si scorda di fare paura."
    ],
    "perde": [
     "La Contessa prende il cucchiaio di {A} per il suo brodo e lo lascia nella cornice. ¦ Da lavare."
    ],
    "ferito": [
     "Il cucchiaio riflette la luce nell'occhio della Contessa e poi in quello di {A}: lacrimoni."
    ],
    "male": [
     "La Contessa giudica il cucchiaio poco elegante: {A} va a casa a prendere quello d'argento e ci resta."
    ]
   }
  },
  "Bavaglino": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} si lega il bavaglino: il fantasma del Conte pensa di essere in asilo e canta la ninna nanna.",
     "Il fantasma ha il raffreddore: {A} gli presta il bavaglino come fazzoletto e lui ringrazia."
    ],
    "perde": [
     "Il fantasma del corridoio si mette il bavaglino di {A} per la sua cena di gala e non lo rende."
    ],
    "ferito": [
     "Il fantasma, per giocare, stringe il fiocco del bavaglino: a {A} resta una voce da topolino."
    ],
    "male": [
     "Il fantasma vede il bavaglino e chiama la mamma di {A}: arriva subito, col seggiolino in macchina."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro vede il bavaglino di {A} e si commuove: niente occhiatacce, solo «cucù».",
     "La mano della Contessa esce a pizzicare: {A} le fa cucù col bavaglino e lei ride di gusto."
    ],
    "perde": [
     "La mano della Contessa sfila il bavaglino a {A}: lo mette al suo cagnolino nel quadro."
    ],
    "ferito": [
     "{A} si tira il bavaglino fin sugli occhi per non vedere il quadro e sbatte sul comò."
    ],
    "male": [
     "«I piccoli a quest'ora dormono», dice la Contessa del quadro. {A} va a nanna, nel letto di casa."
    ]
   }
  },
  "Gomma da Masticare": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} fa un palloncino enorme con la gomma: scoppia in faccia al fantasma, che resta tutto appiccicato.",
     "Il fantasma del corridoio attraversa i muri, ma sulla gomma di {A} resta incollato per la coda."
    ],
    "perde": [
     "Il fantasma del Conte ruba la gomma dalla bocca di {A}: la mastica da secoli e non la molla."
    ],
    "ferito": [
     "Il palloncino scoppia in faccia a {A}: il fantasma se ne va e restano due baffi rosa."
    ],
    "male": [
     "Il fantasma ulula, {A} scappa ma ha la gomma sotto la scarpa: la lascia lì e saltella fino in paese."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce a pizzicare: {A} ci incolla la gomma e lei non riesce più a muoverla.",
     "La Contessa fissa: {A} mastica a bocca aperta e lei, per le buone maniere, chiude gli occhi."
    ],
    "perde": [
     "La Contessa prende la gomma di {A} e la usa per riattaccarsi il naso di vernice."
    ],
    "ferito": [
     "{A} mastica troppo in fretta davanti al quadro: la mascella resta bloccata a sbadiglio."
    ],
    "male": [
     "La Contessa odia chi mastica in salotto e ordina «Fuori!»: {A} obbedisce e va al bar."
    ]
   }
  },
  "Sciarpa Troppo Corta": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} fa girare la sciarpa corta: il fantasma del Conte scoppia a ridere e gli cade il lenzuolo.",
     "Il fantasma trema dal freddo: {A} gli dà la sciarpa, che gli copre il naso, e lui è felice."
    ],
    "perde": [
     "Il fantasma del Conte chiede la sciarpa per farsi un papillon: {A} non la rivede più."
    ],
    "ferito": [
     "Il fantasma soffia gelido e la sciarpa copre solo metà collo: a {A} viene mezzo torcicollo."
    ],
    "male": [
     "Il fantasma porta il gelo, la sciarpa non basta: {A} va a prendere quella lunga, a casa, e resta al caldo."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa critica i vestiti: {A} le offre la sciarpa corta e lei è troppo occupata a ridere.",
     "{A} annoda la sciarpa sugli occhi del quadro: copre giusto un occhio, ma la Contessa sta al gioco."
    ],
    "perde": [
     "La mano della Contessa tira la sciarpa di {A} e la usa come fiocco per la parrucca."
    ],
    "ferito": [
     "{A} si annoda troppo stretta la sciarpa davanti al quadro: ora parla da paperella."
    ],
    "male": [
     "«Con quella sciarpa in casa mia no!», dice la Contessa del quadro. {A} va a cambiarsi, e torna a giorno fatto."
    ]
   }
  },
  "Portafortuna dell'Autogrill": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il portafortuna di {A} fischia stonato: il fantasma crede che lo chiamino, e va a vedere chi è.",
     "Il fantasma vede il pupazzetto dell'autogrill di {A}, ne voleva uno da trecento anni: diventano amici."
    ],
    "perde": [
     "Il fantasma del Conte si porta via il portafortuna di {A} per appenderlo alle catene. ¦ Che chic."
    ],
    "ferito": [
     "{A} agita il portafortuna davanti al fantasma e se lo tira sul naso: gonfio come un kiwi."
    ],
    "male": [
     "Il fantasma vuole un portafortuna uguale: {A} l'accompagna all'autogrill, e fanno colazione lì."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa fissa il portafortuna di {A}, legge «Ricordo di Rimini» e si mette a fare domande.",
     "Il portafortuna di {A} dondola come un pendolino: la Contessa del quadro lo segue e si addormenta."
    ],
    "perde": [
     "La mano della Contessa ruba il portafortuna di {A} per la sua collezione di souvenir."
    ],
    "ferito": [
     "{A} stringe il portafortuna davanti al quadro fino a farsi i segni sul palmo: mano a stella."
    ],
    "male": [
     "La Contessa del quadro legge «Ricordo di Rimini» e sospira così forte che a {A} viene voglia di mare. E parte."
    ]
   }
  },
  "Molletta per il Naso": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} si mette la molletta e parla con voce da papera: il fantasma ride tanto da rotolare via.",
     "Il fantasma del Conte puzza di armadio chiuso, è la sua arma: {A} ha la molletta e gli sorride."
    ],
    "perde": [
     "La molletta scatta via dal naso di {A} e finisce in testa al fantasma, che se la tiene."
    ],
    "ferito": [
     "Il fantasma, per dispetto, spinge la molletta più in su: a {A} resta un naso a peperone."
    ],
    "male": [
     "{A} parla al fantasma con la molletta: «Do, guarda che dod è cosa». Lui capisce «taxi», e lo chiama."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa, {A} parla con la molletta al naso: lei scoppia a ridere e si gira.",
     "La mano della Contessa spruzza un profumo puzzolente: {A} ha la molletta e non se ne accorge."
    ],
    "perde": [
     "La Contessa ruba la molletta dal naso di {A} per tappare il buco nella sua tela."
    ],
    "ferito": [
     "Il quadro fissa, {A} tiene la molletta tutta la notte: due segni rossi, e voce da papera."
    ],
    "male": [
     "«Sta dicendo che puzzo?», chiede la Contessa del quadro. {A} non trova una risposta, solo la porta."
    ]
   }
  },
  "Foglio con Scritto «Bu»": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} alza il foglio con scritto «Bu»: il fantasma del Conte legge ad alta voce e si spaventa da solo.",
     "Il fantasma vede il «Bu» di {A}, vuole l'autografo dell'artista e se ne va soddisfatto."
    ],
    "perde": [
     "Il fantasma del Conte corregge il «Bu» con la matita rossa, voto 4, e si porta il foglio di {A}."
    ],
    "ferito": [
     "{A} agita il foglio in faccia al fantasma e si taglia il dito con la carta. ¦ «Bu» l'ha detto il dito."
    ],
    "male": [
     "Il fantasma risponde con un «BU» più grande: {A} scappa fino al bar del paese."
    ]
   },
   "quadro": {
    "ok": [
     "{A} appiccica il «Bu» sul quadro: la Contessa sobbalza leggendolo e chiude gli occhi.",
     "La Contessa sbuffa, {A} le mostra il «Bu»: lei ride così tanto che le viene il mal di pancia."
    ],
    "perde": [
     "La mano della Contessa prende il foglio con «Bu» di {A} e ci fa un aeroplanino. ¦ Addio."
    ],
    "ferito": [
     "{A} mostra il «Bu» alla Contessa del quadro, che ride e soffia: la frangia resta tutta dritta."
    ],
    "male": [
     "La Contessa del quadro legge il foglio e corregge la pronuncia: «BUUU!». {A} è già al parcheggio."
    ]
   }
  },
  "Calamita da Frigorifero": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} lancia la calamita: il fantasma del Conte porta le catene e ci resta attaccato.",
     "Il fantasma ulula, {A} gli mostra la calamita delle vacanze al mare: lui si commuove."
    ],
    "perde": [
     "Il fantasma del Conte ruba la calamita di {A} per il suo frigorifero e la porta nel muro."
    ],
    "ferito": [
     "{A} agita la calamita contro il fantasma, clac, si incolla al termosifone: polso a molla."
    ],
    "male": [
     "Il fantasma arriva e la calamita sente la nostalgia: tira {A} fino al frigorifero di casa. ¦ C'è il dolce."
    ]
   },
   "quadro": {
    "ok": [
     "{A} attacca la calamita alla cornice: la Contessa la scambia per una medaglia e si mette in posa.",
     "La mano della Contessa esce con gli anelli: la calamita di {A} ci si incolla e lei non la stacca più."
    ],
    "perde": [
     "La Contessa prende la calamita di {A}: «Sul mio frigorifero starà benissimo». ¦ Sparita."
    ],
    "ferito": [
     "{A} attacca la calamita al quadro, ma in mezzo c'è il pollice: adesso è piatto e addormentato."
    ],
    "male": [
     "La Contessa chiede un'altra calamita: {A} va a comprarla in autogrill e non torna."
    ]
   }
  },
  "Cactus in Vaso": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte carica {A} e finisce col lenzuolo sul cactus: «Ahi, ahi!», e batte in ritirata.",
     "{A} porge il cactus al fantasma, che crede sia un regalo e si commuove senza toccarlo."
    ],
    "perde": [
     "Il lenzuolo del fantasma si impiglia nelle spine: lui scappa trascinandosi via il cactus di {A}."
    ],
    "ferito": [
     "{A} abbraccia il vaso per la paura del fantasma: restano spine sul mento e la voce in falsetto."
    ],
    "male": [
     "Il fantasma abbraccia il cactus per sbaglio: {A} l'accompagna in farmacia, e la villa resta là."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce a pizzicare {A}, ma trova il cactus: ritirata immediata.",
     "La Contessa del quadro dimentica di spiare: {A} ha un cactus fiorito e lei chiede come si annaffia."
    ],
    "perde": [
     "La Contessa si prende il cactus di {A} per il davanzale del suo quadro. ¦ Con la paletta."
    ],
    "ferito": [
     "{A} spia il quadro da dietro il cactus, un po' troppo vicino: tre spine sulla punta del naso."
    ],
    "male": [
     "«Le piante di notte stanno fuori», dice la Contessa del quadro. {A} esce col cactus, e la porta sbatte."
    ]
   }
  },
  "Spazzola per Capelli": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} spazzola il lenzuolo del fantasma del Conte: lui chiude gli occhi beato e scorda di ululare.",
     "Il fantasma del Conte si specchia: ha il ciuffo storto. {A} glielo pettina e diventano amici."
    ],
    "perde": [
     "Il fantasma del corridoio prende la spazzola di {A} per il suo ciuffo, e se la porta nel muro."
    ],
    "ferito": [
     "{A} brandisce la spazzola contro il fantasma e la impiglia nei propri capelli: è ancora lì."
    ],
    "male": [
     "Il fantasma dice a {A} «Quella piega non va». Ha ragione: si corre dal parrucchiere, in paese."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce a pizzicare: {A} le spazzola le nocche e lei ci prende gusto.",
     "La Contessa sospira per la parrucca arruffata: {A} le spazzola un boccolo e lei smette di fissare."
    ],
    "perde": [
     "La mano della Contessa prende la spazzola di {A} per il suo cagnolino dipinto. ¦ Ora è un batuffolo."
    ],
    "ferito": [
     "{A} si spazzola troppo per non guardare il quadro: ora i capelli sono gonfi come un pompon."
    ],
    "male": [
     "La Contessa vuole cento colpi di spazzola: al novantesimo {A} crolla e dorme fino a mezzogiorno."
    ]
   }
  },
  "Asciugamano da Spiaggia": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} stende l'asciugamano da spiaggia in corridoio: il fantasma si sdraia a prendere la luna.",
     "Il fantasma ulula, {A} si avvolge nell'asciugamano: lui crede di avere un collega e saluta."
    ],
    "perde": [
     "Il fantasma del Conte prende l'asciugamano di {A} per la sua doccia e se lo porta nel muro."
    ],
    "ferito": [
     "{A} si nasconde al fantasma arrotolandosi nell'asciugamano, troppo stretto: ora cammina a passettini."
    ],
    "male": [
     "{A} si nasconde al fantasma sotto l'asciugamano, sente quasi il mare, e si sveglia a mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "{A} copre il quadro con l'asciugamano: la Contessa protesta, poi russa al buio.",
     "La mano della Contessa esce dal quadro e {A} le lancia l'asciugamano: lei si mette ad asciugare i capelli."
    ],
    "perde": [
     "La mano della Contessa tira l'asciugamano di {A} dentro il quadro: ora c'è una spiaggia dipinta."
    ],
    "ferito": [
     "{A} si nasconde al quadro sotto l'asciugamano e suda per ore: capelli a spaghetti."
    ],
    "male": [
     "«In spiaggia si va al mare!», strilla la Contessa del quadro. {A} non se lo fa dire due volte, e parte."
    ]
   }
  },
  "Righello": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} misura il fantasma col righello: troppo basso per fare paura, lui si ritira a crescere.",
     "{A} misura il fantasma col righello: lui trattiene il fiato per sembrare magro, e non riesce più a ululare."
    ],
    "perde": [
     "Il fantasma del Conte odia le misure: spezza il righello di {A} sul ginocchio."
    ],
    "ferito": [
     "{A} agita il righello davanti al fantasma, fa «sdeng» e torna indietro: naso rosso, tre centimetri in più."
    ],
    "male": [
     "Il fantasma misura {A} col righello: «Fuori misura per la villa». Apre il portone, e la notte è finita."
    ]
   },
   "quadro": {
    "ok": [
     "{A} misura il naso della Contessa col righello: lei, offesa, si gira di profilo.",
     "La mano della Contessa si allunga: {A} le dà un colpetto col righello, come a scuola."
    ],
    "perde": [
     "La Contessa si prende il righello di {A} per misurare la sua cornice e se lo tiene."
    ],
    "ferito": [
     "{A} disegna righe nell'aria per tenere lontano il quadro: crampo, e le dita non si aprono più."
    ],
    "male": [
     "La Contessa vuole sapere quanto è lunga la villa: {A} la misura fino in strada e non torna."
    ]
   }
  },
  "Collana di Pasta Fatta all'Asilo": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma vede la collana di maccheroni di {A}, si commuove: la faceva anche lui da piccolo.",
     "Il fantasma del Conte ha fame: {A} gli lascia un maccherone e lui lo mastica tranquillo per ore."
    ],
    "perde": [
     "Il fantasma del Conte si mangia la collana di {A} un maccherone dopo l'altro, senza sugo."
    ],
    "ferito": [
     "Il fantasma ulula, la collana si rompe e {A} scivola sui maccheroni: sedere ammaccato, al dente."
    ],
    "male": [
     "Il fantasma tira la collana e la rompe: {A} va all'asilo a farsela riparare, e aspetta che apra."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro critica i gioielli di {A}, poi scopre che sono fatti a mano e applaude.",
     "La mano della Contessa tira la collana e la rompe: {A} le regala i maccheroni e fanno pace."
    ],
    "perde": [
     "La mano della Contessa sfila a {A} la collana di pasta e se la mette come perle di famiglia."
    ],
    "ferito": [
     "La Contessa vuole la collana e tira: {A} tiene duro e ora ha il collo stampato a maccheroni."
    ],
    "male": [
     "La Contessa del quadro ha fame e guarda la collana: {A} va a casa a mettere su l'acqua, e resta a pranzo."
    ]
   }
  },
  "Sapone a Forma di Cuore": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} porge il sapone a cuore al fantasma del Conte: lui crede a una dichiarazione e arrossisce.",
     "Il fantasma atterra sul sapone di {A}, scivola per tutto il corridoio e ride come un bambino."
    ],
    "perde": [
     "Il fantasma del Conte si lava il lenzuolo col sapone di {A} fino all'ultima bolla."
    ],
    "ferito": [
     "{A} mostra il sapone al fantasma, se lo lascia scappare e ci scivola: camminata a papera."
    ],
    "male": [
     "Arriva il fantasma, {A} scivola sul sapone: corridoio, scale, portone, e si ferma in paese. ¦ Pulitissimo tragitto."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa il cuore di sapone di {A}, sospira di nostalgia e chiude gli occhi.",
     "La mano della Contessa esce a toccare {A} e scivola sul sapone: non riesce ad afferrare niente."
    ],
    "perde": [
     "La mano della Contessa acchiappa il sapone a cuore di {A} e lo scioglie in una bacinella."
    ],
    "ferito": [
     "{A} fa bolle col sapone davanti al quadro e una torna nell'occhio: lacrime a fiume."
    ],
    "male": [
     "La Contessa del quadro vede il cuore di sapone e dice «Accetto!»: {A} corre fino in stazione."
    ]
   }
  },
  "Rotolo di Carta Igienica": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} lancia il rotolo di carta igienica: il fantasma si impiglia e diventa una mummia imbranata.",
     "Il fantasma del Conte ha il lenzuolo strappato: {A} gli offre la carta e lui si fa la sciarpa."
    ],
    "perde": [
     "Il fantasma gioca a rincorrersi col rotolo di {A} su per le scale: alla fine non ne resta un foglio."
    ],
    "ferito": [
     "{A} scappa dal fantasma e inciampa nella carta srotolata: il ginocchio diventa un melone."
    ],
    "male": [
     "Il fantasma dà un calcio al rotolo: {A} lo insegue giù per le scale, fuori dal portone e fino in paese."
    ]
   },
   "quadro": {
    "ok": [
     "{A} fascia gli occhi della Contessa con la carta igienica: lei resta con la benda e zitta.",
     "La mano della Contessa esce a pizzicare: {A} gliela impacchetta come un regalo e lei la ritira."
    ],
    "perde": [
     "La mano della Contessa prende il rotolo di {A}: in quel quadro mancava il bagno da secoli."
    ],
    "ferito": [
     "{A} si fascia la testa per non farsi fissare dal quadro: la carta si incolla, e resta una frangia bianca."
    ],
    "male": [
     "Davanti al quadro finisce il rotolo, proprio adesso che serviva: {A} corre a casa, in fretta."
    ]
   }
  },
  "Buccia di Banana": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del corridoio avanza ululando, calpesta la buccia di {A} e scivola fino in cantina.",
     "{A} butta la buccia: il fantasma, che non ha mai visto una banana, si ferma a studiarla."
    ],
    "perde": [
     "Il fantasma del Conte scivola sulla buccia di {A}, la prende e la butta fuori dalla finestra."
    ],
    "ferito": [
     "{A} scappa dal fantasma e scivola sulla propria buccia: ora si siede solo sui cuscini."
    ],
    "male": [
     "La buccia manda {A} in scivolata giù per le scale, fuori dalla porta e fino al taxi."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce a pizzicare: {A} le mette in mano la buccia e lei strilla «Che schifo!».",
     "{A} appende la buccia sulla cornice: la Contessa sente l'odore e non pensa più a fissare."
    ],
    "perde": [
     "La Contessa prende la buccia di {A} e la mette come piuma sul cappello. ¦ Di moda."
    ],
    "ferito": [
     "Indietreggiando dal quadro, {A} pesta la buccia e finisce col gomito sul pavimento."
    ],
    "male": [
     "«In salotto non si mangia!», grida la Contessa del quadro: {A} porta la buccia al bidone, giù in paese."
    ]
   }
  },
  "Guanti da Forno": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte soffia aria gelida: {A} coi guanti da forno gli stringe la mano senza gelare.",
     "Coi guanti da forno {A} afferra il fantasma per il lenzuolo gelato e lo lancia in soffitta."
    ],
    "perde": [
     "Il fantasma del Conte ha le mani fredde: si prende i guanti da forno di {A} e va via."
    ],
    "ferito": [
     "Il fantasma fa il solletico al naso di {A}, che coi guanti da forno non riesce a grattarsi: prude ancora."
    ],
    "male": [
     "Il fantasma ulula, {A} si tappa le orecchie coi guanti da forno, morbidissimi: si dorme fino a mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce a pizzicare: i guanti da forno di {A} la chiudono in un batti cinque.",
     "{A} coi guanti da forno fa il teatrino: la Contessa segue la storia e si dimentica di far paura."
    ],
    "perde": [
     "La mano della Contessa sfila un guanto a {A}, poi l'altro, e li tiene per il suo forno. ¦ Dipinto."
    ],
    "ferito": [
     "Coi guanti {A} prova a girare il quadro, ma ci sbatte la testa: bernoccolo a forma di pagnotta."
    ],
    "male": [
     "La Contessa vuole una torta: {A} coi guanti da forno corre a casa a cuocerla e non rientra."
    ]
   }
  },
  "Cravatta del Nonno": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} annoda la cravatta del nonno: il fantasma del Conte, vedendo tanta eleganza, fa un inchino.",
     "Il fantasma ha il lenzuolo sciolto: {A} gli lega la cravatta al collo e lui si pavoneggia allo specchio."
    ],
    "perde": [
     "Il fantasma del Conte si prende la cravatta del nonno di {A} per un gran ballo in soffitta."
    ],
    "ferito": [
     "{A} scappa dal fantasma e inciampa nella cravatta lunghissima: bernoccolo sul ginocchio."
    ],
    "male": [
     "Il fantasma ulula, chiama il nonno: gli serve la cravatta, domattina si sposa. {A} parte subito."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa la cravatta a pallini di {A}, si mette a contarli e perde il filo.",
     "La Contessa sospira: {A} le mostra la cravatta e lei ricorda un antico ballo, commossa e buona."
    ],
    "perde": [
     "La mano della Contessa tira la cravatta di {A} finché si sfila: ora ce l'ha il marito dipinto."
    ],
    "ferito": [
     "{A} si fa il nodo davanti al quadro senza guardare: ci finisce dentro un dito, viola come una prugna."
    ],
    "male": [
     "La Contessa urla «A cena si va in cravatta!»: {A} esce a cena in trattoria e non rientra."
    ]
   }
  },
  "Cuffia da Doccia": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma gocciolante passa sopra {A}: con la cuffia non arriva una goccia, e lui se ne va avvilito.",
     "{A} si tira la cuffia fino agli occhi: il fantasma, vedendo un fungo in pigiama, si mette a ridere."
    ],
    "perde": [
     "Il fantasma del Conte chiede in prestito la cuffia a {A} per il bagno di nebbia e non torna."
    ],
    "ferito": [
     "{A} si tira giù la cuffia per non vedere il fantasma: l'elastico lascia un solco rosso in fronte."
    ],
    "male": [
     "Il fantasma, vista la cuffia di {A}, dice «Il bagno è libero». Acqua gelata: meglio la doccia di casa."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa fissa la cuffia a fiorellini di {A}: le viene tanta voglia di ridere che guarda altrove.",
     "La Contessa vuole tirare i capelli a {A}, trova la cuffia scivolosa e si arrende."
    ],
    "perde": [
     "La mano della Contessa sfila la cuffia a {A} e se la mette per non rovinare la parrucca."
    ],
    "ferito": [
     "La Contessa starnutisce sulla cuffia, che vola via: a {A} resta un ciuffo dritto come un'antenna."
    ],
    "male": [
     "«Quella cuffia in salotto!», strilla la Contessa: {A}, per la vergogna, va a dormire in garage."
    ]
   }
  },
  "Fetta di Limone": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} spreme il limone nella bocca del fantasma: lui fa una smorfia di trecento anni e scappa.",
     "Il fantasma del Conte ulula, {A} gli mette il limone in bocca: l'ululato diventa un fischietto."
    ],
    "perde": [
     "Il fantasma vuole il limone per il suo tè delle cinque: lo ruba a {A} e saluta."
    ],
    "ferito": [
     "{A} spreme il limone verso il fantasma, contro vento: ora piange a fiumi da un occhio solo."
    ],
    "male": [
     "{A} morde il limone per non urlare al fantasma: così aspro che corre alla fontana del paese, e ci resta."
    ]
   },
   "quadro": {
    "ok": [
     "{A} succhia il limone davanti al quadro: la Contessa fa la stessa smorfia e chiude gli occhi.",
     "La mano della Contessa si avvicina: {A} le strofina il limone sul polso, lei si ritira."
    ],
    "perde": [
     "La Contessa si prende la fetta di limone di {A} per schiarire le macchie sulla tela."
    ],
    "ferito": [
     "{A} morde il limone per farsi coraggio davanti al quadro: la faccia resta a prugna secca."
    ],
    "male": [
     "La Contessa del quadro vuole una limonata: {A} esce a comprare lo zucchero, e il negozio apre alle otto."
    ]
   }
  },
  "Dentiera del Nonno": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} fa battere la dentiera del nonno: il fantasma del Conte crede che parli e si mette ad ascoltare.",
     "Il fantasma ulula, la dentiera di {A} fa «clac clac» in risposta: lui scappa al secondo clac."
    ],
    "perde": [
     "Il fantasma del Conte trova la dentiera e la vuole per sorridere: {A} la vede andare via nel muro."
    ],
    "ferito": [
     "La dentiera scatta e morde il dito di {A}: il fantasma ride e il dito diventa un salsicciotto."
    ],
    "male": [
     "Il fantasma ruba un morso di torta e la dentiera lo insegue: {A} la rincorre fino a casa del nonno."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro sbircia {A} e la dentiera fa «clac»: lei si copre la bocca per la vergogna.",
     "La mano della Contessa esce a pizzicare: la dentiera in mano a {A} fa clac e la mano scappa nel quadro."
    ],
    "perde": [
     "La mano della Contessa si porta via la dentiera del nonno di {A}. ¦ Le mancavano due denti."
    ],
    "ferito": [
     "{A} batte i denti insieme alla dentiera davanti al quadro e ora non riesce più a smettere."
    ],
    "male": [
     "La Contessa del quadro sente squillare: è il nonno di {A}, a cena senza dentiera. Si corre a riportarla."
    ]
   }
  },
  "Palloncino": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} fa scoppiare il palloncino sotto il naso del fantasma del Conte: lui scappa nel camino.",
     "Il fantasma vede il palloncino di {A}, si commuove: nessuno gli aveva mai portato la festa."
    ],
    "perde": [
     "Il fantasma del corridoio soffia sul palloncino di {A}, che vola fino al soffitto e ci resta."
    ],
    "ferito": [
     "{A} gonfia il palloncino in fretta contro il fantasma: ora vede le stelline."
    ],
    "male": [
     "Il fantasma soffia, il palloncino esce dalla finestra: {A} lo insegue sul prato e oltre il paese."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa: {A} le mette il palloncino davanti e lei lo segue con gli occhi.",
     "{A} fa sgonfiare il palloncino con una pernacchia: la Contessa arrossisce e finge di niente."
    ],
    "perde": [
     "La mano della Contessa lo tocca con l'unghia: PUM, il palloncino di {A} è finito."
    ],
    "ferito": [
     "Il palloncino scoppia davanti al quadro, in faccia a {A}: sopracciglia dritte."
    ],
    "male": [
     "Il palloncino di {A} fa PUM e la Contessa del quadro sviene: si corre in paese a cercare i sali."
    ]
   }
  },
  "Costume da Fetta di Pizza": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva e trova una pizza alta come lui: {A} dice «Bu», e scappa la fame.",
     "{A}, in costume da pizza, prende l'ordinazione: il fantasma vuole una margherita e aspetta seduto, buono."
    ],
    "perde": [
     "Il fantasma morde una punta del costume, se lo porta via come spuntino e {A} resta in calzamaglia."
    ],
    "ferito": [
     "{A} scappa dal fantasma in costume da pizza e resta nella porta: per uscire ci vogliono olio e tre spinte."
    ],
    "male": [
     "Il fantasma crede a una consegna sbagliata: «Non l'ho ordinata». E rimanda {A} in pizzeria."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa la fetta di pizza: {A} le fa ciao e lei, confusa, smette di spaventare.",
     "La mano della Contessa esce con la forchetta: {A} le offre una fettina di salame finto e lei ride."
    ],
    "perde": [
     "La mano della Contessa stacca il salame di stoffa dal costume di {A} e se lo mette tra i gioielli."
    ],
    "ferito": [
     "{A}, in costume da pizza, si siede davanti al quadro: la punta di cartone arriva dritta al mento."
    ],
    "male": [
     "La mano della Contessa esce con la forchetta: {A}, in costume da pizza, corre senza voltarsi fino in paese."
    ]
   }
  },
  "Tappo di Sughero": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula: {A} spara il tappo di sughero con un pop e lui si prende un colpo.",
     "{A} regala il tappo di sughero al fantasma, che ne aveva bisogno: lo mette in bocca, e niente più ululati."
    ],
    "perde": [
     "Il fantasma si infila nel naso il tappo di {A} per non starnutire, e se lo porta via così."
    ],
    "ferito": [
     "{A} si mette i pezzi di tappo nelle orecchie per non sentire il fantasma: escono domani, con calma."
    ],
    "male": [
     "{A} spara il tappo al fantasma, che si abbassa: rimbalza e rotola oltre il cancello. A cercarlo si fa giorno."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro allunga un dito: {A} ci infila sopra il tappo e lei resta a guardarlo stupita.",
     "{A} brucia il tappo di sughero e disegna baffi al quadro: la Contessa corre a specchiarsi."
    ],
    "perde": [
     "La mano della Contessa prende il tappo di {A}: serve proprio a lei per la boccetta del profumo."
    ],
    "ferito": [
     "{A} annusa il tappo davanti al quadro per concentrarsi: finisce nel naso, ora si parla a trombetta."
    ],
    "male": [
     "{A} si mette il tappo davanti al quadro, nelle orecchie: non sente più niente, dorme fino a mezzogiorno."
    ]
   }
  },
  "Mollette da Bucato": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} lo acchiappa per il lenzuolo e lo stende al filo con due mollette.",
     "{A} mette una molletta sul naso del fantasma: adesso ulula con la voce da trombetta e ride pure lui."
    ],
    "perde": [
     "Il fantasma del corridoio si prende tutte le mollette di {A} per stendere il suo lenzuolo buono."
    ],
    "ferito": [
     "{A} si mette una molletta sul naso contro la puzza di fantasma: funziona, ma ora parla da papera."
    ],
    "male": [
     "Il fantasma chiede aiuto a stendere, fuori c'è un bel vento: {A} regge le mollette, e il portone sbatte."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce: {A} le pinza il guanto con una molletta e lei si ritira offesa.",
     "La Contessa del quadro fissa {A}, che si pinza il naso con la molletta: lei ride e molla la gara."
    ],
    "perde": [
     "La mano della Contessa prende le mollette di {A} per fissare la parrucca: tutte, dalla prima all'ultima."
    ],
    "ferito": [
     "{A} si pinza l'orecchio per stare sveglio davanti al quadro: resta rosso come un pomodorino."
    ],
    "male": [
     "La Contessa del quadro pinza una manica di {A} al bucato steso: il vento tira, e si vola in giardino."
    ]
   }
  },
  "Elastico per Capelli": {
   "tag": "",
   "fantasma": {
    "ok": [
     "{A} fa la coda al lenzuolo del fantasma con l'elastico: lui sente freddo alla nuca e va via.",
     "Il fantasma del corridoio arriva spettinato: {A} gli fa la coda con l'elastico e lui si ammira."
    ],
    "perde": [
     "Il fantasma si prende l'elastico di {A} per legarsi il lenzuolo alla moda e non lo restituisce."
    ],
    "ferito": [
     "{A} tende l'elastico contro il fantasma e lo molla dalla parte sbagliata: dito viola."
    ],
    "male": [
     "{A} lancia l'elastico al fantasma e manca: lo cerca al buio, in ginocchio, fin sotto le siepi del viale."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce: {A} ci infila l'elastico al polso come un bracciale, lei lo trova chic.",
     "{A} tende l'elastico contro il quadro come una fionda: la Contessa alza le mani e si arrende."
    ],
    "perde": [
     "La mano della Contessa esce dal quadro, prende l'elastico di {A} e ci lega la sua parrucca."
    ],
    "ferito": [
     "{A} tende l'elastico contro il quadro, ma lo tiene al contrario: naso a ciliegia."
    ],
    "male": [
     "La Contessa vuole le trecce: {A} ne fa cento, con un elastico solo, e crolla fino a mezzogiorno."
    ]
   }
  },
  "Bicchiere di Plastica": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula: {A} ulula dentro il bicchiere di plastica, più forte. Lui chiede lezioni.",
     "{A} mette il bicchiere di plastica sul naso del fantasma: lui guarda dentro, si incuriosisce, e tace."
    ],
    "perde": [
     "Il fantasma del corridoio schiaccia il bicchiere di {A} con un passo: crac, ed è un coriandolo."
    ],
    "ferito": [
     "{A} soffia nel bicchiere per fare il verso al fantasma, poi aspira: labbra a ventosa per un'ora."
    ],
    "male": [
     "Il fantasma ha sete, {A} va a riempirgli il bicchiere alla fontana. ¦ Quella del paese, l'altra è stregata."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce verso {A}, trova il bicchiere di plastica e lo lascia: lei usa solo cristallo.",
     "{A} accosta il bicchiere al quadro per origliare: la Contessa si sente spiata e tace, imbarazzata."
    ],
    "perde": [
     "La mano della Contessa prende il bicchiere di {A}, lo guarda e lo butta nel cestino del suo quadro."
    ],
    "ferito": [
     "{A} guarda il quadro col bicchiere come cannocchiale, per un'ora: cerchio rosso intorno all'occhio."
    ],
    "male": [
     "«La plastica va nel bidone giallo», dice la Contessa. {A} è una persona seria: il bidone è in strada."
    ]
   }
  },
  "Occhiali da Sole": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva e {A} si mette gli occhiali da sole: così non lo vede e lui ci resta male.",
     "{A} presta gli occhiali da sole al fantasma: lui fa il divo davanti allo specchio e lascia in pace tutti."
    ],
    "perde": [
     "Il fantasma del corridoio si mette gli occhiali di {A}, dice «sono in incognito» e sparisce nel muro."
    ],
    "ferito": [
     "Con gli occhiali da sole, di notte, {A} scappa dal fantasma e centra la porta: naso gonfio."
    ],
    "male": [
     "Arriva il fantasma, {A} scappa con gli occhiali da sole, di notte: scambia il portone per l'armadio."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro cerca gli occhi di {A}: vede solo due lenti nere e perde la sfida.",
     "{A} abbassa gli occhiali da sole e fissa la Contessa da sopra le lenti: lei arrossisce, e guarda altrove."
    ],
    "perde": [
     "La mano della Contessa sfila gli occhiali a {A}: ora lei guarda tutti di nascosto e senza rughe."
    ],
    "ferito": [
     "{A} porta gli occhiali al buio sotto il quadro e inciampa sul tappeto: ginocchio a patata."
    ],
    "male": [
     "{A} fissa il quadro con gli occhiali da sole, e dietro le lenti dorme: se ne accorgono a mezzogiorno."
    ]
   }
  },
  "Fiocco Rosso": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} gli lega il fiocco rosso al lenzuolo e lui sembra un regalo.",
     "{A} regala il fiocco rosso al fantasma: lui, vanitoso com'è, va a cercare uno specchio e sparisce."
    ],
    "perde": [
     "Il fantasma del corridoio si mette il fiocco di {A} in testa e va a un ballo senza tornare."
    ],
    "ferito": [
     "{A} si lega il fiocco rosso in testa contro il fantasma, stretto stretto: occhi a mandorla e mal di testa."
    ],
    "male": [
     "Il fantasma infiocchetta {A} come un pacco: posta celere, consegna in città."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce: {A} le lega il fiocco rosso al polso e lei corre a mostrarlo agli altri quadri.",
     "La Contessa del quadro vede il fiocco rosso di {A}: le ricorda un ballo, sospira e chiude gli occhi."
    ],
    "perde": [
     "La mano della Contessa slaccia il fiocco rosso di {A} e lo lega alla coda del suo cane dipinto."
    ],
    "ferito": [
     "{A} lega il fiocco rosso alla cornice, ma nel nodo c'è un dito: per liberarlo, venti minuti."
    ],
    "male": [
     "La Contessa vede il fiocco e dice «È per me?». {A} deve andare a comprare anche il regalo. ¦ Negozi chiusi."
    ]
   }
  },
  "Scontrino del Supermercato": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} gli legge lo scontrino, lui sente i prezzi e sviene di colpo.",
     "{A} mostra al fantasma lo scontrino lungo un metro: lui si mette a controllare la somma per ore."
    ],
    "perde": [
     "Il fantasma del corridoio tiene la contabilità da trecento anni: gli mancava lo scontrino di {A}."
    ],
    "ferito": [
     "{A} legge al fantasma tutto lo scontrino, un metro e mezzo, urlando i prezzi: voce da rana."
    ],
    "male": [
     "Il fantasma trova un errore di dieci centesimi: {A} torna al supermercato a protestare."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce: {A} ci mette lo scontrino, lei legge il totale e la ritira indignata.",
     "La Contessa del quadro chiede quanto costa il pane: {A} le legge lo scontrino e lei è senza parole."
    ],
    "perde": [
     "La mano della Contessa prende lo scontrino di {A}: dice che è il conto della sua festa e lo strappa."
    ],
    "ferito": [
     "{A} si sventola con lo scontrino sotto il quadro e si taglia il naso col bordo: cerottino."
    ],
    "male": [
     "La Contessa legge lo scontrino: «Il latte l'hai preso?». {A} l'ha scordato, e il supermercato è in paese."
    ]
   }
  },
  "Biscotto a Forma di Fantasma": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte vede il biscotto di {A}: è il suo ritratto. Si commuove, e fa meno paura.",
     "{A} morde la testa del biscotto davanti al fantasma: lui si tocca il lenzuolo e scappa."
    ],
    "perde": [
     "Il fantasma vero annusa il biscotto di {A}, lo mangia in un boccone e dice «buono, ma troppo dolce»."
    ],
    "ferito": [
     "{A} si ficca in bocca il biscotto dalla paura del fantasma: briciole nel naso e starnuti."
    ],
    "male": [
     "Il fantasma vuole la famiglia al completo: {A} va dal fornaio a ordinare altri undici biscotti."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce affamata: {A} le porge il biscotto a fantasma e lei sgranocchia beata.",
     "La Contessa del quadro vede il biscotto di {A}, crede che sia il marito e comincia a sgridarlo."
    ],
    "perde": [
     "La mano della Contessa prende il biscotto di {A} e lo intinge nel suo tè dipinto."
    ],
    "ferito": [
     "{A} morde il biscotto fissando il quadro, senza guardare: era più duro del previsto. Un dente balla."
    ],
    "male": [
     "{A} mangia il biscotto davanti al quadro, poi serve il latte, tiepido: sonno fino a mezzogiorno."
    ]
   }
  },
  "Sasso con gli Occhietti": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} gli mostra il sasso con gli occhietti e lui gli fa le vocine.",
     "Il fantasma e il sasso di {A} fanno a chi ride prima: il sasso vince sempre e lui si arrende."
    ],
    "perde": [
     "Il fantasma trova tristi gli occhietti del sasso di {A} e se lo porta a vivere nel muro."
    ],
    "ferito": [
     "Arriva il fantasma, {A} per la paura molla il sasso con gli occhietti. ¦ Il piede era lì sotto."
    ],
    "male": [
     "Il fantasma gioca a nascondino col sasso di {A} e lo nasconde in giardino: a cercarlo si fa giorno."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa, ma il sasso con gli occhietti di {A} fissa di più: lei cede per prima.",
     "{A} posa il sasso con gli occhietti sulla cornice: la Contessa lo crede un nipotino e gli parla per ore."
    ],
    "perde": [
     "La mano della Contessa prende il sasso di {A} e gli mette un cappellino: ora è di famiglia."
    ],
    "ferito": [
     "{A} prova a fissare il quadro come fa il sasso, senza sbattere gli occhi: rossi come due ciliegie."
    ],
    "male": [
     "Gara a chi resta più fermo tra il quadro, il sasso e {A}. ¦ Risveglio a mezzogiorno. Terzo posto."
    ]
   }
  },
  "Pigiama a Pois": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: vede il pigiama a pois di {A}, ride fino alle lacrime e si siede.",
     "{A} gira su sé stesso in pigiama a pois: il fantasma segue i pallini, gli gira la testa e si siede."
    ],
    "perde": [
     "Il fantasma chiede il pigiama a pois in prestito, va a dormire in soffitta e {A} resta in mutande."
    ],
    "ferito": [
     "{A} scappa dal fantasma e cede l'elastico del pigiama a pois: capitombolo, con vista."
    ],
    "male": [
     "Arriva il fantasma, ma {A} ha il pigiama a pois e il pigiama vince: letto, coperta, mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa il pigiama di {A}, si conta i pois a uno a uno e si addormenta.",
     "La mano della Contessa esce: {A} le offre la manica a pois e lei comincia a unire i pois col dito."
    ],
    "perde": [
     "La mano della Contessa stacca i pois dal pigiama di {A}, uno a uno: ora è un pigiama coi buchi."
    ],
    "ferito": [
     "{A} conta i pois del pigiama per non guardare il quadro: ora li vede anche sul muro."
    ],
    "male": [
     "«In pigiama davanti a una Contessa?». {A} torna a casa a cambiarsi, e ormai è tardi."
    ]
   }
  },
  "Guscio di Noce": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} gli mette in mano il guscio di noce e lui, confuso, lo culla.",
     "Il fantasma infila un dito nel guscio di noce di {A}: non esce più, e va via scuotendo la mano."
    ],
    "perde": [
     "Il fantasma del corridoio si siede sul guscio di noce di {A}: crac, e restano due briciole."
    ],
    "ferito": [
     "Arriva il fantasma, {A} si mette il guscio di noce sul naso, da elmo: per toglierlo ci vuole lo schiaccianoci."
    ],
    "male": [
     "Arriva il fantasma, uno scoiattolo ruba il guscio di noce: {A} lo insegue su un pino, e poi non scende."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce: {A} le appoggia il guscio di noce in mano e lei ci cerca dentro un gioiello.",
     "{A} batte il guscio di noce sul comò, clac clac: la Contessa del quadro parte col flamenco."
    ],
    "perde": [
     "La mano della Contessa prende il guscio di noce di {A} e lo usa per ditale: non lo restituisce."
    ],
    "ferito": [
     "{A} si mette il guscio davanti all'occhio come monocolo per il quadro: resta la riga tonda."
    ],
    "male": [
     "La Contessa ride del guscio di noce: {A} si offende, lo prende ed esce. ¦ Tutti e due, a testa alta."
    ]
   }
  },
  "Foglia di Lattuga": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} gli offre la foglia di lattuga. Lui è a dieta da trecento anni, e fugge.",
     "{A} si nasconde dietro la foglia di lattuga: il fantasma vede un'insalata, e non gli interessa."
    ],
    "perde": [
     "Il fantasma si mette in testa la lattuga di {A} come cappello e se ne va alla sfilata."
    ],
    "ferito": [
     "Arriva il fantasma, {A} mastica la lattuga per calmarsi: c'era una lumaca, e la voce è sparita."
    ],
    "male": [
     "Arriva il fantasma, e un coniglio ruba la lattuga: {A} lo insegue, e la tana è in mezzo al bosco."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce a pizzicare {A}: trova la lattuga, ne fa uno spuntino e si ritira.",
     "La Contessa del quadro fissa la foglia di {A}: è un vestito della sua taglia, e si mette a sognare."
    ],
    "perde": [
     "La mano della Contessa prende la lattuga di {A} e la mette in un vaso dipinto, a fare da rosa."
    ],
    "ferito": [
     "{A} si mette la foglia sugli occhi per non vedere il quadro e va a sbattere sul comò."
    ],
    "male": [
     "{A} si mette la lattuga fresca sugli occhi davanti al quadro, come alle terme: relax fino a mezzogiorno."
    ]
   }
  },
  "Calzino Spaiato": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte ulula: {A} infila il calzino sulla mano e il burattino lo fa ridere.",
     "{A} regala il calzino al fantasma, che ha un piede scalzo da un secolo: lui lacrima di gioia."
    ],
    "perde": [
     "Il fantasma riconosce il calzino di {A}: è il suo, lo infila e se ne va a passo svelto."
    ],
    "ferito": [
     "{A} agita il calzino spaiato contro il fantasma, poi, distrattamente, ci si soffia il naso. Occhi lucidi."
    ],
    "male": [
     "Arriva il fantasma, {A} scappa con un calzino solo, scivola sulla cera e arriva in fondo al viale."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa del quadro fissa {A}, che sventola il calzino spaiato: lei si tappa il naso e chiude gli occhi.",
     "{A} infila il calzino sulla mano della Contessa: lei ci gioca a fare il serpente e si dimentica."
    ],
    "perde": [
     "La mano della Contessa prende il calzino di {A} per fare una cuffia al suo barboncino."
    ],
    "ferito": [
     "{A} fa il burattino davanti al quadro e la mano resta a becco di papera tutta la notte."
    ],
    "male": [
     "«E l'altro?», chiede la Contessa. {A} non ci dorme la notte: corre a casa a guardare nella lavatrice."
    ]
   }
  },
  "Cannuccia": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} gli soffia nell'orecchio con la cannuccia. Lui odia gli spifferi, e va via.",
     "{A} infila la cannuccia nel lenzuolo del fantasma e soffia: il Conte si gonfia a palloncino."
    ],
    "perde": [
     "Il fantasma del corridoio si prende la cannuccia di {A} per bersi la tisana al volo."
    ],
    "ferito": [
     "{A} spara palline di carta al fantasma con la cannuccia, poi respira al contrario: una è andata giù."
    ],
    "male": [
     "Il fantasma offre una limonata a {A}, che la beve con la cannuccia: era camomilla. Mezzogiorno."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce: {A} le soffia sul palmo con la cannuccia e lei ride per il solletico.",
     "La Contessa del quadro fissa {A}, che fa bolle con la cannuccia: lei le segue con gli occhi."
    ],
    "perde": [
     "La mano della Contessa prende la cannuccia di {A} e se la mette nel calice dipinto."
    ],
    "ferito": [
     "{A} morde la cannuccia per tutta la sfida col quadro: ora la bocca resta a fischio."
    ],
    "male": [
     "La Contessa vuole un frappè, e ha uno sguardo che non si discute: {A} parte con la cannuccia verso il bar."
    ]
   }
  },
  "Aeroplanino di Carta": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: {A} gli tira l'aeroplanino, che gli passa attraverso, e lui lo rincorre.",
     "Il fantasma prende al volo l'aeroplanino di {A}: non giocava da secoli, e corre a provarlo in giardino."
    ],
    "perde": [
     "Il fantasma del corridoio prende l'aeroplanino di {A}, lo lancia dalla finestra e lo perde per sempre."
    ],
    "ferito": [
     "{A} lancia l'aeroplanino al fantasma: fa un giro perfetto e torna. ¦ In un occhio."
    ],
    "male": [
     "L'aeroplanino scavalca il cancello, {A} lo insegue per evitare il fantasma e finisce in paese."
    ]
   },
   "quadro": {
    "ok": [
     "La mano della Contessa esce, ma l'aeroplanino di {A} le fa il solletico sul palmo: la ritira.",
     "La Contessa del quadro segue l'aeroplanino di {A} con gli occhi: gira, gira, e le viene il capogiro."
    ],
    "perde": [
     "La mano della Contessa afferra l'aeroplanino di {A}, lo apre e ci scrive la lista della spesa."
    ],
    "ferito": [
     "{A} piega l'aeroplanino davanti al quadro, si taglia il pollice con la carta: cerottone."
    ],
    "male": [
     "L'aeroplanino rimbalza sul quadro ed esce dalla finestra: {A} lo segue, bel volo, fino al campo sportivo."
    ]
   }
  },
  "Scatola di Cartone in Testa": {
   "tag": "",
   "fantasma": {
    "ok": [
     "Il fantasma del Conte arriva: vede {A} con la scatola in testa, crede sia un robot e si presenta.",
     "Sotto la scatola di cartone {A} fa la voce grossa: il fantasma pensa a un mostro nuovo e scappa."
    ],
    "perde": [
     "Il fantasma prende la scatola di {A}, ci disegna due occhi e se la mette per fare il mostro."
    ],
    "ferito": [
     "{A}, con la scatola in testa, non vede il fantasma. ¦ E nemmeno la colonna."
    ],
    "male": [
     "{A} scappa dal fantasma con la scatola in testa, conta le porte a memoria e ne sbaglia una: il portone."
    ]
   },
   "quadro": {
    "ok": [
     "La Contessa cerca gli occhi di {A} e trova una scatola con scritto «Fragile»: per delicatezza guarda altrove.",
     "La mano della Contessa esce: {A} fa sbucare la testa dalla scatola come un pupazzo e lei salta."
    ],
    "perde": [
     "La mano della Contessa sfila la scatola a {A} e ci mette dentro i cappelli per il trasloco."
    ],
    "ferito": [
     "{A} si toglie la scatola di scatto davanti al quadro: il nastro adesivo si tiene un sopracciglio."
    ],
    "male": [
     "{A}, con la scatola in testa, sta immobile davanti al quadro: passa il corriere, e la ritira."
    ]
   }
  },
  "Acchiappafantasmi in Pensione": {
   "tag": "",
   "passi": {
    "ok": [
     "Catene in soffitta: l'acchiappafantasmi sale in ciabatte, trova un vecchio cliente e a {A} torna il silenzio.",
     "Qualcuno trascina un baule di sopra: l'acchiappafantasmi fa la multa per rumori e {A} si gode il silenzio."
    ],
    "scappa": [
     "Il pensionato sale a controllare i passi, scopre un torneo di briscola tra fantasmi e lascia {A} per sempre."
    ],
    "ferito": [
     "Il pensionato apre la soffitta col vecchio aspiratore: esce una nuvola di polvere e {A} starnutisce a raffica."
    ],
    "male": [
     "Catene in soffitta! «È il mio ex capo», dice l'acchiappafantasmi: scappa in motorino con {A} dietro."
    ]
   },
   "fifa": {
    "ok": [
     "A {A} battono i denti: il pensionato racconta di un fantasma preso col colino, e la fifa passa.",
     "A {A} tremano le mani: il pensionato versa il brodo che teneva per i turni di notte, e il tremolio passa."
    ],
    "scappa": [
     "{A} trema: il pensionato racconta i suoi casi peggiori, si mette paura da solo e torna a coltivare pomodori."
    ],
    "ferito": [
     "Il pensionato dà a {A} peperoncino contro la fifa: la paura passa, la voce resta in falsetto."
    ],
    "male": [
     "«La paura passa solo a casa», sentenzia il pensionato. {A} obbedisce e finisce la nottata nel proprio letto."
    ]
   }
  },
  "Fantasma Amico": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il fantasma amico attraversa il soffitto e rassicura {A}: è solo un collega in zoccoli.",
     "Catene in soffitta: è il cugino del fantasma amico che trasloca. Gli dà una mano, e {A} sente il silenzio."
    ],
    "scappa": [
     "Il fantasma amico sale, trova un fantasma carino in vestaglia e parte con lui in luna di miele. Addio, {A}."
    ],
    "ferito": [
     "Il fantasma amico torna dalla soffitta passando attraverso {A}: resta un brivido che fa battere i denti."
    ],
    "male": [
     "Il fantasma amico riferisce: «Lassù sono in trecento». {A} scavalca il cancello e va a dormire in macchina."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il fantasma amico prova a fare le ombre cinesi, ma le sue mani non fanno ombra. Si ride.",
     "{A} batte i denti: il fantasma amico confessa di avere paura del buio anche lui, e la fifa si dimezza."
    ],
    "scappa": [
     "Il fantasma amico vede tanta fifa, crede di essere il colpevole e lascia la villa per non spaventare più {A}."
    ],
    "ferito": [
     "Il fantasma amico abbraccia {A} per consolare: è un abbraccio gelato, e parte uno starnuto a ripetizione."
    ],
    "male": [
     "«Qui ti spaventi e basta», dice il fantasma amico: accompagna {A} a casa e rimbocca pure le coperte."
    ]
   }
  },
  "Maggiordomo che Conosce la Casa": {
   "tag": "",
   "passi": {
    "ok": [
     "Qualcuno pesta di sopra: il maggiordomo suona per la cena, il fantasma corre a tavola e {A} ha pace.",
     "Il maggiordomo fa scricchiolare il gradino trappola: chi cammina inciampa e {A} si gode la scena."
    ],
    "scappa": [
     "Il maggiordomo scopre che in soffitta nessuno ha spolverato dal 1724: sale col piumino e lascia {A}."
    ],
    "ferito": [
     "Il maggiordomo tira giù la scala della soffitta senza avvisare: {A} la prende in fronte, e ne esce un uovo."
    ],
    "male": [
     "Passi in soffitta: «La villa chiude per inventario», dice il maggiordomo, e porge a {A} il cappotto."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il maggiordomo arriva col vassoio d'argento, cioccolata e biscotti, e le mani si fermano.",
     "Il maggiordomo mostra a {A} la foto del fantasma del Conte in mutandoni: la fifa diventa risata."
    ],
    "scappa": [
     "Il maggiordomo non tollera denti che battono a tavola: si inchina, saluta {A} e va a servire un'altra villa."
    ],
    "ferito": [
     "Contro la fifa il maggiordomo spruzza su {A} la colonia del Conte: parte una raffica di starnuti."
    ],
    "male": [
     "La camomilla del maggiordomo è micidiale: tre sorsi e la sveglia di {A} suona quando è ora di pranzo."
    ]
   }
  },
  "Strega Buona del Paese": {
   "tag": "",
   "passi": {
    "ok": [
     "La strega sale col pentolone e offre una tisana a chi pesta: il fantasma si assopisce e {A} si gode la quiete.",
     "Sopra qualcuno trascina un baule: la strega lo fa levitare fino al letto del fantasma, e {A} applaude."
    ],
    "scappa": [
     "La strega trova in soffitta un vecchio calderone di rame: ci sale sopra, decolla e saluta {A} dal tetto."
    ],
    "ferito": [
     "La strega scaglia un incantesimo del silenzio nella botola e sbaglia mira: {A} parla solo sottovoce."
    ],
    "male": [
     "Passi in soffitta: la strega dice «Qui serve la scopa». Non per spazzare: carica {A} e vola fino a casa."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la strega prepara una pozione al cioccolato con la panna, e le mani tornano ferme.",
     "La strega trasforma la fifa di {A} in una bolla di sapone, che scoppia sul naso del quadro."
    ],
    "scappa": [
     "La strega non ha l'ingrediente per la fifa di {A}: vola a cercarlo in Perù e non si vede più."
    ],
    "ferito": [
     "{A} trema: la strega mescola un rimedio e la paura passa, ma spunta un baffo verde."
    ],
    "male": [
     "La pozione calmante della strega è troppo forte: {A} russa nel calderone e la scommessa va in fumo."
    ]
   }
  },
  "Cacciatrice di Mostri": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi pesanti sul soffitto: la cacciatrice sale col retino e torna con un ghiro in zoccoli. {A} applaude.",
     "La cacciatrice sente le catene, segue le impronte e trova un fantasma che fa trasloco: {A} le tiene la porta."
    ],
    "scappa": [
     "La cacciatrice sale a vedere chi cammina: è uno yeti rarissimo. Lo insegue fino in montagna e lascia {A}."
    ],
    "ferito": [
     "Salendo in soffitta la cacciatrice lancia la rete in anticipo e pesca la testa di {A}: ora è un nido di nodi."
    ],
    "male": [
     "Passi in soffitta: la cacciatrice sale, scende di corsa, grida «Ritirata!» e porta via {A} dalla villa."
    ]
   },
   "fifa": {
    "ok": [
     "Per la fifa di {A} la cacciatrice apre l'album dei mostri presi, tutti col muso da scemo. Passata.",
     "La cacciatrice mette in mano a {A} il retino d'ordinanza: le ginocchia smettono subito di ballare."
    ],
    "scappa": [
     "Stufa di sentire {A} battere i denti, la cacciatrice parte per una villa con clienti più coraggiosi."
    ],
    "ferito": [
     "Per allenare il coraggio la cacciatrice fa «BU!» all'orecchio di {A}: parte un tic all'occhio."
    ],
    "male": [
     "La cacciatrice controlla il polso di {A}: «Fifa di grado dieci». E firma il rientro immediato a casa."
    ]
   }
  },
  "Cane Fiuta-Fantasmi": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi di sopra: il cane fiuta-fantasmi sale, abbaia due volte e porta a {A} la ciabatta del colpevole.",
     "Il cane annusa la scala della soffitta, scodinzola e {A} capisce che di sopra c'è solo un ghiro in zoccoli."
    ],
    "scappa": [
     "Il cane insegue l'odore di una salsiccia fantasma fino in paese e non torna più: {A} perde il compagno."
    ],
    "ferito": [
     "Il cane corre verso la soffitta col guinzaglio al polso di {A}: tre gradini di pancia e un bernoccolo."
    ],
    "male": [
     "Sentiti i passi, il cane tira il guinzaglio verso casa e trascina {A} fino al divano. La notte finisce lì."
    ]
   },
   "fifa": {
    "ok": [
     "Il cane posa il muso sulle ginocchia di {A} e sospira: con un testone caldo addosso passa ogni fifa.",
     "A {A} tremano le gambe: il cane ci si sdraia sopra, pesa come un materasso e il tremolio si ferma."
    ],
    "scappa": [
     "Il cane fiuta paura dappertutto, ma viene da {A}: ci resta malissimo e cambia mestiere, ora cerca tartufi."
    ],
    "ferito": [
     "Il cane consola {A} con una leccata su tutta la testa: ora c'è un ciuffo che punta il soffitto."
    ],
    "male": [
     "Il cane decide che qui c'è troppa fifa, afferra il pigiama di {A} e non molla fino alla porta di casa."
    ]
   }
  },
  "Cavaliere Senza Paura": {
   "tag": "r",
   "passi": {
    "ok": [
     "Il cavaliere sale in armatura, clang clang: il fantasma in soffitta alza le mani e chiede scusa a {A}.",
     "Il cavaliere sfida chi pesta di sopra a braccio di ferro, vince subito e {A} fa da arbitro."
    ],
    "scappa": [
     "Il cavaliere sale in soffitta e trova un drago di cartapesta: parte a sfidarlo al carnevale, e lascia {A}."
    ],
    "ferito": [
     "Il cavaliere alza la spada verso la botola e ne stacca una nuvola di ragnatele: finiscono in testa a {A}."
    ],
    "male": [
     "Sentiti i passi, il cavaliere carica {A} sul cavallo e galoppa così lontano che la villa sparisce."
    ]
   },
   "fifa": {
    "ok": [
     "Il cavaliere mette in testa a {A} il suo elmo: dentro non si vede niente e la fifa va via.",
     "A {A} tremano le ginocchia: il cavaliere ordina «Attenti!» con la spada, e quelle obbediscono."
    ],
    "scappa": [
     "Il cavaliere scopre che la fifa di {A} non si può sfidare a duello: si annoia e riparte sul cavallo."
    ],
    "ferito": [
     "Il cavaliere fa coraggio a {A} con una pacca, ma ha il guanto di ferro: resta un tic alla spalla."
    ],
    "male": [
     "«Ritirata con onore!», dice il cavaliere a {A} che trema: tromba, marcia e la nottata finisce a casa."
    ]
   }
  },
  "Professoressa di Fantasmi": {
   "tag": "",
   "passi": {
    "ok": [
     "La professoressa interroga chi cammina: il fantasma non ha studiato, si vergogna e lascia {A} in pace.",
     "Passi in soffitta: la professoressa mette una nota sul registro a chi cammina, e {A} non sente più niente."
    ],
    "scappa": [
     "La professoressa scopre una specie di fantasma mai catalogata: scrive un libro lassù e dimentica {A}."
    ],
    "ferito": [
     "Passi in soffitta: la professoressa lancia il gesso e centra {A}: un sopracciglio bianco."
    ],
    "male": [
     "Passi in soffitta: la professoressa apre il manuale, «Capitolo uno: la fuga». {A} studia subito, correndo."
    ]
   },
   "fifa": {
    "ok": [
     "La professoressa spiega a {A} che i fantasmi temono le ciabatte: con una in mano passa tutto.",
     "La professoressa mostra a {A} le pagelle del fantasma del Conte, tutte brutte: la fifa diventa pietà."
    ],
    "scappa": [
     "La professoressa vede {A} tremare invece di ascoltare la lezione: prende il registro e se ne va."
    ],
    "ferito": [
     "La professoressa fa ripetere a {A} «non ho paura» cento volte: passa, ma resta la voce roca."
    ],
    "male": [
     "La lezione sui fantasmi per calmare {A} dura sei ore: russando sul banco si perde l'alba."
    ]
   }
  },
  "Campione di Karate": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi di sopra: il karateka lancia un «KIAI!», qualcuno chiede scusa e va a letto. {A} esulta.",
     "Il karateka sale in punta di piedi, fa l'inchino alle scarpe che camminano da sole e {A} le vede fermarsi."
    ],
    "scappa": [
     "Il karateka sale a sfidare chi cammina: un fantasma maestro di judo. Parte con lui e saluta {A} per sempre."
    ],
    "ferito": [
     "Passi in soffitta: il karateka apre la botola con un calcio e la polvere fa a {A} una parrucca grigia."
    ],
    "male": [
     "Il karateka sente le catene, decide che è ora di ritirarsi e porta {A} in spalla sul primo autobus per casa."
    ]
   },
   "fifa": {
    "ok": [
     "Il karateka impone a {A} dieci respiri da cintura nera: al decimo le mani tremanti sono ferme.",
     "Il karateka spezza in due un biscotto con un colpo di taglio e ne offre metà a {A}: torna il buonumore."
    ],
    "scappa": [
     "Il karateka prova a meditare accanto a {A} che batte i denti: perde la pazienza e torna in palestra."
    ],
    "ferito": [
     "Il karateka insegna a {A} l'urlo che caccia la paura: funziona, ma resta una voce da gallo."
    ],
    "male": [
     "Cento flessioni contro la paura, ordina il karateka: alla quarta {A} dorme sul tappeto fino a mezzogiorno."
    ]
   }
  },
  "Vampiro Vegetariano": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il vampiro sale a offrire il suo minestrone. Scappano tutti, e {A} torna ai biscotti.",
     "Il vampiro offre una carota a chi pesta in soffitta: quello ringrazia e va a letto. E {A} può stare in pace."
    ],
    "scappa": [
     "Il vampiro trova in soffitta un orto di zucche giganti, ci pianta la tenda e saluta {A} per sempre."
    ],
    "ferito": [
     "Il vampiro scende dalla soffitta appeso a una trave, davanti a {A}: ne nasce un singhiozzo tremendo."
    ],
    "male": [
     "Passi in soffitta: il vampiro sviene dalla paura e {A} lo riporta a casa sua. È a tre paesi di distanza."
    ]
   },
   "fifa": {
    "ok": [
     "Il vampiro frulla per {A} un succo di pomodoro «da coraggiosi», con l'ombrellino: la fifa evapora.",
     "Il vampiro mostra a {A} i canini con dentro un pezzo di sedano: ridere fa passare la fifa."
    ],
    "scappa": [
     "Dalla paura {A} ha la faccia più bianca della sua: il vampiro vegetariano si offende e vola via."
    ],
    "ferito": [
     "Contro la paura il vampiro serve a {A} trenta carote: funziona, ma ora ha le mani arancioni."
    ],
    "male": [
     "Il vampiro offre a {A} una tisana al sedano e la sua bara a molle: comodissima, si dorme fino a mezzogiorno."
    ]
   }
  },
  "Detective Famosa": {
   "tag": "",
   "passi": {
    "ok": [
     "La detective studia le impronte in soffitta: è solo un gatto in ciabatte. {A} tira un sospirone.",
     "Passi in soffitta: la detective dice «So chi sei». Non è vero, ma lassù smettono subito, e {A} applaude."
    ],
    "scappa": [
     "La detective sale e trova il caso del secolo, il calzino sparito del fantasma: parte e lascia {A}."
    ],
    "ferito": [
     "La detective butta farina sul pavimento per le impronte: {A} ci starnutisce sopra senza smettere."
    ],
    "male": [
     "La detective segue le impronte della soffitta fino a casa di {A}. Ci vanno insieme, e si fermano lì."
    ]
   },
   "fifa": {
    "ok": [
     "La detective interroga la fifa di {A} con la lampada: confessa di essere solo un crampo di fame.",
     "La detective spiega a {A} che il lamento era il tubo del bagno: con le prove in mano la fifa passa."
    ],
    "scappa": [
     "La detective scopre che la paura di {A} non è un mistero: l'ha risolto subito. Chiude il taccuino e se ne va."
    ],
    "ferito": [
     "La detective mette in testa a {A} il suo berretto del coraggio: tre taglie in meno, resta il segno in fronte."
    ],
    "male": [
     "La detective cerca chi può calmare {A} e trova il colpevole perfetto: la mamma. Arriva in macchina, col plaid."
    ]
   }
  },
  "Lottatore di Sumo": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi in soffitta: il lottatore di sumo batte un piede solo. Lassù capiscono, e {A} non sente più niente.",
     "Sopra pestano: il sumo si siede sulla botola con tutto il suo peso, e nessuno scende più. {A} esulta."
    ],
    "scappa": [
     "Il lottatore di sumo sale in soffitta, il pavimento cede e lui scende fino in cantina: {A} non lo vede più."
    ],
    "ferito": [
     "Passi di sopra: il lottatore di sumo si mette in guardia, urta {A} con la pancia e parte un volo sul divano."
    ],
    "male": [
     "Passi in soffitta: il lottatore di sumo scappa e prende {A} sotto braccio, porta compresa."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il lottatore offre un piatto di riso gigante, e a pancia piena la fifa non ci sta più.",
     "Il sumo abbraccia {A} con la pancia morbida: là dentro i brividi non arrivano."
    ],
    "scappa": [
     "Consolare {A} gli ha messo fame: il lottatore di sumo esce a cercare un ristorante, e ne trova dodici."
    ],
    "ferito": [
     "Il sumo incoraggia {A} con una pacca di quelle da ring: la fifa passa, resta un'andatura storta."
    ],
    "male": [
     "Per calmare {A} il lottatore di sumo insegna il riposo del campione: russano in due fino a mezzogiorno."
    ]
   }
  },
  "Nonna che Non Ha Paura di Niente": {
   "tag": "r",
   "passi": {
    "ok": [
     "Si cammina di sopra: la nonna batte la scopa, «Via le scarpe!», e obbediscono. {A} applaude.",
     "La nonna sale in soffitta, trova il fantasma che pesta i piedi dal freddo e gli fa la sciarpa. {A} ringrazia."
    ],
    "scappa": [
     "Lassù quattro fantasmi giocano a canasta: la nonna si siede con loro e non scende più. Addio, {A}."
    ],
    "ferito": [
     "La nonna urla «CHI È?» verso la soffitta, proprio nell'orecchio di {A}: ne resta un fischio tremendo."
    ],
    "male": [
     "La nonna sente i passi e decide che con quel chiasso non si dorme: carica {A} in macchina e se ne vanno."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la nonna scalda le lasagne. Alla seconda teglia la paura non sa più dove mettersi.",
     "La nonna avvolge {A} nello scialle: «Quel fantasma da giovane mi chiedeva sempre un ballo». Paura passata."
    ],
    "scappa": [
     "«Quanta fifa, io qui mi annoio», dice la nonna: saluta {A} e va a ballare il liscio in paese."
    ],
    "ferito": [
     "Contro la paura la nonna dà a {A} un bacione sulla guancia: il segno del rossetto non va più via."
    ],
    "male": [
     "La nonna tocca la fronte di {A}: «Tu hai la febbre da fifa». E si torna di corsa a casa, sotto le coperte."
    ]
   }
  },
  "Drago da Compagnia": {
   "tag": "r",
   "passi": {
    "ok": [
     "Il drago sale e starnutisce una fiammella: chi cammina lassù scappa lasciando le pantofole in ricordo a {A}.",
     "Il drago infila il muso in soffitta: chi camminava gli fa i grattini per ore, e {A} non sente più passi."
    ],
    "scappa": [
     "Il drago trova lassù un baule di monete e ci si accuccia per sempre: {A} rimane senza drago."
    ],
    "ferito": [
     "Passi in soffitta: il drago starnutisce verso la botola e la fuliggine cade su {A}. Faccia da spazzacamino."
    ],
    "male": [
     "Il drago ruggisce ai passi e sveglia i vicini: {A} va a scusarsi, e loro hanno appena sfornato le lasagne."
    ]
   },
   "fifa": {
    "ok": [
     "Il drago fa un anello di fumo a forma di cuore per {A}, poi scalda la coperta: fifa sparita.",
     "Il drago si arrotola intorno a {A} come una stufa: le ginocchia smettono di ballare."
    ],
    "scappa": [
     "Il drago crede che {A} tremi per la sua coda, si offende e vola via dalla finestra."
    ],
    "ferito": [
     "Il drago scalda {A} con un soffio un po' troppo vicino: paura passata, ma i capelli sono tutti all'indietro."
    ],
    "male": [
     "Il drago porta {A} a fare un volo per calmare i nervi e atterra sul tetto di casa. ¦ Il pigiama è già lì."
    ]
   }
  },
  "Gigante Gentile": {
   "tag": "",
   "passi": {
    "ok": [
     "Il gigante solleva il soffitto come un coperchio, fa «shhh» a chi pesta e {A} sente solo silenzio.",
     "Il gigante gentile infila un dito in soffitta, fa il solletico a chi cammina e {A} lo sente sghignazzare."
    ],
    "scappa": [
     "Il gigante sale, sfonda il tetto con la testa, si vergogna e va in un fienile più alto. Addio, {A}."
    ],
    "ferito": [
     "Il gigante batte il piede per zittire la soffitta: il pavimento trema, e {A} saltella da un'ora."
    ],
    "male": [
     "Il gigante sente i passi, si mette {A} nel taschino per sicurezza e se ne torna in montagna."
    ]
   },
   "fifa": {
    "ok": [
     "Il gigante gentile chiude {A} tra due mani grandi come un piumone: la fifa non passa attraverso.",
     "Il gigante canta una canzone piano piano, cioè forte come un treno: {A} ride e dimentica la fifa."
    ],
    "scappa": [
     "Il gigante vede {A} tremare, si commuove, piange un secchio e va a cercarsi un fazzoletto enorme."
    ],
    "ferito": [
     "Il gigante consola {A} con un buffetto: la testa resta un po' storta, ma la paura è passata."
    ],
    "male": [
     "Il gigante culla {A} nella mano, grande come un letto a due piazze: ci si sveglia a mezzogiorno."
    ]
   }
  },
  "Domatore di Leoni": {
   "tag": "",
   "passi": {
    "ok": [
     "Il domatore schiocca la frusta per aria: il fantasma di sopra salta in un cerchio, {A} fa il tifo.",
     "Il domatore sale con la sedia e ordina «Seduto!»: chi cammina si siede di colpo, {A} non ci crede."
    ],
    "scappa": [
     "In soffitta c'è un leone fantasma: il domatore lo vuole per il circo, fa le valigie e lascia {A}."
    ],
    "ferito": [
     "Passi in soffitta: il domatore schiocca la frusta, {A} fa un salto e tocca il lampadario con la testa."
    ],
    "male": [
     "Passi di sopra: «Con questo pubblico non lavoro», dice il domatore. {A} parte col circo, posto in prima fila."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il domatore parla piano come a un gattino, gratta la testa e la fifa fa le fusa.",
     "Il domatore fa saltare a {A} un cerchio immaginario con applauso finale: chi è così bravo non trema."
    ],
    "scappa": [
     "Il domatore vede {A} tremare e trema anche lui, che ha paura solo dei fantasmi: torna dai suoi leoni."
    ],
    "ferito": [
     "Il domatore mette {A} sotto il cappello da circo contro la fifa: resta un ciuffo a cresta."
    ],
    "male": [
     "Il domatore calma {A} con la voce che usa coi leoni: ci si accuccia sul tappeto e si dorme fino a mezzogiorno."
    ]
   }
  },
  "Guardia del Corpo": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la guardia del corpo chiede i documenti al fantasma. Scaduti: {A} non sente più rumori.",
     "La guardia del corpo si piazza sotto la botola a braccia conserte: chi camminava gira i tacchi. {A} ringrazia."
    ],
    "scappa": [
     "La guardia sale a controllare, il fantasma le offre uno stipendio doppio e l'ingaggio è fatto: addio, {A}."
    ],
    "ferito": [
     "Ai primi passi in soffitta la guardia si butta a fare scudo e atterra su {A}: bernoccolo in fronte."
    ],
    "male": [
     "«Zona non sicura», dice la guardia al primo tonfo: porta {A} fuori dal cancello e lo chiude a chiave."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la guardia sussurra all'auricolare «paura da allontanare» e l'accompagna alla porta. Funziona.",
     "{A} ha paura: la guardia presta giacca e occhiali neri. Davanti allo specchio, chi trema più?"
    ],
    "scappa": [
     "{A} trema, e la guardia del corpo confessa di tremare da un'ora: butta l'auricolare e scavalca il cancello."
    ],
    "ferito": [
     "La guardia abbraccia {A} contro la paura, ma stringe troppo: resta un'andatura da robot."
    ],
    "male": [
     "La guardia del corpo vede {A} tremare, chiama l'auto blindata e fa riportare tutti a casa, subito."
    ]
   }
  },
  "Robot da Combattimento": {
   "tag": "r",
   "passi": {
    "ok": [
     "Il robot sale a sirena accesa: il fantasma che pesta chiede scusa in ginocchio a {A}.",
     "Il robot punta il faro nella botola e multa un ghiro in zoccoli: fine del chiasso per {A}."
    ],
    "scappa": [
     "Il robot sale, si innamora di un vecchio grammofono e vanno a ballare: {A} perde il robot."
    ],
    "ferito": [
     "Passi in soffitta: il robot accende la sirena accanto a {A}, che adesso parla facendo «niinoo»."
    ],
    "male": [
     "Passi in soffitta: «Pericolo massimo», dice il robot. Carica {A} in spalla e marcia fino a casa."
    ]
   },
   "fifa": {
    "ok": [
     "Il robot mette la modalità abbraccio, scalda le braccia e canta stonato: la fifa di {A} si spegne.",
     "Il robot misura {A}: «Coraggio al 3 per cento». Offre un cioccolatino, rimisura: 98. ¦ L'altro 2 è solletico."
    ],
    "scappa": [
     "Il robot prova a calcolare la paura di {A}, il numero non ci sta sullo schermo e va in riparazione per sempre."
    ],
    "ferito": [
     "Il robot stringe la mano a {A} per fare coraggio: la paura passa, la mano resta a forma di pinza."
    ],
    "male": [
     "Il robot calcola che {A} non ce la fa e chiama il taxi: si parte dritti per il letto di casa."
    ]
   }
  },
  "Signora che Parla coi Fantasmi": {
   "tag": "",
   "passi": {
    "ok": [
     "La signora urla su «Togliti gli zoccoli!», il fantasma obbedisce subito e {A} ha la soffitta zitta.",
     "La signora sale e insegna l'uncinetto a chi camminava in soffitta: ora sta fermo, e {A} avrà una presina."
    ],
    "scappa": [
     "La signora trova in soffitta una vecchia amica fantasma: restano a spettegolare per sempre, senza {A}."
    ],
    "ferito": [
     "La signora urla «CHI VA LÀ?» nell'orecchio di {A}: parte un fischio da bollitore."
    ],
    "male": [
     "La signora traduce i passi in soffitta: «Dicono di andare a casa». {A} prende la giacca e ringrazia."
    ]
   },
   "fifa": {
    "ok": [
     "La signora chiede al fantasma del Conte di fare «ciao» col lenzuolo: visto da vicino non fa paura a {A}.",
     "La signora porta a {A} i saluti del fantasma: «Scusa, non volevo spaventarti». La fifa passa."
    ],
    "scappa": [
     "Un fantasma ha un problema peggiore della paura di {A}, il lenzuolo ristretto: la signora corre da lui."
    ],
    "ferito": [
     "La signora fa una filastrocca contro la fifa: funziona, ma a {A} scappa la rima a ogni frase."
    ],
    "male": [
     "La signora riferisce a {A}: «Il fantasma consiglia un taxi». Con i fantasmi non si discute, e via."
    ]
   }
  },
  "Architetta della Villa": {
   "tag": "",
   "passi": {
    "ok": [
     "L'architetta guarda la piantina: il rumore è la grondaia rotta. La fissa con un chiodo e {A} respira.",
     "L'architetta sbuca da una scaletta segreta, sorprende il fantasma in mutande e {A} ride della faccia."
    ],
    "scappa": [
     "L'architetta scopre in soffitta una trave del Seicento: la smonta, la porta in studio e lascia {A}."
    ],
    "ferito": [
     "L'architetta apre il lucernario che non si apriva da un secolo: la fuliggine casca in faccia a {A}."
    ],
    "male": [
     "Passi in soffitta: «Il pavimento non regge», dice l'architetta. Accompagna {A} fuori e mette il nastro rosso."
    ]
   },
   "fifa": {
    "ok": [
     "L'architetta disegna a {A} una mappa con la via di fuga e il bagno: sapere dove si va scaccia la fifa.",
     "L'architetta misura il tremolio di {A} col metro: «Tre millimetri, nulla». E la paura si sgonfia."
    ],
    "scappa": [
     "L'architetta scopre una crepa più urgente della fifa di {A}: corre al cantiere e non torna."
    ],
    "ferito": [
     "L'architetta calma {A} disegnando, con la matita dietro l'orecchio: gira la testa e parte un baffo nero."
    ],
    "male": [
     "L'architetta spiega la prospettiva per calmare {A}: a metà disegno si ronfa fino al pranzo."
    ]
   }
  },
  "Lupo Mannaro Amico": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il lupo mannaro ulula un saluto, il fantasma risponde e {A} può rilassarsi.",
     "Il lupo mannaro sale a quattro zampe e torna col baule rumoroso in bocca: {A} fa i grattini all'eroe."
    ],
    "scappa": [
     "In soffitta il lupo mannaro trova una lupa mannara che trasloca: scende, abbraccia {A} e va a vivere con lei."
    ],
    "ferito": [
     "Passi in soffitta: il lupo mannaro ulula nell'orecchio di {A}, che da allora finisce ogni frase con «auuu»."
    ],
    "male": [
     "Catene in soffitta: il lupo mannaro si spaventa, prende {A} in groppa e galoppa fino al bar del paese."
    ]
   },
   "fifa": {
    "ok": [
     "Il lupo mannaro si acciambella intorno a {A} come un divano peloso e caldo: la fifa si scioglie.",
     "{A} ha paura: il lupo mannaro porta la pallina e pretende dieci lanci. All'ottavo, paura dimenticata."
    ],
    "scappa": [
     "Il tremolio di {A} mette ansia al lupo mannaro, che ulula alla luna e va a calmarsi nel bosco per sempre."
    ],
    "ferito": [
     "Il lupo mannaro consola {A} con una leccata sulla testa: rimane una cresta dritta impossibile da pettinare."
    ],
    "male": [
     "Basta fifa: il lupo mannaro prende in bocca il colletto di {A} e non molla fino a casa."
    ]
   }
  },
  "Orso Addestrato": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: l'orso sale in monociclo. Il fantasma applaude, si siede e {A} non sente più rumori.",
     "L'orso addestrato sale, bussa alla botola con la zampona e chiede silenzio: {A} non sente più nulla."
    ],
    "scappa": [
     "L'orso trova in soffitta del miele antico e va in letargo lì: {A} rimane senza orso."
    ],
    "ferito": [
     "Passi in soffitta: l'orso si spaventa e salta in braccio a {A}. Due quintali: schiena tutta storta."
    ],
    "male": [
     "Catene in soffitta: l'orso prende {A} sotto braccio e torna al circo. ¦ C'è già il nome sul cartellone."
    ]
   },
   "fifa": {
    "ok": [
     "L'orso fa il giocoliere con tre ciabatte per {A}: alla terza caduta la fifa è già dimenticata.",
     "L'orso stringe {A} nel suo abbraccio di pelliccia calda: il cuore smette di correre."
    ],
    "scappa": [
     "L'orso vede {A} tremare, crede che sia un numero nuovo e corre al circo a impararlo. Fa il tutto esaurito."
    ],
    "ferito": [
     "L'orso consola {A} con una pacca gigante sulla spalla: ora il braccio dondola come un pendolo."
    ],
    "male": [
     "L'orso abbraccia {A} contro la paura e va in letargo così, abbracciato. ¦ Se ne riparla a marzo."
    ]
   }
  },
  "Pompiere": {
   "tag": "",
   "passi": {
    "ok": [
     "Il pompiere sale sulla scala, libera il fantasma incastrato nel lucernario e {A} lo sente dire grazie.",
     "Da sopra viene fumo: il pompiere spegne la pipa al fantasma che pestava i piedi e {A} applaude."
    ],
    "scappa": [
     "Il pompiere vede un gatto sul tetto, esce a salvarlo e poi salva tutti i gatti del paese. Addio, {A}."
    ],
    "ferito": [
     "Il pompiere apre l'idrante verso la soffitta: l'acqua ricade tutta su {A}, che ora batte i denti."
    ],
    "male": [
     "Il pompiere sente i passi e fa scattare l'evacuazione: {A} sale sul camion e dorme in caserma. ¦ Col casco."
    ]
   },
   "fifa": {
    "ok": [
     "A {A} tremano le gambe: il pompiere offre un giro sulle spalle e la paura resta giù.",
     "Il pompiere avvolge {A} nel giaccone e mette il casco in testa: chi può avere fifa con un casco giallo?"
    ],
    "scappa": [
     "Il pompiere sente suonare il cercapersone, per un vero incendio di una grigliata: addio, {A}."
    ],
    "ferito": [
     "Contro la fifa il pompiere fa suonare la sirena a {A}: la paura passa, le orecchie fischiano."
    ],
    "male": [
     "«Procedura antipanico!», dice il pompiere: cala {A} col telo dalla finestra, e il portone non si riapre."
    ]
   }
  },
  "Esploratrice della Giungla": {
   "tag": "",
   "passi": {
    "ok": [
     "L'esploratrice sale, segue le orme e trova un fantasma che si era perso. {A} indica le scale: tutto tace.",
     "L'esploratrice fa il verso del pappagallo verso la soffitta: chi cammina risponde e {A} scoppia a ridere."
    ],
    "scappa": [
     "In soffitta l'esploratrice trova una mappa del tesoro: parte subito per l'Amazzonia e saluta {A}."
    ],
    "ferito": [
     "Passi in soffitta: l'esploratrice lancia la liana e prende {A} per un ciuffo, che ora resta per aria."
    ],
    "male": [
     "«Territorio ostile!», grida l'esploratrice: porta {A} giù dalla finestra con una corda, e via a casa."
    ]
   },
   "fifa": {
    "ok": [
     "L'esploratrice racconta a {A} di quando un bradipo le rubò il cappello: la fifa va via ridendo.",
     "{A} batte i denti: l'esploratrice offre un cocco con la cannuccia e pare subito di stare in vacanza."
    ],
    "scappa": [
     "{A} trema poco per i gusti dell'esploratrice, abituata ai terremoti: si mette lo zaino e riparte."
    ],
    "ferito": [
     "L'esploratrice spalma su {A} il fango del coraggio: la paura passa, la faccia da coccodrillo no."
    ],
    "male": [
     "L'esploratrice monta l'amaca e culla {A} coi grilli della giungla: sveglia a mezzogiorno."
    ]
   }
  },
  "Mago dei Teatri": {
   "tag": "",
   "passi": {
    "ok": [
     "Catene di sopra: il mago punta la bacchetta, «sim sala bim», e le catene diventano foulard. {A} applaude.",
     "Il mago sale con il cilindro e ci fa entrare il ghiro in zoccoli: in soffitta silenzio, {A} chiede il bis."
    ],
    "scappa": [
     "Il mago incontra in soffitta un fantasma che sa sparire davvero: parte in tournée con lui e lascia {A}."
    ],
    "ferito": [
     "Contro i passi il mago prova un trucco nuovo: spunta un coniglio in testa a {A} e non vuole scendere."
    ],
    "male": [
     "«Ora sparisce tutto», dice il mago ai passi in soffitta: sparisce {A}, che ricompare a casa, nella vasca."
    ]
   },
   "fifa": {
    "ok": [
     "Il mago tira fuori un mazzo di fiori dall'orecchio di {A}: la paura diventa stupore.",
     "Contro la fifa di {A} il mago sfila dalla manica un plaid lungo sei metri: al secondo metro torna la calma."
    ],
    "scappa": [
     "Per far ridere {A} il mago si chiude nel baule magico e sparisce davvero: scrive da un teatro di Milano."
    ],
    "ferito": [
     "Il mago ipnotizza {A} contro la fifa: la paura passa, ma a ogni schiocco di dita parte un «coccodè»."
    ],
    "male": [
     "«Al mio tre dormirai», dice il mago per calmare {A}. Poi dimentica come si fa a svegliare. ¦ È mezzogiorno."
    ]
   }
  },
  "Cantante Lirica": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi di sopra: la cantante lancia un acuto verso la botola e lassù si tace. Trema solo il bicchiere di {A}.",
     "La cantante lirica canta verso la botola: il fantasma scende in lacrime e giura silenzio a {A}."
    ],
    "scappa": [
     "La cantante sale, fa un duetto col fantasma tenore e parte in tournée: {A} perde la cantante."
    ],
    "ferito": [
     "Passi in soffitta: la cantante risponde con un acuto accanto a {A}, che ora sente fischiare un orecchio."
    ],
    "male": [
     "«Con questi passi in soffitta io non canto!», dice la cantante: prende {A} e il taxi, in quest'ordine."
    ]
   },
   "fifa": {
    "ok": [
     "La cantante lirica fa i gorgheggi con la faccia più buffa del mondo: {A} scoppia a ridere e sta benone.",
     "{A} trema: la cantante intona piano una canzone d'amore, e il coraggio torna alla seconda strofa."
    ],
    "scappa": [
     "La cantante vede {A} tremare invece di applaudire, si offende da matti e lascia la villa."
    ],
    "ferito": [
     "La cantante fa fare a {A} i vocalizzi contro la fifa: ora ogni frase esce cantata in falsetto."
    ],
    "male": [
     "La cantante attacca una ninna nanna di due ore: {A} dorme come un sasso e perde l'alba."
    ]
   }
  },
  "Mummia Simpatica": {
   "tag": "",
   "passi": {
    "ok": [
     "La mummia sale in soffitta, inciampa nelle bende e impacchetta chi camminava. {A} mette il fiocco.",
     "Passi di sopra: la mummia presta una benda al fantasma e giocano a mosca cieca, in silenzio. {A} si rilassa."
    ],
    "scappa": [
     "La mummia trova in soffitta un baule di bende di seta, se ne innamora e va a sfilare. Ciao, {A}."
    ],
    "ferito": [
     "La mummia scende dalla soffitta e si srotola sopra {A}: ne resta un bel pezzo di benda in testa."
    ],
    "male": [
     "Passi in soffitta: la mummia avvolge {A} in tante bende, troppe. Il gomitolo rotola giù per il viale."
    ]
   },
   "fifa": {
    "ok": [
     "La mummia mostra a {A} come si fa la faccia paurosa: le esce così buffa che la fifa si scioglie.",
     "La mummia avvolge {A} in una benda morbida come un plaid: i denti smettono subito di battere."
    ],
    "scappa": [
     "La mummia fa «buuu» per scherzo, {A} trema ancora di più: ci resta malissimo e torna nel suo sarcofago."
    ],
    "ferito": [
     "La mummia fa il nodo calmante intorno a {A}: la fifa va via, ma si cammina a saltelli."
    ],
    "male": [
     "La mummia insegna a {A} il pisolino di tremila anni. Per stavolta finisce a mezzogiorno."
    ]
   }
  },
  "Agente Segreto": {
   "tag": "",
   "passi": {
    "ok": [
     "L'agente segreto nasconde un microfono in soffitta: è un ghiro che russa camminando. {A} tira il fiato.",
     "L'agente segreto fotografa il fantasma della soffitta senza lenzuolo: silenzio in cambio della foto. {A} ride."
    ],
    "scappa": [
     "In soffitta squilla un vecchio telefono: è per l'agente segreto. Dice «ricevuto» e {A} non lo vede mai più."
    ],
    "ferito": [
     "Passi in soffitta: l'agente segreto lancia il fumogeno, ma al chiuso: {A} tossisce fino a domani."
    ],
    "male": [
     "Passi in soffitta: «Ci hanno scoperti!», sussurra l'agente segreto. {A} salta in macchina: direzione casa."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: l'agente segreto presta gli occhiali scuri e un nome in codice. «Lince» non ha paura di niente.",
     "{A} trema: l'agente offre una penna che fa bolle di sapone. Chi trema davanti a una bolla?"
    ],
    "scappa": [
     "L'agente segreto vede {A} tremare: «Attiriamo l'attenzione». Si cala dalla finestra e sparisce."
    ],
    "ferito": [
     "L'agente sottopone {A} al corso antipaura in trenta secondi: passa la fifa, resta un tic all'occhio."
    ],
    "male": [
     "{A} ha paura, e l'agente segreto attiva la protezione: nome falso, baffi finti e albergo in un'altra città."
    ]
   }
  },
  "Fabbro del Paese": {
   "tag": "r",
   "passi": {
    "ok": [
     "Catene di sopra: il fabbro sale con le tenaglie, libera un fantasma impigliato e {A} sente un grazie.",
     "Il fabbro sente sbattere in soffitta: era una persiana rotta. Due martellate e {A} ha il suo silenzio."
    ],
    "scappa": [
     "Il fabbro sale, vede trecento anni di catene arrugginite e se le porta in officina: per {A} non ha più tempo."
    ],
    "ferito": [
     "Passi in soffitta: il fabbro martella la botola per farli smettere, e a {A} resta il «den den» nelle orecchie."
    ],
    "male": [
     "Il fabbro sente i passi, smonta il portone e porta {A} fuori: «La riparazione si fa domani». ¦ Forse."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il fabbro divide il panino al salame e racconta di una serratura testarda. Al terzo morso passa.",
     "Il fabbro forgia un ferro di cavallo portafortuna, lo infila in tasca a {A} e le spalle si raddrizzano."
    ],
    "scappa": [
     "A forza di sentire {A} tremare, il fabbro si ricorda di aver lasciato l'officina aperta e fila via."
    ],
    "ferito": [
     "Il fabbro fa coraggio a {A} con una pacca pesante come un'incudine: resta una camminata da pinguino."
    ],
    "male": [
     "«Ti serve aria», dice il fabbro a {A}, apre il cancello col grimaldello e offre un passaggio a casa."
    ]
   }
  },
  "Gufo Sapiente": {
   "tag": "",
   "passi": {
    "ok": [
     "Il gufo vola in soffitta, inforca gli occhiali e certifica a {A}: «Ghiro in zoccoli, niente panico».",
     "Il gufo spiega lassù le buone maniere per un'ora: chi pesta fugge a letto e {A} si gode la scena."
    ],
    "scappa": [
     "Il gufo trova lassù un'enciclopedia di trenta volumi e non scende più: {A} rimane senza gufo."
    ],
    "ferito": [
     "Il gufo scende dalla soffitta con un libro di mille pagine: gli scappa proprio sopra {A}. Bernoccolo colto."
    ],
    "male": [
     "Passi in soffitta: «I miei libri dicono di scappare», dice il gufo. {A} non discute con chi ha studiato."
    ]
   },
   "fifa": {
    "ok": [
     "Il gufo spiega a {A} che il fantasma è solo un lenzuolo con le tasche: la paura si sgonfia.",
     "Il gufo gira la testa di 360 gradi per {A}: tanto buffo che ci si dimentica di tremare."
    ],
    "scappa": [
     "Il gufo, stufo di spiegare a {A} che i fantasmi non mordono, vola in biblioteca e ci resta."
    ],
    "ferito": [
     "Il gufo ripete la lezione antipaura tante volte che a {A} resta il vizio di dire «uh-uh»."
    ],
    "male": [
     "Il gufo legge un trattato sulla fifa: alla terza pagina {A} russa e si sveglia a sole alto."
    ]
   }
  },
  "Genio della Lampada": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il genio regala a chi cammina un paio di pantofole magiche, e {A} non sente più niente.",
     "{A} esprime il desiderio «silenzio»: il genio schiocca le dita e la soffitta si zittisce di colpo."
    ],
    "scappa": [
     "Il genio sale in soffitta e trova una lampada d'epoca con due camere e bagno: ci trasloca, e lascia {A}."
    ],
    "ferito": [
     "Il genio capisce male il desiderio e invece di zittire i passi fa spuntare a {A} due baffoni."
    ],
    "male": [
     "{A} desidera «lontano da questi passi!»: il genio esaudisce alla lettera, con un biglietto per il mare."
    ]
   },
   "fifa": {
    "ok": [
     "Il genio della lampada fa apparire a {A} una coperta riscaldata e un gelato: la paura si arrende.",
     "{A} trema: il genio, per far ridere, diventa un palloncino a forma di coniglio. E ci resta incastrato."
    ],
    "scappa": [
     "{A} trema e non sa che cosa desiderare: il genio guarda l'orologio, torna nella lampada e rotola via."
    ],
    "ferito": [
     "Il genio soffia su {A} una nuvola di coraggio allo zucchero filato: funziona, ma ora la voce è da palloncino."
    ],
    "male": [
     "{A} chiede al genio di non avere più paura: puff, ed eccoci nel letto di casa, lontano dalla villa."
    ]
   }
  },
  "Astronauta": {
   "tag": "",
   "passi": {
    "ok": [
     "L'astronauta sale col casco: il fantasma lo crede un alieno, alza le mani e a {A} scappa da ridere.",
     "Passi di sopra: l'astronauta accende lo zaino a razzo e arriva su in un secondo. Scappano tutti: {A} saluta."
    ],
    "scappa": [
     "L'astronauta vede dal lucernario la Luna, allaccia la tuta e decolla. {A} saluta col fazzoletto."
    ],
    "ferito": [
     "L'astronauta accende lo zaino a razzo verso la soffitta: a {A} resta tutta la polvere del decollo in testa."
    ],
    "male": [
     "Passi in soffitta: «Missione annullata», dice l'astronauta. Conto alla rovescia, e {A} atterra a casa."
    ]
   },
   "fifa": {
    "ok": [
     "L'astronauta offre a {A} un gelato liofilizzato: per capire che sapore ha, la fifa si distrae.",
     "{A} trema: l'astronauta spiega che da lassù la villa sembra una briciola. Anche la paura diventa piccola."
    ],
    "scappa": [
     "{A} trema, l'astronauta pensa che sia il motore del razzo che parte e corre a prenderlo."
    ],
    "ferito": [
     "L'astronauta mette a {A} il casco contro la paura: passa, resta la voce da robot."
    ],
    "male": [
     "L'astronauta insegna a {A} a galleggiare con calma: un po' troppo, dalla finestra al giardino del vicino."
    ]
   }
  },
  "Ninja": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il ninja sparisce, riappare e consegna a {A} le ciabatte del colpevole.",
     "Il ninja trova un fantasma che fa ginnastica in soffitta e gli porge due calzini. {A} non sente più niente."
    ],
    "scappa": [
     "Il ninja sale, trova un passaggio segreto che porta in Giappone e ci si infila. {A} aspetta invano."
    ],
    "ferito": [
     "Passi in soffitta: il ninja scende dal soffitto senza avvisare, a un palmo da {A}, e parte un tic al naso."
    ],
    "male": [
     "Il ninja sente i passi, lancia il fumogeno e fugge con {A} sottobraccio: la nebbia si dirada a casa."
    ]
   },
   "fifa": {
    "ok": [
     "Il ninja piega per {A} un origami a forma di fantasmino fifone: torna subito il sorriso.",
     "Il ninja prepara a {A} un tè verde bollente senza fare un suono: al terzo sorso le mani sono ferme."
    ],
    "scappa": [
     "Il ninja non sopporta il rumore dei denti di {A} mentre si allena: svanisce e non riappare più."
    ],
    "ferito": [
     "Il ninja preme un punto segreto sul collo di {A} contro la paura: ora la testa resta storta."
    ],
    "male": [
     "Il ninja tocca {A} sul punto segreto della calma: funziona troppo bene, e si russa fino a mezzogiorno."
    ]
   }
  },
  "Fata Madrina": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la fata madrina cambia gli scarponi del fantasma in babbucce, e {A} si può addormentare.",
     "Di sopra si trascina un baule: la fata madrina lo fa diventare una zucca, e {A} sente solo un tonfo morbido."
    ],
    "scappa": [
     "Passi in soffitta: la fata trova un fantasma senza vestito per il ballo, e a {A} dice «Prima i casi gravi»."
    ],
    "ferito": [
     "La fata lancia la magia contro i passi, ma sbaglia mira: {A} si ritrova con due orecchie da topolino."
    ],
    "male": [
     "Passi di sopra: la fata fa apparire una carrozza e ci mette {A}. A mezzanotte torna zucca, ma ormai è a casa."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la fata madrina agita la bacchetta e il pigiama diventa un mantello da eroe. Coraggio a mille.",
     "A {A} battono i denti: la fata canta «bibidi-bu» e al posto della paura compare una cioccolata calda."
    ],
    "scappa": [
     "La fata vede {A} tremare, scopre che ha finito la polvere magica e torna al negozio delle fate."
    ],
    "ferito": [
     "Per scacciare la paura la fata tocca {A} con la bacchetta: calma totale, ma ora ha il naso che brilla."
    ],
    "male": [
     "La fata vede tanta paura e promette sogni d'oro: un colpo di bacchetta, {A} dorme fino a mezzogiorno."
    ]
   }
  },
  "Re dei Fantasmi": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi in soffitta: «Sono il vostro re!», grida il re dei fantasmi. {A} sente un inchino, e poi silenzio.",
     "Passi in soffitta: il re dei fantasmi vieta gli zoccoli per legge. {A} firma come testimone."
    ],
    "scappa": [
     "Passi in soffitta: c'è una rivolta di lenzuoli, e il re deve restare lassù a trattare. {A} perde la corte."
    ],
    "ferito": [
     "Passi in soffitta: il re fa la voce del tuono, ma accanto a {A}. Orecchie che ronzano come un frigo."
    ],
    "male": [
     "Passi in soffitta: comincia il ballo di corte, e il re invita {A}. Un valzer, un altro, ed eccoli in giardino."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il re dei fantasmi consegna una corona di carta da «capo coraggioso», e la paura passa.",
     "A {A} battono i denti: il re fa sfilare i suoi lenzuoli in mutande a pois, e nessuno ha più paura."
    ],
    "scappa": [
     "{A} trema: «Ma allora faccio paura davvero!», dice il re, commosso. E corre a raccontarlo al castello."
    ],
    "ferito": [
     "Il re dei fantasmi tocca {A} con lo scettro gelato per dare coraggio: paura sparita, spalla ibernata."
    ],
    "male": [
     "Il re offre il trono per riposare: è così comodo che {A} si addormenta e riapre gli occhi a mezzogiorno."
    ]
   }
  },
  "Inventore Geniale": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: l'inventore mette le molle alle scale, e il fantasma rimbalza via, lontano da {A}.",
     "Passi in soffitta: l'inventore inventa il silenziatore per pantofole, e {A} non sente più niente."
    ],
    "scappa": [
     "Passi in soffitta: l'inventore vede fantasmi che volano senza motore e resta a studiarli. {A} aspetta."
    ],
    "ferito": [
     "Per spiare la soffitta l'inventore monta un periscopio a manovella che pesca {A} per il colletto. Strappo!"
    ],
    "male": [
     "Passi di sopra: l'inventore accende il suo razzo antipaura, che parte con {A} e atterra nel paese vicino."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: l'inventore accende la macchina delle carezze, tre piumini e un ventaglio. La paura passa.",
     "A {A} tremano le gambe: l'inventore ci attacca una dinamo e ricarica il telefono. Risate, e batteria al cento."
    ],
    "scappa": [
     "L'inventore decide di brevettare il tremolio di {A} e corre di notte all'ufficio brevetti."
    ],
    "ferito": [
     "{A} trema: l'inventore prova il casco antipaura. Funziona, ma i capelli adesso sono molle."
    ],
    "male": [
     "L'inventore monta un letto che culla da solo e lo collauda su {A}: si sveglia a mezzogiorno."
    ]
   }
  },
  "Capitano di Lungo Corso": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il capitano guarda col cannocchiale: «Ghiro in zoccoli, a dritta!». {A} torna a respirare.",
     "Passi di sopra: «Silenzio sul ponte!», tuona il capitano. Il fantasma obbedisce, e {A} si mette sull'attenti."
    ],
    "scappa": [
     "Passi in soffitta: il capitano trova un veliero in bottiglia e salpa. {A} sventola il fazzoletto."
    ],
    "ferito": [
     "Passi in soffitta: il capitano lancia una corda e prende {A}. Nodo da marinaio: ci vuole un'ora."
    ],
    "male": [
     "Passi in soffitta: «Si abbandona la nave!», ordina il capitano. {A} esegue: scialuppa, stagno, casa."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il capitano racconta la tempesta dei cento metri, e al confronto la villa è una bacinella.",
     "A {A} battono i denti: il capitano offre una coperta di lana da marinaio e una canzone, e il freddo passa."
    ],
    "scappa": [
     "{A} trema: il capitano pensa al mare mosso, e corre a mettere in salvo la barca."
    ],
    "ferito": [
     "Il capitano dà una pacca da marinaio a {A} per scacciare la paura: ora c'è il singhiozzo."
    ],
    "male": [
     "Il capitano culla l'amaca come in mare aperto: {A} dorme con il rollio fino a mezzogiorno."
    ]
   }
  },
  "Gorilla Gentile": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il gorilla sale, offre una banana al fantasma che pesta e torna da {A} senza rumori.",
     "Catene di sopra: il gorilla gentile le annoda a fiocco, e il fantasma ringrazia. Torna il silenzio per {A}."
    ],
    "scappa": [
     "Passi in soffitta: il gorilla trova un casco di banane di gomma e cerca di capire. {A} non lo vede più."
    ],
    "ferito": [
     "Il gorilla scende dalla soffitta e per la gioia dà a {A} una pacca da un quintale: schiena a fisarmonica."
    ],
    "male": [
     "Passi in soffitta: il gorilla ha paura, si carica {A} in spalla e corre a casa. Sua. ¦ Lo zoo."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il gorilla gentile apre le braccia pelose e fa da poltrona. La paura non ci entra.",
     "A {A} si drizzano i peli: il gorilla li pettina uno a uno, con pazienza, finché arriva il buonumore."
    ],
    "scappa": [
     "Il gorilla vede {A} tremare, prova a consolare battendosi il petto, si spaventa da solo e scappa nel bosco."
    ],
    "ferito": [
     "{A} trema: il gorilla consola spulciando la testa, con cura. Capelli in cento ciuffi."
    ],
    "male": [
     "Il gorilla canta una ninna nanna di pancia: rimbomba così dolce che {A} dorme fino a mezzogiorno."
    ]
   }
  },
  "Principessa Spericolata": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi in soffitta: la principessa sale sul corrimano al contrario. Era un topo che balla: {A} chiede il bis.",
     "Passi in soffitta: la principessa lancia la scarpetta nella botola. {A} sente un «Ahi», e poi silenzio."
    ],
    "scappa": [
     "Passi in soffitta: c'è un drago di stoffa, e la principessa ci vola via. {A} tiene la scarpetta per ricordo."
    ],
    "ferito": [
     "La principessa si lancia dalla botola col mantello e atterra in braccio a {A}: schiena a fisarmonica."
    ],
    "male": [
     "Passi in soffitta: «Fuga in carrozza!», grida la principessa, e guida lei. {A} apre gli occhi in paese."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la principessa propone una gara di scivolate sul tappeto, e tra le risate la paura è finita.",
     "A {A} tremano le mani: la principessa spiega come si sfida un drago a braccio di ferro, e passa il tremore."
    ],
    "scappa": [
     "{A} trema: la principessa si annoia a stare ferma, vede un muro altissimo e lo scala. Resta la scarpetta."
    ],
    "ferito": [
     "{A} trema: la principessa insegna il salto del coraggio, giù dal divano. Coraggio sì, ginocchio no."
    ],
    "male": [
     "{A} trema: la principessa dice «Aria fresca!» e propone una corsa fino al suo castello. ¦ Colazione inclusa."
    ]
   }
  },
  "Fenice da Salotto": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la fenice sale tutta accesa e il fantasma in pantofole scappa dal tetto. {A} è in pace.",
     "Qualcuno pesta di sopra: la fenice si affaccia come un sole alla botola, e {A} non sente più un passo."
    ],
    "scappa": [
     "La fenice trova in soffitta un camino spento, si accoccola lì a fare il nido e lascia {A}."
    ],
    "ferito": [
     "Passi in soffitta: la fenice corre a vedere e sfiora {A} con la coda: profumo di toast fino all'alba."
    ],
    "male": [
     "Passi di sopra: la fenice si spaventa, prende {A} per il pigiama e vola fino al balcone di casa sua."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la fenice si posa sulle ginocchia calda come un termosifone, e il tremolio si spegne.",
     "A {A} battono i denti: la fenice va in cenere, rinasce e fa l'inchino. Davanti a questo, la paura passa."
    ],
    "scappa": [
     "{A} trema e la fenice, agitata, va in cenere: al posto suo nasce un pulcino che torna dalla mamma."
    ],
    "ferito": [
     "{A} trema: la fenice scalda, poi scalda troppo. Paura passata, pigiama con l'oblò sulla schiena."
    ],
    "male": [
     "La fenice si accoccola in braccio a {A} e fa le fusa di brace: un calduccio da russare fino a mezzogiorno."
    ]
   }
  },
  "Illusionista col Coniglio": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: l'illusionista mette il rumore nel cappello e chiude. {A} ci appoggia l'orecchio: bussa.",
     "Passi di sopra: l'illusionista manda su il coniglio, che torna con una pantofola. Il fantasma la chiede a {A}."
    ],
    "scappa": [
     "Passi in soffitta: l'illusionista si chiude nell'armadio magico, puff. {A} apre: c'è solo il coniglio."
    ],
    "ferito": [
     "Passi in soffitta: l'illusionista lancia le carte per la paura. Una resta nel naso di {A}: sette di fiori."
    ],
    "male": [
     "Passi di sopra: l'illusionista chiude {A} nella cassa magica, fa «puff» e la cassa si riapre a casa sua."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: l'illusionista tira fuori un coniglio dalla manica, e tra le risate la paura vola via.",
     "A {A} tremano le ginocchia: l'illusionista fa sbucare fiori di stoffa dal pigiama, e si torna a ridere."
    ],
    "scappa": [
     "{A} trema: l'illusionista fa sparire il coniglio, poi sé stesso. Il trucco è riuscito troppo bene."
    ],
    "ferito": [
     "L'illusionista ipnotizza {A} contro la paura: basta brividi, ma a ogni «abracadabra» parte un saltello."
    ],
    "male": [
     "Il pendolo ipnotico dell'illusionista va avanti e indietro: {A} dorme fino a mezzogiorno."
    ]
   }
  },
  "Cowboy": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi in soffitta: il cowboy lancia il lazo nella botola e tira giù un fantasma in pantofole. {A} è in salvo.",
     "Passi in soffitta: il cowboy fischia, e il fantasma arriva al trotto. {A} gli dà uno zuccherino."
    ],
    "scappa": [
     "Passi in soffitta: erano zoccoli. Il cowboy trova un cavallo fantasma, e {A} li vede partire al galoppo."
    ],
    "ferito": [
     "Il cowboy lancia il lazo verso i passi e prende al volo le caviglie di {A}: un bel capitombolo."
    ],
    "male": [
     "Passi di sopra: il cowboy grida «Tutti al ranch!», carica {A} sul pony e non si ferma prima del paese."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il cowboy suona l'armonica vicino al camino, e la paura se ne va a ritmo di saloon.",
     "A {A} tremano le mani: il cowboy insegna a far girare il lazo, e a furia di giri torna il coraggio."
    ],
    "scappa": [
     "Il cowboy vede {A} tremare, si ricorda del cavallo in doppia fila e sparisce col cappello in mano."
    ],
    "ferito": [
     "Per dare coraggio a {A} il cowboy grida «Yee-haw!» a un centimetro: orecchio che fischia."
    ],
    "male": [
     "Il cowboy consola {A} con storie di mandrie da contare, una a una: alla mucca trecento si dorme fino a tardi."
    ]
   }
  },
  "Dottoressa della Paura": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la dottoressa visita il fantasma, «Dica trentatré», e lo mette a letto. {A} può respirare.",
     "Passi in soffitta: la dottoressa prescrive babbucce di lana, tre al giorno. {A} non sente più un passo."
    ],
    "scappa": [
     "La dottoressa trova in soffitta un fantasma col raffreddore e resta a curarlo fino a primavera, senza {A}."
    ],
    "ferito": [
     "Passi in soffitta: la dottoressa corre su con la borsa, che pesa, e {A} era sulla traiettoria del gomito."
    ],
    "male": [
     "Passi in soffitta: «Troppa paura», dice la dottoressa, e ricovera {A} sul divano. Di casa sua, col brodo."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la dottoressa ascolta, sorride e prescrive due risate e una cioccolata. Funziona subito.",
     "{A} trema: la dottoressa mostra i raggi X di un fantasma. Non c'è niente, solo un panino. Paura passata."
    ],
    "scappa": [
     "La dottoressa visita {A}, scopre che la paura è contagiosa e scappa a casa col camice."
    ],
    "ferito": [
     "{A} trema: la dottoressa fa una puntura di coraggio. Funziona, ma per un'ora non ci si siede."
    ],
    "male": [
     "La dottoressa prescrive a {A} riposo assoluto a letto, e il letto è quello di casa sua. ¦ Ricetta firmata."
    ]
   }
  },
  "Cane da Slitta": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il cane da slitta sale a tutta corsa, e il fantasma si arrende. {A} non sente più rumori.",
     "Passi in soffitta: il cane ulula come al Polo, e il fantasma chiede scusa a {A} per il rumore."
    ],
    "scappa": [
     "Passi in soffitta: il cane trova una vecchia slitta, ci si attacca da solo e parte. {A} resta a terra."
    ],
    "ferito": [
     "Passi in soffitta: il cane corre a vedere, e {A} è al guinzaglio: tutti i gradini, col sedere."
    ],
    "male": [
     "Passi in soffitta: il cane scappa verso nord, trainando {A}. Il Polo è lontano, il cancello no."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il cane da slitta si arrotola sui piedi come una stufa di pelliccia e passa ogni brivido.",
     "A {A} battono i denti: il cane scodinzola così forte che fa vento, e la paura vola via."
    ],
    "scappa": [
     "Il cane sente tremare {A}, pensa che sia inverno vero e corre a cercare la sua squadra al Polo."
    ],
    "ferito": [
     "{A} trema: il cane salta in braccio per consolare. Trenta chili: schiena a punto interrogativo."
    ],
    "male": [
     "Il cane si sdraia su {A} per scaldare: trenta chili di pelo, non si muove nessuno fino all'ora di pranzo."
    ]
   }
  },
  "Leone Vegetariano": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi in soffitta: il leone ruggisce all'alito di carota, e il fantasma si scusa. {A} apre la finestra.",
     "Passi in soffitta: il leone va a vedere e torna con un cavolo. Rotolava lui: {A} lo mette in frigo."
    ],
    "scappa": [
     "Il leone trova in soffitta un orto di zucchine selvatiche e ci si accampa: {A} resta di sotto."
    ],
    "ferito": [
     "Passi in soffitta: il leone scappa giù e la criniera passa su {A}. Capelli in piedi, elettrici."
    ],
    "male": [
     "Passi in soffitta: il leone ha paura e scappa dai vicini, con {A} in bocca. Delicatissimo, è vegetariano."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il leone offre metà della sua lattuga, e gli costa molto. Viene da ridere, e la paura passa.",
     "A {A} tremano le gambe: il leone si accuccia e fa le fusa da gigante, come una lavatrice. Che calma."
    ],
    "scappa": [
     "{A} trema: il leone pensa che sia fame e va a cercare cavoli. Nell'orto del vicino. ¦ Ci vive ancora."
    ],
    "ferito": [
     "Il leone lecca la faccia di {A} per consolare: lingua grattugiante, naso rosso come un pomodoro."
    ],
    "male": [
     "Il leone si sdraia sul tappeto e fa da materasso: {A} affonda nella criniera fino a mezzogiorno."
    ]
   }
  },
  "Folletto della Casa": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il folletto ruba una scarpa al fantasma, che saltella su un piede solo. {A} se la ride.",
     "Passi in soffitta: il folletto sale dal buco segreto e sgrida il fantasma. {A} sente solo «Scusi, scusi»."
    ],
    "scappa": [
     "Passi in soffitta: il folletto ci trova tutti i calzini spaiati del mondo, e da {A} non scende più."
    ],
    "ferito": [
     "Passi in soffitta: il folletto, per scherzo, annoda i lacci di {A}. Capitombolo sul tappeto."
    ],
    "male": [
     "Passi di sopra: il folletto apre il passaggio segreto, ci spinge {A} e si sbuca nell'orto, fuori dalla villa."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il folletto di casa porta latte e miele dalla sua dispensa segreta, e il tremore si scioglie.",
     "A {A} tremano le ginocchia: il folletto fa il solletico sotto i piedi finché la paura si arrende."
    ],
    "scappa": [
     "{A} trema: il folletto si spaventa più di tutti e va a vivere dentro il forno. Porta chiusa."
    ],
    "ferito": [
     "Il folletto cura la paura annodando i capelli di {A} in treccine: calma perfetta, testa da nido."
    ],
    "male": [
     "Il folletto versa nel latte di {A} la sua polvere del sonno: un solo sorso e si dorme fino al pranzo."
    ]
   }
  },
  "Archeologa": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: l'archeologa sale col pennellino: «Ghiro, primo secolo». E {A} si calma.",
     "Passi di sopra: l'archeologa dice al fantasma quanti anni ha, precisi. Lui si offende, e {A} sente la porta."
    ],
    "scappa": [
     "L'archeologa trova in soffitta un reperto di trecento anni e si chiude a studiarlo, senza {A}."
    ],
    "ferito": [
     "Passi in soffitta: l'archeologa scava nel soffitto per capire. {A} era sotto: reperto sulla testa."
    ],
    "male": [
     "Passi in soffitta: «Troppo antico, serve il museo», dice l'archeologa. Jeep, museo, e {A} tiene la lampada."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: l'archeologa racconta di un faraone che aveva paura delle papere. Si ride, e passa.",
     "A {A} battono i denti: l'archeologa porge un amuleto di argilla a forma di gatto, e torna il coraggio."
    ],
    "scappa": [
     "L'archeologa vede {A} tremare, preferisce reperti che stiano fermi e torna al suo scavo."
    ],
    "ferito": [
     "{A} trema: l'archeologa spolvera la paura col pennellino, sul naso. Starnuti a raffica, ma antichi."
    ],
    "male": [
     "L'archeologa racconta tremila anni di faraoni, uno per uno: {A} dorme alla seconda dinastia, fino a tardi."
    ]
   }
  },
  "Trapezista": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la trapezista piomba dal lampadario col mantello, e il fantasma scappa da {A} e da lei.",
     "Passi in soffitta: la trapezista prende al volo il fantasma e lo lancia sul tetto. {A} dà il voto: dieci."
    ],
    "scappa": [
     "La trapezista sale sul tetto, vede il tendone del circo in paese e ci torna con un salto: {A} resta."
    ],
    "ferito": [
     "Passi in soffitta: la trapezista usa {A} come trampolino per arrivare alla botola. Collo un po' più corto."
    ],
    "male": [
     "Passi di sopra: la trapezista prende {A} per le caviglie e volteggia fuori dalla finestra fino al circo."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la trapezista fa la capriola sul lampadario e chiude in spaccata. Si dimentica la paura.",
     "A {A} battono i denti: la trapezista dondola sulla trave e saluta con un piede. Coraggio tornato."
    ],
    "scappa": [
     "La trapezista vede le mani di {A} tremare, capisce che non sarà mai un portatore e lascia la villa."
    ],
    "ferito": [
     "{A} trema: la trapezista propone un giro sull'altalena, triplo salto. Paura passata, pancia sottosopra."
    ],
    "male": [
     "La trapezista insegna a {A} a dondolare nell'amaca del numero: avanti, indietro, e si dorme fino a tardi."
    ]
   }
  },
  "Unicorno": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi di sopra: l'unicorno accende il corno, e si vede un fantasma col pigiama a cuori. {A} non dice niente.",
     "Passi in soffitta: l'unicorno infila il corno nella botola, e lassù qualcuno fa «Ahi». {A} non sente altro."
    ],
    "scappa": [
     "Passi in soffitta: dal lucernario si vede un arcobaleno, di notte. L'unicorno ci sale, e {A} resta a guardare."
    ],
    "ferito": [
     "Passi in soffitta: l'unicorno si gira di scatto col corno. Il pigiama di {A} ora ha la presa d'aria."
    ],
    "male": [
     "Passi di sopra: l'unicorno scappa con {A} in groppa, fino alla giostra del paese. Lì ha dei cugini."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: l'unicorno soffia brillantini sul naso, e uno starnuto scintillante si porta via la paura.",
     "A {A} tremano le mani: l'unicorno piega il collo e si lascia pettinare la criniera. Calma magica."
    ],
    "scappa": [
     "L'unicorno guarda {A} tremare, perde il buonumore e va a cercare un arcobaleno in un bosco lontano."
    ],
    "ferito": [
     "{A} trema: l'unicorno dà un colpetto col corno, per affetto. Coraggio tornato, puntura pure."
    ],
    "male": [
     "L'unicorno canta la ninna nanna delle nuvole: {A} russa sul tappeto fino all'ora di pranzo."
    ]
   }
  },
  "Sirena in Vasca": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la sirena canta, il fantasma si incanta e resta fermo. {A} ha i tappi, per sicurezza.",
     "Passi in soffitta: la sirena dà un colpo di coda, e il fantasma scende bagnato. {A} lo stende ad asciugare."
    ],
    "scappa": [
     "Passi in soffitta: la sirena dice che è troppo umido perfino per lei. Saluta {A} e scende per lo scarico."
    ],
    "ferito": [
     "Passi in soffitta: la sirena si gira di scatto e la coda fa l'onda. Doccia gelata per {A}, in pigiama."
    ],
    "male": [
     "Passi in soffitta: la sirena canta forte per coprirli, e {A} si addormenta fino a mezzogiorno."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la sirena in vasca canta piano tra le bolle, e le spalle si rilassano una a una.",
     "A {A} tremano le mani: la sirena presta la paperella e una spugna. Un bel pediluvio, paura sparita."
    ],
    "scappa": [
     "{A} trema, l'acqua della vasca pure: la sirena pensa a una burrasca e scivola via per lo scarico."
    ],
    "ferito": [
     "La sirena calma {A} con uno spruzzo d'acqua fredda in faccia: paura via, starnuti a raffica."
    ],
    "male": [
     "{A} trema: la sirena prepara un bagno caldo con le bolle, morbidissimo. Uscita a mezzogiorno."
    ]
   }
  },
  "Gatto Nero": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il gatto nero sale e torna con un laccio in bocca. {A} ha capito: scarpe in libera uscita.",
     "Il gatto nero sale, soffia una volta sola e le catene si zittiscono. Poi torna in braccio a {A}."
    ],
    "scappa": [
     "Il gatto nero trova in soffitta un fantasma col camino acceso: cambia casa, e {A} resta di sotto."
    ],
    "ferito": [
     "Passi in soffitta: il gatto nero si arrampica sulla schiena di {A}, che adesso cammina con la gobba anche lui."
    ],
    "male": [
     "Il gatto nero sente i passi ed esce dalla finestra: {A} lo rincorre di tetto in tetto fino a casa."
    ]
   },
   "fifa": {
    "ok": [
     "Il gatto nero impasta la pancia di {A} facendo le fusa: in un minuto i denti smettono di battere.",
     "{A} batte i denti: il gatto nero sbadiglia in faccia alla paura, si sdraia e insegna la calma."
    ],
    "scappa": [
     "Il gatto nero vuole dormire, ma le ginocchia di {A} tremano: scende e va a cercarne altre, più ferme."
    ],
    "ferito": [
     "Il gatto nero, per calmare {A}, fa la pasta sul maglione con le unghie: paura passata, pancia a pois."
    ],
    "male": [
     "Il gatto nero si addormenta su {A}: chi ha un gatto lo sa, non ci si può alzare. Fino a mezzogiorno."
    ]
   }
  },
  "Zia Chiacchierona": {
   "tag": "r",
   "passi": {
    "ok": [
     "La zia sale in soffitta e racconta al fantasma la sua operazione al dente: lui scappa e {A} ha silenzio.",
     "La zia attacca discorso con chi cammina in soffitta: dopo un'ora lui russa sfinito, e {A} pure sta meglio."
    ],
    "scappa": [
     "La zia trova in soffitta un fantasma sordo che la lascia parlare: si trasferisce lì e molla {A}."
    ],
    "ferito": [
     "La zia grida alla soffitta «SCENDI A MANGIARE!» accanto a {A}, che adesso ha un orecchio tappato."
    ],
    "male": [
     "La zia sente i passi e corre a dirlo alla sorella: porta {A} come testimone, e si chiacchiera fino a pranzo."
    ]
   },
   "fifa": {
    "ok": [
     "La zia racconta a {A} del cognato che ha paura delle galline: la risata caccia via la fifa.",
     "{A} trema: la zia offre una caramella del 1998. A furia di scollarla dai denti, la paura è passata."
    ],
    "scappa": [
     "La zia vede {A} tremare e corre a dirlo a tutto il paese, casa per casa: è ancora in giro."
    ],
    "ferito": [
     "La zia pizzica le guance di {A} contro la fifa: «Che colorito!». Restano due pomodori in faccia."
    ],
    "male": [
     "La zia racconta a {A} tutta la parentela: al terzo cugino calano le palpebre, e addio alba."
    ]
   }
  },
  "Compagno di Banco": {
   "tag": "",
   "passi": {
    "ok": [
     "Il compagno di banco sale a copiare i passi del fantasma: quello si confonde e inciampa, {A} approva.",
     "Passi in soffitta: il compagno di banco lancia su un aeroplanino. Il fantasma ci gioca seduto, e {A} esulta."
    ],
    "scappa": [
     "Il compagno sale e trova il quaderno di compiti del fantasma: resta a copiarli tutti. Ciao, {A}."
    ],
    "ferito": [
     "Il compagno tira una pallina di carta nella botola: rimbalza e si appiccica al naso di {A}."
    ],
    "male": [
     "Il compagno di banco sente i passi: «Saltiamo la notte?». {A} scavalca la finestra con lui, come a scuola."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il compagno di banco passa un bigliettino. «Hai paura? Sì, No, Forse». Scappa da ridere.",
     "Il compagno gioca con {A} a battaglia navale sul tovagliolo: tra un colpo e l'altro la fifa passa."
    ],
    "scappa": [
     "Il compagno di banco non sopporta che {A} faccia tremare il tavolo: chiede di cambiare posto e va via."
    ],
    "ferito": [
     "{A} trema: il compagno disegna sulla mano un fantasma coi baffi. La paura passa, il pennarello è indelebile."
    ],
    "male": [
     "Il compagno di banco ripete a {A} la lezione di storia: ai Fenici si dorme già, fino a mezzogiorno."
    ]
   }
  },
  "Idraulico di Notte": {
   "tag": "",
   "passi": {
    "ok": [
     "Tonfi e gocce di sopra: l'idraulico stringe un tubo e tutto tace. {A} scopre che era solo il boiler.",
     "L'idraulico sale con lo sturalavandini e stappa il fantasma incastrato nel camino: {A} sente un «grazie»."
    ],
    "scappa": [
     "L'idraulico sale, vede i tubi di trecento anni fa e resta lì a fare il preventivo per vent'anni. Addio, {A}."
    ],
    "ferito": [
     "Passi in soffitta: l'idraulico sale e svita il tubo sbagliato. La doccia fredda centra {A}, che batte i denti."
    ],
    "male": [
     "«Quel rumore è il tubo grosso!», urla l'idraulico, e trascina {A} fuori prima dell'allagamento. ¦ Mai arrivato."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: l'idraulico fa ripartire il termosifone, spento da un secolo. Col calduccio passa anche la paura.",
     "{A} trema: l'idraulico appoggia la livella sulla testa e dice «è storta di due gradi». Scappa da ridere."
    ],
    "scappa": [
     "L'idraulico sta calmando {A}, ma suona il telefono: un lavandino in lacrime. Parte, e non torna più."
    ],
    "ferito": [
     "Contro la fifa l'idraulico offre il suo caffè da cantiere: {A} smette di tremare ma ora ha il singhiozzo."
    ],
    "male": [
     "L'idraulico vede tanta paura e offre un passaggio sul furgone: {A} accetta, e a casa ci resta."
    ]
   }
  },
  "Vicino Curioso": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il vicino spia col binocolo e vede il fantasma in mutandoni. {A} non sente più un passo.",
     "Il vicino fa mille domande a chi cammina: quello scappa a letto e {A} può rilassarsi."
    ],
    "scappa": [
     "Il vicino sale, scopre trecento anni di pettegolezzi e si trasferisce lassù, lasciando {A}."
    ],
    "ferito": [
     "Il vicino spia in soffitta e grida a {A} tutto quello che vede, a un palmo: orecchie che fischiano."
    ],
    "male": [
     "Il vicino va a vedere chi cammina, torna bianco come un lenzuolo e porta via {A}. ¦ Non chiede più niente."
    ]
   },
   "fifa": {
    "ok": [
     "Per distrarre {A} il vicino spiffera i segreti del postino e della fornaia: la fifa non ha più spazio.",
     "«Il fantasma dorme con l'orsacchiotto», rivela il vicino a {A}: e chi ha più paura?"
    ],
    "scappa": [
     "Il vicino nota il tremolio di {A}, vuole raccontarlo a tutto il paese e corre via a citofonare."
    ],
    "ferito": [
     "Il vicino fa mille domande a {A} per distrarre la paura: adesso ogni risposta comincia con «giuro»."
    ],
    "male": [
     "Il vicino racconta a {A} i fatti di tutto il palazzo: al terzo piano si dorme già, fino a mezzogiorno."
    ]
   }
  },
  "Pizzaiolo": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il pizzaiolo grida «Chi ha ordinato?». Il fantasma paga, mangia, e {A} ha il silenzio.",
     "Il pizzaiolo lancia l'impasto nella botola: copre chi cammina come una coperta e {A} non sente più niente."
    ],
    "scappa": [
     "Il pizzaiolo sale, scopre un forno a legna di trecento anni fa e apre pizzeria in soffitta. Ciao, {A}."
    ],
    "ferito": [
     "Il pizzaiolo scuote il sacco di farina sulla botola: a {A} viene una testa bianca da panettiere."
    ],
    "male": [
     "Passi di sopra: il pizzaiolo ricorda una consegna urgente. {A} sale sul motorino a reggere le pizze, e addio."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il pizzaiolo sforna una margherita a forma di cuore. Con la fetta in mano non trema più niente.",
     "Il pizzaiolo mette a {A} una palla d'impasto da lavorare: a forza di pugnetti la fifa si sgonfia."
    ],
    "scappa": [
     "Il pizzaiolo si accorge che ha la pasta a lievitare a casa: lascia {A} alla sua fifa e corre."
    ],
    "ferito": [
     "Il pizzaiolo dà a {A} una pizza piccantissima contro la paura: passa, ma escono nuvolette dalle orecchie."
    ],
    "male": [
     "Il pizzaiolo cura la fifa di {A} con tre pizze giganti: con quella pancia si russa fino a mezzogiorno."
    ]
   }
  },
  "Elettricista": {
   "tag": "",
   "passi": {
    "ok": [
     "L'elettricista sale con la pinza e stacca la corrente al giradischi del fantasma: {A} si gode la quiete.",
     "L'elettricista accende in soffitta un faretto da stadio: chi cammina si copre gli occhi e {A} esulta."
    ],
    "scappa": [
     "L'elettricista trova in soffitta un impianto di cent'anni fa: comincia a rifarlo tutto, e lascia {A}."
    ],
    "ferito": [
     "Passi in soffitta: l'elettricista collega il filo sbagliato, scintilla, e a {A} si drizzano i capelli."
    ],
    "male": [
     "Passi in soffitta: «Impianto fuori norma!», dice l'elettricista. Porta fuori {A} e mette il cartello."
    ]
   },
   "fifa": {
    "ok": [
     "L'elettricista accende una fila di lucine di Natale attorno a {A}: con quelle accese la fifa non esiste.",
     "{A} trema: l'elettricista lega un campanellino al polso. Fa «drin» a ogni brivido, e scappa da ridere."
    ],
    "scappa": [
     "L'elettricista riceve una chiamata per un frigo in panne pieno di gelati: lascia {A} e corre."
    ],
    "ferito": [
     "L'elettricista strofina un palloncino per far ridere {A}: paura passata, capelli attaccati al soffitto."
    ],
    "male": [
     "L'elettricista spegne tutto per calmare {A}: nel buio silenzioso si ronfa fino a tardi."
    ]
   }
  },
  "Postino": {
   "tag": "",
   "passi": {
    "ok": [
     "Di sopra si cammina: il postino consegna una raccomandata alla botola. Chi c'è la legge e tace. {A} respira.",
     "Il postino sale e trova due scarpe che camminano da sole: le affranca e le spedisce. {A} non le sente più."
    ],
    "scappa": [
     "Il postino sale e trova trecento anni di posta mai consegnata: parte a smistarla e abbandona {A}."
    ],
    "ferito": [
     "Passi in soffitta: il postino apre la botola e cade un sacco di cartoline, tutto in testa a {A}. Bernoccolo."
    ],
    "male": [
     "Il postino sente i passi, butta la borsa, carica {A} sulla bici e pedala fino a casa: «Consegnato, firmi qui»."
    ]
   },
   "fifa": {
    "ok": [
     "Per la fifa di {A} il postino legge cartoline dal mare piene di scottature: scappa da ridere.",
     "Il postino pesca dalla borsa una lettera per {A}: è della zia e dice «forza!». La fifa passa."
    ],
    "scappa": [
     "Il postino ha troppa posta per badare alla fifa di {A}: timbra «coraggio» e riparte in bici."
    ],
    "ferito": [
     "Per tirare su {A} il postino suona due volte il campanello della bici: resta un sobbalzo fisso."
    ],
    "male": [
     "Il postino mette un francobollo in fronte a {A}: «Troppa paura, torna al mittente». Consegna a casa."
    ]
   }
  },
  "Barista Insonne": {
   "tag": "",
   "passi": {
    "ok": [
     "Il barista sale col vassoio e serve un cappuccino al fantasma che pesta: {A} si gode la quiete.",
     "Il barista grida «Ultimo giro!» in soffitta e i passi filano a letto. {A} brinda con la spuma."
    ],
    "scappa": [
     "In soffitta c'è un vecchio bancone: il barista apre un bar per fantasmi, e per {A} non ha più un minuto."
    ],
    "ferito": [
     "Passi in soffitta: il barista scivola dalla scala col vassoio e la schiuma finisce tutta in testa a {A}."
    ],
    "male": [
     "Passi in soffitta: «Si chiude!», dice il barista. Alza le sedie sui tavoli e porta {A} a casa col furgone."
    ]
   },
   "fifa": {
    "ok": [
     "Il barista prepara a {A} una camomilla col miele e disegna un cuoricino sopra: la calma arriva al volo.",
     "Il barista racconta a {A} le figuracce dei suoi clienti: la fifa se ne va ridendo."
    ],
    "scappa": [
     "{A} trema e rovescia tre cappuccini: il barista guarda il pavimento, sospira e torna al suo bar."
    ],
    "ferito": [
     "Il barista dà a {A} un caffè triplo per il coraggio: niente più fifa, ma adesso un tic alle palpebre."
    ],
    "male": [
     "Il barista prepara a {A} una camomilla con sei bustine. ¦ Bastava una. È mezzogiorno."
    ]
   }
  },
  "Dj del Paese": {
   "tag": "r",
   "passi": {
    "ok": [
     "Il dj sale con le casse e mette il liscio: chi pesta di sopra balla in punta di piedi e {A} batte il tempo.",
     "Il dj registra i passi della soffitta e ne fa una canzone: il fantasma chiede i diritti e se ne va. {A} balla."
    ],
    "scappa": [
     "In soffitta c'è una festa di fantasmi senza musica: il dj sale coi dischi, e {A} non lo vede più."
    ],
    "ferito": [
     "Il dj lancia il colpo di clacson da discoteca verso la soffitta: a {A} le orecchie fanno «tuuu»."
    ],
    "male": [
     "Il dj trova i passi fuori tempo e se ne va al bar a suonare sul serio: {A} carica le casse e sale sul furgone."
    ]
   },
   "fifa": {
    "ok": [
     "Il dj fa ballare a {A} il ballo del qua qua: con le ali in movimento non si può tremare.",
     "{A} trema: il dj mette la canzone del saggio dell'asilo. Tra la vergogna e la paura vince la vergogna."
    ],
    "scappa": [
     "Il dj ha un matrimonio alle due di notte: guarda {A} tremare, raccoglie il mixer e se ne va."
    ],
    "ferito": [
     "Il dj alza il volume contro la fifa: la paura se ne va, ma {A} continua a dondolare a tempo."
    ],
    "male": [
     "Il dj mette il rumore delle onde: {A} si crede in spiaggia, russa sul divano e l'alba chi la vede."
    ]
   }
  },
  "Veterinaria": {
   "tag": "",
   "passi": {
    "ok": [
     "La veterinaria sale e visita chi cammina: era un gatto con una scarpa infilata in testa. {A} si rilassa.",
     "La veterinaria dà un biscotto a chi cammina in soffitta: era il cane fantasma. Si accuccia, e {A} sta in pace."
    ],
    "scappa": [
     "La veterinaria trova in soffitta una nidiata di pipistrellini orfani: li adotta e va via da {A}."
    ],
    "ferito": [
     "La veterinaria va in soffitta e le si apre il sacco dei croccantini: ne piovono mille in testa a {A}."
    ],
    "male": [
     "Passi in soffitta: «Sono pulci fantasma», dice la veterinaria. {A} corre a casa a fare il bagno, e ci resta."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la veterinaria fa due grattini dietro le orecchie. Coi cani funziona sempre, e pure qui.",
     "La veterinaria spiega a {A} che i cani hanno paura dei tuoni e li coccola: a sentirlo passa la fifa."
    ],
    "scappa": [
     "La veterinaria ha un'urgenza per una gallina col raffreddore: prende la borsa e lascia {A}."
    ],
    "ferito": [
     "La veterinaria offre a {A} il rimedio per cani agitati: la fifa passa, resta un abbaio ogni tanto."
    ],
    "male": [
     "La veterinaria mette a {A} la copertina dei cuccioli: ci si acciambella, e la sveglia è a mezzogiorno."
    ]
   }
  },
  "Pappagallo Parlante": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi in soffitta: il pappagallo rifà la voce del padrone di casa, «A nanna!», e {A} li sente correre a letto.",
     "Il pappagallo vola di sopra e riferisce a {A}: «È solo un ghiro in zoccoli!». Caso chiuso."
    ],
    "scappa": [
     "Il pappagallo vola in soffitta, trova un fantasma pirata che gli offre la spalla e lascia {A} per sempre."
    ],
    "ferito": [
     "Dalla soffitta il pappagallo strilla «CRAAA!» nell'orecchio di {A}: parte un tic all'occhio."
    ],
    "male": [
     "Il pappagallo ripete i passi a tutto volume, tum tum tum, finché {A} va a dormire dalla vicina."
    ]
   },
   "fifa": {
    "ok": [
     "Il pappagallo imita i denti di {A} che battono: a sentirli così scappa da ridere.",
     "Il pappagallo strofina la testolina sulla guancia di {A} e ripete «Che grande!»: la fifa se ne va."
    ],
    "scappa": [
     "Per calmare {A} il pappagallo canta: nessuno ascolta, si offende e vola dalla finestra."
    ],
    "ferito": [
     "Il pappagallo ripete ogni «ho paura» di {A} venti volte, e a forza di zittirlo resta la voce roca."
    ],
    "male": [
     "Il pappagallo grida «Tutti a casa!» con la voce della mamma di {A}: obbedienza immediata, e addio villa."
    ]
   }
  },
  "Suocera": {
   "tag": "",
   "passi": {
    "ok": [
     "La suocera sale, passa il dito sulla polvere e il fantasma corre a spolverare. {A} se la ride.",
     "Passi in soffitta: la suocera sale e critica come camminano. Chiedono scusa a lei e, da lontano, anche a {A}."
    ],
    "scappa": [
     "In soffitta il fantasma del Conte ha il lenzuolo tutto stropicciato: la suocera resta a stirare, e lascia {A}."
    ],
    "ferito": [
     "Passi in soffitta: la suocera urla «Chi è?!» accanto a {A}, che ora fa un salto a ogni punto di domanda."
    ],
    "male": [
     "La suocera sente i passi: «L'avevo detto io». Porta {A} a casa e lo ripete per tutta la strada."
    ]
   },
   "fifa": {
    "ok": [
     "La suocera critica come trema {A}: tanta indignazione che la paura sparisce e arriva la grinta.",
     "La suocera tira fuori dalla borsa le polpette per {A}: alla terza la fifa è un ricordo."
    ],
    "scappa": [
     "La suocera vede {A} tremare, dice «ai miei tempi si tremava meglio», prende la borsetta e lascia la villa."
    ],
    "ferito": [
     "La suocera per dare coraggio pizzica le guance a {A} con forza: restano due pomodori in faccia."
    ],
    "male": [
     "La suocera decide che la paura si cura a casa sua: {A} parte con lei. Ci sono sei portate."
    ]
   }
  },
  "Fotografa di Matrimoni": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la fotografa sale e ordina «Fermi così!». Il fantasma è ancora in posa, e {A} sta in pace.",
     "La fotografa mostra a chi cammina in soffitta la sua foto col flash: corre a pettinarsi. {A} ringrazia."
    ],
    "scappa": [
     "Il fantasma della soffitta si sposa e vuole l'album completo: la fotografa resta lassù e saluta {A}."
    ],
    "ferito": [
     "La fotografa scatta il flash dalla botola in faccia a {A}: resta una macchia verde negli occhi."
    ],
    "male": [
     "Passi in soffitta: la fotografa scatta, guarda la foto, urla e trascina {A} in città a svilupparla."
    ]
   },
   "fifa": {
    "ok": [
     "La fotografa scatta a {A} il ritratto con la faccia della paura: a vederlo si scoppia a ridere.",
     "{A} trema: la fotografa fa mettere in posa con una scopa a braccetto, da sposi. Si ride, e la paura passa."
    ],
    "scappa": [
     "La fotografa dice che {A} trema e le foto vengono mosse: chiude la borsa e torna allo studio."
    ],
    "ferito": [
     "La fotografa ordina a {A} «Cheese!» finché la paura passa: ora il sorriso non se ne va."
    ],
    "male": [
     "La fotografa distrae {A} con trecento pose: alla trecentesima, sul divano, si dorme fino a mezzogiorno."
    ]
   }
  },
  "Giardiniere della Villa": {
   "tag": "",
   "passi": {
    "ok": [
     "Il giardiniere sale in soffitta con l'annaffiatoio: chi cammina si prende una doccia e smette. {A} applaude.",
     "Sopra qualcuno cammina: il giardiniere trova un ghiro tra i suoi bulbi, lo manda a letto e {A} respira."
    ],
    "scappa": [
     "Il giardiniere trova in soffitta una pianta carnivora centenaria: la porta in serra e lascia {A}."
    ],
    "ferito": [
     "Il giardiniere scuote un sacco di terra sopra la botola: a {A} rimane in testa un bel prato."
    ],
    "male": [
     "Passi in soffitta: il giardiniere scappa nel labirinto di siepi con {A}. ¦ L'uscita la sa solo lui, forse."
    ]
   },
   "fifa": {
    "ok": [
     "Il giardiniere porta a {A} un mazzo di lavanda: l'odore è così buono che la fifa si addormenta.",
     "Il giardiniere regala a {A} un vasetto con un seme: a proteggerlo si pensa ad altro."
    ],
    "scappa": [
     "Il giardiniere ricorda che le rose hanno fifa più di {A}: corre a coprirle e non torna."
    ],
    "ferito": [
     "Il giardiniere fa annusare a {A} una pianta calmante: passa la paura, parte una raffica di starnuti."
    ],
    "male": [
     "Il giardiniere fa sedere {A} tra la lavanda per calmare i nervi: profuma tanto che si dorme fino a pranzo."
    ]
   }
  },
  "Infermiera di Notte": {
   "tag": "",
   "passi": {
    "ok": [
     "Gemiti in soffitta: l'infermiera mette a letto un fantasma col raffreddore e {A} si gode la quiete.",
     "Catene in soffitta: l'infermiera sale e ordina il riposo a tutti. {A} sente solo un colpo di tosse."
    ],
    "scappa": [
     "In soffitta c'è un reparto di fantasmi col mal di gola: l'infermiera prende servizio lì e lascia {A}."
    ],
    "ferito": [
     "L'infermiera apre la botola della soffitta e cade una vecchia ciabatta: in fronte a {A} spunta un bernoccolo."
    ],
    "male": [
     "Passi in soffitta: «Troppo rumore, serve riposo». L'infermiera ricovera {A} a casa, sotto tre coperte."
    ]
   },
   "fifa": {
    "ok": [
     "L'infermiera misura i battiti a {A} e promette un cerotto coi dinosauri: le mani tornano ferme.",
     "L'infermiera prepara a {A} un latte e miele in una tazza da ospedale: al secondo sorso la fifa sparisce."
    ],
    "scappa": [
     "L'infermiera sente di un fantasma col raffreddore più grave di {A}: prende la borsa e va da lui per sempre."
    ],
    "ferito": [
     "L'infermiera dà a {A} un cucchiaio di sciroppo antififa amarissimo: la paura passa, la smorfia resta."
    ],
    "male": [
     "«Riposo assoluto», ordina l'infermiera: la fifa di {A} si cura solo a casa, con la borsa dell'acqua calda."
    ]
   }
  },
  "Attore di Teatro": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: l'attore fa il fantasma meglio del fantasma, che ci resta male e smette. {A} applaude.",
     "L'attore sale in soffitta, declama un monologo lunghissimo e i passi si fermano per la noia. {A} respira."
    ],
    "scappa": [
     "L'attore trova lassù dei fantasmi teatranti, ottiene la parte principale e molla {A}."
    ],
    "ferito": [
     "L'attore ulula contro i passi in soffitta, ma accanto a {A}: parte un tic all'occhio."
    ],
    "male": [
     "L'attore recita «Si fugge!» così bene che {A} ci crede, lascia la villa di corsa e non si volta."
    ]
   },
   "fifa": {
    "ok": [
     "L'attore fa la parodia della paura, con tanto di svenimento finto: a {A} non riesce più di tremare.",
     "L'attore finge di essere un eroe e trascina {A} nella scena: a furia di recitare il coraggio viene davvero."
    ],
    "scappa": [
     "L'attore guarda {A} tremare: «Così vero non mi è mai riuscito». Lascia la villa e torna a scuola di teatro."
    ],
    "ferito": [
     "L'attore insegna a {A} a gridare come in scena: la fifa passa, la voce resta da cornacchia."
    ],
    "male": [
     "Per calmare {A} l'attore recita un dramma intero: al terzo atto dormono tutti, fino a mezzogiorno."
    ]
   }
  },
  "Fan dei Film di Paura": {
   "tag": "",
   "passi": {
    "ok": [
     "Il fan dei film sa la regola: «Mai salire!». Incastra una sedia sotto la botola e {A} sta in pace.",
     "Il fan racconta un film a chi cammina in soffitta: quello si siede zitto ad ascoltare, e {A} respira."
    ],
    "scappa": [
     "Il fan sale in soffitta e riconosce il fantasma del suo film preferito: lo segue in tournée, e lascia {A}."
    ],
    "ferito": [
     "Passi in soffitta: il fan grida «Dietro di te!» come al cinema, e a {A} si drizza un ciuffo."
    ],
    "male": [
     "Passi in soffitta: «Nei film chi resta sbaglia», dice il fan. Prende {A} e sono i primi a uscire dalla villa."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il fan spiega che nei film l'ululato lo fa un signore in mutande, al microfono. Paura finita.",
     "{A} trema e il fan dà il voto: «Recita male, quattro». Per la rabbia si smette subito di tremare."
    ],
    "scappa": [
     "La fifa di {A} non è come nei film: il fan, deluso, torna a casa a rivedere il suo DVD."
    ],
    "ferito": [
     "Il fan racconta a {A} un film «per calmarsi», ma sbaglia film: adesso c'è un occhio che non si chiude più."
    ],
    "male": [
     "Il fan calma {A} con un film, poi un altro, poi la trilogia: si dorme sui titoli di coda fino a mezzogiorno."
    ]
   }
  },
  "Oca da Guardia": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi di sopra: l'oca sale urlando «QUA QUA!» e il fantasma si nasconde nel lenzuolo. {A} si inchina all'oca.",
     "Qualcuno trascina una catena di sopra: l'oca la prende col becco e la porta giù come un trofeo a {A}."
    ],
    "scappa": [
     "L'oca trova in soffitta un cuscino di piume d'oca: si offende tantissimo e lascia la villa, e {A}."
    ],
    "ferito": [
     "Passi in soffitta: l'oca attacca chiunque si muova, compreso {A}. Un pizzicotto sul polpaccio, e si zoppica."
    ],
    "male": [
     "Passi in soffitta: l'oca si innervosisce e a beccate accompagna {A} al cancello. ¦ Poi fa la guardia al portone."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: l'oca si piazza davanti, gonfia le penne e fissa il buio. Adesso ha paura il buio.",
     "L'oca posa un uovo nelle mani di {A}: a non romperlo si scorda la fifa."
    ],
    "scappa": [
     "L'oca non sopporta le ginocchia di {A} che battono: tre starnazzi e va a vivere al laghetto."
    ],
    "ferito": [
     "L'oca consola {A} pettinando i capelli col becco: la paura passa, un ciuffo resta dritto."
    ],
    "male": [
     "L'oca cova {A} per calmare la fifa: così caldo che si dorme fino al pranzo."
    ]
   }
  },
  "Baby-sitter": {
   "tag": "",
   "passi": {
    "ok": [
     "«È ora di nanna!», grida la baby-sitter alla soffitta: piedi in fuga verso il letto. {A} applaude.",
     "La baby-sitter sale in soffitta: è un fantasmino che non ha sonno. Una favola, e {A} non sente più un passo."
    ],
    "scappa": [
     "In soffitta c'è una famiglia di fantasmini senza tata: la baby-sitter firma il contratto e lascia {A}."
    ],
    "ferito": [
     "La baby-sitter fa «shhh!» così forte verso la soffitta che nelle orecchie di {A} resta un sibilo."
    ],
    "male": [
     "La baby-sitter sente i passi, guarda l'ora e accompagna {A} a casa: è passata da un pezzo l'ora della nanna."
    ]
   },
   "fifa": {
    "ok": [
     "La baby-sitter attacca la canzone delle anatre: {A} canta in coro e la fifa è sparita.",
     "La baby-sitter porge un succo di frutta e un orsacchiotto a {A}: in due minuti i denti sono fermi."
    ],
    "scappa": [
     "La baby-sitter riceve dalla villa vicina il messaggio di due gemelli scatenati: lascia {A} e va da loro."
    ],
    "ferito": [
     "La baby-sitter gioca al «bubusettete» per calmare {A}: ora parte un sussulto a ogni porta."
    ],
    "male": [
     "{A} ha paura e la baby-sitter canta la ninna nanna: sette strofe, e la sveglia è all'ora di pranzo."
    ]
   }
  },
  "Bibliotecario": {
   "tag": "",
   "passi": {
    "ok": [
     "Il bibliotecario sale in soffitta, fa «ssst!» e perfino le catene ubbidiscono: {A} ringrazia.",
     "Il bibliotecario dà una tessera a chi cammina di sopra, che si mette a leggere. {A} non sente più niente."
    ],
    "scappa": [
     "Il bibliotecario trova lassù una libreria antica e non scende più: {A} perde il compagno."
    ],
    "ferito": [
     "Il bibliotecario apre la botola della soffitta e cade un atlante: {A} ha un bernoccolo a forma di Africa."
    ],
    "male": [
     "Il bibliotecario sente le catene in soffitta: «Si chiude». Timbra la mano a {A} e indica il cancello."
    ]
   },
   "fifa": {
    "ok": [
     "Il bibliotecario legge a {A} una barzelletta antica con voce serissima: la paura si sgretola.",
     "Il bibliotecario mostra a {A} la mappa della villa, tutte stanze innocue: la paura passa."
    ],
    "scappa": [
     "Il bibliotecario non sopporta il rumore dei denti di {A} durante la lettura e se ne va per sempre."
    ],
    "ferito": [
     "Il bibliotecario fa «ssst» alla paura di {A}: passa, ma da allora si parla solo sussurrando."
    ],
    "male": [
     "Il bibliotecario legge a {A} un manuale sulla calma: funziona a pagina due, e la sveglia è a mezzogiorno."
    ]
   }
  },
  "Cuoca della Mensa": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la cuoca sale e serve a tutti la minestrina. Bocche piene, piedi fermi, e {A} ride.",
     "La cuoca urla in soffitta «Chi non finisce non esce!»: il fantasma si siede buono e {A} ha pace."
    ],
    "scappa": [
     "La cuoca trova lassù trenta fantasmini affamati: apre la mensa della soffitta e lascia {A}."
    ],
    "ferito": [
     "La cuoca batte il coperchio per zittire i passi proprio accanto a {A}: le orecchie fanno «dong»."
    ],
    "male": [
     "Passi in soffitta: «Il turno è finito», dice la cuoca, e riporta {A} a casa col pulmino della scuola."
    ]
   },
   "fifa": {
    "ok": [
     "La cuoca mette davanti a {A} il budino del giovedì, che trema di più: ci si sente subito coraggiosi.",
     "La cuoca serve a {A} il purè con la forma di un fantasmino fifone: se lo mangia e passa tutto."
    ],
    "scappa": [
     "La cuoca vede {A} rifiutare il minestrone per la fifa: offesissima, se ne va con la pentola."
    ],
    "ferito": [
     "La cuoca dà a {A} un cucchiaione di cavolo contro la paura: passa, ma la faccia resta verde."
    ],
    "male": [
     "La cuoca serve a {A} lasagne contro la fifa: tre porzioni e si dorme sul tavolo fino a pranzo."
    ]
   }
  },
  "Tassista": {
   "tag": "",
   "passi": {
    "ok": [
     "Il tassista sale e chiede al fantasma «Dove la porto?»: quello se ne va col taxi e {A} festeggia.",
     "Il tassista accende il tassametro in soffitta: chi cammina vede il conto, si blocca e {A} ride."
    ],
    "scappa": [
     "Il fantasma di sopra prenota una corsa fino a Napoli: il tassista non può dire di no, ciao {A}."
    ],
    "ferito": [
     "Passi in soffitta: il tassista suona il clacson accanto a {A}, che adesso ha le orecchie che fanno «pepè»."
    ],
    "male": [
     "Il tassista ai passi urla «Sali!»: {A} salta dietro, parte il taxi e la villa sparisce nello specchietto."
    ]
   },
   "fifa": {
    "ok": [
     "Il tassista racconta a {A} di un cliente in pigiama con un cigno: dal ridere la fifa passa.",
     "Il tassista offre a {A} la caramella di emergenza e discute di calcio: di fantasmi non si parla più."
    ],
    "scappa": [
     "Il tassista guarda {A} tremare, segna il tempo d'attesa e se ne va a lavorare davvero."
    ],
    "ferito": [
     "Il tassista calma {A} con la radio al massimo: passa la fifa, resta la testa che ciondola a tempo."
    ],
    "male": [
     "Il tassista carica {A} per un giro «di calma» che finisce sotto casa: corsa pagata, villa persa."
    ]
   }
  },
  "Capo Scout": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi di sopra: il capo scout segue le impronte e scova due scarpe che marciano da sole. {A} esulta.",
     "Il capo scout sale in soffitta col fischietto e insegna ai fantasmi il passo felpato. {A} ringrazia."
    ],
    "scappa": [
     "Il capo scout sale, trova una truppa di fantasmini senza capo e parte in campeggio con loro, senza {A}."
    ],
    "ferito": [
     "Passi in soffitta: il capo scout fischia l'allarme a un palmo da {A}, che ora sente fischiare anche i muri."
    ],
    "male": [
     "Catene in soffitta: il capo scout ordina la ritirata e marcia con {A} fino al campeggio in paese. ¦ Cantando."
    ]
   },
   "fifa": {
    "ok": [
     "Il capo scout fa un falò finto con la torcia e canta con {A} «Il grillo e la formica»: fifa sciolta.",
     "Il capo scout assegna a {A} la medaglia del coraggio in cartone: il petto si gonfia e le gambe tengono."
    ],
    "scappa": [
     "Il capo scout ricorda che deve montare il campo estivo, saluta {A} e lascia la villa per sempre."
    ],
    "ferito": [
     "Contro la fifa il capo scout lega al collo di {A} un fazzoletto troppo stretto: resta una voce da papera."
    ],
    "male": [
     "«Per la paura ci vuole la tenda», dice il capo scout, e la monta: nel giardino di casa di {A}, però."
    ]
   }
  },
  "Guida Turistica della Villa": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la guida spiega a {A} che sono scarpe del Settecento. Camminano sempre a quest'ora. ¦ Tutto compreso.",
     "La guida alza la bandierina e porta chi pesta in visita guidata giù fino in cantina: {A} si gode il silenzio."
    ],
    "scappa": [
     "Lassù ci sono turisti fantasma in fila da trecento anni: la guida li porta in giro e saluta {A}."
    ],
    "ferito": [
     "Passi in soffitta: la guida li annuncia al megafono accanto a {A}, che ora sente l'eco di ogni parola."
    ],
    "male": [
     "Passi in soffitta: «E qui finisce la visita», dice la guida. Accompagna {A} all'uscita, con la cartolina."
    ]
   },
   "fifa": {
    "ok": [
     "La guida spiega a {A} che ogni rumore è un tubo del Seicento, con date e nomi: la fifa si annoia e va via.",
     "La guida regala a {A} il cappellino ufficiale della villa: la paura diventa orgoglio."
    ],
    "scappa": [
     "La guida ha un gruppo di turisti in arrivo e non ha tempo per i tremori di {A}: se ne va."
    ],
    "ferito": [
     "Per distrarre {A} dalla paura la guida fa vedere tutti i trecento gradini: gambe di gelatina."
    ],
    "male": [
     "La guida vede tanta fifa e rimborsa il biglietto: {A} esce dal cancello e torna a casa col resto."
    ]
   }
  },
  "Mimo": {
   "tag": "",
   "passi": {
    "ok": [
     "Il mimo finge di chiudere la soffitta in una scatola invisibile: chi cammina ci crede e {A} applaude.",
     "Il mimo imita i passi in faccia al fantasma: quello si vede ridicolo, si siede e {A} ha silenzio."
    ],
    "scappa": [
     "Il mimo sale, trova un fantasma muto come lui e fondano un duo di teatro. Ciao ciao, {A}."
    ],
    "ferito": [
     "Il mimo fa finta di tirare una corda dalla botola e tira il ciuffo di {A}: ora sta dritto."
    ],
    "male": [
     "Passi in soffitta: il mimo tira {A} con una corda invisibile. Funziona, fino alla fermata dell'autobus."
    ]
   },
   "fifa": {
    "ok": [
     "Il mimo imita {A} che trema, così bene e così esagerato che scappa da ridere.",
     "Il mimo offre a {A} un gelato invisibile: per educazione tocca leccarlo, e la fifa si dimentica."
    ],
    "scappa": [
     "Per calmare {A} il mimo cammina contro il vento: un passo, due, dieci, cancello. Non è più rientrato."
    ],
    "ferito": [
     "{A} trema e il mimo chiude la paura in una scatola invisibile: ci sbattono tutti il naso, a cominciare da qui."
    ],
    "male": [
     "Il mimo mima una ninna nanna senza suono: a guardarlo {A} si addormenta di sasso fino a pranzo."
    ]
   }
  },
  "Parrucchiere": {
   "tag": "",
   "passi": {
    "ok": [
     "Il parrucchiere sale e propone al fantasma una piega: lui si siede fermo per ore e {A} si gode la quiete.",
     "Passi di sopra: il parrucchiere accende il phon nella botola e il fantasma vola via, gonfissimo. {A} saluta."
    ],
    "scappa": [
     "In soffitta c'è una bambola spettinata da cent'anni: il parrucchiere resta a districarla, e lascia {A}."
    ],
    "ferito": [
     "Passi in soffitta: il parrucchiere ha un sussulto con le forbici in mano, e a {A} resta mezza frangia."
    ],
    "male": [
     "Passi di sopra: «Che capelli dritti, qui è un'emergenza», dice il parrucchiere. Porta {A} in salone, subito."
    ]
   },
   "fifa": {
    "ok": [
     "Il parrucchiere fa a {A} lo shampoo col massaggio: i nervi vanno giù con la schiuma.",
     "Il parrucchiere racconta a {A} tutti i pettegolezzi del paese: chi ha tempo di tremare?"
    ],
    "scappa": [
     "Il parrucchiere non riesce a tagliare la frangia di {A} che trema: chiude la valigetta e se ne va."
    ],
    "ferito": [
     "Il parrucchiere mette a {A} i bigodini contro la paura: passa, resta un riccio che non si spiana."
    ],
    "male": [
     "Il parrucchiere mette {A} sotto il casco asciugacapelli: il ronzio culla, e si dorme fino a mezzogiorno."
    ]
   }
  },
  "Cugina Sonnambula": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la cugina sale dormendo, dà la buonanotte al fantasma e lui va a letto. {A} resta di sasso.",
     "La cugina sonnambula sale in soffitta, prende a braccetto il fantasma e ballano un lento. {A} si rilassa."
    ],
    "scappa": [
     "La cugina sonnambula sale in soffitta, esce sul tetto e cammina dormendo fino a casa sua. {A} perde la cugina."
    ],
    "ferito": [
     "Ai passi in soffitta la cugina si alza dormendo e tira un cuscino: centra {A}, che ora ha un ciuffo storto."
    ],
    "male": [
     "La cugina sente i passi e, sempre dormendo, prende {A} per mano: si svegliano tutti e due a casa di lei."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la cugina sonnambula litiga nel sonno con un gelato che cola. Si ride, e la paura passa.",
     "La cugina, dormendo, rimbocca le coperte a {A} e sussurra «nanna»: le mani smettono di tremare."
    ],
    "scappa": [
     "La cugina sonnambula, spaventata dai denti di {A}, si sveglia, non capisce dov'è e torna a casa."
    ],
    "ferito": [
     "La cugina nel sonno fa un solletico feroce contro la fifa: a {A} rimane un risolino a scatti."
    ],
    "male": [
     "La cugina sbadiglia per calmare {A}: è contagioso, e all'alba in villa si sente solo russare."
    ]
   }
  },
  "Scimmietta": {
   "tag": "",
   "passi": {
    "ok": [
     "La scimmietta si arrampica e torna con le scarpe che camminavano da sole: {A} può rilassarsi.",
     "In soffitta suona un fantasma coi piatti: la scimmietta glieli ruba, li nasconde, e {A} si gode il silenzio."
    ],
    "scappa": [
     "La scimmietta trova lassù un casco di banane fantasma e ci si sistema per sempre, lasciando {A}."
    ],
    "ferito": [
     "La scimmietta salta giù dalla botola in testa a {A} e tira i capelli: resta una cresta ribelle."
    ],
    "male": [
     "La scimmietta sente i passi, prende le chiavi di casa a {A} e scappa: per riaverle bisogna rincorrerla fin lì."
    ]
   },
   "fifa": {
    "ok": [
     "La scimmietta fa le boccacce a {A} imitando chi trema: tanto uguale che la paura diventa risata.",
     "La scimmietta si mette a spulciare i capelli di {A} con grande serietà: il solletico scaccia la fifa."
    ],
    "scappa": [
     "La scimmietta si stufa di sentire {A} tremare, ruba la bici del postino e pedala via per sempre."
    ],
    "ferito": [
     "La scimmietta, per consolare {A}, tira le orecchie: la paura passa, le orecchie restano rosse come semafori."
    ],
    "male": [
     "La scimmietta si addormenta in braccio a {A}: svegliarla è un peccato, e a mezzogiorno dormono tutti e due."
    ]
   }
  },
  "Comico": {
   "tag": "",
   "passi": {
    "ok": [
     "Il comico prova il numero nuovo in soffitta: il fantasma finge una risata, scappa imbarazzato e {A} esulta.",
     "Passi in soffitta: il comico chiede «La sai quella della catena?». Scappano prima del finale, e {A} pure ride."
    ],
    "scappa": [
     "Il fantasma di sopra ride a tutte le battute: il comico non ha mai avuto un pubblico così. Addio, {A}."
    ],
    "ferito": [
     "Passi in soffitta: il comico prova il numero del botto accanto a {A}, che adesso ha il singhiozzo."
    ],
    "male": [
     "Passi in soffitta: «Questo pubblico è freddo», dice il comico. Porta {A} al cabaret in paese, fino a mattina."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il comico imita il fantasma del Conte che inciampa nel lenzuolo. Si ride, e la paura passa.",
     "Il comico racconta a {A} la barzelletta più brutta del mondo: lo sdegno batte la paura."
    ],
    "scappa": [
     "{A} trema invece di ridere: il comico, ferito nell'orgoglio, lascia la villa senza salutare."
    ],
    "ferito": [
     "Il comico solletica {A} contro la paura: la fifa passa, resta una risatina che parte a caso."
    ],
    "male": [
     "Il comico ripete lo stesso monologo sei volte: {A} si arrende e chiude gli occhi fino a mezzogiorno."
    ]
   }
  },
  "Procione": {
   "tag": "",
   "passi": {
    "ok": [
     "Il procione sale e ruba le scarpe a chi cammina: il fantasma in calzini non fa più rumore per {A}.",
     "Il procione rovista in soffitta, trova il fantasma e gli ruba la catena: {A} si gode il silenzio."
    ],
    "scappa": [
     "In soffitta il procione trova una dispensa di panettoni: si chiude dentro e tanti saluti, {A}."
    ],
    "ferito": [
     "Passi in soffitta: il procione rovescia un secchio dalla botola, e a {A} resta una buccia di banana in testa."
    ],
    "male": [
     "Ai passi il procione scappa dalla finestra con la borsa di {A}: inseguimento nell'orto, e la villa resta là."
    ]
   },
   "fifa": {
    "ok": [
     "Il procione lava un biscotto nella tazza di {A}, lo vede sciogliersi e resta di sasso. Si ride: paura finita.",
     "{A} trema: il procione sfila un calzino e lo lava con cura. A guardarlo, chi pensa più ai fantasmi?"
    ],
    "scappa": [
     "Il procione sente battere i denti di {A}, crede che ci siano noci, non le trova e torna nel bosco."
    ],
    "ferito": [
     "Il procione calma {A} con una carezza alla marmellata sulla guancia: resta appiccicosa."
    ],
    "male": [
     "Il procione si avvolge attorno al collo di {A} come una sciarpa calda: si ronfa fino al pomeriggio."
    ]
   }
  },
  "Meccanico": {
   "tag": "",
   "passi": {
    "ok": [
     "Cigolii in soffitta: il meccanico sale con l'olio, unge le catene e il rumore finisce. {A} batte le mani.",
     "Il meccanico sale e scopre un triciclo che gira in tondo: lo parcheggia e {A} sente la pace."
    ],
    "scappa": [
     "Lassù c'è un'auto d'epoca impolverata: il meccanico la mette in moto, parte per la strada e saluta {A}."
    ],
    "ferito": [
     "Il meccanico mette in moto un vecchio motorino in soffitta: lo scoppio lascia {A} con le orecchie tappate."
    ],
    "male": [
     "«Questa casa è da rottamare», dice il meccanico dopo i passi: carica {A} sul carro attrezzi e via."
    ]
   },
   "fifa": {
    "ok": [
     "Il meccanico ripara la vecchia radio, parte il liscio e le tremarelle di {A} diventano un ballo.",
     "{A} trema: il meccanico dice «motore freddo» e versa la cioccolata calda. Riparte al primo colpo."
    ],
    "scappa": [
     "Il meccanico sente i denti di {A} battere: «Questo rumore lo conosco!». Corre in officina e ci resta."
    ],
    "ferito": [
     "Il meccanico fa coraggio a {A} con una pacca unta: la paura passa, la mano nera sulla schiena no."
    ],
    "male": [
     "Il meccanico guarda {A} tremare: «Qui serve il garage». Lo dice, attacca il traino, e si va a casa."
    ]
   }
  },
  "Maestra d'Asilo": {
   "tag": "",
   "passi": {
    "ok": [
     "La maestra grida «Tutti in cerchio!» e chi pesta si siede buono buono. {A} non ci crede.",
     "La maestra sale e mette in castigo il fantasma che fa rumore, con la faccia al muro: {A} sente silenzio."
    ],
    "scappa": [
     "In soffitta c'è una classe di fantasmini senza maestra: lei prende il registro e resta, salutando {A}."
    ],
    "ferito": [
     "Passi in soffitta: la maestra suona la campanella della ricreazione accanto a {A}, e il «drin» non va più via."
    ],
    "male": [
     "Passi in soffitta: la maestra mette tutti in fila per due e porta fuori {A}. In paese c'è lo scivolo."
    ]
   },
   "fifa": {
    "ok": [
     "La maestra mette un cerotto col sole sul naso di {A} e canta «La fifa va via»: e va via davvero.",
     "{A} trema: la maestra dà un adesivo con scritto «Coraggio da leone». Una volta messo, tocca meritarselo."
    ],
    "scappa": [
     "La maestra deve correre: domani c'è la recita. Saluta {A} con la mano e lascia la villa."
    ],
    "ferito": [
     "La maestra fa cantare a {A} la canzone del coraggio, coi gesti: passa la paura, i gesti restano."
    ],
    "male": [
     "«Dopo la paura si fa il riposino», dice la maestra. {A} trova brandina e copertina, e tanti saluti all'alba."
    ]
   }
  },
  "Fratello Maggiore": {
   "tag": "",
   "passi": {
    "ok": [
     "Il fratello maggiore urla su «Se scendi ti faccio il solletico!»: in soffitta nessuno fiata più per {A}.",
     "Passi di sopra: il fratello lancia su un calzino sudato. Il fantasma esce dal tetto, e {A} apre la finestra."
    ],
    "scappa": [
     "Il fratello maggiore trova in soffitta un vecchio trenino: ci gioca da allora, e {A} può scordarselo."
    ],
    "ferito": [
     "Il fratello lancia una ciabatta verso la botola: rimbalza e centra in testa {A}, che ha un bernoccolo."
    ],
    "male": [
     "«Lo dico alla mamma!», grida il fratello ai passi. Lo dice davvero, e la mamma viene a prendere {A}."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il fratello maggiore dice «io alla tua età non tremavo». Per dispetto si smette subito.",
     "A {A} battono i denti: il fratello passa di nascosto metà della sua merendina. Fifa finita."
    ],
    "scappa": [
     "Il fratello, stufo dei denti che battono, dice «Arrangiati» e va a dormire in macchina, lasciando {A}."
    ],
    "ferito": [
     "Il fratello fa il solletico feroce a {A} contro la fifa: la paura passa, restano le lacrime dal ridere."
    ],
    "male": [
     "{A} trema: «Si va a casa, punto», dice il fratello maggiore. ¦ E davanti ci sta lui."
    ]
   }
  },
  "Nonno Pescatore": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il nonno lancia la lenza e pesca un paio di mutandoni. {A} sente il fantasma arrossire.",
     "Passi di sopra: il nonno ci va in stivali e fa più rumore lui. Il fantasma trasloca, e {A} mette i tappi."
    ],
    "scappa": [
     "Passi in soffitta: il nonno trova la sua canna del 1950 e va subito al fiume a provarla. {A} lo saluta."
    ],
    "ferito": [
     "Passi in soffitta: il nonno lancia l'amo, ma prende il pigiama di {A}. «È grosso!», e tira."
    ],
    "male": [
     "Passi di sopra: il nonno dice che a quest'ora si pesca, carica {A} sulla vespa e via al lago."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il nonno racconta del pesce lungo «così», poi allarga le braccia sempre di più. Si ride.",
     "A {A} tremano le mani: il nonno offre la tazza di brodo del termos, e il calduccio calma tutto."
    ],
    "scappa": [
     "{A} trema: «Così spaventi i pesci», dice il nonno. E va a pescare da solo, in giardino."
    ],
    "ferito": [
     "{A} trema: il nonno offre il panino del coraggio, acciughe e cipolla. Paura via, amici pure."
    ],
    "male": [
     "Il nonno racconta quarant'anni di pesca, senza mai un pesce: {A} dorme per tutta la mattina."
    ]
   }
  },
  "Gelataia": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la gelataia offre un cono al fantasma, che a bocca piena tace. {A} prende il pistacchio.",
     "Passi in soffitta: la gelataia grida «Gelatiii!», il fantasma scende e fa la fila. Dietro a {A}, educato."
    ],
    "scappa": [
     "La gelataia trova lassù fantasmi accaldati e apre il chiosco in soffitta: {A} resta a secco di gelato."
    ],
    "ferito": [
     "Passi in soffitta: la gelataia sobbalza, e la pallina parte. {A} ha la fronte alla stracciatella, ghiacciata."
    ],
    "male": [
     "Passi di sopra: la gelataia chiude il carretto, ci fa sedere {A} sopra e pedala fino alla gelateria in paese."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la gelataia prepara una coppa con tre gusti, e tra la nocciola e il limone la paura sparisce.",
     "A {A} battono i denti: la gelataia dice che è il troppo freddo e passa una cioccolata calda. Funziona."
    ],
    "scappa": [
     "La gelataia vede {A} tremare come un budino, si ricorda del freezer aperto e corre in gelateria."
    ],
    "ferito": [
     "Tre coppe maxi contro la paura: {A} ora ha coraggio da vendere e un mal di testa da gelato."
    ],
    "male": [
     "La gelataia serve a {A} la coppa «sogni d'oro», panna e camomilla: si dorme fino all'ora di pranzo."
    ]
   }
  },
  "Vigile Urbano": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi di sopra: il vigile multa il fantasma per eccesso di velocità. {A} ora lo sente andare pianissimo.",
     "Passi in soffitta: il vigile alza la paletta e il fantasma si ferma allo stop. {A} può attraversare."
    ],
    "scappa": [
     "Passi di sopra: ci sono venti fantasmi in doppia fila. Il vigile ne ha fino a mattina, e {A} lo saluta."
    ],
    "ferito": [
     "Passi in soffitta: il vigile fischia, a un centimetro da {A}. Per un'ora si sente passare un treno."
    ],
    "male": [
     "Passi in soffitta: «Circolare!», ordina il vigile. {A} circola: atrio, cancello, strada di casa."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il vigile alza la paletta, ferma la paura come un camion, e il tremolio si spegne.",
     "A {A} battono i denti: il vigile dirige i denti come un incrocio, «avanti il canino», e si scoppia a ridere."
    ],
    "scappa": [
     "Il vigile vede {A} tremare, scrive una multa per agitazione eccessiva e se ne va col blocchetto."
    ],
    "ferito": [
     "{A} trema: il vigile fischia per dare coraggio. È arrivato, ma da un orecchio solo."
    ],
    "male": [
     "{A} trema: «Così non si può circolare», dice il vigile. Patente ritirata, e si va a casa a piedi."
    ]
   }
  },
  "Lavavetri": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi di sopra: il lavavetri lucida un vetro, il fantasma ci si specchia e scappa. {A} ringrazia il vetro.",
     "Passi di sopra: il lavavetri sbircia dal lucernario. «È un gatto in zoccoli», dice, e {A} torna a respirare."
    ],
    "scappa": [
     "Il lavavetri trova in soffitta una finestra lurida da trecento anni e ci resta a lavorare, senza {A}."
    ],
    "ferito": [
     "Passi in soffitta: il lavavetri corre su col secchio, e il secchio torna giù. {A} fa le bolle dal naso."
    ],
    "male": [
     "Passi in soffitta: il lavavetri scappa dalla finestra con la sua corda, e cala giù anche {A}. In giardino."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il lavavetri disegna una faccia buffa sul vetro appannato, e la paura si scioglie nel vapore.",
     "A {A} tremano le mani: il lavavetri insegna a tirare il raschietto dritto. Tre passate e la calma è tornata."
    ],
    "scappa": [
     "Il lavavetri guarda {A} tremare, dice che certi aloni non vanno via e va a pulire le vetrine."
    ],
    "ferito": [
     "{A} trema: il lavavetri passa la spugna fredda sulla fronte. Paura via, raffreddore in arrivo."
    ],
    "male": [
     "Il lavavetri appende un'amaca alla sua fune, fuori dalla finestra: {A} ci dorme sopra fino a tarda mattina."
    ]
   }
  },
  "Portiere di Notte": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il portiere telefona di sopra: «La camera sotto si lamenta». La camera sotto è {A}.",
     "Passi in soffitta: il portiere sposta il fantasma in una stanza sul retro, con vista. {A} non lo sente più."
    ],
    "scappa": [
     "Passi in soffitta: c'è un albergo di fantasmi, e cercano un portiere. Pagano bene: {A} lo capisce."
    ],
    "ferito": [
     "Passi in soffitta: al portiere cade il mazzo di chiavi, cento stanze in tutto, sul piede di {A}."
    ],
    "male": [
     "Passi in soffitta: «Il suo taxi», dice il portiere, e apre la porta. {A} non lo aveva chiamato, ma sale."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il portiere porta cuscino, camomilla e cioccolatino, come ai clienti buoni. La paura passa.",
     "A {A} tremano le gambe: il portiere racconta di clienti che hanno chiesto un cuscino per il gatto. Si ride."
    ],
    "scappa": [
     "{A} trema: suona il campanello di un'altra villa, il portiere si scusa e corre a rispondere."
    ],
    "ferito": [
     "{A} trema: il portiere suona il campanello per svegliare il coraggio. Nelle orecchie resta «din»."
    ],
    "male": [
     "Il portiere rimbocca le coperte e spegne la luce come in un albergo: {A} dorme fino a sole alto."
    ]
   }
  },
  "Insegnante di Yoga": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi di sopra: l'insegnante di yoga mostra la posa del gatto, il fantasma ci prova e resta annodato. {A} no.",
     "Passi in soffitta: l'insegnante di yoga insegna al fantasma a camminare leggero. {A} non sente più nulla."
    ],
    "scappa": [
     "L'insegnante di yoga trova un fantasma che vuole meditare e apre un corso in soffitta, senza {A}."
    ],
    "ferito": [
     "Passi in soffitta: l'insegnante di yoga dice «Calma, posa del loto». {A} ora ha le gambe a fiocco."
    ],
    "male": [
     "Passi in soffitta: «Ascolta il tuo corpo», dice l'insegnante di yoga. Il corpo di {A} dice: a casa."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: l'insegnante di yoga conta i respiri fino a dieci e al nove il tremolio è passato.",
     "A {A} si annoda lo stomaco: l'insegnante fa fare la posa dell'albero, e in equilibrio scappa da ridere."
    ],
    "scappa": [
     "L'insegnante vede {A} troppo teso, si sente fallire e parte per un ritiro in montagna senza telefono."
    ],
    "ferito": [
     "{A} trema: l'insegnante di yoga propone la posa del gambero. Paura via, e la schiena pure."
    ],
    "male": [
     "L'insegnante guida un rilassamento totale, con tappetino e campanellino: {A} russa fino al pomeriggio."
    ]
   }
  },
  "Ballerina di Tango": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la ballerina invita il fantasma, un casqué, e lo lascia cadere. {A} sente «puf».",
     "Passi in soffitta: la ballerina risponde coi tacchi, più forte. Lassù ci si arrende, e {A} dà il voto."
    ],
    "scappa": [
     "Passi in soffitta: il fantasma balla il tango, e bene. Partono per Buenos Aires, e {A} non riceve cartoline."
    ],
    "ferito": [
     "La ballerina sale di corsa coi tacchi e il primo atterra sul piede di {A}: ahi il mignolo."
    ],
    "male": [
     "Passi in soffitta: la ballerina prende {A} e parte il tango. Passo lungo, passo lungo, cancello."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la ballerina parte col tango, rosa tra i denti, e la paura non riesce a stare al passo.",
     "A {A} tremano le ginocchia: la ballerina insegna il passo incrociato, e le gambe smettono di ballare da sole."
    ],
    "scappa": [
     "{A} trema: «Questo è un altro ballo», dice la ballerina. Le serve un'altra musica, e va a cercarla."
    ],
    "ferito": [
     "La ballerina fa fare a {A} un casqué per scacciare la paura: schiena a forma di virgola."
    ],
    "male": [
     "{A} trema: la ballerina mette un tango lentissimo. Testa sulla spalla, occhi chiusi, mezzogiorno."
    ]
   }
  },
  "Muratore": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi in soffitta: il muratore prende la cazzuola e mura la botola. {A} sente ancora bussare, ma piano.",
     "Passi in soffitta: il muratore chiede al fantasma il permesso per i lavori. Non ce l'ha, e {A} dorme in pace."
    ],
    "scappa": [
     "Passi in soffitta: il muratore vede il tetto e apre un cantiere. A {A} dice «Due settimane». ¦ Sono tre anni."
    ],
    "ferito": [
     "Il muratore tira giù un mattone per controllare i passi e la polvere di calce veste {A} di bianco."
    ],
    "male": [
     "Passi in soffitta: «Qui viene giù tutto», dice il muratore, e porta {A} in strada, oltre il nastro."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il muratore mostra che i muri sono di mattone pieno, ci bussa sopra, e il coraggio torna.",
     "A {A} tremano le gambe: il muratore fischietta in canottiera e offre il panino con la mortadella. Passa tutto."
    ],
    "scappa": [
     "Il muratore guarda {A} che trema, sono le cinque: stacca il turno e va via col suo thermos."
    ],
    "ferito": [
     "Il muratore consola {A} con una pacca da cantiere sulla schiena: il respiro torna dopo un minuto."
    ],
    "male": [
     "Il muratore monta per {A} un letto di sacchi di cemento: comodissimo, si dorme fino all'ora di pranzo."
    ]
   }
  },
  "Sarta del Paese": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la sarta prende le misure al fantasma. «Stia fermo», e lui sta fermo. {A} ringrazia.",
     "Passi in soffitta: la sarta fa l'orlo al lenzuolo, il fantasma ci inciampava. {A} non sente più tonfi."
    ],
    "scappa": [
     "Passi in soffitta: c'è un baule di abiti del Settecento, tutti da stringere. {A} rivede la sarta in estate."
    ],
    "ferito": [
     "Passi in soffitta: alla sarta cadono gli spilli, e {A} si siede. ¦ In quest'ordine."
    ],
    "male": [
     "Passi in soffitta: «Qui non c'è luce per cucire», dice la sarta. Bottega in paese, e {A} regge il filo."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la sarta cuce in un minuto un mantello da eroe con la tenda della sala. Coraggio di stoffa.",
     "A {A} tremano le mani: la sarta porge ago e bottone, e per infilare il filo si dimentica la paura."
    ],
    "scappa": [
     "{A} trema: la sarta deve prendere le misure e non ci riesce. Rinuncia, e torna in bottega."
    ],
    "ferito": [
     "La sarta appunta una coccarda da eroe sul pigiama di {A} e, per sbaglio, anche sulla pelle: ahi!"
    ],
    "male": [
     "La sarta cuce il pigiama alle lenzuola per dormire sicuri: {A} non si alza più prima di mezzogiorno."
    ]
   }
  },
  "Maestro di Musica": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi in soffitta: il maestro batte la bacchetta, il fantasma marcia a tempo fino a letto. {A} chiede il bis.",
     "Passi in soffitta: «Qui c'è una pausa!», grida il maestro. Il fantasma si ferma, e {A} gode il silenzio."
    ],
    "scappa": [
     "Passi in soffitta: «Che ritmo!», dice il maestro, e parte in tournée col fantasma. {A} non è in locandina."
    ],
    "ferito": [
     "Passi in soffitta: il maestro risponde coi piatti della banda, vicino a {A}. Orecchie che fischiano in do."
    ],
    "male": [
     "Passi di sopra: «Con questo baccano non si prova», dice il maestro. Pulmino, sala prove, e {A} al triangolo."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il maestro di musica trasforma il battito dei denti in un ritmo di samba, e si balla.",
     "A {A} batte forte il cuore: il maestro dirige un valzer lento e il cuore si adegua. Calma ritrovata."
    ],
    "scappa": [
     "{A} trema fuori tempo: il maestro sopporta tutto, ma non questo, e torna al conservatorio."
    ],
    "ferito": [
     "Il maestro fa cantare a {A} le scale per farsi coraggio: ora parla solo do, re, mi."
    ],
    "male": [
     "Il maestro suona al pianoforte la sonatina più lunga del mondo: {A} dorme per tutta la mattina."
    ]
   }
  },
  "Asino Testardo": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: l'asino raglia, il fantasma raglia di paura. Vince l'asino, e {A} toglie i tappi.",
     "Passi in soffitta: l'asino si siede sulla scala, e di lì non passa nessuno. Nemmeno {A}, ma va bene così."
    ],
    "scappa": [
     "L'asino trova in soffitta un sacco di fieno antico e non si smuove più: {A} rimane senza."
    ],
    "ferito": [
     "Passi in soffitta: l'asino scalcia per lo spavento, all'indietro. Dietro c'era {A}, col sedere."
    ],
    "male": [
     "Passi in soffitta: l'asino vuole tornare nella stalla. {A} tira di qua, lui di là: hanno dormito nel fieno."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: l'asino si siede sui suoi piedi e non si sposta. Adesso il problema è un altro.",
     "A {A} battono i denti: l'asino sbadiglia e mostra i suoi, enormi. Viene da ridere, e la paura passa."
    ],
    "scappa": [
     "{A} trema: l'asino vuole dormire su qualcosa di fermo, e torna nella stalla. Convincerlo? Impossibile."
    ],
    "ferito": [
     "L'asino consola {A} con una leccata che copre mezza faccia: coraggio tornato, profumo di fieno."
    ],
    "male": [
     "L'asino si sdraia davanti alla porta e non lascia passare nessuno: {A} dorme sul suo fianco fino a tardi."
    ]
   }
  },
  "Riccio": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il riccio si mette a palla sul primo gradino. Il fantasma scende scalzo, e {A} sente «Ahi».",
     "Passi in soffitta: il riccio va a vedere e torna con una castagna. Era quella che rotolava: {A} la mette via."
    ],
    "scappa": [
     "Passi in soffitta: il riccio trova un mucchio di foglie secche e va in letargo. {A} lo rivede a marzo."
    ],
    "ferito": [
     "Passi in soffitta: il riccio si spaventa e fa la palla. In braccio a {A}. Pigiama coi buchini."
    ],
    "male": [
     "Passi in soffitta: il riccio scappa in giardino, {A} lo cerca sotto ogni siepe, e il portone si chiude."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il riccio starnutisce, si offende e si chiude a palla. Viene da ridere, e la paura passa.",
     "A {A} tremano le mani: il riccio si srotola e mostra la pancina morbida, da accarezzare. Calma immediata."
    ],
    "scappa": [
     "Il riccio sente {A} tremare, pensa a un terremoto e scappa sotto la siepe del giardino."
    ],
    "ferito": [
     "{A} stringe il riccio per farsi coraggio: la paura passa, le mani diventano un colabrodo."
    ],
    "male": [
     "{A} trema: il riccio russa piano piano, come un motorino, ed è contagioso. Risveglio a mezzogiorno."
    ]
   }
  },
  "Falegname": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il falegname inchioda l'asse che scricchiolava. Era tutto lì, e {A} fa finta di saperlo.",
     "Passi di sopra: il falegname accende la sega, solo per provarla. Il fantasma è già lontano, e {A} sorride."
    ],
    "scappa": [
     "Passi in soffitta: le travi sono di noce antico, e il falegname corre a prendere il camion. {A} aspetta."
    ],
    "ferito": [
     "Passi in soffitta: il falegname si gira con la trave in spalla, e {A} era lì. ¦ Poi si gira ancora."
    ],
    "male": [
     "Passi in soffitta: il falegname inchioda il portone: «Così non esce più nessuno». Dal lato fuori, con {A}."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il falegname intaglia in fretta un pupazzo di legno buffo e lo mette in mano. La paura passa.",
     "{A} trema: il falegname dà una limatina alla sedia che ballava. Ora trema solo una cosa, poi nessuna."
    ],
    "scappa": [
     "{A} trema, e la sedia balla: il falegname dà la colpa alla sedia e la porta in bottega."
    ],
    "ferito": [
     "{A} trema: il falegname fa toccare ferro, cioè il martello. Che cade. Paura passata, piede gonfio."
    ],
    "male": [
     "Il falegname costruisce una culla a misura di {A}: così comoda che si dorme fino a tarda mattina."
    ]
   }
  },
  "Commentatore Sportivo": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi in soffitta: «Che scatto sulla fascia!», grida il commentatore. Il fantasma si emoziona e saluta {A}.",
     "Passi in soffitta: il commentatore guarda e annuncia «È solo un ghiro!». {A} esulta come a un gol."
    ],
    "scappa": [
     "Il commentatore trova fantasmi che giocano a calcio in soffitta e va a fare la diretta: {A} resta di sotto."
    ],
    "ferito": [
     "Il commentatore urla «Gooool!» sui passi di sopra, a un millimetro da {A}: orecchie che fischiano."
    ],
    "male": [
     "Passi in soffitta: «Triplice fischio, tutti negli spogliatoi!». {A} ci crede e va a casa."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il commentatore racconta la rimonta più bella di sempre, e al novantesimo il coraggio torna.",
     "A {A} battono i denti: il commentatore fa la diretta, «Dente destro in vantaggio!», e la paura si scioglie."
    ],
    "scappa": [
     "{A} trema: il commentatore dice «Qui non succede niente, linea allo studio». E va nello studio."
    ],
    "ferito": [
     "Il commentatore incoraggia {A} col microfono al massimo: paura sparita, ma la voce resta a megafono."
    ],
    "male": [
     "Il commentatore commenta una partita di curling finita zero a zero: {A} dorme fino a sole alto."
    ]
   }
  },
  "Papà delle Barzellette": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi in soffitta: il papà grida «Toc toc!». «Chi è?», fa il fantasma. Due ore dopo {A} sente che si arrende.",
     "Passi in soffitta: il papà racconta quella del lenzuolo in lavatrice. Il fantasma se ne va, {A} deve restare."
    ],
    "scappa": [
     "Passi in soffitta: c'è un fantasma che ride alle sue battute. Non era mai successo: {A} perde il papà."
    ],
    "ferito": [
     "Passi in soffitta: il papà ride della propria battuta e dà una manata a {A}. Singhiozzo a ripetizione."
    ],
    "male": [
     "Passi in soffitta: «Te ne racconto una per strada», dice il papà. {A} capisce che è lunga quando vede casa."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il papà racconta la barzelletta del lenzuolo, così brutta che ci si mette a ridere lo stesso.",
     "A {A} battono i denti: il papà chiede se sono in concorso di nacchere, e il battito diventa una risata."
    ],
    "scappa": [
     "{A} trema e non ride: il papà si offende, prende il quaderno delle battute e cerca un altro pubblico."
    ],
    "ferito": [
     "Il papà fa il solletico al collo di {A} per scacciare la paura: risate, poi il singhiozzo."
    ],
    "male": [
     "Il papà racconta la barzelletta più lunga del mondo: {A} dorme alla terza parte e si sveglia a mezzogiorno."
    ]
   }
  },
  "Vicina coi Biscotti": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la vicina porta su i biscotti e il fantasma si siede a mangiare. {A} lecca il vassoio.",
     "Passi di sopra: «Piedi puliti, o niente biscotti!», grida la vicina. {A} sente un fantasma in punta di piedi."
    ],
    "scappa": [
     "La vicina trova in soffitta un fantasma goloso e solo, e resta a fargli la merenda: {A} è senza biscotti."
    ],
    "ferito": [
     "Passi in soffitta: la vicina corre col vassoio e inciampa in {A}. Biscotti duri, bernoccolo morbido."
    ],
    "male": [
     "Passi di sopra: la vicina dice che a stomaco vuoto non si resiste e porta {A} a cena a casa sua."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la vicina infila un biscotto in bocca e una tazza in mano. La paura è tutta briciole.",
     "A {A} tremano le gambe: la vicina snocciola ricette con la voce da nonna, e la calma arriva a cucchiaiate."
    ],
    "scappa": [
     "La vicina vede {A} tremare, si ricorda del forno acceso a casa e fila via in pantofole."
    ],
    "ferito": [
     "{A} trema: la vicina dice «Mangia, che passa», trenta volte. È passata, ma il pigiama non si chiude."
    ],
    "male": [
     "La vicina serve biscotti al latte e una coperta di lana: {A} si sveglia che è quasi ora di pranzo."
    ]
   }
  },
  "Cugino Fifone": {
   "tag": "r",
   "passi": {
    "ok": [
     "Il cugino fifone strilla ai passi: il fantasma si spaventa più di lui e {A} si gode la fuga.",
     "Passi in soffitta: al cugino fifone cade la padella. Il fracasso è tale che lassù tacciono, e {A} ride."
    ],
    "scappa": [
     "Il cugino fifone sente i passi e corre: {A} riceve una cartolina dalla Svizzera. «Qui tutto bene»."
    ],
    "ferito": [
     "Il cugino si appende a {A} come un koala al primo passo: restano i segni delle dita sul braccio."
    ],
    "male": [
     "Passi in soffitta: «Portami a casa!», implora il cugino fifone. {A} non ha il cuore di dire di no."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema, il cugino trema il doppio: a forza di consolarlo la propria paura va in pensione.",
     "{A} trema, ma il cugino fifone si nasconde proprio dietro: a fare da scudo passa ogni paura."
    ],
    "scappa": [
     "Il cugino vede tremare {A}, pensa che sia il segnale della fine e scappa dalla finestra."
    ],
    "ferito": [
     "Il cugino fifone fa coraggio a {A} stritolando la mano: la paura passa, le dita restano a ventaglio."
    ],
    "male": [
     "Il cugino fifone abbraccia {A} e non si stacca: per calmarlo bisogna riportarlo a casa, e dormire da lui."
    ]
   }
  },
  "Pesce Rosso": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il pesce rosso fa «splash!» e chi cammina, che non sa nuotare, si ferma. {A} ride.",
     "Il fantasma scende dalla soffitta, vede il pesce rosso di {A} e resta a guardarlo, zitto, per ore."
    ],
    "scappa": [
     "Il pesce rosso salta dalla boccia nel lavandino, scende per i tubi fino al laghetto e saluta {A}."
    ],
    "ferito": [
     "Ai passi in soffitta il pesce rosso salta e schizza {A} in pieno viso: da allora naso freddo e gocciolante."
    ],
    "male": [
     "Ai passi in soffitta il pesce rosso si nasconde nel castello: {A} capisce e porta la boccia al sicuro, a casa."
    ]
   },
   "fifa": {
    "ok": [
     "Il pesce rosso fa giri lenti: a guardarlo il respiro di {A} rallenta.",
     "Il pesce rosso appoggia la bocca al vetro e manda bollicine a cuore a {A}: la fifa se ne va."
    ],
    "scappa": [
     "{A} trema, la boccia trema, l'acqua pure: il pesce rosso trasloca nella fontana del parco."
    ],
    "ferito": [
     "{A} abbraccia la boccia del pesce rosso per calmarsi e se la rovescia in testa: ora ha un'alga sull'orecchio."
    ],
    "male": [
     "Le bolle del pesce rosso cullano tanto che {A} crolla sulla boccia e dorme fino a pranzo."
    ]
   }
  },
  "Criceto": {
   "tag": "",
   "passi": {
    "ok": [
     "Il criceto rotola in soffitta nella palla: chi pesta crede sia un mostro e scappa: {A} fa il tifo.",
     "Passi in soffitta: il criceto sparge semini sulla scala, chi scende scivola e risale offeso. {A} ride."
    ],
    "scappa": [
     "Il criceto trova in soffitta la ruota di un vecchio carro: ci sale, corre, e per {A} non ha più tempo."
    ],
    "ferito": [
     "Passi in soffitta: il criceto si infila nella manica di {A}, che da allora si gratta a ritmo di samba."
    ],
    "male": [
     "Ai passi il criceto scappa sotto il portone: {A} lo rincorre fino alla sua gabbietta, che sta a casa."
    ]
   },
   "fifa": {
    "ok": [
     "Il criceto corre a razzo nella ruota: {A} si mette a fare il tifo e la paura sparisce.",
     "Il criceto si addormenta sul palmo di {A} a pancia in su: con quella faccia non si può più tremare."
    ],
    "scappa": [
     "Il criceto non sopporta di stare in una mano che trema, scivola giù e va a vivere in dispensa, lontano da {A}."
    ],
    "ferito": [
     "Il criceto offre a {A} i semini che teneva in bocca: per non offenderlo, sono ancora tutti nella guancia."
    ],
    "male": [
     "Per calmarsi {A} guarda il criceto che gira nella ruota, gira, gira… Quando si ferma è ora di pranzo."
    ]
   }
  },
  "Quello che Urla per Niente": {
   "tag": "r",
   "passi": {
    "ok": [
     "L'urlone caccia un «AAAH!» così forte che chi cammina di sopra casca dal letto e tace. {A} esulta.",
     "L'urlone sale in soffitta e strilla mezzo minuto: il fantasma si tappa le orecchie e trasloca. {A} applaude."
    ],
    "scappa": [
     "Passi in soffitta: l'urlone si spaventa del proprio urlo, salta dalla finestra e saluta {A} dal cancello."
    ],
    "ferito": [
     "L'urlone grida «AIUTO!» dentro l'orecchio di {A}: adesso tutto suona come in piscina."
    ],
    "male": [
     "Passi in soffitta: l'urlone urla, {A} crede che crolli il tetto e corre fino a casa senza voltarsi."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: l'urlone urla per un moscerino, e chi ha accanto uno così si sente un leone.",
     "L'urlone strilla davanti a una pantofola: a {A} viene da ridere e la fifa è già lontana."
    ],
    "scappa": [
     "L'urlone sente battere i denti di {A}, crede siano scheletri e scappa urlando in paese."
    ],
    "ferito": [
     "L'urlone grida «CORAGGIO!» in faccia a {A}: la paura vola via, ma parte un tic all'occhio."
    ],
    "male": [
     "L'urlone urla tanto da far scappare perfino {A}, che va a cercare un po' di silenzio al bar."
    ]
   }
  },
  "Lumaca": {
   "tag": "",
   "passi": {
    "ok": [
     "La lumaca lascia la scala della soffitta tutta viscida: chi cammina scivola giù in un lampo. {A} esulta.",
     "La lumaca parte per la soffitta: chi cammina la aspetta un'ora, due, poi si addormenta. {A} si rilassa."
    ],
    "scappa": [
     "La lumaca arriva in soffitta a Pasqua, ci trova un cavolo enorme e lì prende casa: ciao, {A}."
    ],
    "ferito": [
     "La lumaca cade dalla botola in fronte a {A}: una scia argentata da un orecchio all'altro."
    ],
    "male": [
     "Ai passi la lumaca vuole andare via: {A} l'accompagna al suo passo, e arrivano al cancello a mezzogiorno."
    ]
   },
   "fifa": {
    "ok": [
     "La lumaca avanza sul braccio di {A}, piano piano: guardandola il respiro si fa lento.",
     "La lumaca fa cucù con le antenne: a {A} scappa un sorriso e passa la tremarella."
    ],
    "scappa": [
     "La lumaca non regge le scosse di {A}: si chiude nel guscio e rotola via, verso l'orto."
    ],
    "ferito": [
     "La lumaca consola {A} con un bacio bavoso sulla guancia: paura passata, faccia appiccicosa."
    ],
    "male": [
     "La lumaca è così lenta a consolare che {A} chiude gli occhi a metà strada e salta tutta la nottata."
    ]
   }
  },
  "Amico Immaginario": {
   "tag": "",
   "passi": {
    "ok": [
     "Cigola il soffitto: l'amico immaginario sale e riferisce a {A} che è un fantasma in pantofole. E tutto tace.",
     "Chi cammina di sopra incontra un tipo che non vede, si spaventa lui e scappa: {A} ringrazia l'aria."
    ],
    "scappa": [
     "In soffitta l'amico immaginario conosce un fantasma, invisibili entrambi, e diventano soci. Addio, {A}."
    ],
    "ferito": [
     "Passi in soffitta: {A} si appoggia all'amico immaginario e cade per terra. Il bernoccolo è verissimo."
    ],
    "male": [
     "L'amico immaginario sente i passi e ricorda un impegno immaginario: {A}, per gentilezza, l'accompagna a casa."
    ]
   },
   "fifa": {
    "ok": [
     "L'amico immaginario racconta barzellette che sente solo {A}, e la fifa va via ridendo.",
     "{A} abbraccia forte l'amico immaginario e, anche se tra le braccia c'è solo aria, la fifa passa."
    ],
    "scappa": [
     "L'amico immaginario si offende perché {A} ha più paura dei fantasmi che di perderlo, e svanisce."
    ],
    "ferito": [
     "{A} trema e si confida ad alta voce con l'amico immaginario per tre ore: voce finita."
    ],
    "male": [
     "L'amico immaginario sussurra: «Il letto di casa ti aspetta». Convince {A} al primo colpo: non si torna."
    ]
   }
  },
  "Bambolotto": {
   "tag": "",
   "passi": {
    "ok": [
     "Si cammina di sopra: {A} infila il bambolotto nella botola, lui fa «mamma!» e chi c'è scappa a gambe levate.",
     "In soffitta il bambolotto di {A} fa «uèèè»: chi camminava si toglie le scarpe per non svegliarlo più."
    ],
    "scappa": [
     "Il fantasma di sopra adotta il bambolotto e gli prepara la culla: per {A} niente più compagno."
    ],
    "ferito": [
     "Passi in soffitta: {A} manda su il bambolotto, che torna giù rotolando. Bernoccolo a forma di biberon."
    ],
    "male": [
     "Ai passi il bambolotto attacca a piangere e non smette: {A} lo porta a fare un giro in macchina, fino a casa."
    ]
   },
   "fifa": {
    "ok": [
     "Il bambolotto fa il ruttino dopo il biberon finto: {A} scoppia a ridere e la fifa sparisce.",
     "Cullando il bambolotto le braccia di {A} prendono un ritmo lento e il tremolio si ferma."
    ],
    "scappa": [
     "{A} trema così forte che il bambolotto vola dalla finestra: atterra in una carrozzina e lo portano al parco."
    ],
    "ferito": [
     "Il bambolotto fa «mamma» in piena notte dritto nell'orecchio di {A}: fifa sparita, resta un sobbalzo."
    ],
    "male": [
     "Il bambolotto chiude gli occhi quando si sdraia. {A} si sdraia accanto e fa lo stesso, fino a mezzogiorno."
    ]
   }
  },
  "Quello che Dorme Sempre": {
   "tag": "",
   "passi": {
    "ok": [
     "Il dormiglione russa così forte che il fantasma di sopra crede a un orso e scappa: grande sollievo per {A}.",
     "Il dormiglione sale sonnecchiando e si addormenta sulla botola: da lì non scende nessuno. {A} è in pace."
    ],
    "scappa": [
     "Il dormiglione sale, trova un letto a baldacchino del Conte e ci va in letargo. Addio, {A}."
    ],
    "ferito": [
     "Il dormiglione si sveglia ai passi e sbadiglia addosso a {A}: è contagioso, e non smette più."
    ],
    "male": [
     "Passi in soffitta: «Domani vediamo», dice il dormiglione. {A} è d'accordo, e si svegliano a mezzogiorno."
    ]
   },
   "fifa": {
    "ok": [
     "A {A} tremano le mani: il dormiglione ci appoggia la testa e russa tranquillo. Così niente fa paura.",
     "Il dormiglione, mezzo addormentato, offre il suo cuscino a {A}: a stringerlo la fifa passa."
    ],
    "scappa": [
     "I denti di {A} battono e il dormiglione non riesce a dormire: prende il materasso e se ne va."
    ],
    "ferito": [
     "{A} si appoggia al dormiglione per calmarsi e lui si gira nel sonno: ora ha il segno del cuscino in faccia."
    ],
    "male": [
     "Lo sbadiglio del dormiglione è contagioso: {A} ne fa uno di un minuto e la nottata è finita."
    ]
   }
  },
  "Nonno delle Storie Lunghe": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi di sopra: il nonno sale e attacca la storia del 1962. Chi cammina sbadiglia e va a letto. {A} ringrazia.",
     "Il nonno sale a spiegare come si camminava ai suoi tempi: il fantasma scappa e {A} non sente più un passo."
    ],
    "scappa": [
     "Il fantasma della soffitta vuole il finale della storia: il nonno resta lassù a raccontarla, e lascia {A}."
    ],
    "ferito": [
     "Il nonno batte il bastone per zittire i passi, ma sotto c'è il piede di {A}, che ora saltella."
    ],
    "male": [
     "Il nonno sente camminare e dice «A casa si sta meglio»: {A} va con lui ad ascoltare la seconda parte."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il nonno racconta di quando ha perso la dentiera al cinema, e si ride fino alle lacrime.",
     "Il nonno attacca la storia del cavolo da record: a {A} viene sonno buono e la fifa se ne va."
    ],
    "scappa": [
     "Il nonno vede {A} tremare invece di ascoltare, si offende, si mette il cappello e se ne va."
    ],
    "ferito": [
     "Il nonno fa coraggio a {A} con un pizzicotto dei suoi: guancia rossa come una mela fino a mattina."
    ],
    "male": [
     "La storia del nonno è talmente lunga che {A} dorme fino a ora di pranzo, sul più bello."
    ]
   }
  },
  "Tartaruga": {
   "tag": "",
   "passi": {
    "ok": [
     "La tartaruga sale in soffitta un gradino all'ora: chi cammina si stufa e va a letto. {A} respira.",
     "Passi sulla scala: chi scende dalla soffitta inciampa nella tartaruga, chiede scusa e risale. {A} ride."
    ],
    "scappa": [
     "La tartaruga parte verso la soffitta, ci trova un orto di insalata secolare e non torna più da {A}."
    ],
    "ferito": [
     "{A} sale in soffitta al passo della tartaruga per farle compagnia: ci mette due ore, e adesso cammina così."
    ],
    "male": [
     "Ai passi la tartaruga si chiude nel guscio. Magari averne uno: {A} va a cercare il proprio, col piumone sopra."
    ]
   },
   "fifa": {
    "ok": [
     "La tartaruga fa uno sbadiglio lunghissimo: {A} lo copia e si calma dalla testa ai piedi.",
     "La tartaruga si appoggia sul piede di {A} e resta immobile: la calma sale su per la gamba."
    ],
    "scappa": [
     "La tartaruga, stanca di {A} che trema, parte con passo deciso verso il giardino. Arriverà a maggio."
    ],
    "ferito": [
     "La tartaruga consola {A} mordicchiando un calzino: la paura passa, ma ora si cammina a saltelli."
    ],
    "male": [
     "Per calmarsi {A} guarda la tartaruga attraversare il salotto: a metà tappeto dorme, e l'alba passa."
    ]
   }
  },
  "Quello che Starnutisce": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi in soffitta: l'amico raffreddato fa «ETCIÙ!». Chi cammina scappa, e da lontano dice «salute» a {A}.",
     "L'amico che starnutisce fa volare il lenzuolo al fantasma, che scappa in mutande. {A} ride."
    ],
    "scappa": [
     "L'amico allergico sale, la soffitta è tutta polvere e scappa starnutendo fino al mare, lasciando {A}."
    ],
    "ferito": [
     "Passi in soffitta: l'amico raffreddato starnutisce per lo spavento, e a {A} si gira tutta la pettinatura."
    ],
    "male": [
     "L'amico che starnutisce ha un attacco di venti minuti: {A} esce a prendere le gocce in farmacia e non torna."
    ]
   },
   "fifa": {
    "ok": [
     "L'amico che starnutisce fa un ETCIÙ con il suono della trombetta: a {A} scappa da ridere, addio fifa.",
     "L'amico offre a {A} il suo fazzoletto con le paperelle: impossibile avere paura così."
    ],
    "scappa": [
     "L'amico raffreddato prova a calmare {A} tra uno starnuto e l'altro: la villa è tutta polvere, e va al mare."
    ],
    "ferito": [
     "L'amico raffreddato consola {A} da troppo vicino: paura passata, ora starnutiscono in due."
    ],
    "male": [
     "L'amico raffreddato attacca il raffreddore a {A}: si torna a casa insieme, borsa calda e film."
    ]
   }
  },
  "Orsacchiotto": {
   "tag": "",
   "passi": {
    "ok": [
     "{A} lancia l'orsacchiotto nella botola: il fantasma che pestava i piedi lo abbraccia e si addormenta.",
     "L'orsacchiotto cade e fa «ti voglio bene»: chi cammina di sopra si commuove e si zittisce per {A}."
    ],
    "scappa": [
     "Il fantasma di sopra si innamora dell'orsacchiotto e se lo porta a dormire: {A} resta a mani vuote."
    ],
    "ferito": [
     "Passi in soffitta: {A} affonda il naso nell'orsacchiotto e adesso starnutisce pelo."
    ],
    "male": [
     "I passi fanno cadere un occhio di bottone all'orsacchiotto: {A} corre a casa a ricucirlo e ci resta."
    ]
   },
   "fifa": {
    "ok": [
     "L'orsacchiotto infilato sotto il mento, {A} sente l'odore di casa e i denti si fermano.",
     "{A} confida la fifa all'orsacchiotto, che ha la faccia di chi ha già visto di peggio: passa."
    ],
    "scappa": [
     "{A} strizza l'orsacchiotto dalla paura: si scuce, l'imbottitura vola nel camino e addio peluche."
    ],
    "ferito": [
     "A forza di abbracciare l'orsacchiotto contro la fifa, a {A} resta un braccio piegato a uncino."
    ],
    "male": [
     "L'orsacchiotto in braccio è così morbido che {A} si addormenta e si sveglia a mezzogiorno."
    ]
   }
  },
  "Quello col Singhiozzo": {
   "tag": "",
   "passi": {
    "ok": [
     "Quello col singhiozzo sale e fa «HIC!» in faccia al fantasma: quello salta dal terrore. {A} ride.",
     "«HIC!» dalla botola: chi cammina crede a un animale sconosciuto, corre a nascondersi e {A} respira."
    ],
    "scappa": [
     "Il fantasma della soffitta fa «buuu» e il singhiozzo passa: l'amico va a festeggiare, e lascia {A}."
    ],
    "ferito": [
     "Il singhiozzone sbuca dalla botola con un «HIC!» nell'orecchio di {A}: ed è contagioso."
    ],
    "male": [
     "Ai passi il singhiozzone corre a casa a prendere un limone: {A} l'accompagna, e fanno limonata per due."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il singhiozzone fa «HIC» proprio quando il quadro fa la faccia seria, e si ride da matti.",
     "Per curare il singhiozzone, {A} si mette a fargli paura: e a fare il fantasma la fifa passa."
    ],
    "scappa": [
     "Il singhiozzone consola {A}, ma ogni parola è un «HIC»: si vergogna e va a casa a bere un secchio d'acqua."
    ],
    "ferito": [
     "Il singhiozzone abbraccia {A} contro la fifa: la paura va, il singhiozzo cambia padrone."
    ],
    "male": [
     "Il singhiozzone canta una ninna nanna a singhiozzi: dopo un'ora {A} russa fino a pranzo."
    ]
   }
  },
  "Pianta Grassa": {
   "tag": "",
   "passi": {
    "ok": [
     "Qualcuno pesta di sopra: {A} posa la pianta grassa sull'ultimo gradino e il fantasma si punge e torna a letto.",
     "Chi cammina di sopra scende, vede la pianta grassa, si commuove e le porta l'acqua: {A} ha la pace."
    ],
    "scappa": [
     "Il fantasma della soffitta, senza compagnia, ruba la pianta grassa per il suo davanzale. Addio, {A}."
    ],
    "ferito": [
     "Ai passi in soffitta {A} abbraccia la pianta grassa per farsi coraggio: naso pieno di puntini."
    ],
    "male": [
     "Ai passi in soffitta la pianta grassa perde una spina: per {A} è un segno, e la riporta sul balcone di casa."
    ]
   },
   "fifa": {
    "ok": [
     "La pianta grassa non muove una spina da ore: {A} la copia e smette di tremare.",
     "La pianta grassa sboccia con un fiorellino rosa proprio davanti a {A}: fine della fifa."
    ],
    "scappa": [
     "{A} trema così forte che il vaso della pianta grassa cammina sul tavolo, cade e rotola in cantina per sempre."
    ],
    "ferito": [
     "{A} cerca conforto accarezzando la pianta grassa: paura passata, dita piene di spine."
    ],
    "male": [
     "{A} racconta la paura alla pianta grassa, che ascolta e basta: al decimo sbadiglio si dorme fino a pranzo."
    ]
   }
  },
  "Gallina": {
   "tag": "r",
   "passi": {
    "ok": [
     "La gallina sale e fa «COCCODÈ!» a tutta forza: il fantasma scappa dal chiasso e lascia in pace {A}.",
     "La gallina fa l'uovo nella scarpa che cammina da sola: per non romperlo, si ferma. {A} esulta."
    ],
    "scappa": [
     "La gallina trova in soffitta un nido di paglia da trecento anni e ci fa casa: {A} resta senza gallina."
    ],
    "ferito": [
     "La gallina plana dalla soffitta in testa a {A}: restano tre piume tra i capelli."
    ],
    "male": [
     "La gallina sente i passi e vola dalla finestra: {A} la insegue fino al pollaio, dove si dorme benissimo."
    ]
   },
   "fifa": {
    "ok": [
     "La gallina cova sulle ginocchia di {A}, tiepida e tonda: la fifa non trova più posto.",
     "La gallina depone un uovo tra le mani di {A}: per non romperlo bisogna smettere di tremare. Funziona."
    ],
    "scappa": [
     "La gallina, sfinita dalle tremarelle di {A}, salta dalla finestra e torna al pollaio per sempre."
    ],
    "ferito": [
     "La gallina becca il calzino di {A} per scacciare la paura: passa, ma resta un saltello."
    ],
    "male": [
     "La gallina si siede in testa a {A} e cova: un calduccio così che gli occhi si riaprono a pranzo."
    ]
   }
  },
  "Manichino della Sarta": {
   "tag": "",
   "passi": {
    "ok": [
     "{A} mette il manichino in cima alle scale: il fantasma lo crede la sarta, chiede scusa e torna indietro.",
     "Chi cammina in soffitta scende, trova il manichino senza testa e scappa lui. {A} fa un inchino."
    ],
    "scappa": [
     "Il fantasma ha trovato il modello perfetto: porta il manichino a provare il lenzuolo nuovo. Ciao, {A}."
    ],
    "ferito": [
     "Passi in soffitta: {A} si gira, vede il manichino e urla così forte che la voce non è più tornata."
    ],
    "male": [
     "Passi in soffitta: {A} scappa col manichino sotto braccio e si ferma in sartoria. ¦ Ormai il vestito è pronto."
    ]
   },
   "fifa": {
    "ok": [
     "{A} mette il cappotto sul manichino: ora c'è qualcun altro in stanza, e la fifa passa.",
     "A {A} tremano le mani: cucire un bottone sul manichino le tiene ferme, e la paura se ne va."
    ],
    "scappa": [
     "A forza di scosse il manichino perde il piede a rotella e scivola via fino in soffitta. Addio, {A}."
    ],
    "ferito": [
     "{A} si stringe al manichino contro la fifa e si punge con uno spillo: parte un urletto in falsetto."
    ],
    "male": [
     "{A} racconta la paura al manichino, che ascolta muto: una noia tale che si crolla fino a pranzo."
    ]
   }
  },
  "Quello che Fa gli Scherzi": {
   "tag": "",
   "passi": {
    "ok": [
     "Lo scherzone sale col lenzuolo e fa il fantasma meglio di quello vero, che scappa: {A} tira il fiato.",
     "Lo scherzone mette un cuscino che fa le puzze sulla scala della soffitta: chi scende si vergogna, e {A} ride."
    ],
    "scappa": [
     "Lo scherzone fa uno scherzo al fantasma della soffitta, che lo assume subito come aiutante. Ciao, {A}."
    ],
    "ferito": [
     "Lo scherzone piazza un secchio sulla botola per il fantasma, ma lo prende {A}: cappello di plastica."
    ],
    "male": [
     "Lo scherzone grida «Arrivano!», {A} scappa a casa e solo dopo scopre che era lo scherzo."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: lo scherzone infila un finto ragno di gomma nella scarpa del quadro, e si ride di gusto.",
     "{A} trema: lo scherzone sbuca dal frigorifero vestito da mozzarella. La paura non regge il confronto."
    ],
    "scappa": [
     "{A} non ride più agli scherzi per la fifa: lo scherzone, offeso, se ne va col suo sacco di trucchi."
    ],
    "ferito": [
     "Per far ridere {A} lo scherzone offre una gomma da masticare finta: la paura passa, la lingua resta blu."
    ],
    "male": [
     "Lo scherzone dice a {A} «È già mattina, abbiamo vinto!». Si esce a festeggiare, e il portone si chiude. ¦ Erano le tre."
    ]
   }
  },
  "Ragnetto": {
   "tag": "",
   "passi": {
    "ok": [
     "Il ragnetto tende un filo in soffitta: chi cammina ci inciampa, chiede scusa e va a letto. {A} ride.",
     "Il ragnetto sale a tessere sulla scala della soffitta un cartello «SILENZIO»: {A} sente smettere subito."
    ],
    "scappa": [
     "Lassù ci sono trecento anni di mosche: il ragnetto apre una trattoria in soffitta e saluta {A}."
    ],
    "ferito": [
     "Il ragnetto scende dalla soffitta a tutta velocità e atterra sul naso di {A}: parte un tic."
    ],
    "male": [
     "Il ragnetto torna dalla soffitta e scrive con la ragnatela «IO ANDREI». {A} si fida, e va."
    ]
   },
   "fifa": {
    "ok": [
     "Il ragnetto si fa un'amaca tra due dita di {A} e si dondola: a guardarlo passa tutto.",
     "Il ragnetto saluta {A} con tutte le zampine una dopo l'altra: alla sesta scappa già il sorriso."
    ],
    "scappa": [
     "A forza di scosse la ragnatela si rompe: il ragnetto fa le valigie e lascia {A} per un armadio tranquillo."
    ],
    "ferito": [
     "Il ragnetto tesse a {A} una cuffia contro la paura: caldissima, ma non si toglie più."
    ],
    "male": [
     "Il ragnetto consola {A} tessendo un sacco a pelo: comodissimo, e gli occhi si riaprono a mezzogiorno."
    ]
   }
  },
  "Cognato Sapientone": {
   "tag": "",
   "passi": {
    "ok": [
     "Il cognato sale e spiega a chi pesta come si cammina meglio: per disperazione smette e {A} ha il silenzio.",
     "Il cognato critica come si trascina il baule: il fantasma, offeso, smette. {A} ringrazia."
    ],
    "scappa": [
     "Il cognato scopre che i fantasmi adorano le sue lezioni, apre un corso in soffitta e molla {A}."
    ],
    "ferito": [
     "Il cognato mostra in soffitta come si cammina in silenzio: cede un'asse, e {A} raccoglie tutta la polvere."
    ],
    "male": [
     "Passi in soffitta: «Tecnicamente conviene uscire», dice il cognato. Spiega a {A} il perché fino a casa."
    ]
   },
   "fifa": {
    "ok": [
     "Il cognato spiega a {A} la scienza della paura con tre grafici: tanta noia che i nervi si distendono.",
     "Il cognato spiega a {A} che i fantasmi non esistono. Dietro di lui uno si offende: si ride, e la paura passa."
    ],
    "scappa": [
     "Il cognato trova che {A} trema in modo sbagliato, sbuffa e va a casa a studiare il caso."
    ],
    "ferito": [
     "Il cognato insegna a {A} la respirazione a fischio contro la paura: ora fischia ogni volta."
    ],
    "male": [
     "La spiegazione del cognato sulla fifa dura tre ore: {A} crolla dal sonno e si perde l'alba."
    ]
   }
  },
  "Pipistrello": {
   "tag": "",
   "passi": {
    "ok": [
     "Il pipistrello vola in soffitta e si appende alla barba del fantasma: quello resta immobile e {A} ha pace.",
     "Il pipistrello fa il giro radente sopra chi cammina: un urletto, poi silenzio, e {A} gli fa i complimenti."
    ],
    "scappa": [
     "In soffitta il pipistrello trova la sua famiglia appesa alle travi: si mette a testa in giù, ciao {A}."
    ],
    "ferito": [
     "Il pipistrello torna giù di corsa e si impiglia in testa a {A}: capelli come un nido."
    ],
    "male": [
     "Ai passi il pipistrello esce dalla finestra: {A} lo rincorre nel parco fino a mattina, col retino."
    ]
   },
   "fifa": {
    "ok": [
     "Il pipistrello si appende al naso di un quadro e fa le linguacce: {A} ride e non trema più.",
     "{A} trema: il pipistrello si appende al colletto e si fa dondolare, e la fifa se ne vola."
    ],
    "scappa": [
     "Il pipistrello non sopporta i denti di {A}: troppo rumore per il suo radar, e vola dal camino."
    ],
    "ferito": [
     "Il pipistrello sventola {A} con le ali per calmare: paura passata, colpo d'aria al collo."
    ],
    "male": [
     "Il pipistrello mostra a {A} come si dorme bene di notte. ¦ Lui di solito fa il contrario."
    ]
   }
  },
  "Spaventapasseri": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi sulla scala: {A} ci mette lo spaventapasseri, il fantasma lo prende per un collega e lascia fare a lui.",
     "Lo spaventapasseri col cappellone sbarra la botola: il fantasma se ne torna su e {A} tira il fiato."
    ],
    "scappa": [
     "Il fantasma di sopra si prende lo spaventapasseri come valletto: {A} resta con un cappello di paglia."
    ],
    "ferito": [
     "Ai passi {A} abbraccia lo spaventapasseri: adesso ha paglia nei capelli, nelle maniche e nel pigiama."
    ],
    "male": [
     "Passi in soffitta: lo spaventapasseri indica il campo col braccio. {A} lo prende per un consiglio, e va."
    ]
   },
   "fifa": {
    "ok": [
     "{A} appoggia la schiena allo spaventapasseri: odora di campo d'estate e la fifa vola via.",
     "Il sorriso di bottoni dello spaventapasseri è così scemo che a {A} passa ogni voglia di tremare."
    ],
    "scappa": [
     "A forza di tremare {A} scuote lo spaventapasseri: si disfa e il vento si porta via tutta la paglia."
    ],
    "ferito": [
     "{A} dorme cinque minuti appoggiando la testa allo spaventapasseri per calmarsi: la paglia prude dappertutto."
    ],
    "male": [
     "{A} si accoccola nella paglia dello spaventapasseri: si riaprono gli occhi quando è ora di merenda."
    ]
   }
  },
  "Topolino di Casa": {
   "tag": "",
   "passi": {
    "ok": [
     "Il topolino sale e presta le pantofole al ghiro in zoccoli che ciabattava di sopra: {A} applaude.",
     "Il topolino corre in soffitta: il fantasma lo vede, salta sulla sedia e non cammina più. {A} se la ride."
    ],
    "scappa": [
     "Il topolino va a vedere chi cammina, trova un formaggio e non scende più. Addio, {A}."
    ],
    "ferito": [
     "Passi in soffitta: il topolino spaventato si infila nella maglia di {A}, che da allora balla a scatti."
    ],
    "male": [
     "Il topolino torna dalla soffitta coi baffi dritti e fa la valigia: {A} fa la propria, e via tutti e due."
    ]
   },
   "fifa": {
    "ok": [
     "Il topolino spunta dal taschino di {A} muovendo i baffi: la paura diventa tenerezza.",
     "Il topolino divide con {A} l'ultima briciola di formaggio: con un amico così si smette di tremare."
    ],
    "scappa": [
     "Il topolino non regge tutti quei denti che battono e si trasferisce nella dispensa, lasciando {A}."
    ],
    "ferito": [
     "Il topolino fa il solletico coi baffi al collo di {A}: la paura passa, la risatina non si ferma più."
    ],
    "male": [
     "{A} accarezza il topolino, poi un occhio si chiude, poi l'altro: a mezzogiorno lui ha già fatto colazione."
    ]
   }
  },
  "Quello che Ha Sempre Fame": {
   "tag": "",
   "passi": {
    "ok": [
     "L'affamato sale in cerca di cibo e chi c'è lassù scappa abbracciando i biscotti, e {A} resta in pace.",
     "L'affamato sale con la forchetta: chi pesta consegna i panini e se la svigna. {A} si gode la pace."
    ],
    "scappa": [
     "L'affamato trova in soffitta un salame del Settecento, si siede e non scende più: {A} aspetta con due piatti."
    ],
    "ferito": [
     "L'affamato scende di corsa con un barattolo di miele e inciampa addosso a {A}: capelli incollati di miele."
    ],
    "male": [
     "L'affamato scende dalla soffitta: «Lassù niente da mangiare». Convince {A} e vanno in pizzeria. ¦ Fino alle sei."
    ]
   },
   "fifa": {
    "ok": [
     "L'affamato condivide con {A} mezza pizza avanzata: con la pancia piena non si trema più.",
     "L'affamato mette un panino tra le dita di {A}: per non farlo cadere il tremolio si ferma."
    ],
    "scappa": [
     "L'affamato sente battere i denti di {A}, crede che si stia già masticando e corre al bar. È ancora lì."
    ],
    "ferito": [
     "L'affamato consola {A} con una salsiccia piccantissima: paura sparita, orecchie color peperone."
    ],
    "male": [
     "L'affamato cucina per {A} una carbonara contro la paura: tre porzioni, divano, e buonanotte fino a pranzo."
    ]
   }
  },
  "Coniglio Timido": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il coniglio batte la zampa tre volte, chi cammina crede che bussino e sta zitto. {A} pure.",
     "Il coniglio timido sale e guarda il fantasma con gli occhioni: quello si scioglie e {A} ha silenzio."
    ],
    "scappa": [
     "Il coniglio scappa dai passi fino all'orto dietro la villa, trova le carote e non torna più da {A}."
    ],
    "ferito": [
     "Il coniglio salta in braccio a {A} dalla paura, con una zampata sul naso: resta un graffietto rosa."
    ],
    "male": [
     "Ai passi in soffitta il coniglio scappa nei campi: {A} lo cerca fino a mattina, con una carota in mano."
    ]
   },
   "fifa": {
    "ok": [
     "Il coniglio trema più di {A}: a furia di fargli coraggio, la paura passa a tutti e due.",
     "Il coniglio timido si accoccola sul grembo di {A} e annusa: il respiro torna lento."
    ],
    "scappa": [
     "Il coniglio non regge un'altra tremarella vicino: scava un buco nel divano e scompare da {A}."
    ],
    "ferito": [
     "Il coniglio consola {A} rosicchiando piano i capelli: la paura passa, la frangia pure."
    ],
    "male": [
     "Il coniglio si addormenta sul petto di {A}: nessuno osa muoversi, e la nottata scivola via."
    ]
   }
  },
  "Quello Sempre al Telefono": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi di sopra: l'amico al telefono filma tutto in diretta. Il fantasma è timido e sparisce. {A} saluta i fan.",
     "«Ti richiamo, ho un fantasma»: il telefonista glielo passa, chiacchierano per ore e {A} ha silenzio."
    ],
    "scappa": [
     "L'amico al telefono scopre che sul tetto prende benissimo: sale dalla soffitta e {A} non lo vede più scendere."
    ],
    "ferito": [
     "L'amico al telefono sale in soffitta senza guardare, inciampa, e il telefono atterra in fronte a {A}."
    ],
    "male": [
     "L'amico al telefono cerca «passi in soffitta che fare». Prima risposta: taxi. Lo prenota per due, e {A} sale."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il telefonista mostra il video di un gatto che cade nella vasca, e la fifa sparisce.",
     "Il telefonista chiama la zia di {A} in vivavoce: «Ma quale fantasma!». Coraggio tornato."
    ],
    "scappa": [
     "{A} trema, ma l'amico al telefono ha la batteria al 3 per cento: corre a casa a caricarlo, e ci resta."
    ],
    "ferito": [
     "L'amico al telefono scatta una foto a {A} col flash per distrarre: ora ci sono pallini dappertutto."
    ],
    "male": [
     "L'amico al telefono fa sentire a {A} il rumore della pioggia, dieci ore: a mezzogiorno piove ancora."
    ]
   }
  },
  "Clown Triste": {
   "tag": "",
   "passi": {
    "ok": [
     "Il clown triste sale in soffitta col suo numero peggiore: il fantasma piange e va a letto. {A} applaude.",
     "Ciaf ciaf: il clown sale in soffitta con gli scarponi, chi camminava ride e {A} ritrova la pace."
    ],
    "scappa": [
     "In soffitta c'è un fantasma che piange: il clown triste trova finalmente chi lo capisce, e lascia {A}."
    ],
    "ferito": [
     "Il clown triste scende di corsa dalla soffitta, inciampa nelle scarpone e cade su {A}: bernoccolo."
    ],
    "male": [
     "Il clown triste sente i passi e piange: {A} deve riportarlo al circo, dove c'è un posto in prima fila."
    ]
   },
   "fifa": {
    "ok": [
     "Il clown triste gonfia un palloncino per {A}, che trema: scoppia, e la sua faccia fa ridere tutta la villa.",
     "Il clown si siede accanto a {A} e piange più forte: a consolarlo si scorda subito la paura."
    ],
    "scappa": [
     "{A} ha gli occhi lucidi dalla paura: il clown triste non sopporta la concorrenza e torna al circo."
    ],
    "ferito": [
     "Il clown suona la trombetta per far ridere {A}: la paura passa, il «pepè» nell'orecchio no."
    ],
    "male": [
     "Il clown racconta a {A} la sua vita triste, dall'asilo in poi: alla seconda elementare si dorme già."
    ]
   }
  },
  "Bradipo": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il bradipo parte per andare a vedere. Quando arriva hanno già smesso, e {A} gli dice bravo.",
     "Il bradipo sbadiglia verso la soffitta: chi cammina sbadiglia pure lui, e {A} sente solo russare."
    ],
    "scappa": [
     "Il bradipo trova in soffitta la trave perfetta e ci si appende per sempre, lasciando {A}."
    ],
    "ferito": [
     "Il bradipo si lascia cadere dalla botola in braccio a {A}: resta una schiena che scricchiola."
    ],
    "male": [
     "Ai passi il bradipo si attacca al collo di {A} e indica il cancello: ci arrivano piano, ma ci arrivano."
    ]
   },
   "fifa": {
    "ok": [
     "Il bradipo abbraccia {A} lentissimamente: prima che finisca, la fifa si è stufata di aspettare.",
     "Il bradipo sbadiglia in faccia a {A}: i denti imparano il ritmo e smettono di battere."
    ],
    "scappa": [
     "{A} trema troppo in fretta per i gusti del bradipo, che si alza e se ne va. ¦ Arriverà al cancello in primavera."
    ],
    "ferito": [
     "Il bradipo consola {A} appendendosi al collo per ore: passata la fifa, resta il torcicollo."
    ],
    "male": [
     "Il bradipo insegna a {A} a rilassarsi: lezione riuscitissima, e la sveglia suona a mezzogiorno."
    ]
   }
  },
  "Quello che Perde Tutto": {
   "tag": "",
   "passi": {
    "ok": [
     "Lo sbadato sale in soffitta e perde le biglie: il fantasma ci scivola, si siede e non cammina più. {A} esulta.",
     "Cercando gli occhiali, lo sbadato trova le chiavi del fantasma, che pestava per quello. {A} ha pace."
    ],
    "scappa": [
     "Lo sbadato sale a controllare i passi e si perde in soffitta: {A} lo aspetta ancora adesso."
    ],
    "ferito": [
     "Lo sbadato perde l'equilibrio sulla scala della soffitta e il suo zaino cade su {A}: bernoccolo."
    ],
    "male": [
     "Passi di sopra: lo sbadato ha perso le chiavi di casa. {A} aiuta a cercarle in giardino, fino a giorno fatto."
    ]
   },
   "fifa": {
    "ok": [
     "Lo sbadato cerca il suo coraggio nelle tasche, trova due noccioline e le offre a {A}: passa la fifa.",
     "Lo sbadato perde una scarpa, un calzino e il cappello: a {A} viene da ridere e la fifa sparisce."
    ],
    "scappa": [
     "Lo sbadato va a cercare una coperta per {A}, sbaglia porta e finisce a casa sua per sempre."
    ],
    "ferito": [
     "Lo sbadato copre {A} con una coperta, ma era la tovaglia: ora ha le briciole dappertutto, e prudono."
    ],
    "male": [
     "Lo sbadato perde l'orologio e la sveglia: {A} si fida e si alza quando il sole è già alto."
    ]
   }
  },
  "Capra": {
   "tag": "r",
   "passi": {
    "ok": [
     "La capra mangia il lenzuolo del fantasma, che scappa in mutande: {A} non riesce a smettere di ridere.",
     "La capra sale e fa «Beeee!» nelle catene di chi cammina: quello chiede scusa e {A} si rilassa."
    ],
    "scappa": [
     "La capra trova in soffitta un baule di giornali vecchi: se li mangia tutti e saluta {A} dall'abbaino."
    ],
    "ferito": [
     "Ai passi la capra parte a testa bassa e centra {A}: volo nella cesta dei panni e un bernoccolo."
    ],
    "male": [
     "Ai passi la capra scappa nel bosco con la sciarpa di {A} in bocca: inseguimento fino a mattina."
    ]
   },
   "fifa": {
    "ok": [
     "La capra si siede accanto a {A} e mastica con calma: a guardarla la fifa si addormenta.",
     "{A} trema: la capra mastica un bottone del pigiama, e salvare il bottone fa scordare la paura."
    ],
    "scappa": [
     "La capra non sopporta i denti di {A} che battono: esce nel giardino e va a mangiare le rose."
    ],
    "ferito": [
     "La capra consola {A} con una leccata sulla fronte: resta un ciuffo che punta il soffitto."
    ],
    "male": [
     "La capra si sdraia come un materasso peloso: {A} si addormenta e riapre gli occhi a pranzo."
    ]
   }
  },
  "Rana": {
   "tag": "",
   "passi": {
    "ok": [
     "La rana salta in soffitta e fa «CRA!» in faccia al fantasma: ha più paura lui, e {A} non sente più passi.",
     "La rana sale a balzi e con la lingua ruba le catene al fantasma: fine del chiasso, {A} respira."
    ],
    "scappa": [
     "In soffitta c'è una vasca da bagno piena: la rana ci si tuffa, ci fa casa e saluta {A}."
    ],
    "ferito": [
     "La rana torna dalla soffitta con un balzo in faccia a {A}: rimane una macchia verde sul naso."
    ],
    "male": [
     "Ai passi in soffitta la rana salta dalla finestra: {A} la insegue fino allo stagno, e lì si sta meglio."
    ]
   },
   "fifa": {
    "ok": [
     "La rana si gonfia come un pallone proprio davanti a {A}: tanto buffa che la fifa scappa via.",
     "La rana si siede sul palmo di {A}, fresca come un gelato: i denti smettono di battere."
    ],
    "scappa": [
     "{A} trema, la rana crede che sia il terremoto e con tre salti è già nello stagno del vicino."
    ],
    "ferito": [
     "La rana gracida una ninna nanna contro la fifa di {A}: la paura passa, ma parte il singhiozzo."
    ],
    "male": [
     "La rana canta a {A} una ninna nanna, poi arriva tutto il coro dello stagno: si dorme fino a pranzo."
    ]
   }
  },
  "Quella dei Selfie": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la ragazza dei selfie sale col flash e il fantasma scappa. {A} mette «mi piace».",
     "La ragazza dei selfie chiede una foto: il fantasma è in pigiama, si vergogna e sparisce. {A} fa il tifo."
    ],
    "scappa": [
     "La ragazza dei selfie trova un fantasma con trecentomila seguaci e va a fare video con lui, lasciando {A}."
    ],
    "ferito": [
     "La ragazza dei selfie punta il flash verso la soffitta, ma era girato: {A} strizza ancora un occhio."
    ],
    "male": [
     "Ai passi la ragazza dei selfie resta senza batteria: è un'emergenza, {A} l'accompagna a ricaricare in paese."
    ]
   },
   "fifa": {
    "ok": [
     "La ragazza dei selfie fa un video buffo di {A} con le orecchie da coniglio: si ride e passa la fifa.",
     "La ragazza dei selfie insegna a {A} la faccia da foto: il mento smette di tremare."
    ],
    "scappa": [
     "La ragazza dei selfie guarda le foto di {A}, tutte mosse per il tremolio, sbuffa e se ne va."
    ],
    "ferito": [
     "{A} trema e la ragazza dei selfie scatta a dieci centimetri: ora vede pallini bianchi dappertutto."
    ],
    "male": [
     "La ragazza dei selfie chiede a {A} una foto a occhi chiusi, «da calma»: viene benissimo, fino a mezzogiorno."
    ]
   }
  },
  "Nano da Giardino": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: {A} mette il nano da giardino sulle scale. Il fantasma ci inciampa, si offende e torna su.",
     "Il nano da giardino fissa la botola col sorriso: chi cammina si sente spiato, e {A} ha il silenzio."
    ],
    "scappa": [
     "Il fantasma della soffitta cercava un amico che non parlasse: si prende il nano da giardino, e {A} lo perde."
    ],
    "ferito": [
     "Passi in soffitta: {A} fa un salto e atterra sul cappello a punta del nano da giardino. Adesso sta in piedi."
    ],
    "male": [
     "Il nano rotola dalle scale fin oltre il cancello: {A} lo rincorre e il portone si chiude alle spalle."
    ]
   },
   "fifa": {
    "ok": [
     "{A} guarda il nano da giardino, che sorride anche al buio: con un sorriso così la fifa passa.",
     "Il nano sta sulle ginocchia di {A}, pesante come un gatto di gesso: le gambe smettono di tremare."
    ],
    "scappa": [
     "{A} trema, il nano da giardino scivola di mano e rotola nel prato: è tornato al suo lavoro."
    ],
    "ferito": [
     "{A} stringe il nano per farsi coraggio e la punta del cappello lascia un segno sulla guancia."
    ],
    "male": [
     "{A} fissa il nano sorridente per calmarsi: dopo un'ora si dorme a bocca aperta fino a mezzogiorno."
    ]
   }
  },
  "Piccione": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il piccione sporca il lenzuolo al fantasma, che corre a lavarlo. {A} sta in pace.",
     "Il piccione vola di sopra e zampetta a tempo con i passi: il fantasma si confonde, si ferma e {A} esulta."
    ],
    "scappa": [
     "Il piccione trova un abbaino aperto e una piazza piena di briciole: vola via, e addio {A}."
    ],
    "ferito": [
     "Il piccione torna giù dalla soffitta e atterra in testa a {A}: nido provvisorio nei capelli."
    ],
    "male": [
     "Ai passi il piccione vola via con le chiavi di casa di {A}: rincorsa per tutto il paese, fino a mattina."
    ]
   },
   "fifa": {
    "ok": [
     "Il piccione fa su e giù con la testa proprio davanti a {A}: impossibile non ridere.",
     "Il piccione porta a {A} un biglietto con scritto «coraggio» dalla zampetta: la fifa se ne va."
    ],
    "scappa": [
     "Il piccione non sopporta la tremarella di {A}: si alza in volo e torna sul tetto del municipio."
    ],
    "ferito": [
     "Il piccione fa «gru gru» nell'orecchio di {A} per calmare: la paura passa, il «gru gru» no."
    ],
    "male": [
     "Il piccione tuba così a lungo che {A} si addormenta sul davanzale, e si sveglia a mezzogiorno."
    ]
   }
  },
  "Formica": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la formica chiama le sorelle, e portano via il fantasma in fila. {A} saluta col fazzoletto.",
     "Passi in soffitta: la formica entra nel calzino del fantasma, che scappa saltellando. {A} controlla i propri."
    ],
    "scappa": [
     "Passi di sopra: c'è una briciola di panettone del 1800. La formica ha da fare fino a Natale, e {A} lo capisce."
    ],
    "ferito": [
     "La formica va a controllare i passi e torna nel colletto di {A}: prurito fino al mattino."
    ],
    "male": [
     "Passi in soffitta: la formica esce a chiamare rinforzi, e {A} la segue. Al suo passo: arrivano a mezzogiorno."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la formica porta in spalla una briciola grande il triplo di lei. Con un esempio così passa tutto.",
     "A {A} tremano le mani: la formica ci passeggia sopra piano piano e fa il solletico, finché si ride."
    ],
    "scappa": [
     "{A} trema: per la formica è un terremoto. Raccoglie la famiglia, in tutto seimila formiche, e trasloca."
    ],
    "ferito": [
     "La formica consola {A} con un pizzicotto sul polso: paura passata, pelle che pizzica."
    ],
    "male": [
     "La formica mette in fila chicchi di riso, uno dopo l'altro: {A} li conta e dorme fino a tarda mattina."
    ]
   }
  },
  "Zanzara": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la zanzara punge il fantasma sull'alluce, che si siede a grattarsi. {A} si gode la calma.",
     "Passi in soffitta: la zanzara ronza all'orecchio del fantasma, che scappa sul tetto. {A} sa come si sente."
    ],
    "scappa": [
     "La zanzara trova lassù un fantasma a gambe nude e si trasferisce a cena da lui: {A} resta di sotto."
    ],
    "ferito": [
     "Passi in soffitta: la zanzara va a vedere, le viene fame e torna da {A}. Naso a peperone."
    ],
    "male": [
     "Passi in soffitta: la zanzara insegue {A} per le scale, l'atrio, il portone. In giardino ci sono le sorelle."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la zanzara ronza così fastidiosa che si pensa solo a lei, e la paura passa in secondo piano.",
     "{A} trema: la zanzara si posa sulla fronte, uno schiaffo parte da solo, e viene da ridere. Lei è salva."
    ],
    "scappa": [
     "{A} trema: la zanzara non riesce a prendere la mira, e va a cena da qualcuno più fermo."
    ],
    "ferito": [
     "La zanzara consola {A} a modo suo: un bacino sul polpaccio e un prurito che non passa più."
    ],
    "male": [
     "{A} trema: la zanzara ronza, e per non sentirla ci vogliono tre coperte in testa. Sonno fino a mezzogiorno."
    ]
   }
  },
  "Quello che Ha Sempre Freddo": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi di sopra: «Chiudete, c'è corrente!», urla l'amico freddoloso. Il fantasma chiude, e {A} sta in pace.",
     "Passi di sopra: l'amico freddoloso sale con sette maglioni, lo prendono per un orso. {A} sente scappare tutti."
    ],
    "scappa": [
     "Passi in soffitta: lassù passa il tubo della stufa, bollente. L'amico freddoloso lo abbraccia, e {A} aspetta."
    ],
    "ferito": [
     "Passi in soffitta: l'amico freddoloso si spaventa e mette le mani nel collo di {A}. Mani di marmo: brividi."
    ],
    "male": [
     "Passi in soffitta: «A casa mia c'è la stufa», dice l'amico freddoloso. {A} ci pensa un secondo solo."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: l'amico freddoloso crede che sia il gelo e offre tre coperte di lana. La paura finisce.",
     "A {A} battono i denti: l'amico freddoloso batte i suoi il doppio più forte, e scoppia la risata."
    ],
    "scappa": [
     "{A} trema: «Vedi che fa freddo?», dice l'amico freddoloso. Finalmente ha ragione, e va a casa."
    ],
    "ferito": [
     "{A} trema: l'amico freddoloso si scalda i piedi addosso, e sono due ghiaccioli. Paura via, brividi doppi."
    ],
    "male": [
     "L'amico freddoloso accende due stufe e due borse calde: {A} si appisola al calduccio fino al pomeriggio."
    ]
   }
  },
  "Quello che Canta Male": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi in soffitta: l'amico stonato attacca una canzone, e il fantasma fa le valigie. {A} lo invidia un po'.",
     "Passi in soffitta: l'amico stonato canta più forte, e il fantasma bussa: «Si può dormire?». {A} chiede scusa."
    ],
    "scappa": [
     "Passi di sopra: c'è un fantasma sordo che applaude. L'amico stonato ha trovato il suo pubblico, e {A} la pace."
    ],
    "ferito": [
     "Contro i passi l'amico stonato fa un acuto nell'orecchio di {A}: ora sente solo un fischio."
    ],
    "male": [
     "Passi di sopra: l'amico stonato apre il karaoke a tutto volume e {A} scappa a gambe levate fino a casa."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: l'amico stonato canta la canzone del cuore così male che si ride fino alle lacrime.",
     "A {A} battono i denti: l'amico stonato prende un do altissimo, e al confronto la villa fa meno paura."
    ],
    "scappa": [
     "L'amico stonato vede {A} tremare, pensa che sia emozione per la sua voce e corre a fare il provino."
    ],
    "ferito": [
     "L'amico stonato intona una ninna nanna: la paura passa, ma a {A} resta un tremolio all'orecchio."
    ],
    "male": [
     "L'amico stonato canta per tre ore di fila: {A} mette i tappi, russa e riapre gli occhi a mezzogiorno."
    ]
   }
  },
  "Pecorella Smarrita": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi di sopra: la pecorella ci finisce per sbaglio e fa «beee». Il fantasma la culla, e {A} non lo sente più.",
     "Passi in soffitta: il fantasma conta la pecorella: una. Poi ricomincia: una. {A} lo sente russare."
    ],
    "scappa": [
     "Passi in soffitta: la pecorella va a vedere, e si perde. {A} doveva aspettarselo, dal nome."
    ],
    "ferito": [
     "Passi in soffitta: la pecorella salta in braccio a {A}, tutta lana. Starnuti a raffica fino all'alba."
    ],
    "male": [
     "Passi in soffitta: la pecorella scappa, {A} la rincorre. Un prato, un altro, e chissà dov'è la villa."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la pecorella smarrita si raggomitola addosso come una coperta calda, e torna la calma.",
     "A {A} battono i denti: la pecorella fa «bee» a tempo con i denti, e viene da ridere."
    ],
    "scappa": [
     "{A} trema: la pecorella va a cercare aiuto. Non torna: si è persa, ma con le migliori intenzioni."
    ],
    "ferito": [
     "La pecorella consola {A} con una bella testata affettuosa sulla pancia: coraggio tornato, fiato no."
    ],
    "male": [
     "La pecorella si conta da sola a voce alta: alla quarta {A} russa e si sveglia che è già mezzogiorno."
    ]
   }
  },
  "Pesce Palla di Gomma": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: {A} lancia il pesce palla di gomma nella botola, fa «sbonk» e il fantasma fila via.",
     "Passi in soffitta: il pesce palla di gomma cade di mano a {A} e fa «squiiik». Lassù, silenzio."
    ],
    "scappa": [
     "Il pesce palla di gomma rimbalza in soffitta, si incastra tra due travi e {A} non lo vede più."
    ],
    "ferito": [
     "Il pesce palla di gomma sbatte sul soffitto dopo il lancio e ricade sul naso di {A}: rosso come un peperone."
    ],
    "male": [
     "Passi di sopra: il pesce palla di gomma rimbalza fuori dalla finestra e {A} lo insegue fino a casa."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: basta strizzare il pesce palla di gomma, fa la faccia offesa e viene da ridere.",
     "A {A} tremano le mani: il pesce palla di gomma si gonfia e si sgonfia come un respiro, e il respiro torna."
    ],
    "scappa": [
     "Il pesce palla di gomma, strizzato troppo forte da {A}, fa «pfff», si sgonfia e finisce nel cestino."
    ],
    "ferito": [
     "{A} trema e strizza il pesce palla di gomma: la paura passa, ma lo spruzzo arriva dritto in un occhio."
    ],
    "male": [
     "{A} trema e abbraccia il pesce palla di gomma: gonfio, tondo, un cuscino perfetto. Fino a mezzogiorno."
    ]
   }
  },
  "Quello che Dice «Te l'Avevo Detto»": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi in soffitta: «È un ghiro», dice il saputello. È un ghiro. {A} sente dire «Te l'avevo detto» sei volte.",
     "Passi di sopra: il saputello spiega al fantasma come si infesta bene. Il fantasma trasloca, {A} lo invidia."
    ],
    "scappa": [
     "Passi in soffitta: il saputello trova un fantasma saputello. Discutono ancora, e {A} non sa chi ha ragione."
    ],
    "ferito": [
     "Passi in soffitta: «Attenzione al gradino», dice il saputello a {A}, dopo il gradino. ¦ Te l'avevo detto."
    ],
    "male": [
     "Passi di sopra: «Te l'avevo detto di restare a casa», dice il saputello, e {A} finalmente gli dà retta."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: «Te l'avevo detto», fa il saputello. E per non dargli soddisfazione il tremore smette.",
     "A {A} battono i denti: il saputello predica sul freddo, e la noia spegne la paura."
    ],
    "scappa": [
     "Il saputello vede {A} tremare, dice «Visto?», incassa la vittoria e va via soddisfatto."
    ],
    "ferito": [
     "{A} trema: il saputello dice «Te l'avevo detto» senza fermarsi mai. Paura passata, ma l'occhio trema."
    ],
    "male": [
     "{A} trema: il saputello elenca tutte le volte che ha avuto ragione. È lunga: si finisce a mezzogiorno."
    ]
   }
  },
  "Cavalletta": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: la cavalletta salta addosso al fantasma, che salta più in alto di lei. {A} dà la medaglia.",
     "Passi in soffitta: la cavalletta suona con le zampette, il fantasma si siede ad ascoltare, e {A} pure."
    ],
    "scappa": [
     "La cavalletta salta in soffitta, trova una finestra aperta sul prato e non torna più da {A}."
    ],
    "ferito": [
     "Passi di sopra: la cavalletta salta per lo spavento e finisce nel pigiama di {A}. Ballo obbligato per un'ora."
    ],
    "male": [
     "Passi di sopra: la cavalletta salta dalla finestra, {A} la rincorre nel prato e il portone si chiude."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: la cavalletta fa un salto da record sul tavolo, si inchina e la paura si dimentica.",
     "A {A} battono i denti: la cavalletta strofina le zampe e suona un ritmo allegro. I denti lo seguono ridendo."
    ],
    "scappa": [
     "La cavalletta vede {A} tremare tutto il tavolo, si spaventa e salta fino al giardino dei vicini."
    ],
    "ferito": [
     "{A} trema: la cavalletta salta sul naso per consolare. Paura passata, singhiozzo arrivato."
    ],
    "male": [
     "La cavalletta canta il cri cri delle notti d'estate: {A} chiude gli occhi e li riapre a mezzogiorno."
    ]
   }
  },
  "Pupazzo di Neve in Ghiacciaia": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il pupazzo di neve stringe la mano al fantasma, che corre a mettersi i guanti. {A} respira.",
     "Passi in soffitta: il pupazzo di neve lancia una palla nella botola, splat. {A} sente «Mi arrendo»."
    ],
    "scappa": [
     "Passi in soffitta: lassù c'è il camino, fa caldo. Il pupazzo torna in ghiacciaia, e a {A} lascia la carota."
    ],
    "ferito": [
     "Passi in soffitta: il pupazzo si gira di scatto e il naso di carota centra {A}. ¦ Nell'occhio, per giunta."
    ],
    "male": [
     "Passi in soffitta: il pupazzo comincia a sciogliersi per la fifa, e {A} lo porta di corsa nel freezer di casa."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il pupazzo di neve si mette il cappello di traverso e fa la smorfia. Si ride di cuore.",
     "A {A} battono i denti: il pupazzo mostra che lui di freddo se ne intende, e per paragone qui si sta caldi."
    ],
    "scappa": [
     "{A} trema: il pupazzo di neve pensa che faccia freddo, si offende e torna in ghiacciaia, dove si sta bene."
    ],
    "ferito": [
     "Il pupazzo consola {A} con un abbraccio gelato: paura sparita, naso che cola."
    ],
    "male": [
     "{A} trema: il pupazzo racconta la vita di un fiocco di neve, tutta. Al disgelo è già mezzogiorno."
    ]
   }
  },
  "Quello Fissato con le Pulizie": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: «Ci si toglie le scarpe!», urla l'amico delle pulizie. {A} sente un fantasma in calzini.",
     "Passi in soffitta: l'amico delle pulizie dà la cera, e il fantasma scivola fino al tetto. {A} sente «Uuuh»."
    ],
    "scappa": [
     "Passi di sopra: c'è polvere di trecento anni. L'amico delle pulizie piange di gioia e non scende più da {A}."
    ],
    "ferito": [
     "L'amico delle pulizie spazza la soffitta contro i passi e la nuvola cade su {A}: starnuti a raffica."
    ],
    "male": [
     "Passi in soffitta: l'amico delle pulizie ha finito il sapone, e {A} va a comprarlo. Il negozio apre alle nove."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: l'amico delle pulizie mette in mano uno straccio e, spolvera spolvera, la paura va via.",
     "A {A} tremano le mani: l'amico fissato spiega l'ordine dei calzini nel cassetto. La noia vince la paura."
    ],
    "scappa": [
     "{A} trema e la torta si sbriciola sul tappeto: l'amico delle pulizie non regge, e se ne va."
    ],
    "ferito": [
     "L'amico delle pulizie spruzza il detergente al limone per calmare i nervi: {A} lacrima a fontana."
    ],
    "male": [
     "L'amico delle pulizie stende lenzuola fresche e profumate: {A} si infila dentro e dorme fino al pomeriggio."
    ]
   }
  },
  "Amico che Arriva Sempre Tardi": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: l'amico ritardatario dice «Arrivo!», e arriva quando il fantasma dorme già. {A} pure.",
     "Passi in soffitta: era l'amico ritardatario, che cercava la porta da un'ora. {A} gli apre."
    ],
    "scappa": [
     "Passi in soffitta: «Vado e torno», dice l'amico ritardatario. {A} lo conosce, e non aspetta."
    ],
    "ferito": [
     "Passi in soffitta: l'amico ritardatario arriva di corsa e apre la porta sul naso di {A}. Puntuale, stavolta."
    ],
    "male": [
     "Passi di sopra: l'amico ritardatario suona il clacson, «Dai, scendi!». {A} esce, e il portone si chiude."
    ]
   },
   "fifa": {
    "ok": [
     "A {A} battono i denti: l'amico ritardatario arriva adesso, e si spaventa per i passi di prima. Che ridere.",
     "{A} trema: l'amico ritardatario arriva col gelato, ed è ormai una bibita. Si ride, e la paura passa."
    ],
    "scappa": [
     "L'amico ritardatario vede {A} tremare, promette «torno subito» e tutti sanno che non torna."
    ],
    "ferito": [
     "L'amico ritardatario irrompe gridando «Eccomi!» accanto a {A}: paura vecchia via, spavento nuovo."
    ],
    "male": [
     "{A} aspetta l'amico ritardatario col caffè del coraggio, si addormenta e riapre gli occhi a mezzogiorno."
    ]
   }
  },
  "Quello che Ride da Solo": {
   "tag": "r",
   "passi": {
    "ok": [
     "Passi in soffitta: l'amico che ride da solo comincia, il fantasma si offende e smette. {A} non ride, per ora.",
     "Passi in soffitta: l'amico che ride da solo scoppia a ogni passo, finché ride pure il fantasma, e poi {A}."
    ],
    "scappa": [
     "L'amico che ride da solo trova un fantasma che racconta barzellette e non scende più: {A} resta di sotto."
    ],
    "ferito": [
     "Passi in soffitta: l'amico che ride da solo si piega in due e dà una testata a {A}. Ride anche di questo."
    ],
    "male": [
     "Passi di sopra: la risata dell'amico non si ferma, {A} non ne può più e va a dormire dalla nonna."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: l'amico che ride da solo scoppia senza motivo, e la risata è così contagiosa che passa tutto.",
     "A {A} battono i denti: l'amico ride di un tappo di bottiglia, e nessuno si ricorda più la paura."
    ],
    "scappa": [
     "{A} trema: l'amico che ride da solo ride tanto che deve uscire a prendere aria. Si sente ancora, lontano."
    ],
    "ferito": [
     "L'amico che ride da solo fa il solletico: la paura passa, ma a {A} resta un singhiozzo ostinato."
    ],
    "male": [
     "{A} trema: l'amico che ride da solo ride pure nel sonno, il divano dondola come una culla. Mezzogiorno."
    ]
   }
  },
  "Burattino": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi di sopra: il burattino pesta coi piedi di legno, più forte. Il fantasma si arrende, e {A} chiede tregua.",
     "Passi di sopra: «Qui non c'è nessuno», dice il burattino. Il naso arriva fino alla botola, e {A} sente «Ahi»."
    ],
    "scappa": [
     "Passi di sopra: c'è un teatrino, con la parte già scritta. Il burattino resta, e {A} applaude da giù."
    ],
    "ferito": [
     "Passi in soffitta: «Non ho paura», dice il burattino, e il naso cresce. Di fronte c'era {A}: bernoccolo."
    ],
    "male": [
     "Passi in soffitta: «La porta non si chiude da sola», dice il burattino, e {A} esce a vedere. Il naso cresce."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: «Neanche io ho paura», dice il burattino, e il naso arriva al muro. Si ride, e passa.",
     "A {A} battono i denti: il burattino batte le ginocchia di legno a tempo, e nasce un concerto allegro."
    ],
    "scappa": [
     "{A} trema: «Resto qui con te», dice il burattino, e il naso si allunga. Infatti se ne va."
    ],
    "ferito": [
     "Il burattino consola {A} dandogli una nasata di legno: paura via, bozzo sulla fronte."
    ],
    "male": [
     "{A} trema: «È già mattina, si può uscire», dice il burattino. Il naso cresce, ma la porta è già chiusa."
    ]
   }
  },
  "Granchio": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: il granchio sale di lato e pizzica un alluce. {A} sente un urlo, poi più niente.",
     "Passi in soffitta: il granchio batte le chele come nacchere, il fantasma balla in silenzio, e {A} pure."
    ],
    "scappa": [
     "Passi in soffitta: c'è una perdita, e sotto un secchio pieno. Per il granchio è il mare: {A} aspetta."
    ],
    "ferito": [
     "Il granchio va a controllare i passi, scivola e cade sul naso di {A} con le chele aperte: ahi!"
    ],
    "male": [
     "Passi di sopra: il granchio parte di lato verso il mare, {A} lo insegue e finisce a casa sua."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il granchio fa la danza delle chele sul tavolo, di lato e indietro. Impossibile non ridere.",
     "A {A} tremano le mani: il granchio afferra un dito piano piano e fa compagnia. La calma torna."
    ],
    "scappa": [
     "Il granchio vede le gambe di {A} che ballano, pensa che sia un'alta marea e scappa nel lavandino."
    ],
    "ferito": [
     "{A} trema: il granchio dà la mano per consolare. Paura passata, dito rosso come lui."
    ],
    "male": [
     "{A} trema: «Seguimi», fa il granchio, e cammina di lato. Di lato c'era il portone, poi la strada."
    ]
   }
  },
  "Oca di Peluche": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: {A} lancia l'oca di peluche nella botola, fa «qua qua» e il fantasma scappa.",
     "Passi in soffitta: {A} mette l'oca di peluche in cima alla scala, a guardia. Quell'occhio storto funziona."
    ],
    "scappa": [
     "L'oca di peluche finisce dietro un baule in soffitta, e a {A} rimane in mano una piuma."
    ],
    "ferito": [
     "Passi in soffitta: {A} lancia l'oca di peluche, che rimbalza e torna indietro. Il becco era la parte dura."
    ],
    "male": [
     "Passi in soffitta: {A} scappa a casa, con l'oca di peluche sottobraccio. Voleva andare lei, dice."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: l'oca di peluche ha un occhio di bottone storto, così buffo che la paura passa.",
     "A {A} tremano le mani: l'oca di peluche è morbida da stringere come un cuscino, e il tremore si ferma."
    ],
    "scappa": [
     "{A} trema e stringe l'oca di peluche: la cucitura cede, e nevica imbottitura."
    ],
    "ferito": [
     "{A} si asciuga il viso sull'oca di peluche per calmarsi: paura via, lanugine nel naso."
    ],
    "male": [
     "L'oca di peluche è un cuscino così soffice che {A} ci si appisola sopra per tutta la mattina."
    ]
   }
  },
  "Quello che Vuole Andare a Casa": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi in soffitta: «Voglio andare a casa!», urla l'amico. «Anch'io!», risponde il fantasma. {A} li consola.",
     "Passi di sopra: l'amico chiede al fantasma un passaggio fino a casa. Quello finge di non esserci, e {A} ride."
    ],
    "scappa": [
     "L'amico che vuole andare a casa sente i passi e, finalmente, ha la scusa: saluta {A} e se ne va."
    ],
    "ferito": [
     "Passi in soffitta: l'amico che vuole andare a casa stringe il braccio a {A}. Formicolio fino all'alba."
    ],
    "male": [
     "Passi di sopra: l'amico che vuole andare a casa insiste così tanto che {A} chiama l'auto per tutti e due."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: l'amico elenca le cose che gli mancano di casa, ciabatte e telecomando, e si ride insieme.",
     "A {A} battono i denti, ma l'amico che vuole andare a casa trema il doppio: per consolare lui passa la paura."
    ],
    "scappa": [
     "{A} trema e l'amico che vuole andare a casa non aspettava altro: prende il giubbotto e saluta."
    ],
    "ferito": [
     "L'amico che vuole andare a casa si lamenta tanto che a {A} viene il mal di testa. Paura passata, però."
    ],
    "male": [
     "«Andiamo?» per la ventesima volta, e {A} cede: la nottata finisce nel letto di casa, sotto le coperte."
    ]
   }
  },
  "Robottino Giocattolo Scarico": {
   "tag": "",
   "passi": {
    "ok": [
     "Passi di sopra: il robottino fa «in...tru...so», pianissimo. Il fantasma si commuove, e {A} pure.",
     "Passi in soffitta: il robottino cade dalla mensola, clonk. {A} salta, ma il fantasma salta di più."
    ],
    "scappa": [
     "Passi in soffitta: il robottino parte coraggioso, un passo, due. A metà scala si scarica, e {A} lo saluta."
    ],
    "ferito": [
     "Passi in soffitta: il robottino si sveglia, marcia dritto e trova l'alluce di {A}. ¦ Era l'ultima pila."
    ],
    "male": [
     "Passi in soffitta: il robottino serve subito, ma vuole le pile. {A} esce a comprarle, e il portone si chiude."
    ]
   },
   "fifa": {
    "ok": [
     "{A} trema: il robottino sussurra «co...rag...gio» al rallentatore, così buffo che la paura passa.",
     "{A} trema: il robottino va caricato a manovella, giro dopo giro, e a forza di girare la paura passa."
    ],
    "scappa": [
     "Il robottino finisce la carica mentre {A} trema, si spegne e nessuno riesce più a riaccenderlo."
    ],
    "ferito": [
     "{A} trema e scuote il robottino: lui si accende e pizzica. Paura via, dito rosso."
    ],
    "male": [
     "Il robottino fa la ninna col carillon rotto: {A} dorme sul tappeto fino a sole alto."
    ]
   }
  },
  "Stanza Segreta dietro la Libreria": {
   "tag": "",
   "cantina": {
    "ok": [
     "Qualcosa sale dalla cantina: {A} tira il libro giusto, la libreria gira e il mostro trova solo romanzi.",
     "Toc toc dalla cantina sugli scaffali: da dietro la libreria {A} risponde «silenzio!» e tutto tace."
    ],
    "perde": [
     "Sale qualcosa dalla cantina e {A} tira dieci libri a caso: la libreria crolla, e la stanza non è più segreta."
    ],
    "ferito": [
     "Una botte sale dalla cantina, la libreria gira di scatto e a {A} resta un bernoccolo da enciclopedia."
    ],
    "male": [
     "La porta della cantina cigola, {A} tira il libro sbagliato e uno scivolo porta dritto in giardino. ¦ Ciao!"
    ]
   },
   "bambola": {
    "ok": [
     "La bambola è a un passo, ma {A} sparisce dietro la libreria: lei si mette a sfogliare un giornaletto.",
     "Quando la bambola arriva, dalla stanza segreta {A} le passa un libro di fiabe: si addormenta lei."
    ],
    "perde": [
     "La bambola impara a far girare la libreria: ora ci prende il tè, e {A} deve cercarsi un altro posto."
    ],
    "ferito": [
     "La bambola tira il libro segreto mentre {A} si appoggia alla libreria: giro a sorpresa e testa che gira."
    ],
    "male": [
     "La bambola rimette i libri in ordine e la stanza segreta si sigilla: {A} esce dal retro e va a casa."
    ]
   },
   "finale": [
    "Uno spiraglio di sole passa tra due libri: {A} spinge la libreria, saluta il gallo e ha vinto la scommessa!",
    "È l'alba: la libreria si apre e gli amici vedono uscire {A} con un romanzo in mano. Scommessa vinta!"
   ]
  },
  "Cassaforte Gigante": {
   "tag": "",
   "cantina": {
    "ok": [
     "Dalla cantina sale un mostro e gira la manopola: {A} dalla cassaforte fa «sbagliato!» e quello molla.",
     "Sale qualcosa: {A} si chiude in cassaforte e il mostro, che cercava monete, torna giù a zampe vuote."
    ],
    "perde": [
     "Il mostro della cantina scambia la cassaforte per il suo baule: {A} salta fuori appena in tempo."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} chiude il portellone in fretta e ci lascia dentro il ciuffo: taglio nuovo."
    ],
    "male": [
     "La cosa della cantina sbatte lo sportello e la serratura scatta: il fabbro libera {A} a mezzogiorno. ¦ Con calma."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola gira a caso la rotella: {A} dentro la cassaforte conta le monete di cioccolato.",
     "Davanti alla cassaforte la bambola sente «bip bip, allarme»: {A} fa così bene la sirena che lei scappa."
    ],
    "perde": [
     "La bambola gira la rotella, azzecca i numeri e ci mette le sue scarpine: per {A} non c'è più posto."
    ],
    "ferito": [
     "La bambola bussa sul metallo, dentro rimbomba e a {A} restano le orecchie che fanno «dong»."
    ],
    "male": [
     "La bambola spinge la cassaforte, che ha le rotelle, fino in giardino: {A} esce, e il portone è chiuso."
    ]
   },
   "finale": [
    "Il gallo canta, lo sportellone si apre e {A} esce con una medaglia di cioccolato: ha vinto.",
    "All'alba la cassaforte scatta da sola e ne sbuca {A}: il tesoro della notte è la vittoria!"
   ]
  },
  "Torre della Villa": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Sale la cosa della cantina, {A} dalla torre fa rotolare giù una palla: quella la insegue fino in fondo.",
     "Un mostro sale dalla cantina, guarda i duecento scalini della torre di {A} e decide che ha male ai piedi."
    ],
    "perde": [
     "La cosa della cantina toglie un mattone alla volta: la torre di {A} si abbassa fino a fare da sgabello."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} corre su per la torre di fretta e in cima ha le gambe di gelatina."
    ],
    "male": [
     "Sale la cosa della cantina, {A} si cala dalla torre con la corda delle bandiere: atterra oltre il cancello."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola chiama dal basso: {A} butta giù una treccia finta, come nelle fiabe, e lei si mette a pettinarla.",
     "Con la bambola ai primi gradini, {A} si affaccia dalla torre e le lancia un aeroplanino: lei lo insegue."
    ],
    "perde": [
     "La bambola decide che la torre è il suo castello da principessa e appende le tendine: {A} deve scendere."
    ],
    "ferito": [
     "La bambola suona la campanella della torre, e la testa di {A} era lì accanto: ora fa «din» quando annuisce."
    ],
    "male": [
     "La bambola sale, {A} si aggrappa alla bandiera della torre, tira vento: atterraggio nel paese vicino."
    ]
   },
   "finale": [
    "Dalla torre {A} vede il sole spuntare prima di tutti i vicini: la scommessa è vinta!",
    "All'alba il gallo si posa sulla torre proprio accanto a {A} e canta la vittoria a squarciagola."
   ]
  },
  "Passaggio Segreto nel Muro": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale la cosa della cantina, {A} fa toc toc da dentro il muro: quella apre tutte le porte, tranne una.",
     "Sale qualcosa: {A} entra nel muro e sbuca alle sue spalle. «Bu!», e il mostro ruzzola giù per le scale."
    ],
    "perde": [
     "La cosa della cantina si appoggia al mattone segreto e si apre tutto: il passaggio di {A} ora è un corridoio."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si infila nel passaggio e il muro si richiude: mezzo secondo prima del naso."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} corre nel passaggio segreto e sbuca nel bar del paese. ¦ Cornetti caldi."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola bussa al muro, {A} risponde «chi è?» da dentro la parete e lei corre a chiamare il Conte.",
     "La bambola cerca dappertutto, {A} dal muro le soffia sul collo di porcellana e lei si mette a ridere."
    ],
    "perde": [
     "La bambola trova il mattone che si muove e ci infila il lettino: il passaggio di {A} è occupato."
    ],
    "ferito": [
     "La bambola preme il mattone proprio mentre {A} si appoggia: la parete gira, e gira ancora tutto."
    ],
    "male": [
     "Il passaggio è lungo, buio e caldo: {A} si siede ad aspettare la bambola e si sveglia a mezzogiorno."
    ]
   },
   "finale": [
    "Dalla fessura tra due mattoni entra il sole: {A} spinge la parete e ha vinto la scommessa.",
    "È l'alba: il muro si apre e {A} sbuca con la polvere in testa e le braccia al cielo. Vittoria!"
   ]
  },
  "Rifugio sotto il Pavimento": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il barattolo dei cetrioli saltella sulle assi: {A}, dal rifugio di sotto, gli fa toc toc e quello scappa.",
     "Qualcosa sale le scale: {A} si cala sotto le assi e lì trova le merendine dimenticate dal Conte. ¦ Festa!"
    ],
    "perde": [
     "La cosa della cantina pesta il pavimento, le assi cedono e il rifugio di {A} diventa un buco in salotto."
    ],
    "ferito": [
     "Dalla cantina arrivano passi sulle assi: tutta la polvere cade nel rifugio e {A} starnutisce a catena."
    ],
    "male": [
     "Cigola la cantina e {A} scava un tunnel dal rifugio fino al capolinea del bus. ¦ Si parte."
    ]
   },
   "bambola": {
    "ok": [
     "«Dove sei?», canta la bambola sulle assi: {A} sotto il pavimento non fiata, e lei se ne va.",
     "La bambola si avvicina, ma da sotto il pavimento {A} fa toc toc: lei va ad aprire la porta d'ingresso."
    ],
    "perde": [
     "La bambola infila un ditino tra le assi e riempie di cuscinetti il rifugio di {A}: ormai è suo."
    ],
    "ferito": [
     "La bambola salta sulle assi per gioco, e la botola sbatte sulla testa di {A}: spunta un bel bernoccolo."
    ],
    "male": [
     "La bambola fa il tè sopra la botola e non si alza più: {A} scava fino in giardino e saluta tutti."
    ]
   },
   "finale": [
    "Il sole filtra tra le assi e solletica il naso di {A}: un colpo alla botola, ed è vittoria!",
    "Canta il gallo, il tappeto si solleva e {A} esce da sotto il pavimento tra gli applausi: ha vinto."
   ]
  },
  "Soffitta con la Scala che si Ritira": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina cerca la scala, ma {A} l'ha tirata su: saltella un po', poi si annoia.",
     "Qualcosa sale dalla cantina: {A} ritira la scala e dalla botola fa ciao. ¦ Qui si sale solo su invito."
    ],
    "perde": [
     "Il mostro della cantina tira la corda finché si strappa: la soffitta di {A} resta aperta per sempre."
    ],
    "ferito": [
     "Sale la cosa della cantina, {A} tira su la scala di corsa e il naso resta tra due gradini."
    ],
    "male": [
     "Sale la cosa della cantina: {A} esce dall'abbaino, scivola sul tetto e atterra nel prato, sul morbido."
    ]
   },
   "bambola": {
    "ok": [
     "Scala ritirata: la bambola guarda in su e {A} le cala un biscotto col filo. Lei se ne va sazia.",
     "La bambola aspetta sotto la botola: {A} butta giù una manciata di coriandoli, e lei li conta fino al mattino."
    ],
    "perde": [
     "La bambola salta, si appende alla corda e la soffitta di {A} non è più un segreto: ci dorme lei."
    ],
    "ferito": [
     "Arriva la bambola, {A} tira su la scala troppo in fretta: un gradino sul mento."
    ],
    "male": [
     "La bambola chiude la botola da sotto: {A} esce dall'abbaino, scende dalla grondaia e va a casa."
    ]
   },
   "finale": [
    "Il sole entra dall'abbaino della soffitta: {A} cala la scala come un tappeto rosso e ha vinto.",
    "All'alba la scala scende con un tonfo e {A} la percorre tra gli applausi: la scommessa è vinta."
   ]
  },
  "Letto a Baldacchino con le Tende": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale la cosa della cantina, {A} chiude le tende del letto e spegne la candela: quella dice «Scusi» ed esce.",
     "Sale la cosa della cantina: {A}, dietro le tende, russa come un re. Quella fa l'inchino e torna giù."
    ],
    "perde": [
     "La cosa della cantina si fa un mantello con le tende del letto: {A} resta sul materasso, in vetrina."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si tuffa sul letto, rimbalza e tocca il baldacchino con la testa."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} chiude le tende. Buio, piume, silenzio: ci si sveglia a mezzogiorno."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola sale sul letto, {A} le rimbocca la coperta di raso: si addormenta lei, col pollice in bocca.",
     "Dietro le tende del baldacchino {A} fa lo spettacolo di ombre con le mani: la bambola applaude e se ne va."
    ],
    "perde": [
     "La bambola si sistema nel letto a baldacchino con trenta peluche: per {A} non resta neanche un cuscino."
    ],
    "ferito": [
     "La bambola tira il cordone delle tende e {A} si ritrova con la nappa in testa: capelli a pagoda."
    ],
    "male": [
     "La bambola tira il cordone sbagliato: il letto si inclina come uno scivolo, e {A} esce dalla finestra."
    ]
   },
   "finale": [
    "Il sole apre uno spiraglio nelle tende: {A} le spalanca come un sipario e ha vinto la scommessa.",
    "È l'alba: gli amici scostano le tende e {A} li saluta con la cuffia da notte in testa. Vinto!"
   ]
  },
  "Torretta dell'Orologio": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Sale un mostro dalla cantina: {A} dalla torretta suona la campana e quello si tappa le orecchie.",
     "Sale la cosa della cantina: {A} sposta le lancette sulle otto, e quella corre a letto, è mattina."
    ],
    "perde": [
     "La cosa della cantina stacca le lancette, le servono da sci: dal buco che resta {A} si vede benissimo."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si aggrappa alla campana, che suona: nelle orecchie è sempre mezzogiorno."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} si aggrappa alla lancetta: alle sei e mezza tocca terra. In strada."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola sale a contare i rintocchi: {A} la fa ricominciare da capo ogni volta che arriva a undici.",
     "La bambola guarda gli ingranaggi, {A} li fa girare piano e lei resta a guardare la giostra delle ruote."
    ],
    "perde": [
     "La bambola si siede sulla lancetta come su un'altalena: tutti guardano in su, e {A} si vede benissimo."
    ],
    "ferito": [
     "La bambola tira il batacchio e {A} si ritrova dentro il DONG: ora parla a rintocchi."
    ],
    "male": [
     "La bambola porta avanti l'orologio di cinque ore: {A} sente le sette ed esce a festeggiare, al buio."
    ]
   },
   "finale": [
    "Dalla torretta {A} vede sorgere il sole e suona la campana: tutto il paese sa che ha vinto.",
    "All'alba l'orologio batte le sei, {A} si affaccia sventolando una calza e la scommessa è vinta."
   ]
  },
  "Stanza del Maggiordomo": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale qualcosa dalla cantina, {A} suona il campanello del maggiordomo: la cosa si scusa e va via.",
     "Dalla cantina sale un mostro, {A} dalla stanza del maggiordomo gli porge un grembiule: ora lava i piatti."
    ],
    "perde": [
     "Il mostro della cantina cerca lavoro: si prende la stanza del maggiordomo e {A} deve sloggiare."
    ],
    "ferito": [
     "Sale qualcosa dalla cantina e {A} si tuffa sotto il letto del maggiordomo, che è bassissimo: bernoccolo."
    ],
    "male": [
     "Sale la cosa della cantina, e il regolamento del maggiordomo dice «in caso di mostri, a casa». {A} ubbidisce."
    ]
   },
   "bambola": {
    "ok": [
     "Ecco la bambola: {A} le serve il tè sul vassoio d'argento del maggiordomo e lei va in estasi.",
     "Sulla porta del maggiordomo {A} appende «Non disturbare»: la bambola legge e torna indietro."
    ],
    "perde": [
     "La bambola suona cento volte il campanello del maggiordomo: ormai tutti sanno dov'è la stanza di {A}."
    ],
    "ferito": [
     "La bambola suona il campanello del maggiordomo accanto a {A} per un'ora: adesso ogni parola fa «drin»."
    ],
    "male": [
     "La bambola scambia {A} per il maggiordomo e ordina la spesa: si esce col cestino, e il negozio apre all'alba."
    ]
   },
   "finale": [
    "Il sole entra dal finestrino della stanza del maggiordomo: {A} si serve la colazione e ha vinto!",
    "È l'alba: suona il campanello, gli amici aprono e {A} annuncia con un inchino «ho vinto la scommessa»."
   ]
  },
  "Osservatorio sul Tetto": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Il mostro della cantina sale fin sul tetto, {A} gli punta il telescopio sulla luna: resta incantato.",
     "Sale la cosa della cantina, {A} chiude la cupola: quella bussa, guarda le stelle da fuori e ha freddo. Scende."
    ],
    "perde": [
     "La cosa della cantina svita telescopio e cupola e se li porta giù: {A} resta sul tetto senza tetto."
    ],
    "ferito": [
     "Scappando dalla cosa della cantina verso l'osservatorio, {A} sbatte nel telescopio e vede le stelle."
    ],
    "male": [
     "Il mostro della cantina si prende l'osservatorio: {A} scende dalla grondaia, ferma un taxi e va."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola arriva in osservatorio: {A} le mostra Saturno, lei resta col naso all'insù e scorda la caccia.",
     "Dalla cupola {A} vede la bambola arrivare da lontano e cambia finestra ogni volta: partita vinta."
    ],
    "perde": [
     "La bambola decide che vuole fare l'astronauta e si installa al telescopio: l'osservatorio di {A} è suo."
    ],
    "ferito": [
     "La bambola gira la cupola come una giostra con {A} dentro: adesso il pavimento non sta più fermo."
    ],
    "male": [
     "La bambola vuole vedere la cometa: {A} la cerca col telescopio, cerca, cerca, e si sveglia a mezzogiorno."
    ]
   },
   "finale": [
    "Dal tetto {A} vede il sole prima di chiunque altro: la scommessa è vinta.",
    "La cupola si apre sull'alba e {A} grida «vittoria!» al telescopio, agli amici e al gallo."
   ]
  },
  "Cella Frigorifera Spenta": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina apre la cella e {A} dice «Chiuso per ferie»: quella richiude, educata.",
     "Qualcosa risale dalla cantina: {A} nella cella spenta batte i ganci come campane e quello scappa."
    ],
    "perde": [
     "La cosa della cantina riaccende la cella: {A} esce subito, con le sopracciglia di brina."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} entra nella cella di corsa e un prosciutto dà il benvenuto. Sul naso."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} chiude la cella da dentro. Il tecnico passa a mezzogiorno."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola sbircia nella cella spenta, {A} le dice che dentro fa freddo: lei va a prendere il golfino.",
     "La bambola apre la cella e {A} le offre un gelato che non c'è: lei lo lecca, contenta, e se ne va."
    ],
    "perde": [
     "La bambola appende i vestitini ai ganci della cella: è il suo armadio e {A} non ci sta più."
    ],
    "ferito": [
     "La bambola tocca il termostato e parte un soffio gelido: {A} batte i denti a ritmo di tip tap."
    ],
    "male": [
     "La bambola attacca «Fuori servizio» sulla cella: {A} lo prende come un ordine, esce dal retro e va a casa."
    ]
   },
   "finale": [
    "Il sole entra dall'oblò della cella spenta: {A} esce con la sciarpa e ha vinto.",
    "All'alba la porta pesante si apre con un sospiro: esce {A}, frizzante come una bibita, e ha vinto."
   ]
  },
  "Ascensore Segreto": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina sale le scale, {A} prende l'ascensore e scende: si salutano dal vetro.",
     "Sale la cosa della cantina: {A} preme un tasto, l'ascensore fa «bing», e quella corre a spegnere il forno."
    ],
    "perde": [
     "La cosa della cantina scopre l'ascensore e non fa più un gradino: su e giù tutta la notte, e {A} esce."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} chiude l'ascensore di corsa e tra le porte resta il naso."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} preme «T» pensando a «tetto». Era «terra», e la porta dà in strada."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola preme tutti i bottoni, {A} saluta a ogni piano e lei si diverte a rincorrere l'ascensore.",
     "La bambola chiama l'ascensore, {A} fa il commesso e le annuncia «reparto giocattoli»: lei scende lì."
    ],
    "perde": [
     "La bambola ferma l'ascensore tra due piani e ci fa il salotto: {A} esce dalla botola in alto."
    ],
    "ferito": [
     "La bambola schiaccia il bottone su e giù: {A} ha lo stomaco in gola e le gambe di budino."
    ],
    "male": [
     "La bambola preme il bottone «cantina»: l'ascensore scende fino al garage e {A} se ne va in bici."
    ]
   },
   "finale": [
    "L'ascensore sale piano piano, le porte si aprono sull'alba e {A} esce a braccia alzate.",
    "Bing! Piano sole: {A} scende coi capelli in aria e la scommessa in tasca."
   ]
  },
  "Camino Finto con la Porta": {
   "tag": "",
   "cantina": {
    "ok": [
     "Qualcosa sale dalla cantina: {A} apre la porticina nel camino finto, e il mostro si scalda le mani sul nulla.",
     "Sale una fila di candele dalla cantina: {A} nel camino finto fa «crepita crepita» e quelle si inchinano."
    ],
    "perde": [
     "Il mostro della cantina ci butta un secchio d'acqua: il camino finto di {A} si affloscia, porta in vista."
    ],
    "ferito": [
     "Sale qualcosa dalla cantina e {A} si tuffa nel camino finto a testa bassa: è finto, ma il mattone è vero."
    ],
    "male": [
     "Le scale della cantina scricchiolano: {A} apre la porta del camino finto, sbuca in cortile e non rientra."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola è vicina, ma {A} si infila nel camino finto: lei appende la calza e aspetta i regali.",
     "Con la bambola che si scalda davanti al camino finto, {A} sogghigna dietro la porticina senza un fiato."
    ],
    "perde": [
     "La bambola ha sempre freddo e si sistema nel camino finto con la copertina: {A} deve traslocare."
    ],
    "ferito": [
     "La bambola accende la lucetta rossa del camino finto: {A} crede di andare a fuoco e strilla in falsetto."
    ],
    "male": [
     "La bambola chiude la porticina e canta una ninna nanna: {A} dorme nel camino finto fino a mezzogiorno."
    ]
   },
   "finale": [
    "Un raggio di sole scende dalla canna del camino finto: {A} apre la porticina e la notte è finita, vinta!",
    "All'alba gli amici guardano il camino e vedono sbucare {A}, con fuliggine di cartone sul naso: ha vinto."
   ]
  },
  "Armadio col Doppio Fondo": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina apre l'armadio e vede solo cappotti: {A} è nel doppio fondo, e ride in un guanto.",
     "Sale qualcosa dalle scale: {A} infila il doppio fondo e da lì lancia una ciabatta che spaventa il mostro."
    ],
    "perde": [
     "Il mostro della cantina cerca un cappotto, sfonda il doppio fondo: il segreto di {A} è di tutti."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} chiude il pannello sulla propria manica: ora ne ha una lunga e una corta."
    ],
    "male": [
     "Il doppio fondo ha un triplo fondo, che dà sulla strada: {A} sfugge alla cosa della cantina, e alla villa."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola fa la sfilata coi cappotti e {A}, dal doppio fondo, applaude: lei continua fino a tardi.",
     "La bambola cerca tra le grucce, {A} dietro il pannello fa il fantasma e lei scappa urlando."
    ],
    "perde": [
     "La bambola trova il pannello scorrevole e lo usa come teatrino delle ombre: addio doppio fondo di {A}."
    ],
    "ferito": [
     "La bambola tira il pannello del doppio fondo mentre {A} ci si appoggia: caduta con bernoccolo."
    ],
    "male": [
     "La bambola chiude l'armadio con un nastro: {A}, nel buio del doppio fondo, russa fino a mezzogiorno."
    ]
   },
   "finale": [
    "Un filo di sole passa tra le ante: {A} sposta il pannello ed esce in trionfo. Ha vinto!",
    "All'alba si apre il doppio fondo e gli amici vedono {A} col cappello di un altro: ha vinto."
   ]
  },
  "Stanza con Sette Serrature": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina prova le serrature una per una, alla terza si stufa e torna giù: {A} ride sotto voce.",
     "Sale la cosa della cantina e {A} chiude sette serrature: quella conta i clic, perde il conto e ricomincia."
    ],
    "perde": [
     "La cosa della cantina non sa usare le chiavi e passa dal muro: ora la stanza di {A} ha una porta in più."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} chiude sette serrature in tre secondi: alla settima c'era di mezzo il naso."
    ],
    "male": [
     "Sale la cosa della cantina, {A} chiude ogni serratura e perde le chiavi. Il fabbro arriva a mezzogiorno."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola infila un ditino in ogni serratura: {A} le fa «cucù» da dietro e lei ricomincia da capo.",
     "La bambola bussa, {A} chiede la parola d'ordine e lei ne inventa sette, tutte sbagliate."
    ],
    "perde": [
     "La bambola colleziona chiavi, e ne trova sette: la porta di {A} adesso non chiude più."
    ],
    "ferito": [
     "La bambola infila una chiave nella serratura proprio mentre {A} ci guarda dentro: naso a pomodoro."
    ],
    "male": [
     "La bambola prova le chiavi, piano, una dopo l'altra, clic, clic: {A} si addormenta fino a mezzogiorno."
    ]
   },
   "finale": [
    "Primo raggio dalla serratura più bassa: {A} apre le altre sei, esce e ha vinto.",
    "È l'alba: sette clic di fila, la porta si spalanca e {A} festeggia col mazzo di chiavi in aria."
   ]
  },
  "Sala dei Trofei di Pesca": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A} dà la voce al pesce sul muro, «Guarda che ti vedo». Quella scappa.",
     "Sale la cosa della cantina: {A} lancia la lenza, la prende per il colletto e la rimette giù. ¦ Troppo piccola."
    ],
    "perde": [
     "La cosa della cantina ha fame di pesce e assaggia i trofei: sono di gesso, ma {A} resta davanti al muro vuoto."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si nasconde nel cesto delle esche: ora arrivano tutti i gatti."
    ],
    "male": [
     "La cosa della cantina mostra la canna nuova: {A} non resiste, e all'alba sono al lago. ¦ Non abbocca niente."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola trova la sala, {A} le regala un'ancora di plastica e lei gioca a fare il capitano.",
     "La bambola guarda il pesce impagliato, {A} fa il verso della trota e lei va a cercare una rete."
    ],
    "perde": [
     "La bambola libera i pesci appesi, «poverini», e li porta nella vasca: {A} resta sotto i chiodi."
    ],
    "ferito": [
     "La bambola lancia la lenza e pesca {A} per la maglia: ora il collo arriva alle ginocchia."
    ],
    "male": [
     "La bambola racconta di un pesce grande così: {A} si addormenta alle pinne, fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole fa brillare la coppa del pesce più grosso: {A} la alza da campione e ha vinto.",
    "All'alba {A} appende il cappello tra i trofei: il più bello è quello della vittoria."
   ]
  },
  "Laboratorio del Nonno Scienziato": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Sale un mostro dalla cantina, {A} preme il bottone rosso del laboratorio e una schiuma lo impacchetta.",
     "Dalla cantina sale qualcosa e {A} agita un'ampolla rosa: il mostro starnutisce e ridiscende le scale."
    ],
    "perde": [
     "Il mostro della cantina gira una manopola: il laboratorio si riempie di bolle e {A} non ci può più stare."
    ],
    "ferito": [
     "Arriva la cosa della cantina e {A} mescola ampolle a caso: fumo verde e voce da topolino."
    ],
    "male": [
     "Arriva la cosa della cantina e {A} si nasconde nella macchina del nonno: era una catapulta. Giù nel prato."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola si avvicina, ma {A} accende il ventilatore del nonno scienziato: lei vola via come un aquilone.",
     "La bambola entra in laboratorio e {A} le regala gli occhialoni da scienziato: ora gioca al dottore da sola."
    ],
    "perde": [
     "La bambola beve un'ampolla, diventa gigante e si prende il laboratorio: {A} se ne va col camice in mano."
    ],
    "ferito": [
     "Cercando di scappare dalla bambola, {A} urta la macchina elettrostatica: capelli sparati come un porcospino."
    ],
    "male": [
     "La bambola preme il bottone «razzo»: la poltrona di {A} parte dal comignolo e atterra a casa."
    ]
   },
   "finale": [
    "Suona la sveglia a vapore del nonno: è l'alba, {A} esce dal laboratorio e si prende la vittoria.",
    "Il sole si riflette in cento ampolle e illumina {A}, che alza una provetta come una coppa: ha vinto!"
   ]
  },
  "Vecchio Montacarichi": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro sale dalla cantina a piedi, {A} scende in montacarichi: si incrociano, ciao ciao.",
     "Qualcosa sale dalla cantina e {A} tira la fune del montacarichi: sale in cima, e il mostro resta col fiatone."
    ],
    "perde": [
     "Il mostro della cantina sale sul montacarichi, è troppo pesante, la fune si spezza: {A} esce al volo."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} tira la fune di corsa, su, su, su: ora ha due braccia da scimmia."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} preme un tasto a caso sul montacarichi: «Cortile». E da lì non risale."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola preme il pulsante sbagliato: il montacarichi con {A} va su e giù, e lei si diverte a guardare.",
     "La bambola arriva al montacarichi, {A} fa l'ascensorista e la porta al piano dei giocattoli: felice."
    ],
    "perde": [
     "La bambola carica nel montacarichi tutte le sue teiere: {A} deve scendere, è al completo."
    ],
    "ferito": [
     "La bambola tira la fune su e giù per gioco, con {A} dentro: lo stomaco è rimasto al piano di sopra."
    ],
    "male": [
     "La bambola preme «giù» e il montacarichi porta {A} in cortile. ¦ Il tasto «su» era finto."
    ]
   },
   "finale": [
    "Il montacarichi sale lentissimo, le porte si aprono sull'alba e ne esce {A}: ha vinto!",
    "Ding! Primo piano, sorge il sole: {A} scende dal montacarichi e si prende la scommessa."
   ]
  },
  "Sala del Tesoro": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina entra e {A} le mette una corona: quella corre a guardarsi allo specchio.",
     "Sale la cosa della cantina: {A} rovescia un sacco di monete di latta, e quella si ferma a contarle tutte."
    ],
    "perde": [
     "La cosa della cantina scambia la sala per la sua mancia: porta giù tutto, e {A} resta in una stanza vuota."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si tuffa tra le monete: una è entrata nell'orecchio, e tintinna."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} salva il salvabile: corre in banca con le tasche piene. ¦ Cioccolato."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola trova la sala, {A} le regala un diadema finto e lei fa la sfilata davanti allo scrigno.",
     "La bambola cerca tra i forzieri, {A} le apre quello vuoto e lei ci si infila a giocare a nascondino."
    ],
    "perde": [
     "La bambola infila tutto il tesoro nel suo salvadanaio, pure la chiave della sala: {A} resta fuori."
    ],
    "ferito": [
     "La bambola fa cadere un calice d'oro in testa a {A}: dong, e si vede tutto doppio. Anche il tesoro."
    ],
    "male": [
     "La bambola fa portare il forziere in banca, e sul velluto dentro c'è {A}: il direttore apre alle nove."
    ]
   },
   "finale": [
    "Il sole fa brillare tutte le monete e nel mezzo c'è {A} che alza la coppa d'oro: ha vinto.",
    "È l'alba: {A} esce dalla sala del tesoro con la corona storta e la scommessa in tasca."
   ]
  },
  "Sarcofago Finto": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina alza il coperchio, {A} fa «aaah» come una mummia e lui scappa.",
     "Sale qualcosa: {A} si sdraia nel sarcofago finto con la carta igienica e il mostro crede sia un reperto."
    ],
    "perde": [
     "La cosa della cantina cercava una vasca per i pesci, e il sarcofago ha la misura giusta: {A} esce."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} chiude il sarcofago troppo presto e ci lascia la frangia."
    ],
    "male": [
     "La cosa della cantina telefona al museo, «Venite a prenderlo»: e col sarcofago parte anche {A}."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola sbircia nel sarcofago, {A} si alza lento tipo mummia e lei scappa gridando.",
     "La bambola bussa, {A} risponde con voce da faraone «offrimi un biscotto» e lei corre in cucina."
    ],
    "perde": [
     "La bambola si fa un bel letto nel sarcofago con la coperta a fiori: {A} deve alzarsi."
    ],
    "ferito": [
     "La bambola si siede sul coperchio e {A}, sotto, si schiaccia: ora cammina di profilo."
    ],
    "male": [
     "Il sarcofago è stretto e buio come un letto: {A} schiaccia un pisolino e si sveglia a ora di pranzo."
    ]
   },
   "finale": [
    "Il coperchio scivola, entra il sole e {A} si alza da faraone: la scommessa è vinta.",
    "È l'alba: {A} esce dal sarcofago con la carta igienica al collo, e gli amici sanno che ha vinto."
   ]
  },
  "Scala a Chiocciola Nascosta": {
   "tag": "",
   "cantina": {
    "ok": [
     "Qualcosa sale dalla cantina, {A} infila la scala a chiocciola: il mostro gira, gira e torna giù con la nausea.",
     "Il mostro della cantina aspetta in fondo alla chiocciola: {A} gli tira calzini dall'alto finché scappa."
    ],
    "perde": [
     "La cosa della cantina pesta il primo gradino e la scala a chiocciola si srotola come una molla: {A} resta giù."
    ],
    "ferito": [
     "Per scappare dalla cosa della cantina {A} fa venti giri di scala: adesso gira tutto il resto."
    ],
    "male": [
     "La scala a chiocciola finisce sul tetto, poi c'è la grondaia: {A} la scende e saluta la villa per sempre."
    ]
   },
   "bambola": {
    "ok": [
     "Un gradino alla volta, con le gambe corte, la bambola sale: {A} in cima ha il tempo di farsi un panino.",
     "La bambola imbocca la scala a chiocciola, ma {A} scivola giù dal corrimano e la lascia a guardare."
    ],
    "perde": [
     "La bambola usa la scala a chiocciola come scivolo tutta la notte: per {A} il segreto è finito."
    ],
    "ferito": [
     "La bambola chiama dal fondo, {A} si affaccia dalla chiocciola e sbatte il mento sulla ringhiera."
    ],
    "male": [
     "La bambola conta i gradini ad alta voce: al duecentesimo {A} crolla a dormire e non si sveglia fino a pranzo."
    ]
   },
   "finale": [
    "Il sole entra dal lucernaio in cima alla chiocciola: {A} si affaccia e urla «ho vinto!».",
    "Canta il gallo e {A} scende la scala a chiocciola a passo di sfilata: la scommessa è vinta."
   ]
  },
  "Stanza Senza Finestre": {
   "tag": "",
   "cantina": {
    "ok": [
     "Una fila di candele si spegne appena entra nella stanza buia: {A} fa «bu!» e il mostro fugge.",
     "La cosa della cantina entra e al buio non vede niente: {A} fischia dal corridoio, e quella segue il fischio."
    ],
    "perde": [
     "Le botti della cantina sfondano il muro: ora nella stanza di {A} ci sono una finestra e il vento."
    ],
    "ferito": [
     "Per scappare dalla cosa della cantina {A} entra al buio di corsa e trova il muro. Col naso."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} al buio cerca la porta per il corridoio e apre quella per la strada."
    ]
   },
   "bambola": {
    "ok": [
     "Al buio la bambola sbatte nei muri: {A} non muove un dito e lei si scoraggia.",
     "La bambola cerca a tentoni e {A} le mette in mano un peluche: «Trovato!», dice lei, e se lo porta via."
    ],
    "perde": [
     "La bambola lascia la porta spalancata e ci porta una lampada: la stanza di {A} non è più buia né segreta."
    ],
    "ferito": [
     "La bambola tocca {A} al buio con la mano gelata: dallo spavento ora ha una ciocca bianca."
    ],
    "male": [
     "La bambola dice che è già mattina: {A}, senza finestre, le crede ed esce a festeggiare in strada."
    ]
   },
   "finale": [
    "Qualcuno apre la porta: c'è il sole, {A} ha vinto e non se n'era accorto!",
    "Canta il gallo da dietro il muro: {A} apre la porta, strizza gli occhi alla luce ed è la vittoria."
   ]
  },
  "Galleria sotto la Villa": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale la cosa della cantina, {A} dalla galleria grida «Eco!»: rispondono in dieci, e quella scappa.",
     "La cosa della cantina entra nella galleria e {A} la guida: «Destra, destra, destra». Gira in tondo da ore."
    ],
    "perde": [
     "La cosa della cantina è larga, la galleria è stretta: resta incastrata, e {A} deve uscire dall'altra parte."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} corre nella galleria, che ha il soffitto basso. ¦ Da un certo punto in poi."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} corre fino in fondo alla galleria e sbuca nell'orto del vicino. ¦ Tra le zucchine."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola scende nella galleria, ma {A} le indica un bivio: lei prende quello che porta al salotto.",
     "La bambola chiama nella galleria, {A} risponde con l'eco e lei corre dalla parte opposta."
    ],
    "perde": [
     "La bambola mette le lucine in galleria e fa pagare il biglietto: {A} non si nasconde più, è una gita."
    ],
    "ferito": [
     "La bambola fa «cucù» nella galleria e {A} scivola nel fango: camminata da pinguino."
    ],
    "male": [
     "La bambola chiude la botola da sopra: {A} segue la galleria fino alla strada e torna a casa in pantofole."
    ]
   },
   "finale": [
    "In fondo alla galleria c'è una grata con la luce del giorno: {A} la spinge, sbuca tra le rose e ha vinto.",
    "Un raggio di sole entra dalla presa d'aria: {A} risale dalla galleria fangosa e felice. Vittoria!"
   ]
  },
  "Studio Blindato del Conte": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina bussa, {A} dallo studio gli legge il regolamento di buone maniere e lui si scusa.",
     "Sale qualcosa: {A} timbra «respinto» su un foglio sotto la porta e il mostro, mortificato, torna giù."
    ],
    "perde": [
     "La cosa della cantina gira la rotella e apre: lo studio era di suo zio. {A} chiede permesso ed esce."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} chiude la porta blindata, ma il pollice era ancora fuori."
    ],
    "male": [
     "La cosa della cantina passa sotto la porta una lettera di sfratto, coi timbri: {A} firma e va a casa."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola bussa allo studio, {A} dice «senza appuntamento no» e lei va a prendere il numero.",
     "La bambola sbircia dalla buca delle lettere: {A} le infila un biglietto «torno subito» e lei aspetta."
    ],
    "perde": [
     "La bambola trova la chiave e apre un ufficio reclami: c'è già la fila, e {A} deve lasciare la scrivania."
    ],
    "ferito": [
     "La bambola fa scattare l'allarme: dopo un'ora {A} parla urlando, e finisce le frasi con «iiiu»."
    ],
    "male": [
     "La bambola chiude lo studio col timbro del Conte: {A} esce dalla finestra, e non può più rientrare."
    ]
   },
   "finale": [
    "Il sole entra dalla fessura blindata: {A} mette la firma sulla vittoria, con tanto di timbro.",
    "All'alba la porta si sblocca da sola e {A} esce in vestaglia del Conte: ha vinto."
   ]
  },
  "Bagno di Marmo con la Chiave": {
   "tag": "",
   "cantina": {
    "ok": [
     "Toc toc, è salito qualcosa dalla cantina: {A} gira la chiave del bagno e urla «occupato!». E va via.",
     "Arriva la cosa della cantina, {A} si chiude in bagno e fa un pediluvio mentre il mostro aspetta."
    ],
    "perde": [
     "Il mostro della cantina resta con la maniglia in mano: il bagno di {A} non si chiude più."
    ],
    "ferito": [
     "Fuggendo dalla cosa della cantina, {A} scivola sul sapone del bagno di marmo e si fa un bel bernoccolo."
    ],
    "male": [
     "Bussa la cosa della cantina e a {A} cade la chiave nello scarico: si esce dalla finestrella, e non si rientra."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola spia dal buco della serratura: {A} ci soffia una bolla di sapone, e lei va a sciacquarsi l'occhio.",
     "La bambola trova il bagno chiuso a chiave: {A} canta nella vasca e lei va a fare le trecce al Conte."
    ],
    "perde": [
     "La bambola trova la chiave di scorta, fa il bagnetto e la vasca è sua: {A} esce in accappatoio."
    ],
    "ferito": [
     "La bambola bussa forte, {A} salta e atterra di sedere sul marmo: camminata a papera."
    ],
    "male": [
     "La bambola entra in bagno dalla finestrella: {A} scappa in accappatoio e sale sul primo autobus."
    ]
   },
   "finale": [
    "Il sole fa brillare il marmo: {A} gira la chiave, esce in accappatoio e ha vinto la scommessa.",
    "È mattina: dal bagno arriva un fischiettio e gli amici vedono uscire {A}, con profumo di vittoria."
   ]
  },
  "Carrozza Antica in Garage": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina entra in garage: dalla carrozza {A} fa «hiii», e quella cerca il cavallo fino a mattina.",
     "Qualcosa sale dalle scale: {A} tira le tendine della carrozza e il mostro si inchina pensando a una regina."
    ],
    "perde": [
     "Il mostro della cantina si prende la carrozza per andare a un ballo: {A} resta in garage a piedi."
    ],
    "ferito": [
     "Per scappare dalla cosa della cantina {A} salta in carrozza e buca il tettuccio con la testa: bernoccolo."
    ],
    "male": [
     "La carrozza parte in discesa: {A} scappa dalla cosa della cantina e finisce fuori dal cancello."
    ]
   },
   "bambola": {
    "ok": [
     "Un gradino alla volta, la bambola sale in carrozza: {A} le fa fare la principessa e lei è felice.",
     "La bambola gira intorno alla carrozza: {A} dice «Il ballo è già finito», e lei va a togliersi le scarpette."
    ],
    "perde": [
     "La bambola si trasferisce nella carrozza con il cuscino e le tendine: per {A} non c'è più un sedile."
    ],
    "ferito": [
     "La bambola fa dondolare la carrozza per un'ora: {A} scende con la faccia verde e il mal di mare."
    ],
    "male": [
     "La bambola dà una spinta alla carrozza: {A} rotola fino al paese, e da lì non fa ritorno."
    ]
   },
   "finale": [
    "Il sole entra in garage e brilla sugli stemmi: {A} scende dalla carrozza con la mano alzata. Ha vinto.",
    "All'alba gli amici aprono il garage: nella carrozza c'è {A} che saluta come un re. Vittoria!"
   ]
  },
  "Camerino del Teatrino": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Il mostro della cantina entra in camerino, {A} gli fa il trucco da attore e lui va a provare la parte.",
     "Sale la cosa della cantina: {A} apre con parrucca e nasone, «Tocca a te, in scena!». Quella è timida, e fugge."
    ],
    "perde": [
     "La cosa della cantina ha uno spettacolo tra dieci minuti: il camerino serve a lei, e {A} esce."
    ],
    "ferito": [
     "Bussa la cosa della cantina, {A} si nasconde nella cipria: starnuti a raffica, e rosa."
    ],
    "male": [
     "Sale la cosa della cantina, {A} scappa in costume: fuori parte il pulmino degli attori, e si sale."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra in camerino e {A} le fa le trecce davanti allo specchio: lei resta lì a rimirarsi.",
     "La bambola bussa, {A} dice «cinque minuti!» come una diva e lei aspetta seduta fuori per ore."
    ],
    "perde": [
     "La bambola si prende il camerino e ci scrive sopra «Stella»: {A} non ha più un posto."
    ],
    "ferito": [
     "La bambola soffia il talco addosso a {A}: sembra uno gnocco infarinato, e non viene via."
    ],
    "male": [
     "La bambola annuncia «In scena tra un minuto!»: {A} esce dalla porta degli artisti, che dà sulla strada."
    ]
   },
   "finale": [
    "All'alba {A} si inchina dal camerino tra le lampadine accese: applausi e scommessa vinta.",
    "Il gallo canta il suo pezzo, {A} apre la porta con la stellina e prende la scena: ha vinto."
   ]
  },
  "Stanza Insonorizzata": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina ulula fuori, {A} dentro non sente nulla e mangia noccioline in pace.",
     "Sale la cosa della cantina: {A} urla di paura per dieci minuti, ma da fuori non si sente niente. Quella passa."
    ],
    "perde": [
     "La cosa della cantina stacca tutte le imbottiture, vuole un cuscino: ora si sente pure il respiro di {A}."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} chiude la porta imbottita col piede in mezzo: morbida, sì, ma pesa."
    ],
    "male": [
     "{A} non sente la cosa della cantina, e nemmeno l'appello degli amici: chi non risponde resta fuori."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola chiama per ore fuori dalla porta, dentro {A} non sente niente e balla in calzini.",
     "La bambola entra, chiama {A} e non sente la propria voce: crede di averla persa, e corre a cercarla."
    ],
    "perde": [
     "La bambola sta imparando la tromba, e le serve proprio quella stanza: {A} esce prima della prima nota."
    ],
    "ferito": [
     "La bambola entra e strilla: in quel silenzio {A} ha le orecchie che fischiano."
    ],
    "male": [
     "Senza nessun rumore il sonno è perfetto: {A} crolla sulla poltrona e si sveglia a mezzogiorno."
    ]
   },
   "finale": [
    "Niente gallo, lì dentro: {A} apre la porta, vede il sole e capisce di aver vinto.",
    "All'alba {A} esce dalla stanza silenziosa e urla «ho vinto!» così forte che saltano le tazze."
   ]
  },
  "Stanza dietro lo Specchio": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina si vede nello specchio, si spaventa da solo e scappa: dietro, {A} batte le mani.",
     "Sale qualcosa dalla cantina: {A} fa le boccacce da dietro lo specchio e il mostro crede di essere brutto."
    ],
    "perde": [
     "Il mostro della cantina si pettina allo specchio e lo sfonda col pettine: {A} resta senza nascondiglio."
    ],
    "ferito": [
     "Sale qualcosa dalla cantina e {A} corre nello specchio senza aprirlo: che capocciata."
    ],
    "male": [
     "Dietro lo specchio c'è anche una porta sul giardino: {A} sfugge alla cosa della cantina, e resta fuori."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola si guarda allo specchio per ore, sistema il fiocco e si dimentica di {A}, che è lì dietro.",
     "La bambola fa le smorfie allo specchio e {A}, da dietro, le copia: lei si offende con se stessa."
    ],
    "perde": [
     "La bambola scrive col rossetto sullo specchio «{A} è qui»: ora lo sa tutta la villa."
    ],
    "ferito": [
     "La bambola schiaccia il naso sullo specchio: {A}, dietro, se la trova davanti e prende il singhiozzo."
    ],
    "male": [
     "La bambola apre lo specchio e dice «Cucù»: {A} le lascia la stanza, la villa e una pantofola."
    ]
   },
   "finale": [
    "Il primo sole rimbalza nello specchio e sveglia la villa: {A} passa di là e vince la scommessa.",
    "All'alba lo specchio si apre come una porta e {A} esce col sorriso da copertina: ha vinto."
   ]
  },
  "Stanza della Musica": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Dalla cantina sale un mostro: {A} suona il violino stonatissimo e quello torna giù tappandosi le orecchie.",
     "Sale qualcosa dalle scale: {A} intona una marcetta sul tamburo e il mostro marcia dritto in cantina."
    ],
    "perde": [
     "Il mostro della cantina prende il violino e fa un concerto: la stanza di {A} è piena di ospiti."
    ],
    "ferito": [
     "Per scappare dalla cosa della cantina {A} inciampa nella batteria: BONG, e le orecchie suonano ancora."
    ],
    "male": [
     "La cosa della cantina cercava qualcuno che suonasse il triangolo: {A} parte in tournée quella notte stessa."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola vuole ballare: {A} le suona un valzer col flauto e lei gira finché crolla.",
     "La bambola entra, {A} preme un tasto del pianino e lei si mette a fare la solista per un'ora."
    ],
    "perde": [
     "La bambola fa della grancassa la sua culla e occupa la stanza della musica: {A} deve traslocare."
    ],
    "ferito": [
     "La bambola sbatte i piatti proprio dietro la testa di {A}: adesso ha un tic all'occhio a ritmo."
    ],
    "male": [
     "La bambola suona una ninna nanna con l'arpa: {A} crolla sul leggio e dorme fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il primo sole tocca l'arpa, parte un accordo di trionfo e {A} si alza per l'inchino: ha vinto.",
    "All'alba {A} suona la sveglia con la tromba: gli amici accorrono e la scommessa è vinta."
   ]
  },
  "Suite degli Ospiti": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina bussa alla suite, {A} gli appende alla maniglia «rifare la stanza» e lui obbedisce.",
     "Sale la cosa della cantina: {A} passa il conto della suite sotto la porta, e quella scappa senza pagare."
    ],
    "perde": [
     "La cosa della cantina ha prenotato, e ha pure la ricevuta: {A} deve lasciare la suite."
    ],
    "ferito": [
     "Bussa la cosa della cantina, {A} salta e atterra sulla saponetta omaggio: sedere ammaccato."
    ],
    "male": [
     "Sale la cosa della cantina: {A} consegna la chiave della suite e parte dalla porta sul viale. ¦ Tre stelle."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra in suite, {A} le mette le ciabattine omaggio e lei va a sfilare nel corridoio.",
     "La bambola bussa, {A} chiede «chi desidera?» e la tratta da cameriera: lei va a prendere gli asciugamani."
    ],
    "perde": [
     "La bambola festeggia il compleanno nella suite con cento invitati di pezza: {A} non è in lista."
    ],
    "ferito": [
     "La bambola tira la tenda della doccia e l'acqua è gelata: {A} parla ancora a brividi."
    ],
    "male": [
     "La bambola porta il vassoio della colazione alle tre di notte: {A} mangia, crolla e dorme fino a pranzo."
    ]
   },
   "finale": [
    "Il sole entra dalle persiane della suite: {A} chiama la reception per annunciare la vittoria.",
    "È mattina: {A} esce in accappatoio di spugna e gli amici capiscono che la suite ha fatto vincere."
   ]
  },
  "Stanza del Pittore": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina entra, {A} gli fa il ritratto e lui sta in posa fino a dimenticare la paura.",
     "Sale la cosa della cantina: {A} le dipinge le zampe di verde, e quella va fuori a fare il cespuglio."
    ],
    "perde": [
     "La cosa della cantina ha una mostra domani e prende tele e cavalletti: {A} resta nella stanza vuota."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si butta tra le tele fresche: naso blu, e un tramonto sulla schiena."
    ],
    "male": [
     "La cosa della cantina compra un quadro: è {A} dentro una cornice. Consegna a domicilio, in centro."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra, {A} le fa un ritratto con le trecce lunghe e lei lo ammira fino a tardi.",
     "La bambola cerca, {A} si mette una cornice intorno al viso e lei lo saluta come un quadro."
    ],
    "perde": [
     "La bambola dipinge una finestra sul muro, poi la apre: {A} adesso si vede da fuori."
    ],
    "ferito": [
     "La bambola schizza tempera e {A} si ritrova con un sopracciglio giallo."
    ],
    "male": [
     "La bambola fa il ritratto a {A}: «Fermi così, occhi chiusi». È lenta, e finisce a mezzogiorno."
    ]
   },
   "finale": [
    "La prima luce entra dall'abbaino sulle tele: {A} dipinge il sole e ha vinto.",
    "All'alba {A} appende un autoritratto con scritto «ho vinto» sopra il camino della villa."
   ]
  },
  "Botola sotto il Tappeto": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale una fila di candele dalla cantina e sfila sul tappeto: sotto, nella botola, {A} trattiene il fiato.",
     "Sale qualcosa dalla cantina e balla sul tappeto: {A}, nella botola lì sotto, tiene il tempo. ¦ Piano."
    ],
    "perde": [
     "Il mostro della cantina si porta il tappeto come ricordo: la botola di {A} resta in bella vista."
    ],
    "ferito": [
     "Arriva qualcosa dalla cantina e {A} richiude la botola troppo in fretta: un bernoccolo a forma di maniglia."
    ],
    "male": [
     "La botola sotto il tappeto porta in garage: {A} scappa dalla cosa della cantina, sale in bici e saluta."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola salta sul tappeto cercando {A}, che dalla botola sotto i suoi piedi le fa «cucù». Lei scappa via!",
     "Dalla botola {A} fa ondeggiare il tappeto: la bambola crede che sia il mare e va a mettersi il costume."
    ],
    "perde": [
     "La bambola arrotola il tappeto per fare pulizia: la botola di {A} ora ha anche il cartello."
    ],
    "ferito": [
     "Con la bambola che cammina sopra, {A} aspira la polvere del tappeto e starnutisce a raffica."
    ],
    "male": [
     "La bambola mette il divano sulla botola: {A} trova l'uscita in garage e se ne va in monopattino."
    ]
   },
   "finale": [
    "È l'alba: il tappeto si gonfia, la botola si apre e {A} esce a braccia alzate. Ha vinto!",
    "Un filo di sole passa tra le frange del tappeto: {A} alza la botola e si gode la vittoria."
   ]
  },
  "Osservatorio delle Stelle Segreto": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale la cosa della cantina: {A} spegne tutte le stelle finte, e quella inciampa in Saturno e scende.",
     "La cosa della cantina entra nell'osservatorio: {A} accende il planetario e lei resta a bocca aperta."
    ],
    "perde": [
     "La cosa della cantina trova la leva dietro il mappamondo: l'osservatorio di {A} non è più segreto."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} chiude la porta di corsa: il mappamondo rotola, e il mondo pesa. Sul piede."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} esce sul tetto col telescopio e la botola si chiude: giù dalla grondaia."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra nell'osservatorio: {A} le regala una stella adesiva, e lei corre ad appiccicarla sul Conte.",
     "La bambola cerca nell'osservatorio al buio: {A} le proietta addosso la Luna e lei si mette a ballare."
    ],
    "perde": [
     "La bambola ha scelto la sua stella, e vuole guardarla da sola: {A} deve lasciare l'osservatorio."
    ],
    "ferito": [
     "La bambola fa girare il mappamondo, {A} lo segue con gli occhi: capogiro da giro del mondo."
    ],
    "male": [
     "La bambola gira il telescopio, e {A} vede casa propria, con la luce accesa: tocca correre a spegnerla."
    ]
   },
   "finale": [
    "La cupola dell'osservatorio si fa rosa: {A} saluta l'ultima stella e ha passato la notte.",
    "Il sole spunta sul mappamondo: {A} esce dall'osservatorio con gli occhi a stellina. Scommessa vinta!"
   ]
  },
  "Piscina Coperta Vuota": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale la cosa della cantina: {A}, sul fondo della piscina, fa l'eco. Quella ne sente cento, e scappa.",
     "Sale la cosa della cantina: {A} toglie la scaletta, e quella resta sul bordo a dire che non le andava."
    ],
    "perde": [
     "La cosa della cantina apre l'acqua e porta il materassino: {A} deve uscire, senza costume non si può."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si tuffa nella piscina: vuota. Pancia rossa e poca dignità."
    ],
    "male": [
     "La cosa della cantina apre l'acqua: {A} galleggia, sale, sale, ed esce dal lucernario col materassino."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola cerca {A}, ma ha appena mangiato: aspetta tre ore sul bordo, poi si addormenta.",
     "La bambola cerca: {A} dal fondo fa il verso del bagnino col fischietto e lei scappa di corsa."
    ],
    "perde": [
     "La bambola si porta il suo canotto e occupa la piscina: non c'è più posto per {A}."
    ],
    "ferito": [
     "La bambola fa il bagnino e lancia il salvagente a {A}: centro perfetto, sul naso."
    ],
    "male": [
     "La bambola fischia: «Si chiude!». {A} prende l'asciugamano, si mette in fila ed esce davvero."
    ]
   },
   "finale": [
    "Il sole entra dal lucernario e scalda le piastrelle: {A} sale la scaletta e ha vinto!",
    "All'alba {A} sbuca dalla vasca vuota e fa un tuffo immaginario di gioia: scommessa vinta!"
   ]
  },
  "Acquario Gigante Vuoto": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale la cosa della cantina: {A}, nell'acquario vuoto, fa la bocca da pesce. Quella butta il mangime e va.",
     "La cosa della cantina appoggia il naso al vetro, {A} fa lo stesso da dentro: quella ha paura degli squali."
    ],
    "perde": [
     "La cosa della cantina picchietta sul vetro finché l'acquario di {A} si crepa da cima a fondo."
    ],
    "ferito": [
     "Dalla cantina sale qualcosa, {A} salta nell'acquario e atterra sul sasso finto: un bel livido."
    ],
    "male": [
     "La cosa della cantina riempie l'acquario col secchio: {A} esce a nuoto, e va a casa ad asciugarsi."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola fa il giro dell'acquario: {A} si nasconde dietro il castello di ghiaia e lei lo ignora.",
     "La bambola guarda il vetro e vede solo il suo riflesso: si pettina e si dimentica di {A}."
    ],
    "perde": [
     "La bambola porta un pesciolino rosso e l'acqua: l'acquario di {A} ora è casa sua."
    ],
    "ferito": [
     "La bambola bussa sul vetro dell'acquario e a {A} rimbomba la testa per un'ora."
    ],
    "male": [
     "La bambola canta una canzone di mare davanti all'acquario: {A} galleggia nel sonno fino a mezzogiorno."
    ]
   },
   "finale": [
    "La luce dell'alba attraversa l'acquario: si apre il coperchio ed esce {A}, senza una goccia. Ha vinto!",
    "Il sole fa brillare l'acquario come un gioiello: {A} bussa agli amici dall'interno e vince la sfida."
   ]
  },
  "Teatro delle Marionette": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A} muove i pupazzi, quella applaude, piange al finale e torna giù.",
     "Sale la cosa della cantina: {A} manda in scena il drago di cartapesta, e quella non resta per il secondo atto."
    ],
    "perde": [
     "La cosa della cantina si innamora di una marionetta e si porta giù il teatrino: a {A} restano i fili."
    ],
    "ferito": [
     "Sale la cosa della cantina, {A} si attorciglia nei fili delle marionette: braccia a mulinello."
    ],
    "male": [
     "La cosa della cantina passa col cappello, l'incasso è buono: tournée. {A} parte sul carro degli attori."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola vede il teatro: {A} le fa una commedia e lei si siede composta in prima fila fino a tardi.",
     "La bambola chiede il suo ruolo: {A} le dà la parte della principessa e lei dimentica il nascondino."
    ],
    "perde": [
     "La bambola fa la prima attrice e non divide il palco con nessuno: {A} esce dal retro."
    ],
    "ferito": [
     "La bambola tira i fili di {A} come a una marionetta: per un'ora le braccia vanno da sole."
    ],
    "male": [
     "La bambola recita tutte le parti, cinque atti: {A} dorme dal secondo, fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sipario si alza sull'alba: {A} fa l'inchino e gli amici applaudono la vittoria.",
    "All'alba le marionette sembrano salutare: {A} esce dal teatrino e ha vinto."
   ]
  },
  "Stanza Rotante": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A} tira la leva, la stanza gira, e quella scende barcollando.",
     "Sale la cosa della cantina: {A} fa girare la stanza, e dove c'era la porta adesso c'è un muro."
    ],
    "perde": [
     "La cosa della cantina blocca la stanza con un bastone: non gira più, e {A} è lì davanti alla porta."
    ],
    "ferito": [
     "Arriva la cosa della cantina, la stanza di {A} parte a mille: tre capriole e atterraggio sull'armadio."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} fa girare la stanza troppo forte: si apre la porta, e si vola in giardino."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola sale sulla stanza rotante: {A} la fa girare piano e lei crede sia una giostra, beata.",
     "La bambola cerca {A}, ma la stanza gira: ogni porta dà su un muro, e lei si siede, stanca."
    ],
    "perde": [
     "La bambola tiene premuto il pulsante della stanza: ci fa la giostra e {A} non ci rientra più."
    ],
    "ferito": [
     "La bambola chiede un giro velocissimo: {A} scende dalla stanza rotante con le gambe a fisarmonica."
    ],
    "male": [
     "La bambola gira la stanza piano piano, come una culla: {A} dorme, a cerchi, fino a mezzogiorno."
    ]
   },
   "finale": [
    "La stanza si ferma davanti a una finestra d'oro: è l'alba, {A} esce a zigzag e ha vinto!",
    "Canta il gallo, la stanza rotante si ferma: {A} cammina storto, ma ha vinto la scommessa."
   ]
  },
  "Sottomarino in Cantina": {
   "tag": "",
   "cantina": {
    "ok": [
     "Arriva la cosa della cantina, che lì è di casa: {A} fa «ping» col sonar, e quella cambia stanza.",
     "Arriva la cosa della cantina: {A} fa il pesce dall'oblò, e quella resta a guardare come all'acquario."
    ],
    "perde": [
     "La cosa della cantina svita un bullone, per vedere: il sottomarino di {A} si apre come una scatoletta."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} chiude il portello sul proprio ginocchio: livido a tondo."
    ],
    "male": [
     "La cosa della cantina tira la leva «emersione»: il sottomarino sbuca in mezzo al giardino, con {A}."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola cerca {A}, che la vede arrivare dal periscopio e spegne la luce: per lei è un grosso bidone.",
     "La bambola vuole comandare: {A} le dà il berretto da capitano, e lei ordina «Tutti a nanna». Obbedisce lei."
    ],
    "perde": [
     "La bambola è il capitano, e fa l'appello: {A} non è nell'equipaggio, e deve scendere."
    ],
    "ferito": [
     "La bambola preme tutti i bottoni: parte la sirena, e a {A} resta nelle orecchie."
    ],
    "male": [
     "La bambola ordina l'immersione: dentro è buio, si dondola, e {A} dorme fino a mezzogiorno."
    ]
   },
   "finale": [
    "Dal periscopio spunta l'alba: {A} apre il portello e annuncia «terra, ho vinto!».",
    "Il sole entra dall'oblò: {A} emerge dal sottomarino, scommessa vinta, mare calmo."
   ]
  },
  "Casa sull'Albero nella Serra": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale la cosa della cantina: {A} tira su la scala di corda e lei rimane giù tra i vasi a brontolare.",
     "Entra la cosa della cantina, {A} dalla casetta le tira una mela: quella la mangia e scende contenta."
    ],
    "perde": [
     "La cosa della cantina annaffia l'albero, che cresce: la casetta di {A} finisce fuori dal tetto, in vetrina."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} sale di corsa sull'albero e prende un ramo sul naso."
    ],
    "male": [
     "La cosa della cantina scuote l'albero: {A} cade come una pera, rimbalza sulle aiuole e passa il cancello."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola non sa arrampicarsi: {A}, dalla casetta, le butta giù un fiore alla volta, e lei fa un mazzo.",
     "La bambola chiama sotto l'albero: {A} fa il verso del gufo e lei scappa dietro un annaffiatoio."
    ],
    "perde": [
     "La bambola si arrampica con le trecce: la casetta è a misura di bambola, e {A} deve scendere."
    ],
    "ferito": [
     "La bambola tira via la scala, e {A} era a metà: atterraggio tra i gerani, col sedere."
    ],
    "male": [
     "La bambola fa oscillare l'albero, il vento e le foglie fanno il resto: {A} dorme fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole entra dai vetri della serra: {A} apre la finestrella della casetta e grida «ho vinto!».",
    "All'alba le foglie si illuminano una per una: {A} scende dall'albero fra gli amici, vittoria!"
   ]
  },
  "Castello di Cuscini Gigante": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina attacca il castello di cuscini: {A} dalla torre le tira un cuscino e lei si arrende.",
     "Sale la cosa della cantina: {A} abbassa il ponte levatoio, che è un materasso. Quella ci si addormenta."
    ],
    "perde": [
     "La cosa della cantina si butta di pancia sul castello di {A}: crolla in un mucchio di piume."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si tuffa nel castello, tra i cuscini. ¦ Uno era un puff di legno."
    ],
    "male": [
     "La cosa della cantina cerca un cuscino per l'amaca in giardino, e prende {A}: morbido, e russa."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra nel castello: {A} la fa regina, sul cuscino più alto, e da lì lei non sa scendere.",
     "La bambola cerca {A} nel castello, si appoggia a un muro, è tenero: dorme dopo un minuto."
    ],
    "perde": [
     "La bambola smonta il castello per farsi un lettino, e {A} non ha più un muro davanti."
    ],
    "ferito": [
     "La bambola fa un attacco di cuscinate: {A} ha le piume tra i capelli e la testa che gira."
    ],
    "male": [
     "La bambola assedia il castello finché {A} si arrende: con tutti quei cuscini, succede a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole tinge le federe di rosa: {A} apre il ponte levatoio e proclama la vittoria.",
    "All'alba il castello crolla da solo e ne esce {A}, con una piuma sul naso: ha vinto."
   ]
  },
  "Stanza a Testa in Giù": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina vede i mobili sul soffitto e {A} pure: crede di essere lei capovolta, e scende.",
     "Sale la cosa della cantina: {A} passeggia intorno al lampadario, e a quella gira la testa."
    ],
    "perde": [
     "La cosa della cantina ama l'ordine e rimette tutto dritto: {A} resta in una stanza qualunque."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} prova a sedersi: la sedia è sul soffitto, il pavimento no."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} esce dalla porta in alto. ¦ Era la finestra in basso: giardino."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra nella stanza capovolta, {A} le spiega che è lei quella storta, e si mette a testa in giù.",
     "La bambola cerca {A} sul pavimento, ma lì c'è solo il lampadario: si stufa e va a fare il tè."
    ],
    "perde": [
     "La bambola si innamora della stanza al contrario e ci sposta i suoi giochi: {A} deve scendere. O salire."
    ],
    "ferito": [
     "La bambola fa la verticale e {A} pure, per restare in tema: faccia viola per un'ora."
    ],
    "male": [
     "La bambola gira la stanza dal lato giusto: {A} scivola sul soffitto, poi sul tetto, poi sull'erba."
    ]
   },
   "finale": [
    "In questa stanza l'alba entra dal basso: {A} saluta il sole a testa in giù e ha vinto.",
    "Il primo raggio entra dal pavimento: {A} rimette i piedi per terra, e ha vinto la scommessa."
   ]
  },
  "Igloo del Conte Esploratore": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A}, dall'igloo, fa il verso dell'orso bianco, e quella ci crede.",
     "Sale la cosa della cantina: {A} la invita nell'igloo e le offre un ghiacciolo. Quella è freddolosa, e scende."
    ],
    "perde": [
     "La cosa della cantina si porta la stufa: l'igloo di {A} diventa una pozzanghera, coi pinguini di plastica."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} entra nell'igloo strisciando: ginocchia di ghiaccio, scricchiolano."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} scappa con la slitta del Conte: collina, discesa, niente freni, paese."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra nell'igloo, trema, {A} le mette una sciarpetta e lei si accoccola fino al mattino.",
     "La bambola cerca nell'igloo: {A} le mette in mano una palla di neve, e lei corre a farne un pupazzo."
    ],
    "perde": [
     "La bambola apre una gelateria nell'igloo, dodici gusti: {A} deve lasciare il posto al pistacchio."
    ],
    "ferito": [
     "La bambola inaugura l'igloo con una palla di neve, dritta su {A}: naso a pomodoro."
    ],
    "male": [
     "La bambola porta pellicce e cioccolata calda: nell'igloo {A} va in letargo, fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole sfiora il ghiaccio e l'igloo brilla: {A} striscia fuori e ha vinto.",
    "All'alba l'igloo gocciola, {A} esce col naso rosso e il sorriso di chi ha vinto."
   ]
  },
  "Bagno Turco": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina entra nel bagno turco: vapore dappertutto, non vede {A} e nemmeno la porta.",
     "La cosa della cantina entra, {A} dice «Sono in accappatoio!»: quella chiede scusa e scappa."
    ],
    "perde": [
     "La cosa della cantina apre la finestra, «Che caldo»: il vapore se ne va, e si vede {A}."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} corre sulle piastrelle bagnate: atterraggio sul sedere."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} si nasconde nel vapore, caldo, morbido: ci si addormenta fino a mezzogiorno."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra e il vapore le fa i ricci: corre a cercare la piastra, e lascia in pace {A}.",
     "La bambola cerca nel vapore e {A} le porge un asciugamano: si siede e fa la spa fino a domattina."
    ],
    "perde": [
     "La bambola si prenota un massaggio e occupa il bagno turco: per {A} non c'è più posto."
    ],
    "ferito": [
     "La bambola apre il rubinetto bollente del bagno turco: {A} esce col viso rosso come un gamberone."
    ],
    "male": [
     "La bambola chiude il bagno turco dall'esterno: {A} esce dalla finestrella, in asciugamano, e corre a casa."
    ]
   },
   "finale": [
    "Il sole taglia il vapore come una lama: {A} esce dal bagno turco come un fiore e ha vinto!",
    "All'alba il vetro si spanna e appare {A} che saluta gli amici: la notte è passata."
   ]
  },
  "Armadio Blindato della Contessa": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina bussa all'armadio blindato: {A} dentro dice «occupato» e lei si scusa.",
     "Sale la cosa della cantina: {A} apre l'armadio con le piume della Contessa in testa, e quella fa l'inchino."
    ],
    "perde": [
     "La cosa della cantina prova tre numeri a caso e l'armadio si apre: {A} saluta, tra due pellicce."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} chiude l'armadio blindato sul proprio ciuffo: taglio nuovo."
    ],
    "male": [
     "La cosa della cantina vende l'armadio a un antiquario, chiuso: dentro c'è {A}, e il furgone è già partito."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola trova l'armadio: {A} le passa un cappellino della Contessa e lei va a sfilare.",
     "La bambola bussa: {A} imita la Contessa e la sgrida, lei torna al suo posto a testa bassa."
    ],
    "perde": [
     "La bambola sa la combinazione, è il suo compleanno: apre, sceglie un vestito, e a {A} dice «Fuori»."
    ],
    "ferito": [
     "La bambola spruzza il profumo della Contessa nella serratura: {A} starnutisce senza sosta."
    ],
    "male": [
     "La bambola cambia la combinazione e se la dimentica: per {A} ci vuole il fabbro, a mezzogiorno."
    ]
   },
   "finale": [
    "La serratura scatta all'alba: {A} esce con una piuma in testa e ha vinto.",
    "Il sole filtra dalla toppa: {A} spalanca le ante e annuncia che la scommessa è vinta."
   ]
  },
  "Studio del Notaio": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A} le dà un modulo da compilare, e quella torna giù a cercare la penna.",
     "Sale la cosa della cantina: {A} dice «Prossimo appuntamento a marzo», e quella ringrazia ed esce."
    ],
    "perde": [
     "La cosa della cantina ha comprato lo studio, con tanto di firma: {A} deve consegnare la chiave."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si infila sotto la scrivania e cade il timbro: «Copia conforme» in fronte."
    ],
    "male": [
     "Arriva la cosa della cantina con un foglio di sfratto: {A} lo legge due volte, è in regola, e va a casa."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra nello studio, {A} le legge un contratto di trenta pagine: dorme alla seconda.",
     "La bambola chiede dov'è {A}: su un foglio trova la scritta «fuori per pratiche» e se ne va."
    ],
    "perde": [
     "La bambola fa testamento a favore di se stessa e si prende lo studio di {A} con tutti i timbri."
    ],
    "ferito": [
     "La bambola timbra tutto, a raffica, e anche {A}: naso blu, e approvato."
    ],
    "male": [
     "La bambola fa leggere a {A} le clausole scritte in piccolo: alla terza si dorme, fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole timbra la scrivania di luce: {A} certifica di aver superato la notte e ha vinto.",
    "È l'alba: {A} consegna agli amici il verbale della vittoria, con firma e ceralacca."
   ]
  },
  "Mongolfiera in Salotto": {
   "tag": "r",
   "cantina": {
    "ok": [
     "La cosa della cantina entra: {A} dà una fiammata alla mongolfiera e sale al soffitto, lei resta giù.",
     "Sale la cosa della cantina: {A} le lascia cadere un sacchetto di sabbia. ¦ Quella costruisce un castello."
    ],
    "perde": [
     "La cosa della cantina assaggia il pallone: pfff. {A} atterra sul divano, in mezzo a tanta stoffa."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} sale in fretta con la mongolfiera, e il soffitto arriva prima del previsto."
    ],
    "male": [
     "La cosa della cantina apre la finestra, «Che caldo»: la mongolfiera vola fuori, e {A} fa ciao al paese."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola vuole fare un giro: {A} la porta fino al lampadario, e lei resta lì a dondolare.",
     "La bambola guarda in su, {A} le fa ciao dal cestino: lei si stanca il collo e va a letto."
    ],
    "perde": [
     "La bambola ha uno spillo nel vestito, e un abbraccio per tutti: la mongolfiera di {A} fa PUM."
    ],
    "ferito": [
     "La bambola fa girare il cestino come una giostra: {A} ha la testa che frulla."
    ],
    "male": [
     "La bambola slega la corda con un bel fiocco: {A} prende il volo dal lucernario, vento a favore."
    ]
   },
   "finale": [
    "La mongolfiera sale al lucernario: da lassù {A} vede il sole in anteprima e ha vinto!",
    "All'alba il cestino tocca terra: {A} scende tra i battimani e la notte è vinta."
   ]
  },
  "Vagone di Treno in Giardino d'Inverno": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Sale la cosa della cantina: {A} suona il fischietto, «In carrozza!». Quella corre a cercare la valigia.",
     "Sale la cosa della cantina: {A} chiede il biglietto, quella non ce l'ha, e scende alla prima fermata."
    ],
    "perde": [
     "La cosa della cantina ha prenotato, carrozza e posto: {A} deve scendere, con le scuse del personale."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si arrampica sul portapacchi del vagone e si dà una zuccata."
    ],
    "male": [
     "La cosa della cantina toglie il freno: il vagone parte con {A} e si ferma alla stazione del paese."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola sale sul vagone, {A} le dà il posto finestrino: si incanta sui vasi e non cerca più.",
     "La bambola fa il controllore, {A} timbra un biglietto inventato e lei, soddisfatta, va avanti."
    ],
    "perde": [
     "La bambola ci mette la sua valigia e la targhetta: il vagone di {A} ora è il suo scompartimento."
    ],
    "ferito": [
     "La bambola tira il finestrino sul dito di {A}: resta gonfio come un salsicciotto."
    ],
    "male": [
     "La bambola fa «tu-tum, tu-tum», come i binari: {A} si addormenta sul sedile fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole entra dai finestrini del vagone: {A} si stira sul sedile e annuncia «capolinea: vittoria».",
    "All'alba il capotreno di turno è {A}, che fischia la fine della notte: ha vinto."
   ]
  },
  "Stanza dei Gomitoli": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A} tira un filo, quella inciampa e rotola giù come un gomitolo.",
     "Sale la cosa della cantina: {A} fa rotolare un gomitolo rosso, e quella lo insegue come un gattone."
    ],
    "perde": [
     "La cosa della cantina ha freddo e si fa una sciarpa, lunghissima: finisce tutta la lana, e si vede {A}."
    ],
    "ferito": [
     "Sale la cosa della cantina, {A} si arrotola nella lana per sparire: ora prude dappertutto."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} scappa con un filo al piede: il gomitolo finisce in paese, e anche la corsa."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola vede un gomitolo grosso, è {A}: lei ci fa le trecce e se ne va soddisfatta.",
     "La bambola entra, {A} le mette in mano i ferri: lei comincia un maglione, e sbaglia, e ricomincia."
    ],
    "perde": [
     "La bambola fa un maglione a ogni bambola della villa: per {A} non resta un filo dietro cui stare."
    ],
    "ferito": [
     "La bambola fa la calza intorno a {A}: sembra un salsicciotto, e cammina a saltelli."
    ],
    "male": [
     "La bambola fa una copertina di lana per {A}: calda, morbida, due maglie sulla spalla, mezzogiorno."
    ]
   },
   "finale": [
    "All'alba {A} esce dai gomitoli con la testa arcobaleno: ha vinto.",
    "Il sole passa tra i fili colorati: {A} li scosta come una tenda e la scommessa è vinta."
   ]
  },
  "Sala da Tè Segreta": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina entra, {A} le versa un tè nella tazzina più piccola: si siede composta.",
     "Sale qualcosa nella sala da tè: {A} offre un pasticcino, la cosa lo assaggia e torna in cantina."
    ],
    "perde": [
     "La cosa della cantina si siede sul tavolino e lo sfascia: la sala da tè di {A} è un mucchio di cocci."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} finge di niente e beve il tè bollente: lingua cotta."
    ],
    "male": [
     "La cosa della cantina vuole il limone nel tè: {A} esce a coglierne uno in giardino, e il portone si chiude."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola adora il tè: {A} le apparecchia e lei si dimentica il nascondino fino alla mattina.",
     "La bambola trova la sala segreta, {A} le porge la tazzina e mette il mignolo in su: lei resta incantata."
    ],
    "perde": [
     "La bambola invita tutte le sue amiche di porcellana: la sala da tè di {A} è al completo."
    ],
    "ferito": [
     "La bambola serve a {A} venti tazze di tè, e guai a rifiutare: la pancia fa le onde."
    ],
    "male": [
     "La bambola serve la camomilla, e la chiama tè: {A} beve per educazione, fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole si posa sulle tazzine: {A} brinda col tè all'alba e la scommessa è sua!",
    "Gli amici aprono la sala da tè all'alba: {A} alza l'ultimo biscotto come un trofeo."
   ]
  },
  "Armadio della Camera": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina apre l'armadio, {A} gli mette in mano un cappotto: crede sia il guardaroba.",
     "Qualcosa sale dalle scale: {A} si infila tra le grucce, le fa tintinnare come campanelle e il mostro fugge."
    ],
    "perde": [
     "Il mostro della cantina stacca le ante per farsi uno slittino: {A} resta davanti a un armadio aperto."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} salta nell'armadio e si aggancia a una gruccia: maglione lungo due metri."
    ],
    "male": [
     "La cosa della cantina fa il cambio di stagione: {A} finisce in giardino, nel sacco dei maglioni."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola cerca tra i vestiti e {A} le mette in testa un cappellino: lei corre ad ammirarsi.",
     "La bambola apre un'anta, {A} fa «brrr» tra le pellicce finte e lei scappa: crede sia un orso."
    ],
    "perde": [
     "La bambola svuota l'armadio per la sfilata di moda: non c'è più niente dietro cui nascondere {A}."
    ],
    "ferito": [
     "La bambola chiude l'anta di scatto mentre {A} sbircia: il naso si prende un bel pizzicotto."
    ],
    "male": [
     "La bambola gira la chiave e va a giocare: sul mucchio di cappotti {A} dorme benissimo, fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole passa dalla fessura delle ante: {A} le spalanca e salta fuori, la scommessa è vinta.",
    "All'alba si apre l'armadio e {A} ne esce con due sciarpe e un cappello: vittoria di lana!"
   ]
  },
  "Sotto il Letto": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina guarda sotto il letto e trova {A} che gli porge un calzino perduto: felicissimo.",
     "Sale la cosa della cantina e guarda sotto il letto: {A} ringhia «Occupato». Tra mostri ci si rispetta."
    ],
    "perde": [
     "La cosa della cantina si sdraia un attimo, il letto cede: sotto non c'è più spazio per {A}."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si tuffa sotto il letto e la rete trattiene il ciuffo: pettinatura a molla."
    ],
    "male": [
     "La cosa della cantina si siede sul letto e non se ne va: {A} striscia, striscia, e finisce in cortile."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola guarda sotto il letto, {A} fa rotolare una biglia e lei la insegue fino in corridoio.",
     "La bambola chiama, {A} da sotto il letto fa il gatto che soffia: lei saluta il micio e se ne va."
    ],
    "perde": [
     "La bambola guarda sotto il letto: è lì che tiene tutti i giocattoli. {A} è di troppo."
    ],
    "ferito": [
     "La bambola salta sul letto e una molla trova la schiena di {A}: camminata a zigzag."
    ],
    "male": [
     "La bambola passa l'aspirapolvere: {A}, per non starnutire sotto il letto, scappa a respirare in strada."
    ]
   },
   "finale": [
    "La luce dell'alba arriva sotto il letto insieme a una pantofola: {A} le infila e ha vinto.",
    "All'alba da sotto il letto spuntano due piedi, poi tutto il resto di {A}: scommessa vinta!"
   ]
  },
  "Vasca con la Tenda": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina apre la tenda e {A} le punta contro la doccetta: quella odia lavarsi, e scappa.",
     "Sale qualcosa: {A} dalla vasca canta stonato a squarciagola, e il mostro fugge a cercare silenzio."
    ],
    "perde": [
     "La cosa della cantina vuole un poncho e stacca la tenda: {A} resta nella vasca, in mostra."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si tuffa nella vasca, che è vuota: bernoccolo a paperella."
    ],
    "male": [
     "La cosa della cantina apre l'acqua fredda: {A} esce gocciolando e corre a casa ad asciugarsi."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola tira la tenda, {A} le soffia una bolla sul naso e lei si mette a inseguirla.",
     "La bambola sente la paperella di {A} fare «squeak», la crede un ospite e va a preparare il tè."
    ],
    "perde": [
     "La bambola riempie la vasca per le sue barchette: {A} deve uscire, col pigiama che gocciola."
    ],
    "ferito": [
     "La bambola gira il rubinetto freddo: {A} salta su e ora batte i denti a ritmo di samba."
    ],
    "male": [
     "La bambola cerca nell'altra stanza: nella vasca {A} chiude un occhio, poi due, ed è mezzogiorno."
    ]
   },
   "finale": [
    "Il sole passa sulla tenda a pesciolini: {A} la apre come un sipario e ha vinto.",
    "All'alba {A} esce dalla vasca vuota in ciabatte di spugna e saluta: scommessa vinta!"
   ]
  },
  "Dispensa della Cucina": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale qualcosa dalla cantina e {A} dalla dispensa le allunga la marmellata: merenda, e poi giù.",
     "Il mostro della cantina entra in dispensa, {A} rovescia la farina e quello si crede un fantasma."
    ],
    "perde": [
     "Dalla cantina sale una fame enorme: il mostro svuota la dispensa e {A} salva solo un cracker."
    ],
    "ferito": [
     "Fuggendo dalla cosa della cantina, {A} urta lo scaffale e gli spaghetti piovono in testa come un parrucchino."
    ],
    "male": [
     "La dispensa ha una porticina sul cortile: {A} sfugge alla cosa della cantina, e si ritrova al bar del paese."
    ]
   },
   "bambola": {
    "ok": [
     "«Merenda?» chiede la bambola: {A} le passa un biscotto dalla dispensa e lei va a preparare il tè.",
     "Con la bambola a un passo, {A} si mette tra i salami e fa la mortadella: lei non mangia salumi."
    ],
    "perde": [
     "La bambola scopre i biscotti, si trasloca in dispensa e {A} non ha più un posto dove stare."
    ],
    "ferito": [
     "La bambola apre la dispensa, {A} manda giù un vasetto a caso per fare finta di niente: peperoncino."
    ],
    "male": [
     "La bambola rovescia la farina in dispensa: {A} esce tossendo, va a lavarsi dal vicino e non torna."
    ]
   },
   "finale": [
    "Il sole entra dalla finestrella della dispensa: {A} esce con le briciole sul mento e la scommessa vinta.",
    "Canta il gallo: la dispensa si apre e {A} annuncia la vittoria con un barattolo di pelati come trofeo."
   ]
  },
  "Baule dei Costumi": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale il barattolo dei cetrioli e apre il baule: {A} col tricorno urla «all'arrembaggio!» e lui scappa.",
     "Sale qualcosa dalle scale, {A} si chiude nel baule dei costumi con un naso da clown: la cosa ride e se ne va."
    ],
    "perde": [
     "La cosa della cantina si veste da ballerina e si porta via il baule: a {A} lascia una piuma."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} chiude il baule sul proprio piede: camminata da pirata."
    ],
    "male": [
     "La cosa della cantina apre il baule: cercava un attore per la recita. {A} parte in tournée quella notte."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola apre il baule, trova {A} con le ali da fata, chiede un desiderio e se ne va beata.",
     "Fruga fruga tra le piume: {A} presta la corona di carta alla bambola, che va a fare la regina altrove."
    ],
    "perde": [
     "La bambola si mette tutti i costumi uno sull'altro: il baule di {A} è vuoto e inutile."
    ],
    "ferito": [
     "La bambola si siede sul coperchio e {A} dentro si riempie di lustrini: starnuti d'oro."
    ],
    "male": [
     "La bambola chiude il baule, ci attacca un cartellino e lo spedisce al teatro: {A} viaggia e non torna."
    ]
   },
   "finale": [
    "La luce dell'alba entra nel baule: {A} salta fuori da re, con la corona, e ha vinto.",
    "Canta il gallo: {A} apre il baule, con la tromba del costume, e suona la vittoria a tutti."
   ]
  },
  "Dietro il Divano": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina si siede sul divano: {A}, da dietro, le fa i grattini sulla testa. Dorme subito.",
     "Sale la cosa della cantina: {A} trova una moneta dietro il divano, la fa rotolare, e quella la insegue giù."
    ],
    "perde": [
     "La cosa della cantina cambia l'arredamento, il divano sta meglio al muro: per {A} non c'è più un dietro."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si tuffa dietro il divano, sul telecomando: resta il «tasto 5» sulla fronte."
    ],
    "male": [
     "La cosa della cantina guarda la partita dal divano: ai supplementari {A} dorme, fino a mezzogiorno."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola si arrampica sul divano e {A} aggiunge un cuscino, poi un altro: lei non arriva mai in cima.",
     "La bambola cerca, {A} dietro il divano fa squillare il telefono di famiglia: lei va a rispondere."
    ],
    "perde": [
     "La bambola perde sempre le cose dietro il divano, e viene a cercarle tutte: {A} deve cambiare posto."
    ],
    "ferito": [
     "La bambola salta sul divano, che scivola contro il muro: {A} ne esce a forma di sogliola."
    ],
    "male": [
     "La bambola apre il divano letto e {A} ci finisce dentro come un panino: il tappezziere viene a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole bacia lo schienale e dietro spunta un ciuffo: è {A}, che ha vinto la scommessa.",
    "È l'alba: gli amici spostano il divano e {A} salta su con un popcorn in mano. Ha vinto!"
   ]
  },
  "Lavanderia della Villa": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina entra e {A} le porge una camicia stirata: quella la mette, si guarda e va a cena fuori.",
     "Sale qualcosa: {A} si mette un mutandone del Conte in testa e il mostro, imbarazzato, torna indietro."
    ],
    "perde": [
     "La cosa della cantina porta trecento anni di biancheria sporca: {A} non ha più un centimetro, né aria."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si tuffa tra i panni e una molletta trova il naso."
    ],
    "male": [
     "La cosa della cantina ha una macchia di sugo: {A} la porta in tintoria, in città, e aspetta il ritiro."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola arriva, {A} le fa un vestitino nuovo con un fazzoletto e lei si sente una diva.",
     "La bambola cerca tra i panni: {A} fa volare un calzino sul suo naso e lei lo insegue."
    ],
    "perde": [
     "La bambola si mette a stendere i suoi vestitini su ogni filo: {A} non ha più dove stare."
    ],
    "ferito": [
     "La bambola tira il filo dei panni, che scatta: {A} resta con una molletta per orecchio."
    ],
    "male": [
     "La bambola chiede di stirare il vestitino, poi gli altri duecento: {A} crolla sull'asse, fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole asciuga i panni e {A} sbuca tra le lenzuola profumate: vittoria!",
    "All'alba {A} sventola un lenzuolo dalla finestra della lavanderia, come una bandiera. Ha vinto."
   ]
  },
  "Dentro un'Armatura": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Arriva la cosa della cantina: {A} alza il braccio dell'armatura con un cigolio e quella scatta sull'attenti.",
     "Sale qualcosa dalla cantina e l'armatura con {A} dentro fa un inchino rumoroso: la cosa torna giù per paura."
    ],
    "perde": [
     "Il mostro della cantina si prova l'elmo e se ne va con tutta l'armatura: {A} resta in calzini."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si muove nell'armatura e l'elmo si chiude di colpo sul suo naso."
    ],
    "male": [
     "Arriva la cosa della cantina e l'armatura si mette a marciare da sola, con {A} dentro, fuori dal cancello."
    ]
   },
   "bambola": {
    "ok": [
     "Toc toc sulla corazza: {A} risponde con voce di ferro «in servizio» e la bambola saluta militare.",
     "La bambola si arrampica sull'armatura: {A} stende il braccio di ferro e le regge il vassoio del tè."
    ],
    "perde": [
     "La bambola svita uno per uno i pezzi dell'armatura: a {A} non resta niente dietro cui nascondersi."
    ],
    "ferito": [
     "La bambola dà un colpetto sull'elmo, che rimbomba: a {A} fischiano le orecchie come un bollitore."
    ],
    "male": [
     "La bambola cerca dappertutto: {A} aspetta nell'armatura, chiude un occhio, poi l'altro, ed è mezzogiorno."
    ]
   },
   "finale": [
    "Il sole fa luccicare l'armatura: l'elmo si alza, sbuca {A} e gli amici applaudono la vittoria.",
    "È l'alba, {A} esce dall'armatura scricchiolando: la scommessa è vinta, anche se ha le gambe di legno."
   ]
  },
  "Ripostiglio delle Scope": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina apre il ripostiglio, {A} gli mette in mano una scopa e lui si mette a spazzare.",
     "Sale qualcosa dalle scale, {A} fa rotolare il secchio dal ripostiglio: il mostro ci infila il piede e casca."
    ],
    "perde": [
     "La cosa della cantina porta via scope, secchi e pure la porta: per {A} il ripostiglio è un buco nel muro."
    ],
    "ferito": [
     "Per scappare dalla cosa della cantina {A} entra nel ripostiglio e pesta il rastrello: manico sul naso."
    ],
    "male": [
     "La cosa della cantina prende {A} per l'addetto alle pulizie: «Il giardino, prima». E chiude la porta."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra nel ripostiglio e {A} le passa uno straccio: lei si mette a lucidare tutte le maniglie.",
     "La bambola spia dalla serratura: {A} le mostra la scopa col mocio in testa, e lei saluta la signora."
    ],
    "perde": [
     "La bambola decide che il ripostiglio è il suo salone di bellezza, con il mocio per parrucca: {A} fuori!"
    ],
    "ferito": [
     "La bambola apre la porta di botto e la scopa cade in testa a {A}: spunta un bernoccolo a punta."
    ],
    "male": [
     "La bambola chiude il ripostiglio e gira la chiave: {A} esce dalla finestrella e corre a casa in calzini."
    ]
   },
   "finale": [
    "Il primo raggio passa sotto la porta: {A} esce alzando la scopa come una bandiera. Ha vinto!",
    "All'alba il ripostiglio si apre: {A} sbadiglia, il secchio in testa a mo' di elmo, e ha vinto."
   ]
  },
  "Guardaroba delle Pellicce Finte": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina apre il guardaroba, {A} spunta in pelliccia facendo «grr» e il mostro scappa.",
     "Sale qualcosa: {A} si mimetizza tra le pellicce finte, e il mostro ne accarezza una e passa oltre."
    ],
    "perde": [
     "La cosa della cantina ha freddo e si mette tutte le pellicce, una sull'altra: {A} resta tra le grucce."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si nasconde tra le pellicce col naso nel pelo: starnuti a raffica."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} si copre con cinque pellicce: che caldo. Esce in cortile solo un minuto."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra nel guardaroba, {A} le mette un colbacco e lei va a pavoneggiarsi allo specchio.",
     "La bambola tira una manica, la manica saluta: {A} dentro fa un balletto e lei applaude."
    ],
    "perde": [
     "La bambola prende le pellicce per cuccioli e le adotta tutte: {A} resta davanti a un armadio vuoto."
    ],
    "ferito": [
     "La bambola spazzola le pellicce, compresa quella con dentro {A}: capelli cotonati fino al soffitto."
    ],
    "male": [
     "Tra le pellicce finte è come un letto: {A} si assopisce e si risveglia quando il sole è già alto."
    ]
   },
   "finale": [
    "All'alba una pelliccia cammina da sola fino al portone: dentro c'è {A}, che ha vinto.",
    "Il sole entra dalle fessure, {A} esce in pelliccia come una diva: la scommessa è vinta."
   ]
  },
  "Sottoscala": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina passa proprio sopra {A}, che bussa da sotto i gradini: un salto, e torna in cantina.",
     "Sale la cosa della cantina: {A}, dal sottoscala, fa «ahi» a ogni gradino. Quella chiede scusa e torna giù."
    ],
    "perde": [
     "La cosa della cantina è pesante, un gradino cede: il sottoscala di {A} ha un piede che spunta dal soffitto."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} entra nel sottoscala e si alza in piedi, ma è basso. ¦ Capocciata."
    ],
    "male": [
     "La cosa della cantina abita nel sottoscala, e torna a casa: {A} le lascia il posto, e anche la villa."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola sale e scende le scale cercando: sotto, {A} segue il rumore dei suoi passi e sta al sicuro.",
     "La bambola bussa, {A} dal sottoscala fa la voce del postino e lei va ad aspettare la posta."
    ],
    "perde": [
     "La bambola decide che il sottoscala è la sua casetta: appende un quadretto, {A} deve uscire."
    ],
    "ferito": [
     "La bambola salta sui gradini e tutta la polvere piove su {A}: capelli grigi fino al mattino."
    ],
    "male": [
     "Nel sottoscala c'è una scopa e una sedia: {A} si siede, chiude gli occhi e si sveglia a mezzogiorno."
    ]
   },
   "finale": [
    "Un filo di sole passa tra i gradini: {A} spunta dal sottoscala e ha vinto la scommessa.",
    "È l'alba: i passi sopra la testa sono gli amici, {A} apre la porticina e grida vittoria."
   ]
  },
  "Casa delle Bambole Gigante": {
   "tag": "",
   "cantina": {
    "ok": [
     "Dalla cantina sale qualcosa di grosso: non passa dalla porta della casetta, e {A} fa il tè in miniatura.",
     "Il barattolo dei cetrioli suona il campanellino della casetta: {A} dice «siamo al completo»."
    ],
    "perde": [
     "Una botte della cantina rotola sul tetto della casa delle bambole, che si schiaccia: {A} sguscia fuori."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si tuffa nel lettino da bambola: ci sta di traverso e ha il torcicollo."
    ],
    "male": [
     "La cosa della cantina prende la casetta sotto braccio e la porta in giardino, con {A} dentro."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola torna a casa e trova {A} in cucina: preparano insieme biscotti finti e lei si scorda la caccia.",
     "La bambola bussa alla sua casetta, {A} fa la voce da postino e lei corre a cercare il pacco."
    ],
    "perde": [
     "La bambola rientra e trova {A} nella sua camera: cambia la serratura. ¦ È casa sua, dopotutto."
    ],
    "ferito": [
     "La bambola arriva a casa e {A} si nasconde sotto il lettino rosa: ora ha addosso un tutù."
    ],
    "male": [
     "La bambola mette {A} a letto, rimbocca le coperte e canta: sveglia a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole entra dalle finestrelle della casetta: {A} apre la porta rosa e ha vinto la scommessa.",
    "È l'alba: gli amici vedono uscire {A} dalla casa delle bambole, grande come sempre e con la vittoria in tasca."
   ]
  },
  "Sotto il Tavolo da Biliardo": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina si appoggia al biliardo, {A} di sotto fa rotolare una palla: la insegue giù.",
     "Sale qualcosa dalla cantina: {A} dà un colpetto da sotto e le palle si muovono da sole. La cosa scappa."
    ],
    "perde": [
     "Il mostro della cantina si porta giù il biliardo per il torneo: {A} resta a quattro zampe nel vuoto."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si rialza di colpo sotto il biliardo: bernoccolo tondo come una palla."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} si infila in buca d'angolo: è uno scivolo, e finisce in cortile."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola si china sotto il biliardo: {A} le regala la palla bianca e lei va a giocare a bocce.",
     "La bambola si arrampica sul biliardo, {A} di sotto fa toc toc e lei crede di aver rotto un uovo."
    ],
    "perde": [
     "La bambola mette la tovaglia sul biliardo e ci fa il picnic: sotto non c'è più posto per {A}."
    ],
    "ferito": [
     "La bambola tira le palle giù dal bordo e una trova la schiena di {A}: ora si cammina a gobba."
    ],
    "male": [
     "La bambola gioca a biliardo contro sé stessa, lentissima: {A}, di sotto, si addormenta fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole striscia sul pavimento fin sotto il biliardo: {A} rotola fuori e ha vinto la partita.",
    "All'alba {A} sbuca da sotto il panno verde con il gesso sul naso: la scommessa è vinta!"
   ]
  },
  "Stanza dei Giochi": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina entra, {A} accende il trenino e quello si siede a guardare il giro fino all'alba.",
     "Sale qualcosa dalla cantina: {A} lancia la palla pelosa e il mostro, come un cucciolo, la riporta."
    ],
    "perde": [
     "La cosa della cantina non aveva mai avuto un trenino: ora la stanza dei giochi è sua, e {A} trasloca."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} corre in calzini e pesta un mattoncino. ¦ Quello con gli spigoli."
    ],
    "male": [
     "La cosa della cantina dà la carica alla giostra: {A} ci sale, gira a mille e parte dalla finestra."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra, trova il tè pronto coi peluche e {A} fa il cameriere: lei è al settimo cielo.",
     "La bambola cerca tra i pupazzi: {A} si mette un naso rosso e lei crede sia un clown di pezza."
    ],
    "perde": [
     "La bambola fa l'appello dei giocattoli: {A} non è sulla lista, e deve lasciare la stanza."
    ],
    "ferito": [
     "La bambola carica la scimmietta coi piatti accanto a {A}: nelle orecchie resta il «cin cin»."
    ],
    "male": [
     "La bambola monta il trenino fino al portone: {A} ci sale sopra per gioco e finisce fuori."
    ]
   },
   "finale": [
    "Il sole entra dalla finestra dei giochi: {A} sventola un aquilone e ha vinto la scommessa.",
    "All'alba il cavallo a dondolo si ferma e {A} salta giù urlando «ce l'ho fatta!»."
   ]
  },
  "Serra delle Piante": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina entra in serra e {A} le annaffia i piedi: quella mette una fogliolina, commossa.",
     "Sale qualcosa: {A} si veste di foglie di banano e il mostro crede di essere in un documentario."
    ],
    "perde": [
     "La cosa della cantina è vegetariana, e aveva fame: a {A} resta un gambo di sedano per coprirsi."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si butta tra i cactus credendoli finti: camminata da granchio."
    ],
    "male": [
     "La cosa della cantina sparge il concime, di quello forte: {A} esce a prendere aria, fino a mattina."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra, {A} le mette una margherita in mano e lei comincia a contare i petali.",
     "La bambola cerca tra i vasi: {A} fa la lumaca, piano piano, e lei la segue per tutta la serra."
    ],
    "perde": [
     "La bambola raccoglie un mazzolino, poi un mazzo, poi tutta la serra: {A} non ha più una foglia davanti."
    ],
    "ferito": [
     "La bambola scuote un ramo e a {A} arriva una pigna sul naso: sembra un pomodoro maturo."
    ],
    "male": [
     "La bambola apre l'irrigazione: {A}, con l'acqua alle caviglie, scappa a casa a cambiarsi le calze."
    ]
   },
   "finale": [
    "Il sole entra dai vetri della serra: {A} si stira come un girasole e ha vinto.",
    "All'alba la pianta carnivora sbadiglia, {A} le dà il buongiorno ed è vittoria."
   ]
  },
  "Auto d'Epoca in Garage": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina entra in garage: {A} suona il clacson a trombetta e quella salta fino al soffitto.",
     "Qualcosa sale le scale: dall'auto d'epoca {A} accende i fari e la cosa, abbagliata, torna in cantina."
    ],
    "perde": [
     "Il mostro della cantina smonta l'auto d'epoca per farsi una slitta: {A} resta col volante in mano."
    ],
    "ferito": [
     "Per scappare dalla cosa della cantina {A} salta sull'auto d'epoca, che ha il tettuccio basso: bernoccolo."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} gira la chiave per scherzo e l'auto d'epoca parte davvero, fino a casa."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola salta sul cofano, {A} accende i tergicristalli e lei si diverte come sulle giostre.",
     "Con la bambola che gira intorno all'auto d'epoca, {A} le alza il finestrino in faccia: fine visita."
    ],
    "perde": [
     "La bambola trova le chiavi e porta l'auto d'epoca a fare un giretto: {A} resta in garage a piedi."
    ],
    "ferito": [
     "La bambola si affaccia dal finestrino, {A} salta sul sedile e si prende una molla nel sedere."
    ],
    "male": [
     "La bambola si mette al volante, con {A} sul sedile dietro: esce dal cancello, e non sa fare retromarcia."
    ]
   },
   "finale": [
    "Il primo sole batte sul parabrezza: {A} suona il clacson a festa, la scommessa è vinta!",
    "È l'alba: la portiera dell'auto d'epoca si apre e {A} scende come una stella del cinema. Ha vinto."
   ]
  },
  "Dentro il Pianoforte a Coda": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Il mostro della cantina apre il pianoforte: {A} pesta tre corde e il DONG lo fa rotolare giù.",
     "Sale qualcosa dalle scale, {A} dal pianoforte fa «plin plin»: la cosa crede a un fantasma e scappa."
    ],
    "perde": [
     "Il mostro della cantina si porta via il pianoforte per un concerto: {A} resta sul tappeto con un tasto."
    ],
    "ferito": [
     "Per scappare dalla cosa della cantina {A} salta tra le corde del pianoforte: ora ha le gambe a righe."
    ],
    "male": [
     "Il mostro della cantina chiama i facchini: {A} viaggia dentro il pianoforte fino a un'altra città."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola si mette al pianoforte, {A} da dentro suona una ninna nanna e lei si assopisce.",
     "La bambola vede i tasti muoversi da soli e corre a letto: dentro il pianoforte {A} si fa l'applauso."
    ],
    "perde": [
     "La bambola stacca il coperchio del pianoforte per farne uno scivolo: adesso {A} si vede benissimo."
    ],
    "ferito": [
     "La bambola sbatte il coperchio e dentro {A} prende il rimbombo: orecchie che suonano il la."
    ],
    "male": [
     "La bambola spinge il pianoforte fino in strada, con {A} dentro che suona la marcia: addio villa."
    ]
   },
   "finale": [
    "Il sole entra dal coperchio aperto: {A} esce dal pianoforte e fa un inchino da concertista. Vittoria.",
    "All'alba {A} strimpella da dentro il pianoforte la marcia della vittoria: sveglia tutta la villa."
   ]
  },
  "Cesta del Cane": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina vede {A} nella cesta, lo crede un cagnolino e gli lancia un biscotto.",
     "Sale qualcosa dalla cantina: {A} nella cesta fa un «bau» profondo e il mostro, che ha paura dei cani, fila."
    ],
    "perde": [
     "La cosa della cantina ha trovato un cagnolino e gli serve la cesta: {A} si alza, per educazione."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si arrotola nella cesta del cane: ora cammina a quattro zampe."
    ],
    "male": [
     "La cosa della cantina arriva col guinzaglio: «Passeggiata!». {A} è nella cesta, deve recitare, ed esce."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola trova {A} nella cesta e lancia la pallina: poi va a riprendersela lei, si diverte così.",
     "La bambola sbircia la cesta: {A} russa da cucciolo, lei mette il dito sulle labbra e va via."
    ],
    "perde": [
     "La bambola mette le ruote alla cesta, è il suo passeggino nuovo: {A} deve scendere."
    ],
    "ferito": [
     "La bambola spazzola {A} come un barboncino: ora ha una cofana riccia che non si abbassa."
    ],
    "male": [
     "La bambola porta la cesta dalla toelettatura, con dentro {A}: bagnetto, phon, pronto a mezzogiorno."
    ]
   },
   "finale": [
    "All'alba il sole lecca il naso di {A}: fuori dalla cesta, la scommessa è vinta.",
    "Canta il gallo, {A} balza dalla cesta abbaiando di gioia: ha vinto davvero."
   ]
  },
  "Botte Vuota": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina si siede sulla botte, {A} dentro fa rimbombare un «oooh» e lui salta.",
     "Sale qualcosa: {A} fa rotolare la botte fino ai piedi del mostro e lui scende a fare slalom."
    ],
    "perde": [
     "La cosa della cantina riconosce la botte: è la sua, c'è il nome sotto. {A} si scusa ed esce."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} salta nella botte, che era in discesa: gira tutto, anche da fermi."
    ],
    "male": [
     "La cosa della cantina gioca a bowling con la botte, e dentro c'è {A}: strike sul cancello, dal lato fuori."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola sbircia dal tappo, {A} le sussurra «miao» e lei se ne va a cercare il gattino.",
     "La bambola tamburella sulla botte, {A} risponde a ritmo e la caccia diventa un concerto."
    ],
    "perde": [
     "La bambola fa due buchi nella botte, è una nave coi suoi oblò: {A} si vede da tutte e due le parti."
    ],
    "ferito": [
     "La bambola salta sulla botte e rimbomba tutto: {A} ora parla con voce di caverna."
    ],
    "male": [
     "La bambola dà una spintarella alla botte, e la villa è in collina: {A} si ferma in piazza, in paese."
    ]
   },
   "finale": [
    "Il tappo salta, entra il sole e {A} esce dalla botte come un tappo di festa. Ha vinto!",
    "All'alba la botte rotola fino al portone: ne sbuca {A} che alza le braccia, è vittoria."
   ]
  },
  "Dietro l'Arazzo": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale un mostro e ammira l'arazzo con l'unicorno: {A} da dietro gli muove la coda e lui fugge.",
     "Sale qualcosa dalla cantina: {A} si appiattisce dietro l'arazzo, il mostro saluta l'unicorno e passa oltre."
    ],
    "perde": [
     "La cosa della cantina prende l'arazzo per farsi un mantello: dietro restano solo il muro e {A}."
    ],
    "ferito": [
     "Con la cosa della cantina vicina, {A} respira la polvere dell'arazzo: starnuti a mitraglia."
    ],
    "male": [
     "Dietro l'arazzo c'è una porta per il prato: {A} scappa dalla cosa della cantina e non torna più."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola parla con l'unicorno dell'arazzo, {A} risponde da dietro con voce di cavallo: felicità.",
     "Sotto l'arazzo spuntano due piedi: {A} li solleva e la bambola vede solo un unicorno che vola."
    ],
    "perde": [
     "La bambola taglia l'arazzo per farsi un vestitino: {A} non ha più niente dietro cui stare."
    ],
    "ferito": [
     "La bambola tira una frangia e l'arazzo cade addosso a {A}: in testa resta una parrucca di polvere."
    ],
    "male": [
     "La bambola sbatte l'arazzo alla finestra per pulirlo, e dietro c'era ancora {A}: volo sull'aiuola."
    ]
   },
   "finale": [
    "La luce dell'alba accende l'unicorno: {A} esce da dietro l'arazzo e la scommessa è vinta.",
    "Canta il gallo: l'arazzo si scosta e {A} fa un inchino davanti agli amici a bocca aperta. Vittoria!"
   ]
  },
  "Cantinetta dei Formaggi": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina annusa la cantinetta, fa una smorfia e va via: {A} continua a sgranocchiare.",
     "Sale qualcosa: {A} dalla cantinetta offre una fetta di gorgonzola e il mostro, sconfitto, torna di sotto."
    ],
    "perde": [
     "Il mostro della cantina ha fame di formaggio: svuota gli scaffali, {A} resta in una cantinetta vuota."
    ],
    "ferito": [
     "Per scappare dalla cosa della cantina {A} si siede sul taleggio: ora lascia la scia."
    ],
    "male": [
     "Arriva la cosa della cantina, ma la puzza dei formaggi è peggio: {A} esce a respirare, fino a mattina."
    ]
   },
   "bambola": {
    "ok": [
     "Che puzza! La bambola si tappa il naso e scappa dalla cantinetta: {A} può ridere senza far rumore.",
     "La bambola cerca tra le forme: {A} le regala una fetta coi buchi da usare come occhiali, e lei va a mostrarla."
    ],
    "perde": [
     "La bambola arieggia la cantinetta e butta le forme: senza puzza, ora {A} si trova in un secondo."
    ],
    "ferito": [
     "La bambola chiude la porta sui piedi di {A}: l'alluce ora è grande come un caciocavallo."
    ],
    "male": [
     "La bambola chiude la porta per la puzza: {A} esce dalla finestrella e va a lavarsi a casa. ¦ Due volte."
    ]
   },
   "finale": [
    "Il sole sveglia la villa e il naso degli amici: c'è {A} che esce profumando di grana. Ha vinto!",
    "All'alba {A} sbuca dalla cantinetta con una forma di pecorino come coppa: la scommessa è vinta."
   ]
  },
  "Stanza del Cucito": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina entra, {A} gli prende le misure con il metro e lui resta immobile un'ora.",
     "Sale la cosa della cantina: {A} fa partire la macchina da cucire, e quella crede che arrivi un treno."
    ],
    "perde": [
     "La cosa della cantina deve fare un orlo da trecento anni e si siede a cucire: {A} le lascia la stanza."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si butta tra le stoffe e si cuce le maniche insieme: saluta a due mani."
    ],
    "male": [
     "La cosa della cantina vuole un vestito da sera: {A} esce a cercare la stoffa, e il mercato apre alle otto."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra, {A} le cuce un fiocco nuovo in due punti e lei corre a mostrarlo ai quadri.",
     "La bambola cerca tra le stoffe: {A} si traveste da manichino e lei prende le misure da sola."
    ],
    "perde": [
     "La bambola usa tutte le stoffe per farsi il guardaroba: {A} resta tra gli scaffali vuoti."
    ],
    "ferito": [
     "La bambola gira intorno a {A} col filo: sembra un rocchetto, e cammina a passettini."
    ],
    "male": [
     "La bambola vuole una trapunta: {A} ci lavora ore, ci si avvolge per prova e dorme fino a tardi."
    ]
   },
   "finale": [
    "All'alba {A} cuce l'ultimo punto, apre la tenda e il sole conferma: ha vinto.",
    "Il sole entra dall'abbaino sui rocchetti: {A} sventola un fazzoletto ricamato con scritto «vinto»."
   ]
  },
  "Dietro le Tende Rosse": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina guarda le tende rosse, {A} le apre come a teatro e lui si inchina da attore.",
     "Sale la cosa della cantina: {A}, dietro la tenda, dice «Silenzio, si recita!». Quella esce in punta di piedi."
    ],
    "perde": [
     "La cosa della cantina vuole un vestito rosso da gran sera: {A} resta dietro l'asta delle tende."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si arrotola nella tenda, dieci giri: ora cammina come una mummia."
    ],
    "male": [
     "La cosa della cantina tira la tenda, {A} tira dall'altra parte e la tenda si strappa: volo giù, sull'aiuola."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola tira l'orlo, {A} fa «sipario!» e lei corre in prima fila ad applaudire.",
     "La bambola vede due scarpe sotto la tenda, crede che siano vuote e se le prova: {A} resta in calzini."
    ],
    "perde": [
     "La bambola apre le tende rosse e annuncia lo spettacolo: sul palco c'è {A}, e il pubblico guarda."
    ],
    "ferito": [
     "La bambola tira la tenda, l'asta scende: {A} ha un bozzo che sembra un pomello."
    ],
    "male": [
     "La bambola recita tutte le parti di un dramma: dietro la tenda {A} dorme, fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole passa dal tessuto rosso: {A} apre le tende e fa l'inchino della vittoria.",
    "All'alba le tende si aprono da sole: dietro c'è {A}, con le braccia alzate. Vittoria!"
   ]
  },
  "Credenza della Nonna": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina apre la credenza, {A} gli passa un piatto da asciugare e lui si mette al lavoro.",
     "Sale qualcosa dalle scale: {A} fa tintinnare le tazzine nella credenza, e la cosa scappa per paura di rompere."
    ],
    "perde": [
     "Le botti della cantina urtano la credenza: cocci ovunque e {A} scappa via con un piattino in testa."
    ],
    "ferito": [
     "Con la cosa della cantina alle calcagna, {A} si infila nella credenza e la zuccheriera fa da cappello."
    ],
    "male": [
     "Sale la cosa della cantina e nella credenza squilla il telefono: è la nonna di {A}. «A casa, subito.»"
    ]
   },
   "bambola": {
    "ok": [
     "La bambola apre lo sportello, {A} le passa la scatola di latta dei biscotti e lei se ne va con quella.",
     "Da dentro la credenza {A} fa «ssst, dormono le porcellane»: la bambola se ne va in punta di piedi."
    ],
    "perde": [
     "La bambola trasforma la credenza della nonna nel suo salotto da tè: per {A} non c'è più posto."
    ],
    "ferito": [
     "La bambola bussa sui vetri e un coperchio di zuppiera cade sulla testa di {A}: che bernoccolo."
    ],
    "male": [
     "La bambola chiede il servizio buono della nonna: {A} lo porta in salvo a casa, una tazzina alla volta."
    ]
   },
   "finale": [
    "Il sole entra tra le tazzine e illumina {A}, che apre lo sportello e festeggia: ha vinto.",
    "Alba: la credenza cigola, {A} sbuca con un biscotto in bocca e si gode la vittoria."
   ]
  },
  "Cassapanca dell'Ingresso": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina si riposa sulla cassapanca: {A} da dentro spinge forte e lo catapulta.",
     "Sale qualcosa dalla cantina: {A}, dalla cassapanca, dice «Chiuso, riapre martedì». La cosa torna giù."
    ],
    "perde": [
     "Una botte della cantina cade sulla cassapanca e la sfonda: {A} esce con un buco nei pantaloni."
    ],
    "ferito": [
     "Per scappare dalla cosa della cantina {A} si tuffa nella cassapanca, e il coperchio arriva subito dopo."
    ],
    "male": [
     "La cosa della cantina si avvicina alla cassapanca, che è accanto al portone: {A} fa due conti, ed esce."
    ]
   },
   "bambola": {
    "ok": [
     "«C'è qualcuno?» bussa la bambola: {A} risponde «niente in casa» e lei se ne va senza discutere.",
     "La bambola si affaccia, {A} le dà un guanto spaiato trovato lì dentro: lei va a cercare l'altro."
    ],
    "perde": [
     "La bambola ci mette dentro i suoi giochi: la cassapanca è piena e {A} deve traslocare."
    ],
    "ferito": [
     "La bambola salta sul coperchio e {A} dentro salta con lei: che sedere ammaccato."
    ],
    "male": [
     "La bambola fa portare la cassapanca in giardino, vuole la panchina: {A} esce, e il portone è già chiuso."
    ]
   },
   "finale": [
    "All'alba {A} solleva il coperchio proprio davanti al portone e saluta il sole: ha vinto.",
    "Il primo raggio entra dall'ingresso: {A} balza fuori dalla cassapanca e la scommessa è vinta!"
   ]
  },
  "Soppalco dei Cuscini": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina sale la scaletta, {A} gli molla una cuscinata di piume e quello ruzzola giù.",
     "Sale la cosa della cantina: {A} si seppellisce tra i cuscini, e quella ne vede solo cinquanta uguali."
    ],
    "perde": [
     "La cosa della cantina porta giù i cuscini, uno per ogni gradino, così scende comoda: a {A} restano le assi."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} salta sul soppalco, e i cuscini stavano tutti dall'altra parte."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} salta dalla finestra coi cuscini sotto: atterraggio perfetto, in giardino."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola sale a piccoli passi, {A} le offre un cuscino a forma di stella e lei ci fa la nanna.",
     "La bambola cerca tra le piume: {A} fa volare una piuma sul suo naso di porcellana e lei starnutisce."
    ],
    "perde": [
     "La bambola fa la casetta coi cuscini e ci mette la porta: per {A} non c'è più un angolo."
    ],
    "ferito": [
     "La bambola salta sui cuscini e {A} schizza in alto fino alla lampada: capelli tiepidi e bozzo."
    ],
    "male": [
     "La bambola fa la battaglia coi cuscini e vince: {A} crolla sul mucchio, fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole entra tra le travi: {A} emerge dai cuscini con le piume in testa e ha vinto.",
    "Alba: cade un cuscino di sotto, poi un altro, poi {A} che atterra sul morbido e festeggia."
   ]
  },
  "Scivolo della Biancheria": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina sale, {A} scivola giù nel condotto e gli passa sotto il naso: non lo vede.",
     "Sale qualcosa: {A} dallo scivolo fa piovere un lenzuolo sulla testa del mostro, che inciampa."
    ],
    "perde": [
     "La cosa della cantina prova lo scivolo e resta incastrata a metà: per {A} è chiuso, ingorgo."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si butta nello scivolo: in fondo oggi non c'erano lenzuola."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} si butta nello scivolo a razzo: salta la lavanderia, atterra in giardino."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola si affaccia allo scivolo, {A} dal basso le fa «ciao» e lei scende a fare la giostra.",
     "La bambola chiama nel condotto, {A} risponde da sopra e lei va a cercare al piano sbagliato."
    ],
    "perde": [
     "La bambola scopre lo scivolo e lo fa cento volte, urlando «Ancora!»: {A} deve lasciarle la fila."
    ],
    "ferito": [
     "La bambola butta un pigiama nel condotto, che cade in testa a {A}: adesso vede a righe."
    ],
    "male": [
     "La bambola chiude lo sportello: {A} finisce nel sacco dei panni, e il furgone della tintoria passa presto."
    ]
   },
   "finale": [
    "Il sole entra dalla bocca dello scivolo: {A} risale a quattro zampe e ha vinto.",
    "All'alba si sente un «whooosh»: è {A} che scivola giù per festeggiare la scommessa vinta."
   ]
  },
  "Veranda a Vetri": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale dalla cantina un'ombra enorme: in veranda la luna la mostra, è un coniglione, e {A} lo accarezza.",
     "Sale qualcosa dalla cantina, {A} bussa sui vetri e la cosa, vedendosi riflessa, scappa a gambe levate."
    ],
    "perde": [
     "Il mostro della cantina sfonda un vetro della veranda: ci entra il vento e {A} deve sloggiare."
    ],
    "ferito": [
     "Fuggendo dalla cosa della cantina, {A} non vede il vetro della veranda e ci stampa il naso."
    ],
    "male": [
     "La porta della veranda dà sul prato: {A} scappa dalla cosa della cantina e corre fino a casa."
    ]
   },
   "bambola": {
    "ok": [
     "Attraverso i vetri la bambola vede {A}, ma non trova la porta della veranda e gira tutta la notte.",
     "La bambola entra in veranda e {A} le indica la luna: si siede a guardarla e si scorda perché era venuta."
    ],
    "perde": [
     "La bambola pulisce i vetri così bene che la veranda è un palcoscenico: {A} non si nasconde più."
    ],
    "ferito": [
     "La bambola si appiccica al vetro col faccione schiacciato: a {A}, dal ridere, viene la voce da paperetta."
    ],
    "male": [
     "La bambola gratta i vetri per ore: {A} non regge, apre la porta sul prato e va a dormire in macchina."
    ]
   },
   "finale": [
    "Il sole sorge davanti alla veranda: {A} gli fa ciao dai vetri e ha vinto la scommessa.",
    "All'alba gli amici in giardino vedono {A} in vestaglia dietro i vetri, col caffè: la vittoria è sua."
   ]
  },
  "Sala da Ballo": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina entra in sala da ballo, {A} lo invita a un valzer e lo fa girare fino alle scale.",
     "Sale qualcosa dalla cantina: {A} si mette tra i manichini dei ballerini, e la cosa invita quello sbagliato."
    ],
    "perde": [
     "Il mostro della cantina si innamora della pista e balla lì ogni sera: per {A} non c'è angolo libero."
    ],
    "ferito": [
     "Per scappare dalla cosa della cantina {A} corre sul pavimento lucidissimo: scivolata, e gamba a compasso."
    ],
    "male": [
     "Il mostro della cantina fa un trenino: {A} si accoda e il trenino esce dalla porta. Fine."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola vuole ballare: {A} la fa girare come una trottola, e quella gira ancora adesso.",
     "La bambola cerca chi è senza coppia: {A} balla con una scopa. Tutto regolare, e lei passa oltre."
    ],
    "perde": [
     "La bambola affitta la sala per il suo compleanno e invita i fantasmi: {A} non ha più un angolo."
    ],
    "ferito": [
     "La bambola fa girare {A} a velocità da trottola: ora ha le gambe molli che ballano da sole."
    ],
    "male": [
     "La bambola apre le porte per il gran finale: {A} fa l'ultimo giro di valzer dritto in giardino."
    ]
   },
   "finale": [
    "Il sole entra dai finestroni della sala da ballo: {A} fa l'ultimo giro e ha vinto.",
    "All'alba {A} saluta gli amici con un inchino da gran ballo: la scommessa è vinta."
   ]
  },
  "Dentro l'Orologio a Pendolo": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Un mostro sale dalla cantina e sente {A} battere tredici colpi: è tardissimo, e scappa a dormire.",
     "Sale la cosa della cantina: {A}, dentro l'orologio, fa «cucù» dodici volte. Quella si commuove e scende."
    ],
    "perde": [
     "La cosa della cantina arriva sempre tardi e le serve un orologio: prende questo, e {A} resta senza."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si chiude nell'orologio e il pendolo passa sul naso. Tic. ¦ Toc."
    ],
    "male": [
     "La cosa della cantina, per scherzo, sposta le lancette sulle sette: {A} esce a festeggiare. Erano le due."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola apre lo sportello dell'orologio, {A} fa il cucù e lei corre a cercare un uccellino.",
     "La bambola guarda il pendolo, {A} lo fa andare avanti e indietro e lei si assopisce in piedi."
    ],
    "perde": [
     "La bambola fa le trecce al pendolo e ci mette i fiocchi: ora quell'orologio lo guardano tutti, e {A} si vede."
    ],
    "ferito": [
     "La bambola fa suonare la mezzanotte con {A} dentro: ora sente dodici volte ogni parola."
    ],
    "male": [
     "La bambola porta a riparare l'orologio, con {A} dentro: pronto lunedì."
    ]
   },
   "finale": [
    "Batte l'alba, lo sportellino si apre e ne esce {A} che fa cucù: la scommessa è vinta!",
    "L'orologio segna l'alba, si apre lo sportello ed esce {A}, in perfetto orario: ha vinto!"
   ]
  },
  "Canoa Appesa al Soffitto": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina passa sotto la canoa: {A}, dall'alto, le toglie il cappello col remo. Scappa spettinata.",
     "Sale qualcosa: {A} in canoa fa il verso dell'anatra e il mostro, che ha paura delle anatre, fila giù."
    ],
    "perde": [
     "La cosa della cantina stacca la canoa, giù in cantina c'è una perdita: {A} deve sbarcare."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} salta sulla canoa e il soffitto è subito lì: bernoccolo."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} rema per la paura e le corde cedono: scale, portone, stagno."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola guarda in su: {A} le cala una lenza con un fiocchetto e lei gioca a fare il pesce.",
     "La bambola cerca sotto, {A} dondola piano in canoa e lei non pensa mai di guardare al soffitto."
    ],
    "perde": [
     "La bambola parte in crociera e la canoa le serve: {A} scende a terra, senza biglietto."
    ],
    "ferito": [
     "La bambola tira la corda e la canoa dondola: {A} scende col mal di mare e la faccia verde."
    ],
    "male": [
     "La bambola dondola la canoa piano piano, come una culla: {A} dorme fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole entra dall'abbaino e la canoa dondola: {A} rema fino alla vittoria.",
    "All'alba {A} scende dalla canoa con il remo come scettro: ha vinto la scommessa."
   ]
  },
  "Forno del Pane Spento": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale un mostro a dieta: {A} dal forno fa «sono un panino» e lui, per non cedere, gira i tacchi.",
     "Qualcosa sale dalla cantina e {A} si infila nel forno spento: la cosa cerca ovunque, ma non tra le pagnotte."
    ],
    "perde": [
     "Dalla cantina rotolano su le botti e il forno del pane ne è pieno: per {A} niente posto."
    ],
    "ferito": [
     "Per scappare dalla cosa della cantina {A} si tuffa nel forno, che è pieno di farina: ora sembra un bignè."
    ],
    "male": [
     "Il forno ha uno sportello dietro: {A} sfugge alla cosa della cantina e sbuca dal fornaio del paese."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola apre il forno: {A} fa il pupazzo di neve con la farina e lei va a cercare la carota.",
     "La bambola ha fame, {A} dal forno le passa un grissino: merenda insieme e lei si scorda la caccia."
    ],
    "perde": [
     "La bambola decide di infornare dei biscotti di plastica e si tiene il forno: {A} deve sfrattare."
    ],
    "ferito": [
     "La bambola chiude lo sportello di scatto e {A} dà una testata sulla volta del forno: bernoccolo tondo."
    ],
    "male": [
     "Il forno spento è tiepido e profuma di pane: mentre la bambola cerca, {A} dorme fino a mezzogiorno."
    ]
   },
   "finale": [
    "Canta il gallo, il forno si apre e sforna {A}, con la crosta dorata: la scommessa è vinta!",
    "Il sole entra nel forno e trova {A} con la farina sul naso: notte finita, scommessa vinta!"
   ]
  },
  "Tenda da Campeggio in Salotto": {
   "tag": "",
   "cantina": {
    "ok": [
     "Toc toc dalla cantina sulla tenda: {A} chiude la cerniera, accende la torcia e fa l'ombra di un orso.",
     "Sale qualcosa dalle scale: {A} fa russare la tenda a ritmo di campeggio e la cosa passa in punta di piedi."
    ],
    "perde": [
     "Il mostro della cantina si porta via la tenda, picchetti compresi: {A} non ha più dove stare."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} chiude la cerniera in fretta e ci incastra il mento."
    ],
    "male": [
     "La cosa della cantina prende la tenda e parte per la montagna: dentro c'è ancora {A}. ¦ Bel panorama."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola bussa alla tenda: {A} le offre una caramella gommosa, e lei va ad arrostirla nel camino.",
     "La bambola gira intorno alla tenda, {A} apre di colpo la cerniera e dice «buonanotte!»: lei fugge."
    ],
    "perde": [
     "La bambola smonta i paletti per farsi le bacchette: la tenda di {A} si affloscia sul pavimento."
    ],
    "ferito": [
     "La bambola tira una corda e la tenda crolla su {A}: capelli elettrici, e picchetto nel calzino."
    ],
    "male": [
     "La bambola chiude la cerniera e trascina la tenda sulle scale: {A} scivola fino al cancello."
    ]
   },
   "finale": [
    "Il sole scalda la tenda: {A} apre la cerniera, si stiracchia e ha vinto la scommessa.",
    "All'alba dalla tenda in salotto esce {A} in pigiama, con la bandierina: scommessa vinta!"
   ]
  },
  "Stanza delle Maschere": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina entra e vede cento facce che lo fissano: una è {A} che gli strizza l'occhio.",
     "Sale qualcosa: {A} si mette la maschera da lupo, fa «auuu» in coro con le altre e il mostro torna giù."
    ],
    "perde": [
     "La cosa della cantina deve andare a una festa e le prova tutte: {A} resta davanti ai chiodi vuoti."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} infila una maschera da bambino, strettissima: orecchie a sventola."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} si mette la maschera da cavallo e ci crede: galoppo fino in paese."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola chiede a {A} una maschera da coniglio, si piace e va a mostrarsi al quadro della Contessa.",
     "La bambola cerca faccia per faccia: una le risponde con un becco da pappagallo, è {A}, e lei scappa."
    ],
    "perde": [
     "La bambola mette alle maschere il rossetto e le appende in salotto: {A} non sa più dietro a chi stare."
    ],
    "ferito": [
     "La bambola fa cadere una maschera col nasone su {A}: il naso sotto si è adeguato."
    ],
    "male": [
     "La bambola vuole il carnevale: prende per mano {A}, in maschera, e la sfilata finisce in piazza."
    ]
   },
   "finale": [
    "Il sole entra dalla finestra: {A} si toglie la maschera e mostra il sorriso della vittoria.",
    "All'alba {A} saluta con due maschere in mano, una che ride e una che piange di gioia: ha vinto."
   ]
  },
  "Sotto la Scrivania del Conte": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A}, da sotto, suona il campanello del Conte. Quella dice «Subito!» e corre giù.",
     "Sale la cosa della cantina: da sotto la scrivania {A} allunga una bolletta da pagare, e quella si ritira."
    ],
    "perde": [
     "La cosa della cantina ha un colloquio di lavoro e si siede alla scrivania: sotto, {A} trova tre piedi."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si nasconde sotto la scrivania, ma il cassetto era aperto: bozzo."
    ],
    "male": [
     "La cosa della cantina rovescia il calamaio: {A}, blu dalla testa ai piedi, corre a casa a farsi la doccia."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola si siede sulla sedia del Conte: {A} sotto le allaccia le scarpine, lei ride e va via.",
     "La bambola fa i compiti sulla scrivania: {A}, da sotto, suggerisce. Lei prende dieci e va a dirlo a tutti."
    ],
    "perde": [
     "La bambola gioca alla segretaria: «Il Conte non riceve». {A} deve lasciare la scrivania."
    ],
    "ferito": [
     "La bambola cerca una penna sotto la scrivania e trova {A}: baffi blu, e non vengono via."
    ],
    "male": [
     "La bambola detta a {A} le memorie del Conte, pagina uno: si dorme a pagina due, fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole entra dalla finestra dello studio: {A} esce da sotto la scrivania e ha vinto.",
    "All'alba {A} firma la sua vittoria col sigillo del Conte: scommessa vinta."
   ]
  },
  "Sala da Bowling": {
   "tag": "r",
   "cantina": {
    "ok": [
     "La cosa della cantina sale: {A} lancia la boccia e lei scappa saltando per non fare il birillo.",
     "Sale la cosa della cantina: {A} si mette in fila coi birilli, e quella ne conta undici ma lascia perdere."
    ],
    "perde": [
     "La cosa della cantina fa strike al primo colpo: birilli dappertutto, e dietro si vede {A}."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} corre sulla pista lucida e scivola fino ai birilli: sedere dolente."
    ],
    "male": [
     "La cosa della cantina tira la boccia, {A} la schiva scivolando: pista, corridoio, portone, prato."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola prova a giocare: {A} le regge la boccia, lei fa strike e va a festeggiare di sopra.",
     "La bambola lancia la boccia e ci resta attaccata: strike, con lei in mezzo. {A} applaude piano."
    ],
    "perde": [
     "La bambola chiude la pista per una festa di compleanno: la sala di {A} è prenotata."
    ],
    "ferito": [
     "La bambola fa rotolare una boccia sul piede di {A}: si saltella per tutta l'ora."
    ],
    "male": [
     "La bambola vuole la coppa del torneo: {A} esce a cercarla in macchina, e il portone si chiude."
    ]
   },
   "finale": [
    "Il sole entra nella sala da bowling, {A} fa l'ultimo tiro: strike, e scommessa vinta!",
    "È l'alba: {A} esce dalla sala da bowling con le scarpette a righe e la scommessa in tasca."
   ]
  },
  "Dentro la Statua del Cavallo": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina si ferma davanti al cavallo: {A} da dentro nitrisce e lei salta per la paura.",
     "Sale qualcosa: {A} nella pancia del cavallo fa rimbombare un «chi va là?», e quello torna giù."
    ],
    "perde": [
     "La cosa della cantina sale in groppa, ed è pesante: la statua si apre a metà, e nel mezzo c'è {A}."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} entra nel cavallo e chiude lo sportello. ¦ Il naso era ancora fuori."
    ],
    "male": [
     "La cosa della cantina iscrive il cavallo al palio del paese, e dentro c'è {A}: arrivano ultimi, ma in piazza."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola sale a cavallo: {A}, da dentro, fa «clop clop», e lei dopo dieci chilometri dorme.",
     "La bambola offre una carota al cavallo, e {A} la prende: lei corre a dirlo a tutti."
    ],
    "perde": [
     "La bambola trova lo sportello e ci mette le sue pentoline: nel cavallo {A} non ci sta più."
    ],
    "ferito": [
     "La bambola fa dondolare la statua al galoppo, e dentro c'è {A}: mal di mare, a cavallo."
    ],
    "male": [
     "La bambola mette le rotelle al cavallo e gli dà una pacca: {A} parte per il viale, in discesa."
    ]
   },
   "finale": [
    "Il sole illumina la criniera di pietra: {A} esce dalla pancia del cavallo come un eroe. Ha vinto!",
    "All'alba lo sportello del cavallo si apre e {A} salta giù tra gli applausi: scommessa vinta."
   ]
  },
  "Soffitta delle Valigie": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina apre dieci valigie e trova dieci calzini: {A} era nell'undicesima.",
     "Sale la cosa della cantina: {A} le rovescia in testa un baule di cappotti, e quella va a cercare la neve."
    ],
    "perde": [
     "La cosa della cantina va in vacanza e prende la valigia più grande: {A} esce, insieme ai costumi."
    ],
    "ferito": [
     "Sale la cosa della cantina, {A} chiude il baule in fretta sul ciuffo: taglio nuovo e storto."
    ],
    "male": [
     "La cosa della cantina porta la valigia alla stazione, e dentro c'è {A}: binario tre, in orario."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola apre le valigie una a una, e in ogni vestito si specchia: a quella di {A} non arriva mai.",
     "La bambola trova un vestito da viaggio tra le valigie di {A}, lo indossa e parte per la sua vacanza."
    ],
    "perde": [
     "La bambola sceglie la valigia di {A} come casa delle vacanze: etichetta e lucchetto."
    ],
    "ferito": [
     "La bambola si siede sulla valigia per chiuderla, e dentro c'è {A}: schiena piegata come le camicie."
    ],
    "male": [
     "La bambola attacca un'etichetta sulla valigia di {A}: «Spedire a casa». E parte per posta."
    ]
   },
   "finale": [
    "Il sole entra dalla finestrella della soffitta: {A} sbuca dalla valigia con la faccia a pieghe e ha vinto.",
    "Canta il gallo, la cerniera si apre e {A} annuncia la fine del viaggio: ha vinto!"
   ]
  },
  "Stanza del Bebè": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina entra: {A} carica il carillon e lei, con la ninna nanna, si addormenta sulla soglia.",
     "Sale qualcosa: {A} dalla culla fa «uè» fortissimo e quello, che non sa cambiare pannolini, scappa."
    ],
    "perde": [
     "La cosa della cantina prova la culla, e la culla cede: per lei {A} deve liberare anche il fasciatoio."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} corre nella stanza del bebè e pesta la paperella: capitombolo con squittio."
    ],
    "male": [
     "La cosa della cantina adora i bebè: mette {A} nella carrozzina e fa una passeggiata, fino a mezzogiorno."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra e {A} le mette il ciuccio: lei fa due versi, chiude gli occhi e dorme.",
     "La bambola entra nella stanza: {A} gira la giostrina sopra la culla e lei la fissa incantata."
    ],
    "perde": [
     "La bambola si mette nella culla: «Io sono più piccola». {A} non può dire niente, e si sposta."
    ],
    "ferito": [
     "La bambola scuote il sonaglio nell'orecchio di {A}: adesso il mondo fa «dlin dlin»."
    ],
    "male": [
     "La bambola gira il carillon e rimbocca la copertina: {A} dorme come un bebè, fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole entra dalle tendine con gli orsetti: {A} si alza dalla culla e ha vinto!",
    "All'alba il carillon suona l'ultima nota: {A} esce a festeggiare con il ciuccio come medaglia."
   ]
  },
  "Portaombrelli Gigante": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina passa: {A} apre un ombrello sulla testa e sembra un fungo. Quella non mangia funghi.",
     "Sale la cosa della cantina: {A} sfodera un ombrello come una spada, «In guardia!». Quella si arrende."
    ],
    "perde": [
     "La cosa della cantina ci mette i suoi ombrelli bagnati, sono trenta: per {A} non c'è più posto."
    ],
    "ferito": [
     "Sale qualcosa, {A} si tuffa tra gli ombrelli e una stecca lascia un segno sul naso."
    ],
    "male": [
     "La cosa della cantina svuota fuori dal portone il portaombrelli con dentro {A}: «C'era dell'acqua», dice."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola apre un ombrello, arriva uno spiffero e la porta in soffitta: {A} la saluta con la mano.",
     "La bambola cerca {A} nel portaombrelli ma vede solo manici: apre un parasole e va a fare la passeggiata."
    ],
    "perde": [
     "La bambola ci pianta un girasole, pensa che sia un vaso: {A} esce, con la terra nelle scarpe."
    ],
    "ferito": [
     "La bambola fa girare il portaombrelli come una trottola: {A} ne esce con le gambe molli."
    ],
    "male": [
     "La bambola apre un ombrello enorme, {A} si aggrappa al manico, tira vento: si scende in paese."
    ]
   },
   "finale": [
    "Il sole spunta dall'ingresso: {A} esce dal portaombrelli con un ombrello come bandiera e ha vinto.",
    "All'alba gli amici cercano un ombrello e ci trovano {A}, sorridente: la scommessa è vinta."
   ]
  },
  "Dietro il Quadro Grande": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A} mette il naso nel buco del ritratto, e quella fa l'inchino al Conte.",
     "Sale la cosa della cantina: «Le scarpe!», tuona {A} da dietro il quadro. Quella si guarda i piedi e scende."
    ],
    "perde": [
     "La cosa della cantina, amante dell'arte, si porta di sotto il quadro: {A} non ha più niente davanti."
    ],
    "ferito": [
     "Sale la cosa della cantina, il quadro traballa e la cornice dorata batte in testa a {A}."
    ],
    "male": [
     "La cosa della cantina porta il quadro all'asta, in città: {A}, dietro, sale di prezzo e di piano."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola fissa il quadro, e il quadro le strizza un occhio: è quello di {A}. Lei arrossisce e scappa.",
     "La bambola trova il quadro e gli fa i baffi col pennarello: {A} dietro non fiata, e lei va via."
    ],
    "perde": [
     "La bambola decide che il quadro è suo e lo appende nella camera sua: il posto di {A} non c'è più."
    ],
    "ferito": [
     "La bambola tocca il quadro col dito, «È vero?», proprio dove c'è {A}: occhio nero, d'autore."
    ],
    "male": [
     "La bambola raddrizza il quadro, scatta il passaggio segreto: {A} scivola giù, fino alla fontana in giardino."
    ]
   },
   "finale": [
    "Il sole illumina la tela: {A} esce da dietro la cornice come un capolavoro e ha vinto!",
    "All'alba il quadro si sposta: c'è {A} che sorride, meglio di un ritratto. La scommessa è vinta."
   ]
  },
  "Amaca": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina passa sotto l'amaca e non guarda mai in alto: {A} trattiene il fiato, e basta così.",
     "Sale la cosa della cantina e inciampa nella corda dell'amaca: {A} dondola, quella rotola giù."
    ],
    "perde": [
     "La cosa della cantina si sdraia sull'amaca di {A}, si addormenta e nessuno riesce a svegliarla."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si gira di colpo nell'amaca: gira anche lei, e il pavimento è lì."
    ],
    "male": [
     "La cosa della cantina tira l'amaca, poi la molla: {A} parte come da una fionda, fino all'orto."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola arriva all'amaca e vuole salire: {A} la dondola, e in due minuti dorme. Lei.",
     "La bambola cerca sotto i mobili, mai in alto: {A} dall'amaca la guarda girare finché se ne va."
    ],
    "perde": [
     "La bambola fa l'altalena sulle corde finché si rompono: dell'amaca di {A} restano due nodi."
    ],
    "ferito": [
     "La bambola arrotola l'amaca con {A} dentro: esce coi quadretti sulle guance."
    ],
    "male": [
     "La bambola dondola {A} così dolcemente che il sonno dura fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole fa capolino e accarezza l'amaca: {A} si stiracchia e ha vinto la notte.",
    "All'alba {A} scende dall'amaca con un segno a rete sulla guancia: vittoria!"
   ]
  },
  "Voliera Vuota": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina si avvicina alla voliera: {A} cinguetta, e lei torna giù a cercare il becchime.",
     "Sale la cosa della cantina: {A} ripete ogni sua parola, da pappagallo. Quella si offende e scende."
    ],
    "perde": [
     "La cosa della cantina apre la voliera perché gli uccelli devono essere liberi: {A} deve volare altrove."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} salta sul trespolo: il tettuccio era lì sopra. Cip."
    ],
    "male": [
     "La cosa della cantina porta la voliera sul prato, «Un po' d'aria»: e {A}, sul trespolo, prende aria."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola arriva: {A} fischia una canzone, lei balla, gira, e finisce in un'altra stanza.",
     "La bambola porta un biscotto per gli uccellini: {A} lo becca dalle dita e lei ride felice."
    ],
    "perde": [
     "La bambola ci mette i suoi uccellini di stoffa: la voliera di {A} è al completo."
    ],
    "ferito": [
     "La bambola dà a {A} il mangime, un cucchiaio pieno: singhiozzo coi semini."
    ],
    "male": [
     "La bambola copre la voliera con un telo, come si fa coi pappagalli: {A} dorme fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole bacia le sbarre dorate: {A} apre la voliera e spicca il volo, vittoria!",
    "All'alba cantano gli uccelli veri: {A} risponde, esce dalla voliera e ha vinto la scommessa!"
   ]
  },
  "Bancone del Bar della Villa": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale la cosa della cantina: {A} le serve un'aranciata al banco. Quella beve, paga e saluta.",
     "La cosa della cantina arriva: {A} agita lo shaker come una maracas, lei balla e torna giù."
    ],
    "perde": [
     "La cosa della cantina ha fatto il barista per cent'anni e rivuole il suo bancone: {A} passa dall'altra parte."
    ],
    "ferito": [
     "Sale la cosa della cantina, {A} si abbassa di colpo dietro il bancone e batte il mento sul rubinetto."
    ],
    "male": [
     "La cosa della cantina vuole il ghiaccio, tanto: {A} va al distributore, che è a venti chilometri."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola si siede sullo sgabello, {A} le prepara un frullato rosa e lei lo sorseggia fino al mattino.",
     "La bambola chiede le noccioline: {A} le dà un sacco intero, da sbucciare. Ne ha fino a domani."
    ],
    "perde": [
     "La bambola si siede al banco e racconta la sua vita: trecento anni. {A} deve cambiare nascondiglio."
    ],
    "ferito": [
     "La bambola agita l'aranciata e la stappa verso {A}: shampoo appiccicoso, capelli a punta."
    ],
    "male": [
     "La bambola ordina latte caldo per due: {A} beve il suo, e il bancone è un ottimo cuscino. Mezzogiorno."
    ]
   },
   "finale": [
    "Il sole batte sulle bottigliette di aranciata: {A} brinda all'alba, ha vinto.",
    "All'alba gli amici entrano e {A} dietro il bancone serve la colazione: la notte è sua!"
   ]
  },
  "Cabina Telefonica del Salone": {
   "tag": "",
   "cantina": {
    "ok": [
     "Arriva la cosa della cantina: {A} parla al telefono con la mamma, e quella aspetta, aspetta, e rinuncia.",
     "Sale la cosa della cantina: {A} fa squillare il telefono di sotto, e quella corre giù a rispondere."
    ],
    "perde": [
     "La cosa della cantina deve fare una telefonata urgente, e bussa coi piedi: {A} le lascia la cabina."
    ],
    "ferito": [
     "Sale la cosa della cantina, {A} chiude la porta della cabina e ci lascia il gomito in mezzo."
    ],
    "male": [
     "La cosa della cantina chiama un taxi, poi non le serve più: ormai è lì, e ci sale {A}."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola bussa al vetro, {A} le passa la cornetta: «C'è tua zia», e lei parla fino all'alba.",
     "La bambola cerca: nella cabina {A} finge di telefonare a voce alta, e lei, educata, non disturba."
    ],
    "perde": [
     "La bambola chiama la zia, e hanno trecento anni da raccontarsi: {A} deve uscire dalla cabina."
    ],
    "ferito": [
     "La bambola telefona alla cabina, cento volte: a {A} squillano le orecchie anche a cornetta giù."
    ],
    "male": [
     "La bambola telefona alla mamma di {A}: «Lo sa che ore sono?». Dieci minuti, e arriva la macchina."
    ]
   },
   "finale": [
    "Il sole brilla sui vetri della cabina: {A} chiama gli amici e annuncia «ho vinto».",
    "All'alba squilla il telefono della cabina: {A} risponde «Ho vinto!», prima ancora di «Pronto»."
   ]
  },
  "Stanza dei Cappelli": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A} fa il manichino, con un cilindro in testa. Quella chiede il prezzo e va.",
     "Sale qualcosa, {A} gli mette in testa un sombrero enorme: non vede più niente e torna giù."
    ],
    "perde": [
     "La cosa della cantina si prova tutti i cappelli, e ha la testa enorme: a {A} restano dei fazzoletti."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si nasconde sotto un elmo antico: per toglierlo serve il burro."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} scappa col cappello calato sugli occhi: sente il bus, e ci sale."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola si prova una tiara e resta allo specchio per ore: {A}, sotto un sombrero, aspetta.",
     "La bambola cerca {A}, che indossa sei cappelli uno sull'altro: lei pensa sia una torre."
    ],
    "perde": [
     "La bambola apre una boutique, coi prezzi e tutto: {A} o compra qualcosa o esce."
    ],
    "ferito": [
     "La bambola calca un cilindro in testa a {A}, fino al naso: buio, e poi uno spigolo."
    ],
    "male": [
     "La bambola mette a {A} un berretto da notte: funziona subito, fino a mezzogiorno."
    ]
   },
   "finale": [
    "L'alba entra tra le cappelliere: {A} si toglie il cappello per salutare il sole. Vittoria!",
    "Il primo raggio trova {A} con tre cappelli in testa: la scommessa è vinta, e con stile."
   ]
  },
  "Slitta del Nonno": {
   "tag": "",
   "cantina": {
    "ok": [
     "Arriva la cosa della cantina: {A} suona i campanelli della slitta, e quella corre a letto. È Natale!",
     "Sale la cosa della cantina: {A} grida «Pista!», la slitta parte e quella si tuffa giù per le scale."
    ],
    "perde": [
     "La cosa della cantina smonta i pattini, voleva imparare a sciare: a {A} resta una panchina."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} salta sulla slitta, che parte: il muro è rimasto dov'era."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} salta sulla slitta e giù: scale, portone, collina, piazza del paese."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola sale a bordo: {A} le fa fare il giro del salotto e lei si addormenta nella coperta.",
     "La bambola cerca sotto la slitta: {A} tira i campanelli, lei crede al postino e va ad aprire."
    ],
    "perde": [
     "La bambola carica sulla slitta i regali, tutti per lei: {A} deve scendere, manca il posto."
    ],
    "ferito": [
     "La bambola fa girare la slitta sul pavimento lucido: {A} scende, ma il salotto gira ancora."
    ],
    "male": [
     "La bambola mette il plaid sulla slitta e fa dondolare i campanelli, piano: {A} dorme fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole sorge sui pattini lucidi: {A} suona i campanelli della vittoria.",
    "All'alba {A} scende dalla slitta con il plaid sulle spalle: la scommessa è vinta."
   ]
  },
  "Archivio dei Vecchi Giornali": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina sale: {A} le porge un giornale del 1920, e lei si mette a leggere tutti gli oroscopi.",
     "Sale la cosa della cantina: {A} fruscia tra le pile di giornali, e quella crede che siano mille topi."
    ],
    "perde": [
     "La cosa della cantina urta la prima pila e cade tutto a domino: l'archivio di {A} è un mare di carta."
    ],
    "ferito": [
     "Sale la cosa della cantina, {A} si infila fra due pile e si taglia il dito con un foglio."
    ],
    "male": [
     "La cosa della cantina starnutisce e i giornali volano fuori: {A} li rincorre pagina per pagina, in paese."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra tra le pile: {A} le piega un cappello di carta e lei si mette a fare la regina.",
     "La bambola cerca, ma {A} dietro un giornale aperto sembra un articolo: lei gira pagina."
    ],
    "perde": [
     "La bambola ritaglia tutte le figurine dai giornali e l'archivio di {A} diventa coriandoli."
    ],
    "ferito": [
     "La bambola chiude un giornale di colpo, e c'era dentro il naso di {A}: piatto, e con le notizie stampate."
    ],
    "male": [
     "La bambola legge a {A} le notizie del 1920, comprese le previsioni del tempo: sonno fino a mezzogiorno."
    ]
   },
   "finale": [
    "L'alba arriva e il giornale di domani dice: {A} ha passato la notte. Vittoria!",
    "Il sole entra tra le pile ingiallite: {A} esce con il naso nero e la scommessa in tasca."
   ]
  },
  "Cabina del Fotografo": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina apre la tendina: {A} scatta il flash e lei, abbagliata, torna giù a tentoni.",
     "Sale la cosa della cantina: {A} dice «Ferma così!», e quella resta in posa, col sorriso, per un'ora."
    ],
    "perde": [
     "La cosa della cantina vuole la fototessera e si siede dentro: dentro non c'è più posto per {A}."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} preme il bottone per sbaglio: flash in faccia, vede tutto a lampi."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} scappa col flash negli occhi: prende il portone per la cucina, e si chiude."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra: {A} le fa la foto, lei si mette a scegliere la smorfia migliore fino a domattina.",
     "La bambola trova la tendina: {A} fa partire il flash, lei crede al temporale e si nasconde."
    ],
    "perde": [
     "La bambola si fa trecento foto e non esce più: la cabina di {A} è sempre occupata."
    ],
    "ferito": [
     "La bambola preme il flash in faccia a {A}: puntini blu fino all'alba."
    ],
    "male": [
     "La bambola vuole una foto con gli occhi chiusi, poi un'altra: {A} li riapre a mezzogiorno."
    ]
   },
   "finale": [
    "Scatta l'ultimo flash: è l'alba e {A} sorride nella foto con scritto «ho vinto».",
    "La tendina si apre sul primo sole: {A} esce con la striscia di foto della vittoria."
   ]
  },
  "Carrello dei Dolci": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina si avvicina: {A} dal carrello le allunga un bignè, e quella torna giù leccandosi.",
     "Sale la cosa della cantina: {A} fa partire il carrello con una spinta, e quella insegue le meringhe."
    ],
    "perde": [
     "La cosa della cantina divora tutto, pure la tovaglia: sotto il carrello si vede {A}."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si tuffa sotto il carrello e cade la torta: panna nelle orecchie."
    ],
    "male": [
     "La cosa della cantina spinge il carrello giù per la discesa: {A} si ferma davanti alla pasticceria, in paese."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola trova il carrello, ma assaggia le meringhe e si scorda di cercare sotto, dove c'è {A}.",
     "La bambola vuole la torta: {A} gliela serve a fettine, lei ne mangia dieci e si addormenta."
    ],
    "perde": [
     "La bambola sale sul carrello e lo usa come carrozza: per {A} non c'è più spazio."
    ],
    "ferito": [
     "La bambola spalma la crema in faccia a {A}, poi le ciliegine: una è finita nel naso."
    ],
    "male": [
     "La bambola imbocca {A}: un babà, un altro, un altro. Pancia piena, occhi chiusi, mezzogiorno."
    ]
   },
   "finale": [
    "Il sole fa luccicare la glassa: {A} esce da sotto il carrello con un baffo di panna e ha vinto!",
    "All'alba gli amici sollevano la tovaglia del carrello: {A} li accoglie con l'ultimo cannolo, ha vinto."
   ]
  },
  "Sotto il Tavolino": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina posa la tazza sul tavolino, {A} da sotto la fa sparire: quella urla e scappa.",
     "Sale qualcosa: {A} sotto il tavolino fa il cane che ringhia e il mostro, fifone, torna di sotto."
    ],
    "perde": [
     "La cosa della cantina si siede sul tavolino, che non era una sedia: {A} esce a gattoni dalle macerie."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si nasconde sotto il tavolino e poi se ne dimentica: capocciata."
    ],
    "male": [
     "La cosa della cantina porta il tavolino in giardino per cenare fuori: {A} segue, e la porta si chiude."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola apparecchia sul tavolino, {A} di sotto allunga la mano e le passa lo zucchero: grazie!",
     "La bambola guarda sotto e {A} fa la quinta gamba del tavolino: lei conta, riconta, e lascia perdere."
    ],
    "perde": [
     "La bambola fa la casetta sotto il tavolino, con la tovaglia per tetto: {A} non paga l'affitto, e deve uscire."
    ],
    "ferito": [
     "La bambola batte il cucchiaino sul tavolino, ding ding, proprio sopra {A}: ora ogni rumore fa «ding»."
    ],
    "male": [
     "La bambola serve un tè alla camomilla: {A} beve, sbadiglia e russa sotto il tavolo fino a pranzo."
    ]
   },
   "finale": [
    "Il sole arriva fin sotto il tavolino: {A} spunta con un biscotto e la scommessa è vinta.",
    "È l'alba: {A} sbuca, si sgranchisce le gambe e balla la vittoria intorno al tavolino."
   ]
  },
  "Dietro una Pianta": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina entra, {A} agita le foglie della pianta e il mostro, allergico, starnutisce e scende.",
     "Sale qualcosa dalle scale: {A} resta dietro la pianta con due foglie in mano, e la cosa saluta il ficus."
    ],
    "perde": [
     "Il mostro della cantina ha voglia di insalata e mangia la pianta: {A} resta dietro uno stecco."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si stringe alla pianta e una foglia fa il solletico alla gola: singhiozzo."
    ],
    "male": [
     "Sale dalla cantina un secchio traballante, annaffia pianta e {A}: ad asciugarsi a casa, e non torna."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola cerca {A} dietro la pianta: trova un fiore, se lo mette tra i capelli e va a specchiarsi.",
     "La bambola si avvicina alla pianta e {A} dice «Attenta, sono un cactus»: lei fa il giro largo."
    ],
    "perde": [
     "La bambola strappa le foglie una alla volta per fare la collana: dietro la pianta non resta niente per {A}."
    ],
    "ferito": [
     "La bambola scuote la pianta e a {A} cade in testa mezzo vaso di terra. ¦ Spunta già una margherita."
    ],
    "male": [
     "La bambola porta la pianta in giardino, {A} le va dietro per restare coperto e la porta si chiude."
    ]
   },
   "finale": [
    "Il sole bacia la pianta, che si allunga felice: dietro c'è {A}, ancora lì, e la scommessa è vinta!",
    "Alba: gli amici cercano dappertutto, poi una foglia si muove e sbuca {A} con un fiore in testa. Vittoria."
   ]
  },
  "Sotto la Coperta": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina tira la coperta, {A} di sotto fa «buuu» con la torcia sotto il mento: casca giù.",
     "Sale qualcosa dalla cantina: {A} si copre fino al naso. Sotto la coperta non vale: lo sanno pure i mostri."
    ],
    "perde": [
     "Il mostro della cantina ha i piedi freddi e si porta via la coperta: {A} resta al fresco in ciabatte."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si arrotola nella coperta e non trova più l'uscita: capelli a istrice."
    ],
    "male": [
     "Il mostro della cantina scambia il fagotto per un sacco di patate e lo vende al mercato, con {A} dentro."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola si infila sotto la coperta: {A} canta la ninna nanna, e la prima a russare è la bambola.",
     "La bambola tira la coperta da una parte, {A} dall'altra: lei ha le braccia corte, e lascia perdere."
    ],
    "perde": [
     "La bambola si prende la coperta per fare il mantello da regina: {A} non ha più niente sopra la testa."
    ],
    "ferito": [
     "La bambola salta sul mucchio di coperta: {A} si ritrova col naso schiacciato come una ciabatta."
    ],
    "male": [
     "Sotto la coperta sembra il lettone: mentre la bambola cerca, {A} dorme e riapre gli occhi a mezzogiorno."
    ]
   },
   "finale": [
    "La luce passa tra le maglie della coperta: {A} la butta per aria e urla «alba!». Ha vinto.",
    "All'alba gli amici sollevano la coperta e c'è {A} che sorride: la scommessa è vinta."
   ]
  },
  "Dietro l'Attaccapanni": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina appende il cappello all'attaccapanni: sotto c'è {A} che ringrazia con un inchino.",
     "Sale la cosa della cantina: {A} infila le braccia in tre cappotti, e quella saluta «la signora» e va via."
    ],
    "perde": [
     "La cosa della cantina cercava un bastone da passeggio e prende l'attaccapanni: {A} non ha più riparo."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si stringe all'attaccapanni e un gancio entra nel colletto: collo da cigno."
    ],
    "male": [
     "La cosa della cantina prende il cappotto, e dentro il cappotto c'è {A}: escono tutti e due a passeggio."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola tira una sciarpa e {A} gliene annoda un'altra, poi un'altra: lei tira ancora adesso.",
     "La bambola guarda i piedi sotto l'attaccapanni, {A} li fa ballare e lei applaude come a teatro."
    ],
    "perde": [
     "La bambola si mette tutti i cappelli dell'attaccapanni, uno sull'altro, e ora {A} non ha più riparo."
    ],
    "ferito": [
     "La bambola scuote l'attaccapanni e un ombrello cade sul naso di {A}: che strillo acuto."
    ],
    "male": [
     "La bambola prende l'ombrello e vuole uscire: {A}, dietro ai cappotti, segue la fila fuori."
    ]
   },
   "finale": [
    "Il sole arriva nell'atrio: {A} sbuca dai cappotti con un basco in testa e ha vinto.",
    "All'alba gli amici aprono il portone, vedono un cappotto muoversi e dentro c'è {A}. Vittoria!"
   ]
  },
  "Cesto della Carta": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina butta una carta nel cesto, {A} la rilancia: quella guarda il cesto, e scappa.",
     "Sale qualcosa: {A} si accartoccia nel cesto, fa «crr crr» come carta viva e il mostro scappa."
    ],
    "perde": [
     "La cosa della cantina ha segnato tre canestri di fila e vuole il cesto come premio: {A} esce."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si infila nel cesto a testa in giù: esce coi coriandoli nei capelli."
    ],
    "male": [
     "La cosa della cantina svuota il cesto, stasera passa la carta: {A} arriva al centro di riciclo."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola trova una pallina di carta, ci gioca a calcio e {A} fa il tifo sottovoce dal cesto.",
     "La bambola guarda nel cesto, {A} mette in testa un foglio col naso disegnato e lei saluta il pupazzo."
    ],
    "perde": [
     "La bambola ne fa una culla per i suoi pupazzi: {A} esce dal cesto e chiude piano, che dormono."
    ],
    "ferito": [
     "La bambola butta una gomma nel cesto che si attacca ai capelli di {A}: ora porta un ricciolo."
    ],
    "male": [
     "La bambola fa le pulizie e porta fuori il cesto: {A} ci sta dentro e il portone si richiude."
    ]
   },
   "finale": [
    "Il primo raggio fa capolino nel cesto: {A} salta fuori con un foglio con scritto «vinto».",
    "All'alba il cesto si rovescia da solo e rotola fuori {A}, carta in testa e scommessa in tasca."
   ]
  },
  "Sotto un Lenzuolo": {
   "tag": "",
   "cantina": {
    "ok": [
     "{A} è sotto il lenzuolo: la cosa della cantina lo prende per un collega, si lamenta dei turni e se ne va.",
     "Qualcosa sale dalle scale: {A} sotto il lenzuolo fa «buuu» così bene che la cosa scende di corsa."
    ],
    "perde": [
     "La cosa della cantina scambia il lenzuolo per una tovaglia e se lo porta a cena: {A} resta in pigiama."
    ],
    "ferito": [
     "Con la cosa della cantina in arrivo, {A} si copre col lenzuolo e sbatte contro l'attaccapanni: bernoccolo."
    ],
    "male": [
     "La cosa della cantina crede che {A} sia un fantasma e gli assegna il turno: castello accanto, subito."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola trova un fantasmino, che è {A}: fa le trecce al lenzuolo e si dimentica di cercare.",
     "La bambola tira l'orlo, {A} fa un «buuu» tremendo e lei va a nascondersi a sua volta."
    ],
    "perde": [
     "La bambola si prende il lenzuolo per il suo lettino: {A} non ha più niente sotto cui stare."
    ],
    "ferito": [
     "La bambola tira il lenzuolo e {A} inciampa nell'orlo: bernoccolo in fronte."
    ],
    "male": [
     "La bambola porta a spasso il lenzuolo, con dentro {A}: esce dal cancello e la nottata è finita."
    ]
   },
   "finale": [
    "Il sole attraversa il lenzuolo: {A} se lo toglie di scatto e il Conte applaude. Scommessa vinta!",
    "È l'alba: {A} spunta da sotto il lenzuolo, sbadiglia e gli amici capiscono che ha vinto."
   ]
  },
  "Tappeto Arrotolato": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il barattolo dei cetrioli inciampa nel rotolo, che è {A}, e ruzzola giù per le scale.",
     "Sale qualcosa dalla cantina: il tappeto arrotolato, che è {A}, fa un saltello. La cosa scappa."
    ],
    "perde": [
     "Il mostro della cantina srotola il tappeto per la sfilata e se lo porta via: {A} rotola fuori."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si arrotola nel tappeto di fretta, venti giri: adesso gira tutto."
    ],
    "male": [
     "Il mostro della cantina mette il rotolo sul camion dei traslochi: {A} viaggia nel tappeto e non torna."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola si siede sul rotolo e {A} dondola piano: per lei è un cavallo, e va a prendergli una carota.",
     "La bambola spinge il rotolo per gioco: {A} rotola in un'altra stanza, ed è proprio dove voleva andare."
    ],
    "perde": [
     "La bambola srotola il tappeto per fare la pista da ballo: {A} salta fuori e il rotolo non c'è più."
    ],
    "ferito": [
     "La bambola fa rotolare il tappeto, con {A} dentro, fino al muro: capocciata."
    ],
    "male": [
     "La bambola fa rotolare il tappeto fino all'uscita: {A} finisce sul vialetto e il portone si chiude."
    ]
   },
   "finale": [
    "Il sole batte sul rotolo: {A} si srotola come un cannolo e ha vinto la scommessa.",
    "All'alba il tappeto fa uno starnuto: sbuca {A}, che ha vinto, e tutti a dire «salute!»."
   ]
  },
  "Dietro la Porta Aperta": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina spalanca la porta, guarda in tutta la stanza e va via: {A} era dietro la porta.",
     "Sale la cosa della cantina: {A} fa cigolare la porta da dietro, e quella ha paura delle porte che cigolano."
    ],
    "perde": [
     "La cosa della cantina non bussa mai: stavolta la porta viene via, e {A} resta dietro al niente."
    ],
    "ferito": [
     "La cosa della cantina apre la porta di slancio: a {A} resta la maniglia stampata sulla pancia."
    ],
    "male": [
     "La cosa della cantina apre la porta, {A} approfitta e ne apre un'altra, poi un'altra: l'ultima era il portone."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola entra, vede la porta spalancata e corre dall'altra parte: da dietro {A} ride senza rumore.",
     "La bambola chiude la porta, vede {A} con le spalle al muro e fa la riverenza a quel nuovo quadro."
    ],
    "perde": [
     "La bambola è una personcina ordinata, le porte le chiude: e dietro si vede {A}."
    ],
    "ferito": [
     "La bambola spinge la porta forte e {A} prende un colpo sul ginocchio: ora saltella."
    ],
    "male": [
     "La bambola lascia tutto aperto e c'è corrente: a {A} viene un raffreddore da letto di casa."
    ]
   },
   "finale": [
    "Il sole entra da fuori: {A} esce da dietro la porta, allarga le braccia e ha vinto.",
    "È mattina: {A} chiude la porta alle spalle e saluta gli amici con un sorriso da campione."
   ]
  },
  "Frigorifero": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina apre il frigo, {A} dice «la luce è spenta, ripassa dopo» e lui richiude.",
     "Sale qualcosa: {A} dal frigo gli porge un budino e il mostro torna di sotto con il cucchiaino."
    ],
    "perde": [
     "La cosa della cantina sbrina il frigorifero, lo fa una volta ogni cento anni: {A} deve uscire col latte."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si chiude in frigorifero: un'oliva nell'orecchio e il naso di ghiaccio."
    ],
    "male": [
     "La cosa della cantina restituisce il frigorifero, è in garanzia: dentro c'è {A}, e il negozio è in città."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola apre lo sportello, {A} le passa un ghiacciolo e lei corre a leccarlo sul divano.",
     "La bambola bussa, {A} dal frigo fa «brrr, occupato!» e lei va a mettersi la sciarpa."
    ],
    "perde": [
     "La bambola riempie il frigorifero di torte finte per la festa: tra una e l'altra {A} non ci sta."
    ],
    "ferito": [
     "La bambola gira la rotella sul sei: {A} esce a cubetto, e balbetta dal freddo."
    ],
    "male": [
     "La bambola aspetta, {A} in frigorifero ha troppo freddo: esce dal retro e corre sotto il piumone di casa."
    ]
   },
   "finale": [
    "All'alba si accende la lucina, si apre il frigorifero ed esce {A}, al naturale: scommessa vinta!",
    "Il sole scioglie la brina: {A} emerge dal frigo col ghiacciolo in mano. Ha vinto!"
   ]
  },
  "Dietro un Libro Aperto": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale un mostro curioso: {A} dietro il libro aperto legge ad alta voce e lui si siede ad ascoltare.",
     "Sale qualcosa dalle scale: {A} si nasconde dietro il libro di cucina e la cosa va a fare la frittata."
    ],
    "perde": [
     "Il mostro vuole sapere come finisce, ruba il libro e torna in cantina: a {A} non resta niente davanti."
    ],
    "ferito": [
     "Arriva la cosa della cantina e {A} chiude il libro di scatto, col naso in mezzo: ora parla da raffreddore."
    ],
    "male": [
     "Il libro di {A} è una guida di viaggio: tra la cosa della cantina e il mare, vince il mare."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola vede solo un libro con le gambe, ci trova dietro {A} e vuole la favola: si addormenta a pagina due.",
     "La bambola si ferma davanti al libro: {A} da dietro legge una ricetta di torta e lei va in cucina."
    ],
    "perde": [
     "La bambola colora il libro con i pastelli e lo richiude per sempre: {A} non ha più paravento."
    ],
    "ferito": [
     "La bambola gira la pagina e a {A} il foglio fa il solletico al naso: starnuti senza fine."
    ],
    "male": [
     "Il libro dietro cui si nasconde {A} parla di sonno: a pagina uno russa e si sveglia a mezzogiorno."
    ]
   },
   "finale": [
    "La prima luce cade sulla pagina: {A} legge «fine», chiude il libro e ha vinto.",
    "È l'alba: gli amici sfogliano il libro e dietro c'è {A} che urla di gioia. Scommessa vinta!"
   ]
  },
  "Lampadario del Salone": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Una fila di candele passa sotto il lampadario: {A} fa cadere un cristallo e il mostro scappa.",
     "Sale qualcosa: {A} si dondola in cima al lampadario e il mostro, che non guarda mai in su, passa oltre."
    ],
    "perde": [
     "Il mostro della cantina vuole un lampadario: lo stacca, e {A} scende con la corda."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} salta sul lampadario e i capelli restano tra i cristalli: ora tintinna."
    ],
    "male": [
     "Il mostro della cantina fa oscillare il lampadario e {A} vola dritto fuori dalla finestra. Buonanotte!"
    ]
   },
   "bambola": {
    "ok": [
     "Con le braccine corte la bambola non arriva al lampadario: {A} da lassù le fa le boccacce.",
     "La bambola guarda in su, {A} fa ondeggiare i cristalli come campanelli e lei si mette a ballare."
    ],
    "perde": [
     "La bambola prende la scala, sale e si impadronisce del lampadario: {A} scende a fare spazio."
    ],
    "ferito": [
     "La bambola tira la catena: {A} fa il pendolo per un'ora e adesso cammina a onde."
    ],
    "male": [
     "La bambola tira l'interruttore e il lampadario cala fino a terra: {A}, con un inchino, va a casa."
    ]
   },
   "finale": [
    "Il primo sole fa brillare i cristalli: {A} scende dal lampadario da stella del circo. Ha vinto!",
    "All'alba {A} fa ciao dal lampadario: gli amici di sotto a bocca aperta, scommessa vinta."
   ]
  },
  "Sotto un Cuscino": {
   "tag": "",
   "cantina": {
    "ok": [
     "{A} ha la testa sotto il cuscino: la cosa della cantina non sa dove guardare, si imbarazza e scende.",
     "Sale la cosa della cantina: {A} fa il gufo da sotto il cuscino, e quella dei gufi ha una paura tremenda."
    ],
    "perde": [
     "La cosa della cantina ha sonno, vede un cuscino e ringrazia: {A} resta con la testa al vento."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si preme il cuscino in faccia: una piuma nel naso, starnuti a raffica."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} scappa col cuscino in testa senza vederci: si ferma davanti a casa."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola vede un cuscino con le gambe di {A}, ci si siede sopra, lo trova comodo e fa la nanna.",
     "La bambola solleva il cuscino, vola una piuma, lei la insegue per tutta la villa: {A} si rimette comodo."
    ],
    "perde": [
     "La bambola tira il cuscino, {A} pure: nevica piume, e sotto cui stare non c'è più niente."
    ],
    "ferito": [
     "La bambola salta sul cuscino, {A} sente tutto il peso di porcellana: ora ha il naso piatto."
    ],
    "male": [
     "La bambola aspetta, e sotto il cuscino {A} russa, fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole si infila sotto il cuscino: {A} lo lancia in aria e le piume festeggiano.",
    "All'alba {A} alza il cuscino, strizza gli occhi alla luce e grida: ce l'ho fatta!"
   ]
  },
  "Dietro una Scopa": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina vede una scopa coi piedi, è {A}: alza i suoi per lasciarla passare, e saluta.",
     "Sale qualcosa: {A} cavalca la scopa urlando «via!», e il mostro crede sia una strega di passaggio."
    ],
    "perde": [
     "La cosa della cantina ha rotto il manico della sua: prende la scopa, e davanti a {A} non c'è più niente."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si stringe alla scopa con la faccia nelle setole: starnuti a raffica."
    ],
    "male": [
     "La cosa della cantina prende la scopa e fa le pulizie: spazza l'atrio, e spazza fuori anche {A}."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola cerca {A}, ma c'è una scopa tutta impolverata: le fa il bagnetto, la pettina e si scorda del resto.",
     "La bambola cerca, {A} dietro la scopa fa il gesto di spazzare e lei crede sia la domestica."
    ],
    "perde": [
     "La bambola taglia la frangia alla scopa, poi ancora un po': {A} è dietro un bastone."
    ],
    "ferito": [
     "La bambola tira la scopa e poi la lascia: il manico torna da {A}, sul naso."
    ],
    "male": [
     "La bambola dice «Vola!» alla scopa, per gioco: quella parte davvero, con {A}, fino al tetto del vicino."
    ]
   },
   "finale": [
    "Il sole batte sul manico: {A} alza la scopa come un trofeo e ha vinto.",
    "All'alba {A} fa un ultimo spazzolone e le foglie volano in aria: vittoria!"
   ]
  },
  "Mobiletto del Bagno": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale qualcosa dalla cantina: dal mobiletto {A} lancia un rotolo di carta e il mostro ci inciampa.",
     "La cosa della cantina apre il mobiletto e {A} fa la faccia da flacone: quella prende il dentifricio e va."
    ],
    "perde": [
     "La cosa della cantina riempie il mobiletto con le sue ciabatte: per {A} non c'è più posto."
    ],
    "ferito": [
     "Per sfuggire alla cosa della cantina, {A} si stipa nel mobiletto e ne esce con il collo di traverso."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} si spinge in fondo al mobiletto e il fondo non c'è: giù in giardino."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola apre il mobiletto del bagno e {A} le offre uno spazzolino: lei va a lavarsi i denti di porcellana.",
     "La bambola bussa al mobiletto, {A} dice «occupato» con voce da orco e lei aspetta fuori per ore."
    ],
    "perde": [
     "La bambola tira fuori tutti i rotoli, ci gioca e il mobiletto resta aperto: {A} non ci sta più."
    ],
    "ferito": [
     "La bambola chiude l'anta di botto sul ciuffo di {A}: la pettinatura resta a mensola."
    ],
    "male": [
     "La bambola sigilla l'anta con lo scotch: {A} sfonda il retro e finisce nel pollaio del vicino."
    ]
   },
   "finale": [
    "Un raggio di sole entra dalla finestra del bagno: {A} si srotola dal mobiletto e ha vinto.",
    "È mattina: si apre l'anta, ne escono prima un piede e poi {A}. Vittoria a tutto bagno!"
   ]
  },
  "Dietro il Gatto": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina vede il gatto che soffia e non guarda oltre: dietro, {A} sgranocchia biscotti.",
     "Sale qualcosa: {A} si fa piccolo dietro il gatto, che allarga la coda a scovolo e la cosa torna giù."
    ],
    "perde": [
     "Il mostro della cantina sventola il tonno: il gatto lo segue e {A} non ha più niente davanti."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si stringe al gatto un po' troppo: zampata sul naso."
    ],
    "male": [
     "Arriva la cosa della cantina e il gatto se ne va dalla gattaiola: {A} lo segue, e resta fuori."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola accarezza il gatto, {A} dietro fa le fusa: lei crede che i gatti siano due e se ne va.",
     "La bambola tira la coda al gatto, che la insegue per tutta la villa: {A} può respirare in pace."
    ],
    "perde": [
     "La bambola mette un fiocco al gatto e se lo porta via a prendere il tè: {A} non ha più nessuno davanti."
    ],
    "ferito": [
     "La bambola fa il solletico al gatto, che starnutisce in faccia a {A}: baffi di pelo."
    ],
    "male": [
     "La bambola vuole il gatto, il gatto vuole il tetto: {A} lo segue di camino in camino, fino a casa."
    ]
   },
   "finale": [
    "Il sole fa miagolare il gatto, che si sposta: compare {A} e ha vinto la scommessa.",
    "All'alba il gatto si stiracchia e sotto il suo pancione sbuca {A}, vittoria di pelo!"
   ]
  },
  "Scatola dei Cappelli": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina apre la scatola, {A} gli mette una bombetta in testa e lui va a pavoneggiarsi.",
     "La cosa della cantina vede solo un cilindro, con sotto {A}: per educazione si toglie il suo, e saluta."
    ],
    "perde": [
     "La cosa della cantina ha comprato un cappello e le serve la scatola: {A} rotola fuori."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si piega in otto nella scatola: ora si apre a fisarmonica."
    ],
    "male": [
     "La cosa della cantina riporta la scatola al cappellaio, in città: «Taglia sbagliata». Dentro c'è {A}."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola apre la scatola, {A} le mette un cappello a fiori e lei vuole subito fare un giro.",
     "La bambola sente {A} dire «ciao» dalla scatola, crede che i cappelli parlino e scappa in salotto."
    ],
    "perde": [
     "La bambola si fa la casa nella scatola con le tendine di nastro: {A} non ci sta più."
    ],
    "ferito": [
     "La bambola schiaccia il coperchio e a {A} si incastra un cappellino in testa: non si toglie più."
    ],
    "male": [
     "La bambola infiocchetta la scatola e la regala ai vicini: loro la aprono, c'è {A}, e la colazione è pronta."
    ]
   },
   "finale": [
    "Il sole apre la scatola: ne esce {A} con un cappello di paglia, ed è vittoria.",
    "All'alba il coperchio salta e {A} fa la riverenza con il cilindro: la scommessa è vinta."
   ]
  },
  "Dietro il Termosifone": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina passa, {A} fa «tin tin» da dietro il termosifone: quella corre a chiudere l'acqua.",
     "Sale la cosa della cantina, {A} dietro il termosifone fa «glu glu»: quella torna giù a cercare la perdita."
    ],
    "perde": [
     "La cosa della cantina ha freddo ai piedi e stacca il termosifone: dietro c'è {A}, col segno del muro."
    ],
    "ferito": [
     "Il mostro della cantina cerca, {A} si schiaccia dietro il termosifone e ne esce con la schiena a righe."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} si incastra dietro il termosifone: l'idraulico passa a mezzogiorno."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola tamburella sul termosifone, {A} risponde dal fondo e lei fa un'orchestra di metallo.",
     "La bambola cerca, {A} dietro il termosifone soffia «glu glu» e lei scappa: crede sia il mostro."
    ],
    "perde": [
     "La bambola mette ad asciugare cento calzini dietro il termosifone: per {A} non c'è più posto."
    ],
    "ferito": [
     "La bambola apre la valvola e uno spruzzo colpisce {A}: ora ha il ciuffo bagnato e piegato."
    ],
    "male": [
     "Il termosifone è tiepido e rilassante: {A} si appoggia e dorme fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole scalda più del termosifone: {A} esce con la schiena a righe e ha vinto.",
    "All'alba il termosifone fa «tic»: è l'ora, {A} salta fuori e festeggia."
   ]
  },
  "Cassetto del Comò": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina apre il primo cassetto: calzini. {A} è nel secondo, e lei non sa contare oltre l'uno.",
     "La cosa della cantina apre il cassetto, vede {A} tra i calzini, dice «Non è la mia taglia» e richiude."
    ],
    "perde": [
     "Il mostro della cantina usa il cassetto come slitta per scendere le scale: {A} resta per terra."
    ],
    "ferito": [
     "La cosa della cantina chiude il cassetto con un colpo d'anca, e il naso di {A} era di fuori."
    ],
    "male": [
     "La cosa della cantina fa trasloco e carica il comò, con {A} nel cassetto: ora abita in un altro paese."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola apre il cassetto e {A} fa finta di essere un pigiama piegato: lei richiude, delusa.",
     "La bambola mette un calzino in testa a {A} nel cassetto e se ne va fiera del cappellino."
    ],
    "perde": [
     "La bambola trasforma il cassetto del comò nel suo lettino: {A} deve cercarsi un altro nascondiglio."
    ],
    "ferito": [
     "La bambola chiude il cassetto sul piede di {A}, che adesso cammina a saltelli."
    ],
    "male": [
     "La bambola spedisce il cassetto col postino: {A} arriva per posta a casa della mamma."
    ]
   },
   "finale": [
    "Il sole entra dalla fessura: {A} spinge il cassetto, esce in forma di fisarmonica e ha vinto.",
    "All'alba si apre il comò e sbuca {A} coi calzini in testa: la scommessa è vinta!"
   ]
  },
  "Sedia a Dondolo": {
   "tag": "",
   "cantina": {
    "ok": [
     "La sedia di {A} cigola piano: la cosa della cantina crede ci sia la nonna e torna giù.",
     "Sale qualcosa: {A} si dondola come una vecchietta col plaid, e il mostro dice «scusi signora»."
    ],
    "perde": [
     "La cosa della cantina si siede sulla sedia a dondolo, crac: a {A} resta un bracciolo."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} dondola troppo forte e finisce a gambe all'aria: bernoccolo."
    ],
    "male": [
     "Arriva la cosa della cantina, {A} dondola sempre più forte: la sedia prende il via ed esce dal portone."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola sale in braccio sulla sedia: {A} la dondola e canta, si addormenta lei e la caccia finisce.",
     "La bambola guarda la sedia che va e viene, resta ipnotizzata e si dimentica di cercare {A}."
    ],
    "perde": [
     "La bambola vuole la sedia a dondolo in cameretta e fa gli occhioni: {A} gliela porta pure di sopra."
    ],
    "ferito": [
     "La bambola spinge la sedia: {A} fa avanti e indietro e poi cammina come se avesse il mal di mare."
    ],
    "male": [
     "La bambola spinge piano la sedia a dondolo, avanti e indietro: {A} dorme fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole entra mentre {A} dondola col plaid: è l'alba, la scommessa è vinta, evviva!",
    "Canta il gallo e la sedia dà l'ultima spinta: {A} si alza in piedi e ha vinto."
   ]
  },
  "Vaso Cinese": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina guarda nel vaso, {A} dal fondo fa «ciao» con eco gigante e lui scappa.",
     "Sale la cosa della cantina: dal vaso spuntano solo le orecchie di {A}, e quella le prende per i manici."
    ],
    "perde": [
     "La cosa della cantina cercava un vaso per i suoi cetrioli: {A} esce, profumando di aceto."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si infila nel vaso di fretta: il collo è entrato per ultimo, di traverso."
    ],
    "male": [
     "La cosa della cantina è un antiquario: incarta il vaso con {A} dentro e lo porta in negozio."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola guarda nel vaso, {A} le fa la linguaccia: lei crede che sia il suo riflesso, e corre a pettinarsi.",
     "La bambola chiama nel vaso, {A} risponde con voce di genio: lei esprime un desiderio e va a dormire."
    ],
    "perde": [
     "La bambola mette nel vaso acqua e fiori: {A} esce, gocciolando, con una margherita dietro l'orecchio."
    ],
    "ferito": [
     "La bambola dà un colpetto al vaso, dooong: {A}, lì dentro, adesso parla con l'eco."
    ],
    "male": [
     "Nel vaso c'è un silenzio da favola: {A} si addormenta in piedi e si sveglia a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole illumina il vaso: ne spunta {A}, stirandosi come un fiore. Ha vinto!",
    "È l'alba: gli amici sentono cantare un vaso, lo guardano ed è {A} che festeggia."
   ]
  },
  "Pentola Gigante": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Il mostro della cantina solleva il coperchio, {A} fa «glu glu» con la bocca e lui scappa dal calderone.",
     "Sale qualcosa: {A} si mette il coperchio in testa, suona col mestolo e il mostro scappa dal baccano."
    ],
    "perde": [
     "La cosa della cantina deve fare la zuppa e accende il fornello: {A} esce, il brodo lo fa qualcun altro."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si tuffa nella pentola e il coperchio arriva dopo, in testa: DONG."
    ],
    "male": [
     "La cosa della cantina presta la pentola alla sagra del paese: dentro c'è {A}, e la polenta è per le nove."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola assaggia il mestolo, {A} da dentro dice «manca sale» e lei va a prenderlo in cucina.",
     "La bambola sbircia, {A} fa bolle col respiro e lei crede che la pentola stia cuocendo."
    ],
    "perde": [
     "La bambola prepara la pappa per tutte le amiche, e la pentola le serve tutta: {A} deve uscire."
    ],
    "ferito": [
     "La bambola suona la pentola come un gong, e dentro c'è {A}: rintocchi nelle orecchie per un'ora."
    ],
    "male": [
     "La pentola tiene il caldo: {A} si accovaccia dentro e dorme come uno stufato fino a mezzogiorno."
    ]
   },
   "finale": [
    "All'alba il coperchio salta ed esce {A}, cottura perfetta: la scommessa è vinta!",
    "All'alba {A} batte il mestolo sulla pentola per annunciare la vittoria a tutta la villa."
   ]
  },
  "Sotto il Tappeto": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il barattolo dei cetrioli inciampa nel bozzo del tappeto, che è {A}, e rotola giù per le scale.",
     "Sale qualcosa dalla cantina: {A}, sotto il tappeto, fa il rumore dell'aspirapolvere. È l'unica cosa che teme."
    ],
    "perde": [
     "La cosa della cantina porta il tappeto in giardino per un picnic: {A} resta sul pavimento nudo."
    ],
    "ferito": [
     "La cosa della cantina passeggia sul tappeto coi tacchi, e trova il naso di {A}."
    ],
    "male": [
     "Il mostro della cantina arrotola il tappeto con {A} dentro e lo lascia in strada per la spazzatura."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola tocca la gobba del tappeto, {A} fa le fusa: lei va in cucina a prendere una ciotola di latte.",
     "La bambola si siede sulla gobba del tappeto, che è {A}: «Che pouf comodo». Riposa un po' e se ne va."
    ],
    "perde": [
     "La bambola sbatte il tappeto alla finestra per pulirlo: {A} scivola fuori e il nascondiglio non serve più."
    ],
    "ferito": [
     "La bambola salta sul tappeto come sul letto elastico: a {A} viene una schiena da cammello."
    ],
    "male": [
     "La bambola usa il tappeto come slitta sulle scale: {A} ci sta sotto e scivola fino in strada."
    ]
   },
   "finale": [
    "Il sole disegna una riga sul tappeto: la gobba si alza, è {A} che salta di gioia. Ha vinto!",
    "All'alba la gobba del tappeto cammina fino alla porta: è {A}, e ha vinto la scommessa!"
   ]
  },
  "Dietro il Televisore": {
   "tag": "",
   "cantina": {
    "ok": [
     "Sale un mostro, accende la tv e guarda la pubblicità: dietro, {A} mangia i popcorn.",
     "Sale qualcosa: {A} dal retro del televisore fa la voce del meteo e dice «in cantina c'è il sole»."
    ],
    "perde": [
     "Il mostro della cantina si porta giù il televisore per la partita: {A} resta con la presa in mano."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si infila dietro il televisore e tocca un filo: capelli da porcospino."
    ],
    "male": [
     "Alla tv cercano concorrenti: la cosa della cantina ha paura di andarci da sola, e porta {A}."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola trova il suo cartone preferito in tv e si siede davanti: {A}, dietro, è al sicuro.",
     "La bambola cerca il telecomando e non lo trova: {A}, da dietro, cambia canale a mano. Cartoni animati."
    ],
    "perde": [
     "La bambola spinge il televisore contro il muro per vedere meglio: per {A} non c'è più spazio."
    ],
    "ferito": [
     "La bambola alza il volume al massimo: {A} dietro il televisore resta con le orecchie che fischiano."
    ],
    "male": [
     "La bambola guarda un film lunghissimo sulle pecore: dietro lo schermo {A} le conta, fino a mezzogiorno."
    ]
   },
   "finale": [
    "Alla tv dicono «Buongiorno!»: {A} sbuca da dietro il televisore, e la scommessa è vinta.",
    "All'alba lo schermo si accende sul sole che sorge: {A} si alza ed è vittoria."
   ]
  },
  "Lavatrice": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Il mostro della cantina guarda l'oblò, vede le smorfie di {A} e crede sia un cartone animato.",
     "Sale la cosa della cantina: {A} fa «brum brum» nella lavatrice, e quella, che odia lavarsi, scappa."
    ],
    "perde": [
     "La cosa della cantina non si lava da trecento anni, e ha deciso di cominciare: {A} le cede il posto."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si chiude nella lavatrice e tocca il bottone: ora ha le guance ristrette."
    ],
    "male": [
     "La cosa della cantina stende il bucato in giardino, e in mezzo c'è {A}: due mollette, e si aspetta il sole."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola appoggia il naso all'oblò, {A} da dentro fa la faccia da pesce e lei applaude.",
     "La bambola cerca, vede un calzino in lavatrice: è {A} che ci fa il burattino, e lei se ne innamora."
    ],
    "perde": [
     "La bambola deve lavare il vestito buono: {A} esce dalla lavatrice, per rispetto della seta."
    ],
    "ferito": [
     "La bambola gira la manopola su «centrifuga»: {A} esce e cammina a spirale."
    ],
    "male": [
     "La bambola mette l'ammorbidente: tra il profumo e il dondolio {A} russa fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il ciclo finisce col bip, lo sportello si apre sul sole: {A} sbuca profumando di bucato. Ha vinto!",
    "All'alba l'oblò si spalanca e {A} salta fuori con una molletta nei capelli. Scommessa vinta!"
   ]
  },
  "Cuccia del Cane": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina si avvicina, {A} nella cuccia abbaia di gran lena e lui scappa a gambe levate.",
     "Sale qualcosa: {A} mette fuori un osso di gomma dalla cuccia e il mostro, confuso, lo lancia."
    ],
    "perde": [
     "Il cane della cosa della cantina rivuole la cuccia, ed è grosso: {A} esce, con le scuse."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si infila nella cuccia, ma il sedere resta fuori. ¦ E il cane arriva dopo."
    ],
    "male": [
     "La cosa della cantina lancia un bastone e {A}, da vero cane, lo rincorre: oltre il cancello, che si chiude."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola bussa alla cuccia e {A} mette fuori una zampa, cioè un guanto: lei la stringe e se ne va.",
     "La bambola bussa sul tetto, {A} fa «guai» e lei, fifona dei cani, scappa di sopra."
    ],
    "perde": [
     "La bambola dipinge la cuccia di rosa e mette le tendine: {A} si vede anche dalla strada."
    ],
    "ferito": [
     "La bambola gratta {A} dietro l'orecchio per un'ora: ora c'è un piede che batte per terra da solo."
    ],
    "male": [
     "La bambola porta dal veterinario la cuccia, con {A} dentro: prima visita alle undici."
    ]
   },
   "finale": [
    "Il sole trova {A} a quattro zampe fuori dalla cuccia che ulula di gioia: ha vinto.",
    "All'alba {A} scodinzola fino agli amici con il guinzaglio in bocca: la scommessa è vinta."
   ]
  },
  "In Posa tra le Statue": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Dalla cantina sale un mostro turista: {A} si finge il Discobolo con un piatto e lui scatta la foto.",
     "Sale qualcosa dalla cantina: {A} fa l'imperatore di marmo e il mostro, ammirato, porta un gelato."
    ],
    "perde": [
     "La cosa della cantina vuole il piedistallo per la sua pianta: solleva {A}, ringrazia e se lo porta via."
    ],
    "ferito": [
     "La cosa della cantina guarda la statua per un'ora: {A} resta col braccio alzato, e adesso non scende più."
    ],
    "male": [
     "Il mostro della cantina fa il corriere: imballa la statua di {A} e la spedisce al museo, addio villa."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola strizza l'occhio a una statua, che è {A}: la statua ricambia e la bambola va via felice.",
     "La bambola tira il naso a tre statue: la quarta è {A} in posa, immobile come un sasso, e si stufa."
    ],
    "perde": [
     "La bambola vede una statua grattarsi il naso: il trucco è scoperto, e {A} deve scendere dal piedistallo."
    ],
    "ferito": [
     "La bambola fa il solletico alla statua, che è {A}: a furia di trattenere la risata, parte il singhiozzo."
    ],
    "male": [
     "Stando immobile per la bambola, {A} si addormenta in posa e si sveglia a mezzogiorno col piccione in testa."
    ]
   },
   "finale": [
    "Il sole illumina le statue: la più bella si stiracchia, è {A}, e la scommessa è vinta.",
    "È l'alba: tra le statue una fa «evviva!» e scende dal piedistallo. {A} ha vinto."
   ]
  },
  "Dietro le Proprie Mani": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina si ferma davanti a {A}: mani sugli occhi, lui crede di essere invisibile.",
     "Sale qualcosa: {A} si copre il viso, fa «bubu settete» e il mostro resta così sorpreso che torna giù."
    ],
    "perde": [
     "Il mostro della cantina infila a {A} due guanti da forno: con quelli le dita non coprono più niente."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si copre la faccia in fretta e si infila un dito nell'occhio."
    ],
    "male": [
     "Il mostro della cantina prende {A} a braccetto: con gli occhi coperti si ritrova in strada."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola vede {A} con le mani sul viso: pensa sia nascondino e va a contare fino a diecimila.",
     "La bambola tira un dito dopo l'altro, {A} fa «cucù» e lei ride così tanto che deve sedersi."
    ],
    "perde": [
     "La bambola mette a {A} lo smalto rosa: le mani vanno sventolate e nascondono ben poco, stanotte."
    ],
    "ferito": [
     "La bambola fa «batti cinque» e {A}, che si copre la faccia, se lo dà sul naso."
    ],
    "male": [
     "La bambola aspetta, {A} tiene le mani sugli occhi: è così buio che dorme in piedi fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole si fa vedere tra le dita: {A} apre le mani, strizza gli occhi e ha vinto!",
    "All'alba {A} spalanca le mani: «cucù!», e la scommessa è vinta."
   ]
  },
  "Dietro l'Acquario": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina guarda i pesci, {A} dietro fa il muso di pesce palla e lui scappa.",
     "Sale qualcosa: la luce dell'acquario tinge {A} di verde, e il mostro, sentendosi in famiglia, saluta."
    ],
    "perde": [
     "La cosa della cantina cambia l'acqua ai pesci e sposta l'acquario: dietro, col muso schiacciato, c'è {A}."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si nasconde dietro l'acquario e un pesce sputa: raffreddore d'acqua dolce."
    ],
    "male": [
     "La cosa della cantina ha le canne da pesca e cerca compagnia: {A} dice di sì, e partono per il lago."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola guarda i pesci, {A} muove il castello con un bastoncino e lei parla col pesce rosso.",
     "La bambola dà da mangiare ai pesci, che ne vogliono ancora: {A}, dietro, può respirare."
    ],
    "perde": [
     "La bambola vuole i pesci in camera sua e trasloca l'acquario: dietro resta {A}, che saluta con la mano."
    ],
    "ferito": [
     "La bambola schizza l'acqua sul viso di {A}: adesso ha un'alga sul naso e il singhiozzo."
    ],
    "male": [
     "Le bolle dell'acquario sono una ninna nanna: {A} si addormenta a terra fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole fa scintillare l'acqua: {A} salta fuori da dietro l'acquario e i pesci applaudono.",
    "È l'alba: il pesce rosso fa un salto, {A} pure, e la scommessa è vinta."
   ]
  },
  "Sacco del Bucato": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina vede un sacco di panni, {A} dentro fa un salto e lui crede sia un polpo.",
     "Sale qualcosa: {A} si finge un sacco di calzini puzzolenti e il mostro gira al largo tappandosi il naso."
    ],
    "perde": [
     "La cosa della cantina fa finalmente la lavatrice e svuota il sacco: insieme ai calzini esce {A}."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} salta nel sacco e poi salta col sacco: corsa finita contro il muro."
    ],
    "male": [
     "La cosa della cantina dà il sacco alla tintoria, e c'è dentro {A}: pronto lunedì, stirato a parte."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola pesca un calzino, {A} le porge il secondo e lei ha finalmente il paio completo.",
     "La bambola bussa sul sacco e {A} risponde «Mutande»: lei diventa rossa e se ne va."
    ],
    "perde": [
     "La bambola vuole tutti i calzini per i suoi pupazzi: {A} resta in un sacco vuoto, che si vede benissimo."
    ],
    "ferito": [
     "La bambola tira il cordino del sacco e {A} i capelli restano fuori: un ciuffo da ananas."
    ],
    "male": [
     "La bambola butta un calzino puzzolente nel sacco: {A} scappa per la puzza fino a casa sua."
    ]
   },
   "finale": [
    "Il sacco si muove al primo sole: ne sbuca {A} coi calzini in testa e ha vinto.",
    "All'alba {A} fa ciao con la mano dal sacco: profuma di ammorbidente e di vittoria."
   ]
  },
  "Dietro un Ombrello": {
   "tag": "",
   "cantina": {
    "ok": [
     "Una botte rotola su dalla cantina, {A} le apre l'ombrello in faccia e quella torna giù di corsa.",
     "Sale qualcosa dalle scale: {A} si nasconde dietro l'ombrello e lo gira come una trottola: la cosa vede doppio."
    ],
    "perde": [
     "Fuori piove e la cosa della cantina prende l'ombrello: a {A} resta il gancio."
    ],
    "ferito": [
     "Aprendo l'ombrello di scatto davanti alla cosa della cantina, {A} si pizzica il dito: che strillo."
    ],
    "male": [
     "Il vento gonfia l'ombrello mentre sale la cosa: {A} vola dalla finestra e atterra al bar."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola vuole stare sotto l'ombrello, {A} la accompagna a passeggio fino all'altra stanza e torna di corsa.",
     "La bambola bussa sull'ombrello: {A} fa il rumore della pioggia e lei va a mettersi l'impermeabile."
    ],
    "perde": [
     "La bambola fa un buco nell'ombrello per guardare, poi un altro: ora è uno scolapasta, e {A} si vede benissimo."
    ],
    "ferito": [
     "La bambola chiude l'ombrello di colpo coi capelli di {A} dentro: pettinatura a punta."
    ],
    "male": [
     "La bambola vuole una passeggiata sotto l'ombrello: {A} la porta a casa propria e chiude la porta."
    ]
   },
   "finale": [
    "Il primo sole batte sull'ombrello: {A} lo chiude con un colpo secco e ha vinto la scommessa.",
    "È l'alba: la tela si piega, sbuca {A} con un inchino e gli amici applaudono. Vittoria."
   ]
  },
  "Angolino Buio": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina scruta l'angolino buio, {A} fa «bu» a voce bassa e lui, fifone, ci ripensa.",
     "Sale qualcosa: {A} si rincantuccia nell'angolino buio e batte le ciglia: la cosa crede a due lucciole."
    ],
    "perde": [
     "Il mostro della cantina appende una lampadina: l'angolino di {A} è tutto illuminato."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si infila nell'angolino e trova una ragnatela: baffi grigi."
    ],
    "male": [
     "La cosa della cantina passa l'aspirapolvere anche negli angolini: {A} finisce nel sacchetto, e in strada."
    ]
   },
   "bambola": {
    "ok": [
     "Dal buio {A} fa la voce del nonno, «a letto!»: la bambola obbedisce brontolando.",
     "La bambola passa davanti all'angolino, non vede niente e saluta il buio: {A} non risponde."
    ],
    "perde": [
     "La bambola sistema nell'angolino il suo tè con la candelina: addio buio e addio posto per {A}."
    ],
    "ferito": [
     "La bambola fa il solletico a {A} al buio, sotto il mento: parte un singhiozzo che non smette più."
    ],
    "male": [
     "Nell'angolino è così buio che la bambola non trova {A}, e la sveglia nemmeno: si dorme fino a mezzogiorno."
    ]
   },
   "finale": [
    "La luce dell'alba arriva fin nell'angolino e trova {A} sorridente: la scommessa è vinta.",
    "Canta il gallo, l'angolino si illumina e {A} esce a braccia alzate. Ha vinto!"
   ]
  },
  "Cartone della Pizza": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina apre il cartone e {A} dice «Sono dieci euro»: quella non ha spiccioli, e richiude.",
     "La cosa della cantina annusa il cartone di {A}: è a dieta da ieri, e scappa per non cedere."
    ],
    "perde": [
     "La cosa della cantina butta il cartone, fa la raccolta differenziata: {A} non aveva un piano B."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si piega nel cartone: resta un quadrato, con gli angoli."
    ],
    "male": [
     "La cosa della cantina dice «Non l'ho ordinata io»: il fattorino riporta indietro il cartone, con {A}."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola apre il cartone, {A} le offre un bordo croccante e lei fa una festa con quello.",
     "La bambola annusa la scatola, {A} fa «scotta!» e lei si ritira soffiandosi le dita."
    ],
    "perde": [
     "La bambola ritaglia il cartone e ne fa una casetta: è molto bella, ma {A} non ci passa."
    ],
    "ferito": [
     "La bambola chiude il coperchio e il formaggio filante si attacca al naso di {A}."
    ],
    "male": [
     "La bambola restituisce il cartone, «manca il basilico»: {A} finisce in pizzeria, giù in paese."
    ]
   },
   "finale": [
    "Il sole scalda il cartone: {A} si alza con l'oliva sul naso e ha vinto la scommessa.",
    "All'alba {A} esce dal cartone, saluta gli amici e offre l'ultima fetta della vittoria."
   ]
  },
  "Passeggino": {
   "tag": "",
   "cantina": {
    "ok": [
     "Il mostro della cantina guarda nel passeggino, {A} fa «guu guu» col ciuccio e lui sorride e va.",
     "Sale qualcosa: {A} piange come un neonato e il mostro, che non regge i pianti, torna di corsa giù."
    ],
    "perde": [
     "La cosa della cantina ha un nipotino, e il passeggino le serve proprio: {A} scende, con la copertina."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si piega nel passeggino: ora ha le ginocchia all'altezza delle orecchie."
    ],
    "male": [
     "La cosa della cantina adora i neonati e porta il passeggino al parco: {A} deve recitare fino a mezzogiorno."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola spinge il passeggino, {A} fa «uèèè, pannolino!»: lei si ricorda di avere da fare.",
     "La bambola sbircia, {A} mette fuori un ciuccio e lei corre a preparare il biberon."
    ],
    "perde": [
     "La bambola è stanca, vuole il passeggino e punta i piedi: {A} scende, e adesso le tocca pure spingere."
    ],
    "ferito": [
     "La bambola scuote il passeggino a tutta: {A} scende col passo di chi ha fatto le montagne russe."
    ],
    "male": [
     "La bambola dondola il passeggino e canta: funziona benissimo, {A} si sveglia a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole sveglia il passeggino: {A} si alza col ciuccio in mano e ha vinto.",
    "All'alba {A} balza fuori dal passeggino, ormai grande, e festeggia la vittoria."
   ]
  },
  "Dietro una Candela": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A} soffia sulla candela, buio pesto, e quella finisce dentro l'armadio.",
     "Sale la cosa della cantina: dietro la candela {A} fa sul muro un'ombra enorme, e quella torna giù."
    ],
    "perde": [
     "La cosa della cantina esprime un desiderio e soffia: niente più candela, e niente più dietro per {A}."
    ],
    "ferito": [
     "Sale la cosa della cantina, {A} si avvicina troppo alla fiamma e il sopracciglio fuma."
    ],
    "male": [
     "Arriva la cosa della cantina, la candela si spegne: {A} cerca la porta a tentoni, e trova il portone."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola fa le ombre davanti alla candela: {A} risponde col coniglio e lei si scorda la caccia.",
     "La bambola cerca {A}, ma la fiamma balla e le ombre pure: lei le rincorre per tutto il muro."
    ],
    "perde": [
     "La bambola fa trecento anni, e le mancava proprio una candelina: ora c'è, e {A} resta senza."
    ],
    "ferito": [
     "La bambola soffia forte, la cera vola: {A} ha il naso bianco, e un sopracciglio incollato."
    ],
    "male": [
     "La bambola fissa la candela con {A}: la fiamma va su, giù, su, giù. Risveglio a mezzogiorno."
    ]
   },
   "finale": [
    "La candela si consuma proprio all'alba: {A} si alza e ha vinto.",
    "Il sole rende inutile la candela: {A} la spegne con un soffio e grida «urrà, ho vinto!»."
   ]
  },
  "Sotto un Giornale": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina, vede un giornale per terra e legge lo sport: {A}, sotto, non gira pagina.",
     "La cosa della cantina legge il giornale sopra {A}: «Mostro in cantina». Si preoccupa, e va a controllare."
    ],
    "perde": [
     "La cosa della cantina si prende il giornale per il cruciverba: {A} rimane senza tetto di carta."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} suda sotto il giornale: ora ha le notizie stampate in faccia."
    ],
    "male": [
     "La cosa della cantina arrotola il giornale, e dentro c'è {A}: consegna a domicilio, sullo zerbino di casa."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola disegna i baffi a tutte le foto del giornale: {A}, sotto, trattiene le risate, e lei se ne va.",
     "La bambola sfoglia le pagine: arriva ai fumetti, ride, e non guarda cosa c'è sotto, cioè {A}."
    ],
    "perde": [
     "La bambola fa del giornale di {A} una barchetta e la mette a navigare nella vasca."
    ],
    "ferito": [
     "La bambola schiaccia una mosca sul giornale, e sotto c'era la fronte di {A}: bernoccolo in prima pagina."
    ],
    "male": [
     "La bambola aspetta che il giornale si muova: ma lì sotto è buio, e {A} dorme fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole scalda il giornale: {A} lo solleva e legge in prima pagina «hai vinto».",
    "All'alba il giornale si alza da terra: sotto c'è {A} con l'oroscopo in mano e la vittoria in tasca."
   ]
  },
  "Dietro un Palloncino": {
   "tag": "r",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A} ha disegnato una faccia sul palloncino, e quella si presenta e chiacchiera.",
     "Sale la cosa della cantina: {A} fa uscire aria dal palloncino, «prrr». Quella diventa rossa e se ne va."
    ],
    "perde": [
     "La cosa della cantina punge il palloncino con un'unghia: PUM, e {A} è in piena vista."
    ],
    "ferito": [
     "Sale la cosa della cantina, {A} stringe il palloncino, che scoppia: fischio nelle orecchie."
    ],
    "male": [
     "La cosa della cantina apre la finestra: il palloncino vola via, e {A} non ha mollato il filo."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola chiede il palloncino: {A} le passa il filo e lei lo porta a spasso per il salotto.",
     "La bambola cerca, {A} dietro il palloncino si muove piano piano: lei pensa sia il vento."
    ],
    "perde": [
     "La bambola abbraccia il palloncino, ma ha le unghie di porcellana: PUM, e si vede {A}."
    ],
    "ferito": [
     "La bambola strofina il palloncino sulla testa di {A}: capelli in piedi, elettrici."
    ],
    "male": [
     "La bambola lascia andare il palloncino: {A} gli corre dietro nel parco, saltando, fino a mattina."
    ]
   },
   "finale": [
    "Il palloncino sale verso il sole che spunta: {A} resta lì sotto, a braccia alzate. Ha vinto!",
    "All'alba il palloncino si sgonfia a forma di «V» e {A} alza le braccia: vittoria!"
   ]
  },
  "Dentro la Fodera del Cuscino": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina conta i cuscini sul letto: sono cinque, uno è {A}. Le pare giusto, e scende.",
     "Sale la cosa della cantina: {A} si agita nella fodera, nuvola di piume, e quella starnutisce fino in cantina."
    ],
    "perde": [
     "La cosa della cantina si siede sul cuscino: le cuciture saltano e la fodera di {A} è a brandelli."
    ],
    "ferito": [
     "Sale la cosa della cantina, {A} si ficca nella fodera a testa in giù: piume nel naso."
    ],
    "male": [
     "La cosa della cantina fa il bucato e porta la fodera in lavanderia, con {A}: ritiro a mezzogiorno."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola sprimaccia il cuscino per dormire e {A} dentro fa la ninna nanna: lei crolla in un minuto.",
     "La bambola tasta i cuscini uno a uno: quello di {A} fa «ih ih», e lei lo prende per un giocattolo."
    ],
    "perde": [
     "La bambola vuole quel cuscino per il suo letto: {A} deve uscire dalla fodera."
    ],
    "ferito": [
     "La bambola fa la battaglia coi cuscini, e in uno c'è {A}: dodici colpi, e gira tutto."
    ],
    "male": [
     "La bambola canta la ninna nanna ai cuscini, tutti in fila: ci casca solo {A}, fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole passa tra le cuciture: {A} sbuca dalla fodera in una nuvola di piume e ha vinto.",
    "All'alba il cuscino sbadiglia: è {A} che esce a festeggiare, scommessa vinta!"
   ]
  },
  "Pattumiera": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A} sta nella pattumiera, e la puzza fa la guardia. Quella torna giù.",
     "Sale la cosa della cantina: {A} apre il coperchio di colpo, «Buu!», con una buccia in testa. Quella scappa."
    ],
    "perde": [
     "La cosa della cantina fa la differenziata e svuota il bidone: {A} non è né carta né vetro."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} salta nella pattumiera e scivola su una buccia: capitombolo, da dentro."
    ],
    "male": [
     "La cosa della cantina porta fuori la spazzatura, con {A} dentro: e il portone si richiude."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola sente l'odore, si tappa il nasino e gira alla larga: {A} si gode la puzza in pace.",
     "La bambola apre il coperchio: {A} le porge un fiore di carta dal fondo, lei si commuove e va."
    ],
    "perde": [
     "La bambola fa la raccolta differenziata e porta via il bidone: {A} cerca un altro posto."
    ],
    "ferito": [
     "La bambola chiude il coperchio sui capelli di {A}: pettinatura con lisca di pesce."
    ],
    "male": [
     "La bambola scrive «Umido» e porta il bidone in strada: dentro c'è {A}, e il camion passa alle cinque."
    ]
   },
   "finale": [
    "Il camion dei rifiuti arriva con l'alba: {A} salta fuori con un torsolo in mano. Vittoria!",
    "All'alba il coperchio si alza: {A} esce profumando di banana ma con la scommessa in tasca."
   ]
  },
  "Dietro la Tazza": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: dietro la tazza {A} si vede benissimo. Quella ha tatto, e fa finta di niente.",
     "Sale la cosa della cantina: {A} soffia sulla tazza, il vapore le appanna gli occhi, e quella scende a tentoni."
    ],
    "perde": [
     "La cosa della cantina beve il tè e si tiene la tazza: {A} è dietro a niente."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si stringe dietro la tazza, che è bollente: naso scottato."
    ],
    "male": [
     "La cosa della cantina riporta la tazza al bar da cui veniva: {A}, per starci dietro, arriva in paese."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola beve dalla tazza e fa le bolle, si diverte da sola: {A}, dietro, non fiata.",
     "La bambola guarda sotto il tavolo e nel frigo, mai dietro la tazza: «Troppo facile», pensa. E {A} è lì."
    ],
    "perde": [
     "La bambola prende la tazza per il servizio delle bambole: {A} resta dietro il piattino."
    ],
    "ferito": [
     "La bambola gira il cucchiaino nella tazza, il manico fa il giro e arriva a {A}: ding, sul naso."
    ],
    "male": [
     "{A} aspetta la bambola e intanto beve dalla tazza: era camomilla, doppia. Mezzogiorno."
    ]
   },
   "finale": [
    "Il sole entra dalla finestra e si specchia nella tazza: {A} spunta, stira le braccia e vince.",
    "È l'alba: {A} beve l'ultimo sorso, si alza da dietro la tazza e ha vinto la notte."
   ]
  },
  "Sotto l'Insalata": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A} è sotto l'insalata, e quella mangia solo dolci. Passa oltre.",
     "Sale la cosa della cantina: {A}, da sotto l'insalata, spruzza l'aceto. Quella starnutisce fino in cantina."
    ],
    "perde": [
     "La cosa della cantina ha deciso di mettersi a dieta, stanotte: finisce l'insalata, e trova {A}."
    ],
    "ferito": [
     "Sale la cosa della cantina, {A} si rannicchia nell'insalatiera e l'olio cola nell'orecchio."
    ],
    "male": [
     "La cosa della cantina porta l'insalata al pranzo dei vicini, e sotto c'è {A}: tutti chiedono la ricetta."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola odia le verdure: vede l'insalata, fa «bleah» e non si avvicina a {A} nemmeno di un passo.",
     "La bambola ruba un pomodorino: {A}, sotto l'insalata, non si muove, e lei torna a giocare."
    ],
    "perde": [
     "La bambola fa l'insalatona per il tè: {A} non ha più una foglia sopra la testa."
    ],
    "ferito": [
     "La bambola condisce l'insalata con tutto il sale, e sotto c'è {A}: starnuti e sete da deserto."
    ],
    "male": [
     "La bambola gira l'insalata piano piano con le posate: sotto, al fresco, {A} dorme fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole asciuga le foglie: {A} si alza dall'insalata con un ravanello in testa e ha vinto!",
    "All'alba la lattuga si scosta: sotto c'è {A}, con l'aria di chi ha vinto."
   ]
  },
  "Dietro una Sedia Trasparente": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina non vede la sedia trasparente e ci cade seduta: si addormenta lì, e {A} non fiata.",
     "Sale la cosa della cantina: {A} galleggia sul niente, quella urla e scappa."
    ],
    "perde": [
     "La cosa della cantina non vede la sedia trasparente e ci sbatte: crac, e a {A} restano le briciole."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} corre dietro la sedia trasparente. ¦ Trovata, con lo stinco."
    ],
    "male": [
     "La cosa della cantina vede benissimo {A}, saluta e apre la porta. Quella di uscita."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola vede {A} dietro la sedia trasparente: crede che sia un quadro nuovo, e fa l'inchino.",
     "La bambola va verso {A}, non vede la sedia di vetro, ci sbatte e si offende: va a dormire."
    ],
    "perde": [
     "La bambola lucida la sedia invisibile e se la porta in camera: {A} non ha più niente davanti."
    ],
    "ferito": [
     "La bambola sposta la sedia trasparente senza dirlo: {A} la ritrova. ¦ Col mignolo."
    ],
    "male": [
     "La bambola porta la sedia trasparente in giardino: {A} le resta dietro, e il portone si chiude."
    ]
   },
   "finale": [
    "Il sole attraversa la sedia trasparente e illumina {A}, che saluta gli amici: vittoria.",
    "All'alba gli amici vedono {A} come a mezz'aria: è la sedia trasparente, e la scommessa è vinta."
   ]
  },
  "Zerbino": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina si pulisce i piedi: {A}, da sotto, dice «Prego!». Quella ha un colpo, e scende.",
     "La cosa della cantina legge «Salve» sullo zerbino, risponde «Salve» e va via: {A}, sotto, ringrazia piano."
    ],
    "perde": [
     "La cosa della cantina è una persona pulita e lava lo zerbino: {A} resta sul pavimento, senza coperta."
    ],
    "ferito": [
     "Sale la cosa della cantina, pesta lo zerbino con {A} sotto: impronta stampata sulla schiena."
    ],
    "male": [
     "La cosa della cantina sbatte lo zerbino dalla finestra, con {A} dentro: fuori, sul vialetto."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola si pulisce le scarpine, {A} sotto fa il solletico e lei corre via ridendo.",
     "La bambola bussa sullo zerbino e {A} risponde «Non c'è nessuno»: lei ringrazia, e va via."
    ],
    "perde": [
     "La bambola mette lo zerbino davanti alla casa delle bambole: è grande come la casa, e {A} non ha più tetto."
    ],
    "ferito": [
     "La bambola salta cinquanta volte sullo zerbino: {A} di sotto ha il singhiozzo."
    ],
    "male": [
     "La bambola mette lo zerbino fuori dalla porta, con {A} sotto: clic, chiuso. Notte sul pianerottolo."
    ]
   },
   "finale": [
    "Il sole entra da sotto la porta: {A} esce da sotto lo zerbino con la scritta stampata in fronte e vince.",
    "All'alba suona il campanello: {A} si alza dallo zerbino e apre agli amici. Scommessa vinta!"
   ]
  },
  "Dietro il Ventilatore": {
   "tag": "r",
   "cantina": {
    "ok": [
     "La cosa della cantina entra: {A} accende il ventilatore al massimo e lei vola giù per le scale.",
     "Sale la cosa della cantina: {A} parla nel ventilatore, «Io-so-no-un-ro-bot». Quella ci crede."
    ],
    "perde": [
     "La cosa della cantina ci infila un ombrello, crac: davanti a {A} restano tre pale e un manico."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si stringe al ventilatore: ciuffo preso, taglio nuovo."
    ],
    "male": [
     "La cosa della cantina mette il ventilatore al massimo: {A} vola dalla finestra come un foglietto."
    ]
   },
   "bambola": {
    "ok": [
     "{A} accende il ventilatore: la bambola si tiene la gonnellina con le manine e torna indietro.",
     "La bambola fa «aaaah» nel ventilatore, {A} da dietro risponde «aaaah»: lei gioca un'ora, poi va a nanna."
    ],
    "perde": [
     "La bambola stacca la spina e il ventilatore di {A} si ferma: adesso è tutto allo scoperto."
    ],
    "ferito": [
     "La bambola gira il ventilatore verso {A}, al massimo: torcicollo, e capelli all'indietro."
    ],
    "male": [
     "La bambola accende il ventilatore: un'aria fresca, un ronzio continuo, e {A} dorme fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole entra dalla finestra e il ventilatore gira piano: {A} esce e si gode l'aria della vittoria.",
    "All'alba {A} spegne il ventilatore e sente il gallo: scommessa vinta!"
   ]
  },
  "Dentro uno Stivale": {
   "tag": "",
   "cantina": {
    "ok": [
     "Arriva la cosa della cantina e annusa lo stivale: {A} non c'entra niente, è lo stivale. Quella sviene.",
     "Sale la cosa della cantina: {A} saltella nello stivale, e quella vede un gigante con un piede solo."
    ],
    "perde": [
     "La cosa della cantina si mette lo stivale e se lo porta giù per andare a pescare: {A} sbuca fuori."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si infila nello stivale a testa in giù: ora sa di piedi. Del Conte."
    ],
    "male": [
     "La cosa della cantina lancia lo stivale a un gatto, fuori dalla finestra: dentro c'è {A}, e il gatto è offeso."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola vuole indossare lo stivale: ci infila il piede, {A} fa il solletico e lei scappa scalza.",
     "La bambola vede uno stivale solo e va a cercare il gemello nella soffitta: ci mette ore, {A} se la ride."
    ],
    "perde": [
     "La bambola riempie lo stivale di margherite, ne fa un vaso e {A} deve uscire."
    ],
    "ferito": [
     "La bambola stringe i lacci dello stivale con un doppio nodo: {A} esce con la vita da vespa."
    ],
    "male": [
     "La bambola porta lo stivale dal calzolaio, in paese: {A} si risveglia con la suola nuova."
    ]
   },
   "finale": [
    "Il sole entra nel gambale: {A} fa capolino dallo stivale e ha vinto.",
    "All'alba lo stivale saltella da solo fino alla porta: dentro c'è {A}, che ha vinto."
   ]
  },
  "Sotto il Lampadario Spento": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: il lampadario è spento, {A} è al buio, e quella inciampa nel tappeto e va.",
     "Sale la cosa della cantina: {A} fa tintinnare un cristallo, «tlin», e quella corre ad aprire la porta."
    ],
    "perde": [
     "La cosa della cantina ha cambiato la lampadina: il lampadario si accende, e sotto c'è {A}."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} salta per lo spavento: il lampadario era basso."
    ],
    "male": [
     "La cosa della cantina si appende al lampadario, che cede: {A} corre fuori, e non si volta più."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola svita una lampadina e la usa come palla di Natale: di {A}, lì sotto, non le importa.",
     "La bambola vuole la luce: {A} le mostra un cristallo colorato e lei lo gira tutta la notte."
    ],
    "perde": [
     "La bambola si fa dondolare dal lampadario e non scende: il posto di {A} è occupato."
    ],
    "ferito": [
     "La bambola tira una goccia di cristallo dal lampadario: cade sul naso di {A}, che diventa a patata."
    ],
    "male": [
     "La bambola fa dondolare il lampadario, piano, avanti e indietro: ipnosi, e {A} dorme fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole entra e il lampadario spento fa l'arcobaleno: lì sotto c'è {A}, che ha vinto!",
    "All'alba i cristalli luccicano: {A} esce da sotto il lampadario tra gli applausi e ha vinto."
   ]
  },
  "Dietro una Forchetta": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A} è dietro una forchetta, e a quella sembra in prigione. Le fa pena, e va.",
     "Sale la cosa della cantina: {A} batte la forchetta sul bicchiere, quella teme un discorso e scappa."
    ],
    "perde": [
     "La cosa della cantina ha gli spaghetti e nessuna posata: prende la forchetta, e {A} resta in piena vista."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} si stringe dietro la forchetta: quattro puntini in fronte, in fila."
    ],
    "male": [
     "La cosa della cantina invita tutti a una spaghettata in giardino: {A} ha già la forchetta, e va."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola trova la forchetta, la usa per pettinarsi e si scorda di {A} fino a mattina.",
     "La bambola gira il tè con la forchetta, gira, gira, e non capisce: {A}, lì dietro, non fiata."
    ],
    "perde": [
     "La bambola apparecchia, e le manca una forchetta: ora c'è, ed è {A} che manca di un riparo."
    ],
    "ferito": [
     "La bambola pizzica la forchetta, «diiing», vicino a {A}: denti che vibrano per un'ora."
    ],
    "male": [
     "La bambola imbocca {A} con la forchetta, lasagne, tre porzioni: dopo si dorme, fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole fa brillare la forchetta d'argento: {A} la alza come un trofeo, ha vinto!",
    "All'alba {A} posa la forchetta, si alza e proclama la notte superata."
   ]
  },
  "Cassetta delle Lettere": {
   "tag": "",
   "cantina": {
    "ok": [
     "La cosa della cantina apre la cassetta e {A} dice «Solo bollette»: quella richiude in fretta.",
     "Sale la cosa della cantina: {A} infila una cartolina dalla fessura, e quella si commuove. Mai avuto posta."
    ],
    "perde": [
     "La cosa della cantina riceve un pacco enorme: nella cassetta non c'è più posto per {A}."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} chiude lo sportello della cassetta: tre dita sono rimaste fuori."
    ],
    "male": [
     "La cosa della cantina mette un francobollo su {A}: si parte con la posta delle sei."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola infila un disegno nella fessura: {A} glielo rimanda con un cuore e lei corre via.",
     "La bambola guarda dentro, {A} le dice «non c'è posta per te»: lei, delusa, se ne va."
    ],
    "perde": [
     "La bambola aspetta una lettera d'amore e non si muove dalla cassetta: {A} deve uscire dal retro."
    ],
    "ferito": [
     "La bambola imbuca venti cartoline, veloce, e dentro c'è {A}: venti angoli, tutti sul naso."
    ],
    "male": [
     "La bambola scrive un indirizzo sulla cassetta: il postino porta via {A} fino in città."
    ]
   },
   "finale": [
    "All'alba il postino apre la cassetta: esce {A} con la lettera «hai vinto».",
    "Il sole passa dalla fessura, {A} fa capolino: la scommessa è vinta, con francobollo."
   ]
  },
  "Davanti alla Finestra": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A} apre le tende, la luna piena la abbaglia, e quella torna al suo buio.",
     "Sale la cosa della cantina: {A} sta davanti alla finestra, immobile, e quella pensa «Che brutta tenda»."
    ],
    "perde": [
     "La cosa della cantina inchioda le persiane, teme i ladri: per {A} non c'è più una finestra."
    ],
    "ferito": [
     "Sale la cosa della cantina, {A} si schiaccia sul vetro: naso stampato e raffreddore."
    ],
    "male": [
     "La cosa della cantina apre la finestra per cambiare aria, e l'aria è forte: {A} atterra nell'aiuola."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola si avvicina: {A} le indica una stella cadente e lei si ferma a esprimere desideri.",
     "La bambola vede {A} in piena luce, ma crede sia il riflesso: lei si gira a cercarne un altro."
    ],
    "perde": [
     "La bambola si siede sul davanzale a guardare la luna: il posto di {A} è occupato."
    ],
    "ferito": [
     "La bambola fa «Bu!» da fuori, attaccata al vetro: {A} salta, e dà una testata alla maniglia."
    ],
    "male": [
     "La bambola saluta da fuori, dal prato: {A}, davanti alla finestra, si sporge per vedere meglio. ¦ Troppo."
    ]
   },
   "finale": [
    "Dalla finestra, il sole: è l'alba, {A} l'aspettava lì in piedi e ha vinto.",
    "Il primo raggio illumina {A} alla finestra: gli amici in giardino battono le mani, vittoria!"
   ]
  },
  "Dietro una Mosca": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A} è dietro una mosca. Quella guarda solo la mosca, e la segue in cucina.",
     "Sale la cosa della cantina: la mosca di {A} le ronza nell'orecchio, e quella scappa a schiaffi. I suoi."
    ],
    "perde": [
     "Arriva la cosa della cantina, la mosca ha paura e vola via: {A} è dietro a niente."
    ],
    "ferito": [
     "Sale la cosa della cantina, {A} segue la mosca senza guardare e sbatte contro lo stipite."
    ],
    "male": [
     "Arriva la cosa della cantina, la mosca esce dalla finestra: {A} deve starle dietro, e finisce in un prato."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola offre una zolletta alla mosca e le parla piano: di {A}, che è dietro, non si accorge.",
     "La bambola insegue la mosca fino in soffitta: {A} aspetta, poi la mosca torna. Lei no."
    ],
    "perde": [
     "La bambola adotta la mosca, e le mette pure il fiocco: {A} non ha più un riparo."
    ],
    "ferito": [
     "La bambola sventola la paletta alla mosca e becca il naso di {A}: una bella impronta."
    ],
    "male": [
     "La mosca si posa, fa «bzzz», la bambola la culla: a dormire fino a mezzogiorno è {A}."
    ]
   },
   "finale": [
    "Il sole fa brillare le ali della mosca: {A} spunta da dietro e ha vinto, grazie a lei.",
    "All'alba la mosca si posa sul naso di {A}: la notte è finita, scommessa vinta!"
   ]
  },
  "Sopra il Frigorifero": {
   "tag": "",
   "cantina": {
    "ok": [
     "Entra la cosa della cantina: {A}, da sopra il frigorifero, lancia una carota. Quella la insegue di sotto.",
     "La cosa della cantina apre il frigorifero, fa merenda e richiude: {A} è sopra, ma lei guardava il formaggio."
    ],
    "perde": [
     "La cosa della cantina vuole gli spuntini a portata di mano e trasloca il frigorifero: {A} deve scendere."
    ],
    "ferito": [
     "Arriva la cosa della cantina, {A} salta in cima al frigorifero: tra la cima e il soffitto c'è poco."
    ],
    "male": [
     "La cosa della cantina scuote il frigorifero per far cadere un budino: cade {A}, fuori dalla finestra."
    ]
   },
   "bambola": {
    "ok": [
     "La bambola non arriva in cima: {A} le passa uno yogurt, lei lo mangia e va a fare il riposino.",
     "La bambola cerca sotto il tavolo e nella credenza, mai sopra il frigo: {A} sorride dall'alto."
    ],
    "perde": [
     "La bambola tiene i biscotti proprio sopra il frigorifero, e ci sale ogni ora: {A} deve cambiare posto."
    ],
    "ferito": [
     "La bambola scuote il frigorifero: {A} sopra balla la samba e scende col mal di mare."
    ],
    "male": [
     "La bambola aspetta sotto: il frigorifero fa «mmmm», è tiepido, e {A} lassù dorme fino a mezzogiorno."
    ]
   },
   "finale": [
    "Il sole entra dalla finestra della cucina: {A} scende dal frigo e ha vinto!",
    "All'alba {A} saluta dall'alto del frigorifero, con la colazione già pronta: scommessa vinta!"
   ]
  }
 },
 "senza": {
  "portone": {
   "ok": [
    "BUM, il portone si chiude e l'atrio è nero. {A} non ha una luce: tocca il muro con le mani e trova il salotto.",
    "Il portone sbatte e {A} non ha una luce: apre le tende, e la luna basta per non finire nel portaombrelli.",
    "BUM, il portone si chiude. {A} non ha una luce e canta forte: dall'eco capisce dove sono le scale."
   ],
   "ferito": [
    "Il portone si chiude e {A}, senza luce, saluta a voce alta l'attaccapanni. Era il muro: bernoccolo in fronte.",
    "Il portone sbatte alle spalle di {A}, che non ha una luce e fa un salto: adesso ha il singhiozzo.",
    "Nell'atrio buio {A} cammina a braccia avanti e raccoglie tutte le ragnatele: ora ne porta una come cuffia."
   ]
  },
  "luci": {
   "ok": [
    "Saltano tutte le luci e {A} non ne ha una: si siede dov'è e conta fino a mille. Al 999 torna la corrente.",
    "Buio pesto e nessuna luce: {A} fa finta di niente, e qualcosa che passava lì accanto si annoia e va via.",
    "Saltano le luci: nel frigorifero della villa ce n'è una a pila, e {A} ci si mette davanti con la porta aperta."
   ],
   "ferito": [
    "Saltano le luci e {A}, senza niente per vedere, stringe la mano a un'armatura: i denti battono ancora.",
    "Nel buio pesto {A} si siede su una sedia che non c'era. Il fondoschiena se lo ricorda benissimo.",
    "Al buio {A} accarezza un gatto morbidissimo. In villa non ci sono gatti: capelli dritti."
   ],
   "male": [
    "Saltano le luci, l'unica che si vede è quella del bar di fronte: {A} la segue e ordina una cioccolata calda.",
    "Al buio {A} cerca il bagno e apre la porta sbagliata: è il giardino, e il portone si richiude alle spalle.",
    "Saltano le luci: {A} chiama casa e dice che «qui fa un po' freddo». La macchina arriva in cinque minuti."
   ]
  },
  "fantasma": {
   "ok": [
    "Il fantasma fa «buuu» e {A}, senza niente per difendersi, risponde «salute». Lui ringrazia, confuso.",
    "Arriva il fantasma e {A} non ha protezioni: chiede solo di fare piano, c'è chi dorme. Lui si scusa.",
    "Il fantasma attraversa il muro per spaventare {A}, ma sbaglia stanza e fa «buuu» alla lavatrice."
   ],
   "ferito": [
    "Il fantasma fa «buuu» nell'orecchio di {A}, che non ha niente per tenerlo lontano: adesso parla in falsetto.",
    "Il fantasma attraversa {A} da parte a parte, come una porta: brividi di freddo fino al mattino.",
    "Senza protezioni {A} fa la linguaccia al fantasma, che ne fa una lunga due metri: ora ha un tic all'occhio."
   ],
   "male": [
    "Il fantasma ulula e {A} non ha niente in mano: scende le scale, attraversa il prato, prende l'autobus.",
    "Il fantasma racconta a {A} i suoi trecento anni, senza saltarne uno: a mezzogiorno si sente ancora russare.",
    "Il fantasma apre il portone e {A} accetta l'invito: colazione dalla vicina, con due ore di anticipo."
   ]
  },
  "quadro": {
   "ok": [
    "Il quadro della Contessa fissa {A}, che risponde con un inchino: lei arrossisce e guarda altrove.",
    "La Contessa fissa {A} dal quadro: comincia una gara a chi ride prima, e lei perde subito.",
    "Gli occhi del quadro seguono {A}, che va avanti e indietro venti volte: alla Contessa gira la testa."
   ],
   "ferito": [
    "Il quadro fissa {A}, che cammina all'indietro per tenerlo d'occhio e centra il pianoforte: gran bernoccolo.",
    "La Contessa sospira dal quadro proprio sul collo di {A}: da allora la testa resta tutta storta da una parte.",
    "La Contessa fa l'occhiolino dal quadro. {A} lo ricambia, e l'occhio non si vuole più riaprire."
   ],
   "male": [
    "La Contessa dice dal quadro: «Io, con quei calzini, tornerei a casa». {A} ci pensa, e torna a casa.",
    "Il quadro sussurra il nome di {A}. La risposta arriva dal cancello, già in corsa: «Non c'è nessuno!».",
    "Il quadro non smette di guardare {A}, che per non vederlo più va a dormire in macchina. Con la sicura."
   ]
  },
  "passi": {
   "ok": [
    "Passi in soffitta e nessuno da mandare: {A} batte la scopa sul soffitto, e qualcuno si toglie gli zoccoli.",
    "Qualcuno cammina in soffitta: {A} grida «chi è?». Una voce risponde «nessuno», e per educazione ci si crede.",
    "Passi in soffitta: {A} sale piano, senza compagnia, e trova un ghiro con una scarpa. È anche del suo numero."
   ],
   "ferito": [
    "Passi in soffitta: {A} sale senza compagnia e trova uno specchio. Lo spavento lascia una ciocca tutta bianca.",
    "Qualcuno trascina un baule in soffitta e {A}, senza compagnia, si morde le unghie: sono finite tutte e dieci.",
    "Passi sulla testa: {A} ascolta con l'orecchio sulla parete finché l'orecchio non prende la forma del muro."
   ],
   "male": [
    "Passi in soffitta e nessuno da stringere: {A} li conta fino al dodicesimo, che è già quello sul vialetto.",
    "I passi scendono le scale e {A}, senza compagnia, le scende più in fretta: fino al prato, fino alla strada.",
    "Dalla soffitta una voce chiede se qualcuno aiuta con il trasloco. {A} ricorda di avere un impegno, a casa."
   ]
  },
  "fifa": {
   "ok": [
    "{A} trema dalla paura e non ha nessuno accanto: si abbraccia al termosifone, che è tiepido. Funziona.",
    "Che fifa! {A} si racconta una barzelletta a voce alta: dal muro ride anche qualcun altro, e la paura passa.",
    "{A} trema e telefona al numero dell'ora esatta: la voce fa compagnia finché i denti non si fermano."
   ],
   "ferito": [
    "{A} trema così tanto che i bottoni si staccano: ora il pigiama sta su con una mano sola.",
    "{A} ha una fifa tremenda e nessuno accanto. Era solo il vento, ma le ginocchia ballano ancora.",
    "Per farsi coraggio {A} fischietta. Qualcuno, nel buio, fischietta la seconda voce: pelle d'oca fino ai gomiti."
   ],
   "male": [
    "{A} trema, si guarda intorno, non c'è nessuno a cui dire «io vado». Lo dice al portone, e va.",
    "Che fifa! {A} si chiude sotto tre coperte per un minuto solo: quando riapre gli occhi è l'ora di pranzo.",
    "{A} chiama la mamma per avere un po' di coraggio. La mamma ha già le chiavi della macchina in mano."
   ]
  },
  "cantina": {
   "ok": [
    "Qualcosa sale dalla cantina e {A}, senza nascondiglio, resta immobile: è una botte che rotola, e tira dritto.",
    "Qualcosa sale dalla cantina: {A} non sa dove andare e chiude la porta. Si sente bussare: «Scusi, disturbo?».",
    "Dalla cantina sale un barattolo di cetrioli che rotola: {A} non sa dove mettersi, lo ferma e fa merenda."
   ],
   "ferito": [
    "Un rumore sale dalla cantina e {A}, senza nascondiglio, si butta dietro una sedia: gran bernoccolo.",
    "La cantina si apre e {A} infila la testa in un vaso di fiori: il vaso è venuto via, il profumo di terra no.",
    "Qualcosa sale dalla cantina: {A} trattiene il respiro così a lungo che adesso le guance sono viola."
   ],
   "male": [
    "La porta della cantina cigola e {A} non ha un nascondiglio. Ne trova uno bellissimo: il pollaio della vicina.",
    "Qualcosa sale dalla cantina e resta solo la finestra: {A} atterra nelle ortensie e tira dritto fino a casa.",
    "Qualcosa sale le scale e {A} corre senza una meta. La meta la trova il tassista: «Dove la porto?». A casa."
   ]
  },
  "bambola": {
   "ok": [
    "La bambola è sempre più vicina e {A} non ha dove nascondersi: le offre un tè senza tè. Lei chiede il bis.",
    "La bambola si sposta ogni volta che {A} si gira. Senza nascondiglio, non resta che smettere di girarsi.",
    "La bambola arriva ai piedi di {A}, che non sa dove nascondersi e dice «un, due, tre, stella!». Lei si blocca."
   ],
   "ferito": [
    "La bambola trova subito {A}, che non ha un nascondiglio, e fa le trecce: ventisette, strettissime.",
    "{A} si gira e la bambola è lì, a un palmo: l'urlo è così forte che la voce non è più tornata.",
    "Per scappare dalla bambola {A} corre intorno al tavolo quaranta volte: adesso gira tutto il resto."
   ],
   "male": [
    "La bambola bussa sulla spalla di {A} e dice «tana». Le regole sono regole: fuori dal portone.",
    "La bambola è sul cuscino, sulla sedia, sullo zaino: {A} le lascia la villa e va in albergo, senza giocattoli.",
    "La bambola canta la ninna nanna e {A} non ha dove scappare: dorme fino a mezzogiorno, rimboccate le coperte."
   ]
  }
 },
 "finale": {
  "alba": [
   "Il primo sole trova {A} in mezzo al salotto, senza nemmeno un nascondiglio: scommessa vinta!",
   "Canta il gallo: {A} apre il portone, si stira, e in giardino gli amici in pigiama non ci credono. Vittoria!",
   "Sorge il sole e il fantasma del corridoio spegne le candele: «Buongiorno». {A} è ancora qui, e ha vinto.",
   "È l'alba. Il quadro della Contessa chiude finalmente gli occhi e {A} fa colazione da padrone di casa. ¦ Pane e scommessa.",
   "La luce del mattino riempie la villa: ci sono {A}, una bambola che dorme e nessun altro. Scommessa vinta!",
   "Il portone si riapre da solo, col sole dietro: {A} esce con le occhiaie e la vittoria in tasca."
  ],
  "elicottero": [
   "Sorge il sole e nel salotto ci sono ancora {A} e {B}, schiena contro schiena. La scommessa la dividono a metà.",
   "All'alba {A} e {B} aprono il portone insieme e si accorgono di tenersi per mano. ¦ Nessuno lo racconterà.",
   "Il gallo canta e {A} e {B} gridano «vittoria!» nello stesso momento: è l'ultimo spavento della notte."
  ]
 },
 "eventi": {
  "incontro": {
   "intro": [
    "In cucina, al buio, {A} e {B} allungano la mano verso la stessa fetta di torta. Si sfidano: chi perde paga pegno.",
    "{A} e {B} si scambiano per fantasmi, urlano insieme, poi si vergognano insieme. Per decidere chi urlava di più, sfida.",
    "{A} apre la porta della biblioteca e dietro c'è {B}. «Boo», dicono tutti e due. Si va alla sfida, con pegno.",
    "Una poltrona sola davanti al camino: {A} si siede a destra, {B} a sinistra. Così non si può stare: sfida.",
    "{A} e {B} si incontrano sulle scale a mezzanotte e nessuno vuole passare per primo. La sfida decide, con pegno."
   ],
   "ruba": {
    "luce": [
     "Gara di ombre cinesi sul muro: vince {B} con il coniglio, e la luce di {A} cambia padrone.",
     "Gara a chi tiene gli occhi aperti più a lungo: {A} starnutisce, e il pegno è la luce. La prende {B}.",
     "Gara a indovinare da dove viene lo scricchiolio: era la poltrona, lo dice {B}. {A} consegna la luce."
    ],
    "protezione": [
     "Gara di ululati: il fantasma del corridoio fa da giudice e premia {B}, che si prende la protezione di {A}.",
     "Gara di storie paurose: {A} si spaventa della propria e perde. La protezione va a {B}.",
     "{B} vince a braccio di ferro sul tavolo della cucina e si porta via la protezione di {A}. ¦ Con la mano sinistra."
    ],
    "compagno": [
     "Gara di merende: {B} prepara il toast migliore, e chi stava con {A} si trasferisce senza nemmeno discutere.",
     "{A} perde a carte contro {B}. Chi faceva compagnia prende lo zaino e cambia corridoio, salutando.",
     "{B} vince a nascondino, e il pegno è la compagnia di {A}: se ne vanno insieme parlando già di colazione."
    ],
    "nascondiglio": [
     "{A} perde a pari o dispari sul pianerottolo: il nascondiglio va a {B}, che prova subito se ci entra.",
     "Gara di immobilità: a {A} prude il naso. {B} vince il nascondiglio e ci porta subito il cuscino.",
     "{B} indovina dove si nasconde {A} al primo colpo. Le regole sono chiare: il nascondiglio adesso è suo."
    ]
   },
   "guai": {
    "luce": [
     "Durante la sfida chi sta con {A} presta la luce a {B} «per vedere meglio le carte». Non torna più indietro.",
     "La compagnia di {A} fa segnali con la luce per suggerire le risposte: {B} se ne accorge e se la tiene."
    ],
    "protezione": [
     "In piena sfida chi sta con {A} spiega a {B} come funziona la protezione. {B} ha capito così bene che se la tiene.",
     "La compagnia di {A} scommette la protezione sulla vittoria di {B}. Vince {B}: scommessa azzeccata."
    ],
    "compagno": [
     "Chi doveva aiutare {A} fa il tifo per {B}, poi già che c'è si siede dalla sua parte del divano.",
     "Chi sta con {A} porta la cioccolata calda a {B} nel mezzo della sfida, e poi resta a berla."
    ],
    "nascondiglio": [
     "Chi sta con {A} indica a tutti il nascondiglio: «Noi stiamo lì, è comodissimo!». {B} ringrazia e si accomoda.",
     "La compagnia di {A} ride forte proprio dal nascondiglio. {B} segue la risata, vince e si prende il posto."
    ]
   },
   "difende": {
    "compagno": [
     "{B} sta per vincere, ma chi è con {A} chiede: «Chi c'è dietro di te?». Non c'era nessuno: sfida sospesa.",
     "Chi sta con {A} mangia la fetta di torta mentre gli altri discutono. Con {B} non c'è più niente da sfidarsi.",
     "{B} reclama il pegno, ma chi è con {A} si è già messo a russare in mezzo. Per non svegliare nessuno, si rimanda."
    ],
    "protezione": [
     "{A} mostra la protezione e il fantasma del corridoio, che guardava, scappa: {B} scappa per simpatia.",
     "«Questa tiene lontano chiunque», dice {A} con la protezione in mano. {B} fa un passo indietro: funziona.",
     "{A} appoggia la protezione sul tavolo della cucina. {B} la guarda e ricorda di avere sonno: niente pegno."
    ],
    "fortuna": [
     "{B} è a un passo dalla vittoria quando l'orologio batte mezzanotte: scappano tutti e due, {A} non perde niente.",
     "La fetta di torta la prende una mano bianca uscita dal muro. {A} e {B} restano pari, e a digiuno.",
     "{A} e {B} si preparano alla sfida, ma la porta tra loro si chiude da sola. ¦ La villa ha votato."
    ]
   },
   "allea": [
    "Uno scricchiolio, e {A} e {B} si ritrovano abbracciati. Da lì a restare insieme per un'ora il passo è breve.",
    "{A} ha i biscotti, {B} ha il latte. Davanti a una cosa così non ci si sfida: per un po' si va in coppia.",
    "{A} e {B} dividono la torta con il righello, poi la coperta, poi la paura: per un'ora sono una squadra.",
    "{A} confessa di avere paura delle bambole, {B} dei quadri. Si coprono le spalle a vicenda, almeno per ora."
   ]
  },
  "duello": {
   "intro": [
    "Nella villa restano solo {A} e {B}, e una stanza sola con la chiave nella serratura. Si guardano: chi arriva prima?",
    "In fondo al corridoio c'è l'unica stanza che si chiude a chiave. {A} parte da destra, {B} da sinistra.",
    "Il fantasma del corridoio annuncia che c'è una sola camera con la chiave. {A} e {B} hanno già cominciato a correre."
   ],
   "corsa": {
    "con": [
     "{A} fa luce sul corridoio, salta il tappeto traditore e tocca la porta. {B} sta ancora litigando con una sedia.",
     "La luce di {A} trova subito la porta con la chiave. {B} ne apre tre prima: uno sgabuzzino, un bagno, un fantasma.",
     "Con la luce puntata avanti {A} arriva alla stanza. {B} segue i passi, ma sono quelli della soffitta."
    ],
    "senza": [
     "{A} non ha una luce ma conta i passi: trentadue, ed è la porta giusta. {B} ha perso il conto a diciannove.",
     "Al buio completo {A} segue la corrente d'aria e arriva alla stanza. {B} fa il giro lungo con tutte le scale.",
     "{A} corre senza luce e sbatte contro una porta: è proprio quella con la chiave. {B} sente il tonfo da lontano."
    ]
   },
   "scaletta": {
    "prima": {
     "con": [
      "{A} mette la protezione davanti alla stanza e gira la chiave: {B} bussa, il fantasma pure, e nessuno entra.",
      "{A} appende la protezione alla maniglia della stanza: {B} la vede, ci pensa, e fa ciao con la manina."
     ],
     "senza": [
      "{A} entra, gira la chiave due volte e ci mette davanti una poltrona. {B} resta in corridoio col Conte.",
      "{A} è nella stanza, senza protezioni, e fa la voce del fantasma da dietro la porta. {B} ci casca."
     ]
    },
    "dopo": {
     "con": [
      "{B} è già nella stanza, ma sotto il letto c'è la bambola: fuga. {A} entra con la protezione in mano.",
      "{B} tocca la chiave, ma dal muro esce il fantasma. {A} ha la protezione, lo manda via e si prende la stanza."
     ],
     "senza": [
      "{B} entra e il quadro della Contessa, sopra il letto, sbadiglia: fuga immediata. {A} gira il quadro e chiude a chiave.",
      "{B} è davanti alla porta, ma la chiave è arrugginita e tira. {A} spinge: si apriva dall'altra parte."
     ]
    }
   },
   "fine": [
    "La stanza con la chiave è di {A}, che dorme come un sasso. {B} fa amicizia col divano del giardino.",
    "{A} chiude a chiave e passa la notte. {B} saluta la villa dal vialetto. ¦ La villa ricambia con una finestra.",
    "Vince {A}! {B} chiede almeno un cuscino: arriva dalla finestra, seguito da una coperta."
   ]
  }
 }
};
window.SG_ASTA_MONDI = window.SG_ASTA_MONDI || {};
window.SG_ASTA_MONDI.casastregata = {
 "id": "casastregata",
 "posti": [
  "luce",
  "protezione",
  "compagno",
  "nascondiglio"
 ],
 "emergenze": {
  "portone": {
   "posto": "luce",
   "nome": "Il portone si chiude",
   "e": "🚪"
  },
  "luci": {
   "posto": "luce",
   "nome": "Saltano le luci",
   "e": "🔌"
  },
  "fantasma": {
   "posto": "protezione",
   "nome": "Il fantasma del corridoio",
   "e": "👻"
  },
  "quadro": {
   "posto": "protezione",
   "nome": "Il quadro ti guarda",
   "e": "🖼️"
  },
  "passi": {
   "posto": "compagno",
   "nome": "Passi in soffitta",
   "e": "👣"
  },
  "fifa": {
   "posto": "compagno",
   "nome": "Che fifa!",
   "e": "😱"
  },
  "cantina": {
   "posto": "nascondiglio",
   "nome": "Si apre la cantina",
   "e": "🕯️"
  },
  "bambola": {
   "posto": "nascondiglio",
   "nome": "La bambola si è spostata",
   "e": "🎎"
  }
 },
 "primo": [
  "portone"
 ],
 "notte": [
  "luci",
  "fifa",
  "fantasma",
  "cantina"
 ],
 "giorno": [
  "passi",
  "quadro",
  "bambola",
  "luci"
 ],
 "diNotte": true,
 "pesante": "",
 "cura": "fifa",
 "finale": "nascondiglio",
 "inc": {
  "arma": "protezione",
  "comp": "compagno"
 },
 "duello": {
  "tipo": "chiave",
  "nome": "L'unica stanza con la chiave",
  "e": "🗝️",
  "corsa": "luce",
  "scaletta": "protezione"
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
    "luce": 1.07,
    "protezione": 0.724,
    "compagno": 1.091,
    "nascondiglio": 1.356
   },
   "medi": {
    "luce": 1.091,
    "protezione": 0.757,
    "compagno": 1.171,
    "nascondiglio": 1.22
   },
   "tanti": {
    "luce": 0.902,
    "protezione": 0.894,
    "compagno": 1.087,
    "nascondiglio": 1.357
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
 },
 "testi": {
  "fasi": [
   "Ora 1",
   "Ora 2",
   "Ora 3",
   "Ora 4",
   "Ora 5",
   "Ora 6",
   "Ora 7",
   "Ora 8",
   "Ora 9",
   "Ora 10"
  ],
  "fasiDuello": "L'ultima ora",
  "faseIcona": "👻",
  "posto": {
   "luce": "🔦 Luce",
   "protezione": "🧄 Protezione",
   "compagno": "🐈 Compagno",
   "nascondiglio": "🚪 Nascondiglio"
  },
  "spiega": {
   "portone": "Il portone si chiude da solo ed è tutto buio: tocca alle luci.",
   "luci": "Saltano le luci della villa: tocca a chi sa farsi luce.",
   "fantasma": "Il fantasma del corridoio vuole spaventare tutti: fuori le protezioni.",
   "quadro": "Il quadro della Contessa vi segue con gli occhi: fuori le protezioni.",
   "passi": "Qualcuno cammina in soffitta: tocca ai compagni.",
   "fifa": "La paura si fa sentire: tocca ai compagni.",
   "cantina": "Qualcosa sale dalla cantina: tutti a nascondersi.",
   "bambola": "La bambola è sempre più vicina: tutti a nascondersi.",
   "chiave": "C'è una sola stanza con la chiave: decidono la luce e la protezione."
  },
  "ok": "✅ {n} se la cava",
  "cura": "💚 {n} torna in forma",
  "male": "🏡 {n} lascia la villa",
  "ferito": "😨 Che spavento per {n}",
  "scappa": "👋 Il compagno se ne va",
  "perde": {
   "luce": "❌ {n} senza luce",
   "protezione": "❌ {n} senza protezione",
   "compagno": "❌ {n} senza compagno",
   "nascondiglio": "❌ {n} senza nascondiglio"
  },
  "fuori": "🏡",
  "feritoIcona": "😨",
  "vivi": [
   "👻",
   "nella villa"
  ],
  "alba": "🌅 Sorge il sole",
  "vince": "🏆 {n} arriva all'alba!",
  "att": "👀 Si fa notare: ",
  "coppia": "🤝 Resta insieme a ",
  "incontro": "🍰 Sfida di mezzanotte",
  "allea": "🤝 Per un'ora stanno insieme",
  "sale": "🗝️ {n} ha la stanza con la chiave",
  "senza": {
   "luce": "Senza luce",
   "protezione": "Senza protezione"
  },
  "classifica": {
   "vince": "🌅 Arriva all'alba",
   "terra": "🥈 A un passo dall'alba",
   "fuori": "🏡 Fuori dalla villa · "
  },
  "chi": "👻 Chi arriva all'alba?",
  "aCheSiamo": "👻 il racconto: chi arriva all'alba?",
  "maledetta": "attira i fantasmi"
 }
};
window.SG_ASTA_MONDI.casastregata.frasi = window.SG_ASTA_CASASTREGATA;
