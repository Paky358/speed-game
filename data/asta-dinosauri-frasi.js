/* =========================================================
   🦖 L'ASTA · FUGA DAL PARCO DEI DINOSAURI · il mondo e le frasi del racconto (25 dic 2026, il Cervello per il proprietario; bozze di un'altra chat).
   IN PROVA: lo vede solo IL PAPPONE. Lo stesso motore e lo stesso disegno dello zombie: qui il MONDO (SG_ASTA_MONDI.dinosauri) e le FRASI (SG_ASTA_DINOSAURI).
   LA STORIA: i recinti sono saltati, da commedia. 🚙 il mezzo (recinti, sempre per primi, e ponte), 🧑‍🔬 la guida (persi, fiato = la cura), 🥩 l'esca (T-Rex, raptor),
   🏚️ il rifugio (mandria, notte). Nessuno muore, nessun dinosauro si fa male: chi esce aspetta i soccorsi. Chi vince lo deve al suo mezzo («finale»).
   Le sorgenti e la guida: D:/SG-asta-prove/dinosauri (montaggio/unisci.js rifà questi due file).
   ========================================================= */
window.SG_ASTA_DINOSAURI = {
  ogg: {
    // ---- 🚙 Il Mezzo ----
    "Jeep del Parco": { tag: "",
      recinti: {
        ok: ["Saltano i recinti: {A} mette in moto la jeep e passa in mezzo alle aiuole. ¦ Scusate, giardinieri.",
          "I dinosauri sono usciti! La jeep è senza tetto: {A} salta dentro dall'alto e parte sgommando."],
        perde: ["Nel piazzale pieno di dinosauri, un triceratopo infila il corno in una ruota: {A} lascia lì la jeep."],
        ferito: ["Recinti aperti, via di corsa! La jeep salta un dosso e {A} si ritrova coi capelli dritti."]
      },
      ponte: {
        ok: ["Il ponte è giù: {A} prende la rincorsa, usa una duna come rampa e la jeep vola di là. ¦ Atterraggio da film.",
          "Del ponte restano due assi: la jeep ci mette una ruota per asse e {A} passa piano piano, fischiettando."],
        perde: ["Il ponte è crollato: la jeep prova il guado, resta piantata nel fango e {A} prosegue a piedi."],
        ferito: ["Niente ponte: la jeep salta il fiume, ma all'atterraggio {A} si mette a singhiozzare senza sosta."],
        male: ["La jeep salta il ponte rotto e finisce su un isolotto: {A} aspetta lì l'elicottero. ¦ Vista fiume."]
      },
      finale: ["La jeep sfonda il nastro dell'uscita: {A} suona il clacson e i cancelli si aprono. ¦ Che entrata!",
        "Ultima salita: la jeep ce la fa col serbatoio in rosso e {A} rotola fino al parcheggio. ¦ A folle."] },
    "Fuoristrada Blindato": { tag: "",
      recinti: {
        ok: ["Dinosauri nel piazzale: un triceratopo dà una testata al fuoristrada, che non fa una piega: {A} saluta e parte.",
          "Fuga generale! {A} chiude le sicure del blindato e un raptor resta fuori a tirare la maniglia. ¦ Occupato."],
        perde: ["Fuga generale: un T-Rex prende il blindato per una scatola di biscotti e se lo porta. {A} scende e corre."],
        ferito: ["Dinosauri in giro! {A} sbatte la portiera blindata in fretta e ci lascia dentro mezza maglietta."]
      },
      ponte: {
        ok: ["Niente più ponte: il blindato entra nel fiume coi vetri chiusi e {A} guarda i pesci come in un acquario.",
          "Il fiume ha inghiottito il ponte, ma il blindato pesa troppo per la corrente: {A} guada senza sbandare."],
        perde: ["Ponte crollato: il blindato guada, si pianta nel fango e nessuno lo smuove. {A} esce dal tettuccio."],
        ferito: ["Il blindato guada dove c'era il ponte, ma il finestrino perde: {A} scende con un girino nella scarpa."],
        male: ["Il blindato si ferma in mezzo al fiume senza ponte: {A} si chiude dentro e aspetta. ¦ Comodo, almeno."]
      },
      finale: ["L'uscita è bloccata da un tronco: il blindato lo spinge via come uno stuzzicadenti e {A} è fuori.",
        "Il guardiano vede arrivare il blindato, crede sia un generale e spalanca il cancello a {A}. ¦ Riposo!"] },
    "Moto da Cross": { tag: "r",
      recinti: {
        ok: ["Le gabbie si aprono: {A} dà gas alla moto da cross e passa in mezzo alle zampe di un collo lungo.",
          "Il piazzale è pieno di dinosauri: la moto salta la biglietteria e {A} atterra già sulla strada."],
        perde: ["Tutti fuori! La moto ruggisce, un T-Rex cucciolo risponde e se la porta via. {A} corre a piedi."],
        ferito: ["Recinti giù: la moto parte su una ruota e {A} si ritrova una foglia di banano in faccia."]
      },
      ponte: {
        ok: ["Ponte sparito: {A} usa un tronco inclinato e la moto fa un salto con la capriola. ¦ Un nove e mezzo.",
          "Davanti c'è il vuoto: la moto prende la rincorsa e {A} atterra di là, tra gli applausi degli pterodattili."],
        perde: ["Il ponte è crollato e il salto è corto: {A} si aggrappa a una liana, la moto finisce nel fiume."],
        ferito: ["Il salto oltre il ponte rotto riesce, ma {A} resta con la testa che vibra come il motore."],
        male: ["La moto salta il ponte crollato e atterra in cima a un albero: {A} resta lassù coi pappagalli."]
      },
      finale: ["L'uscita è in fondo: la moto salta l'ultimo cancello e {A} atterra davanti al gelataio. ¦ Due gusti.",
        "La moto impenna sotto l'arco dell'uscita: {A} è fuori, con tutto il parco che si gira a guardare."] },
    "Quad": { tag: "r",
      recinti: {
        ok: ["I recinti saltano: {A} accende il quad e sgomma tra le gambe di un collo lungo come sotto un arco.",
          "Tutti fuori! Il quad salta le aiuole, taglia dalla fontana e {A} esce dal piazzale prima di tutti."],
        perde: ["Nel fuggi fuggi un triceratopo pesta il quad come una lattina: {A} scende appena prima."],
        ferito: ["Dinosauri sciolti! Il quad parte sparato nel fango e {A} si ritrova con due baffi marroni."]
      },
      ponte: {
        ok: ["Il ponte è a pezzi nel fiume: il quad rimbalza sulle travi incastrate con le ruotone e {A} è di là.",
          "Ponte sparito: le ruote ciccione del quad fanno presa sul fondo basso e {A} attraversa schizzando i raptor."],
        perde: ["Ponte crollato: il quad tenta il guado, il motore beve e si spegne. {A} lo lascia lì e cammina."],
        ferito: ["Il quad salta di trave in trave sul fiume senza ponte: {A} arriva di là col sedere dolorante."],
        male: ["Il quad si ferma su un sasso in mezzo al fiume senza ponte: {A} resta lì come su un piedistallo."]
      },
      finale: ["L'uscita si sta chiudendo: il quad impenna su un tronco, vola sopra le ante e {A} atterra fuori.",
        "Ultima curva su due ruote: il quad vola oltre il cancello e {A} atterra in piena foto ricordo. ¦ Mamma, guarda!"] },
    "Camion dei Ranger": { tag: "",
      recinti: {
        ok: ["La corrente salta: {A} accende il camion dei ranger e i dinosauri si spostano al suono del clacson.",
          "Fuga generale! Il camion dei ranger ha una mappa sul cruscotto: {A} prende subito la strada giusta."],
        perde: ["Nel caos, un triceratopo scambia il camion dei ranger per un rivale: {A} scende e glielo lascia."],
        ferito: ["Suona l'allarme: il camion parte e {A} si trova addosso tutto il caffè del thermos dei ranger."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} lega l'argano del camion a un albero di là e si tira su. ¦ Come un lampo.",
          "Il fiume ha portato via il ponte, ma il camion ha ruote alte: {A} guada con l'acqua sotto i fanali."],
        perde: ["Senza ponte, il camion dei ranger affonda nel guado: {A} esce dal finestrino e va a piedi."],
        ferito: ["Il camion attraversa il fiume, ma entra un pesce dal finestrino e {A} puzza di trota."],
        male: ["Ponte crollato: l'argano si inceppa a metà fiume e {A} aspetta sul tetto del camion. ¦ Al sole."]
      },
      finale: ["Il cancello si chiude: il camion dei ranger accende la sirena, sfreccia in mezzo e {A} è fuori.",
        "Col pieno fatto e la sirena dei ranger, {A} esce dal parco in prima fila. ¦ Sembrava del mestiere."] },
    "Carro Armato in Pensione": { tag: "r",
      recinti: {
        ok: ["Escono i dinosauri: il carro armato parte piano, cigolando, e perfino il T-Rex si fa da parte: {A} passa.",
          "Caos al parco! {A} avvia il vecchio carro armato, che per abitudine marcia in fila e non sbaglia strada."],
        perde: ["Fuga in corso: il carro armato dice che è in pensione e si spegne sul piazzale. {A} scende e va a piedi."],
        ferito: ["Dinosauri fuori! Il carro armato sbuffa fumo di naftalina e {A} parte tossendo come un nonno."]
      },
      ponte: {
        ok: ["Il ponte è giù: il carro armato cammina sul fondo del fiume, {A} respira dalla torretta. ¦ Periscopio su.",
          "Ponte crollato: il carro armato butta giù un palo della luce spento, lo posa di traverso e {A} passa."],
        perde: ["Senza ponte, il carro armato entra nel fiume, si siede sul fondo e schiaccia un pisolino. {A} va a nuoto."],
        ferito: ["Il carro armato attraversa il fiume senza ponte, il portello sbatte e {A} si ritrova un bernoccolo."],
        male: ["Ponte crollato: il carro armato si ferma a metà guado e non riparte. {A} aspetta sulla torretta."]
      },
      finale: ["Il carro armato arriva all'uscita lento e solenne: parte la banda del parco e {A} è fuori.",
        "Il guardiano chiede il biglietto, il carro armato tossisce: il cancello si apre e {A} passa. ¦ In congedo."] },
    "Hovercraft": { tag: "",
      recinti: {
        ok: ["Dinosauri in libertà! {A} gonfia l'hovercraft e scivola sopra la fontana come niente fosse.",
          "I recinti saltano: l'hovercraft passa sul laghetto dove nessun dinosauro può seguire {A}."],
        perde: ["Tutti scappano: un raptor curioso morde il cuscino dell'hovercraft, che si sgonfia. {A} va a piedi."],
        ferito: ["Via dal piazzale: l'hovercraft alza tutta la polvere e {A} non smette più di starnutire."]
      },
      ponte: {
        ok: ["Il ponte è nel fiume? L'hovercraft ci passa sopra senza bagnarsi e {A} saluta le assi che galleggiano.",
          "Niente ponte, niente problemi: l'hovercraft scivola sull'acqua e {A} fa anche un giro di pista."],
        perde: ["Sul fiume senza ponte l'hovercraft prende un ramo, si buca e affonda: {A} arriva di là a nuoto."],
        ferito: ["L'hovercraft attraversa il fiume, ma il ventilatore spara schizzi: {A} sgocciola perfino dalle orecchie."],
        male: ["Oltre il ponte rotto l'hovercraft resta a secco su uno scoglio: {A} prende il sole fino ai soccorsi."]
      },
      finale: ["L'hovercraft scende il fiume fino al cancello: {A} approda sul prato dell'uscita. ¦ Crociera!",
        "Con un ultimo soffio l'hovercraft scivola sotto la sbarra e {A} frena tra le braccia dei soccorritori."] },
    "Camion Anfibio": { tag: "",
      recinti: {
        ok: ["Recinti giù: il camion anfibio attraversa la piscina delle foche e {A} si lascia dietro il caos.",
          "Il piazzale è intasato di gente e dinosauri: {A} porta il camion anfibio nel lago e li supera tutti."],
        perde: ["Nel parapiglia uno stegosauro buca il fianco del camion anfibio con la coda: {A} lo lascia e corre."],
        ferito: ["Dinosauri sciolti! Il camion anfibio passa nella fontana e {A} si ritrova una ninfea in testa."]
      },
      ponte: {
        ok: ["Niente ponte? Il camion anfibio entra in acqua, tira fuori l'elica e {A} attraversa fischiettando.",
          "Il ponte è nel fiume: il camion diventa barca, le ruote spariscono e {A} suona la sirena ai pesci."],
        perde: ["Niente ponte, e il camion anfibio ha il tappo aperto: cola a picco e {A} nuota fino a riva."],
        ferito: ["Niente ponte: il camion anfibio passa, ma l'elica spruzza e la maglietta ricordo di {A} è da strizzare."],
        male: ["L'elica si impiglia nelle alghe: il camion gira in tondo dove c'era il ponte e {A} aspetta a bordo."]
      },
      finale: ["Il camion anfibio tira fuori le ruote sotto il cancello, esce dal canale e {A} saluta il parcheggio.",
        "Il cancello è allagato dalla pioggia: il camion anfibio ci nuota dentro e {A} è fuori dal parco."] },
    "Trattore Cingolato": { tag: "",
      recinti: {
        ok: ["Tutti in fuga: {A} sale sul trattore cingolato e passa sopra le transenne come fossero grissini.",
          "La fuga comincia: il trattore è lento, ma niente lo ferma. {A} taglia per l'orto e saluta i cavoli."],
        perde: ["Salta la corrente: un dinosauro col becco sale sul trattore, trova il sedile comodissimo e {A} parte a piedi."],
        ferito: ["Scappa scappa! Il trattore vibra così tanto che {A} batte i denti per un quarto d'ora."]
      },
      ponte: {
        ok: ["Ponte crollato: il trattore entra nel fiume e cammina sul fondo coi cingoli, con {A} in cima.",
          "Il ponte non c'è più: il trattore spinge un tronco di traverso e {A} ci passa sopra col trattore."],
        perde: ["Il trattore scende nel fiume senza ponte, i cingoli si piantano e {A} lo lascia a fare l'isola."],
        ferito: ["Il guado riesce, ma il trattore schizza fango e {A} esce con la faccia color cioccolato."],
        male: ["Il trattore si ferma a metà fiume, senza ponte né benzina: {A} aspetta sul cofano. ¦ Coi piedi asciutti."]
      },
      finale: ["L'uscita è piena di transenne: il trattore le stende una a una e {A} entra nel parcheggio in gran parata.",
        "La sbarra dell'uscita è giù: il trattore non se ne accorge e {A} è fuori. ¦ Poi la rimettiamo."] },
    "Monster Truck": { tag: "r",
      recinti: {
        ok: ["Suona l'allarme: il monster truck è più alto del T-Rex, che si fa da parte offeso. {A} parte rombando.",
          "Il piazzale è un tappo di gente e dinosauri: il monster truck ci passa sopra con {A} e non tocca nessuno."],
        perde: ["Fuga! Un cucciolo di collo lungo si innamora di una ruotona e la sfila: {A} scende dalla scaletta."],
        ferito: ["Tutti in fuga: {A} si arrampica sul monster truck in fretta e resta senza una scarpa sul terzo gradino."]
      },
      ponte: {
        ok: ["Ponte crollato: le ruote del monster truck toccano il fondo e il fiume arriva appena ai copertoni. {A} ride.",
          "Del ponte restano due monconi: il monster truck ci appoggia le ruotone, fa un saltone e {A} è di là."],
        perde: ["Il monster truck attraversa il fiume senza ponte, ma una ruota si sfila e galleggia via. {A} va a piedi."],
        ferito: ["Il monster truck salta dove c'era il ponte: all'atterraggio {A} si morde la lingua e parla buffo."],
        male: ["Il monster truck resta incastrato tra le sponde senza ponte: {A} aspetta lassù con vista."]
      },
      finale: ["Il monster truck arriva all'uscita, il cancello è piccolo: ci passa sopra con un balzo e {A} è fuori.",
        "La gente al parcheggio applaude il monster truck come allo spettacolo: {A} scende e fa l'inchino."] },
    "Dune Buggy": { tag: "",
      recinti: {
        ok: ["Cancelli aperti: {A} parte col buggy e fa lo slalom tra le zampe, che è proprio il suo sport.",
          "La corrente salta: il buggy scende la scalinata del piazzale e {A} passa in testa al gruppo."],
        perde: ["Un cucciolo di T-Rex si infila nel buggy in fuga e non scende più: {A} glielo lascia."],
        ferito: ["Fuga sul buggy, senza parabrezza: {A} si ritrova tre moscerini tra i denti."]
      },
      ponte: {
        ok: ["Ponte crollato: il buggy scende la sponda, salta di banco di ghiaia in banco di ghiaia e {A} passa.",
          "Niente ponte: il buggy è così leggero che {A} attraversa di slancio, sfiorando appena l'acqua."],
        perde: ["Il buggy tenta il guado al posto del ponte crollato e si riempie d'acqua: {A} lo abbandona lì."],
        ferito: ["Il buggy rimbalza oltre il fiume senza ponte, ma {A} resta col singhiozzo da rimbalzo."],
        male: ["Il buggy salta il ponte rotto e si incastra tra due rami: {A} ci fa l'amaca e aspetta i soccorsi."]
      },
      finale: ["Il buggy arriva all'uscita saltando l'ultima duna: {A} atterra proprio sullo zerbino. ¦ Benvenuti.",
        "A tutto gas sulla sabbia, il buggy infila il cancello mezzo chiuso e {A} è fuori dal parco."] },
    "Gatto delle Nevi": { tag: "",
      recinti: {
        ok: ["Recinti giù in piena estate: il gatto delle nevi scivola sul prato bagnato e {A} fila via.",
          "Dinosauri in giro! Il gatto delle nevi si arrampica sulla collina dietro il bar, dove nessuno va, con {A}."],
        perde: ["Fuga generale: un triceratopo scopre che la cabina del gatto delle nevi è fresca e ci entra. {A} esce."],
        ferito: ["Salta la corrente: {A} accende per sbaglio lo spara-neve del gatto e parte con le sopracciglia bianche."]
      },
      ponte: {
        ok: ["Ponte sparito: il gatto delle nevi scivola sul tappeto di ninfee coi cingoli larghi e {A} passa.",
          "Sul fiume fangoso senza ponte i cingoli larghi non affondano: il gatto delle nevi porta {A} di là."],
        perde: ["Senza ponte, il gatto delle nevi prova il fiume come fosse ghiaccio. Non lo è: {A} nuota a riva."],
        ferito: ["Il gatto delle nevi attraversa il fiume senza ponte, il riscaldamento parte: {A} arriva color pomodoro."],
        male: ["Il gatto delle nevi si ferma su un isolotto: ponte non ce n'è e {A} aspetta. ¦ Si aspetta la neve."]
      },
      finale: ["Il gatto delle nevi scavalca la montagna di ghiaia dei lavori e scende con {A} dritto nel parcheggio.",
        "Il gatto delle nevi scende l'ultima duna di sabbia come una pista da sci e {A} è fuori. ¦ Slalom!"] },
    "Monorotaia del Parco": { tag: "",
      recinti: {
        ok: ["I dinosauri escono: la monorotaia passa in alto, sopra le loro teste, e {A} fa ciao dal finestrino.",
          "Fuga dal piazzale: {A} salta sulla monorotaia, che ha pure l'audioguida e l'aria fresca."],
        perde: ["Dinosauri nel piazzale: un collo lungo si gratta contro il pilone, la monorotaia si ferma e {A} va a piedi."],
        ferito: ["La monorotaia parte di scatto per sfuggire ai dinosauri: {A} batte il naso sul vetro."]
      },
      ponte: {
        ok: ["Il ponte sul fiume è crollato, la rotaia no: la monorotaia fila di là e {A} guarda i pesci.",
          "Sotto si vede il ponte a pezzi: {A} lo sorvola in monorotaia, mangiando patatine."],
        perde: ["Il ponte crolla e si porta via un pilone: la monorotaia si blocca e {A} passa a piedi sulla rotaia."],
        ferito: ["La monorotaia supera il ponte crollato, ma frena così forte che {A} resta col torcicollo."],
        male: ["Il ponte crolla e salta la corrente: la monorotaia si ferma sul fiume e {A} aspetta dentro, all'asciutto."]
      },
      finale: ["Ultima fermata: uscita! Le porte della monorotaia si aprono e {A} scende sul parcheggio. ¦ In orario.",
        "La monorotaia arriva al capolinea oltre il muro del parco: {A} è fuori senza fare un passo."] },
    "Ruspa": { tag: "",
      recinti: {
        ok: ["Fuga generale: {A} alza la benna della ruspa come uno scudo e attraversa il piazzale, piano ma senza fermarsi.",
          "Il viale è pieno di transenne rovesciate: la ruspa le spinge di lato come briciole e {A} passa."],
        perde: ["Fuga! Un T-Rex si siede dentro la benna come in poltrona: la ruspa non va più e {A} scende."],
        ferito: ["Escono i dinosauri: la ruspa solleva un'aiuola intera e {A} parte con la terra nei capelli."]
      },
      ponte: {
        ok: ["Ponte crollato? La ruspa butta massi nel fiume finché c'è una strada, poi {A} ci passa sopra.",
          "Il ponte è nel fiume: la ruspa prende {A} nella benna, allunga il braccio e fa la consegna di là."],
        perde: ["La ruspa si fa una strada di massi sul fiume senza ponte, ma ci sprofonda: {A} finisce il giro a piedi."],
        ferito: ["La ruspa passa {A} oltre il fiume senza ponte con la benna e sbaglia mira: atterraggio nei cespugli."],
        male: ["Senza ponte, la ruspa solleva {A} su un isolotto e si spegne: si aspetta lì. ¦ Consegna a metà."]
      },
      finale: ["Il cancello dell'uscita è sommerso dai rami: la ruspa li toglie tutti e {A} passa. ¦ Permesso!",
        "Ultimi metri: la ruspa alza la benna con dentro {A} e la rovescia oltre il muro del parco."] },
    "Camper Fuoristrada": { tag: "",
      recinti: {
        ok: ["Fuga generale: {A} mette in moto il camper con dentro il divano, il frigo e i biscotti. ¦ Si fugge comodi.",
          "Tutti corrono, il camper no: passa robusto tra i dinosauri e {A} si fa un panino guidando."],
        perde: ["Tutti in fuga: uno stegosauro scambia il camper per la sua tana, ci entra di sedere e {A} esce davanti."],
        ferito: ["Il camper parte di corsa, il cassetto si apre: {A} finisce con un colapasta in testa."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} lega i materassini gonfiabili sotto il camper e passa il fiume galleggiando.",
          "Senza ponte, il camper monta le ruote da fango e guada: {A} intanto mette su il caffè."],
        perde: ["Il camper entra nel fiume senza ponte e diventa una casa galleggiante: {A} salta a riva e lo saluta."],
        ferito: ["Il guado riesce, ma nel camper vola di tutto: {A} arriva di là con la marmellata nei capelli."],
        male: ["Il camper si incaglia a metà fiume, ponte non ce n'è: {A} si mette in pigiama e aspetta."]
      },
      finale: ["Il camper passa il cancello dell'uscita con la tendina al vento: {A} è fuori e ha anche dormito.",
        "Con un colpo di clacson il camper arriva all'uscita: {A} parcheggia e offre biscotti ai soccorritori."] },
    "Gommone a Motore": { tag: "r",
      recinti: {
        ok: ["Recinti giù: {A} mette il gommone nel canale delle barchette e lascia i dinosauri sulla riva.",
          "Tutti corrono sul viale, {A} no: il gommone parte dal laghetto e fa il giro largo, tranquillo tranquillo."],
        perde: ["Fuga! Un raptor salta nel gommone per giocare, lo buca con le unghie e si sgonfia. {A} prosegue di corsa."],
        ferito: ["Suona l'allarme: il motore del gommone parte di colpo e {A} finisce a gambe all'aria tra i salvagenti."]
      },
      ponte: {
        ok: ["Il ponte è crollato? Per il gommone è un fiume come un altro: {A} dà gas e arriva di là in un soffio.",
          "Niente ponte: il gommone risale la corrente, trova la spiaggia più comoda e {A} sbarca senza fretta."],
        perde: ["Il gommone attraversa il fiume, ma sbatte su un pezzo di ponte e si sgonfia: {A} finisce a nuoto."],
        ferito: ["Il gommone corre sul fiume senza ponte, fa un salto su un'onda e {A} ingoia un moscerino."],
        male: ["Finisce la benzina in mezzo al fiume senza ponte: {A} galleggia in tondo aspettando i soccorsi."]
      },
      finale: ["Il fiume passa dietro l'uscita: il gommone si arena sul prato del parcheggio e {A} scende. ¦ Attracco.",
        "Il gommone scende la cascatella del cancello come uno scivolo e {A} è fuori, con tanto di foto."] },
    "Ambulanza a Trazione Integrale": { tag: "r",
      recinti: {
        ok: ["Escono i dinosauri: {A} accende la sirena dell'ambulanza e i dinosauri, educati, lasciano passare.",
          "Fuga dal piazzale: l'ambulanza ha quattro ruote motrici e {A} taglia per le collinette."],
        perde: ["Recinti giù: un T-Rex si innamora del lampeggiante, si porta via l'ambulanza e {A} scende al volo."],
        ferito: ["La sirena dell'ambulanza suona troppo forte: {A} parte tra i dinosauri con le orecchie che fischiano."]
      },
      ponte: {
        ok: ["Ponte crollato: l'ambulanza va sulle secche a sirena spiegata e {A} passa tra pesci spaventati.",
          "Ponte crollato: l'ambulanza scende nel guado a sirena accesa, i pesci si spostano e {A} passa. ¦ Precedenza."],
        perde: ["L'ambulanza prova a guadare dove era il ponte, l'acqua entra nel motore e {A} continua a piedi."],
        ferito: ["L'ambulanza salta il fiume senza ponte e {A} finisce con un cerotto gigante appiccicato in fronte."],
        male: ["L'ambulanza resta in bilico sul ponte rotto: {A} si mette sulla barella e aspetta i soccorsi veri."]
      },
      finale: ["L'ambulanza esce dal parco a sirena accesa: tutti fanno largo e {A} è la prima notizia.",
        "Ultimo rettilineo: l'ambulanza frena davanti all'uscita e {A} scende sventolando il biglietto. ¦ Sto bene."] },
    "Autopompa dei Pompieri": { tag: "r",
      recinti: {
        ok: ["Tutti in fuga: {A} suona la sirena dell'autopompa e i dinosauri, infastiditi, liberano la strada.",
          "Un T-Rex si mette di mezzo: l'autopompa gli fa la doccia, lui si gode il fresco e {A} passa."],
        perde: ["Salta la corrente: un collo lungo ha sete, si attacca al serbatoio dell'autopompa e non molla. {A} va a piedi."],
        ferito: ["Cancelli aperti: la pompa parte da sola mentre {A} sale: un getto in faccia e la riga nei capelli."]
      },
      ponte: {
        ok: ["Del ponte non resta niente: l'autopompa stende la scala sul fiume e {A} passa gattonando. ¦ Pompiere vero.",
          "Ponte crollato: l'autopompa allunga la scala fino all'albero di là, {A} scivola giù dal tronco."],
        perde: ["L'autopompa prova il guado dove c'era il ponte e sprofonda: {A} scende dalla scala e va a piedi."],
        ferito: ["Sulla scala tesa al posto del ponte, {A} guarda giù: arriva di là con le ginocchia di gelatina."],
        male: ["La scala si ferma a un metro dalla riva: {A} resta a metà sopra il fiume, in attesa dei pompieri veri."]
      },
      finale: ["L'autopompa arriva all'uscita a sirena spiegata: tutti fanno largo e {A} scende col casco in testa.",
        "Il cancello non si apre: {A} stende la scala dell'autopompa e scende nel parcheggio. ¦ Missione."] },
    "Auto da Rally": { tag: "r",
      recinti: {
        ok: ["Dinosauri sciolti: l'auto da rally fa un testacoda, schiva tre code e {A} ha già salutato il piazzale.",
          "Fuga! L'auto da rally accelera così forte che {A} lascia indietro pure i raptor."],
        perde: ["Suona l'allarme: un triceratopo sente rombare l'auto da rally, ci si sdraia sul cofano e {A} continua a piedi."],
        ferito: ["Partenza da rally in mezzo ai dinosauri: {A} si ritrova le guance tirate fino alle orecchie."]
      },
      ponte: {
        ok: ["Ponte crollato? {A} prende la strada di montagna e l'auto da rally la fa in metà tempo.",
          "Senza ponte, l'auto da rally trova un argine in discesa, decolla e {A} atterra sull'altra riva."],
        perde: ["L'auto da rally frena tardi davanti al ponte crollato: {A} salta fuori, lei finisce nel fiume."],
        ferito: ["Il giro largo per evitare il ponte rotto ha mille curve: {A} arriva verde dal mal d'auto."],
        male: ["L'auto da rally salta il ponte crollato e si ferma su un tetto: {A} resta lì a sventolare le mani."]
      },
      finale: ["L'auto da rally entra nell'uscita in derapata e si ferma dritta: {A} fa l'inchino. ¦ Record del parco.",
        "Bandiera a scacchi: era la tovaglia del bar all'uscita, e {A} ci passa sotto con l'auto da rally."] },
    "Teleferica dei Ranger": { tag: "",
      recinti: {
        ok: ["Fuga generale: {A} salta sul seggiolino della teleferica e passa sopra il T-Rex, che resta a bocca aperta.",
          "Sotto è il finimondo: la teleferica sale tranquilla e {A} saluta i raptor dall'alto. ¦ Ciao, ciao."],
        perde: ["Escono i dinosauri: un collo lungo si appende al cavo come a un'altalena, tutto si ferma e {A} scende."],
        ferito: ["La teleferica parte di strappo mentre i dinosauri caricano: {A} si trova con la frangia all'indietro."]
      },
      ponte: {
        ok: ["Il ponte è crollato, il cavo no: la teleferica porta {A} sopra il fiume con tanto di panorama.",
          "Niente ponte? La teleferica dei ranger passa alta sull'acqua e deposita {A} proprio sull'altra riva."],
        perde: ["Sopra il ponte crollato la teleferica si spezza: {A} atterra di là, il seggiolino finisce nel fiume."],
        ferito: ["La teleferica scavalca il ponte rotto a singhiozzo: {A} arriva di là col singhiozzo anche lui."],
        male: ["Teleferica ferma a metà del fiume, senza corrente: {A} si gode il panorama finché arrivano i ranger."]
      },
      finale: ["L'ultima stazione della teleferica è proprio sopra il parcheggio: {A} scende ed è fuori.",
        "La teleferica scende lenta oltre il muro del parco e {A} posa i piedi sull'asfalto. ¦ Si scende."] },
    "Cavallo da Corsa": { tag: "",
      recinti: {
        ok: ["Tutti in fuga: {A} salta in sella al cavallo da corsa, che credeva fosse il Gran Premio. Parte a razzo.",
          "I dinosauri escono: il cavallo scarta un triceratopo, salta una panchina e {A} si tiene forte."],
        perde: ["Un T-Rex starnutisce in mezzo al caos: il cavallo si spaventa e galoppa via. {A} se la fa a piedi."],
        ferito: ["Il cavallo parte di scatto tra i dinosauri e {A} cavalca al contrario per un bel pezzo."]
      },
      ponte: {
        ok: ["Ponte crollato: il cavallo prende la rincorsa e salta da una sponda all'altra con {A} in sella.",
          "Niente ponte: il cavallo salta di roccia in roccia e {A} si sente in un film di cavalieri."],
        perde: ["Davanti al ponte crollato il cavallo dice no: scrolla {A} sulla riva e torna alla stalla."],
        ferito: ["Il salto del fiume senza ponte riesce, ma {A} atterra sulla sella e cammina a gambe larghe."],
        male: ["Il cavallo salta il ponte rotto, poi si ferma su un'isoletta a brucare: {A} aspetta con lui."]
      },
      finale: ["Testa a testa fino al cancello: il cavallo vince di un muso e {A} è fuori dal parco. ¦ Zuccherino!",
        "Il cavallo da corsa sente l'applauso all'uscita e fa lo sprint: {A} taglia il traguardo in sella."] },
    "Furgone Portavalori": { tag: "",
      recinti: {
        ok: ["Recinti giù: {A} si chiude nel furgone portavalori e un raptor prova la combinazione a caso. Invano.",
          "Dinosauri in giro! Il portavalori parte a sportelli sigillati e {A} conta con calma le uscite."],
        perde: ["Nel caos un T-Rex prende il furgone per un salvadanaio, se lo porta via e {A} continua a piedi."],
        ferito: ["Suona l'allarme: lo sportello blindato si richiude sullo zaino di {A}: la merenda diventa una sfoglia."]
      },
      ponte: {
        ok: ["Ponte crollato: il portavalori pesa così tanto che il fiume non lo sposta: {A} guada senza sbandare.",
          "Niente ponte: il furgone è sigillato come una cassaforte, passa sott'acqua e {A} non prende una goccia."],
        perde: ["Il portavalori entra nel fiume senza ponte e affonda come un tesoro: {A} scappa dal portello."],
        ferito: ["Il furgone guada dove c'era il ponte, frena di botto e {A} si ritrova una moneta stampata in fronte."],
        male: ["Il portavalori si impantana in mezzo al fiume: la porta a tempo si apre domani. {A} aspetta dentro."]
      },
      finale: ["Il portavalori suona l'allarme davanti all'uscita: il guardiano spalanca tutto e {A} passa a testa alta.",
        "Il portavalori arriva all'uscita col suo carico più prezioso: {A} scende e firma la ricevuta."] },
    "Sfera Panoramica di Vetro": { tag: "",
      recinti: {
        ok: ["Recinti giù: {A} si chiude nella sfera di vetro e rotola tra le zampe. I dinosauri la guardano come una palla.",
          "Caos in piazza: la sfera panoramica rotola in discesa e {A} si gode il panorama a testa in giù."],
        perde: ["Suona l'allarme: uno stegosauro prende la sfera di vetro per il suo uovo e la cova. {A} sguscia fuori e va."],
        ferito: ["La sfera parte rotolando tra i dinosauri e a {A} gira la testa per mezz'ora."]
      },
      ponte: {
        ok: ["Ponte crollato: la sfera di vetro galleggia come una boa e {A} attraversa guardando i pesci sotto.",
          "Senza ponte, la sfera scende la sponda, rimbalza sull'acqua due volte e {A} si ritrova di là."],
        perde: ["Il ponte non c'è: la sfera rotola in acqua, sbatte su uno scoglio e si crepa. {A} esce e nuota a riva."],
        ferito: ["La sfera attraversa il fiume senza ponte girando su sé stessa: {A} arriva di là con la nausea."],
        male: ["Senza ponte, la corrente spinge la sfera in un gorgo lento: {A} gira in giostra fino ai soccorsi."]
      },
      finale: ["La sfera di vetro rotola fino all'uscita, sfonda la sbarra come un birillo e {A} saluta tutti.",
        "La sfera di vetro prende l'ultima discesa, fa tre giri di piazza e deposita {A} all'uscita. ¦ Altro giro?"] },
    "Locomotiva a Vapore": { tag: "r",
      recinti: {
        ok: ["Tutti in fuga: la locomotiva fischia, i dinosauri si tappano le orecchie e {A} parte sui binari.",
          "Caos sul piazzale: {A} butta carbone nella caldaia e la locomotiva se ne va con le sue rotaie."],
        perde: ["Salta la corrente: un triceratopo si sdraia sui binari per un pisolino, la locomotiva si ferma e {A} scende."],
        ferito: ["Cancelli aperti: la locomotiva sbuffa di colpo e {A} parte con una nuvola di fuliggine sulla faccia."]
      },
      ponte: {
        ok: ["Il ponte stradale è giù, ma quello del treno regge: la locomotiva lo passa fischiando con {A}.",
          "Niente ponte? La locomotiva prende il vecchio viadotto in mezzo alla giungla e {A} saluta il fiume."],
        perde: ["Il viadotto scricchiola: {A} salta giù in tempo e la locomotiva fa il bagno con un gran sbuffo."],
        ferito: ["La locomotiva corre sul viadotto al posto del ponte: {A} si sporge e perde il cappellino ricordo."],
        male: ["Anche i binari del viadotto sono rotti: la locomotiva si ferma a metà e {A} resta in cabina."]
      },
      finale: ["La locomotiva arriva al capolinea davanti all'uscita: {A} scende e fa fischiare il vapore.",
        "Ultimo binario: la locomotiva passa il cancello tra le nuvole di vapore e {A} appare come una star."] },
    "Elefante Addestrato": { tag: "",
      recinti: {
        ok: ["Tutti in fuga: l'elefante prende {A} con la proboscide, fa un giro in aria e via in groppa, barrendo.",
          "I dinosauri sono fuori: l'elefante apre le orecchie, fa il grosso e {A} passa senza fretta."],
        perde: ["Salta la corrente: l'elefante incontra un collo lungo, fanno amicizia e vanno a mangiare foglie. {A} scende."],
        ferito: ["Nel parapiglia l'elefante spruzza acqua per difendere {A}, che adesso gocciola come una spugna."]
      },
      ponte: {
        ok: ["Ponte crollato: l'elefante entra nel fiume, usa la proboscide come boccaglio e porta {A} in testa.",
          "Ponte crollato: l'elefante butta un albero sul fiume, {A} ci passa sopra e il bestione guada."],
        perde: ["Davanti al fiume senza ponte l'elefante si ferma a fare il bagno e non esce più: {A} guada a piedi."],
        ferito: ["L'elefante attraversa il fiume al posto del ponte, ma fa un tuffo: {A} esce con le alghe in testa."],
        male: ["Senza ponte, l'elefante si ferma a metà fiume per una siesta: {A} aspetta in groppa. ¦ Comodo."]
      },
      finale: ["L'elefante arriva al cancello, lo solleva con la proboscide e {A} passa sotto come in un circo.",
        "Con un barrito che sveglia il parco intero, l'elefante porta {A} fino al parcheggio."] },
    "Robot Trasportatore": { tag: "",
      recinti: {
        ok: ["Dinosauri nel piazzale: il robot si carica {A} sulla schiena e spiega ai raptor che ha un appuntamento.",
          "Fuga generale! Il robot trasportatore calcola il percorso senza code e {A} non fa neanche un passo."],
        perde: ["Fuga generale: un raptor schiaccia il tasto rosso del robot, che si spegne di colpo. {A} continua a piedi."],
        ferito: ["Escono i dinosauri: il robot crede che {A} sia un pacco e gli attacca un'etichetta «FRAGILE» in fronte."]
      },
      ponte: {
        ok: ["Niente ponte: il robot allunga le gambe come trampoli, entra nel fiume e {A} non si bagna.",
          "Ponte crollato: il robot misura il fiume, salta con due molle segrete e posa {A} dall'altra parte."],
        perde: ["Niente ponte: il robot sbaglia i calcoli di un metro e finisce a mollo. {A} nuota fino a riva e va avanti."],
        ferito: ["Ponte crollato: il robot porta {A} di là a testa in giù e all'arrivo gira tutto il mondo."],
        male: ["Sul fiume senza ponte il robot va in aggiornamento al 3%: {A} resta in braccio ad aspettare."]
      },
      finale: ["Il robot arriva all'uscita con la batteria al massimo: consegna {A} al parcheggio e chiede cinque stelle.",
        "Il cancello chiede un codice: il robot lo sa e {A} passa senza muovere un dito."] },
    "Bus Safari con le Sbarre ai Finestrini": { tag: "",
      recinti: {
        ok: ["Cancelli aperti: {A} chiude le porte del bus safari e i dinosauri guardano dentro, da fuori. ¦ Zoo al contrario.",
          "Fuga generale: il bus safari passa piano con le sbarre chiuse e {A} fa foto dal finestrino."],
        perde: ["Fuga generale: un triceratopo si gratta il corno sulle sbarre e ribalta il bus. {A} esce dal tettuccio."],
        ferito: ["Il bus safari parte di botto tra i dinosauri e {A} resta col naso stampato tra due sbarre."]
      },
      ponte: {
        ok: ["Ponte crollato: il bus safari fa il giro dalla diga, piano ma sicuro, e {A} intanto conta le papere.",
          "Senza ponte, il bus trova il guado, l'acqua arriva alle sbarre e {A} saluta le trote dal finestrino."],
        perde: ["Sul fiume senza ponte il bus safari si incastra nei massi: {A} esce dal tettuccio e lo lascia."],
        ferito: ["Il giro lungo per il ponte rotto passa su mille buche: {A} scende dal bus con la voce tremante."],
        male: ["Il bus si ferma nel fiume, ponte non c'è: {A} resta dentro, al riparo dietro le sbarre, ad aspettare."]
      },
      finale: ["Il bus safari arriva all'uscita col biglietto in vista: {A} scende e chiede il rimborso.",
        "Ultima curva: il bus entra nel parcheggio con un dinosauro che lo saluta e {A} è fuori."] },
    "Triceratopo da Sella": { tag: "r",
      recinti: {
        ok: ["Recinti giù: {A} salta in groppa al triceratopo, che saluta i parenti e parte dalla parte giusta.",
          "Un T-Rex si mette di mezzo: il triceratopo abbassa i corni, lui si ricorda un impegno e {A} passa."],
        perde: ["Fuga! Il triceratopo da sella riconosce la mamma tra i dinosauri e la segue: {A} scende."],
        ferito: ["Suona l'allarme: il triceratopo starnutisce mentre parte e sulla testa di {A} piovono foglie masticate."]
      },
      ponte: {
        ok: ["Ponte sparito: il triceratopo dà una cornata a un albero, che cade sul fiume, e {A} ci passa sopra.",
          "Il ponte è giù: il triceratopo entra nel fiume come un sottomarino coi corni, {A} sta sul collare."],
        perde: ["Il triceratopo arriva al fiume senza ponte, fiuta le ninfee e si ferma a brucare: {A} nuota."],
        ferito: ["Il triceratopo guada dove c'era il ponte e si scrolla alla fine: {A} fa un volo nel muschio."],
        male: ["Senza ponte, il triceratopo decide di fare il bagno fino a sera: {A} aspetta in groppa."]
      },
      finale: ["Il triceratopo arriva all'uscita, il guardiano urla, poi vede {A} che saluta e apre. ¦ È con me.",
        "Il triceratopo appoggia il muso al cancello, lo apre come una porta e {A} è fuori dal parco."] },
    "Autogrù": { tag: "",
      recinti: {
        ok: ["Escono i dinosauri: l'autogrù alza {A} in cabina, alta come un palazzo, e passa sopra la mischia. ¦ Con calma.",
          "Dinosauri dappertutto: l'autogrù solleva il chiosco che blocca la strada e {A} passa. ¦ Poi lo rimette."],
        perde: ["Recinti giù: un collo lungo gioca appeso al braccio dell'autogrù e la piega. {A} va via a piedi."],
        ferito: ["Nel trambusto il gancio dell'autogrù prende {A} per la felpa e lo fa dondolare un po'."]
      },
      ponte: {
        ok: ["Ponte crollato: l'autogrù solleva un tronco, lo posa di traverso sul fiume e {A} ci passa sopra.",
          "Ponte crollato: l'autogrù allunga il braccio sul fiume e con un giro preciso posa {A} sull'altra riva."],
        perde: ["L'autogrù allunga il braccio oltre il ponte rotto e si ribalta nel fiume: {A} arriva di là a nuoto."],
        ferito: ["Il gancio della gru porta {A} di là, ma prima lo tiene a testa in giù: cadono tutte le monetine."],
        male: ["Il braccio della gru si ferma sopra il fiume, senza ponte sotto: {A} dondola in cabina fino ai soccorsi."]
      },
      finale: ["L'uscita ha il cancello chiuso: l'autogrù lo solleva come un coperchio e {A} è fuori.",
        "Col braccio teso l'autogrù posa {A} direttamente nel parcheggio, di là dal muro. ¦ Consegnato."] },
    "Pick-up coi Fari Giganti": { tag: "",
      recinti: {
        ok: ["Tutti in fuga: {A} accende i fari del pick-up e i raptor, abbagliati, si coprono gli occhi.",
          "La corrente è saltata e tutto è buio: i fari del pick-up sono un sole e {A} trova il viale al volo."],
        perde: ["Fuga! Uno stegosauro si mette davanti ai fari del pick-up per abbronzarsi e non si sposta. {A} scende."],
        ferito: ["Salta la corrente: i fari del pick-up si riflettono su una vetrina e {A} vede pallini per un'ora."]
      },
      ponte: {
        ok: ["Ponte crollato: i fari illuminano le pietre sotto il pelo dell'acqua e {A} guada col pick-up.",
          "Niente ponte: coi fari puntati {A} vede da lontano un guado sicuro che nessuno conosceva."],
        perde: ["Il pick-up tenta il fiume dove c'era il ponte: i fari vanno sott'acqua e il resto pure. {A} nuota."],
        ferito: ["Il guado riesce, ma i fari attirano mille moscerini: {A} arriva di là con la barba di insetti."],
        male: ["Il pick-up si ferma in mezzo al fiume senza ponte: {A} fa segnali coi fari e aspetta i soccorsi."]
      },
      finale: ["L'uscita è nascosta nel buio: i fari del pick-up trovano il cartello e {A} ci passa sotto.",
        "I fari del pick-up illuminano l'uscita a giorno: partono le sirene, si apre tutto e {A} sfila fuori."] },
    "Bici Elettrica da Montagna": { tag: "",
      recinti: {
        ok: ["Suona l'allarme: {A} mette il turbo alla bici elettrica e sfila senza un rumore sotto il naso del T-Rex.",
          "Il parco è in fuga: la bici sale la collinetta senza fatica e {A} guarda la confusione dall'alto."],
        perde: ["Tutti in fuga: un raptor curioso si siede sul portapacchi della bici e non scende più. {A} prosegue di corsa."],
        ferito: ["La bici elettrica scatta in mezzo ai dinosauri e la catena si mangia un calzino di {A}."]
      },
      ponte: {
        ok: ["Ponte crollato: rimane un tronco solo, e la bici elettrica ci passa in equilibrio con {A} sopra.",
          "Senza ponte, {A} dà la spinta al massimo, salta da un masso piatto e atterra di là in bici."],
        perde: ["Il ponte non c'è: la bici finisce in acqua, la batteria fa bolle e {A} attraversa a nuoto."],
        ferito: ["La bici passa il tronco al posto del ponte, ma trema tutta: a {A} restano le mani che vibrano."],
        male: ["La bici salta il ponte crollato e la batteria si spegne sull'isoletta: {A} aspetta lì i soccorsi."]
      },
      finale: ["L'uscita è in salita: la bici elettrica la fa come fosse in piano e {A} passa suonando il campanello.",
        "Ultima tacca di batteria: la bici arriva al cancello, si spegne e {A} è dentro il parcheggio."] },
    "Motoscafo Turbo": { tag: "r",
      recinti: {
        ok: ["Cancelli aperti: il motoscafo turbo schizza dal laghetto e {A} fa la doccia a tre raptor di passaggio.",
          "Fuga generale! Il motoscafo imbocca il canale delle barchette e {A} sorpassa la folla a manetta spalancata."],
        perde: ["Dinosauri nel piazzale: un T-Rex si siede nel motoscafo come in una vaschetta e lo schiaccia. {A} va a piedi."],
        ferito: ["Fuga generale: il turbo parte di botto e {A} si ritrova col ciuffo sparato all'indietro."]
      },
      ponte: {
        ok: ["Il ponte è nel fiume: il motoscafo ci gira intorno a tutta velocità e {A} saluta le assi.",
          "Ponte crollato? Il motoscafo infila il turbo, taglia il fiume in tre secondi: {A} non fa in tempo a bagnarsi."],
        perde: ["Il motoscafo centra un pezzo del ponte crollato e va a fondo col turbo acceso: {A} nuota."],
        ferito: ["Il motoscafo attraversa il fiume senza ponte in curva stretta: {A} beve un bel sorso di schiuma."],
        male: ["Il motoscafo si arena su una secca senza ponte: {A} resta lì col turbo che fa solo schiuma."]
      },
      finale: ["Il motoscafo scende il fiume fino al parcheggio e salta sul prato: {A} è fuori. ¦ Atterrato.",
        "A tutta turbo verso il cancello: il motoscafo vola sul canale dell'uscita con {A} a braccia alzate."] },
    "Sidecar della Polizia": { tag: "",
      recinti: {
        ok: ["Salta la corrente: {A} parte col sidecar della polizia e un raptor, per abitudine, si ferma allo stop.",
          "Fuga dal piazzale: lo zaino sta nel carrozzino, le mani sul manubrio, e {A} fila col sidecar."],
        perde: ["Fuga generale: un triceratopo infila il muso nel carrozzino, resta incastrato e {A} lascia lì il sidecar."],
        ferito: ["Il sidecar parte di scatto tra i dinosauri: {A} finisce nel carrozzino a gambe in aria."]
      },
      ponte: {
        ok: ["Ponte crollato, restano due assi: il sidecar ci mette una ruota per asse e {A} passa da equilibrista.",
          "Senza ponte, {A} stacca il carrozzino, lo usa come barca e traina la moto dietro. ¦ Due in uno."],
        perde: ["Il sidecar prova a passare sul ponte rotto: il carrozzino casca, porta giù tutto e {A} va a piedi."],
        ferito: ["Il sidecar salta il buco del ponte: {A} atterra con il casco di traverso davanti agli occhi."],
        male: ["Il sidecar resta incastrato tra due pezzi di ponte: {A} si siede nel carrozzino e aspetta."]
      },
      finale: ["Il sidecar arriva all'uscita a sirena spenta e la sbarra si alza per rispetto: {A} è fuori.",
        "Con un'impennata del carrozzino il sidecar entra nel parcheggio e {A} fa il saluto. ¦ Agli ordini!"] },
    "Elicottero dei Soccorsi": { tag: "r",
      recinti: {
        ok: ["I recinti saltano: l'elicottero cala la scaletta e {A} sale mentre un T-Rex salta a vuoto.",
          "Dinosauri fuori! L'elicottero tira su {A} col verricello, e pure la maglietta ricordo caduta. ¦ Servizio."],
        perde: ["Un collo lungo si mette al fresco sotto le pale e l'elicottero non osa decollare: {A} corre."],
        ferito: ["Via dal piazzale sotto le pale: il vento sbatte uno zaino sulla nuca di {A}."]
      },
      ponte: {
        ok: ["Del ponte nemmeno l'ombra? L'elicottero se ne ride e {A} passa il fiume mangiando un cracker.",
          "Sotto ci sono solo pezzi di ponte: {A} ciondola dall'elicottero e raccoglie al volo un cappello che galleggia."],
        perde: ["A metà del fiume l'elicottero resta senza carburante: scende sul greto e {A} lo lascia lì."],
        ferito: ["Niente ponte, si vola: l'elicottero fa tre giri stretti e {A} scende che cammina di sbieco."],
        male: ["Ponte crollato e nebbia sul fiume: l'elicottero posa {A} su una roccia piatta e ripassa domattina."]
      },
      finale: ["L'elicottero scavalca il muro e posa {A} proprio sul tetto dell'autobus di ritorno. ¦ Coincidenza.",
        "Il cancello non si apre? L'elicottero se ne infischia: {A} passa sopra dal cielo e atterra al parcheggio."] },
    "Sottomarino Tascabile": { tag: "",
      recinti: {
        ok: ["Saltano i recinti: {A} si immerge nel laghetto col sottomarino e i raptor restano a fissare le bolle.",
          "Un T-Rex lecca il periscopio come un lecca-lecca: {A}, sott'acqua, se la svigna senza fretta."],
        perde: ["Un collo lungo si beve tutto il laghetto: il sottomarino resta sul secco e {A} va via. ¦ A piedi."],
        ferito: ["Fuga sott'acqua: il portello era aperto di uno spiraglio e {A} arriva con le orecchie piene."]
      },
      ponte: {
        ok: ["Il ponte è crollato? Il sottomarino ci passa sotto e {A} vede il mondo dei pesci dall'oblò.",
          "Sotto il ponte caduto un coccodrillo fa da guida: il sottomarino lo segue con {A} fino a riva."],
        perde: ["Il fiume è pieno di sassi: il sottomarino si ammacca e affonda, {A} raggiunge la riva a bracciate."],
        ferito: ["Passando il fiume il sottomarino fa una capriola e {A} si ritrova il naso schiacciato sull'oblò."],
        male: ["L'elica si ferma sotto il ponte caduto: {A} passa la serata a guardare i pesci. ¦ Canale unico."]
      },
      finale: ["Il canale del parco passa sotto il muro: il sottomarino riemerge nel parcheggio e {A} apre il portello.",
        "Il sottomarino spunta nella fontana dell'uscita con un gran «blub»: {A} sbarca. ¦ Fine immersione."] },
    "Camion dei Dinosauri": { tag: "",
      recinti: {
        ok: ["Recinti giù: i dinosauri riconoscono il camion della pappa, si mettono in fila educati e {A} parte.",
          "Tutti fuori! Un cucciolo si è perso e piange: {A} gli apre il camion e la mamma, grata, sgombra la strada."],
        perde: ["Uno stegosauro riconosce il suo vecchio camion, sale nel cassone e non scende più: {A} va senza."],
        ferito: ["Si scappa! Il camion dei dinosauri sa di stalla così forte che a {A} viene il naso tappato."]
      },
      ponte: {
        ok: ["Il fiume si è mangiato il ponte: un collo lungo fiuta il camion della pappa e fa da passerella a {A}.",
          "Guado obbligato: il camion è fatto per pesi enormi, affonda le ruote e porta {A} dall'altra parte."],
        perde: ["Il camion entra nel fiume e un triceratopo lo adotta come scoglio da bagno: {A} sbarca a nuoto."],
        ferito: ["Il camion guada il fiume, il fieno vola e {A} ci starnuta dentro per tutta la riva."],
        male: ["Il camion si ferma a metà guado: {A} si chiude nella gabbia e sta comodamente lì. ¦ Turno di riposo."]
      },
      finale: ["Il guardiano vede il camion dei dinosauri, pensa a un rientro e apre tutto: {A} saluta e se ne va.",
        "Il camion dei dinosauri spinge il cancello col muso, come ha visto fare: {A} saluta il parco."] },
    "Rover Lunare": { tag: "",
      recinti: {
        ok: ["Un branco di raptor circonda il rover: {A} fa girare le antenne e loro restano incantati.",
          "Il viale è pieno di buche: il rover lunare le salta come senza gravità e {A} rimbalza fino in fondo."],
        perde: ["Uno pterodattilo scambia l'antenna per un verme e si porta via il rover: {A} salta giù in tempo."],
        ferito: ["Il rover salta a gravità lunare e {A} atterra con un bozzo sulla zucca a forma di cratere."]
      },
      ponte: {
        ok: ["Al fiume senza ponte il rover fa un salto lento da astronauta e posa {A} sull'altra riva.",
          "Il rover raccoglie sassi col braccio, fa una fila di pietre nel fiume e {A} ci cammina sopra."],
        perde: ["Il rover conosce solo crateri asciutti: entra nel fiume, va a fondo e {A} nuota fino a riva."],
        ferito: ["Il guado solleva fango e sassolini: {A} ne esce con un occhio che lacrima."],
        male: ["Il rover resta su un isolotto e manda un segnale alla base: {A} aspetta lì i soccorsi."]
      },
      finale: ["Il rover lunare esce con una gran piroetta, pianta una bandierina e {A} saluta il parcheggio.",
        "Un piccolo passo per il rover, un grande salto per {A}, che si lascia il cancello alle spalle."] },
    "Treno Blindato": { tag: "",
      recinti: {
        ok: ["Suona la sirena: {A} chiude i portelloni del treno blindato e un T-Rex fa toc toc senza risposta.",
          "Il piazzale si riempie di bestioni: il treno parte e {A} intanto pranza nel vagone ristorante."],
        perde: ["Un triceratopo si addormenta sui binari davanti al treno blindato: {A} scende e se la fa a piedi."],
        ferito: ["Partenza d'emergenza: il treno dà uno strattone e a {A} resta la maniglia stampata sulla guancia."]
      },
      ponte: {
        ok: ["Al fiume il ponte stradale non c'è, ma il treno ha il suo di ferro: {A} passa senza un brivido.",
          "Ponte a pezzi? Il treno blindato passa sotto il fiume in galleria e {A} fa ciao ai pesci."],
        perde: ["Il ponte di ferro cede sotto il treno blindato: {A} salta di là dall'ultimo vagone."],
        ferito: ["Niente ponte, il treno va in galleria: {A} si alza per guardare fuori e ne esce con un bernoccolo."],
        male: ["Davanti al ponte sparito il treno inchioda: {A} sigilla il vagone e apre le patatine. ¦ Si aspetta."]
      },
      finale: ["Il capolinea è oltre il muro: il treno blindato fischia, apre le porte e {A} scende già fuori dal parco.",
        "Il treno blindato entra nella stazione dell'uscita senza un graffio: {A} timbra il biglietto e saluta."] },
    "Fuoristrada a Sei Ruote": { tag: "",
      recinti: {
        ok: ["Fontana in mezzo? Il fuoristrada ha sei ruote e la scavalca: {A} non rallenta nemmeno.",
          "Un cucciolo si siede sul tetto del fuoristrada, la mamma fa la scorta e {A} esce in corteo."],
        perde: ["Un triceratopo si gratta contro due ruote alla volta e le stacca tutte: {A} lo ringrazia poco."],
        ferito: ["Scappando sulle radici: sei ruote, sei sobbalzi a volta, e {A} batte i denti."]
      },
      ponte: {
        ok: ["Sul fiume senza ponte il fuoristrada mette due ruote sul tronco e quattro nel fango: {A} è di là.",
          "La diga dei castori diventa una strada: il fuoristrada la scavalca con {A}, loro nemmeno lo notano."],
        perde: ["Il fuoristrada pianta tutte le ruote nel fango del guado, e tutte restano lì: {A} scende a nuoto."],
        ferito: ["{A} si sporge a guardare il guado e uno spruzzo nell'occhio fa lacrimare a fontana."],
        male: ["Il fuoristrada si pianta in mezzo al fiume come un ragno e {A} sta sul cofano ad aspettare."]
      },
      finale: ["Cancello chiuso? Il fuoristrada lo scala come un sasso di montagna e {A} sbuca dall'altra parte.",
        "Con sei ruote e il clacson a tutta, il fuoristrada passa la sbarra e {A} saluta il parco."] },
    "Moto d'Acqua": { tag: "r",
      recinti: {
        ok: ["Va via la corrente: {A} accende la moto d'acqua nel canale e schizza il muso a un T-Rex.",
          "Tutti corrono a piedi, {A} no: la moto d'acqua sfreccia nel laghetto e i raptor non vogliono bagnarsi."],
        perde: ["Un collo lungo scambia il canale per una tisana e se lo beve: la moto resta a secco, {A} la saluta."],
        ferito: ["Al via la moto d'acqua impenna: {A} picchia il mento sul manubrio e scappa con un bel bozzo."]
      },
      ponte: {
        ok: ["Il ponte galleggia a pezzi: la moto salta le assi una a una e {A} fa pure l'inchino.",
          "Dove c'era il ponte la moto d'acqua fila dritta, con un papero in scia, e {A} è già sull'altra riva."],
        perde: ["La moto salta il ponte rotto, urta un pilone e va giù: {A} arriva a riva con due bracciate."],
        ferito: ["A manetta sul fiume senza ponte, {A} arriva sull'altra riva con un orecchio tappato."],
        male: ["La corrente porta la moto dietro una cascata, lontano dal ponte: {A} si gode la doccia fino a domani."]
      },
      finale: ["Il canale sbuca proprio dietro l'uscita: la moto d'acqua salta sul prato e {A} è fuori. ¦ Tuffo!",
        "La moto d'acqua passa sotto la grata del canale con uno spruzzo: {A} si lascia il parco alle spalle."] },
    "Dirigibile": { tag: "",
      recinti: {
        ok: ["Saltano i recinti: {A} sale sul dirigibile e sventola il fazzoletto ai raptor mentre si alza.",
          "L'ombra del dirigibile spaventa il T-Rex, che si infila nel bar: {A} decolla senza fretta."],
        perde: ["Uno pterodattilo buca il dirigibile col becco, quello fischia via e {A} si ritrova a terra."],
        ferito: ["Il dirigibile perde un filo di gas e {A} parla con la vocina per un quarto d'ora."]
      },
      ponte: {
        ok: ["Il ponte non c'è, pazienza: il dirigibile passa sopra piano piano e {A} si fa un pisolino.",
          "Del ponte resta un moncone: il dirigibile ci cala una corda e {A} attraversa dondolando."],
        perde: ["Il dirigibile si impiglia in un albero sul fiume e si sgonfia: {A} finisce il viaggio a bracciate."],
        ferito: ["Il dirigibile dondola sul fiume come una culla impazzita: {A} scende con lo stomaco sottosopra."],
        male: ["Il vento lo tiene fermo sopra il ponte rotto: {A} si gode il panorama finché passa un aiuto."]
      },
      finale: ["Il dirigibile si posa sul parcheggio proprio sulle strisce: {A} scende. ¦ Multa evitata.",
        "Il dirigibile oltrepassa il muro, fa un giro di saluto e {A} sbarca sul tetto dell'autogrill."] },
    "Escavatore": { tag: "r",
      recinti: {
        ok: ["Raptor alle calcagna: l'escavatore scava un fosso dietro {A} e loro si fermano sul bordo.",
          "Un uovo rotola sul viale: {A} lo prende con la benna e la mamma T-Rex fa strada all'escavatore."],
        perde: ["Un T-Rex sfida il braccio dell'escavatore a braccio di ferro, non molla più e {A} scende."],
        ferito: ["La cabina dell'escavatore gira su sé stessa: {A} scappa con un capogiro a sei corsie."]
      },
      ponte: {
        ok: ["Il ponte è in pezzi sul fondo: l'escavatore ripesca le travi, le mette in fila e {A} passa.",
          "Fiume in piena e niente ponte: l'escavatore allunga il braccio di là e si tira dietro {A}."],
        perde: ["La riva accanto al ponte frana e l'escavatore scivola in acqua: {A} salta di là dal braccio."],
        ferito: ["{A} attraversa sul braccio dell'escavatore e scivola sul grasso: botta al sedere."],
        male: ["L'escavatore scava un passaggio nel fiume, sprofonda in una buca e {A} resta in cabina. ¦ Comodo."]
      },
      finale: ["Il cancello è inchiodato: l'escavatore solleva il prato accanto e {A} sbuca dall'altra parte.",
        "L'escavatore arriva al muro del parco, abbassa la benna come un ascensore e {A} scende di là."] },
    "Gallimimo da Corsa": { tag: "",
      recinti: {
        ok: ["Un T-Rex sbuca dal chiosco: {A} salta sul gallimimo e lui fa in tempo a vedere solo polvere. ¦ Ciao.",
          "Il gallimimo fa un verso buffo, i raptor scoppiano a ridere e {A} sfreccia via."],
        perde: ["Il gallimimo incontra i cugini e si mette a fare a gara con loro: {A} scende e va a piedi."],
        ferito: ["Al galoppo sul collo del gallimimo, {A} resta con le braccia a forma di cerchio."]
      },
      ponte: {
        ok: ["Davanti al fiume il gallimimo prende una rincorsa lunghissima e scarica {A} sull'altra riva.",
          "Il gallimimo corre così svelto sulle ninfee che nessuna affonda: {A} non si bagna."],
        perde: ["Il gallimimo si specchia nel fiume, ci scivola dentro e se ne va: {A} raggiunge la riva."],
        ferito: ["Il gallimimo scrolla le zampe nel guado e una sassata di fango centra il naso di {A}."],
        male: ["Il gallimimo guarda il fiume, decide di no e si accuccia: {A} aspetta con lui sulla riva."]
      },
      finale: ["Fotofinish al cancello: il gallimimo allunga il collo, vince e {A} è fuori dal parco.",
        "Il gallimimo sente odore di popcorn al parcheggio, scatta e {A} si ritrova fuori in un lampo."] },
    "Autobus a Energia Solare": { tag: "",
      recinti: {
        ok: ["Cancelli spalancati: l'autobus solare parte senza rumore e {A} passa dietro un T-Rex ignaro.",
          "Fuga generale! I pannelli fanno da specchio, il T-Rex si vede riflesso, si saluta e {A} fila via."],
        perde: ["Nel parapiglia uno pterodattilo si stende sui pannelli a prendere il sole: l'autobus si ferma e {A} scende."],
        ferito: ["Fuga sotto il sole: l'autobus ha la vetrata sul tetto e {A} arriva color aragosta."]
      },
      ponte: {
        ok: ["Sul fiume non c'è ponte: l'autobus aspetta il sole pieno, prende lo slancio e {A} fa il guado.",
          "Al guado una mandria blocca la riva: l'autobus la abbaglia coi pannelli e {A} attraversa."],
        perde: ["Nel bel mezzo del guado una nuvola copre il sole: l'autobus si spegne e {A} lo lascia a mollo."],
        ferito: ["Il giro lungo al posto del ponte è tutto al sole: {A} ne esce con il segno degli occhiali sul viso."],
        male: ["Ponte crollato e sole tramontato: l'autobus solare si addormenta e {A} fa lo stesso, fino a domattina."]
      },
      finale: ["L'autobus solare arriva al cancello con l'ultimo raggio: le porte si aprono e {A} è fuori. ¦ Zero benzina.",
        "In silenzio assoluto l'autobus solare sfila sotto il naso dei dinosauri addormentati: {A} ce l'ha fatta."] },
    "Funivia Panoramica": { tag: "",
      recinti: {
        ok: ["La cabina della funivia chiude le porte in faccia a un T-Rex e sale: {A} gli fa ciao.",
          "Il piazzale è nel caos, la funivia lo sorvola: {A} indica ai soccorritori dove stanno gli altri."],
        perde: ["Uno stegosauro si gratta al pilone, la funivia si blocca e {A} scende a piedi dalla scaletta."],
        ferito: ["La cabina della funivia oscilla in piena fuga e {A} ne esce camminando di traverso."]
      },
      ponte: {
        ok: ["Il ponte non c'è più: dalla funivia {A} guarda il buco e finisce la sua granita.",
          "La funivia scivola sul cavo sopra il fiume e {A} saluta i pescatori dal finestrino."],
        perde: ["Salta un cavo, la cabina scende piano in acqua e {A} esce nuotando."],
        ferito: ["La porta della cabina non chiude: sopra il fiume {A} si becca un brivido che dura fino a sera."],
        male: ["Manca la corrente sopra il fiume: {A} resta in cabina con la vista più bella di tutto il parco."]
      },
      finale: ["L'ultima stazione è fuori dal parco: si aprono le porte e {A} è già quasi a casa.",
        "La funivia si affaccia sul parcheggio e il cavo si abbassa: {A} salta giù tra gli applausi."] },
    "Mulo di Montagna": { tag: "",
      recinti: {
        ok: ["Tutti imbottigliati, il mulo no: prende il sentiero da capre e {A} saluta la coda.",
          "Tutti urlano, il mulo no: ragliando piano tranquillizza {A} e lo porta via al passo."],
        perde: ["Il mulo scopre una cassetta di carote nel chiosco, si pianta lì e {A} continua senza."],
        ferito: ["Fuga sul mulo senza sella: {A} scende dal piazzale camminando come un cowboy."]
      },
      ponte: {
        ok: ["Il mulo annusa il fiume, trova il guado dei nonni e {A} passa con le scarpe asciutte.",
          "Sul fiume c'è solo un tronco stretto: il mulo ci cammina come fosse un viale, e {A} trattiene il fiato."],
        perde: ["Il mulo guarda l'acqua dove c'era il ponte, guarda {A}, e se ne torna per la sua strada."],
        ferito: ["Dopo il guado il mulo si scrolla e una codata schiaffeggia {A}: guancia rossa come un pomodoro."],
        male: ["Senza ponte il mulo si ferma su un isolotto d'erba fresca: non si muove, e {A} nemmeno. ¦ Decide lui."]
      },
      finale: ["Odore di fieno oltre il cancello: il mulo parte al galoppo e {A} vola fuori dal parco.",
        "Piano piano, sasso dopo sasso, il mulo porta {A} fino all'uscita e si fa dare una carota dal guardiano."] },
    "Motoslitta con le Ruote": { tag: "",
      recinti: {
        ok: ["Le gabbie si aprono in pieno agosto: {A} parte in motoslitta e il T-Rex non capisce cosa vede.",
          "Fuga! La motoslitta ha gli scaldamani: un cucciolo di raptor ci si scalda e il branco lascia passare {A}."],
        perde: ["Un triceratopo si siede sulla motoslitta credendola un cuscino: {A} si alza e la lascia."],
        ferito: ["La motoslitta ha il riscaldamento bloccato al massimo: {A} scappa e arriva con la faccia color aragosta."]
      },
      ponte: {
        ok: ["Il ponte non c'è: la motoslitta corre così forte che pattina sull'acqua e {A} non si bagna.",
          "Fiume senza ponte? Il dosso di fango fa da trampolino e la motoslitta scarica {A} dall'altra parte."],
        perde: ["La motoslitta tenta il volo sul fiume, si ferma a metà e va giù: {A} riemerge sputando."],
        ferito: ["La motoslitta salta il buco del ponte: all'atterraggio {A} prende una bella botta al sedere."],
        male: ["La motoslitta si insabbia in mezzo al fiume: {A} fa i castelli di sabbia finché arrivano i soccorsi."]
      },
      finale: ["La motoslitta sbanda sul prato bagnato, scivola sotto il cancello e {A} è fuori. ¦ Altro che ferragosto.",
        "A tutto gas sull'ultimo rettilineo, la motoslitta fa volare i cappelli e {A} è già al parcheggio."] },
    "Auto Volante di Prova": { tag: "",
      recinti: {
        ok: ["L'auto volante si alza di mezzo metro e un morso di T-Rex schiocca a vuoto sotto {A}.",
          "L'auto di prova sputa scintille, il T-Rex arretra stupito e {A} parte fluttuando."],
        perde: ["Fuga: l'auto di prova decolla da sola e a {A} non resta che farle ciao con la mano."],
        ferito: ["L'auto si blocca a mezz'aria di colpo e {A} batte la zucca sul tettuccio: bernoccolo."]
      },
      ponte: {
        ok: ["Fiume senza ponte? L'auto volante trova il suo mestiere: {A} decolla e atterra dall'altra parte.",
          "L'auto saltella sull'acqua come un grillo e {A} arriva a balzi senza bagnarsi."],
        perde: ["A metà del fiume il prototipo si spegne, l'auto va giù e {A} si salva a bracciate."],
        ferito: ["L'atterraggio dopo il fiume è brusco: {A} batte tutte e due le ginocchia sul volante."],
        male: ["L'auto resta sospesa a mezz'aria sul fiume: {A} chiama i soccorsi con la radio."]
      },
      finale: ["L'auto volante supera il muro del parco al primo vero collaudo: {A} atterra e firma il verbale.",
        "Cancello sbarrato? L'auto di prova lo scavalca e {A} posa le gomme nel parcheggio."] },
    "Trasporto Truppe": { tag: "",
      recinti: {
        ok: ["Il piazzale è impazzito: {A} salta sul trasporto truppe mentre il T-Rex inciampa in un cartello.",
          "Nel trasporto truppe c'è un posto per un cucciolo smarrito: {A} lo riporta alla mamma, che ringrazia."],
        perde: ["Un collo lungo infila la testa nel trasporto truppe e si appisola: {A} sguscia dal retro."],
        ferito: ["Via! Il trasporto truppe ha le panche di ferro e {A} arriva col sedere quadrato."]
      },
      ponte: {
        ok: ["Ponte crollato? Il verricello si aggancia a una quercia e il trasporto truppe si tira di là con {A}.",
          "Il trasporto truppe guada il fiume a sportelli chiusi e {A} guarda i pesci dal finestrino."],
        perde: ["Il trasporto truppe prova il guado e diventa un'isola nuova: {A} si tuffa e raggiunge la riva."],
        ferito: ["Passando sui sassi il trasporto truppe fa un salto e {A} si ritrova un bernoccolo sulla nuca."],
        male: ["Il trasporto si impantana in mezzo al fiume: {A} chiude il portello e dorme fino ai soccorsi."]
      },
      finale: ["Il guardiano vede il trasporto truppe, scatta sull'attenti e alza la sbarra: {A} è fuori.",
        "Il trasporto truppe arriva al cancello a sirena spenta, apre la rampa e {A} sbarca al parcheggio. ¦ Riposo."] },
    "Macchinina da Golf": { tag: "",
      recinti: {
        ok: ["Cancelli aperti: {A} parte con la macchinina da golf, stretta stretta, e passa tra le zampe dei colli lunghi.",
          "Tutti corrono, la macchinina ronza: {A} prende la scorciatoia tra le aiuole come sul campo."],
        perde: ["Fuga generale: un dinosauro col becco prende la macchinina per un confetto e se la porta via. {A} va a piedi."],
        ferito: ["La macchinina da golf prende una buca mentre scappa: {A} ha un bernoccolo a forma di pallina."]
      },
      ponte: {
        ok: ["Ponte crollato: la macchinina è così piccola che {A} attraversa sul tubo grande dell'acquedotto.",
          "Senza ponte, la macchinina scende alla passerella dei custodi, stretta quanto lei, e {A} passa."],
        perde: ["La macchinina prova il guado al posto del ponte, fa glu glu e affonda: {A} esce camminando."],
        ferito: ["Ponte crollato: la macchinina passa il fiume nell'acqua bassa, ma un'onda riempie le scarpe di {A}."],
        male: ["La batteria della macchinina finisce in mezzo al fiume senza ponte: {A} aspetta sul tettuccio."]
      },
      finale: ["La macchinina da golf arriva all'uscita a passo d'uomo ma prima del T-Rex: {A} è fuori. ¦ Fiuu.",
        "Con un bip la macchinina da golf passa sotto la sbarra senza alzarla: {A} è fuori. ¦ Buca!"] },
    "Trenino Turistico": { tag: "",
      recinti: {
        ok: ["Escono i dinosauri: il trenino suona la campanella e parte col commento registrato. {A} impara pure qualcosa.",
          "Dinosauri fuori! Il trenino fa il suo giro lento di sempre, che per fortuna porta {A} verso l'uscita."],
        perde: ["Recinti giù: un raptor si mette il cappello da conducente e non molla il trenino. {A} salta giù."],
        ferito: ["Suona l'allarme: il trenino fa una curva strettissima e a {A} resta il megafono incastrato in testa."]
      },
      ponte: {
        ok: ["Ponte crollato: il trenino segue le frecce del giro panoramico fino al guado, e {A} passa. ¦ Con audioguida.",
          "Niente ponte: il trenino segue il suo binario turistico lungo la diga e {A} non perde la visita."],
        perde: ["I vagoncini si appendono al ponte rotto come una collana: {A} risale vagone per vagone e va."],
        ferito: ["Il trenino aggira il ponte rotto col giro completo del parco: {A} sa ormai il commento a memoria."],
        male: ["Il trenino si ferma prima del ponte crollato, la voce dice «sosta foto» e {A} aspetta i soccorsi."]
      },
      finale: ["Il trenino arriva al capolinea, proprio davanti all'uscita, e la voce ringrazia {A} per la visita.",
        "Ultima fermata: negozio di souvenir e uscita. {A} scende dal trenino e ne esce senza comprare niente."] },
    "Scooter": { tag: "",
      recinti: {
        ok: ["Escono i dinosauri: {A} salta sullo scooter e zigzaga tra le zampe come nel traffico del lunedì.",
          "I dinosauri sono in giro: lo scooter entra nel vicolo tra i chioschi, troppo stretto per loro. {A} passa."],
        perde: ["Recinti giù: un T-Rex prende lo scooter per un monopattino e se ne va fiero. {A} resta a piedi."],
        ferito: ["Suona l'allarme: lo scooter sfreccia sotto il chiosco dei dolci e {A} ha lo zucchero filato nei capelli."]
      },
      ponte: {
        ok: ["Ponte crollato: lo scooter corre sul tronco caduto, stretto quanto una corsia, e {A} arriva di là.",
          "Senza ponte, {A} porta lo scooter a mano sulle pietre del guado e riparte dall'altra riva."],
        perde: ["Lo scooter salta il ponte rotto e non ci arriva: {A} si aggrappa al bordo, lo scooter fa il bagno."],
        ferito: ["Lo scooter passa il fiume sui sassi al posto del ponte, ma {A} resta con una scarpa a mollo."],
        male: ["Lo scooter si spegne sull'ultimo pilone del ponte: {A} si siede lassù e aspetta, con vista sul fiume."]
      },
      finale: ["Lo scooter arriva al cancello col clacson a tutta: {A} parcheggia fuori, nel posto del direttore.",
        "Ultimo litro: lo scooter tossisce, ma supera l'arco dell'uscita con {A} a braccia alzate."] },
    "Mountain Bike": { tag: "",
      recinti: {
        ok: ["Tutti in fuga: {A} salta sulla mountain bike e passa sotto la pancia di un collo lungo senza frenare.",
          "Il viale è intasato: la mountain bike prende il sentiero delle capre e porta {A} in testa a tutti."],
        perde: ["Fuga! Uno stegosauro appoggia la coda sulla bici, che diventa un otto. {A} continua a piedi."],
        ferito: ["Salta la corrente: la catena salta, {A} la rimette su con le dita e parte col grasso fino ai gomiti."]
      },
      ponte: {
        ok: ["Ponte crollato: la mountain bike sale dove il fiume è un rigagnolo e {A} lo passa pedalando.",
          "Niente ponte: {A} trova un banco di sabbia, ci pedala col cambio leggero e arriva di là."],
        perde: ["La mountain bike prova il guado al posto del ponte e la corrente se la prende: {A} nuota."],
        ferito: ["La mountain bike fa il giro lunghissimo dalla sorgente: {A} arriva di là con le cosce in sciopero."],
        male: ["La mountain bike buca in cima a un masso in mezzo al fiume: niente ponte, {A} aspetta lì."]
      },
      finale: ["Ultima salita: {A} scala la marcia della mountain bike e taglia l'arco dell'uscita. ¦ In vetta.",
        "La mountain bike scende la scalinata finale, il cancello è aperto e {A} è fuori senza toccare i freni."] },
    "Pulmino della Scuola": { tag: "",
      recinti: {
        ok: ["Tutti in fuga: {A} guida il pulmino giallo e i dinosauri, vedendo le lucine, si fermano per farlo passare.",
          "Tutti fuori! Il pulmino carica bagagli e zaini e {A} canta la canzone della gita per farsi coraggio."],
        perde: ["Salta la corrente: uno stegosauro scambia il pulmino per un compagno di giochi, lo spinge via e {A} scende."],
        ferito: ["Il pulmino parte di corsa e sui pantaloni di {A} si incolla una gomma da masticare antica."]
      },
      ponte: {
        ok: ["Ponte crollato: il pulmino fa la strada lunga, con la cartina dei bambini, e {A} non si perde.",
          "Senza ponte, il pulmino trova il guado basso: {A} fa la conta dei sassi e arriva di là senza una goccia."],
        perde: ["Il pulmino si impantana nel fiume dove era il ponte: {A} scende dall'uscita di sicurezza."],
        ferito: ["Il giro per evitare il ponte rotto è infinito: {A} scende con la canzone della gita in testa."],
        male: ["Il pulmino resta fermo sul bordo del ponte crollato: {A} ci fa il picnic e aspetta. ¦ Gita riuscita."]
      },
      finale: ["Il pulmino entra nel parcheggio e le maestre battono le mani: {A} è fuori dal parco. ¦ Voto dieci.",
        "All'uscita il pulmino apre le porte con uno sbuffo e {A} scende per la prima volta in orario."] },
    "Furgone dei Gelati": { tag: "r",
      recinti: {
        ok: ["Cancelli aperti: {A} accende la musichetta dei gelati e un triceratopo si mette in fila per un cono.",
          "Fuga! {A} distribuisce ghiaccioli dal finestrino e i dinosauri, impegnati, lasciano libera la via."],
        perde: ["Dinosauri nel piazzale: un T-Rex sente odore di fragola e si porta via il furgone intero. {A} parte a piedi."],
        ferito: ["Fuga generale: il freezer si spalanca e {A} parte con un cono di pistacchio incollato all'orecchio."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} suona la musichetta e il barcaiolo goloso arriva con la chiatta per un cono.",
          "Niente ponte: il furgone dei gelati fa la strada lunga dalla diga, suonando, e {A} passa il fiume."],
        perde: ["Il furgone dei gelati guada dove c'era il ponte e il frigo lo tira giù: {A} nuota tra i ghiaccioli."],
        ferito: ["Ponte crollato: il furgone passa il guado, {A} fa merenda di là e si gela il cervello di granita."],
        male: ["Senza ponte, il furgone resta sulla riva a sciogliersi: {A} finisce i gelati finché arrivano aiuti."]
      },
      finale: ["Parte la musichetta del furgone: tutti i soccorritori escono incontro a {A} e aprono per fare la fila.",
        "Il furgone dei gelati arriva all'uscita col freezer vuoto: {A} ha pagato il biglietto in gelato."] },
    "Risciò a Pedali": { tag: "",
      recinti: {
        ok: ["Cancelli aperti: {A} pedala sul risciò e suona il campanellino, e i dinosauri si voltano dall'altra parte.",
          "Tutti scappano in macchina e restano in coda: {A} col risciò passa di lato, pedalando."],
        perde: ["Dinosauri nel piazzale: un triceratopo sale sul risciò come un turista e aspetta di partire. {A} va a piedi."],
        ferito: ["Fuga generale: {A} pedala sul risciò così forte che poi cammina con le ginocchia molli."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} lega due camere d'aria al risciò, pedala e le ruote fanno da pale. ¦ Vero pedalò.",
          "Senza ponte, {A} pedala sul tubo largo dei custodi: il risciò ci sta a pennello e arriva di là."],
        perde: ["Il risciò prova il fiume senza ponte e la corrente lo porta a fare il giro turistico: {A} scende."],
        ferito: ["Il risciò attraversa il fiume, ma l'acqua ha un sacco di rane: {A} ne ha una nella tasca."],
        male: ["Il risciò si ferma a metà guado, senza ponte: {A} si stende sul sedile e aspetta un passaggio."]
      },
      finale: ["Il cancello si chiude: {A} si alza sui pedali, il risciò ci passa in extremis e i soccorritori urlano.",
        "Il risciò arriva all'uscita col campanellino a festa: {A} è fuori, con due turisti a fare il tifo."] },
    "Canoa": { tag: "",
      recinti: {
        ok: ["Escono i dinosauri: {A} mette la canoa nel canale del parco e rema via sotto il naso dei raptor.",
          "Tutti per la strada, {A} no: con la canoa scende il fiumiciattolo dietro il bar, senza fretta."],
        perde: ["Fuga! Un collo lungo pesta la canoa lasciata a riva e la fa a metà: {A} continua a piedi."],
        ferito: ["Recinti giù: la canoa si rovescia al primo colpo di pagaia e {A} fa il bagno nella fontana."]
      },
      ponte: {
        ok: ["Il ponte è crollato? Per la canoa è perfetto: quattro pagaiate e {A} è sull'altra riva.",
          "Niente ponte: la canoa si infila tra i pezzi crollati come in uno slalom e {A} arriva di là."],
        perde: ["La canoa urta un pezzo del ponte e si riempie d'acqua: {A} arriva a nuoto con la sola pagaia."],
        ferito: ["La canoa passa il fiume senza ponte, ma un pesce salta dentro e schiaffeggia {A} con la coda."],
        male: ["La pagaia scappa di mano sul fiume senza ponte: la canoa gira in tondo e {A} aspetta."]
      },
      finale: ["La corrente porta la canoa sotto il cancello, {A} abbassa la testa ed è fuori dal parco.",
        "Ultima rapida: la canoa salta, atterra nella fontana del parcheggio e {A} saluta. ¦ Splash."] },
    "Mongolfiera": { tag: "",
      recinti: {
        ok: ["Escono i dinosauri: la mongolfiera si alza un secondo prima del T-Rex, e {A} è già nel cesto.",
          "Il piazzale è pieno di dinosauri: da lassù {A} vede il caos e sceglie con calma la strada."],
        perde: ["Recinti giù: uno pterodattilo buca il pallone al decollo, la mongolfiera si affloscia e {A} continua a piedi."],
        ferito: ["La mongolfiera parte di colpo tra i dinosauri e {A} resta con le sopracciglia abbrustolite."]
      },
      ponte: {
        ok: ["Ponte crollato? La mongolfiera ci passa sopra senza neanche accorgersene, e {A} saluta i pesci.",
          "Il fiume senza ponte, da lassù, sembra un nastrino: la mongolfiera lo scavalca e {A} fa ciao."],
        perde: ["La mongolfiera passa il ponte crollato ma si impiglia in una palma di là: {A} scende giù per la corda."],
        ferito: ["Il pallone passa sopra il fiume, ma il cesto tocca l'acqua: {A} ha i piedi a mollo e le scarpe fradice."],
        male: ["Senza vento, la mongolfiera resta ferma sopra il ponte rotto: {A} guarda il panorama in attesa."]
      },
      finale: ["La mongolfiera sorvola l'uscita tra gli applausi e posa {A} proprio sulla sedia del direttore.",
        "Il vento gira al momento giusto: la mongolfiera scavalca il muro del parco e {A} è fuori."] },
    "Ape Car": { tag: "",
      recinti: {
        ok: ["Suona l'allarme: l'Ape Car si infila tra le zampe di un collo lungo, dove non passa nessun altro, con {A}.",
          "Raptor alle spalle! {A} apre il cassone dell'Ape Car, volano quattro meloni e i raptor li inseguono."],
        perde: ["Tutti in fuga: un triceratopo appoggia il mento sull'Ape Car per un pisolino e {A} se ne va a piedi."],
        ferito: ["Tutti in fuga: la cabina dell'Ape Car è per uno e mezzo: {A} scappa con un ginocchio in bocca."]
      },
      ponte: {
        ok: ["Il ponte è crollato? Un collo lungo abbassa il collo, l'Ape Car ci sale come su una rampa e {A} è di là.",
          "Niente ponte: {A} lega due zattere di canne sotto l'Ape Car, che pesa niente, e galleggia fino di là."],
        perde: ["Dove c'era il ponte l'Ape Car parte a galla da sola, col clacson che suona: {A} la saluta e nuota."],
        ferito: ["L'Ape Car passa sulle due assi rimaste del ponte sobbalzando: {A} arriva di là che parla a scatti."],
        male: ["Ponte crollato: l'Ape Car si pianta in mezzo al fiume, {A} apre un melone sul cassone e di lì non si muove."]
      },
      finale: ["L'Ape Car frena di colpo col cassone pieno di meloni, che sfondano il cancello, e {A} passa. ¦ Due chili!",
        "Il cancello è aperto di uno spiraglio, largo giusto quanto l'Ape Car: {A} passa. ¦ Su misura."] },
    "Tandem": { tag: "",
      recinti: {
        ok: ["Suona l'allarme: {A} parte col tandem, pedala per due e tiene il sedile dietro libero per la borsa.",
          "Fuga! Il tandem è lungo, ma corre: {A} fa la curva larga e passa tra due triceratopi."],
        perde: ["Tutti in fuga: un raptor salta sul sedile dietro del tandem e vuole guidare. {A} glielo lascia."],
        ferito: ["Sul tandem in fuga {A} pedala per due e resta con le gambe molli come spaghetti."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} si mette il tandem in spalla e lo passa di sasso in sasso, poi risale.",
          "Niente ponte: il tandem è così lungo che poggia sulle due sponde e {A} ci cammina sopra."],
        perde: ["Il tandem fa da passerella sul fiume senza ponte, {A} passa e la corrente se lo porta via subito dopo."],
        ferito: ["Ponte crollato: il tandem passa su un tronco pieno di rami e {A} si graffia tutte le caviglie."],
        male: ["Il tandem resta a cavallo tra le due sponde rotte, e {A} in mezzo, ad aspettare i soccorsi al fresco."]
      },
      finale: ["Il guardiano sta chiudendo: {A} pedala per due, il tandem si infila tra le ante e frena nel parcheggio.",
        "Con la scampanellata doppia il tandem passa l'uscita e {A} è fuori. ¦ Due campanelli!"] },
    "Camion della Spazzatura": { tag: "r",
      recinti: {
        ok: ["Salta la corrente: il camion della spazzatura puzza tanto che il T-Rex si tappa il naso, e {A} passa.",
          "Dinosauri in piazza! {A} rovescia un bidone col braccio del camion e quelli corrono a frugare."],
        perde: ["Nel parapiglia un cucciolo di stegosauro trova le bucce nel camion e non esce più: {A} va a piedi."],
        ferito: ["Cancelli aperti: il camion parte di corsa, il coperchio sbatte e {A} si ritrova una buccia di banana in testa."]
      },
      ponte: {
        ok: ["Ponte crollato: il braccio del camion solleva {A} sopra il fiume, piano, come un bidone di vetro. ¦ Fragile.",
          "Niente ponte: il camion scarica nelle secche tre panchine sfondate e {A} ci passa sopra come su una strada."],
        perde: ["Il guado al posto del ponte è fondo: il camion sprofonda nel fango, fa bip bip e {A} va avanti a piedi."],
        ferito: ["Il camion guada il fiume senza ponte col portellone aperto: {A} arriva di là che sa di cavolo."],
        male: ["Ponte crollato e camion fermo a metà fiume: {A} trova nel cassone una sdraio buona e aspetta lì, beatamente."]
      },
      finale: ["Il braccio del camion afferra il cancello come un bidone, lo sposta e {A} è fuori. ¦ È martedì.",
        "Il camion fa bip in retromarcia fino all'uscita: tutti fanno largo e {A} scende nel parcheggio."] },
    "Carrozza coi Cavalli": { tag: "",
      recinti: {
        ok: ["Salta la corrente: {A} sale al posto del cocchiere, prende le redini e la carrozza parte al trotto. ¦ Elegante.",
          "La folla corre, la carrozza fila: {A} saluta col cappellino e i dinosauri si spostano."],
        perde: ["Cancelli aperti: un T-Rex ruggisce, i cavalli tirano in due direzioni diverse e {A} lascia la carrozza."],
        ferito: ["La carrozza parte di scatto tra i dinosauri: il cappello del cocchiere cala sugli occhi di {A}."]
      },
      ponte: {
        ok: ["Ponte crollato: i cavalli conoscono il guado e tirano la carrozza di là: {A} non si bagna nemmeno le scarpe.",
          "Senza ponte, la carrozza fa la mulattiera dei nonni: {A} si gode il panorama e arriva di là."],
        perde: ["Sul fiume senza ponte la carrozza perde una ruota: i cavalli vanno a casa, {A} a piedi."],
        ferito: ["I cavalli guadano il fiume senza ponte e scrollano la criniera in faccia a {A}."],
        male: ["La carrozza si ferma a metà fiume, ponte non ce n'è: i cavalli bevono e {A} aspetta. ¦ Pazienza."]
      },
      finale: ["La carrozza entra nel parcheggio come una regina: {A} scende sul tappeto dei soccorritori.",
        "Con un nitrito all'arco dell'uscita, la carrozza porta {A} fuori dal parco, in grande stile."] },
    "Pedalò a Forma di Cigno": { tag: "",
      recinti: {
        ok: ["Fuga generale: il T-Rex vede il cigno gigante nel laghetto, fa un inchino e {A} pedala via a testa alta.",
          "Fuga generale: {A} pedala al largo sul cigno e i raptor, che odiano l'acqua, restano a riva."],
        perde: ["Dinosauri sciolti: una mamma collo lungo crede il cigno un pulcino perso, lo porta al nido e {A} va a piedi."],
        ferito: ["Escono i dinosauri: {A} pedala forte, ma il cigno va pianissimo: a riva ha i polpacci di marmo."]
      },
      ponte: {
        ok: ["Il ponte è giù? Il cigno è nato per questo: {A} pedala, punta il becco sull'altra riva e ci arriva.",
          "Niente ponte: le anatre prendono il cigno per il loro capo, lo spingono in fila e {A} passa senza pedalare."],
        perde: ["Il cigno centra un'asse del ponte caduto, si buca sotto e affonda col becco in su: {A} nuota."],
        ferito: ["Il cigno attraversa il fiume senza ponte beccheggiando: a {A} l'acqua gocciola dal naso per un'ora."],
        male: ["Il cigno si incaglia tra le ninfee sotto il ponte rotto: {A} allunga le gambe e aspetta lì, a galla."]
      },
      finale: ["Il cigno scende il canale fino all'uscita, i turisti lanciano pane e {A} sbarca tra gli applausi.",
        "Il cigno scivola giù dalla diga a tutta, pedali che girano, e plana con {A} davanti ai soccorsi."] },
    "Taxi": { tag: "",
      recinti: {
        ok: ["Dinosauri nel piazzale: {A} accende il taxi e il tassametro, e sfreccia verso il viale. ¦ Paga il parco.",
          "Dinosauri in piazza: il taxi conosce le scorciatoie e {A} passa dietro i chioschi, fuori vista."],
        perde: ["Fuga generale: un dinosauro col becco ferma il taxi, sale dietro e non vuole più scendere. {A} parte a piedi."],
        ferito: ["Il taxi parte di botto, l'alberello profumato cade: {A} sa di vaniglia per tutto il viaggio."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} fa il giro dal paese col navigatore del taxi, che sa anche dei lavori.",
          "Senza ponte, il taxi usa il tronco più largo come corsia preferenziale e {A} arriva di là."],
        perde: ["Il taxi prova il guado al posto del ponte, l'acqua entra dalle portiere: {A} paga e scende."],
        ferito: ["Il giro largo per il ponte rotto costa caro: a {A} viene il singhiozzo davanti al tassametro."],
        male: ["Il taxi si incastra sul bordo del ponte crollato, a tassametro acceso: {A} aspetta lì."]
      },
      finale: ["Il taxi inchioda davanti all'uscita: {A} scende e il tassametro segna zero. ¦ Offre il parco.",
        "Con un colpo di clacson il taxi passa la sbarra e {A} è fuori, con la ricevuta in mano."] },
    "Monopattino Elettrico": { tag: "",
      recinti: {
        ok: ["Recinti giù: {A} schizza via sul monopattino elettrico e passa sotto il muso del T-Rex senza un rumore.",
          "Il piazzale è un ingorgo: il monopattino fa lo slalom e {A} suona «permesso» a ogni triceratopo."],
        perde: ["Suona l'allarme: un raptor preme l'acceleratore per curiosità, il monopattino parte da solo e {A} va a piedi."],
        ferito: ["Tutti in fuga: il monopattino becca un dosso in piena fuga: {A} atterra con un ginocchio verde prato."]
      },
      ponte: {
        ok: ["Del ponte resta solo il corrimano largo: il monopattino ci corre sopra e {A} arriva di là facendo bip.",
          "Niente ponte: {A} trova la ciclabile che passa dietro la cascata e il monopattino la fa in un lampo."],
        perde: ["Il monopattino salta il buco del ponte, pesca l'acqua, fa frrr e se ne va col fiume. {A} nuota."],
        ferito: ["Il monopattino passa sul ponte a pezzi a tutta velocità: {A} arriva di là coi capelli all'insù."],
        male: ["Batteria a zero sull'ultimo masso in mezzo al fiume: niente ponte, e {A} aspetta lì ricaricando le gambe."]
      },
      finale: ["Ultima tacca di batteria: il monopattino si spegne in discesa e {A} scivola oltre il cancello. ¦ Fiuu.",
        "Il monopattino passa tra le sbarre dell'uscita come una lettera nella buca: {A} è fuori."] },
    "Vecchio Maggiolino": { tag: "",
      recinti: {
        ok: ["Escono i dinosauri: il vecchio maggiolino parte al primo colpo, per l'unica volta, e {A} non ci crede.",
          "I dinosauri sono fuori: il maggiolino è tondo come un uovo e {A} passa senza farsi notare."],
        perde: ["Recinti giù: un triceratopo piccolo spinge via il maggiolino come una palla e {A} scende al volo."],
        ferito: ["Il maggiolino scoppietta e sputa fumo: {A} parte con la faccia nera da spazzacamino."]
      },
      ponte: {
        ok: ["Ponte crollato: il maggiolino galleggia davvero, e {A} attraversa il fiume come in barchetta.",
          "Senza ponte, il maggiolino passa sulla passerella stretta, piccolo com'è, con {A} che incrocia le dita."],
        perde: ["Il maggiolino si tuffa nel fiume senza ponte, ma ha un buco e affonda: {A} esce dal tettino e nuota."],
        ferito: ["Il maggiolino galleggia sul fiume senza ponte, ma imbarca acqua: {A} ha i pantaloni zuppi."],
        male: ["Il maggiolino galleggia, ma la corrente lo porta in un'ansa tranquilla: {A} aspetta lì in barca."]
      },
      finale: ["Il vecchio maggiolino arriva all'uscita tossendo, ma arriva: {A} gli dà una carezza sul cofano.",
        "Tra fumo e scoppi il maggiolino attraversa il cancello e {A} è fuori. ¦ Settant'anni di classe."] },
    "Cabrio Rossa": { tag: "r",
      recinti: {
        ok: ["Salta la corrente: il T-Rex si specchia nella vernice della cabrio rossa, si fa le smorfie e {A} sgomma via.",
          "Dinosauri in piazza: {A} abbassa il tettuccio, alza la musica e due triceratopi si scansano ballando."],
        perde: ["Cancelli aperti: uno pterodattilo adora il rosso, afferra la cabrio e la porta via. {A} continua a piedi."],
        ferito: ["Fuga senza tettuccio: {A} si prende in faccia una foglia gigante e la toglie solo al terzo chilometro."]
      },
      ponte: {
        ok: ["Niente ponte: un collo lungo scambia la cabrio per una fragola, la solleva e posa {A} sull'altra riva.",
          "Ponte crollato: la cabrio rossa prende la strada panoramica e {A} arriva di là coi capelli al vento."],
        perde: ["La cabrio prova il guado al posto del ponte, si riempie come una vasca e resta lì: {A} esce a nuoto."],
        ferito: ["La cabrio salta il fiume senza ponte e alza un'onda: senza tetto, {A} si fa la doccia in corsa."],
        male: ["La cabrio finisce su un isolotto sotto il ponte rotto: {A} reclina il sedile, mette gli occhiali e aspetta."]
      },
      finale: ["La cabrio rossa entra nel parcheggio con la musica a palla: {A} è fuori e tutti guardano la macchina.",
        "La cabrio rossa sfreccia col tettuccio giù sotto la sbarra che si abbassa e {A} è fuori. ¦ Al pelo."] },
    "Limousine": { tag: "r",
      recinti: {
        ok: ["Suona l'allarme: {A} sale sulla limousine, chiude il vetro e si fa portare via bevendo succo di pera.",
          "La limousine fa la curva larga, lunga com'è, e {A} guarda i dinosauri dal finestrino oscurato."],
        perde: ["Tutti in fuga: un triceratopo si accomoda nella limousine e chiude la portiera. {A} scende davanti."],
        ferito: ["La limousine parte a scatto tra i dinosauri: il succo di pera finisce tutto sulla camicia di {A}."]
      },
      ponte: {
        ok: ["Ponte crollato? La limousine è così lunga che fa da ponte: {A} ci cammina dentro fino di là.",
          "Senza ponte, la limousine fa il giro dall'autostrada: {A} dorme e si sveglia già sull'altra riva."],
        perde: ["La limousine si mette di traverso come ponte: {A} passa, lei scivola nel fiume. ¦ Arrivederci."],
        ferito: ["La limousine fa da ponte sul fiume, ma {A} scavalca i sedili e si incastra un piede nel minibar."],
        male: ["La limousine si piega a metà sul ponte rotto: {A} resta nel salottino a sorseggiare e aspettare."]
      },
      finale: ["La limousine si ferma sul tappeto rosso dell'uscita: {A} scende tra i flash dei soccorritori.",
        "Lunghissima, la limousine ha già il muso fuori dal parco: {A} la attraversa e basta."] },
    "Muletto del Magazzino": { tag: "",
      recinti: {
        ok: ["Dinosauri nel piazzale: un raptor non si sposta: il muletto lo solleva, lo posa su un tetto e {A} passa.",
          "Il viale è pieno di casse rovesciate: il muletto le sposta una a una, con calma, e {A} passa."],
        perde: ["Fuga generale: un triceratopo infila il corno tra le forche del muletto e resta lì. {A} se la fa a piedi."],
        ferito: ["Escono i dinosauri: il muletto scappa in retromarcia: {A} ha quel bip bip nelle orecchie fino a sera."]
      },
      ponte: {
        ok: ["Ponte crollato: il muletto solleva un'asse lunghissima, la posa sul fiume e {A} passa senza fretta.",
          "Niente ponte: il muletto alza {A} fino al ramo grosso che scavalca il fiume. ¦ Quarto scaffale."],
        perde: ["Il muletto prova sul ponte rotto, il ponte cede e il muletto va giù piano: {A} salta di là."],
        ferito: ["Il muletto passa {A} oltre il buco del ponte sulle forche, ma traballa: tremano pure le ginocchia."],
        male: ["Batteria finita con le forche in alto sopra il fiume: {A} aspetta lassù, con una vista mai avuta."]
      },
      finale: ["Il muletto solleva la sbarra dell'uscita come una cassa qualunque e {A} passa. ¦ Prego.",
        "Il muletto arriva al parcheggio con {A} sulle forche: consegna finita, firmata e timbrata."] },
    "Autobus a Due Piani": { tag: "",
      recinti: {
        ok: ["Salta la corrente: {A} sale al piano di sopra dell'autobus e saluta i colli lunghi alla loro altezza.",
          "Fuga generale! Davanti all'autobus a due piani perfino il T-Rex si sposta e {A} fila via. ¦ Precedenza."],
        perde: ["Cancelli aperti: un collo lungo ci appoggia il mento e si addormenta sull'autobus. {A} scende e va a piedi."],
        ferito: ["L'autobus passa sotto un ramo mentre scappa: {A}, al piano di sopra, si trova un nido in testa."]
      },
      ponte: {
        ok: ["Ponte crollato: l'autobus entra nel fiume, l'acqua arriva al primo piano e {A} sta di sopra senza una macchia.",
          "Senza ponte, l'autobus guada da gigante: {A} si affaccia dal secondo piano e saluta le anatre."],
        perde: ["L'autobus a due piani si impantana al posto del ponte: {A} scende da sopra con una liana."],
        ferito: ["L'autobus guada il fiume senza ponte e rolla come una nave: {A} arriva di là col mal di mare."],
        male: ["L'autobus si ferma a metà fiume senza ponte: {A} sale sul tetto e aspetta, ammirando la giungla."]
      },
      finale: ["L'autobus a due piani entra nel parcheggio dal cancello grande e {A} saluta dall'alto. ¦ Capolinea!",
        "Dal piano di sopra {A} avvista l'uscita: l'autobus ci arriva e apre le porte con un soffio."] },
    "Camioncino dei Panini": { tag: "",
      recinti: {
        ok: ["Recinti giù: {A} lancia un panino con la cotoletta dal camioncino e i raptor lo inseguono dall'altra parte.",
          "Un triceratopo blocca il viale: {A} gli allunga un panino all'insalata e quello si sposta masticando."],
        perde: ["Suona l'allarme: un T-Rex sente profumo di porchetta, porta via il camioncino col bancone e {A} parte a piedi."],
        ferito: ["Tutti in fuga: il camioncino parte di botto, il barattolo esplode: {A} ha un baffo di maionese."]
      },
      ponte: {
        ok: ["Niente ponte: un pescatore affamato chiede due panini, in cambio mostra il guado e {A} passa.",
          "Ponte crollato: {A} stende i taglieri lunghi sui sassi e il camioncino ci passa sopra in punta di ruote."],
        perde: ["Il camioncino guada dove c'era il ponte, la piastra fa pffff e si spegne: {A} nuota col pane in testa."],
        ferito: ["Sul guado al posto del ponte le cipolle volano ovunque: {A} arriva di là che sa di soffritto."],
        male: ["Camioncino fermo in mezzo al fiume senza ponte: {A} si fa un toast sulla piastra e aspetta a pancia piena."]
      },
      finale: ["Il camioncino lancia panini a tutti i raptor, che fanno la coda, e {A} supera l'uscita indisturbato.",
        "Coda all'uscita: il camioncino grida «consegna urgente», passa avanti e {A} è fuori."] },
    "Parapendio": { tag: "",
      recinti: {
        ok: ["Cancelli aperti: {A} prende la rincorsa dalla collinetta, la vela si gonfia e il T-Rex guarda col naso in su.",
          "Dinosauri fuori! Dal parapendio {A} scende sopra i raptor, gli fa il solletico con le scarpe e riparte."],
        perde: ["Nel parapiglia la vela si impiglia sui corni di un triceratopo, che la tiene come mantello: {A} va a piedi."],
        ferito: ["Fuga generale: decollo di corsa tra le zampe: {A} si porta via un cespuglio di ortiche con le caviglie."]
      },
      ponte: {
        ok: ["Ponte crollato? Dal parapendio il fiume è una striscetta: {A} lo passa e fa ciao ai pesci.",
          "Niente ponte: una corrente calda solleva la vela e {A} posa i piedi sull'altra riva come un piumino."],
        perde: ["La vela scende sul fiume senza ponte, si inzuppa e va via con la corrente: {A} nuota a riva."],
        ferito: ["La vela passa il fiume, ma il vento gira all'atterraggio: {A} finisce di sedere in un mucchio di foglie."],
        male: ["Il vento porta la vela in cima a una palma, di qua dal ponte crollato: {A} si dondola e aspetta."]
      },
      finale: ["Il parapendio scavalca il muro del parco e {A} atterra giusto davanti all'autobus di linea. ¦ Biglietto!",
        "Con l'ultimo soffio di vento la vela passa sopra il cancello: {A} è fuori, e il guardiano applaude."] },
    "Camion della Carne": { tag: "r",
      recinti: {
        ok: ["Escono i dinosauri: {A} parte col camion della carne, col freezer chiuso bene: profumo zero, dinosauri delusi.",
          "Tutti fuori! {A} apre un attimo il portellone, lancia due salsicce e il camion passa tranquillo."],
        perde: ["Recinti giù: un T-Rex fiuta il camion della carne, se lo porta via come merenda e {A} scende al volo."],
        ferito: ["Il camion parte di scatto: una salsiccia vola in faccia a {A} e il profumo resta."]
      },
      ponte: {
        ok: ["Ponte crollato: la cella frigo del camion galleggia come un canotto e {A} ci attraversa il fiume.",
          "Senza ponte, {A} fa il giro dal macellaio del paese: il camion conosce la strada e arriva di là."],
        perde: ["Il camion della carne resta nel fiume al posto del ponte: i raptor fanno festa, {A} va a piedi."],
        ferito: ["Il camion guada il fiume senza ponte, ma la carne sciolta impregna {A}: odora di grigliata."],
        male: ["Il camion si ferma nel fiume senza ponte e i raptor aspettano sulle due rive: {A} resta nella cella."]
      },
      finale: ["Salsicce tutte dall'altra parte, dinosauri pure: il camion della carne porta {A} fino al cancello.",
        "Con i raptor che dormono sazi alle spalle, il camion della carne porta {A} fuori dal parco."] },
    "Rullo Compressore": { tag: "r",
      recinti: {
        ok: ["Escono i dinosauri: il rullo va piano, ma nessun dinosauro ci tiene a farsi stirare la coda. {A} passa.",
          "La strada è piena di buche: il rullo le liscia una a una e {A} lascia ai ritardatari un'autostrada."],
        perde: ["Recinti giù: un triceratopo si scalda la pancia sul rullo tiepido e non si alza più. {A} continua a piedi."],
        ferito: ["Suona l'allarme: il rullo parte vibrando come un frullatore: a {A} resta la voce a tremolio."]
      },
      ponte: {
        ok: ["Ponte crollato: il rullo spiana la riva, ne fa uno scivolo basso e {A} attraversa nel punto più facile.",
          "Del ponte resta la passerella larga: il rullo la pressa bene nel fango e {A} passa senza un cigolio."],
        perde: ["Il rullo prova il guado senza ponte, affonda di due metri e lascia un solco nel fiume. {A} esce a nuoto."],
        ferito: ["Il rullo rotola sul fondo dove c'era il ponte vibrando: {A} arriva di là coi denti che ballano."],
        male: ["Il rullo si pianta a metà fiume senza ponte: {A} si gode il sedile caldo e aspetta lì."]
      },
      finale: ["Il cancello resta chiuso: il rullo lo stende come una sfoglia, piano piano, e {A} è fuori. ¦ Scusate.",
        "Il rullo asfalta un vialetto perfetto fino al parcheggio: {A} scende e il direttore chiede il preventivo."] },
    "Spazzatrice Stradale": { tag: "r",
      recinti: {
        ok: ["Suona l'allarme: {A} accende la spazzatrice e le spazzole girano: i raptor, mai visti, indietreggiano.",
          "Fuga dal piazzale: la spazzatrice pulisce mentre passa e {A} corre su un viale lucidissimo."],
        perde: ["Tutti in fuga: un triceratopo vuole le spazzole della spazzatrice sulla pancia. {A} gliela lascia."],
        ferito: ["La spazzatrice parte in retromarcia tra i dinosauri e {A} si ritrova in una nuvola di coriandoli."]
      },
      ponte: {
        ok: ["Ponte crollato: la spazzatrice libera la passerella sepolta sotto le foglie e {A} la attraversa.",
          "Senza ponte, {A} fa passare la spazzatrice sulle secche, che lucida pure i sassi del fiume."],
        perde: ["La spazzatrice prova ad aspirare il fiume per passare senza ponte: si ingolfa e {A} va a nuoto."],
        ferito: ["La spazzatrice guada il fiume senza ponte, ma spruzza tutto: {A} ha il naso pieno di muschio."],
        male: ["La spazzatrice si ferma a metà guado, senza ponte: {A} aspetta, con le spazzole che fanno bolle."]
      },
      finale: ["La spazzatrice entra nel parcheggio lasciando il viale lucido: {A} è fuori e il direttore vuole comprarla.",
        "Lenta ma splendente, la spazzatrice supera il cancello e {A} è fuori. ¦ Il parco è più pulito."] },
    "Go-Kart": { tag: "",
      recinti: {
        ok: ["Tutti in fuga: {A} imbocca il vialetto col go-kart, abbassa la testa e sfreccia sotto un collo lungo.",
          "Dinosauri in pista! {A} sorpassa un triceratopo all'esterno e alza il pollice: quello ci resta male."],
        perde: ["Salta la corrente: un raptor salta nel go-kart, si allaccia il casco e aspetta il via. {A} se la fa a piedi."],
        ferito: ["Cancelli aperti: il go-kart prende tutte le buche: {A} arriva in fondo col sedere a forma di sedile."]
      },
      ponte: {
        ok: ["Ponte crollato: il go-kart prende la rincorsa in discesa, salta dall'asse rimasta e {A} è di là.",
          "Niente ponte: {A} infila il go-kart tra le chiatte legate dei pescatori e sfreccia di là."],
        perde: ["Il go-kart sbaglia la curva al ponte rotto e finisce in acqua: {A} salta giù prima del tuffo."],
        ferito: ["Il go-kart passa il guado senza ponte sollevando un muro d'acqua: {A} ha il casco pieno di girini."],
        male: ["A metà delle assi il go-kart finisce la benzina: {A} aspetta lì sul fiume con la bandierina."]
      },
      finale: ["Il go-kart entra nel parcheggio in derapata: {A} alza le braccia e sale sul podio dei cassonetti.",
        "L'ultimo rettilineo è tutto del go-kart: {A} passa sotto la sbarra abbassando la testa. ¦ Che giro!"] },
    "Cammello": { tag: "",
      recinti: {
        ok: ["Salta la corrente: {A} sale sul cammello, che mastica tranquillo e parte al momento giusto, senza fretta.",
          "Dinosauri sciolti: il cammello sputa a un raptor, quello si offende e {A} passa oltre. ¦ Che mira."],
        perde: ["Cancelli aperti: un collo lungo invita il cammello a pranzo e quello accetta. {A} scende e va a piedi."],
        ferito: ["Il cammello parte dondolando tra i dinosauri: {A} arriva con il mal di mare sulla sabbia."]
      },
      ponte: {
        ok: ["Ponte crollato: il cammello ha gambe lunghissime, guada il fiume e {A} resta sopra, senza una goccia.",
          "Senza ponte, il cammello prende la rincorsa e salta: {A} non sapeva che ci riuscisse, e lui nemmeno."],
        perde: ["Davanti al fiume senza ponte il cammello si siede sulla riva e basta: {A} guada a piedi."],
        ferito: ["Il cammello attraversa il fiume senza ponte, poi si scrolla addosso a {A}: che odore di cammello!"],
        male: ["Il cammello si ferma a metà fiume senza ponte a bere: {A} aspetta in gobba. ¦ Beve per due giorni."]
      },
      finale: ["Il cammello arriva al cancello camminando con calma, sputa sulla sbarra e {A} è fuori.",
        "Con passo solenne il cammello porta {A} nel parcheggio, dove tutti vogliono una foto."] },
    "Roulotte": { tag: "",
      recinti: {
        ok: ["Dinosauri nel piazzale: {A} sblocca la roulotte, salta dentro e quella fila in discesa tra le zampe. ¦ Guida lei.",
          "Il caos è totale: {A} entra nella roulotte e un triceratopo curioso la spinge col muso fino al viale."],
        perde: ["Fuga generale: un dinosauro col becco si siede sulla roulotte e la schiaccia. {A} esce dal finestrino."],
        ferito: ["La roulotte parte a scosse tra i dinosauri e {A} si ritrova con la tovaglia in testa."]
      },
      ponte: {
        ok: ["Ponte crollato: la roulotte galleggia come una barca e {A} rema col mestolo fino a riva.",
          "Senza ponte, la roulotte scivola sul fiume e {A} apre la finestrella per salutare le rane."],
        perde: ["La roulotte scende nel fiume senza ponte e si riempie: {A} salta fuori dal lucernario."],
        ferito: ["La roulotte attraversa il fiume galleggiando, ma dentro piove: {A} ha i calzini da strizzare."],
        male: ["La roulotte galleggia in tondo senza ponte e senza remi: {A} fa il tè e aspetta."]
      },
      finale: ["La roulotte scivola in discesa fino al cancello: {A} apre la porta ed è già nel parcheggio.",
        "La roulotte prende velocità, salta l'ultimo dosso e si ferma nel parcheggio. {A} non ha rotto un piatto."] },
    "Betoniera": { tag: "",
      recinti: {
        ok: ["Suona l'allarme: il tamburo della betoniera gira con un gran baccano e i raptor cambiano strada. {A} va.",
          "Dinosauri in piazza! La betoniera versa un tappeto di cemento, i dinosauri non ci mettono piede e {A} passa."],
        perde: ["Tutti in fuga: uno stegosauro usa la betoniera come grattaschiena e non la molla. {A} si affida alle scarpe."],
        ferito: ["Salta la corrente: la betoniera parte di scatto e schizza: {A} ha un ciuffo di cemento a punta."]
      },
      ponte: {
        ok: ["Ponte crollato: la betoniera cola un pilone nuovo nel fiume, ci posa due assi e {A} passa.",
          "Niente ponte: {A} si infila nel tamburo, lo fa girare come una ruota ad acqua e rotola di là."],
        perde: ["Nel guado senza ponte il cemento si indurisce sotto le ruote: betoniera statua, {A} nuota."],
        ferito: ["La betoniera guada dove c'era il ponte, col tamburo che sballotta: {A} arriva di là col capogiro."],
        male: ["La betoniera si pianta a metà fiume senza ponte: {A} sale in cabina, accende la radio e aspetta."]
      },
      finale: ["La betoniera fa una rampa di cemento sul muro, aspetta che secchi un attimo e {A} la passa. ¦ Solida.",
        "La betoniera lascia una colata davanti al cancello, che resta aperto per lavori: {A} passa."] },
    "Furgone delle Consegne": { tag: "",
      recinti: {
        ok: ["Escono i dinosauri: {A} parte col furgone delle consegne e il navigatore dice: «Consegna urgente, fuori».",
          "Tutti fuori! Il furgone lascia un pacco a un T-Rex, che lo apre curioso: {A} passa nel frattempo."],
        perde: ["Recinti giù: un raptor salta nel furgone e scarta tutti i pacchi, senza voler scendere. {A} va a piedi."],
        ferito: ["Il furgone parte di scatto e un pacco cade sulla testa di {A}: il bernoccolo è assicurato."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} impila i pacchi come mattoni e ne fa una passerella per il furgone.",
          "Senza ponte, il furgone conosce la strada dei corrieri, sa dov'è il guado e {A} arriva di là."],
        perde: ["Il furgone tenta il guado dove era il ponte: i pacchi galleggiano, il furgone no. {A} nuota."],
        ferito: ["Il furgone salta il fiume senza ponte e {A} atterra con il naso dentro il pluriball."],
        male: ["Il furgone si ferma a metà fiume: {A} scrive un biglietto «passate più tardi» e aspetta."]
      },
      finale: ["Consegna riuscita: il furgone scarica {A} davanti all'uscita e chiede pure la firma.",
        "Il furgone arriva al cancello entro le dodici: {A} è fuori, puntuale come un pacco espresso."] },
    "Zattera di Tronchi": { tag: "",
      recinti: {
        ok: ["Cancelli aperti: {A} spinge la zattera nel canale, salta a bordo e saluta i dinosauri rimasti a riva.",
          "Dinosauri in giro! {A} copre la zattera di foglie e scivola via come un'isoletta: nessuno la nota."],
        perde: ["Dinosauri nel piazzale: uno stegosauro sale sulla zattera a prendere il sole e la sfascia. {A} parte a piedi."],
        ferito: ["Fuga generale: la zattera sbatte sui sassi e {A} si ritrova una scheggia nel pollice: la mostra a tutti."]
      },
      ponte: {
        ok: ["Ponte crollato? La zattera non se ne accorge nemmeno: {A} slega la fune e arriva di là cantando.",
          "Niente ponte: {A} spinge la zattera col palo tra i pezzi caduti e approda sull'altra riva."],
        perde: ["La zattera centra un pilone del ponte e si apre in cinque tronchi: {A} arriva a riva a cavalcioni di uno."],
        ferito: ["La zattera gira su se stessa in mezzo al fiume senza ponte: {A} scende che vede doppio."],
        male: ["La zattera si ferma su un banco di sabbia sotto il ponte rotto: {A} fa un ombrellone di foglie e aspetta."]
      },
      finale: ["La corrente porta la zattera dietro l'uscita: {A} scende sul molo del parcheggio. ¦ Tutti a terra.",
        "La zattera passa nel tubo sotto il muro del parco e riemerge fuori: {A} alza il palo e saluta."] },
    "Barca a Remi": { tag: "",
      recinti: {
        ok: ["Tutti corrono, {A} no: spinge la barca nel laghetto e rema con calma fino al viale.",
          "Un collo lungo si china sul canale: {A} gli lancia il remo di scorta, lui va a prenderlo e la barca fila."],
        perde: ["Un raptor si piazza a poppa e pretende il giro: la barca affonda e {A} si salva sul molo."],
        ferito: ["Remando col T-Rex dietro, a {A} vengono due vesciche per ogni remo."]
      },
      ponte: {
        ok: ["Ponte crollato? Per una barca è il guaio più piccolo: {A} rema fischiettando e tocca terra.",
          "Uno pterodattilo stanco si posa sulla prua ad ali aperte: fa da vela e {A} attraversa comodamente."],
        perde: ["La corrente strappa un remo, poi l'altro, poi la barca: {A} si aggrappa a un ramo e risale."],
        ferito: ["Senza ponte, {A} rema controcorrente e approda con le braccia molli come budini."],
        male: ["La barca finisce in un mulinello pigro a metà fiume: {A} si appisola e aspetta."]
      },
      finale: ["Il fiume passa dietro il muro: {A} dà l'ultima remata e la barca attracca nel parcheggio.",
        "La barca a remi scivola sotto la grata del canale mentre {A} si sdraia sul fondo: è fuori dal parco."] },
    "Tram Storico": { tag: "",
      recinti: {
        ok: ["Il tram scampanella forte, un T-Rex si ferma per abitudine al semaforo e {A} passa.",
          "{A} tira le tende di velluto del tram: un raptor sbircia, non vede niente e si riparte."],
        perde: ["Un collo lungo scambia il filo del tram per spaghetti e lo succhia via: {A} scende."],
        ferito: ["Appeso alla maniglia del tram in curva, {A} arriva con un braccio più lungo dell'altro. ¦ Il destro."]
      },
      ponte: {
        ok: ["Il ponte è crollato, ma il tram ha il suo vecchio viadotto di pietra: {A} lo passa senza un sussulto.",
          "{A} smonta le panche di legno del tram, le mette in fila sul fiume e cammina."],
        perde: ["Le rotaie finiscono nel vuoto: il tram resta a penzolare e {A} fa un salto sull'altra riva."],
        ferito: ["Il tram inchioda davanti al ponte rotto e {A} scende con un bernoccolo d'epoca."],
        male: ["Il tram si ferma al capolinea prima del ponte: la prossima corsa è nel 2050 e {A} si mette a dormire."]
      },
      finale: ["Ultima fermata: parcheggio! Il tram storico frena con un fischio e {A} saluta il parco.",
        "La voce del tram annuncia «Uscita»: le porte si aprono e {A} scende con il biglietto in mano."] },
    "Camion dei Traslochi": { tag: "",
      recinti: {
        ok: ["Il T-Rex si avvicina: {A} apre il portellone, lui si vede nello specchio dell'armadio e si pettina.",
          "Sei raptor attorno a {A}: il camion scarica un divano, quelli ci si accoccolano e si riparte."],
        perde: ["Uno stegosauro trova la poltrona nel cassone, ci si accomoda e non scende: {A} lascia il camion."],
        ferito: ["Curva di corsa: una pila di scatole cade su {A} e sul naso spunta un bozzo «FRAGILE»."]
      },
      ponte: {
        ok: ["Il ponte è nel fiume: {A} stende i materassi del camion sull'acqua e attraversa rimbalzando.",
          "Buco al posto del ponte: {A} fa un pilone col pianoforte e ci appoggia sopra il tavolo. ¦ Arredato."],
        perde: ["Il camion sprofonda nel guado e i mobili partono sul fiume: {A} si salva con un comodino."],
        ferito: ["{A} salta sugli scatoloni galleggianti: uno cede e la caviglia si gonfia come un palloncino."],
        male: ["Il camion si ferma a metà fiume: {A} porta il divano sul tetto e accende la radio."]
      },
      finale: ["Il camion dei traslochi arriva al cancello: il guardiano crede a un cambio di casa e {A} passa.",
        "{A} spinge il portone col camion pieno di armadi: con tutto quel peso si apre come una tenda."] },
    "Bicicletta del Postino": { tag: "",
      recinti: {
        ok: ["Saltano i recinti: {A} lancia una cartolina a ogni raptor, che si mette a leggerla. ¦ Posta!",
          "La bici del postino conosce ogni scorciatoia: {A} passa dietro i gabbiotti e non incontra nessuno."],
        perde: ["Un T-Rex che odia le bollette si prende la bici del postino: {A} gliela lascia volentieri."],
        ferito: ["La borsa delle lettere sbatte sulla schiena di {A} a ogni pedalata per tutto il parco."]
      },
      ponte: {
        ok: ["La posta arriva ovunque: la bici del postino corre sul tronco caduto con {A} e le lettere.",
          "{A} consegna un pacco al barcaiolo, che per ringraziare traghetta tutto, bici compresa."],
        perde: ["Le borse si riempiono al guado e portano giù la bici: {A} salva solo un francobollo."],
        ferito: ["Il cestino si riempie d'acqua nel guado e {A} finisce con un raffreddore espresso."],
        male: ["{A} si mette a smistare lettere sulla riva, senza nessuna fretta di arrivare."]
      },
      finale: ["La bici della posta consegna puntuale: {A} arriva al parcheggio come una raccomandata.",
        "Il guardiano vede la posta in bici, spera nel suo pacco e spalanca: {A} scivola fuori."] },
    "Trattorino della Fattoria": { tag: "",
      recinti: {
        ok: ["Il trattorino va piano, ma puzza di stalla: i raptor girano al largo e {A} se ne va in pace.",
          "Un triceratopo sbarra il viale: {A} gli lancia fieno e lui segue il trattorino buono come una mucca."],
        perde: ["Nel parapiglia le galline della fattoria covano il sedile del trattorino: {A} le lascia fare e corre."],
        ferito: ["A dieci all'ora, {A} salta a ogni sasso del trattorino e adesso ha il mal di schiena."]
      },
      ponte: {
        ok: ["Ponte crollato: il trattorino ara un sentiero fino al guado basso, e {A} passa senza bagnarsi.",
          "Il ponte non c'è: il trattorino mette un tronco di traverso sul fiume e {A} ci passa sopra."],
        perde: ["Le ruote si piantano nel guado e il fango si tiene il trattorino: {A} esce con stivali di melma."],
        ferito: ["Il trattorino guada sotto le fronde e un ramo lascia a {A} un bel bernoccolo."],
        male: ["Il trattorino si spegne in mezzo al fiume: {A} conta le libellule finché arrivano aiuti."]
      },
      finale: ["Lento ma testardo, il trattorino sfonda la siepe del parcheggio e {A} scende con un fiore in bocca.",
        "Il guardiano vede il trattorino, pensa al solito giro del giardino e lascia passare {A}."] },
    "Carro di Fieno": { tag: "",
      recinti: {
        ok: ["Il T-Rex arriva: {A} si butta nel carro di fieno, che parte in discesa come un divano a rotelle.",
          "Un triceratopo mangia il fieno da dietro e, masticando, spinge il carro e {A} fino al viale."],
        perde: ["Uno stegosauro si tuffa nel fieno per un pisolino, il carro non va più e {A} scende."],
        ferito: ["{A} esce dal carro in fuga starnutendo a raffica, con la paglia nei capelli. ¦ Salute."]
      },
      ponte: {
        ok: ["{A} butta le balle di fieno nel fiume e ci cammina sopra fino all'altra riva.",
          "Il carro di fieno galleggia come un'isola: {A} dorme sul cuscino e si sveglia dall'altra parte."],
        perde: ["Il fieno si imbeve d'acqua, il carro va giù come un sasso e {A} si salva in groppa a un ceppo."],
        ferito: ["Al guado il fieno bagnato si incolla a {A}: un covone che cammina e si gratta dappertutto."],
        male: ["Il carro sbanda davanti al ponte rotto, il fieno fa da cuscino e {A} aspetta i soccorsi."]
      },
      finale: ["Il carro di fieno scende l'ultima collina, sfonda la sbarra come una nuvola e {A} starnutisce fuori.",
        "Il guardiano manda il carro di fieno alla stalla fuori dal parco e {A} esce sotto la paglia."] },
    "Aliante": { tag: "",
      recinti: {
        ok: ["{A} si lancia dalla torretta con l'aliante e passa in silenzio sopra un T-Rex che non capisce.",
          "L'aliante fa un giro in tondo, i raptor lo seguono con gli occhi, cadono storditi e {A} va lontano."],
        perde: ["Uno pterodattilo s'innamora dell'aliante e lo porta a ballare: {A} scende giusto in tempo."],
        ferito: ["L'aliante scende a capofitto e {A} si ritrova lo stomaco ancora lassù."]
      },
      ponte: {
        ok: ["Il fiume senza ponte? Per l'aliante è una pozzanghera: {A} fa un cerchio elegante e atterra.",
          "L'aliante trova una bolla d'aria calda, sale e {A} sorvola il fiume senza un sospiro."],
        perde: ["Sul fiume manca il vento all'ultimo: l'aliante fa il bagno e {A} guadagna la riva a bracciate."],
        ferito: ["L'aliante atterra strisciando oltre il fiume e {A} diventa verde come un'insalata."],
        male: ["L'aliante si incastra in cima a una palma: {A} resta lassù come un uccellino nel nido."]
      },
      finale: ["L'aliante plana oltre il muro senza un rumore: {A} atterra accanto all'autobus di casa.",
        "Ultima corrente d'aria: l'aliante scavalca l'uscita e {A} tocca terra al parcheggio. ¦ Morbido."] },
    "Monociclo Elettrico": { tag: "",
      recinti: {
        ok: ["Il piazzale è pieno di zampe: il monociclo fa bip, {A} si piega avanti e parte davanti a tutti.",
          "{A} fa lo slalom col monociclo tra le zampe del collo lungo senza cadere una volta."],
        perde: ["Il monociclo fa bip bip e si spegne, un raptor se lo porta via come giocattolo: {A} scappa."],
        ferito: ["Il monociclo vede un T-Rex e frena di colpo, {A} no: atterra di pancia nel prato."]
      },
      ponte: {
        ok: ["Del ponte resta un tubo stretto: il monociclo si bilancia da solo e porta {A} dall'altra parte.",
          "Il monociclo galleggia come un salvagente e {A} pagaia sul fiume senza fatica."],
        perde: ["Sul tronco il monociclo va in tilt e finisce in acqua: {A} si aggrappa al tronco e passa."],
        ferito: ["L'equilibrio sul tronco è così teso che a {A} restano i polpacci di legno."],
        male: ["La batteria si spegne in mezzo al ponte rotto: {A} resta in equilibrio e aspetta un aiuto."]
      },
      finale: ["Con l'ultima tacca il monociclo passa la sbarra e {A} fa due giri di gioia nel parcheggio.",
        "Il guardiano non capisce come il monociclo stia in piedi, resta a bocca aperta e {A} sfila."] },
    "Pullman dei Pensionati": { tag: "",
      recinti: {
        ok: ["I pensionati offrono caramelle a un T-Rex, lui mastica e il pullman riparte con {A}.",
          "Una signora fa una sciarpa al volo per un cucciolo: la mamma, commossa, lascia passare {A}."],
        perde: ["Uno stegosauro vuole fare la gita, occupa tutti i sedili e {A} deve scendere."],
        ferito: ["I pensionati cantano in coro per non avere paura: a {A} scoppia il mal di testa."]
      },
      ponte: {
        ok: ["Un pensionato ricorda un guado del 1968: il pullman lo trova e {A} passa.",
          "I pensionati buttano le sdraio nel fiume, ne fanno un sentiero e {A} ci cammina sopra."],
        perde: ["Il pullman si impantana e i pensionati aprono il picnic: {A} lascia i panini e passa a bracciate."],
        ferito: ["Al guado una signora copre {A} con tre maglioni: il caldo fa girare la testa."],
        male: ["Fermi davanti al fiume, i pensionati cercano qualcuno per la briscola: {A} gioca fino a notte fonda."]
      },
      finale: ["È ora di pranzo: il guardiano vede il pullman e apre in un attimo. {A} esce col cestino.",
        "Il pullman dei pensionati entra nel parcheggio cantando e {A} scende pieno di biscotti."] },
    "Barca a Vela": { tag: "",
      recinti: {
        ok: ["Un T-Rex starnutisce, la vela si gonfia e {A} sfreccia via dal laghetto.",
          "La barca taglia il canale grande e {A} saluta i raptor, che non sanno nuotare."],
        perde: ["Uno pterodattilo usa la vela come amaca, la strappa tutta e {A} abbandona la barca."],
        ferito: ["A vele spiegate il palo della vela gira di scatto e {A} si fa un bel bernoccolo sulla zucca."]
      },
      ponte: {
        ok: ["Il fiume senza ponte? Un soffio di vento, la vela si tende e {A} approda in due virate.",
          "Niente vento, finché un collo lungo soffia sulla vela per gioco: {A} attraversa il fiume."],
        perde: ["Sotto il ponte rotto l'albero si spezza sulle travi: {A} raggiunge la riva a bracciate."],
        ferito: ["Sul fiume {A} si arrotola nella vela e arriva con la schiena a cavatappi."],
        male: ["Calma piatta sotto il ponte crollato: {A} schiaccia un pisolino finché torna il vento."]
      },
      finale: ["Arriva il vento giusto, la barca a vela risale il canale fino al parcheggio e {A} scende.",
        "La barca a vela entra nella fontana dell'uscita con le vele gonfie: {A} salta sull'asfalto. ¦ Terra!"] },
    "Lama da Soma": { tag: "",
      recinti: {
        ok: ["Il lama ha i bagagli di {A} sul dorso e sputa sul naso al primo raptor che si avvicina.",
          "Il lama fissa il T-Rex che punta {A} con un disprezzo tale che quello cambia strada."],
        perde: ["Il lama mette il pranzo davanti a tutto, bruca l'aiuola e {A} si mette lo zaino in spalla."],
        ferito: ["Il lama offeso sputa per sbaglio in un occhio di {A}, che scappa strizzandolo."]
      },
      ponte: {
        ok: ["Il lama annusa le rocce, trova un passaggio sopra il fiume e {A} lo segue senza cadere.",
          "Il lama salta di pietra in pietra con lo zaino sul dorso e {A} dietro. ¦ Agile."],
        perde: ["Il lama vede il fiume, punta i piedi e torna indietro coi bagagli: {A} guada a mani vuote."],
        ferito: ["Il lama si scrolla dopo il guado: la doccia fredda lascia a {A} il naso che cola."],
        male: ["Il lama si accuccia sul prato davanti al ponte rotto: {A} gli si appoggia e aspetta."]
      },
      finale: ["Il lama guarda il guardiano dall'alto in basso, quello si scansa e {A} passa.",
        "Ultimo sentiero di montagna: il lama scavalca il muretto e {A} si lascia il parco alle spalle."] },
    "Pattini a Rotelle": { tag: "",
      recinti: {
        ok: ["Suona l'allarme: {A} si allaccia i pattini e scivola sul marmo del piazzale tra le zampe.",
          "I dinosauri escono: coi pattini {A} fa una piroetta, il T-Rex resta a bocca aperta e applaude."],
        perde: ["Tutti in fuga: un raptor tira i lacci dei pattini e se li porta via come trofeo. {A} corre in calzini."],
        ferito: ["Pattini ai piedi, via di corsa: {A} finisce nelle ortensie e ha petali nelle orecchie."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} pattina sul tubo del fiume, a braccia aperte, come un acrobata. ¦ Che classe.",
          "Senza ponte, {A} prende velocità sul pontile, salta e atterra di là sulle rotelle. ¦ Tre stelle."],
        perde: ["{A} passa il fiume senza ponte sui sassi: un pattino casca, l'altro lo segue e via a piedi nudi."],
        ferito: ["Coi pattini sul tronco al posto del ponte, {A} scivola e finisce a sedere nell'acqua bassa."],
        male: ["I pattini scivolano sul moncone del ponte: {A} si abbraccia al palo e non si muove più da lì."]
      },
      finale: ["Ultima discesa: {A} arriva all'uscita sui pattini e frena contro il cuscino dei soccorritori.",
        "Coi pattini {A} si aggrappa al furgoncino dei gelati e supera l'uscita a rimorchio. ¦ Un cono!"] },
    "Carrello della Spesa": { tag: "",
      recinti: {
        ok: ["Escono i dinosauri: un T-Rex infila il naso nel carrello in cerca di offerte, non ne trova e {A} scappa.",
          "Raptor in coda! {A} molla dal carrello uno scontrino di tre metri, loro ci si arrotolano e addio."],
        perde: ["Nel fuggi fuggi la rotella difettosa fa di testa sua e il carrello finisce tra le zampe: {A} va a piedi."],
        ferito: ["Recinti giù: il carrello tira sempre a sinistra: {A} fa mezzo parco di traverso, col torcicollo."]
      },
      ponte: {
        ok: ["Niente ponte: {A} riempie il carrello di noci di cocco vuote e galleggia di là come una boa.",
          "Ponte crollato, restano due cavi: il carrello ci mette le rotelle e {A} passa come su rotaie."],
        perde: ["Il carrello scende la riva senza ponte e va sott'acqua con la moneta dentro: {A} nuota."],
        ferito: ["Il carrello sobbalza sulle assi del ponte rotto: a {A} restano i quadratini della griglia sul sedere."],
        male: ["Il carrello si incaglia su un sasso in mezzo al fiume senza ponte: {A} ci fa la siesta dentro."]
      },
      finale: ["Il carrello con la rotella storta fa tre giri su sé stesso, infila l'uscita e {A} è fuori. ¦ Spesa fatta.",
        "Il carrello arriva lanciato, urta il cancello che si spalanca, e {A} è fuori. ¦ Resta la moneta."] },
    "Triciclo": { tag: "",
      recinti: {
        ok: ["Salta la corrente: {A} pedala sul triciclo così piano che i dinosauri lo prendono per un cespuglio.",
          "Fuga! {A} passa sul triciclo sotto la pancia di un collo lungo, che neanche abbassa gli occhi."],
        perde: ["Cancelli aperti: un T-Rex pesta una ruota del triciclo, che non gira più. {A} lo lascia e va a piedi."],
        ferito: ["Pedalando sul triciclo in fuga {A} si dà le ginocchia sul mento, pedalata dopo pedalata."]
      },
      ponte: {
        ok: ["Ponte crollato, restano due assi: le tre ruote del triciclo ci stanno giuste e {A} passa.",
          "Senza ponte, {A} si mette il triciclo in spalla, attraversa sui sassi e riparte di là."],
        perde: ["Il triciclo perde una ruota sulle assi al posto del ponte e finisce in acqua: {A} prosegue a piedi."],
        ferito: ["Il triciclo attraversa il fiume senza ponte sui sassi, ma ogni sasso è un colpo nel sedere di {A}."],
        male: ["Il triciclo si impunta a metà delle assi del ponte rotto: {A} ci resta, pedalando nel vuoto."]
      },
      finale: ["Il triciclo entra nel parcheggio con tanta calma che i soccorritori si commuovono: {A} è fuori.",
        "Con un trillo di campanello il triciclo passa l'uscita e {A} batte tutti i veicoli veloci."] },
    "Skateboard": { tag: "",
      recinti: {
        ok: ["Suona l'allarme: {A} salta sullo skate, scavalca con un colpo di tacco la coda di uno stegosauro e via.",
          "Fuga! Un raptor piccolino vuole salire sullo skate: {A} gli fa fare un giro e la mamma apre un varco."],
        perde: ["Tutti in fuga: lo skate scappa dai piedi, un T-Rex ci sale sopra e se ne va pattinando. {A} continua a piedi."],
        ferito: ["Salta la corrente: lo skate si pianta di colpo, {A} no: atterra nell'aiuola con un rametto tra i capelli."]
      },
      ponte: {
        ok: ["Del ponte resta il corrimano: {A} ci scivola sopra con lo skate, braccia aperte, fino di là.",
          "Niente ponte: un collo lungo sta bevendo, {A} gli scivola lungo la schiena con lo skate fino di là."],
        perde: ["Il salto sul ponte rotto riesce a {A} ma non allo skate, che finisce in acqua e se ne va."],
        ferito: ["Lo skate salta il buco del ponte a metà: {A} arriva di là con uno strappo nei pantaloni."],
        male: ["Lo skate si incastra tra due assi del ponte rotto: {A} ci si accomoda come su una panchina e aspetta."]
      },
      finale: ["Ultima scalinata del parco: {A} la fa sul corrimano con lo skate e atterra nel parcheggio. ¦ Dieci!",
        "Lo skate fila sotto la sbarra dell'uscita, {A} la scavalca con un salto e ci ricade sopra."] },
    "Passeggino Doppio": { tag: "",
      recinti: {
        ok: ["Dinosauri nel piazzale: {A} si siede sul passeggino, lo spinge coi piedi e scende la discesa fischiando.",
          "Caos in piazza: nel passeggino {A} sembra un bebè gigante e i dinosauri, inteneriti, fanno largo."],
        perde: ["Fuga generale: un triceratopo trova i biscotti nel passeggino e se lo porta via col muso. {A} scende."],
        ferito: ["Il passeggino doppio prende velocità: {A} finisce con la merenda di qualcuno in faccia."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} mette il passeggino sul tronco, una ruota per lato, e lo attraversa spingendo.",
          "Senza ponte, {A} toglie le ruote al passeggino e usa la cappotta come barca. ¦ Capitano!"],
        perde: ["Il passeggino doppio fa da zattera sul fiume senza ponte, ma imbarca acqua: {A} nuota l'ultimo tratto."],
        ferito: ["Il passeggino attraversa il fiume senza ponte, ma i due sedili sono pozzanghere: {A} ha il sedere a mollo."],
        male: ["Il passeggino si incastra tra le assi del ponte rotto: {A} fa un pisolino e aspetta."]
      },
      finale: ["Il passeggino rotola fino all'uscita: una mamma soccorritrice scambia {A} per il suo bebè. ¦ Coccole!",
        "Con le quattro ruote che cigolano il passeggino passa il cancello: {A} è fuori e ha anche la merenda."] },
    "Sedia da Ufficio con le Rotelle": { tag: "",
      recinti: {
        ok: ["Cancelli aperti: {A} si dà la spinta sulla sedia e sfreccia nei corridoi del museo, stretti per un T-Rex.",
          "Dinosauri in vista! {A} fa girare la sedia a trottola, un raptor segue con gli occhi e si addormenta."],
        perde: ["Fuga generale: un triceratopo si accomoda sulla sedia, fa due giri e non la rende più. {A} se la fa a piedi."],
        ferito: ["Escono i dinosauri: la sedia gira e gira durante la fuga: {A} scende che vede tre uscite."]
      },
      ponte: {
        ok: ["Sull'unica asse del ponte, {A} fa rotolare la sedia piano, come in riunione, e arriva di là.",
          "Niente ponte: {A} appende la sedia al filo di una carrucola sul fiume e vola di là. ¦ In trasferta."],
        perde: ["La sedia perde le rotelle sulle assi del ponte rotto e fa il bagno: {A} prosegue a piedi."],
        ferito: ["La sedia passa il ponte a pezzi saltellando: a {A} resta il segno del bullone sul sedere."],
        male: ["La sedia si ferma su un pezzo di ponte in mezzo al fiume: {A} si gira verso il tramonto e aspetta."]
      },
      finale: ["La sedia scende fino al cancello, il guardiano dice «si accomodi» e {A} passa. ¦ Già fatto.",
        "Ultimo colpo di piedi: la sedia passa l'uscita girando e {A} saluta a ogni giro."] },
    "Cavallo a Dondolo": { tag: "",
      recinti: {
        ok: ["Escono i dinosauri: {A} dondola forte sul cavallo di legno e il cavallino avanza a saltelli tra i dinosauri.",
          "In piazza c'è il panico: un T-Rex resta incantato a guardare il dondolo e {A} passa piano."],
        perde: ["Recinti giù: uno stegosauro inciampa nel cavallo a dondolo e gli spacca i pattini. {A} continua a piedi."],
        ferito: ["Il dondolo va avanti e indietro: {A} arriva fuori dal piazzale con la testa che ondeggia."]
      },
      ponte: {
        ok: ["Ponte crollato: il cavallo di legno galleggia e {A} gli sta in sella, remando con le mani. ¦ Yahoo!",
          "Ponte crollato: il cavallo a dondolo fa da zattera, {A} lo tiene per le orecchie e tocca l'altra riva."],
        perde: ["Il cavallo di legno scende il fiume senza ponte per conto suo: {A} si tiene a un ramo e nuota."],
        ferito: ["Il cavallo di legno galleggia sul fiume senza ponte, ma rolla: {A} arriva con lo stomaco sottosopra."],
        male: ["Il cavallo a dondolo si ferma su un banco di sabbia senza ponte: {A} dondola lì, in attesa."]
      },
      finale: ["Dondolo dopo dondolo il cavallino di legno passa il cancello: {A} è fuori, sotto gli occhi di tutti.",
        "Il cavallo a dondolo prende velocità in discesa, impenna sull'ultimo dosso e {A} salta fuori dal parco."] },
    "Monociclo": { tag: "",
      recinti: {
        ok: ["Recinti giù: {A} pedala sul monociclo a braccia larghe e il T-Rex aspetta che cada. Non cade.",
          "Dinosauri in piazza! {A} ondeggia così tanto che nessun raptor capisce da che parte va, e passano oltre."],
        perde: ["Suona l'allarme: un triceratopo infilza il monociclo sul corno come un trofeo e se ne va. {A} parte a piedi."],
        ferito: ["Tutti in fuga: l'equilibrio costa: {A} arriva con le braccia ancora larghe e non riesce ad abbassarle."]
      },
      ponte: {
        ok: ["Del ponte resta una corda: {A} la percorre col monociclo, come al circo, tra le rane che applaudono.",
          "Niente ponte: {A} pedala su un tronco che gira nell'acqua, ruota contro ruota, e arriva di là."],
        perde: ["Il monociclo cade dal ponte rotto con un plop e se ne va col fiume: {A} passa a piedi sulle assi."],
        ferito: ["Sul ponte a pezzi {A} fa il numero completo: arriva di là con le gambe che pedalano da sole."],
        male: ["La ruota si incastra tra le assi del ponte rotto: {A} si siede sul sellino e aspetta, in equilibrio."]
      },
      finale: ["Il guardiano crede sia arrivato il circo, spalanca il cancello e {A} passa. ¦ Senza biglietto.",
        "Ultimo numero: il monociclo salta la sbarra dell'uscita e {A} ringrazia il pubblico."] },
    "Carriola": { tag: "",
      recinti: {
        ok: ["Recinti giù: un cucciolo di triceratopo zoppica, {A} lo mette in carriola e la mamma fa strada a tutti e due.",
          "Dinosauri fuori! {A} riempie la carriola di mele, ne lancia una ogni tanto e quelli restano a masticare."],
        perde: ["Suona l'allarme: un raptor si fa un giro dentro la carriola e non vuole più scendere. {A} va a piedi."],
        ferito: ["Tutti in fuga: la carriola sobbalza per il piazzale: {A} arriva in fondo con la voce che trema."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} rovescia la carriola sul buco, ci cammina sopra e poi se la riprende.",
          "Niente ponte: la carriola di ferro fa da barchetta, {A} rema con la pala e arriva di là."],
        perde: ["La carriola si ribalta sulle assi del ponte rotto, finisce in acqua ruota in su: {A} va a piedi."],
        ferito: ["{A} spinge la carriola sul fondo basso dove c'era il ponte: arriva di là con le braccia da gorilla."],
        male: ["La ruota si buca a metà guado, ponte non ce n'è: {A} si accomoda nella carriola come in vasca e aspetta."]
      },
      finale: ["La carriola salta sul dosso, vola sopra la sbarra e {A} atterra nel mucchio di fieno del parcheggio.",
        "La carriola prende l'ultima discesa con {A} dentro e taglia il nastro dell'uscita."] },
    "Macchinina a Gettone": { tag: "",
      recinti: {
        ok: ["Salta la corrente: {A} infila un gettone e la macchinina fa la sua musichetta, che incanta un T-Rex.",
          "La macchinina a gettone ha le ruotine e la discesa fa il resto: {A} fila via canticchiando."],
        perde: ["Cancelli aperti: finisce il gettone e un raptor si siede al posto di guida della macchinina. {A} va a piedi."],
        ferito: ["La macchinina a gettone sobbalza tra i dinosauri: {A} finisce con la musichetta in testa."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} infila un gettone, la macchinina parte con la sirenetta e passa sulle due assi.",
          "Senza ponte, la macchinina di plastica galleggia e {A} rema con la bandierina. ¦ Ahoy!"],
        perde: ["La macchinina a gettone galleggia sul fiume senza ponte, fa bip e affonda: {A} nuota."],
        ferito: ["La macchinina passa il fiume galleggiando, ma la musica riparte a ripetizione: {A} ha il mal di testa."],
        male: ["Il gettone finisce a metà delle assi del ponte rotto: {A} resta lì, con la musichetta spenta."]
      },
      finale: ["La macchinina a gettone arriva all'uscita con l'ultima monetina: {A} è fuori a ritmo di musica.",
        "L'ultimo gettone: la macchinina accende le lucine, parte la musichetta, buca il nastro e {A} è fuori."] },
    "Tartaruga Gigante": { tag: "",
      recinti: {
        ok: ["Cancelli aperti: la tartaruga tira dentro la testa, {A} si nasconde dietro il guscio e i raptor passano oltre.",
          "Caos in piazza: un T-Rex scambia la tartaruga per un sasso, {A} le sta in groppa immobile e passano."],
        perde: ["Nel parapiglia la tartaruga trova l'orto del parco, entra tra le lattughe e non esce più: {A} parte a piedi."],
        ferito: ["Dinosauri nel piazzale: la fuga è così lenta e ondeggiante che {A} si addormenta, casca e fa un bernoccolo."]
      },
      ponte: {
        ok: ["Ponte crollato? La tartaruga nuota benissimo: {A} viaggia sul guscio come su un traghetto.",
          "Niente ponte: la tartaruga chiama le parenti, si mettono in fila e {A} cammina sui gusci."],
        perde: ["La tartaruga vede l'acqua, ci si tuffa e va a salutare i cugini: {A} passa sulle assi del ponte."],
        ferito: ["Ponte crollato: la tartaruga attraversa il fiume, ma si immerge un momento e {A} spunta con le alghe."],
        male: ["Sotto il ponte rotto la tartaruga si ferma su un sasso a prendere il sole: {A} la imita e aspetta."]
      },
      finale: ["Il guardiano si addormenta ad aspettarla, la tartaruga passa sotto il cancello e {A} è fuori.",
        "Passo dopo passo la tartaruga arriva all'uscita prima che chiuda, con {A} in groppa. ¦ Chi va piano..."] },
    "Auto degli Autoscontri": { tag: "r",
      recinti: {
        ok: ["Dinosauri nel piazzale: {A} parte con l'autoscontro, urta un bidone, rimbalza e finisce già sul viale. ¦ Gol!",
          "Caos in piazza: il paraurti di gomma rimbalza su tutte le zampe e {A} ne esce senza un graffio."],
        perde: ["Fuga generale: l'autoscontro urta un triceratopo, che se lo tiene come giocattolo. {A} scende."],
        ferito: ["Escono i dinosauri: l'autoscontro rimbalza di zampa in zampa e a {A} viene il torcicollo."]
      },
      ponte: {
        ok: ["Ponte crollato: la gomma dell'autoscontro fa da salvagente e {A} attraversa il fiume a galla.",
          "Senza ponte, l'autoscontro va di sasso in sasso, rimbalza con grazia e {A} arriva di là."],
        perde: ["L'autoscontro urta un sasso nel fiume senza ponte, fa un salto e affonda: {A} nuota a riva."],
        ferito: ["L'autoscontro galleggia sul fiume senza ponte, ma gira come una trottola: {A} ha la nausea."],
        male: ["L'autoscontro rimbalza sul ponte rotto e si ferma su un masso: {A} aspetta lì."]
      },
      finale: ["L'autoscontro urta il cancello dell'uscita, che si apre di rimbalzo, e {A} è fuori. ¦ Finalmente!",
        "Con l'ultimo rimbalzo di paraurti la macchinetta atterra nel parcheggio con {A} e le scintille."] },
    "Bastone a Molla per Saltare": { tag: "",
      recinti: {
        ok: ["Recinti giù: {A} saltella sul bastone a molla, boing boing, e scavalca i raptor più bassi.",
          "Tutti scappano: la molla porta {A} sopra la coda di uno stegosauro, che resta sorpreso."],
        perde: ["Suona l'allarme: un raptor strappa di mano il bastone a molla e saltella via fiero. {A} continua a piedi."],
        ferito: ["La molla in fuga rimbalza troppo: {A} ha il singhiozzo a ogni boing, anche da fermi."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} saltella sul bastone di roccia in roccia e arriva di là senza bagnarsi.",
          "Niente ponte: con una molla carica {A} fa un salto da campionato e atterra sull'altra riva."],
        perde: ["La molla si incastra tra due sassi del fiume senza ponte: {A} la lascia lì e nuota."],
        ferito: ["Il bastone a molla salta il fiume senza ponte, ma {A} si prende il manico in faccia: naso rosso."],
        male: ["La molla si rompe sul moncone del ponte: {A} si siede tra le assi e aspetta."]
      },
      finale: ["Un ultimo boing e il bastone a molla scavalca il cancello dell'uscita con {A}. ¦ Olimpico.",
        "A forza di saltelli {A} arriva al parcheggio e il guardiano non sa se ridere o salutare."] },
    "Tosaerba da Giardino": { tag: "",
      recinti: {
        ok: ["Escono i dinosauri: {A} accende il tosaerba, che taglia una siepe e apre la scorciatoia verso il viale.",
          "I dinosauri escono: il tosaerba sbuffa profumo di prato e quelli si fermano ad annusare. {A} va."],
        perde: ["Recinti giù: un triceratopo vuole il sacco d'erba del tosaerba e si porta via tutto. {A} scende."],
        ferito: ["Il tosaerba in fuga sputa erba dappertutto: {A} sembra un cespuglio con le scarpe."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} taglia l'erba alta sulla riva e trova la passerella dei custodi. ¦ Pollice verde!",
          "Senza ponte, il tosaerba sega le liane e fa cadere un tronco sul fiume: {A} passa."],
        perde: ["Il tosaerba tenta il guado al posto del ponte, fa brum brum e va a fondo: {A} nuota."],
        ferito: ["Il tosaerba attraversa le secche dove il ponte è crollato e spruzza: {A} ha alghe fino al collo."],
        male: ["Il tosaerba finisce la benzina a metà dell'asse sul ponte rotto: {A} aspetta lì i soccorsi."]
      },
      finale: ["Il tosaerba arriva all'uscita lasciando una strada di prato perfetto: {A} è fuori, a testa alta.",
        "Il tosaerba si apre una galleria nella siepe di confine e {A} sbuca nel parcheggio. ¦ Scorciatoia."] },
    "Asino Pigro": { tag: "r",
      recinti: {
        ok: ["Tutti in fuga: l'asino non si muove, finché un T-Rex fa «bu»: allora parte come un razzo con {A}.",
          "Dinosauri in piazza! L'asino raglia così forte che i raptor si tappano le orecchie e {A} passa."],
        perde: ["In piena fuga l'asino si ricorda che è l'ora del pisolino e si sdraia: {A} lo lascia dormire."],
        ferito: ["Salta la corrente: l'asino parte a strattoni per una carota: {A} arriva con la schiena a zig zag."]
      },
      ponte: {
        ok: ["Ponte crollato: l'asino conosce il guado da una vita, entra in acqua e {A} passa senza bagnarsi.",
          "Niente ponte: {A} fa penzolare una carota davanti all'asino, che per lei attraversa anche il fiume."],
        perde: ["Davanti al fiume senza ponte l'asino dice di no, gira e torna al chiosco a dormire: {A} nuota."],
        ferito: ["L'asino guada il fiume senza ponte, poi si scrolla a un palmo da {A}: doccia non richiesta."],
        male: ["L'asino si ferma al fresco in mezzo al fiume senza ponte: {A} ci resta e gli fa compagnia."]
      },
      finale: ["L'asino sente il fieno nel parcheggio, finalmente corre e porta {A} oltre il cancello.",
        "L'asino spinge il cancello col muso, piano, con tutta la calma del mondo, e {A} è fuori."] },
    "Scarpe da Corsa Strette": { tag: "",
      recinti: {
        ok: ["Suona l'allarme: {A} allaccia le scarpe strettissime e scappa così veloce che i raptor restano indietro.",
          "Con quelle scarpe fa male stare fermi: {A} corre come il vento tra i dinosauri e non si volta."],
        perde: ["Tutti in fuga: un raptor tira un laccio, le scarpe saltano via e {A} continua in calzini."],
        ferito: ["Fuga di corsa con le scarpe strette: {A} ha due vesciche grandi come monete."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} attraversa sul tronco in punta di piedi: con quelle scarpe non può fare altro.",
          "Niente ponte: {A} prende la rincorsa e le scarpe da corsa fanno il salto del secolo. ¦ Volo!"],
        perde: ["Le scarpe affondano nel fango del fiume senza ponte: {A} le lascia lì e va avanti, coi piedi che ringraziano."],
        ferito: ["Le scarpe si bagnano nel fiume senza ponte e si restringono: {A} cammina come un pinguino."],
        male: ["A metà del ponte rotto i piedi dicono basta: {A} si toglie le scarpe e aspetta lì i soccorsi."]
      },
      finale: ["Le scarpe strette volano sull'ultimo rettilineo: {A} passa l'uscita e se le toglie con un sospiro.",
        "Sprint finale: con le scarpe da corsa {A} batte il cancello che si chiude. ¦ Ahi, però."] },
    "Auto a Pedali": { tag: "",
      recinti: {
        ok: ["Recinti giù: {A} pedala sull'auto a pedali, fa brum brum con la bocca e un raptor si scansa.",
          "Dinosauri in piazza! {A} passa con l'auto a pedali sotto la sbarra bassa dove il T-Rex non entra."],
        perde: ["Suona l'allarme: uno pterodattilo prende l'auto a pedali per un pesce rosso e la porta al nido. {A} va."],
        ferito: ["Tutti in fuga: l'auto a pedali è per bambini: {A} scappa con le ginocchia vicino alle orecchie."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} pedala sul grosso tubo dell'acquedotto con l'auto, che è giusta giusta.",
          "Niente ponte: l'auto a pedali sta su una zattera di ninfee e {A} pedala come un piccolo battello."],
        perde: ["L'auto a pedali si impunta sulle assi del ponte rotto e finisce giù: {A} si aggrappa e risale."],
        ferito: ["{A} passa il guado senza ponte pedalando sott'acqua: arriva con le scarpe che fanno ciac."],
        male: ["I pedali si bloccano a metà fiume senza ponte: {A} suona il clacson finto e aspetta lì."]
      },
      finale: ["Il guardiano vede un'auto a pedali, si commuove, apre il cancello e {A} passa. ¦ Che tenero.",
        "Ultima discesa a piedi larghi: l'auto a pedali sfreccia sotto la sbarra con {A} che fa vroom."] },
    "Carrello dei Bagagli": { tag: "",
      recinti: {
        ok: ["Dinosauri nel piazzale: {A} spinge il carrello dei bagagli, ci salta sopra e fila verso il viale.",
          "Dinosauri in piazza: {A} si appende alla barra dorata del carrello e scivola tra le code. ¦ Check-out."],
        perde: ["Fuga generale: un T-Rex prende il carrello per un vassoio della merenda e se lo tira via. {A} scende."],
        ferito: ["Il carrello prende velocità in discesa: {A} finisce con una valigia in braccio e una in testa."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} aggancia la barra del carrello a una corda tesa e scivola di là. ¦ Teleferica!",
          "Senza ponte, {A} mette il carrello di traverso sul buco, come una passerella, e ci passa."],
        perde: ["Il carrello spinto sul ponte rotto va giù in fiume con le ruote per aria: {A} salta di là."],
        ferito: ["Il carrello attraversa sul tronco al posto del ponte, ma la barra dà un colpo al ginocchio di {A}."],
        male: ["Il carrello si incastra tra le due sponde rotte: {A} ci dorme sopra in attesa dei soccorsi."]
      },
      finale: ["Il carrello dei bagagli arriva all'uscita con {A} in piedi sopra: il facchino guarda e applaude.",
        "Il carrello passa il cancello a tutta, come in aeroporto: {A} è fuori e vuole la mancia."] },
    "Struzzo": { tag: "r",
      recinti: {
        ok: ["Salta la corrente: lo struzzo scambia il T-Rex per un parente antipatico e scappa a razzo con {A}.",
          "Dinosauri fuori! {A} si tiene al collo dello struzzo, che salta tre raptor in un balzo."],
        perde: ["Cancelli aperti: lo struzzo infila la testa in una buca di sabbia e non la tira più fuori. {A} va a piedi."],
        ferito: ["Dinosauri nel piazzale: lo struzzo parte a tutta e a {A} restano piume in bocca per mezza giornata."]
      },
      ponte: {
        ok: ["Ponte crollato: lo struzzo prende la rincorsa, apre le ali piccole, che servono eccome, e {A} è di là.",
          "Niente ponte: lo struzzo guada a passi lunghissimi e {A} sta in alto a indicargli i sassi."],
        perde: ["Lo struzzo arriva al ponte rotto, fa dietrofront e torna al recinto: {A} nuota."],
        ferito: ["Lo struzzo salta il fiume senza ponte e frena: {A} finisce con un abbraccio al collo e il naso ammaccato."],
        male: ["Lo struzzo si ferma su un isolotto, di ponte neanche l'ombra: {A} lo gratta sul collo e aspetta."]
      },
      finale: ["Lo struzzo vede la bandierina dell'uscita, accelera come un matto e {A} è fuori dal parco.",
        "Lo struzzo salta il cancello chiuso con un colpo d'ali e {A} atterra fuori ancora aggrappato al collo."] },
    "Sacco per la Corsa coi Sacchi": { tag: "",
      recinti: {
        ok: ["Escono i dinosauri: {A} si infila nel sacco e saltella così bene che un T-Rex si mette a imitare.",
          "Fuga a saltoni: nel sacco {A} sembra un canguro e i raptor, confusi, lasciano perdere."],
        perde: ["Recinti giù: un triceratopo morde il sacco e lo sfila come un calzino. {A} corre a piedi."],
        ferito: ["Saltellando nel sacco tra i dinosauri {A} si fa una scorpacciata di polvere e tossisce."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} saltella sui sassi col sacco, che fa da paraschizzi. ¦ Campioni si nasce.",
          "Senza ponte, {A} gonfia il sacco d'aria, lo chiude col laccio e ci galleggia sopra."],
        perde: ["Attraversando il fiume senza ponte il sacco si riempie d'acqua: {A} lo lascia andare e nuota."],
        ferito: ["Il sacco tocca l'acqua mentre {A} salta il fiume senza ponte: è pesante e puzza di stagno."],
        male: ["{A} salta il buco del ponte col sacco, atterra su un isolotto e aspetta. ¦ Secondo posto."]
      },
      finale: ["Ultimo saltone: {A} atterra nel sacco oltre il traguardo dell'uscita. ¦ Medaglia d'oro!",
        "Il sacco non ha mai vinto niente fino a oggi: {A} passa il cancello saltellando tra gli applausi."] },
    "Monopattino del Nipotino": { tag: "",
      recinti: {
        ok: ["Suona l'allarme: {A} monta sul monopattino del nipotino e scatta, con il campanellino a tutto volume.",
          "Caos in piazza: il monopattino è così piccolo che i dinosauri non lo vedono e {A} fila via."],
        perde: ["Tutti in fuga: un T-Rex schiaccia il monopattino del nipotino come una sottiletta. {A} si affida alle scarpe."],
        ferito: ["Il monopattino del nipotino è basso: {A} si piega in due e resta col mal di schiena."]
      },
      ponte: {
        ok: ["Ponte crollato: {A} dà la spinta sul tronco e il monopattino lo percorre come un razzo.",
          "Senza ponte, {A} si mette il monopattino sotto il braccio e passa sui sassi come un atleta."],
        perde: ["Il monopattino scivola dal tronco sul fiume senza ponte: {A} si aggrappa e passa, il monopattino no."],
        ferito: ["Il monopattino salta le assi del ponte rotto, ma {A} atterra di sedere. ¦ Ahi ahi."],
        male: ["Il monopattino si impunta tra le assi del ponte rotto: {A} si siede lì ad aspettare il nipotino."]
      },
      finale: ["Il monopattino arriva all'uscita suonando il campanellino: {A} è fuori, e il nipotino non ci crederà.",
        "Ultime spinte e il monopattino passa la sbarra: {A} batte tutti, anche i più attrezzati."] },
    "Tavola da Surf": { tag: "",
      recinti: {
        ok: ["Il piazzale è pieno di bestioni: {A} si lancia con la tavola giù per il fango fino al viale.",
          "L'irrigatore del parco esplode: {A} prende l'onda sulla tavola e i raptor applaudono."],
        perde: ["Un triceratopo scambia la tavola per un osso da masticare: {A} gliela lascia e corre."],
        ferito: ["Sul prato bagnato la tavola parte storta: {A} si ritrova con le ginocchia sbucciate."]
      },
      ponte: {
        ok: ["Il fiume è senza ponte: un collo lungo fa il bagno, {A} surfa sull'onda e arriva a riva.",
          "{A} si sdraia sulla tavola, rema con le braccia e attraversa il fiume senza un brivido."],
        perde: ["Una rapida si porta via la tavola: {A} si aggrappa a un ramo e risale."],
        ferito: ["L'acqua del guado è gelata: {A} scende dalla tavola con la pelle d'oca fino alle sopracciglia."],
        male: ["La tavola finisce in un vortice sotto il ponte rotto: {A} gira in tondo fino all'arrivo dei soccorsi."]
      },
      finale: ["La tavola prende l'ultima onda del canale e scarica {A} sul piazzale del parcheggio.",
        "La tavola scivola giù dalla diga in piedi: {A} atterra davanti al cancello in posa. ¦ Dieci e lode."] },
    "Auto senza Volante": { tag: "",
      recinti: {
        ok: ["L'auto va solo dritto, e dritto c'è il viale: {A} accelera e lascia tutti a bocca aperta.",
          "Il T-Rex chiude la strada: {A} usa il coperchio di una pentola come volante e la macchina, convinta, gira."],
        perde: ["L'auto va dritta tra le gambe di un collo lungo e lì si ferma: {A} la saluta."],
        ferito: ["{A} frena aggrappandosi allo sterzo che non c'è e batte il mento sul cruscotto."]
      },
      ponte: {
        ok: ["Ponte crollato: l'argine fa una curva, l'auto la segue da sola fino al guado e {A} passa.",
          "Sul fiume c'è un tronco di traverso, dritto quanto l'auto: {A} ci passa sopra."],
        perde: ["Al ponte rotto l'auto non può sterzare: tira dritta nel fiume e {A} salta fuori in tempo."],
        ferito: ["Al guado l'auto sbanda e {A} abbraccia il sedile fino a sentire i crampi."],
        male: ["L'auto punta dritta su un isolotto in mezzo al fiume: {A} non può girare e aspetta. ¦ Dritto."]
      },
      finale: ["L'uscita è in linea retta perfetta: l'auto senza volante ci arriva e {A} fa la ola.",
        "Per una volta la strada non ha curve: l'auto senza volante fila sotto la sbarra con {A} a braccia alzate."] },
    "Deltaplano di Lenzuola": { tag: "",
      recinti: {
        ok: ["{A} si lancia dal balcone col deltaplano di lenzuola e il T-Rex lo crede un fantasma.",
          "Il lenzuolo a fiori svolazza e sa di bucato: un collo lungo si gode il profumo e {A} passa."],
        perde: ["Una raffica strappa le lenzuola, che finiscono sul muso di un raptor: {A} fila a piedi."],
        ferito: ["Un lenzuolo si impiglia ai piedi di {A}: capitombolo e ginocchia a pois."]
      },
      ponte: {
        ok: ["Il deltaplano prende il vento tra gli argini e {A} passa il fiume leggero come un fazzoletto.",
          "Le lenzuola annodate diventano una corda e {A} fa il funambolo sul fiume."],
        perde: ["Le lenzuola si bagnano a metà volo e precipitano: {A} finisce a nuoto tra i fiorellini."],
        ferito: ["Oltre il fiume il deltaplano plana nelle ortiche: a {A} pizzica ogni centimetro."],
        male: ["Il deltaplano si appende al ponte rotto come il bucato: {A} penzola e aspetta."]
      },
      finale: ["Un soffio di vento, il deltaplano passa sopra il muro e {A} atterra al parcheggio. ¦ Pulito.",
        "Il lenzuolo vola alto sopra il cancello: {A} scende piano e saluta il guardiano."] },
    "Zattera di Bottiglie": { tag: "",
      recinti: {
        ok: ["Il caos scoppia: {A} spinge la zattera di bottiglie nel canale e il tintinnio stordisce i raptor.",
          "La zattera dondola sul laghetto e {A} saluta un T-Rex che non vuole bagnarsi i piedi."],
        perde: ["Un raptor appassionato di bottiglie le stappa una per una: la zattera affonda e {A} si tuffa."],
        ferito: ["Fuga sulla zattera: le bottiglie rotolano sotto i piedi e a {A} tremano le gambe per un'ora."]
      },
      ponte: {
        ok: ["La zattera galleggia che è una bellezza: {A} supera il fiume in quattro colpi di remo.",
          "Ogni tappo fa da boa e la zattera non si capovolge mai: {A} approda con calma dove non c'è ponte."],
        perde: ["La corda si slega in mezzo al fiume, le bottiglie partono ognuna per sé e {A} si salva."],
        ferito: ["La zattera sciaborda sul fiume e {A} scende col mal di mare."],
        male: ["La zattera si incastra tra i canneti: {A} scrive un messaggio in bottiglia e aspetta."]
      },
      finale: ["La zattera di bottiglie esce dal parco col fiume, piano, e {A} la lascia al bidone del riciclo.",
        "La corrente porta la zattera dritta al parcheggio: {A} scende e riscuote il vuoto a rendere."] },
    "Lumacone Gigante": { tag: "",
      recinti: {
        ok: ["Il lumacone lascia una scia e i raptor che inseguono {A} fanno il capitombolo del secolo.",
          "Il lumacone sale in verticale sul muro della torre e {A}, lassù, ringrazia la bava."],
        perde: ["Il lumacone trova una lattuga gigante e ci si addormenta: {A} lo lascia sognare."],
        ferito: ["La fuga è lenta e appiccicosa: a forza di staccare le gambe, a {A} vengono i crampi."]
      },
      ponte: {
        ok: ["Il lumacone scende la riva, risale sull'altra appiccicato come un francobollo e {A} è sul guscio.",
          "Il lumacone tira la scia tra due sassi, ne fa un filo di ponte e {A} ci scivola sopra."],
        perde: ["Il lumacone vede il fiume, si chiude nel guscio e rotola in acqua: {A} lo segue a bracciate."],
        ferito: ["La scia del lumacone cola nel guado: {A} fa uno scivolone e si ammacca il sedere."],
        male: ["Il lumacone si incolla a una roccia davanti al fiume: non si stacca, e {A} nemmeno."]
      },
      finale: ["Il lumacone passa sotto il cancello lasciando una striscia lucida: {A} è fuori, e cola ancora bava.",
        "Il guardiano aspetta cinque ore che il lumacone arrivi, poi apre per pietà e {A} passa."] },
    "Bici con la Ruota Sgonfia": { tag: "",
      recinti: {
        ok: ["La bici fa flap flap, un raptor si mette a ballare a tempo e {A} gli pedala davanti senza fretta.",
          "{A} trova la discesa, la ruota sgonfia scende benone e il T-Rex resta indietro."],
        perde: ["Un raptor trova la pompa, gonfia la gomma e parte pedalando: {A} resta a guardare la scena."],
        ferito: ["{A} pedala sulla ruota sgonfia, sente ogni sasso e arriva coi denti che ticchettano."]
      },
      ponte: {
        ok: ["La gomma moscia fa da ventosa sul tronco bagnato: {A} attraversa senza scivolare.",
          "{A} sfila la camera d'aria, la gonfia a fiato e la usa come salvagente sul fiume."],
        perde: ["Sul tronco la ruota si sfila e la bici va in acqua: {A} fa un salto e si salva."],
        ferito: ["La bici salta il buco del ponte e {A} atterra sul sellino. ¦ Che non perdona."],
        male: ["La gomma dice basta davanti al fiume: {A} si siede sul bordo e aspetta un passaggio."]
      },
      finale: ["Flap, flap, flap: la bici arriva al cancello dopo una vita, ma prima dei raptor, con {A}.",
        "{A} spinge la bici a mano oltre la sbarra e tutto il parcheggio fa la ola."] },
    "Liana": { tag: "",
      recinti: {
        ok: ["{A} si aggrappa alla liana, prende lo slancio e passa sopra il T-Rex, che applaude.",
          "La liana dondola sul viale: {A} raccoglie al volo il cappellino di un cucciolo e la mamma fa largo."],
        perde: ["Un collo lungo trova la liana saporita e se la mangia a metà volo: {A} atterra e corre."],
        ferito: ["{A} si dondola con troppa foga scappando e si ritrova le mani tutte scottate."]
      },
      ponte: {
        ok: ["Il ponte non c'è: {A} lancia la liana su un ramo, si dondola oltre il fiume e atterra morbido.",
          "La liana è tesa tra due alberi: {A} fa l'acrobata sul fiume. ¦ Circo gratis."],
        perde: ["La liana si strappa sul ramo marcio: {A} fa un tuffo e raggiunge la riva."],
        ferito: ["Sopra il fiume senza ponte la liana fa un giro di troppo: {A} atterra col capogiro."],
        male: ["La liana si ferma a metà dondolio, sopra il fiume: {A} penzola e aspetta."]
      },
      finale: ["Ultimo volo di liana: {A} scavalca il muro del parco e atterra su un mucchio di foglie. ¦ Olè!",
        "La liana fa il giro completo del cancello e {A} molla la presa proprio sopra il parcheggio."] },
    "Pony del Compleanno": { tag: "",
      recinti: {
        ok: ["Il pony col cappellino a cono fa il giro della torta e porta {A} via al trotto.",
          "Il pony scuote i campanellini, un cucciolo pensa sia festa e lo segue: {A} passa."],
        perde: ["Il pony vede il tavolo della torta e non si sposta più: {A} gli lascia una fetta e va."],
        ferito: ["Il pony delle feste conosce solo il giro in tondo e a {A} viene il capogiro."]
      },
      ponte: {
        ok: ["Il pony, che non sa di essere piccolo, salta il torrente con {A} in sella.",
          "Il pony guada con l'aria del campione, coi palloncini a fargli da boa: {A} passa."],
        perde: ["Il pony dice no al fiume, si mangia il cappellino e torna alla festa: {A} guada a piedi nudi."],
        ferito: ["Il pony si scrolla dopo il guado e la coda frusta il naso di {A}."],
        male: ["Il pony si ferma su un isolotto e si mette in posa: {A} scatta foto e aspetta."]
      },
      finale: ["Il pony sente «tanti auguri» al parcheggio e corre come un campione: {A} è fuori dal parco.",
        "Il guardiano chiede al pony quanti anni compie, si commuove e apre il cancello a {A}."] },
    "Autobus Senza Benzina": { tag: "",
      recinti: {
        ok: ["Il piazzale è un caos: {A} toglie il freno a mano e l'autobus scende in discesa, imprendibile.",
          "Un T-Rex spinge l'autobus col muso per curiosità e {A} viaggia gratis fino al viale."],
        perde: ["Un triceratopo si mette comodo sul sedile di dietro: l'autobus non va più e {A} scende."],
        ferito: ["{A} spinge l'autobus a mano per tutta la salita e adesso sbuffa come una locomotiva."]
      },
      ponte: {
        ok: ["Il ponte è giù: l'autobus prende la discesa, salta il fosso e {A} non paga nemmeno il biglietto.",
          "L'autobus si mette di traverso al fiume e {A} ci cammina sul tetto fino alla riva di là."],
        perde: ["Spinto a mano sulla riva, l'autobus rotola dentro il fiume: {A} fa appena in tempo a mollarlo."],
        ferito: ["Al guado {A} spinge l'autobus e si ritrova con le ginocchia di marmellata."],
        male: ["L'autobus finisce la discesa davanti al ponte rotto e lì resta: {A} fa merenda a bordo."]
      },
      finale: ["Ultima discesa senza un goccio di benzina: l'autobus entra al parcheggio e {A} saluta. ¦ Risparmio.",
        "Davanti al cancello l'autobus prende un sasso, rimbalza e scarica {A} fuori dal parco."] },
    // ---- 🧑‍🔬 La Guida ----
    "Il Ranger Capo": { tag: "",
      persi: {
        ok: ["Sentiero sparito: il ranger annusa una cacca di triceratopo e indica a {A} la strada giusta. ¦ Fresca di stamattina.",
          "Persi nel verde, il ranger si mette il cappello in testa a {A}: «Ora comandi tu». E suggerisce sottovoce."],
        scappa: ["Cartelli mangiati: il ranger parte a cercare il colpevole col blocchetto delle multe e saluta {A}."],
        ferito: ["Nella giungla senza sentiero il ranger taglia per le ortiche: {A} esce con le gambe a pois."],
        male: ["Persi: il ranger fa salire {A} sulla torretta di guardia e tira su la scala. «Regolamento». Si aspetta lì."]
      },
      fiato: {
        ok: ["{A} si scioglie dal caldo: il ranger sa dov'è la cascatella segreta, e ci scappa pure il tuffo dei piedi. ¦ Solo i piedi, da regolamento.",
          "{A} ha la spina nel piede: il ranger la sfila raccontando di quando un raptor gliene tolse una. ¦ Forse."],
        scappa: ["{A} si riprende dai crampi col massaggio del ranger, che poi sente un ruggito e corre a dare una multa."],
        ferito: ["Contro il singhiozzo il ranger grida «T-Rex!»: passa, ma a {A} restano i capelli dritti. ¦ Da regolamento."],
        male: ["{A} ha le vesciche: il ranger ordina riposo nella capanna di servizio, con tisana. Da lì non si muove più."]
      } },
    "La Paleontologa": { tag: "",
      persi: {
        ok: ["Tra le felci la paleontologa legge le impronte come un cartello e accompagna {A} fino al viale. ¦ Scrittura chiara.",
          "È tutto uguale: la paleontologa riconosce un osso che aveva lasciato come segno e rimette {A} sulla via."],
        scappa: ["La paleontologa inciampa in un femore gigante. Per lei è un appuntamento: saluta {A} e scava."],
        ferito: ["La paleontologa fa strada leggendo le rocce, poi ne mette tre nello zaino di {A}. ¦ Schiena da fossile."],
        male: ["Persi: la paleontologa porta {A} nel suo scavo recintato: tè caldo, sedie pieghevoli e addio camminate."]
      },
      fiato: {
        ok: ["{A} ha i piedi cotti: la paleontologa spolvera le piante col pennello morbido e passa tutto. ¦ Reperto salvo.",
          "{A} è senza fiato: la paleontologa mostra un uovo di 70 milioni di anni. «Lui ha aspettato di più»."],
        scappa: ["La paleontologa sbuccia una mela per {A} contro la fame, poi vede un osso nel torsolo e corre al museo."],
        ferito: ["La paleontologa mette sulla fronte accaldata di {A} argilla dello scavo. ¦ Faccia da reperto."],
        male: ["{A} ha la spina nel piede: la paleontologa dice che va estratta con il pennello. Ci vorranno tre giorni."]
      } },
    "Il Bambino che Sa Tutti i Nomi": { tag: "",
      persi: {
        ok: ["Persi: il bambino riconosce il collo lungo Gianfilippo, che va a bere vicino all'uscita. {A} lo segue.",
          "Giungla senza cartelli: il bambino ha la mappa del parco stampata sul pigiama e {A} la legge sulla schiena."],
        scappa: ["Nel fitto della giungla il bambino sente il richiamo di un Parasaurolofo, saluta {A} e va a rispondere."],
        ferito: ["Sentiero perso: il bambino porta {A} in un nido sbagliato. Ora ha le scarpe piene di gusci. ¦ Ops."],
        male: ["Strada persa: il bambino inizia a spiegare a {A} tutti i 900 dinosauri, in ordine. Fine della camminata."]
      },
      fiato: {
        ok: ["{A} ha il singhiozzo: il bambino fa ripetere «Pachicefalosauro» tre volte e passa subito. ¦ Scienza.",
          "{A} trema di spavento: il bambino presta il suo dino di gomma e spiega che il T-Rex ha le braccine. ¦ Braccine corte, coraggio lungo."],
        scappa: ["{A} ha fame: il bambino divide la merenda, poi vede un uovo che si muove e va a fargli da padrino."],
        ferito: ["{A} ha caldo: il bambino fa vento con una foglia piena di formiche. Adesso prude dappertutto."],
        male: ["{A} ha i crampi: il bambino ordina di fare il sasso fino a sera. Da sasso si sta benissimo, e lì si resta."]
      } },
    "L'Addestratrice di Raptor": { tag: "",
      persi: {
        ok: ["Nessuno sa dove andare: l'addestratrice fischia e un raptor trotta davanti, facendo strada a {A}. ¦ A cuccia!",
          "La mappa non serve: il raptor dell'addestratrice segue l'odore dei popcorn e porta {A} sul viale."],
        scappa: ["L'addestratrice vede un raptor senza collare che fa i capricci. Lascia {A}: lui ha bisogno di una scuola."],
        ferito: ["Il raptor dell'addestratrice trova la strada, ma a metà ruba la stringa di {A}. ¦ Una scarpa ciabatta."],
        male: ["Persi: l'addestratrice grida «Resta!» al raptor, ma obbedisce anche {A}, che si siede e non si muove più."]
      },
      fiato: {
        ok: ["{A} ha il singhiozzo: l'addestratrice dice «Fermo!» con la mano alzata, e il singhiozzo ubbidisce.",
          "{A} ha una fame da raptor: l'addestratrice apre il sacchetto dei premietti. Sono biscotti veri."],
        scappa: ["L'addestratrice rimette in forma {A} con un massaggio, poi il suo raptor scappa e lei dietro. ¦ Seduto! Niente."],
        ferito: ["L'addestratrice usa il fischietto a ultrasuoni contro lo spavento di {A}: ora arrivano raptor a salutare."],
        male: ["{A} ha i crampi: l'addestratrice comanda «A terra!» e ci si sta tutta la notte. ¦ Bravissimi tutti."]
      } },
    "La Veterinaria dei Dinosauri": { tag: "",
      persi: {
        ok: ["Persi: la veterinaria fischia e arriva un triceratopo che aveva curato. Accompagna {A} fino al sentiero.",
          "Del viale neanche l'ombra: la veterinaria e {A} seguono un paziente goloso, che torna sempre al chiosco."],
        scappa: ["Tra le liane la veterinaria sente un collo lungo con il mal di gola. Saluta {A}: ha 14 metri da curare."],
        ferito: ["Strada persa: un cucciolo curato dalla veterinaria ringrazia e lecca per sbaglio la faccia di {A}."],
        male: ["Qualcuno ha mangiato i cartelli: la veterinaria trova il suo ambulatorio e ci chiude dentro {A}, al sicuro. ¦ Sala d'attesa."]
      },
      fiato: {
        ok: ["{A} ha una spina nel piede: la veterinaria la toglie in un attimo e regala il biscotto del bravo paziente. ¦ Seduta gratis.",
          "{A} non respira dalla corsa: la veterinaria fa fare «Aaah» e poi porge la borraccia dei triceratopi."],
        scappa: ["{A} guarisce dal singhiozzo, ma a un cucciolo di raptor viene: la veterinaria resta a battergli la schiena."],
        ferito: ["{A} ha i crampi: la veterinaria spalma la pomata per stegosauri. Passano, ma resta addosso odor di palude."],
        male: ["{A} ha la febbre da spavento: la veterinaria ordina riposo nel recinto vuoto delle cure. Fino a domani."]
      } },
    "Il Segugio": { tag: "",
      persi: {
        ok: ["Il segugio annusa la maglietta di {A}, poi il vento, e scodinzola verso il parcheggio. ¦ Naso, promosso.",
          "Alberi a perdita d'occhio: il segugio fiuta gli hot dog e trascina {A} fino al viale dei chioschi."],
        scappa: ["Il segugio fiuta un osso di dieci metri. È il sogno della sua vita: lascia {A} e va a scavare."],
        ferito: ["Il segugio trova la via passando dalla pozza dei maiali: a {A} resta un profumo che non se ne va."],
        male: ["Strada persa: il segugio scambia l'odore di {A} per la pista giusta: tre giri in tondo, poi ci si accampa lì."]
      },
      fiato: {
        ok: ["{A} ha una sete terribile: il segugio porta in bocca una borraccia trovata chissà dove. ¦ Bravo cane!",
          "{A} ha il batticuore dallo spavento: il segugio appoggia il muso sulle ginocchia e sospira. Tutto calmo."],
        scappa: ["Il segugio lecca la spina via dal piede di {A}, poi vede uno scoiattolo e sparisce abbaiando."],
        ferito: ["Contro il caldo il segugio si scrolla fradicio addosso a {A}. ¦ Odore di cane, gratis."],
        male: ["{A} ha i crampi: il segugio si accuccia sulle gambe e russa. Così al calduccio, non ci si alza più."]
      } },
    "L'Esploratore": { tag: "",
      persi: {
        ok: ["Persi nella giungla: l'esploratore lecca un dito, sente il vento e porta {A} proprio sul sentiero.",
          "Cartelli spariti: l'esploratore sale su una palma, vede la ruota panoramica e indica la via a {A}."],
        scappa: ["Persi, l'esploratore scopre un tempio che non c'è sulla mappa. Stringe la mano a {A} e ci entra."],
        ferito: ["Niente sentiero: l'esploratore apre un varco col suo ramo, che torna indietro sul naso di {A}."],
        male: ["Mappa persa: l'esploratore costruisce a {A} una capanna con amaca e cocco. Di lì non si muove più nessuno."]
      },
      fiato: {
        ok: ["{A} ha una sete tremenda: l'esploratore spacca una liana ed esce acqua fresca. Con cannuccia di bambù. ¦ Servizio al tavolo.",
          "{A} non sta in piedi dalla fame: l'esploratore tira fuori dal cappello una barretta del 1998. Ottima. ¦ Scaduta, ma eroica."],
        scappa: ["Passati i crampi di {A}, l'esploratore vede una farfalla mai catalogata e le corre dietro col retino. ¦ Priorità."],
        ferito: ["Contro il caldo l'esploratore mette a {A} un cappello di foglie, con dentro una rana. ¦ La rana è compresa."],
        male: ["{A} ha le vesciche: l'esploratore monta l'amaca e decreta campo base. Il campo base è la fine della fuga."]
      } },
    "La Guardia Forestale": { tag: "",
      persi: {
        ok: ["La guardia forestale guarda il muschio, poi il sole, poi l'orologio: {A} è al viale in un quarto d'ora.",
          "Il verde si chiude dappertutto: la guardia conta gli anelli di un ceppo, trova il nord e guida {A}."],
        scappa: ["La guardia vede un triceratopo che scortica un pino protetto. Tira fuori il verbale e saluta {A}."],
        ferito: ["La guardia indica a {A} la scorciatoia attraverso la resina: ora le dita si incollano tra loro."],
        male: ["Niente sentiero: la guardia porta {A} sulla torretta antincendio: vista splendida, panino e scala ritirata."]
      },
      fiato: {
        ok: ["{A} è in un bagno di sudore: la guardia apre una sorgente segnata sul suo taccuino. ¦ Acqua di montagna.",
          "{A} ha una fame da lupo: la guardia raccoglie more grosse come noci e controlla che siano buone."],
        scappa: ["Curata la spina di {A}, la guardia sente odore di falò abusivo e parte con il fischietto."],
        ferito: ["La guardia usa la linfa di abete sul crampo di {A}: passa, ma ora ha gli aghi incollati ai calzini."],
        male: ["{A} ha le vesciche: la guardia dichiara la zona «protetta», e da lì non ci si muove fino a domani."]
      } },
    "Il Progettista del Parco": { tag: "",
      persi: {
        ok: ["Persi: il progettista ricorda di aver nascosto una porta in un albero finto. {A} passa e trova il sentiero.",
          "Giungla senza cartelli: il progettista conta le rocce finte che ha ordinato e guida {A} fino alla numero 1."],
        scappa: ["Persi, il progettista vede il suo ruscello messo storto. Lascia {A} e va a lamentarsi con il ruscello."],
        ferito: ["Sentiero sparito: il progettista apre una botola «sicura» e {A} finisce nella fontana dei souvenir."],
        male: ["Strada persa: il progettista rinchiude {A} nel plastico gigante in sala mostre. Porta blindata, si aspetta lì."]
      },
      fiato: {
        ok: ["{A} ha caldo: il progettista gira un sasso finto e partono gli spruzzi per le piante. Che meraviglia. ¦ Le piante non si lamentano.",
          "{A} ha i crampi: il progettista trova il tappeto mobile dei turisti e lo accende. ¦ Comodissimo."],
        scappa: ["Passato lo spavento di {A}, il progettista si ricorda dei disegni lasciati sotto la pioggia e corre via."],
        ferito: ["{A} ha fame: il progettista offre la mela di cera del plastico. Al primo morso i denti restano incollati."],
        male: ["{A} ha i crampi: il progettista apre la vetrina del plastico, con poltrona. Fuga finita in esposizione."]
      } },
    "La Pilota dei Soccorsi": { tag: "r",
      persi: {
        ok: ["La pilota dei soccorsi alza un razzo rosso, l'elicottero passa sopra e indica a {A} dove andare.",
          "Solo chiome fino al cielo: la pilota legge la strada dal drone tascabile e la detta a {A}."],
        scappa: ["La pilota sente alla radio che un turista piange su un tetto. Il lavoro chiama: saluta {A} e vola via."],
        ferito: ["L'elicottero della pilota passa bassissimo per mostrare la via: a {A} vola via il cappellino."],
        male: ["Giungla fitta: la pilota cala la corda ma è corta: {A} resta in cima alla collina e si gode il panorama, stop."]
      },
      fiato: {
        ok: ["{A} ha il fiatone: la pilota offre la mascherina d'ossigeno del kit di bordo. ¦ Allacciarsi!",
          "{A} ha una fame nera: la pilota apre i viveri di emergenza, cioccolato e cracker. ¦ Pranzo di bordo."],
        scappa: ["La pilota toglie la spina a {A} con la pinzetta di bordo, poi la radio chiama e lei corre alla pista."],
        ferito: ["Contro il caldo la pilota accende le pale: fresco assicurato, e il ciuffo di {A} punta al cielo."],
        male: ["{A} ha i crampi: la pilota ordina riposo sdraiato sulla barella. Il volo è prenotato per domani."]
      } },
    "Il Cartografo": { tag: "",
      persi: {
        ok: ["Persi: il cartografo disegna la mappa sul momento, con tanto di rosa dei venti. {A} trova il sentiero.",
          "Niente cartelli: il cartografo riconosce una macchia di marmellata sulla carta. «Siamo al bar!», dice a {A}."],
        scappa: ["Il cartografo scopre una collina senza nome, la chiama come sua mamma e resta lì. Ciao {A}."],
        ferito: ["Alberi tutti uguali: il cartografo apre la mappa gigante e il vento la sbatte in faccia a {A}. Naso stampato."],
        male: ["Persi: il cartografo scambia una macchia di caffè per un ponte. {A} finisce su un isolotto, ad aspettare."]
      },
      fiato: {
        ok: ["{A} ha il fiatone: il cartografo trova una scorciatoia tutta in discesa, con panchina a metà. ¦ Lusso.",
          "{A} ha fame: sulla mappa del cartografo c'è un melo segnato con la X. E il melo c'è davvero. ¦ X come merenda."],
        scappa: ["Fatto aria a {A} con la cartina, il cartografo la perde nel vento e corre a riprenderla."],
        ferito: ["Contro il singhiozzo il cartografo fa annusare l'inchiostro: passa, ma a {A} resta il naso blu. ¦ Coordinate: sul naso."],
        male: ["{A} ha i crampi: il cartografo disegna un divano sulla mappa e lì si resta stesi. ¦ Scala uno a uno."]
      } },
    "La Scout con Cento Medaglie": { tag: "",
      persi: {
        ok: ["Il buio tra le liane non la ferma: la scout ha la medaglia in orientamento e {A} la segue cantando.",
          "La scout confronta il muschio con la sua bussola di latta, annuisce e {A} trova il viale al primo colpo."],
        scappa: ["La scout vede una tartaruga da aiutare ad attraversare. È la medaglia 101: lascia {A} e va."],
        ferito: ["La scout segna la strada legando nodi a tutto, anche alle stringhe di {A}. Ora si cammina a passettini."],
        male: ["Persi: la scout pianta la tenda perfetta, con la bandierina: dentro si sta così bene che {A} non esce più."]
      },
      fiato: {
        ok: ["{A} ha i crampi: la scout usa la tecnica della medaglia 37, massaggio e una barretta. ¦ Promozione!",
          "{A} si squaglia: la scout bagna il suo fazzolettone nel ruscello e fa un turbante fresco."],
        scappa: ["La scout rimette in piedi {A} con una tisana, poi vede una medaglia da conquistare e saluta."],
        ferito: ["{A} ha il singhiozzo: la scout fa trattenere il fiato fino a cento. Passa, ma la faccia resta viola."],
        male: ["{A} ha le vesciche: la scout fa il nido di rami e spiega le regole del campo. Regola uno: restare."]
      } },
    "Il Domatore del Circo": { tag: "r",
      persi: {
        ok: ["Sentiero sparito: il domatore schiocca le dita e uno pterodattilo indica la strada con l'ala. {A} segue. ¦ Inchino.",
          "Giungla fitta: il domatore mette in fila tre dinosauri curiosi, che spianano un viale per {A}."],
        scappa: ["Bivio mai visto: il domatore trova un raptor che sa fare la verticale. Ci vede un futuro: saluta {A} e resta."],
        ferito: ["Sentiero sparito: il domatore fa salire {A} su un collo lungo per guardare. Ora ha le vertigini."],
        male: ["Persi: il domatore mette {A} nel cerchio di sicurezza in cima alla roccia. Da lì non si scende: applausi."]
      },
      fiato: {
        ok: ["{A} ha i piedi gonfi: il domatore fa «Op là!» e un cucciolo di triceratopo offre un passaggio.",
          "{A} trema di paura: il domatore ordina «Seduto!» al dinosauro, che ubbidisce. Il respiro torna. ¦ Funziona pure sul cuore."],
        scappa: ["Curato il singhiozzo di {A} con uno schiocco di frusta in aria, il domatore parte a montare il suo circo."],
        ferito: ["{A} casca dal sonno: il domatore suona la trombetta del circo. Ora ha gli occhi a palla. ¦ Sveglissimi."],
        male: ["{A} ha i crampi: il domatore stende la rete del trapezio. Ci si dondola così bene che si resta lì. ¦ Applausi."]
      } },
    "L'Alpinista": { tag: "",
      persi: {
        ok: ["Strada persa: l'alpinista si arrampica sulla roccia, vede il viale da lassù e grida a {A} dove andare.",
          "La giungla non ha un'uscita da terra: l'alpinista guarda dall'alto e guida {A} a gesti fino al viale."],
        scappa: ["L'alpinista scorge una parete mai scalata da nessuno. Stringe la mano a {A} e sale."],
        ferito: ["L'alpinista lega {A} in cordata e parte a passo di salita: ora ha il segno della corda in vita."],
        male: ["Persi: l'alpinista porta {A} su una sporgenza col panorama, poi la corda cade di sotto. Si resta a guardare."]
      },
      fiato: {
        ok: ["{A} ha il fiatone: l'alpinista insegna il passo lento del ghiacciaio e il cuore rallenta.",
          "{A} trema di spavento: l'alpinista lega un moschettone allo zaino e dice «Ora sei al sicuro». Funziona."],
        scappa: ["L'alpinista passa a {A} cioccolata e frutta secca, poi sente di una cima nuova e prende la corriera."],
        ferito: ["Contro il caldo l'alpinista presta a {A} il passamontagna di riserva. ¦ Sudore raddoppiato."],
        male: ["{A} ha la spina nel piede: l'alpinista dichiara bivacco e apre il sacco a pelo. Si aspetta lì."]
      } },
    "La Botanica": { tag: "",
      persi: {
        ok: ["Viale nascosto: la botanica sa che il muschio cresce a nord e porta {A} sul sentiero senza un graffio.",
          "Cartelli mangiati: la botanica segue le margherite calpestate dai turisti, e {A} ritrova il sentiero."],
        scappa: ["Persi, la botanica trova un fiore che fiorisce una volta in cent'anni. Si siede ad aspettare. Ciao {A}."],
        ferito: ["Bussola impazzita: la botanica fa strada tra le piante appiccicose. {A} esce con mezza foresta addosso."],
        male: ["Tutto verde uguale: la botanica sistema {A} su un albero altissimo e sicuro, con vista. Si resta lassù."]
      },
      fiato: {
        ok: ["{A} ha le vesciche: la botanica fascia i piedi con foglie di menta. Morbidissimi e profumati. ¦ Pedicure vegetale.",
          "{A} ha una fame nera: la botanica trova banane, fragole e una pianta che sa di cornetto. ¦ Colazione!"],
        scappa: ["Passato il singhiozzo di {A} col succo di limone selvatico, la botanica resta ad abbracciare il limone."],
        ferito: ["Contro i crampi la botanica fa masticare una radice: passano, ma a {A} resta la lingua verde."],
        male: ["{A} ha un caldo da forno: la botanica trova una foglia enorme. Si sta così freschi che nessuno esce più."]
      } },
    "L'Istruttrice di Sopravvivenza": { tag: "",
      persi: {
        ok: ["Niente cartelli, niente problema: l'istruttrice mette un legnetto in una pozza, fa la bussola e salva {A}.",
          "Liane ovunque: l'istruttrice segue le formiche con le briciole di popcorn e {A} arriva al viale."],
        scappa: ["L'istruttrice trova un fungo perfetto per la lezione di domani. Fa ciao a {A} e resta a studiarlo."],
        ferito: ["L'istruttrice mimetizza {A} col fango per non dare nell'occhio. ¦ Ora si nota tantissimo."],
        male: ["L'istruttrice costruisce una zattera e spinge {A} su un'isoletta sicura. Si dimentica i remi."]
      },
      fiato: {
        ok: ["{A} ha una sete terribile: l'istruttrice spreme l'acqua da un muschio in un bicchiere di foglia.",
          "{A} ha i crampi: l'istruttrice fa masticare una radice salata e le gambe tornano nuove. ¦ Gusto calzino."],
        scappa: ["Sistemato lo spavento di {A}, l'istruttrice decide di vivere nel bosco sul serio e parte a piedi scalzi."],
        ferito: ["L'istruttrice cura il singhiozzo di {A} con un peperoncino selvatico. ¦ Ora sputa fuoco."],
        male: ["{A} ha le vesciche: l'istruttrice accende il fuoco e dice «prima lezione: aspettare». Dura tutta la notte."]
      } },
    "Il Vecchio Guardiano del Parco": { tag: "",
      persi: {
        ok: ["Persi: il vecchio guardiano tira fuori un fischietto e arriva il suo pterodattilo. {A} lo segue dal basso.",
          "La pista è svanita: il guardiano ricorda dove faceva pipì il suo cane nel '92. {A} trova subito la strada."],
        scappa: ["Persi, il guardiano ritrova la sua vecchia capanna con le pantofole. Dice a {A} «vai pure» e si sdraia."],
        ferito: ["Senza bussola, il guardiano racconta 40 anni di aneddoti: {A} continua con le orecchie piene."],
        male: ["Sentiero sparito: il guardiano chiude {A} nella sua baracca, sicura, con le carte. Si gioca fino ai soccorsi."]
      },
      fiato: {
        ok: ["{A} ha i crampi: il guardiano strofina il suo unguento segreto e le gambe ripartono da sole. ¦ Profuma di nonno.",
          "{A} ha una fame da lupi: il guardiano apre il cestino, pane e frittata dal 6 del mattino. ¦ Divina."],
        scappa: ["Calmato lo spavento di {A} con una caramella, il guardiano va a dare la buonanotte ai dinosauri."],
        ferito: ["Contro il singhiozzo il guardiano fa annusare un calzino alle erbe: passa, ma la puzza resta a {A}."],
        male: ["{A} ha la spina nel piede: il guardiano offre la sua sedia a dondolo nel gabbiotto. Fuga finita lì."]
      } },
    "La Tecnica della Sala Controllo": { tag: "",
      persi: {
        ok: ["La tecnica apre la mappa sul suo tablet, vede il pallino di {A} e detta la strada svolta per svolta.",
          "I sentieri si confondono: la tecnica accende le luci d'emergenza del viale e {A} le segue fino in fondo."],
        scappa: ["La tecnica sente il bip della sala server in fiamme di allarmi. Saluta {A} e va a riavviare i computer."],
        ferito: ["Strada persa: la tecnica apre gli irrigatori per segnare la via: {A} arriva sul sentiero sgocciolando."],
        male: ["La tecnica chiude per sbaglio ogni porta: {A} resta in cabina coi monitor e si gode i dinosauri in tivù."]
      },
      fiato: {
        ok: ["{A} si scioglie dal caldo: la tecnica accende i nebulizzatori dal tablet e piove fresco. ¦ Su misura.",
          "{A} ha fame: la tecnica sblocca a distanza il distributore di merendine più vicino. Cade tutto."],
        scappa: ["La tecnica calma {A} con la musica del parco, poi il tablet squilla: aggiornamento urgente. Sparisce."],
        ferito: ["Contro il singhiozzo la tecnica fa suonare la sirena: passa, ma a {A} resta il tremolio alle gambe."],
        male: ["{A} ha i crampi: la tecnica prenota la navetta automatica. Sul display c'è scritto «18 ore di attesa»."]
      } },
    "Il Robot Guida": { tag: "",
      persi: {
        ok: ["Dove si va adesso? Il robot accende il faro sulla testa, dice «viale a 200 passi» e li conta con {A}.",
          "Giungla senza cartelli: il robot proietta una freccia sugli alberi e {A} segue la luce. ¦ Bip."],
        scappa: ["Nel fitto della giungla, il robot incontra il tosaerba del parco. È amore. Saluta {A} con un bip e se ne va."],
        ferito: ["Cartelli masticati: il robot sgomma nel fango a cercare la strada e riempie {A} di schizzi fino ai capelli."],
        male: ["Bussola in tilt: il robot si aggiorna per 3 ore e {A} si sistema nel chiosco con un fumetto. Non si riparte."]
      },
      fiato: {
        ok: ["{A} si squaglia dal caldo: il robot apre il petto e c'è un ventilatore. Con due velocità.",
          "{A} ha fame: il robot fa uscire dalla pancia un ghiacciolo al limone e augura «buon appetito». ¦ Gusto limone, punto."],
        scappa: ["Passati i crampi di {A}, il robot va a cercare una presa di corrente e non torna più dal bar."],
        ferito: ["Contro il singhiozzo il robot dà una piccola scossa: passa, ma a {A} restano i capelli in piedi."],
        male: ["{A} ha le vesciche: per «sicurezza» il robot chiude a chiave la cabina di ricarica. Si aspetta dentro."]
      } },
    "La Campionessa di Orientamento": { tag: "",
      persi: {
        ok: ["La campionessa di orientamento gira la mappa, segna un punto col pollice e {A} è sul viale in tre minuti.",
          "Non si vede il cielo: la campionessa conta i passi, taglia tra le felci e ritrova il viale per {A}."],
        scappa: ["La campionessa vede una bandierina arancione tra le felci. È una gara! Parte di scatto e saluta {A}."],
        ferito: ["La campionessa trova la via ma passa sotto ogni ramo: {A} arriva con un nido in testa."],
        male: ["La campionessa sbaglia un solo punto sulla mappa: {A} finisce sull'isola del laghetto, in attesa."]
      },
      fiato: {
        ok: ["{A} non ne può più: la campionessa segna sulla mappa una fontanella a dieci passi. ¦ Punto di controllo.",
          "{A} ha i crampi: la campionessa insegna lo stretching da gara e si riparte freschi."],
        scappa: ["La campionessa passa a {A} il suo integratore, guarda la bussola e sfreccia verso una gara in città."],
        ferito: ["Contro il singhiozzo la campionessa fa fare dieci flessioni a {A}: passa, ma le braccia sono molli."],
        male: ["{A} ha le vesciche: la campionessa segna la panchina come «traguardo». La medaglia arriva domani."]
      } },
    "L'Infermiera del Parco": { tag: "",
      persi: {
        ok: ["Persi nella giungla: l'infermiera ha lasciato cadere un cerotto a ogni bivio. {A} li segue fino al viale.",
          "Strada persa: l'infermiera sente tossire lontano e corre a vedere. {A} la segue e sbuca nella piazza del bar."],
        scappa: ["Persi: l'infermiera sente piangere un cucciolo col ginocchio sbucciato. Saluta {A} e corre da lui."],
        ferito: ["Persi: per ogni zanzara l'infermiera mette un cerotto a {A}. Dopo un'ora sembra una mummia. ¦ Con gli occhi fuori."],
        male: ["Persi, ma l'infermiera ritrova la sua infermeria: letto fresco, brodino e {A} si ferma in osservazione."]
      },
      fiato: {
        ok: ["{A} non riesce più a camminare dal prurito: l'infermiera soffia sulla puntura di zanzara e passa tutto.",
          "{A} ha le vesciche: l'infermiera mette due cerotti coi dinosauri disegnati e le gambe ripartono, fiere."],
        scappa: ["Passato il crampo di {A}, l'infermiera sente suonare il campanello della stanza 12 e corre via. ¦ Il dovere."],
        ferito: ["{A} ha caldo: l'infermiera riempie il cappello di ghiaccio. Il caldo passa, arriva il raffreddore."],
        male: ["{A} ha il fiatone: l'infermiera prescrive tre giorni di riposo, firma e rimbocca le coperte. Non si discute."]
      } },
    "Il Cucciolo di Triceratopo": { tag: "",
      persi: {
        ok: ["Il sentiero non si trova: il cucciolo chiama la mamma, che apre un corridoio nel bosco per {A}.",
          "Cartelli rosi fino al palo: il cucciolo ricorda dove fanno le patatine e guida {A} al viale."],
        scappa: ["Il cucciolo sente la mamma che chiama per la merenda. Dà una musata a {A} e corre via."],
        ferito: ["Il cucciolo fa da guida e poi, felicissimo, lecca la faccia di {A}. ¦ Il trucco è colato."],
        male: ["Il cucciolo porta {A} nella tana di famiglia: tanto calore, due mamme e nessuna voglia di uscire."]
      },
      fiato: {
        ok: ["{A} non cammina più: il cucciolo si abbassa e offre la schiena. Tre corna e niente biglietto.",
          "{A} piange per lo spavento: il cucciolo appoggia il muso in grembo e fa le fusa da trattore."],
        scappa: ["Dopo aver fatto aria a {A} con le orecchie, il cucciolo vede una farfalla e la insegue per la giungla."],
        ferito: ["Contro il singhiozzo il cucciolo starnutisce addosso a {A}: passa, ma cola moccio dai capelli."],
        male: ["{A} ha la spina nel piede: il cucciolo si sdraia davanti, caldo e morbido, e non si riparte più."]
      } },
    "La Fotografa di Safari": { tag: "",
      persi: {
        ok: ["Sono le stesse foglie ovunque: la fotografa riguarda i suoi scatti di stamattina e rifà la strada con {A}.",
          "La fotografa monta il teleobiettivo, inquadra la ruota panoramica e dice a {A} di puntare lì."],
        scappa: ["Uno stegosauro fa uno sbadiglio da copertina: la fotografa dimentica tutto e saluta {A} dal cespuglio."],
        ferito: ["La fotografa fa strada a colpi di flash: {A} arriva al sentiero con due stelline davanti agli occhi."],
        male: ["Niente sentiero: la fotografa mette {A} nel capanno mimetico: zitti, fermi e con i biscotti, non si esce più."]
      },
      fiato: {
        ok: ["{A} si scioglie: la fotografa apre il pannello argentato e fa ombra e vento. ¦ Sorridi!",
          "{A} trema di spavento: la fotografa mostra il T-Rex fotografato mentre starnutisce. Fa meno paura."],
        scappa: ["La fotografa rianima {A} con la sua merendina, poi sente un verso raro e scappa col cavalletto."],
        ferito: ["Contro il singhiozzo la fotografa dice «cheese» sessanta volte: passa, ma a {A} resta il sorriso."],
        male: ["{A} ha i crampi: la fotografa propone un servizio sulla panchina. Ultimo scatto all'alba."]
      } },
    "L'Ingegnere dei Recinti": { tag: "",
      persi: {
        ok: ["Persi: l'ingegnere segue i pali dei recinti che ha piantato lui. {A} arriva sul sentiero in un lampo.",
          "Cartelli spariti: l'ingegnere tira un cavo, si accende una luce in fondo al viale e {A} va di là."],
        scappa: ["Senza più sentiero, l'ingegnere trova un fusibile bruciato. Non resiste: resta ad aggiustarlo e saluta {A}."],
        ferito: ["Giungla senza sentiero: l'ingegnere tocca un filo «spento» con {A} accanto. Scarpe fumanti."],
        male: ["Alberi tutti uguali: l'ingegnere richiude un recinto vuoto con {A} dentro. «Così non entra nessuno»."]
      },
      fiato: {
        ok: ["{A} ha le vesciche: l'ingegnere trova un carrellino per gli attrezzi e offre il passaggio. ¦ Con tanto di freccia.",
          "{A} soffoca dal caldo: l'ingegnere fa partire il sistema antincendio e viene giù la pioggia fresca. ¦ Fatto apposta."],
        scappa: ["Passati i crampi di {A}, l'ingegnere sente scattare un allarme e corre a spegnerlo. Ciao."],
        ferito: ["Contro il singhiozzo l'ingegnere dà una scossetta col tester. Passa, ma a {A} tremano le orecchie."],
        male: ["{A} ha la spina nel piede: l'ingegnere chiude tutti nella cabina elettrica, al sicuro fino a domattina."]
      } },
    "La Geologa": { tag: "",
      persi: {
        ok: ["Persi: la geologa guarda gli strati di roccia, capisce dove scende il fiume e {A} segue l'acqua al viale.",
          "Impossibile orientarsi: la geologa riconosce la ghiaia del viale dal rumore sotto i piedi di {A}."],
        scappa: ["La geologa trova un cristallo grosso come un melone: stringe la mano a {A} e non si stacca più."],
        ferito: ["La geologa indica la via a sassi e chiede a {A} di portarne due. ¦ Spalle di granito."],
        male: ["Persi: la geologa porta {A} nella grotta più solida del parco: così asciutta e comoda che non si esce più."]
      },
      fiato: {
        ok: ["{A} si squaglia: la geologa trova un sasso all'ombra freddo come un frigo, ottimo da schienale.",
          "{A} ha fame: la geologa spacca il suo «sasso» di torrone, quello della fiera. Dolcissimo. ¦ Durezza 9."],
        scappa: ["La geologa bagna la fronte di {A} e, proprio mentre il caldo passa, sente tremare: vulcano! E corre."],
        ferito: ["Contro i crampi la geologa fa rotolare un sasso tondo sul polpaccio di {A}. Passano, resta il livido."],
        male: ["{A} ha le vesciche: la geologa spiega quanto ci mette una roccia a formarsi. Si aspetta lì fino a sera."]
      } },
    "Il Pompiere": { tag: "r",
      persi: {
        ok: ["Strada persa: il pompiere suona la sirena a mano, il ranger risponde col fischio e {A} segue il suono.",
          "Giungla senza cartelli: il pompiere alza la scala fino alle cime e {A} vede il cancello laggiù."],
        scappa: ["Persi, il pompiere vede un gattino su un ramo. Il dovere chiama: {A} può proseguire senza di lui."],
        ferito: ["Intorno solo foglie: il pompiere apre la strada con l'idrante. A {A} restano i vestiti a mollo."],
        male: ["Freccia rosicchiata: il pompiere fa salire {A} sul tetto del bar del parco e porta via la scala. ¦ Norme."]
      },
      fiato: {
        ok: ["{A} ha caldo: il pompiere spruzza acqua fresca a ventaglio e spunta pure l'arcobaleno. ¦ Spettacolo compreso.",
          "{A} ha i crampi: il pompiere solleva tutto come un sacco e via di corsa per cento metri. ¦ A domicilio."],
        scappa: ["Calmato il singhiozzo di {A}, il pompiere sente odore di grigliata bruciata e corre a spegnerla."],
        ferito: ["Contro i crampi il pompiere usa la coperta antincendio: passano, ma {A} ora ha la forma di un involtino."],
        male: ["{A} ha le vesciche: il pompiere stende il telo di salvataggio e stabilisce: «Si aspetta qui». ¦ Nessuna discussione."]
      } },
    "Lo Scienziato dei Dinosauri": { tag: "",
      persi: {
        ok: ["Strada persa: lo scienziato sa che i colli lunghi vanno al lago: {A} ne segue uno e ritrova il sentiero.",
          "La nebbia copre tutto: lo scienziato riconosce il verso di un gregge vicino al cancello e guida {A}."],
        scappa: ["Lo scienziato vede due raptor che contano coi sassi: scoperta del secolo. Lascia {A} e prende appunti."],
        ferito: ["Lo scienziato confonde la scia dei dinosauri con il sentiero: {A} ne esce, ma con i piedi nel letame."],
        male: ["Persi: lo scienziato chiude {A} nel laboratorio fresco. Il triceratopo si mangia la chiave: si resta lì."]
      },
      fiato: {
        ok: ["{A} ha il singhiozzo: lo scienziato mostra un dente di T-Rex lungo così. Il singhiozzo sparisce.",
          "{A} è senza forze: lo scienziato apre le barrette proteiche del laboratorio. ¦ Gusto fragola."],
        scappa: ["Lo scienziato ridà fiato a {A} con un'iniezione di ottimismo, poi un uovo si schiude e va a fare da papà."],
        ferito: ["Lo scienziato spalma sulla spina di {A} una crema per stegosauri. ¦ Pelle di rettile."],
        male: ["{A} ha i crampi: lo scienziato vuole misurare la gamba per uno studio. Lo studio dura fino a domani."]
      } },
    "La Speleologa": { tag: "",
      persi: {
        ok: ["Persi nel verde: la speleologa trova una galleria sotto la giungla, e {A} sbuca dietro il negozio dei gelati.",
          "Dov'è il viale? La speleologa accende la torcia in una grotta, c'è la scorciatoia e {A} la prende."],
        scappa: ["Nel fitto della giungla, la speleologa sente l'eco di una grotta mai esplorata. Si cala e saluta {A} dal buio."],
        ferito: ["Giungla fitta: la speleologa porta {A} in un cunicolo stretto. Esce con la forma di un tubo."],
        male: ["Viale sparito: la speleologa trova una grotta con materassi e biscotti, e {A} ci prende la residenza."]
      },
      fiato: {
        ok: ["{A} ha caldo: la speleologa conosce una grotta fresca come un frigo. Cinque minuti e si riparte.",
          "{A} è senza fiato: la speleologa insegna a respirare piano, come sotto terra, e il cuore si calma."],
        scappa: ["Passata la fame di {A} con le gallette, la speleologa torna sottoterra a cercare un pipistrello."],
        ferito: ["Contro lo spavento la speleologa racconta dei ragni giganti che vivono lì. A {A} trema il ginocchio. ¦ Lei li chiama per nome."],
        male: ["{A} ha i crampi: la speleologa sceglie la grotta più tranquilla, ci si sdraia e non si riparte più."]
      } },
    "Il Medico del Parco": { tag: "",
      persi: {
        ok: ["Il medico del parco segue i cartelli «infermeria» e {A} ritrova il viale in un attimo.",
          "Il medico non ha la mappa, ma sa dov'è la sua ambulanza parcheggiata: tre curve e {A} vede il cancello."],
        scappa: ["Il medico sente un «ahi!» dalla giungla: il dovere chiama, {A} è in perfetta salute, e lui corre."],
        ferito: ["Il medico fa strada e intanto vaccina {A} «per sicurezza». ¦ Braccio a salsiccia."],
        male: ["Il medico esamina {A} e prescrive riposo assoluto nella capanna: la ricetta vale fino a domani."]
      },
      fiato: {
        ok: ["{A} si sente svenire: il medico misura il battito, offre sali e zucchero e il colore torna.",
          "{A} ha la spina nel piede: il medico la toglie, mette il cerotto col dinosauro e regala un lecca-lecca."],
        scappa: ["Fatto passare il singhiozzo a {A}, il medico legge sul cercapersone «triceratopo col raffreddore» e va."],
        ferito: ["Contro il caldo il medico appoggia il ghiaccio secco sul collo di {A}. Passa, ma resta un torcicollo."],
        male: ["{A} ha i crampi: il medico ingessa la gamba «per precauzione» e la appoggia su un bel divano. Fine."]
      } },
    "La Zoologa": { tag: "",
      persi: {
        ok: ["Strada persa: la zoologa sa che i triceratopi vanno a bere alle cinque vicino al cancello. {A} li segue.",
          "La pista è svanita: la zoologa imita il verso del collo lungo, che alza il collo e mostra la via a {A}."],
        scappa: ["Coi cartelli spariti, la zoologa vede due stegosauri che ballano. Prende appunti e dice a {A} di andare pure."],
        ferito: ["Tutto verde uguale: la zoologa fa a {A} la posa del dinosauro amico. Il dinosauro restituisce una leccata."],
        male: ["Mappa persa: la zoologa porta {A} nel capanno col binocolo, e a guardare i nidi non si va più via."]
      },
      fiato: {
        ok: ["{A} ha fame: la zoologa coglie le bacche dolci che piacciono agli pterodattili e pure alle persone.",
          "{A} ha il fiatone: la zoologa chiama un triceratopo mansueto, che presta la groppa per un tratto. ¦ Taxi a tre corna."],
        scappa: ["Passati i crampi di {A}, la zoologa sente un uovo che si schiude e ci corre accanto a guardare."],
        ferito: ["Contro il singhiozzo la zoologa fa rispondere a {A} il verso del raptor. Ora abbaia."],
        male: ["{A} ha caldo: la zoologa apre il recinto dei fenicotteri, ombroso e tranquillo. Si resta lì fino a domani."]
      } },
    "La Pastora di Triceratopi": { tag: "",
      persi: {
        ok: ["Sentiero sparito: la pastora chiama il gregge a tre corna, che spiana una strada nuova e {A} ci passa.",
          "Persi: la pastora cerca l'erba brucata più corta, perché di là passano le sue bestie. {A} la segue."],
        scappa: ["La pastora conta il gregge e ne manca uno, Bruno. Saluta {A} e parte col bastone a cercarlo."],
        ferito: ["Per orientarsi la pastora suona il campanaccio a un palmo da {A}: la via si trova, le orecchie ronzano."],
        male: ["La pastora porta {A} nell'ovile, tra triceratopi che russano: paglia morbida, caldo e fuga finita."]
      },
      fiato: {
        ok: ["{A} ha le gambe molli: la pastora mette lo zaino sul triceratopo più mansueto e camminare è un gioco.",
          "{A} ha una sete tremenda: la pastora tira fuori la fiaschetta di latte fresco e due biscotti. ¦ Merenda di malga."],
        scappa: ["La pastora sfama {A} con una fetta di formaggio, sente un muggito strano e va a controllare."],
        ferito: ["{A} trema di freddo: la pastora passa la coperta del gregge. Arriva il caldo, e pure un prurito da pecora."],
        male: ["{A} ha le vesciche: la pastora stende il mantello da pascolo e si aspetta lì il tramonto, poi l'alba."]
      } },
    "Il Cacciatore di Tesori": { tag: "",
      persi: {
        ok: ["Persi: il cacciatore segue uno scontrino, poi una lattina, poi un gettone: la traccia porta {A} al viale.",
          "Il metal detector del cacciatore suona sui gettoni persi in biglietteria: {A} va dove fa più «bip»."],
        scappa: ["Il metal detector suona a distesa: «Oro!». Il cacciatore scava e fa ciao a {A} con la paletta."],
        ferito: ["La mappa «antica» del cacciatore passa per un pantano: {A} scivola e zoppica con stile."],
        male: ["La X porta a una grotta con un forziere di caramelle: il cacciatore e {A} ci si accampano."]
      },
      fiato: {
        ok: ["{A} è a terra: il cacciatore apre la mano, c'è una moneta vera trovata per strada, e la regala.",
          "{A} ha sete: il cacciatore sfodera la borraccia che teneva per le grandi occasioni. ¦ Questa lo è."],
        scappa: ["Il cacciatore ridà energia a {A} con una caramella, poi sente di un medaglione perso e corre."],
        ferito: ["{A} ha il sole in testa: il cacciatore calca il casco coloniale, troppo stretto. Cerchio alla testa vero."],
        male: ["{A} ha i piedi cotti: il cacciatore traccia una X sull'erba, «qui si riposa», e sulla X si resta."]
      } },
    "L'Etologa che Imita i Versi": { tag: "r",
      persi: {
        ok: ["Persi: l'etologa fa il verso del gabbiano, ne rispondono dieci dalla piazza dei gelati e {A} va di là.",
          "Tutto verde: l'etologa imita il «din don» del trenino, quello vero risponde e {A} trova i binari."],
        scappa: ["L'etologa sente un verso mai registrato, un «blup» misterioso. Saluta {A} e lo insegue col microfono."],
        ferito: ["L'etologa fa il verso del T-Rex e risponde quello vero: {A} scatta e si prende un crampo da record."],
        male: ["L'etologa imita la mamma pterodattilo: i piccoli ci credono e {A} deve badare al nido fino a domani."]
      },
      fiato: {
        ok: ["{A} ha il fiatone: l'etologa fa le fusa da gattone gigante, bassissime, e il cuore rallenta da sé.",
          "{A} si trascina: l'etologa imita il guardiano che grida «Gelati gratis!» e si scatta. ¦ Voce perfetta."],
        scappa: ["Sciolti i crampi a suon di versi, un raptor risponde in rima: l'etologa saluta {A} e resta a duettare."],
        ferito: ["{A} dormicchia camminando: l'etologa fa il gallo a squarciagola. Sveglia sicura, un orecchio tappato."],
        male: ["{A} ha male ai piedi: l'etologa propone una lezione sui versi notturni. Ci si siede e la fuga finisce lì."]
      } },
    "Il Capo della Sicurezza": { tag: "r",
      persi: {
        ok: ["Persi: il capo parla nella radio, le telecamere del parco lo guidano e {A} esce dal verde.",
          "Il capo apre la cassetta rossa «Emergenza»: dentro c'è un cartello di scorta. {A} legge «Viale»."],
        scappa: ["La radio gracchia: «Uno senza biglietto!». Il capo si aggiusta la cravatta, saluta {A} e corre."],
        ferito: ["Il capo fa strada col megafono accanto a {A}: la via si trova, le orecchie restano rintronate."],
        male: ["Il capo applica la procedura: {A} nella sala blindata, con caffè e riviste, fino a nuovo ordine."]
      },
      fiato: {
        ok: ["{A} ha il fiatone: il capo ordina al megafono «Respirare con calma!», e l'ordine viene eseguito.",
          "{A} si squaglia: il capo estrae il ventilatore da taschino, di ordinanza. ¦ Modulo 7 bis."],
        scappa: ["Il capo disseta {A} col kit, poi scatta l'allarme al chiosco dei gelati e parte di gran carriera."],
        ferito: ["{A} cammina a occhi chiusi: il capo suona la sirena da tasca. Sveglia, ma con le orecchie che fischiano."],
        male: ["Per sicurezza il capo transenna la panchina dove riposa {A}: nessuno entra e nessuno esce."]
      } },
    "Il Lupo di Montagna Addestrato": { tag: "",
      persi: {
        ok: ["Persi: il lupo ulula, il guardiano risponde col fischio dal viale e {A} segue la coda grigia.",
          "Il lupo annusa l'aria, si mette in testa e aspetta ogni tre passi: {A} non si perde più."],
        scappa: ["Il lupo sente un ululato lontano che gli piace moltissimo. Dà la zampa a {A} e trotta via."],
        ferito: ["Il lupo trascina {A} per la manica sulla via giusta: si arriva, con un braccio più lungo dell'altro."],
        male: ["Il lupo trova una tana calda e si acciambella contro {A}. Chi ha il coraggio di svegliarlo?"]
      },
      fiato: {
        ok: ["{A} trema di freddo: il lupo si stringe al fianco come una stufa pelosa e i brividi passano.",
          "{A} non ne può più: il lupo porge il guinzaglio e traina in salita, come una slitta. ¦ Da montagna."],
        scappa: ["Il lupo scalda {A} finché torna la voglia, poi annusa la bistecca del ristorante e sparisce."],
        ferito: ["{A} è giù: il lupo salta per fare le feste e dà una capocciata sul mento. Torna la voglia di correre!"],
        male: ["{A} ha i crampi: il lupo si sdraia sui piedi e non si sposta di un pelo. Si aspetta in due."]
      } },
    "La Pterodattila Ammaestrata": { tag: "",
      persi: {
        ok: ["Persi: la pterodattila decolla, fa tre giri e si posa sul pennone del chiosco. {A} la raggiunge.",
          "La pterodattila scende con una mappa trovata in un nido e la tiene aperta col becco mentre {A} la legge."],
        scappa: ["La pterodattila vede uno stormo selvatico che la invita: fa un inchino a {A} e prende il volo."],
        ferito: ["La pterodattila guida {A} tirando per un orecchio: la via si trova, l'orecchio si allunga."],
        male: ["La pterodattila afferra lo zaino e deposita {A} nel suo nido sulla roccia. Vista splendida, niente scale."]
      },
      fiato: {
        ok: ["{A} ha un caldo da forno: la pterodattila cammina a fianco con un'ala aperta e fa ombra e venticello.",
          "{A} ha fame: la pterodattila torna col becco pieno di fragole e le porge una alla volta. Che premura."],
        scappa: ["La pterodattila scalda {A} sotto un'ala, poi sente il fischietto della pappa e vola al chiosco."],
        ferito: ["La pterodattila sveglia {A} dal torpore con una beccata sul cocuzzolo: bozzo grosso, occhi aperti."],
        male: ["La pterodattila si accovaccia su {A} come su un uovo. Impossibile alzarsi: cova finché vuole."]
      } },
    "La Bimba Capo degli Scout": { tag: "",
      persi: {
        ok: ["Persi: la bimba capo alza tre dita, ordina «In fila!» e porta {A} al viale a passo di marcia.",
          "La bimba capo disegna per terra col bastone la mappa studiata in tenda: perfetta. {A} la segue."],
        scappa: ["La bimba capo conta i suoi lupetti, ne manca uno. Dice a {A} «Arrangiati, sei grande» e parte."],
        ferito: ["La bimba capo fa marciare {A} cantando l'inno: si arriva, ma il ritornello non esce più dalla testa."],
        male: ["La bimba capo ordina «Alt! Si dorme qui!». {A} aspetta i soccorsi: chi discute con un capo scout?"]
      },
      fiato: {
        ok: ["{A} sta per mollare: dalla tasca della bimba capo esce una medaglia di cartone, «Coraggio».",
          "{A} ha fame: la bimba capo divide l'unico biscotto in due metà precisissime. ¦ Col righello."],
        scappa: ["La bimba capo disseta {A} col suo succo, poi la mamma la chiama per i compiti: saluta e corre via."],
        ferito: ["{A} ha i crampi: la bimba capo prescrive venti saltelli. Passano, ma il fiatone resta fino a sera."],
        male: ["{A} ha mal di piedi: la bimba capo monta la tenda e fa l'appello. Nessuno esce senza permesso."]
      } },
    "L'Inventore di Trappole": { tag: "",
      persi: {
        ok: ["Persi: scatta una trappola e appende per un piede l'inventore, che da lassù mostra il viale a {A}.",
          "L'inventore srotola un filo camminando: se lo ritrova, cambia direzione. Così {A} esce dal labirinto."],
        scappa: ["Un raptor sta annusando una sua trappola: è la prima volta! L'inventore resta a guardare. Ciao {A}."],
        ferito: ["L'inventore fa strada, ma {A} pesta una rete di prova e finisce a testa in giù: che capogiro!"],
        male: ["Scatta la rete e {A} finisce sul ramo più alto, morbida amaca senza uscita. L'inventore è commosso."]
      },
      fiato: {
        ok: ["{A} ha le gambe stanche: l'inventore monta due molle sotto le scarpe e si riparte a saltelli. ¦ Boing.",
          "{A} ha sete: l'imbuto a molla dell'inventore scuote le foglie e raccoglie un bicchiere di rugiada."],
        scappa: ["L'inventore sfama {A} con le noci schiacciate dalla trappola, poi torna indietro a ricaricarla."],
        ferito: ["{A} ha i crampi: l'inventore applica lo sblocca-gamba a molla. Funziona, ma scalcia per mezz'ora."],
        male: ["L'inventore fa stendere {A} sulla sdraio a scatto: si chiude a panino e non si riapre più."]
      } },
    "Il Postino del Parco": { tag: "",
      persi: {
        ok: ["Bivio mai visto: il postino conosce ogni buca delle lettere e, di buca in buca, rimette {A} sul viale.",
          "Cartelli spariti: il postino legge l'indirizzo di un pacco, «Uscita, Parco», e accompagna {A}."],
        scappa: ["Niente più viale: il postino ritrova una raccomandata del 2009 da consegnare. Il dovere è sacro: addio {A}."],
        ferito: ["Sotto i piedi solo foglie: il postino carica {A} sul portapacchi. Ora ha il sedere a quadretti."],
        male: ["Persi: il postino spedisce tutti al casotto dell'ufficio postale, e {A} aspetta lì il prossimo giro."]
      },
      fiato: {
        ok: ["{A} ha fame: il postino apre un pacco mai ritirato, pieno di biscotti della nonna. ¦ Buonissimi.",
          "{A} ha le vesciche: il postino presta le sue scarpe di ricambio, quelle da 20 km al giorno."],
        scappa: ["Passato il singhiozzo di {A} con un timbro in fronte, il postino va a consegnare un telegramma urgente."],
        ferito: ["Contro lo spavento il postino suona il campanello nell'orecchio. A {A} resta il «drin» in testa."],
        male: ["{A} ha i crampi: il postino fa un letto di lettere nel furgone e chiude. Dentro si sta come re."]
      } },
    "La Maestra in Gita": { tag: "",
      persi: {
        ok: ["La maestra conta i presenti, fa l'appello agli alberi e ricorda da dove si è entrati. {A} la segue.",
          "I bivi sono tutti uguali: la maestra usa la piantina della gita sul registro e {A} ritrova il viale."],
        scappa: ["La maestra sente una vocina: manca un alunno! Saluta {A} e parte a cercarlo col fischietto."],
        ferito: ["La maestra fa camminare in fila per due: {A} si tiene per mano con un ramo pieno di spine."],
        male: ["Persi: la maestra mette {A} al tavolo da picnic: la ricreazione è così bella che non suona più la campanella."]
      },
      fiato: {
        ok: ["{A} ha il fiatone: la maestra dice «braccia in alto, respiro!», come a ginnastica, e torna l'aria.",
          "{A} piange dallo spavento: la maestra soffia via le lacrime e regala il cerotto a fiori. ¦ Bacio incluso."],
        scappa: ["La maestra dà a {A} metà del suo panino contro la fame, poi suona la campanella del pullman e va."],
        ferito: ["Contro il singhiozzo la maestra interroga a sorpresa: passa, ma {A} suda ancora per le tabelline."],
        male: ["{A} ha le vesciche: la maestra lascia una nota sul diario e un banco al chiosco. Fuga rimandata."]
      } },
    "Il Cuoco del Ristorante": { tag: "",
      persi: {
        ok: ["Bussola impazzita: il cuoco annusa l'aria, sente le patatine fritte del chiosco e porta {A} a naso.",
          "Viale sparito, il cuoco ritrova la scia di farina lasciata dal furgone delle consegne. {A} la segue."],
        scappa: ["Senza più sentiero, il cuoco trova un fungo grosso come un ombrello. Ci vuole fare il risotto e saluta {A}."],
        ferito: ["Giungla fitta: il cuoco usa il mestolo per scostare le foglie e {A} prende tutto il sugo in faccia."],
        male: ["Liane ovunque: il cuoco chiude {A} nella cucina del ristorante, con dispensa piena. Si aspetta a tavola."]
      },
      fiato: {
        ok: ["{A} ha un buco nello stomaco: il cuoco scalda pane e marmellata su un sasso. Si riparte a razzo.",
          "{A} ha il singhiozzo: il cuoco porge un cucchiaino di zucchero con l'aria da grande chef. Passa. ¦ Cucina stellata."],
        scappa: ["Passata la fame di {A}, il cuoco sente che ha lasciato il forno acceso e torna indietro di corsa."],
        ferito: ["Contro i crampi il cuoco spalma la sua salsa piccante: passano, ma la gamba di {A} scotta ancora."],
        male: ["{A} ha caldo: il cuoco apre la cella dei gelati e la fuga si ferma lì, con la coppetta. ¦ Stracciatella."]
      } },
    "La Guida Turistica con l'Ombrellino": { tag: "",
      persi: {
        ok: ["Persi: la guida alza l'ombrellino, grida «Di qui, gruppo!» e {A} ritrova il sentiero in tre passi.",
          "Nessuna indicazione: la guida recita a memoria il giro turistico, arriva la tappa 12 e {A} è sulla strada."],
        scappa: ["Persi, la guida trova un altro gruppo di turisti smarriti. Sono 40 e pagano: lascia {A} con un saluto."],
        ferito: ["Dove si va adesso? La guida fa vedere la roccia storica da vicino. {A} ha il bernoccolo storico."],
        male: ["Alberi tutti uguali: la guida annuncia «sosta libera» sulla collina panoramica e {A} resta lì ad aspettare."]
      },
      fiato: {
        ok: ["{A} si squaglia dal caldo: la guida apre l'ombrellino sopra la testa. Ombra, aria e due aneddoti. ¦ Visita inclusa.",
          "{A} ha fame: la guida tira fuori le caramelle del pullman, quelle dal gusto misterioso. Funzionano."],
        scappa: ["Passati i crampi di {A}, la guida scopre che il suo pullman sta partendo e ci corre dietro."],
        ferito: ["Contro il singhiozzo la guida ripete la storia del parco: passa, ma a {A} scappano sbadigli giganti."],
        male: ["{A} ha le vesciche: la guida consegna un biglietto omaggio per la panchina più comoda. Fine del giro."]
      } },
    "Il Venditore di Popcorn": { tag: "",
      persi: {
        ok: ["Il venditore di popcorn lascia cadere chicchi da stamattina: {A} li segue fino al piazzale.",
          "Il profumo di burro indica il nord: il venditore ha il chiosco gemello all'uscita e porta {A} a naso."],
        scappa: ["Il venditore incontra una famiglia affamata: affare d'oro! Dà a {A} un sacchetto e resta a vendere."],
        ferito: ["Il venditore fa strada col carretto che scoppietta: a {A} restano chicchi nelle orecchie."],
        male: ["Il venditore mette {A} sopra il carretto, poi la ruota si stacca. Si aspettano i soccorsi sgranocchiando."]
      },
      fiato: {
        ok: ["{A} ha una fame nera: il venditore porge il secchiello formato famiglia, caldo e salato. ¦ Offre la casa.",
          "{A} è senza forze: il venditore fa scoppiare una pentolata sotto il naso e il profumo rimette in piedi."],
        scappa: ["Il venditore disseta {A} con una bibita gigante, poi insegue il secchiello che rotola in discesa."],
        ferito: ["Contro lo spavento il venditore versa una pioggia di popcorn in testa a {A}. ¦ Profumo di cinema."],
        male: ["{A} ha le vesciche: il venditore apre lo sgabello accanto al carretto e la fuga si chiude lì."]
      } },
    "L'Autista del Trenino": { tag: "",
      persi: {
        ok: ["Cartelli masticati: l'autista trova le rotaie del trenino sotto le foglie, e {A} le segue fino alla stazione.",
          "Giungla senza cartelli: l'autista fischia «ciuf ciuf», l'eco torna dalla stazione e {A} va di là."],
        scappa: ["Persi, l'autista sente il fischio del suo trenino che parte senza di lui. Molla {A} e gli corre dietro."],
        ferito: ["Niente sentiero: l'autista tiene {A} in fila indiana dietro di sé, con frenate. Naso schiacciato."],
        male: ["Liane ovunque: l'autista fa accomodare {A} nel vagone fermo. «Prossima corsa: a primavera»."]
      },
      fiato: {
        ok: ["{A} non ne può più: l'autista spinge il carrello di servizio sulle rotaie e via in discesa. ¦ Ciuf!",
          "{A} ha il fiatone: l'autista dà la sua spremuta di emergenza, quella che tiene sotto il sedile. ¦ Sempre a portata di freno."],
        scappa: ["Calmato lo spavento di {A}, l'autista va a controllare se ha chiuso il passaggio a livello."],
        ferito: ["Contro il singhiozzo l'autista suona la tromba del trenino: passa, ma a {A} restano le orecchie tappate."],
        male: ["{A} ha i crampi: l'autista offre la cabina del trenino fermo, con radio e panino. Capolinea."]
      } },
    "Il Prof di Scienze": { tag: "",
      persi: {
        ok: ["Il prof di scienze mette un ago in un bicchiere, fa la bussola e {A} punta verso il cancello.",
          "La giungla è tutta uguale: il prof legge l'ombra di un bastone, calcola l'ora e la strada di {A}."],
        scappa: ["Il prof trova un insetto mai visto in nessun libro. Lo battezza col suo nome, saluta {A} e resta."],
        ferito: ["Il prof dimostra con un esperimento da che parte soffia il vento: {A} finisce con le foglie in bocca."],
        male: ["Il prof calcola la rotta con la bussola al contrario: {A} finisce nella voliera e lì ci si resta."]
      },
      fiato: {
        ok: ["{A} non ha più energie: il prof spiega gli zuccheri e, per la pratica, offre le sue caramelle. ¦ Voto 10.",
          "{A} ha il singhiozzo: il prof fa bere a testa in giù, «per la fisica», e funziona davvero."],
        scappa: ["Il prof rinfresca {A} con la borraccia del laboratorio, poi vede un fossile a forma di mela e va."],
        ferito: ["Contro i crampi il prof applica una spugna con l'aceto: passano, ma {A} puzza di insalata."],
        male: ["{A} ha le vesciche: il prof apre la lezione sulla pelle, capitolo uno di dodici. Si resta seduti."]
      } },
    "Il Giardiniere": { tag: "",
      persi: {
        ok: ["Il giardiniere riconosce le siepi che ha potato a forma di freccia: {A} le segue una dopo l'altra.",
          "Dove sono le indicazioni? Il giardiniere risale il suo tubo dell'acqua e riporta {A} sul viale."],
        scappa: ["Il giardiniere vede una pianta carnivora con la sete. Tira fuori l'annaffiatoio e molla {A}."],
        ferito: ["Il giardiniere fa strada col decespugliatore: addosso a {A} finisce mezzo prato."],
        male: ["Il giardiniere porta {A} nella sua serra: caldo, zucchine e porta bloccata da un vaso enorme."]
      },
      fiato: {
        ok: ["{A} ha una fame da dinosauro: il giardiniere stacca pomodorini e basilico. ¦ Insalata al volo.",
          "{A} ha la spina nel piede: il giardiniere la sfila con le pinze delle rose. Mestiere suo."],
        scappa: ["Il giardiniere spruzza acqua fresca su {A}, poi vede una siepe che pende e non resiste alle forbici."],
        ferito: ["Contro i crampi il giardiniere fa un impacco di foglie di ortica: passano, con un prurito enorme su {A}."],
        male: ["{A} ha le vesciche: il giardiniere offre l'amaca tra due meli, e da lì non scende più nessuno."]
      } },
    "Lo Scolaretto con la Mappa": { tag: "",
      persi: {
        ok: ["Lo scolaretto apre la mappa del parco colorata coi pastelli, trova il sole giallo dell'uscita e guida {A}.",
          "Tutto verde: lo scolaretto segue gli adesivi che ha attaccato sugli alberi all'andata. {A} dietro."],
        scappa: ["Lo scolaretto vede il suo gruppo in fila col gelato in mano: si unisce a loro e saluta {A}."],
        ferito: ["La mappa è al contrario: lo scolaretto se ne accorge dopo la palude, dove {A} ha perso il calzino."],
        male: ["Lo scolaretto ha la mappa della mensa: {A} finisce sotto il tavolo del pranzo e lì ci resta, a pancia piena."]
      },
      fiato: {
        ok: ["{A} ha una fame nera: lo scolaretto divide il succo alla pera e la merendina. ¦ Con la cannuccia.",
          "{A} trema: lo scolaretto spiega che il T-Rex ha paura delle maestre. Basta questo per respirare."],
        scappa: ["Lo scolaretto attacca un cerotto sul graffio di {A}, poi vede un pullmino giallo e corre a salire."],
        ferito: ["Contro il caldo lo scolaretto mette in testa a {A} il suo zainetto vuoto. Un po' buffo, un po' fresco."],
        male: ["{A} ha i crampi: lo scolaretto chiede l'ora della merenda. Si aspetta, perché è tra quattro ore."]
      } },
    "Il Boy Scout alle Prime Armi": { tag: "",
      persi: {
        ok: ["Il boy scout sfoglia il manuale a pagina 3, fa il nodo «trova la strada» e {A} è sul sentiero.",
          "Gli alberi si somigliano tutti: il boy scout fa il fischio imparato ieri e il guardiano guida {A}."],
        scappa: ["Strada persa: il boy scout sente che al campo c'è pane e cioccolata. Saluta {A} col saluto ufficiale e va."],
        ferito: ["Il boy scout segna la via coi rametti, poi inciampa e li fa volare in testa a {A}."],
        male: ["Il boy scout monta la tenda al contrario e ci chiude dentro {A}. Il manuale non spiega come uscire."]
      },
      fiato: {
        ok: ["{A} ha una fame nera: il boy scout ha imparato una sola cosa, il panino. Lo fa benissimo. ¦ Doppio.",
          "{A} ha il singhiozzo: il boy scout fa il verso del gufo, male. La risata porta via tutto."],
        scappa: ["Il boy scout fascia il dito di {A} come in esame, poi arriva la mamma e torna a casa."],
        ferito: ["Contro i crampi il boy scout fa un nodo alla gamba di {A}: passano, ma poi non si scioglie."],
        male: ["{A} ha le vesciche: il boy scout accende il fuoco per la prima volta, ci vuole tutta la notte."]
      } },
    "La Nonna Escursionista": { tag: "",
      persi: {
        ok: ["Persi: la nonna escursionista fiuta l'aria, «di qua c'è il bar», e con il bastoncino riporta {A} sul viale.",
          "Nemmeno un cartello: la nonna ricorda il sentiero dalla gita del circolo del 1984 e {A} la segue."],
        scappa: ["La nonna scopre un prato di cicoria perfetta. Riempie il grembiule e dice a {A} «tu vai, tesoro»."],
        ferito: ["La nonna va a passo svelto e non aspetta nessuno: {A} arriva sul sentiero con la milza in mano."],
        male: ["La nonna decide che è tardi e fa dormire {A} nel capanno, con lo scialle. E chi si alza più."]
      },
      fiato: {
        ok: ["{A} ha fame: la nonna tira fuori dal marsupio la frittata avvolta nella stagnola. ¦ Ancora tiepida.",
          "{A} ha il batticuore: la nonna mette la mano sulla fronte, zittisce i dinosauri con un «sss!» e passa."],
        scappa: ["La nonna massaggia il polpaccio di {A}, poi sente la sirena del pullman del circolo e corre."],
        ferito: ["Contro il singhiozzo la nonna dà un cucchiaio di aceto: passa, ma la faccia di {A} resta strizzata."],
        male: ["{A} ha le vesciche: la nonna fa sdraiare sull'erba e racconta la sua vita da capo. Fino a domani."]
      } },
    "La Scimmietta": { tag: "",
      persi: {
        ok: ["Niente più viale: la scimmietta sale in cima a una palma e indica la strada. {A} segue da sotto.",
          "Niente cartelli: la scimmietta salta di ramo in ramo, lasciando banane a terra: {A} le segue."],
        scappa: ["Persi, la scimmietta trova un banco di banane dimenticato al chiosco. Saluta {A} con una buccia."],
        ferito: ["Verde dappertutto, niente uscita: la scimmietta fa da guida ma ruba le scarpe di {A}, poi ne restituisce una."],
        male: ["Alberi tutti uguali: la scimmietta tira su {A} nella sua casetta tra i rami. Comoda, ma senza scala."]
      },
      fiato: {
        ok: ["{A} ha fame: la scimmietta sbuccia una banana e la imbocca con tanto di aeroplanino. Che tenera.",
          "{A} ha paura: la scimmietta si aggrappa al suo collo e fa le faccine. Passa tutto."],
        scappa: ["Passato il singhiozzo di {A} con una smorfia, la scimmietta vede passare la sua banda e la raggiunge."],
        ferito: ["Contro il caldo la scimmietta spulcia la testa di {A}: fresco non è, ma ora è pettinatissima."],
        male: ["{A} ha la spina nel piede: la scimmietta prepara un nido di foglie e non lascia più ripartire nessuno."]
      } },
    "Il Bagnino della Piscina": { tag: "",
      persi: {
        ok: ["Il bagnino sale sul trespolo di un albero, punta il binocolo e indica a {A} dove brilla la piscina.",
          "Il verde è tutto uguale: il bagnino segue l'odore di cloro e riporta {A} sul viale della piscina."],
        scappa: ["Il bagnino sente fischiare: qualcuno corre a bordo vasca. Dovere! Saluta {A} e torna in piscina."],
        ferito: ["Il bagnino fa strada a passo di ciabatta e spruzza crema solare in faccia a {A}."],
        male: ["Il bagnino porta {A} sul materassino in mezzo al laghetto, per sicurezza. La riva resta lontana."]
      },
      fiato: {
        ok: ["{A} si scioglie: il bagnino apre l'ombrellone e spalma la crema fresca. ¦ Protezione 50.",
          "{A} ha i crampi: il bagnino stira la gamba come al nuotatore della terza corsia. Guarigione."],
        scappa: ["Il bagnino porge a {A} un ghiacciolo contro la fame, poi la radio dice «pausa finita» e va."],
        ferito: ["Contro il singhiozzo il bagnino butta un secchio d'acqua di piscina: passa, con {A} a gocciolare."],
        male: ["{A} ha le vesciche: il bagnino dichiara «bandiera rossa» per i piedi. Niente passi fino a domani."]
      } },
    "Il Tassista": { tag: "",
      persi: {
        ok: ["Bussola impazzita: il tassista dice «la so io», taglia per un vicolo di bambù e {A} è al piazzale.",
          "Nessuna indicazione: il tassista chiede informazioni a un triceratopo con la freccia sul fianco. {A} va."],
        scappa: ["Senza più sentiero, il tassista trova un cliente nella giungla che paga in contanti. Lascia {A} sul posto."],
        ferito: ["Giungla fitta: il tassista guida {A} con le curve a gomito, anche a piedi. Ora ha la nausea."],
        male: ["Liane ovunque: il tassista accende la radio e {A} si accomoda a sentire la partita. Fine della corsa."]
      },
      fiato: {
        ok: ["{A} ha i crampi: il tassista abbassa lo schienale del suo sedile e mette la radio. Cinque minuti di paradiso. ¦ Senza tassametro, per una volta.",
          "{A} si scioglie dal caldo: il tassista apre i finestrini e spara l'aria condizionata a manetta."],
        scappa: ["Passato lo spavento di {A} parlando del traffico, il tassista sente fischiare da lontano e va dal cliente."],
        ferito: ["Contro il singhiozzo il tassista racconta la sua vita: passa, ma a {A} resta un muso lungo così."],
        male: ["{A} ha le vesciche: il tassista reclina i sedili e mette la sicura. Si dorme lì, che pacchia."]
      } },
    "La Commessa dei Souvenir": { tag: "",
      persi: {
        ok: ["Alberi tutti uguali: la commessa ha nella borsa la cartina da 3 euro col tracciato dorato. {A} segue la linea.",
          "Niente cartelli: la commessa riconosce le sue magliette addosso ai turisti e {A} segue la scia."],
        scappa: ["Nel fitto della giungla, la commessa trova un turista senza portachiavi. L'affare viene prima: saluta {A}."],
        ferito: ["Dove si va adesso? La commessa fa strada con la palla di neve gigante e {A} la prende sul ginocchio."],
        male: ["Persi: la commessa chiude {A} nel negozio di souvenir, tra pupazzi e cartoline, finché non passa l'elicottero."]
      },
      fiato: {
        ok: ["{A} si squaglia dal caldo: la commessa tira fuori il ventaglio con lo stegosauro. Magnifico. ¦ Scontrino a parte.",
          "{A} ha fame: la commessa apre la scatola di cioccolatini a forma di uovo di dinosauro."],
        scappa: ["Passato il singhiozzo di {A} con uno scontrino in faccia, la commessa torna a chiudere la cassa."],
        ferito: ["Contro lo spavento la commessa mette a {A} un cappello con corna da triceratopo. Non si toglie più."],
        male: ["{A} ha le vesciche: la commessa offre lo sgabello dietro il banco e poi chiude il negozio. Fino a domani."]
      } },
    "Il Regista di Documentari": { tag: "",
      persi: {
        ok: ["Sentiero sparito: il regista manda il drone in alto e sullo schermo si vede il cancello. {A} segue il drone.",
          "Giungla senza cartelli: il regista riguarda il girato di stamattina e rifà la strada al contrario con {A}."],
        scappa: ["Senza più sentiero, il regista vede due raptor che litigano. Capolavoro: accende la telecamera e lascia {A}."],
        ferito: ["Sotto i piedi solo foglie: il regista chiede a {A} di rifare la caduta. Alla terza, il bernoccolo è vero."],
        male: ["Cartelli rosicchiati: il regista mette {A} sulla piattaforma delle riprese. Luce bella, ma da lì non si parte."]
      },
      fiato: {
        ok: ["{A} ha i crampi: il regista grida «Azione!» e le gambe partono come in un film. ¦ Buona la prima.",
          "{A} ha fame: il regista apre il catering del set, con i panini della troupe."],
        scappa: ["Passati i crampi di {A}, il regista vede la luce perfetta del tramonto e corre a filmarla."],
        ferito: ["Contro il singhiozzo il regista urla «Stop!»: passa, ma a {A} resta la faccia congelata."],
        male: ["{A} ha caldo: il regista offre ombrellone, sdraio e granita. La pausa non finisce più."]
      } },
    "Il Navigatore Satellitare": { tag: "",
      persi: {
        ok: ["Persi: il navigatore dice «a sinistra al tronco caduto» e per una volta ha ragione. {A} è sul viale.",
          "Frecce e insegne masticate: il navigatore ricalcola tre volte, trova il sentiero e {A} fa «Ohhh»."],
        scappa: ["Persi, il navigatore ha l'ultima tacca di batteria: saluta, dice «arrivederci» e lascia {A} al buio."],
        ferito: ["Verde dappertutto, niente uscita: il navigatore ordina «attraversa il lago» e {A} ubbidisce. Scarpe piene."],
        male: ["Nessuno sa la strada: il navigatore conduce {A} in un'isoletta del laghetto e annuncia «sei a destinazione»."]
      },
      fiato: {
        ok: ["{A} ha il fiatone: il navigatore trova «percorso senza salite, 3 minuti in più» e il fiato torna.",
          "{A} ha fame: il navigatore segnala un distributore a 20 metri, pieno e funzionante. ¦ Destinazione: snack."],
        scappa: ["Passato il singhiozzo di {A} a forza di «svolta», il navigatore si spegne per mancanza di segnale."],
        ferito: ["Contro i crampi il navigatore fa fare «inversione a U» dieci volte: passano, ma {A} ha il capogiro."],
        male: ["{A} ha le vesciche: il navigatore propone «fermata consigliata» e la durata è «fino a domani». ¦ Stelle: cinque."]
      } },
    "Il Turista col Marsupio": { tag: "",
      persi: {
        ok: ["Persi nel verde: nel marsupio del turista c'è la mappa del bar, piegata in 16. {A} la apre e ritrova il viale.",
          "Viale sparito, il turista ha il biglietto della visita guidata e fa vedere a {A} la tappa uscita."],
        scappa: ["Nel fitto della giungla, il turista trova una panchina col wi-fi. Deve mandare le foto e saluta {A}."],
        ferito: ["Giungla fitta: il turista fa strada col bastone da selfie e {A} lo prende tra gli occhi."],
        male: ["Smarrita la via d'uscita: il turista porta {A} al punto panoramico per la foto e la fuga finisce lì, in posa."]
      },
      fiato: {
        ok: ["{A} si scioglie dal caldo: dal marsupio esce la borraccia, crema solare e un cappellino. ¦ Il marsupio è infinito.",
          "{A} ha fame: il turista pesca dal marsupio un panino schiacciato ma ancora eccellente."],
        scappa: ["Passata la spina nel piede di {A} con la pinzetta, il turista torna a cercare il suo pullman."],
        ferito: ["Contro i crampi il turista fa mettere a {A} il marsupio come fascia. Passano, ma che figura."],
        male: ["{A} ha le vesciche: il turista stende l'asciugamano da mare e da lì non si alza più nessuno."]
      } },
    "Lo Stagista del Primo Giorno": { tag: "",
      persi: {
        ok: ["Strada persa: lo stagista non conosce il parco, ma sa dov'è la macchinetta del caffè: ci porta {A}, sul viale.",
          "Persi: lo stagista gira il suo badge, sul retro c'è la piantina di emergenza. {A} ringrazia il regolamento."],
        scappa: ["Il capo scrive allo stagista: «fotocopie, subito». Impallidisce, saluta {A} e corre in ufficio."],
        ferito: ["Lo stagista segue il cartello «lavori in corso»: {A} esce col segno della vernice fresca sul sedere."],
        male: ["Lo stagista chiude {A} nello sgabuzzino delle scope, per sicurezza. La chiave ce l'ha il capo, in ferie."]
      },
      fiato: {
        ok: ["{A} ha una fame nera: lo stagista offre il pranzo del primo giorno, fatto dalla mamma. Miracoloso.",
          "Fifa nera: lo stagista confessa che trema di più, e al confronto {A} ha un coraggio da leone."],
        scappa: ["Lo stagista fa passare la sete di {A} con l'acqua del capo, poi si accorge di chi era e sparisce."],
        ferito: ["Per il mal di piedi lo stagista presta le sue scarpe nuove: due numeri meno. {A} cammina sulle punte."],
        male: ["Piede addormentato: lo stagista compila il modulo infortuni, sedici pagine. {A} firma fino a notte."]
      } },
    "La Mascotte Vestita da Dinosauro": { tag: "",
      persi: {
        ok: ["Alberi tutti uguali: un T-Rex scambia la mascotte per un collega, le mostra la via e {A} va dietro.",
          "Nessuna indicazione: la mascotte fa ciao con la zampa, i turisti salutano di rimando e {A} li raggiunge."],
        scappa: ["Senza più sentiero, la mascotte trova una coda di pupazzo uguale alla sua. È la famiglia: saluta {A}."],
        ferito: ["Nessun sentiero, solo rami: la mascotte gira su se stessa e con la coda manda {A} nella siepe."],
        male: ["Strada persa: la mascotte fa entrare {A} nel suo camerino col divano. Uscire? Neanche per sogno."]
      },
      fiato: {
        ok: ["{A} ha paura: la mascotte fa il balletto del parco e la risata si porta via tutto. ¦ Roba del 2003.",
          "{A} ha i piedi a pezzi: la mascotte offre un passaggio sul groppone di peluche. E via di corsa!"],
        scappa: ["Passato il singhiozzo di {A}, la mascotte sente la musica del parco e torna a fare lo spettacolo."],
        ferito: ["Contro lo spavento la mascotte dà un abbraccio peloso: passa, ma {A} ha addosso peli verdi."],
        male: ["{A} ha caldo: la mascotte presta il suo costume. Non si riesce più a uscirne. Fuga finita."]
      } },
    "Il Nonno che Racconta della Leva": { tag: "",
      persi: {
        ok: ["Persi? «Alla leva si faceva così!»: il nonno guarda l'ombra di un ramo e accompagna {A} fino al viale.",
          "Persi: il nonno intona la marcia del suo reparto. Le gambe vanno da sole, e {A} sbuca sul viale."],
        scappa: ["Persi: il nonno riconosce un sasso «identico a quello del '71». Si siede a raccontargli la leva e saluta {A}."],
        ferito: ["Il nonno ordina «pancia a terra!» per orientarsi: {A} si rialza con un tappeto di formiche addosso."],
        male: ["Strada persa: «Si resta dove si è!», ordina il nonno. {A} ubbidisce e si accomoda su un tronco caduto."]
      },
      fiato: {
        ok: ["{A} ha il fiato corto: il nonno racconta la marcia dei 40 chilometri: questa pare una passeggiata.",
          "Brividi e tremarella: il nonno tira fuori la coperta della leva e ci avvolge {A}."],
        scappa: ["Il nonno fa passare la fame di {A} con una galletta, poi ricorda che gioca a carte alle cinque e va."],
        ferito: ["Il nonno sveglia {A} dalla stanchezza con la sveglia a tromba fatta con la bocca. Orecchie fischianti."],
        male: ["Gambe di legno: il nonno comincia la storia della leva dall'inizio. {A} si addormenta lì e ci resta."]
      } },
    "L'Influencer": { tag: "",
      persi: {
        ok: ["Freccia rosicchiata: l'influencer fa la diretta, un follower riconosce l'albero e detta la strada a {A}.",
          "Niente sentiero: l'influencer segue il wi-fi del bar come un cane da tartufo. {A} gli va dietro."],
        scappa: ["Tra liane tutte uguali, l'influencer trova la luce perfetta per la foto e non si muove più. {A} continua."],
        ferito: ["Foglie alte e strada sparita: l'influencer fa posare {A} a bocca di papera, dentro una pozza."],
        male: ["Cartelli rosicchiati: l'influencer porta {A} sulla ruota panoramica spenta, «per lo sfondo». Si resta in cima."]
      },
      fiato: {
        ok: ["{A} ha i crampi: l'influencer dice «ci guardano in 40.000!» e le gambe ripartono. ¦ Erano 12.",
          "{A} ha fame: l'influencer ha lo snack sponsorizzato nello zaino, scatola intera."],
        scappa: ["Passati i crampi di {A}, l'influencer vede finire la batteria e corre a cercare una presa."],
        ferito: ["Contro il singhiozzo l'influencer scatta un flash in faccia: passa, ma {A} vede le stelline."],
        male: ["{A} ha le vesciche: l'influencer apre la diretta «Aspettando i soccorsi», con ospite d'onore."]
      } },
    "Il Criceto": { tag: "",
      persi: {
        ok: ["Persi: il criceto ha le guance piene di popcorn e ne molla uno ogni passo. {A} li segue fino al chiosco.",
          "Persi: il criceto si infila in un buco sotto le radici: è un tunnel che riporta {A} sul sentiero."],
        scappa: ["Il criceto trova una noce più grossa di lui. Decisione presa: fa ciao a {A} con la zampina e resta."],
        ferito: ["Il criceto guida passando in ogni cespuglio basso: {A} lo segue a quattro zampe e ha le ginocchia verdi."],
        male: ["Il criceto guida {A} in cerchio attorno a un albero: al decimo giro ci si siede ad aspettare."]
      },
      fiato: {
        ok: ["{A} ha il morale a terra: il criceto toglie dalla guancia un'arachide e la offre. Impossibile non ripartire.",
          "Spavento: il criceto si addormenta nella mano di {A}, a pancia in su. Il cuore si calma subito."],
        scappa: ["Il criceto fa ridere {A} e passa la fatica, poi trova una ruota di carretto e parte correndoci dentro."],
        ferito: ["Contro il caldo il criceto si infila nel colletto di {A}: fresco zero, solletico infinito."],
        male: ["Il criceto si addormenta sul piede di {A}. Svegliarlo? Mai: meglio aspettare lì i soccorsi."]
      } },
    "Il Neonato": { tag: "",
      persi: {
        ok: ["Il viale è svanito: il neonato punta il ditino verso un palloncino. È quello del chiosco! {A} va di là.",
          "Niente cartelli: il neonato piange dalla parte sbagliata e ride da quella giusta. {A} segue la risata."],
        scappa: ["Coi cartelli spariti, il neonato vede sua nonna sulla panchina e torna in braccio a lei. {A} fa ciao."],
        ferito: ["Qui è tutto uguale: il neonato si aggrappa ai capelli di {A} e non molla. Ora manca un ciuffo."],
        male: ["Strada persa: il neonato si addormenta in braccio. Nessuno osa muoversi, e {A} resta lì fino all'alba."]
      },
      fiato: {
        ok: ["{A} ha paura: il neonato fa una pernacchia al T-Rex lontano e scappa a tutti da ridere. Passa.",
          "{A} ha il fiatone: il neonato ride a crepapelle e tocca fermarsi a ridere con lui. ¦ Il capo è lui."],
        scappa: ["Passata la fame di {A} con un biscottino, il neonato sente la voce della mamma e gattona via."],
        ferito: ["Contro il singhiozzo il neonato dà una manata in faccia a {A}: passa, ma resta l'impronta."],
        male: ["{A} ha i crampi: il neonato vuole la ninna nanna all'infinito e non si riparte più. ¦ Ritornello 27."]
      } },
    "Il Sonnambulo": { tag: "",
      persi: {
        ok: ["Persi? Il sonnambulo chiude gli occhi, allunga le braccia e va dritto al viale, con {A} dietro.",
          "Russando, il sonnambulo scansa radici e pozze come le vedesse. {A} mette i piedi dove li mette lui e passa."],
        scappa: ["Il sonnambulo sogna di stare a casa: si infila sotto un felcione, si rimbocca le foglie e congeda {A}."],
        ferito: ["Il sonnambulo attraversa il ruscello nel punto più fondo: {A} lo segue e fa cic ciac a ogni passo."],
        male: ["Il sonnambulo sale a occhi chiusi su un albero altissimo, {A} dietro. Si sveglia e nessuno sa scendere."]
      },
      fiato: {
        ok: ["{A} casca dal sonno: il sonnambulo presta il cuscino da viaggio. Cinque minuti e si torna in forma.",
          "{A} ha la tremarella: il sonnambulo borbotta nel sonno «tranquilli, è solo un sogno». Ed è bellissimo."],
        scappa: ["Il sonnambulo rimette in piedi {A} con uno sbadiglio contagioso, poi si gira dall'altra parte e va a nanna."],
        ferito: ["Il sonnambulo asciuga il sudore a {A} con il suo calzino. Il sudore va via, l'odore resta."],
        male: ["{A} sbadiglia col sonnambulo, uno, due, tre volte: si sdraiano entrambi e i soccorsi trovano chi russa."]
      } },
    "La Lumaca": { tag: "",
      persi: {
        ok: ["Persi: la lumaca ha lasciato la scia luccicante all'andata, e {A} la segue indietro fino al sentiero.",
          "Frecce e insegne masticate: la lumaca conosce l'unica foglia di insalata del chiosco e {A} segue le antennine."],
        scappa: ["Al terzo giro in tondo, la lumaca trova una foglia di lattuga gigante. Ha deciso: ci vive. {A} la saluta."],
        ferito: ["Giungla fitta: {A} aspetta che la lumaca indichi la strada e intanto si riempie di formiche."],
        male: ["Viale sparito: la lumaca indica la strada in diciotto ore. {A} si siede su un sasso e rinuncia volentieri."]
      },
      fiato: {
        ok: ["{A} ha il fiatone: la lumaca impone il suo passo. Piano piano, il fiato torna tutto. ¦ Il passo più lento del parco.",
          "{A} ha caldo: la lumaca si appiccica in fronte e fa da impacco fresco. Che sollievo."],
        scappa: ["Passata la spina nel piede di {A}, la lumaca fiuta odore di lattuga e se ne va per la sua strada."],
        ferito: ["Contro il singhiozzo la lumaca passeggia sul naso di {A}: passa, ma il naso brilla."],
        male: ["{A} ha le vesciche: la lumaca detta legge. Si riparte «fra un po'», e il po' dura una notte. ¦ Con lei il tempo è relativo."]
      } },
    "Il Cugino Sotuttoio": { tag: "r",
      persi: {
        ok: ["«Il muschio punta a nord, lo sanno tutti»: stavolta il cugino ci azzecca, e {A} trova il viale.",
          "Il cugino ha letto tutto il volantino del parco, pure le righe piccole: ne recita la strada e guida {A}."],
        scappa: ["Il cugino vede un cartello con un errore di ortografia. Saluta {A} e resta a correggerlo col pennarello."],
        ferito: ["«Scorciatoia sicura, fidati»: il cugino porta {A} in mezzo alle ortiche e spiega che fanno bene."],
        male: ["Il cugino giura che l'uscita è in cima al vulcano finto. Arrivati su, niente: {A} aspetta lassù."]
      },
      fiato: {
        ok: ["{A} ha il singhiozzo: il cugino spiega cause, storia e rimedi. Dalla noia il singhiozzo se ne va da sé.",
          "{A} ha la spina nel piede: il cugino, per una volta, sta zitto, la toglie e porta pure lo zaino."],
        scappa: ["Il cugino cura la sete di {A} con un cocco, poi trova una guida del parco da contraddire e se ne va."],
        ferito: ["Contro la stanchezza il cugino prescrive «ginnastica tibetana»: si riparte, ma a {A} resta il collo a virgola."],
        male: ["Mal di pancia: il cugino ordina di non muoversi per dodici ore, «l'ho visto in tv». {A} ubbidisce e resta lì."]
      } },
    "Il Bassotto Fifone": { tag: "",
      persi: {
        ok: ["Strada persa: il bassotto ha paura di tutto, quindi scappa sempre verso casa: {A} lo segue fino al viale.",
          "Persi: il bassotto fiuta la crocchetta caduta stamattina e riporta {A} sul sentiero."],
        scappa: ["Un pappagallo dice «bu». Il bassotto fila alla sua cuccia in biglietteria e lascia {A} sul sentiero."],
        ferito: ["Il bassotto passa sotto ogni tronco caduto: {A} striscia dietro e arriva al sentiero con la pancia nera."],
        male: ["Giungla fitta: il bassotto trema e si rintana in una grotta asciutta: {A} non lo lascia, e lì mettono su casa."]
      },
      fiato: {
        ok: ["Un ruggito e il bassotto salta in braccio a {A}, che per difenderlo ritrova tutte le forze.",
          "{A} si sente giù: il bassotto dà una leccata al naso e porge il suo calzino preferito. Si riparte ridendo."],
        scappa: ["Il bassotto scalda i piedi di {A} e il dolore passa, poi un tuono: sparisce sotto una panchina."],
        ferito: ["Il bassotto abbaia contro la stanchezza di {A} con tanta foga che si riparte con le orecchie tappate."],
        male: ["Il bassotto si infila nel marsupio di {A} e non vuole più muoversi. Impossibile contraddirlo: si resta."]
      } },
    "L'Assistente Vocale": { tag: "r",
      persi: {
        ok: ["Persi: l'assistente vocale sente «strada», capisce «strudel» e per caso porta {A} giusto sul viale.",
          "Frecce e insegne masticate: l'assistente vocale legge la mappa a voce alta, con calma, e {A} la segue."],
        scappa: ["Bussola impazzita: l'assistente vocale capisce «addio» invece di «aiuto», saluta {A} educatamente e si spegne."],
        ferito: ["Liane ovunque: l'assistente vocale grida «Volume 100» nell'orecchio di {A}. Ora fischia tutto."],
        male: ["Persi: l'assistente vocale attiva la sveglia «domani alle 8» e {A} resta nel chiosco ad aspettarla."]
      },
      fiato: {
        ok: ["{A} ha il fiatone: l'assistente vocale mette «respirazione rilassante» con il mare. Funziona davvero. ¦ Onda numero due, anche meglio.",
          "{A} ha fame: l'assistente vocale ordina una pizza al chiosco, consegnata da un omino in bici."],
        scappa: ["Passato il singhiozzo di {A}, l'assistente vocale dice «aggiornamento in corso» e tace."],
        ferito: ["Contro i crampi l'assistente vocale detta lo stretching. A voce alta. Ora {A} ha le gambe annodate."],
        male: ["{A} ha le vesciche: l'assistente vocale conferma «ho annullato la fuga». E non si torna indietro."]
      } },
    "Il Turista che Non Parla la Lingua": { tag: "",
      persi: {
        ok: ["Persi: il turista gira la sua cartina in giapponese, la mette al contrario e accompagna {A} al viale.",
          "Il turista mima un cancello, poi una coda, poi un biglietto: {A} capisce e corre con lui verso l'ingresso."],
        scappa: ["Il turista riconosce il suo pullman tra le fronde. Grida qualcosa di allegro, saluta {A} e sale."],
        ferito: ["{A} capisce «sinistra», il turista diceva «fango»: si passa lo stesso, ma a gambe color cioccolata."],
        male: ["Gesti, sorrisi, un malinteso: il turista porta {A} alla panchina delle foto e lì si aspetta, in posa."]
      },
      fiato: {
        ok: ["{A} ha la faccia spenta: il turista offre un dolcetto dal nome impronunciabile. Buonissimo, si riparte.",
          "{A} trema: il turista abbraccia e canta una canzone del suo paese. Le parole boh, ma calma subito."],
        scappa: ["Il turista passa la sete di {A} col tè del suo thermos, poi vede un connazionale e va a fare due chiacchiere."],
        ferito: ["Per il singhiozzo il turista urla una parola misteriosa: passa, ma a {A} resta un tic al sopracciglio."],
        male: ["{A} dice «sono a pezzi», il turista capisce «picnic» e stende la tovaglia. Fuga finita col dessert."]
      } },
    "La Zia con le Vesciche": { tag: "",
      persi: {
        ok: ["Niente sentiero: la zia non vuole fare un passo in più: con quella motivazione trova la via più corta per {A}.",
          "Persi? La zia si ricorda ogni panchina dell'andata: {A} le segue una per una fino al viale."],
        scappa: ["La zia trova un ruscello fresco per i piedi. Dice a {A} «vai tu, gioia» e ci resta a mollo."],
        ferito: ["La zia cammina scalza e fa passare {A} dove è morbido per lei: cioè nel fango fino alle caviglie."],
        male: ["La zia si siede su un tronco e dichiara «da qui non mi muovo». Nessuno osa contraddirla: {A} resta lì."]
      },
      fiato: {
        ok: ["{A} ha le gambe molli: la zia tira fuori un arsenale di cerotti e il suo biscotto, e subito si riparte.",
          "{A} è giù di morale: la zia, coi piedi a pezzi, fa finta di correre per ridere. Impossibile arrendersi."],
        scappa: ["La zia massaggia i piedi a {A} come nuovi, poi trova un bus navetta e sale prima che qualcuno lo noti."],
        ferito: ["La zia mette al piede di {A} la sua pomata alla canfora: il dolore va, i dinosauri si turano il naso."],
        male: ["La zia dice «riposiamo un attimo» e apre le parole crociate. Dopo sette schemi {A} è ancora lì."]
      } },
    "L'Agente di Viaggio": { tag: "",
      persi: {
        ok: ["Cartelli masticati: l'agente di viaggio trova nel catalogo una «passeggiata panoramica», e {A} è sul viale.",
          "La pista è svanita: l'agente di viaggio conosce ogni trasferimento e {A} sale sulla navetta giusta."],
        scappa: ["Tra liane tutte uguali, l'agente scopre una spiaggia «ancora da vendere». Resta a fare le foto e saluta {A}."],
        ferito: ["Giungla fitta: l'agente propone il «pacchetto avventura», con tuffo nel fango di {A} incluso."],
        male: ["Solo felci a perdita d'occhio: l'agente vende a {A} una notte nel lodge sull'albero, rimborsabile solo domani."]
      },
      fiato: {
        ok: ["{A} si scioglie dal caldo: l'agente tira fuori il voucher per la piscina del parco. Tuffo! ¦ Tutto compreso.",
          "{A} ha fame: l'agente ha il buono pasto per il chiosco, menù completo."],
        scappa: ["Passato lo spavento di {A}, l'agente riceve una prenotazione urgente e sparisce tra le liane."],
        ferito: ["Contro il singhiozzo l'agente legge le clausole del contratto: passa, ma a {A} si chiudono gli occhi."],
        male: ["{A} ha i crampi: l'agente propone il relax all inclusive sulla panchina. Il ritorno è domani. ¦ Pensione completa."]
      } },
    "Il Gattino": { tag: "",
      persi: {
        ok: ["Terzo giro in tondo: il gattino sente profumo di croccantini, miagola e riporta {A} sul viale del guardiano.",
          "Niente cartelli: il gattino cammina a coda alta come una bandierina, e {A} lo segue fino al viale."],
        scappa: ["Coi cartelli spariti, il gattino vede un moscone e gli salta addosso. {A} lo lascia lì, felicissimo."],
        ferito: ["Nessun sentiero, solo rami: il gattino si arrampica sulla testa di {A} con le unghie. Ora c'è il tatuaggio."],
        male: ["Bivio mai visto: il gattino si addormenta sulle ginocchia di {A}. Nessuno si alza più: fuga finita."]
      },
      fiato: {
        ok: ["{A} ha paura: il gattino fa le fusa a tutto volume contro la guancia e il cuore rallenta. ¦ Terapia a motore.",
          "{A} ha fame: il gattino porta in bocca una fetta di prosciutto presa dal picnic. Che tesoro."],
        scappa: ["Passato il singhiozzo di {A} con una zampata, il gattino si allontana: troppo rumore, ciao."],
        ferito: ["Contro i crampi il gattino fa la pasta sulla gamba di {A}: passano, ma i pantaloni sono bucati."],
        male: ["{A} ha le vesciche: il gattino si sdraia sulle scarpe tolte. Impossibile rimetterle, fuga finita."]
      } },
    "La Coppia che Litiga": { tag: "r",
      persi: {
        ok: ["Persi? Lui dice destra, lei sinistra: {A} va avanti, e loro litigando aprono la giungla fino al viale.",
          "Persi: la coppia si rinfaccia tutte le svolte dell'andata, una per una: {A} prende nota e ritrova il viale."],
        scappa: ["La coppia fa pace in mezzo alle felci. Si tengono per mano, salutano {A} e proseguono a lume di lucciole."],
        ferito: ["La coppia tira {A} in due direzioni, uno per braccio: si arriva sul sentiero con le maniche lunghe."],
        male: ["La coppia chiede a {A} di fare da arbitro. Si siedono tutti sul tronco: il processo dura fino a domani."]
      },
      fiato: {
        ok: ["{A} ha fame: tra una frecciatina e l'altra la coppia offre due panini, a gara su chi l'ha fatto meglio.",
          "{A} crolla: la coppia bisticcia su chi deve portare lo zaino. Alla fine lo portano in due, ed è una pacchia."],
        scappa: ["Passata la tremarella di {A} col loro spettacolo, la coppia si tiene il muso e se ne va ognuno per sé."],
        ferito: ["Contro il singhiozzo la coppia urla all'unisono: passa, ma a {A} fischiano tutte e due le orecchie."],
        male: ["Mal di testa: {A} si mette i tappi e si siede al chiosco. La coppia continua: meglio aspettare lì."]
      } },
    "La Gallina": { tag: "r",
      persi: {
        ok: ["Alberi tutti uguali: la gallina becca una patatina dopo l'altra e porta {A} fino al viale dei chioschi.",
          "Sotto i piedi solo foglie: la gallina sbatte le ali, fa coccodè e guida {A} proprio al viale."],
        scappa: ["Senza più sentiero, la gallina trova un nido abbandonato e si mette a covare. {A} la saluta."],
        ferito: ["Giungla fitta: la gallina becca le gambe di {A} per tutto il tragitto. Ora è tutto un puntino."],
        male: ["Il viale è svanito: la gallina porta {A} nel pollaio del parco, al sicuro, e la porta si chiude da fuori."]
      },
      fiato: {
        ok: ["{A} ha fame: la gallina fa un uovo fresco sul sasso caldo. Frittata servita. ¦ Di giornata.",
          "{A} ha paura: la gallina fa un balletto stortissimo e scappa una risata che scaccia tutto."],
        scappa: ["Passata la paura di {A} con un coccodè, la gallina va dietro a un verme grasso."],
        ferito: ["Contro il singhiozzo la gallina becca il naso di {A}: passa, ma il naso diventa un faro. ¦ Si vede da lontano."],
        male: ["{A} ha le vesciche: la gallina si accovaccia in grembo e nessuno osa muoverla. Fino a domani."]
      } },
    "Il Tartarugone": { tag: "",
      persi: {
        ok: ["Persi: il tartarugone ha cent'anni e ricorda la strada di quando il viale non c'era. {A} lo segue.",
          "Il tartarugone punta deciso all'orto del ristorante, che dà sul viale. {A} va allo stesso passo."],
        scappa: ["Il tartarugone trova una pozza di fango perfetta. Si immerge fino al collo, occhi chiusi. Ciao {A}."],
        ferito: ["Il tartarugone guida così piano che {A} si siede sul bordo di un formicaio. Formiche nei pantaloni."],
        male: ["Il tartarugone fa strada e {A} dietro: al tramonto hanno fatto tre metri, e ci si accampa lì."]
      },
      fiato: {
        ok: ["{A} ha il fiatone: al passo del tartarugone non si suda, e l'aria torna da sola. ¦ Finalmente.",
          "{A} non ne può più: il tartarugone si accovaccia e porge il guscio come panchina, con garbo."],
        scappa: ["Il tartarugone rinfresca {A} con uno spruzzo di pozza, poi ricorda un appuntamento del 1950 e va."],
        ferito: ["{A} ha caldo: il tartarugone scrolla il fango, che finisce in un occhio. Fresco, ma si vede a metà."],
        male: ["{A} ha i crampi: si appoggia al guscio, il tartarugone si addormenta e non si muove per due giorni."]
      } },
    "Il Navigatore del 1998": { tag: "",
      persi: {
        ok: ["Persi: il navigatore del 1998 mostra il parco com'era, col vecchio sentiero: c'è ancora, e {A} lo trova.",
          "Il navigatore carica per dieci minuti, poi disegna una freccia a quadretti: porta {A} dritto al viale."],
        scappa: ["Il navigatore del '98 trova segnale e parte un aggiornamento di 27 anni. Si spegne, {A} va avanti."],
        ferito: ["Il navigatore dice «al casello gira» e c'è un'ortica al posto del casello: {A} ci finisce dentro."],
        male: ["Il navigatore porta {A} al vecchio ingresso del parco, chiuso, con due panchine. Si aspetta lì."]
      },
      fiato: {
        ok: ["{A} si lamenta: il navigatore annuncia tutto allegro «Arrivo tra 3 minuti!». Si riparte.",
          "{A} casca dal sonno: il navigatore spara la suoneria del 1998 a tutto volume e il sonno scappa."],
        scappa: ["Il navigatore finisce le pile, fa un «bip» a {A} e si addormenta sotto una foglia."],
        ferito: ["Il navigatore strilla «Ricalcolo!» nell'orecchio di {A} cento volte: si riparte col mal di testa."],
        male: ["Il navigatore dice «destinazione raggiunta» e {A} resta lì: con le macchine non si discute."]
      } },
    "L'Amico Immaginario": { tag: "",
      persi: {
        ok: ["Persi: {A} chiede all'amico immaginario, che risponde «sinistra». Nessun altro ha sentito, ma è giusto.",
          "L'amico immaginario sale sulle spalle di {A} senza pesare un grammo e da lì vede il viale."],
        scappa: ["L'amico immaginario vede un bimbo con la merenda più grossa: si trasferisce da lui e fa ciao a {A}."],
        ferito: ["L'amico immaginario giura «qui c'è un ponte» e non c'è: {A} fa un volo nel fosso, sedere ammaccato."],
        male: ["L'amico giura che l'uscita è nella casetta dei giochi: {A} entra, e si gioca fino a domani."]
      },
      fiato: {
        ok: ["{A} trema di paura: l'amico immaginario fa la guardia col suo scudo invisibile, e il cuore si calma.",
          "{A} ha sete: l'amico immaginario porge un bicchiere che non c'è e torna in mente la bottiglietta."],
        scappa: ["L'amico immaginario fa ridere {A} e passa la fatica, poi un altro bambino lo chiama, e va."],
        ferito: ["L'amico immaginario sveglia {A} con un «BU!»: il salto è tale che si sbatte un ginocchio."],
        male: ["L'amico immaginario propone a {A} il gioco delle statue. Lui non perde mai: si resta lì immobili."]
      } },
    "Il Cane Robot Scarico": { tag: "",
      persi: {
        ok: ["Persi: il cane robot si accende un minuto, abbaia «VIALE» e punta il muso. {A} fa in tempo.",
          "Con l'ultima tacca il cane robot torna in automatico alla sua cuccia sul viale. {A} lo segue."],
        scappa: ["Il cane robot fiuta una presa libera su un lampione e si attacca. Saluta {A} con la coda."],
        ferito: ["Il cane robot va in tilt e agita la coda di metallo come un frustino: sul polpaccio di {A}."],
        male: ["Il cane robot si spegne sul ciglio di un fosso, senza batteria. {A} resta a fargli compagnia."]
      },
      fiato: {
        ok: ["{A} ha caldo: il cane robot punta la sua ventola di raffreddamento in faccia. ¦ Batteria: 3%.",
          "{A} è giù: il cane robot dà la zampa con l'energia che gli resta e fa un «bip» dolce."],
        scappa: ["Il cane robot consola {A}, poi entra in risparmio energetico sotto un sasso. Buonanotte."],
        ferito: ["{A} ciondola: il cane robot abbaia a tutto volume. Sveglia, ma con un orecchio tappato."],
        male: ["Il cane robot si spegne sulle ginocchia di {A}, pesante come un frigo: si aspettano i soccorsi."]
      } },
    "Il Pigro in Amaca": { tag: "",
      persi: {
        ok: ["Persi: il pigro dondola con un occhio solo aperto, vede il viale tra le foglie e col piede lo indica a {A}.",
          "Il pigro sa la strada: dormiva proprio lì di fronte. Sbadiglia «sinistra» e {A} ci va."],
        scappa: ["Il pigro trova due alberi alla distanza perfetta, appende l'amaca e saluta {A} a occhi chiusi."],
        ferito: ["Il pigro presta l'amaca per guardare dall'alto: {A} si ribalta nelle foglie bagnate."],
        male: ["Il pigro dice «cinque minuti» e offre la seconda amaca. {A} ci si sdraia e il parco chiude."]
      },
      fiato: {
        ok: ["{A} ha il fiatone: il pigro insegna a non fare assolutamente niente. Funziona subito.",
          "{A} ha caldo: il pigro si alza, incredibile, e va a prendere una foglia per fare vento. Storico."],
        scappa: ["Il pigro sfama {A} con un biscotto, torna indietro a cercare il cuscino e non ritorna."],
        ferito: ["Il pigro sveglia {A} con un colpo d'amaca: il sonno passa, la schiena duole."],
        male: ["{A} ha i piedi a pezzi: il pigro assicura che passa da solo, basta aspettare. Si aspetta."]
      } },
    "Il Piccione": { tag: "",
      persi: {
        ok: ["Persi: il piccione torna sempre alla piazza dei popcorn, che dà sul viale. {A} gli va dietro.",
          "Il piccione cammina deciso, testa avanti e testa indietro, fino a un cartello intero che {A} legge."],
        scappa: ["Il piccione vede una statua nuova, pulitissima. Deve andarci: saluta {A} con un «gru»."],
        ferito: ["Il piccione indica la via dall'alto e atterra sulla testa di {A}: due beccate e un bozzo."],
        male: ["Il piccione si posa sul tetto del chiosco e non scende: {A} sale a prenderlo e resta lassù con lui."]
      },
      fiato: {
        ok: ["{A} è a terra: il piccione porta nel becco il biglietto di un cioccolatino, «Non mollare».",
          "{A} ha fame: il piccione spezza in due la sua patatina e ne spinge metà. Da lui è un gesto enorme."],
        scappa: ["Il piccione tira su il morale a {A}, poi trova un cono gelato per terra. Arrivederci e grazie."],
        ferito: ["{A} si addormenta in piedi: il piccione becca il lobo. Sveglia immediata, lobo rosso."],
        male: ["{A} ha le gambe stanche: il piccione si addormenta sullo zaino. Svegliarlo no, quindi si aspetta."]
      } },
    "Il Cartello che Gira col Vento": { tag: "",
      persi: {
        ok: ["Persi: una raffica fa girare il cartello, che si pianta verso il viale. Ci azzecca, e {A} ringrazia.",
          "Il cartello gira e gira finché un'ape si posa sulla freccia e la blocca: {A} le crede, ed è giusto."],
        scappa: ["Una folata stacca il cartello dal palo e lo porta a spasso per il parco. {A} gli augura buon viaggio."],
        ferito: ["Il cartello scatta mentre {A} legge: la freccia lascia un bel segno rosso sulla fronte."],
        male: ["{A} segue il cartello fedelmente, ma il vento gira sempre: si finisce sulla giostra spenta, e si resta."]
      },
      fiato: {
        ok: ["{A} bolle dal caldo: il cartello gira così veloce che fa da ventilatore. Mai stati così comodi.",
          "{A} sta per arrendersi: il cartello si ferma tre volte di fila su «Gelati». Segno del destino!"],
        scappa: ["Rinfrescata la testa di {A}, il cartello si svita dal palo e rotola giù per la discesa."],
        ferito: ["Il cartello fa vento a {A} per la fiacca, fortissimo: si riparte con un torcicollo da manuale."],
        male: ["{A} si appoggia al palo aspettando il vento giusto: fino a domani non soffia, e si dorme lì."]
      } },
    // ---- 🥩 L'Esca ----
    "Bistecca Gigante": { tag: "",
      trex: {
        ok: ["Il T-Rex sbarra la strada: {A} appende la bistecca a un ramo alto e lui ci salta sotto con le braccine.",
          "Davanti al T-Rex {A} posa la bistecca: lui chiude gli occhi e la annusa. ¦ Momento romantico."],
        perde: ["Il T-Rex si prende la bistecca intera e se la porta a letto come un cuscino. {A} passa in punta di piedi. ¦ Sogni d'oro."],
        ferito: ["Il T-Rex arriva sulla bistecca così in fretta che lo spostamento d'aria lascia i capelli di {A} dritti."],
        male: ["Al T-Rex la bistecca non basta: {A} sale su un traliccio e ci resta felice, a guardare il tramonto."]
      },
      raptor: {
        ok: ["Sei raptor in cerchio: {A} lancia la bistecca e parte una rissa per decidere chi la taglia.",
          "I raptor circondano {A}, che alza la bistecca: tutti si siedono composti, come a tavola. ¦ Educatissimi."],
        perde: ["Tre raptor afferrano la bistecca, tre afferrano loro: il corteo se ne va nella giungla e {A} passa."],
        ferito: ["I raptor saltano sulla bistecca tutti insieme e {A} si ritrova con uno schizzo di sugo nelle orecchie."],
        male: ["I raptor spazzolano la bistecca: {A} si chiude in una cabina e ci resta, a chiacchierare beatamente."]
      } },
    "Mucca Finta a Grandezza Naturale": { tag: "",
      trex: {
        ok: ["Ecco il T-Rex: {A} spinge avanti la mucca finta e lui la corteggia con un inchino. ¦ Lei fa la preziosa.",
          "Il T-Rex punta la mucca finta: {A} ci si nasconde dentro e muggisce, lui risponde educato e se ne va."],
        perde: ["Il T-Rex si innamora della mucca finta e se la trascina nella giungla: {A} saluta gli sposi e va."],
        ferito: ["Col T-Rex davanti {A} trascina la mucca finta di corsa e prende una codata di plastica sul naso."],
        male: ["Il T-Rex addenta la mucca finta e si imbroncia: {A} va nella stalla didattica e ci resta a mungere."]
      },
      raptor: {
        ok: ["I raptor circondano {A}, che tira fuori la mucca finta: la studiano con aria da veterinari.",
          "Il branco di raptor fiuta carne: {A} fa muggire la mucca finta e loro scappano a chiamare la mamma."],
        perde: ["I raptor si infilano in cinque nella mucca finta e partono con dieci zampe. Via libera per {A}."],
        ferito: ["I raptor tirano la mucca finta per la coda: si stacca e {A} fa un volo di sedere nel fango."],
        male: ["I raptor smascherano la mucca finta: {A} si arrampica sul silos del mangime e lassù schiaccia un pisolino."]
      } },
    "Porchetta Intera": { tag: "",
      trex: {
        ok: ["Il T-Rex ruggisce: {A} fa rotolare la porchetta giù per la collina e lui la insegue come un cane felice.",
          "Muso a muso col T-Rex, {A} offre la porchetta. Lui ne stacca metà e lascia l'altra con un inchino. ¦ Signore si nasce."],
        perde: ["Il T-Rex ha davanti la porchetta: se la mette sotto il mento e ci si addormenta. {A} passa piano. ¦ Pennichella."],
        ferito: ["{A} trascina la porchetta davanti al T-Rex e la lancia: ora ha la schiena piegata come un punto di domanda."],
        male: ["Il T-Rex spazzola la porchetta e chiede il bis: {A} sale sulla ruota panoramica e si gode giri fino a sera."]
      },
      raptor: {
        ok: ["I raptor accerchiano {A}: la porchetta rotola in mezzo e loro si mettono in fila per la fetta.",
          "Branco di raptor! {A} mette la porchetta per terra: uno prende la crosta e la porta in regalo alla mamma."],
        perde: ["I raptor si caricano la porchetta sulla schiena in cinque e la portano via in processione davanti a {A}."],
        ferito: ["I raptor tirano la porchetta di qua, {A} di là: ora ha le braccia lunghe da gorilla. ¦ Comode per grattarsi."],
        male: ["Mentre i raptor banchettano con la porchetta, {A} si sistema su un'isoletta e da lì non si muove più. ¦ Ferie."]
      } },
    "Richiamo per T-Rex": { tag: "r",
      trex: {
        ok: ["Il T-Rex sbarra il passo: {A} suona il richiamo dietro una roccia e lui corre a vedere chi è. ¦ Permaloso.",
          "Muso del T-Rex davanti: {A} fa il richiamo dolce e lui si mette a cantare a occhi chiusi."],
        perde: ["Il T-Rex crede che il richiamo sia un rivale e lo schiaccia col piede. Per {A} il passo è libero."],
        ferito: ["{A} soffia il richiamo per mandare via il T-Rex e ci mette tanto fiato che gira la testa."],
        male: ["Al richiamo di {A} arrivano T-Rex e fidanzata: dal tetto della biglietteria si segue l'idillio. Che bello."]
      },
      raptor: {
        ok: ["Raptor tutt'intorno: {A} suona il richiamo e loro scappano, convinti che arrivi il capo del quartiere.",
          "I raptor stringono il cerchio: {A} fa il verso di un T-Rex col raffreddore e loro chiedono scusa."],
        perde: ["Il raptor capo vuole il richiamo per farsi rispettare e se lo porta via suonandolo. Campo libero: {A} fila."],
        ferito: ["Col richiamo {A} fa scappare i raptor, ma dopo un'ora parla ancora come un dinosauro."],
        male: ["I raptor scoprono il richiamo finto e si offendono: {A} si sdraia sul carro della parata e non scende più."]
      } },
    "Drone Ronzante": { tag: "",
      trex: {
        ok: ["Il T-Rex blocca il sentiero: {A} fa volare il drone in tondo e lui gira finché non gli gira la testa.",
          "{A} fa ronzare il drone sul naso del T-Rex: con le braccine non lo acchiappa e gli corre dietro offeso. ¦ Sei tonnellate di permalosità."],
        perde: ["Il T-Rex azzanna il drone al volo e se ne va con la pancia che ronza. {A} riprende il cammino."],
        ferito: ["Il drone schiva il T-Rex e vira sulla testa di {A}: taglio di capelli tutto nuovo. ¦ Anche gratis."],
        male: ["Il drone si scarica sul muso del T-Rex: {A} sale sulla torre dell'acqua e ci resta, con un gran panorama."]
      },
      raptor: {
        ok: ["I raptor stringono il cerchio: il drone di {A} si abbassa e loro saltano uno sopra l'altro, a piramide.",
          "Branco di raptor: {A} fa fare al drone un giro e tutti lo seguono in fila indiana fino al laghetto."],
        perde: ["Un raptor in groppa a un compagno acchiappa il drone e il branco se lo porta via. Via libera per {A}."],
        ferito: ["{A} guida il drone a naso in su per seminare i raptor e finisce col torcicollo."],
        male: ["Un raptor col telecomando manda il drone dietro a {A}, che si ferma su un albero e ci fa merenda fino a sera."]
      } },
    "Tonno Intero": { tag: "",
      trex: {
        ok: ["Il T-Rex ruggisce: {A} gli porge il tonno intero e lui lo abbraccia con le lacrime agli occhi. ¦ Pesce fresco!",
          "Davanti al T-Rex {A} fa scivolare il tonno giù per il viale in discesa: lui lo rincorre in punta di piedi."],
        perde: ["Il T-Rex si prende il tonno e lo va a lavare nel fiume: la corrente se li porta a spasso. {A} ringrazia e va."],
        ferito: ["{A} solleva il tonno intero davanti al T-Rex: la schiena dice basta e cammina a zig zag."],
        male: ["Il T-Rex finisce il tonno e vuole la scatoletta: {A} si mette in salvo sul molo e ci resta a pescare."]
      },
      raptor: {
        ok: ["I raptor circondano {A}, che posa il tonno: serve tutto il branco solo per girarlo. ¦ Lavoro di squadra.",
          "Branco di raptor! {A} fa dondolare il tonno e loro seguono la coda con la testa, ipnotizzati."],
        perde: ["I raptor caricano il tonno in spalla come una canoa e spariscono cantando. La strada ora è di {A}."],
        ferito: ["Il tonno sguscia dalle braccia tra i raptor e molla uno schiaffo di coda sulla guancia di {A}."],
        male: ["I raptor litigano per il tonno: {A} sale sulla piattaforma dei delfini e resta a giocare a palla con loro."]
      } },
    "Carrello di Salsicce": { tag: "",
      trex: {
        ok: ["Un ruggito: {A} spinge il carrello di salsicce in discesa e il T-Rex gli trotta dietro felice.",
          "Col T-Rex davanti, {A} porge una salsiccia alla volta: lui si mette educatamente in fila."],
        perde: ["Il T-Rex infila la testa nel carrello di salsicce e se ne va col cappello nuovo: {A} prosegue. ¦ Elegante."],
        ferito: ["{A} dà al carrello una spinta contro il T-Rex e riparte con una collana di salsicce fredde al collo."],
        male: ["Il carrello di salsicce si inchioda davanti al T-Rex: {A} si chiude nel chiosco dei gelati e non esce più. ¦ Fragola."]
      },
      raptor: {
        ok: ["I raptor circondano {A}, che lancia le salsicce a destra e sinistra: ognuno corre dietro alla sua.",
          "Raptor ovunque: {A} tira fuori la fila di salsicce e loro ci giocano al tiro alla fune. Il più piccolo vince."],
        perde: ["I raptor saltano nel carrello, mollano il freno e partono giù per il viale urlando. {A} saluta."],
        ferito: ["Un raptor trova le salsicce nelle tasche di {A} e le strappa tutte: addio pantaloni lunghi. ¦ Moda estate."],
        male: ["Finite le salsicce, i raptor aspettano il bis: {A} sale sulla tettoia, si stende al sole e resta lì."]
      } },
    "Fuochi d'Artificio": { tag: "r",
      trex: {
        ok: ["Il T-Rex blocca il viale: {A} accende i fuochi e lui resta col naso all'insù a dire «ooh».",
          "Davanti al T-Rex parte un razzetto rosa di {A}: lui lo scambia per una farfalla e la insegue."],
        perde: ["Il T-Rex annusa la scatola dei fuochi mentre parte tutto insieme: finiti in un colpo. {A} scivola via."],
        ferito: ["{A} accende i fuochi per il T-Rex e una scintilla buca il cappello come uno scolapasta."],
        male: ["Il T-Rex detesta i fuochi e cerca chi li ha accesi: {A} si fa una cuccia nella cisterna vuota e non esce più."]
      },
      raptor: {
        ok: ["I raptor in cerchio: {A} accende una girandola e loro girano con lei finché non cascano.",
          "Sei raptor attorno a {A}, che fa partire il botto più grosso: scappano a nascondersi sotto le foglie."],
        perde: ["Un raptor afferra il mazzo di fuochi acceso e il branco lo rincorre per tutta la valle. {A} si gode la pace."],
        ferito: ["Contro i raptor {A} dà fuoco alla miccia corta: addio punte dei capelli."],
        male: ["I raptor aspettano il gran finale dei fuochi: {A} resta sulla torretta, con la vista migliore di tutte."]
      } },
    "Proiettore di Ologrammi": { tag: "r",
      trex: {
        ok: ["C'è il T-Rex! {A} proietta una T-Rex con le ciglia lunghe e lui la segue nel bosco, tutto pettinato.",
          "Il T-Rex si trova davanti un T-Rex enorme fatto di luce, acceso da {A}: chiede scusa e torna indietro. ¦ Persona educata."],
        perde: ["Il T-Rex morde il dinosauro finto, poi il proiettore vero, e va via con la pancia luminosa. {A} riparte."],
        ferito: ["Il T-Rex ignora l'ologramma, il proiettore abbaglia {A}, che poi cammina vedendo palline verdi."],
        male: ["L'ologramma si spegne e il T-Rex si offende: {A} si sistema nel bagno del parco e ci resta, cantando."]
      },
      raptor: {
        ok: ["I raptor accerchiano {A}: il proiettore accende un gallo gigante e tutti vanno a vederlo da vicino.",
          "{A} proietta dieci copie di sé in giro: i raptor si dividono per controllarle tutte. ¦ Che lavoraccio."],
        perde: ["I raptor scoprono il telecomando e si portano il proiettore al cinema: per {A} strada libera. ¦ Con i popcorn."],
        ferito: ["Il proiettore spara contro i raptor un fulmine finto così vero che a {A} viene il singhiozzo."],
        male: ["Il proiettore mostra ai raptor un picnic, e loro ci si siedono: {A} si gode la scena da un albero e resta su."]
      } },
    "Prosciutto Intero": { tag: "",
      trex: {
        ok: ["Il T-Rex sbuca tra le palme: {A} gli tira il prosciutto e lui lo tiene come un violino. ¦ Stonato.",
          "Davanti al T-Rex {A} appende il prosciutto a una corda: lui ci dà testate felici come a un sacco da pugile."],
        perde: ["Il T-Rex prende il prosciutto per il gambo, come un gelato, e se lo gusta lontano. {A} applaude e riparte."],
        ferito: ["{A} fa roteare il prosciutto per il T-Rex e il prosciutto continua a girare, portandosi dietro il braccio."],
        male: ["Il T-Rex pretende un altro prosciutto: {A} sale sul campanile e ci resta a suonare mezzogiorno."]
      },
      raptor: {
        ok: ["Raptor da ogni parte: {A} stacca una fetta col dito e loro si mettono in fila col numerino.",
          "I raptor chiudono il cerchio: {A} rotola il prosciutto tra le loro zampe e parte una partita a birilli."],
        perde: ["Sei raptor spolpano il prosciutto e poi litigano per l'osso fino in fondo alla valle. {A} fa ciao e prosegue."],
        ferito: ["{A} difende il prosciutto dai raptor e nella gara di tiro lascia sul campo una manica."],
        male: ["Il prosciutto finisce e i raptor frugano nello zaino: {A} va sullo scivolo ad acqua e non smette più."]
      } },
    "Dinosauro Robot": { tag: "",
      trex: {
        ok: ["Il T-Rex sbarra la via: il robot di {A} gli fa un inchino e balla con lui un valzer a braccine corte.",
          "{A} manda il dinosauro robot davanti al T-Rex: i due si ringhiano educatamente per mezz'ora. ¦ Nessuno molla."],
        perde: ["Il T-Rex prende il robot per un fratellino e se lo porta a casa sotto braccio. {A} continua la fuga."],
        ferito: ["Il robot risponde al T-Rex con un ruggito dalle casse puntate su {A}: orecchie che fischiano fino a sera."],
        male: ["Il dinosauro robot si allea col T-Rex: {A} sale su una giostra e resta lì a girare, di ottimo umore."]
      },
      raptor: {
        ok: ["Raptor in cerchio: il robot di {A} fa la ruota con la testa e il branco gli si siede attorno a studiarlo.",
          "{A} fa marciare il dinosauro robot: i raptor lo eleggono capo e lo seguono nella giungla."],
        perde: ["I raptor smontano il dinosauro robot e scappano con una vite a testa: {A} se ne va per la sua strada."],
        ferito: ["Il robot scodinzola troppo forte davanti ai raptor e rifila a {A} una botta sul sedere."],
        male: ["Il robot va in tilt e chiama altri raptor: {A} si ferma sul tetto del museo e ci passa una bella serata."]
      } },
    "Razzo di Segnalazione": { tag: "r",
      trex: {
        ok: ["Il T-Rex avanza: {A} spara il razzo dall'altra parte e lui corre dietro alla luce rossa.",
          "Faccia a faccia col T-Rex, {A} accende il razzo: lui lo crede un drago più grosso e si scansa."],
        perde: ["Il T-Rex acchiappa il razzo al volo e se ne va sbuffando fumo rosso dalle narici. {A} se la svigna."],
        ferito: ["Il razzo per il T-Rex parte storto e passa tra le gambe di {A}: pantaloni bruciacchiati."],
        male: ["Il razzo cade da {A}, il T-Rex lo segue: nel tunnel dell'acquario si sta a guardare i pesci fino a sera."]
      },
      raptor: {
        ok: ["I raptor circondano {A}: il razzo sale fischiando e tutti alzano il muso, dimenticando il resto.",
          "Branco di raptor! {A} disegna cerchi di fumo col razzo e loro ci saltano dentro come al circo."],
        perde: ["Il razzo ricade nell'erba e i raptor se lo contendono fin dentro la giungla. Il sentiero resta a {A}."],
        ferito: ["Per spaventare i raptor {A} accende il razzo al contrario: faccia nera come uno spazzacamino."],
        male: ["I raptor scambiano il razzo per l'invito a una festa: in venti. {A} si gode tutto dall'isola del laghetto."]
      } },
    "Barbecue Acceso": { tag: "r",
      trex: {
        ok: ["Il T-Rex annusa il barbecue di {A}, si siede e aspetta buono il suo turno. ¦ Senza saltare la fila.",
          "Davanti al T-Rex {A} soffia il fumo a sinistra: lui lo segue a occhi chiusi, tutto sognante."],
        perde: ["Il T-Rex si porta via il barbecue ancora fumante stringendolo al petto. {A} passa senza fretta."],
        ferito: ["Per tentare il T-Rex {A} gira le costine senza pinze, proprio sul fuoco: addio sopracciglia."],
        male: ["Il T-Rex trova la carne troppo cotta e si offende col barbecue: {A} sale sulla gru e resta a godersi la vista."]
      },
      raptor: {
        ok: ["Raptor tutt'intorno! {A} mette sulla griglia il pranzo e il branco litiga su chi controlla il fuoco.",
          "Il fumo del barbecue copre {A}: i raptor tossiscono, si cercano tra loro e spariscono."],
        perde: ["I raptor spingono il barbecue giù per la discesa e gli corrono dietro a bocca aperta. {A} va oltre."],
        ferito: ["{A} distrae i raptor con la griglia e riparte profumando di salsiccia: lo annusano perfino le farfalle. ¦ Profumo da sagra."],
        male: ["Il barbecue si spegne e i raptor guardano chi cucina: {A} si chiude in una serra piena di fragole e ci resta."]
      } },
    "Cassa di Polli Arrosto": { tag: "",
      trex: {
        ok: ["Il T-Rex sbarra la via: {A} apre la cassa e gli lancia un pollo alla volta lontano, sempre più lontano.",
          "Col T-Rex che ringhia, {A} apre la cassa di polli: lui conta, si confonde e ricomincia."],
        perde: ["Il T-Rex resta con la testa nella cassa di polli e se ne va urtando gli alberi. {A} taglia per il prato."],
        ferito: ["{A} porta la cassa di polli davanti al T-Rex e finisce con le mani unte fino ai gomiti."],
        male: ["Il T-Rex vuole altri polli: {A} si chiude nella cucina del self service e ci resta a fare il purè."]
      },
      raptor: {
        ok: ["Raptor in cerchio: {A} dà una coscia a testa e loro si mettono a mangiare composti, zampa sotto il mento.",
          "I raptor assaltano: {A} rovescia la cassa di polli e il branco si tuffa senza guardare più nessuno."],
        perde: ["I raptor si caricano la cassa sulla testa e la portano al nido in processione. Intanto {A} taglia la corda."],
        ferito: ["Nella calca dei raptor attorno ai polli {A} perde un bottone, due, tutti."],
        male: ["Finiti i polli, i raptor reclamano il contorno: {A} pranza in pace sul tetto del bus e non ha fretta."]
      } },
    "Fumogeni Colorati": { tag: "r",
      trex: {
        ok: ["Il T-Rex davanti! {A} accende un fumogeno rosa: lui crede che sia zucchero filato e va ad assaggiarlo.",
          "Tra il T-Rex e {A} si alza una nebbia a strisce: lui ammira l'arcobaleno e dimentica cosa stava facendo."],
        perde: ["Il T-Rex inghiotte i fumogeni e se ne va sbuffando viola dal naso. {A} può ripartire."],
        ferito: ["{A} tiene i fumogeni controvento per confondere il T-Rex ed esce con la faccia tutta blu. ¦ Un mirtillo."],
        male: ["Nel fumo dei fumogeni {A} sale sul trenino, col T-Rex lì sotto: un giro dopo l'altro e chi scende più."]
      },
      raptor: {
        ok: ["I raptor stringono il cerchio: {A} accende un fumogeno per ogni colore e ognuno insegue il suo preferito.",
          "Una nuvola arancione copre i raptor: quando si dirada litigano su chi è il più bello. {A} passa."],
        perde: ["Un raptor acchiappa il fumogeno e il branco parte in corteo, tutto festoso. {A} li guarda andare."],
        ferito: ["Contro i raptor {A} accende un fumogeno troppo vicino e tossisce giallo per tutto il sentiero."],
        male: ["I raptor ballano nel fumo dei fumogeni: {A} si sdraia su una panchina alta e resta lì a godersi lo spettacolo."]
      } },
    "Altoparlante da Concerto": { tag: "r",
      trex: {
        ok: ["Il T-Rex ruggisce: {A} risponde con l'altoparlante al massimo e lui si siede, ammutolito. ¦ Battuto.",
          "{A} mette un valzer a volume altissimo: il T-Rex si mette a ballare e sgombera la strada."],
        perde: ["Il T-Rex canta dentro l'altoparlante fino a farlo saltare. Poi si inchina. {A} si rimette in marcia."],
        ferito: ["{A} accende l'altoparlante davanti al T-Rex tenendo l'orecchio troppo vicino: sente solo fischi."],
        male: ["Il T-Rex adora la canzone e vuole il bis fino a sera: {A} resta sul palco a fare da deejay."]
      },
      raptor: {
        ok: ["I raptor circondano {A}: parte una musica da discoteca e loro si scatenano dimenticando tutto.",
          "Branco di raptor! {A} urla «a tavola!» nell'altoparlante e tutti corrono verso la mensa."],
        perde: ["I raptor scoprono il microfono, si portano via tutto e fanno il karaoke nella giungla. {A} sgattaiola oltre."],
        ferito: ["I raptor ballano al ritmo dell'altoparlante e uno salta proprio sul piede di {A}."],
        male: ["I raptor vogliono cantare all'altoparlante: {A} si chiude nella cabina del suono e resta a fare il mixer."]
      } },
    "Uovo di Dinosauro": { tag: "",
      trex: {
        ok: ["Il T-Rex carica: {A} gli mostra l'uovo e lui si scioglie, lo scalda col fiato e lascia passare.",
          "Faccia a faccia col T-Rex, {A} posa l'uovo: si apre, esce un piccolo e chiama il T-Rex «mamma». ¦ Lui ci resta di sasso."],
        perde: ["Il T-Rex si riprende l'uovo, lo sistema nel nido e torna a covare con aria severa. {A} sfila via."],
        ferito: ["{A} corre incontro al T-Rex con l'uovo in mano: si rompe e resta il tuorlo nelle mutande."],
        male: ["Il T-Rex vuole che {A} covi il suo uovo: il nido è caldo e morbido, e si resta lì fino a domani."]
      },
      raptor: {
        ok: ["Raptor in cerchio: {A} culla l'uovo e il branco abbassa la voce, poi se ne va in punta di zampe.",
          "I raptor vedono l'uovo di {A} e fanno a turno per scaldarlo: in cambio indicano il sentiero giusto."],
        perde: ["I raptor prendono l'uovo e spariscono nel bosco, fieri come zii. Per {A} il sentiero è libero."],
        ferito: ["{A} tiene l'uovo sopra la testa lontano dai raptor per un'ora: braccia che non scendono più. ¦ Sembra un'esultanza."],
        male: ["I raptor nominano {A} babysitter dell'uovo: si resta lì tra coccole e ninne nanne finché non si schiude."]
      } },
    "Faro da Stadio": { tag: "r",
      trex: {
        ok: ["Il T-Rex nel buio delle felci: {A} gli punta il faro in faccia e lui si copre gli occhi con le braccine.",
          "Davanti al T-Rex {A} punta il faro sul fianco del vulcano: lui va a fare le ombre cinesi."],
        perde: ["Il T-Rex prende il faro per il sole e se lo abbraccia per scaldarsi. {A} passa in punta di piedi."],
        ferito: ["{A} accende il faro contro il T-Rex e guarda proprio la lampada: macchie viola per tutta la strada."],
        male: ["Il faro illumina pure {A} e il T-Rex ringrazia: sul traliccio delle luci si sta benone, e ci si resta."]
      },
      raptor: {
        ok: ["I raptor in cerchio: {A} accende il faro e loro si mettono in posa come attori.",
          "Raptor nella nebbia: {A} muove il fascio di luce a terra e tutti lo inseguono come gattini."],
        perde: ["I raptor spingono il faro giù per il pendio per inseguire la luce che rotola. {A} manda un bacio e va."],
        ferito: ["{A} gira il faro verso i raptor, lo tocca quando scotta e soffia sulle dita per un'ora."],
        male: ["Col faro i raptor vedono benissimo {A}, che sale sulla gradinata più alta e resta a godersi lo stadio."]
      } },
    "Macchinina Telecomandata": { tag: "",
      trex: {
        ok: ["Il T-Rex occupa il viale: {A} gli fa passare la macchinina tra le zampe e lui si piega a guardare.",
          "La macchinina fa il clacson sotto il naso del T-Rex: {A} la guida e lui la insegue come un gattone."],
        perde: ["La macchinina di {A} finisce sotto una zampa del T-Rex, che scivola via come sui pattini. Si riparte. ¦ Con stile."],
        ferito: ["{A} guida la macchinina tra i piedi del T-Rex guardando lo schermo, inciampa e resta a zoppicare un po'."],
        male: ["La macchinina si scarica davanti al T-Rex: {A} si infila nella biglietteria e ci resta, timbrando biglietti."]
      },
      raptor: {
        ok: ["Sbucano i raptor: {A} fa partire la macchinina e loro si tuffano per prenderla, uno sull'altro.",
          "I raptor circondano {A}: la macchinina fa i giri in tondo e il branco gira con lei fino a sdraiarsi."],
        perde: ["Un raptor usa la macchinina da skateboard e se ne va giù per il sentiero: {A} prosegue. ¦ Che classe."],
        ferito: ["La macchinina torna indietro con due raptor a bordo e passa proprio sul piede di {A}. ¦ Senza freccia."],
        male: ["I raptor fanno rincorrere {A} dalla macchinina: in cima allo scivolo si sta bene e ci si resta."]
      } },
    "Salmone Affumicato": { tag: "",
      trex: {
        ok: ["Il T-Rex chiude il passo: {A} sventola il salmone affumicato e lui lo segue a naso fino allo stagno.",
          "Davanti al T-Rex {A} apparecchia il salmone: lui si mette il tovagliolo di foglie. ¦ Che signore."],
        perde: ["Il T-Rex aspira il salmone intero come uno spaghetto e va a farsi un sonnellino. Per {A} si spalanca la via."],
        ferito: ["{A} infila il salmone in tasca per scappare dal T-Rex: ora profuma di buffet."],
        male: ["Il T-Rex vuole limone e tartine col salmone: {A} si rifugia nel chiosco sul lago e resta a fare merenda."]
      },
      raptor: {
        ok: ["Raptor tutt'intorno: {A} stende le fette di salmone a tappeto e loro camminano in fila per seguirle.",
          "I raptor si avvicinano: {A} agita il salmone e loro si fermano a discutere di quale fetta è più bella."],
        perde: ["I raptor si tirano il salmone come una bandiera e scappano tutti dalla stessa parte. {A} allunga il passo."],
        ferito: ["Il salmone scivola tra i raptor e {A} ci pattina sopra fino a un cespuglio di ortiche."],
        male: ["Il salmone basta per uno e i raptor protestano: {A} dondola sull'altalena gigante e non scende più."]
      } },
    "Lanciapalline da Tennis": { tag: "",
      trex: {
        ok: ["Il T-Rex sbuca: {A} spara una pallina lontano e lui parte a riprenderla, felice come un cucciolone.",
          "{A} mira al cielo e il T-Rex prova ad acchiappare le palline al volo con le braccine. Nessuna presa. ¦ Ci riprova domani."],
        perde: ["Il T-Rex ingoia il lanciapalline con tutte le palline e va via rimbalzando. {A} tira dritto."],
        ferito: ["{A} lancia palline al T-Rex, che le riporta una per una: fradicia la mano, fradicio il polso."],
        male: ["Il T-Rex riporta ogni pallina ai piedi di {A} e vuole giocare fino a sera: si resta lì a lanciare."]
      },
      raptor: {
        ok: ["Sei raptor in cerchio! {A} spara una raffica di palline e ognuno ne rincorre una, tutti contenti.",
          "Ai raptor {A} lancia palline a ripetizione: fanno le squadre e cominciano un torneo tra di loro."],
        perde: ["I raptor si prendono il lanciapalline e lo trascinano via per giocare tra loro. {A} se ne va tranquillamente."],
        ferito: ["Un raptor gira il lanciapalline verso {A}: tre palline gialle in fronte e un bernoccolo tondo."],
        male: ["I raptor azionano il lanciapalline sul sentiero: {A} si ferma nel capanno con una bibita, e chi esce più."]
      } },
    "Barile di Pesce": { tag: "",
      trex: {
        ok: ["Il T-Rex avanza affamato: {A} fa rotolare il barile di pesce e lui lo insegue come una palla.",
          "Col T-Rex davanti, {A} scoperchia il barile: lui ci immerge il muso e fa le bolle."],
        perde: ["Il T-Rex rimane incastrato col muso nel barile e se ne va così, a tentoni. {A} coglie l'attimo."],
        ferito: ["{A} inclina il barile verso il T-Rex e un'onda di sardine entra negli stivali."],
        male: ["Il T-Rex svuota il barile e annusa in giro: {A} salpa sul gommone ormeggiato e resta lì a prendere il sole."]
      },
      raptor: {
        ok: ["I raptor in cerchio: {A} lancia sardine a raffica e loro le prendono al volo come foche.",
          "Branco di raptor! {A} rovescia il barile sul sentiero in discesa e tutti vanno giù pattinando."],
        perde: ["I raptor si portano via il barile rotolandolo col muso fino al fiume. {A} va oltre fischiettando."],
        ferito: ["Il barile si apre tra i raptor e {A} si ritrova con un'aringa nel cappuccio."],
        male: ["I raptor finiscono il barile e cercano il dessert: {A} sale sul tetto del rettilario e ci resta d'incanto."]
      } },
    "Sirena Antifurto": { tag: "r",
      trex: {
        ok: ["Il T-Rex spalanca la bocca: {A} accende la sirena e lui si tappa le orecchie, ma le braccine non arrivano.",
          "{A} lancia la sirena in un fosso: il T-Rex ci va a capire chi è che urla più forte di lui."],
        perde: ["Il T-Rex si siede sulla sirena per farla stare zitta. Nel silenzio {A} se la svigna. ¦ Grazie."],
        ferito: ["La sirena suona in mano a {A}: il T-Rex scappa, ma nelle orecchie resta un fischio da teiera."],
        male: ["La sirena richiama un T-Rex curiosissimo: {A} sale sul faro e ci resta, a salutare le barche."]
      },
      raptor: {
        ok: ["I raptor stringono il cerchio: la sirena di {A} parte e tutti si mettono a ululare in coro, distratti.",
          "Branco di raptor: {A} fa scattare l'allarme e loro si cercano il ladro a vicenda. Si accusano tutti."],
        perde: ["I raptor portano la sirena nel loro nido per spaventare i vicini. {A} passa in un bel silenzio."],
        ferito: ["{A} scatena la sirena tra i raptor e per lo spavento salta, perdendo una ciabatta nel fango."],
        male: ["I raptor spengono la sirena col muso e cercano {A}, che si accomoda su un silos e da lì non scende volentieri."]
      } },
    "Pallone Gigante a Forma di T-Rex": { tag: "",
      trex: {
        ok: ["Il T-Rex vede il suo sosia gonfiabile, portato da {A}: gonfia il petto e litiga con lui. ¦ Perde.",
          "Davanti al T-Rex {A} molla il pallone nel vento: lui lo insegue per chiedergli il numero."],
        perde: ["Il T-Rex buca col dente il pallone, che schizza in cielo, e ci resta male. {A} sparisce tra le palme."],
        ferito: ["Il vento gonfia il pallone e solleva {A} davanti al T-Rex: si atterra in un cespuglio pungente."],
        male: ["Il T-Rex si affeziona al pallone-fratello: {A} si gode la scena dal tetto della giostra, gira e rimane su."]
      },
      raptor: {
        ok: ["Raptor in cerchio: {A} gonfia il T-Rex finto e il branco scappa urlando «il capo!».",
          "I raptor vedono il pallone gigante di {A} e gli portano un regalo di benvenuto, tutti inchinati."],
        perde: ["I raptor bucano il pallone, ci trovano solo aria e lo trascinano via. {A} fila all'inglese."],
        ferito: ["Il pallone si sgonfia in faccia a {A} tra i raptor: capelli tutti all'indietro."],
        male: ["I raptor scoprono che il capo è un pallone e si vergognano: {A} si fa un picnic lì accanto e non riparte più."]
      } },
    "Pentolone di Ragù": { tag: "",
      trex: {
        ok: ["Il T-Rex chiude la via: {A} scoperchia il ragù e lui si tuffa col muso dentro, rosso fino agli occhi.",
          "Di fronte al T-Rex {A} offre un mestolo di ragù: lui assaggia, chiude gli occhi e si sposta commosso."],
        perde: ["Il T-Rex si mette in testa il pentolone di ragù per leccarlo tutto e se ne va a tentoni. {A} riparte."],
        ferito: ["{A} rovescia il ragù per fermare il T-Rex e ci scivola sopra: ora puzza di domenica a pranzo. ¦ Della nonna."],
        male: ["Il T-Rex finisce il ragù e vuole le tagliatelle: {A} si chiude in cucina e resta lì a impastare, felice."]
      },
      raptor: {
        ok: ["I raptor circondano {A}, che mette giù il pentolone: tutti in fila col muso nel sugo, senza fiatare.",
          "Ragù caldo in mezzo ai raptor: si sporcano, si leccano tra loro e {A} passa nel caos."],
        perde: ["I raptor sollevano il pentolone in quattro e lo portano via come un tesoro. {A} saluta il pranzo."],
        ferito: ["{A} versa il ragù per terra davanti ai raptor e si ritrova con il sugo nelle scarpe fino a sera."],
        male: ["I raptor seguono il profumo di ragù fino a {A}, che si gode i soccorsi di domani dall'alto di una pensilina."]
      } },
    "Spray al Profumo di Carne": { tag: "",
      trex: {
        ok: ["Il T-Rex sbarra la strada: {A} spruzza lo spray su un sasso e lui ci dà un morso, poi ci pensa.",
          "Muso del T-Rex a un passo: {A} spruzza in aria verso sinistra e lui segue la nuvoletta profumata."],
        perde: ["Il T-Rex ingoia la bomboletta per avere tutto il profumo e fa rutti all'arrosto. {A} leva le tende."],
        ferito: ["{A} spruzza per il T-Rex controvento: ora profuma di arrosto della domenica."],
        male: ["Lo spray finisce addosso a {A} e il T-Rex annusa: nella cabina della ruota si sta comodi fino a sera."]
      },
      raptor: {
        ok: ["Raptor tutt'intorno: {A} spruzza lo spray sulle code di ognuno e loro si inseguono da soli.",
          "I raptor chiudono: {A} profuma un tronco e il branco lo abbraccia come una costata."],
        perde: ["Un raptor azzanna la bomboletta, che schizza tutto il branco: vanno via annusandosi. {A} si dilegua."],
        ferito: ["Il beccuccio è girato: per distrarre i raptor {A} si spruzza il profumo di salsiccia in un occhio."],
        male: ["Lo spray finisce, i raptor capiscono l'imbroglio: sul terrazzo dell'infermeria {A} prende il sole e resta."]
      } },
    "Puntatore Laser": { tag: "",
      trex: {
        ok: ["Il T-Rex si piazza davanti: {A} muove il puntino rosso e lui ci salta sopra come un gatto di sei tonnellate.",
          "{A} punta il laser sulla coda del T-Rex: lui si gira, gira e gira per prenderlo, poi va a sedersi."],
        perde: ["Il T-Rex acchiappa il puntatore laser coi denti, puntino compreso, e se lo porta via. {A} avanza."],
        ferito: ["{A} punta il laser lontano, ma il T-Rex passa vicino e la coda porta via cappello e capelli."],
        male: ["Il puntino laser finisce addosso a {A} e il T-Rex lo segue: si resta nel tunnel dei bambini, a giocare."]
      },
      raptor: {
        ok: ["I raptor stringono: il puntino rosso di {A} sale su un albero e loro si arrampicano tutti insieme. ¦ Come un grappolo.",
          "Col laser {A} fa zig zag sui sassi: il branco di raptor inciampa, ride e non smette di rincorrerlo."],
        perde: ["Un raptor si frega il puntatore laser e tutto il branco corre dietro al puntino: {A} riprende la marcia."],
        ferito: ["{A} punta il laser in alto per i raptor e guarda in alto pure: capocciata contro un ramo."],
        male: ["Il laser si scarica e i raptor si voltano: {A} sale sulla fontana e ci resta, coi piedi a mollo."]
      } },
    "Verso Registrato di un Cucciolo": { tag: "",
      trex: {
        ok: ["Il T-Rex ringhia: {A} fa partire il verso del cucciolo e lui cambia faccia, corre a cercarlo nel bosco.",
          "Davanti al T-Rex parte il pigolio registrato da {A}: lui canticchia una ninna nanna e si addormenta."],
        perde: ["Il T-Rex porta il registratore nel nido e lo copre di foglie perché stia caldo. {A} zampetta via."],
        ferito: ["Il T-Rex corre verso il pigolio e travolge i cartelli: uno finisce in testa a {A}."],
        male: ["Il T-Rex capisce che il pigolio è registrato: {A} salpa su una zattera in mezzo al lago e ci resta a pescare."]
      },
      raptor: {
        ok: ["I raptor in cerchio: {A} fa partire il pigolio e loro vanno tutti a cercare il piccolo perduto.",
          "Branco di raptor! Il registratore di {A} piange e loro, commossi, si abbracciano tra loro."],
        perde: ["Il raptor capo adotta il registratore e se lo porta via sotto l'ala. {A} riparte di buon passo."],
        ferito: ["I raptor corrono tutti verso il pigolio, proprio passando sopra i piedi di {A}."],
        male: ["I raptor credono che {A} nasconda il piccolo e fanno la guardia: si sta lassù in torre, con bella vista."]
      } },
    "Chilometro di Salsiccia": { tag: "",
      trex: {
        ok: ["Il T-Rex davanti: {A} lega un capo della salsiccia a un palo lontano e lui la segue morso dopo morso.",
          "Davanti al T-Rex {A} stende la salsiccia verso la valle: lui parte a mangiarla, arriva domani. ¦ Con calma."],
        perde: ["Il T-Rex avvolge il chilometro di salsiccia come un gomitolo e se lo porta via. {A} fa un inchino e va."],
        ferito: ["{A} srotola salsiccia per il T-Rex correndo e ci inciampa dentro: ginocchia sbucciate."],
        male: ["La salsiccia si annoda alle caviglie di {A}: finché il T-Rex mangia, si fa merenda lì, con vista."]
      },
      raptor: {
        ok: ["I raptor in cerchio: {A} li avvolge con la salsiccia e loro, golosi, si legano da soli.",
          "Raptor ovunque: {A} dà un capo al primo e uno all'ultimo, e partono a tiro alla fune."],
        perde: ["I raptor si mettono in fila, addentano ognuno un pezzo e se ne vanno come un treno. {A} infila il viale."],
        ferito: ["La salsiccia tirata dai raptor scatta come un elastico e schiocca sulla pancia di {A}."],
        male: ["I raptor vogliono altra salsiccia: {A} si sistema nel trenino della miniera e fa giri tutto il pomeriggio."]
      } },
    "Girarrosto che Gira": { tag: "",
      trex: {
        ok: ["Il T-Rex sbuffa sul sentiero: {A} fa girare il pollo arrosto e lui resta lì ipnotizzato, a testa che gira.",
          "Davanti al T-Rex {A} apre il girarrosto: lui segue il pollo su e giù e finisce addormentato. ¦ Ninna nanna di pollo."],
        perde: ["Il T-Rex si porta via girarrosto, spiedo e pollo che gira ancora. Per {A} la strada è libera."],
        ferito: ["Per tentare il T-Rex {A} spinge il girarrosto, che ricambia: una bruciacchiatura proprio sul sedere."],
        male: ["Il T-Rex non si muove dal girarrosto finché il pollo non è pronto: {A} si accomoda sul muretto e resta lì."]
      },
      raptor: {
        ok: ["I raptor fanno il cerchio: il girarrosto gira e anche loro, in fila, con la bocca aperta. {A} passa.",
          "Branco di raptor: {A} dà un pollo a testa dallo spiedo, loro si siedono e si scordano di tutto."],
        perde: ["I raptor rovesciano il girarrosto nel burrone e si buttano dietro ai polli. {A} ha campo libero."],
        ferito: ["{A} fa girare lo spiedo troppo forte per i raptor: un'ala di pollo vola in pieno naso."],
        male: ["I raptor non mollano più la manovella del girarrosto: al chiosco delle bibite {A} ci sta d'incanto e non esce."]
      } },
    "Capra di Pezza che Bela": { tag: "",
      trex: {
        ok: ["Il T-Rex avanza: {A} preme la pancia alla capra e lei bela così triste che lui le chiede scusa.",
          "Davanti al T-Rex {A} fa belare la capra di pezza oltre il fosso: lui ci salta per vedere."],
        perde: ["Il T-Rex prende la capra di pezza, la stringe e se la porta a fare la nanna. {A} non si volta nemmeno."],
        ferito: ["{A} tira la capra al T-Rex, che la rimanda con la coda: botta di lana in faccia."],
        male: ["La capra di pezza tace e il T-Rex protesta: {A} sale sul pallone frenato e ci resta a salutare dall'alto."]
      },
      raptor: {
        ok: ["Raptor in cerchio: {A} fa belare la capra e loro le rispondono in coro, ognuno più forte.",
          "I raptor attaccano la capra di pezza di {A}: bela, saltano indietro e non si avvicinano più."],
        perde: ["I raptor si litigano la capra, le escono i batuffoli e la portano via a pezzetti. {A} gira al largo."],
        ferito: ["{A} contende la capra a un raptor: resta con in mano solo un corno e un bernoccolo."],
        male: ["I raptor mollano la capra di pezza: {A} si accomoda sul tetto della fattoria, tra le galline, e non scende."]
      } },
    "Camicia Sudata del Ranger": { tag: "",
      trex: {
        ok: ["Il T-Rex chiude il passo: {A} sventola la camicia sudata e lui si tappa il naso e se ne va.",
          "{A} appende la camicia del ranger a un ramo: il T-Rex la annusa, fa una faccia e gira largo."],
        perde: ["Il T-Rex annusa la camicia sudata, la trova profumatissima e la porta nel nido. {A} se ne va."],
        ferito: ["{A} tira fuori la camicia davanti al T-Rex: lui scappa, ma l'odore resta sulle mani."],
        male: ["Il T-Rex segue l'odore della camicia fino a {A}, che si chiude in magazzino e resta lì a provare cappelli."]
      },
      raptor: {
        ok: ["I raptor circondano {A}, che apre la camicia sudata: tutti arretrano tappandosi il muso con la coda.",
          "Camicia sudata al vento: i raptor svengono uno dopo l'altro come birilli. {A} passa in mezzo."],
        perde: ["Un raptor curioso infila la camicia sudata e il branco lo segue come un capo: {A} può andare."],
        ferito: ["Contro i raptor {A} agita la camicia e la manica schiocca indietro: profumo di ranger in faccia."],
        male: ["I raptor montano la guardia alla camicia: {A} si stende sul pergolato e decide che si sta bene lì."]
      } },
    "Agnellino Giocattolo Gigante": { tag: "",
      trex: {
        ok: ["Il T-Rex ringhia: {A} preme la zampa dell'agnellino, parte un «beee» enorme e lui si toglie di mezzo.",
          "Il T-Rex sbuca affamato: l'agnellino di {A} è così morbido che lui ci appoggia il mento e russa. ¦ Cuscino nuovo."],
        perde: ["Il T-Rex prende per la collottola l'agnellino di {A} e lo porta nel nido: ora ha un fratello di peluche."],
        ferito: ["L'agnellino gigante perde pelo davanti al T-Rex: {A} attacca a starnutire e corre a suon di etciù."],
        male: ["Il T-Rex bela insieme all'agnellino: {A} si accomoda sul carro del fieno ad ascoltare il duetto, e lì resta."]
      },
      raptor: {
        ok: ["Branco di raptor! L'agnellino gigante di {A} fa «beee» e loro arretrano: è grosso il triplo.",
          "I raptor annusano l'agnellino di {A}, ci montano sopra a cavalluccio e partono a dondolare. ¦ Una giostra."],
        perde: ["I raptor scuciono l'agnellino di {A} per vedere dov'è il «beee» e se ne vanno vestiti di ovatta."],
        ferito: ["Un raptor preme la zampa dell'agnellino proprio accanto a {A}: l'orecchio sinistro fischia ancora."],
        male: ["I raptor si addormentano sui piedi di {A}, abbracciati all'agnellino: per oggi non si va da nessuna parte."]
      } },
    "Cinghiale Arrosto": { tag: "",
      trex: {
        ok: ["Il T-Rex ringhia: {A} scopre il cinghiale arrosto con la mela in bocca e lui si siede a banchettare.",
          "Muso del T-Rex a un passo: {A} fa scivolare il cinghiale sul vassoio e lui lo insegue giù."],
        perde: ["Il T-Rex prende il cinghiale di {A} sotto il mento e se ne va a mangiarlo al fresco tra le palme."],
        ferito: ["{A} stacca una coscia per il T-Rex con troppa foga: lo strattone lascia il gomito a manovella."],
        male: ["Il T-Rex vuole il contorno: {A} si ritira nell'orto dietro il ristorante a cercare patate, e non riparte."]
      },
      raptor: {
        ok: ["Raptor affamati: {A} stacca la mela dal cinghiale e la lancia. Tutti dietro alla mela. ¦ Vegetariani.",
          "I raptor si lanciano sul cinghiale di {A} e si tirano da sei parti: una gara di tiro alla fune."],
        perde: ["Sei raptor sollevano il cinghiale di {A} come una bara di gala e lo portano al nido in processione."],
        ferito: ["Nella calca sul cinghiale un raptor dà una culata a {A}: fianco blu e passo da granchio."],
        male: ["I raptor esigono il bis: {A} gira lo spiedo al forno del villaggio, col grembiule, e ci prende gusto."]
      } },
    "Vassoio di Lasagne per Cento": { tag: "",
      trex: {
        ok: ["Il T-Rex sbarra la strada: {A} scopre il vassoio di lasagne e lui si tuffa sul primo strato. ¦ Domenica.",
          "Muso a muso col T-Rex, {A} gli serve un piatto con garbo: lui mangia piano e chiede permesso."],
        perde: ["Il T-Rex prende il vassoio di {A} sotto il braccino e se lo porta a casa: la cena è risolta."],
        ferito: ["Le lasagne per il T-Rex scottano e mancano le presine: {A} si soffia sulle dita arrossate."],
        male: ["Il T-Rex gusta novanta porzioni, {A} le altre dieci: con quella pancia può solo aspettare i soccorsi."]
      },
      raptor: {
        ok: ["Arrivano i raptor: {A} taglia le lasagne a cubetti e loro litigano solo per quelli con la crosticina.",
          "I raptor si buttano sul vassoio di {A} e affondano nella besciamella fino alle ginocchia. Incollati."],
        perde: ["Sei raptor sollevano agli angoli il vassoio di {A} e lo portano via come una barella."],
        ferito: ["Nella ressa sulle lasagne un raptor scodella un quadrato di pasta fumante sulla testa di {A}."],
        male: ["Cento porzioni durano: {A} aspetta la fine del pranzo sul ponte del laghetto, e il ponte diventa casa."]
      } },
    "Pattuglia di Droni Luminosi": { tag: "",
      trex: {
        ok: ["Il T-Rex ruggisce: i droni di {A} disegnano in aria un T-Rex più grande e lui chiede scusa.",
          "I droni di {A} scrivono «di là» con le lucine, sopra la testa del T-Rex. Lui legge piano e va di là."],
        perde: ["Il T-Rex starnutisce tra i droni di {A}: la pattuglia si sparpaglia oltre il vulcano e non torna."],
        ferito: ["I droni puntati sul T-Rex si girano tutti in faccia a {A}: per un'ora vede solo lucette."],
        male: ["Uno spettacolo solo non basta al T-Rex: {A} passa la serata al pannello di comando, nella cabina luci."]
      },
      raptor: {
        ok: ["I raptor chiudono il cerchio: i droni di {A} diventano sei farfalle e ognuno corre dietro alla sua.",
          "Le lucine dei droni di {A} girano attorno ai raptor, che girano pure loro e cascano a sedere."],
        perde: ["I raptor saltano uno sull'altro e acchiappano i droni di {A} come mele: la pattuglia finisce nel nido."],
        ferito: ["Un drone vola basso tra i raptor e rifila a {A} una zuccata volante: bernoccolo con lucina."],
        male: ["Buio, lucine e raptor col naso in su: {A} dirige il cielo dal tetto dell'osservatorio fino all'alba."]
      } },
    "Tacchino Ripieno": { tag: "",
      trex: {
        ok: ["Profumo di arrosto e compare il T-Rex: {A} gli porge il tacchino e lui scava il ripieno col muso.",
          "Il T-Rex chiude la strada: {A} fa fare due passi di danza al tacchino, lui ride e lascia il campo."],
        perde: ["Il T-Rex infila il tacchino di {A} sull'artiglio come un guanto da forno e se ne va sazio."],
        ferito: ["{A} porge il tacchino caldo al T-Rex senza presine: per un po' le mani fanno da ventaglio."],
        male: ["Il T-Rex sonnecchia dopo pranzo sul sentiero: {A} si accomoda in un capanno di paglia e aspetta."]
      },
      raptor: {
        ok: ["Arrivano in sei: {A} scoperchia il tacchino e i raptor si mettono a frugare per le castagne.",
          "{A} tira la coscia più grossa lontano: sei raptor corrono dietro e nessuno si volta."],
        perde: ["I raptor svuotano il tacchino di {A} e uno se lo mette in testa come elmo. Il branco lo segue."],
        ferito: ["Un raptor tira il tacchino, {A} tira dall'altra parte: un braccio resta più lungo dell'altro."],
        male: ["I raptor apparecchiano per il pranzo di festa: {A} resta a tagliare il tacchino sotto la pergola."]
      } },
    "Corno del Capobranco": { tag: "r",
      trex: {
        ok: ["Il T-Rex ringhia: {A} suona il corno del capobranco e lui abbassa la testa, come davanti al preside.",
          "{A} soffia nel corno e il T-Rex crede che il capo lo chiami dall'altra valle: parte di corsa."],
        perde: ["Il T-Rex strappa il corno a {A}, lo suona lui e se ne va a fare il capo di tutta la giungla."],
        ferito: ["{A} soffia nel corno davanti al T-Rex finché le guance restano gonfie come due palloncini."],
        male: ["Il corno richiama il capobranco in persona: {A} fa la riverenza dal balcone del rifugio e non scende più."]
      },
      raptor: {
        ok: ["{A} suona il corno in mezzo al branco di raptor: tutti in riga, pancia in dentro e coda in su.",
          "Un colpo di corno di {A} e i raptor corrono a fare i compiti: nessuno vuole farsi vedere dal capo."],
        perde: ["Il raptor più ambizioso sfila il corno a {A}, diventa capobranco e se ne va col corteo dietro."],
        ferito: ["Il corno fa vibrare tutto tra i raptor: a {A} restano i denti che ballano la tarantella."],
        male: ["I raptor nominano {A} capo e aspettano ordini: dal trono di sassi si sta così bene che ci si resta."]
      } },
    "Aragosta Gigante": { tag: "",
      trex: {
        ok: ["C'è il T-Rex! L'aragosta di {A} fa schioccare le chele e lui, sorpreso, fa dietrofront.",
          "Muso a muso col T-Rex, {A} serve l'aragosta col tovagliolo: lui non sa da dove cominciare e ci pensa."],
        perde: ["Il T-Rex se ne va con l'aragosta di {A} che gli pende dal naso per una chela: pare gradire."],
        ferito: ["{A} porge l'aragosta al T-Rex, ma quella si volta: pizzicotto al naso, rosso come il carapace."],
        male: ["Il T-Rex vuole la salsa rosa: {A} la monta a mano nella cucina del ristorante di pesce, fino a sera."]
      },
      raptor: {
        ok: ["I raptor si avvicinano: l'aragosta di {A} fa schioccare le chele e sei code si ritirano.",
          "{A} fa camminare di lato l'aragosta: i raptor la imitano, di lato, fino al fosso."],
        perde: ["Un raptor azzanna l'aragosta di {A} dalla coda e il branco lo insegue per averne un morso."],
        ferito: ["Un raptor urta l'aragosta, che si vendica con la chela sul lobo dell'orecchio di {A}."],
        male: ["Ai raptor è venuta voglia di pesce: {A} getta la rete dalla banchina e ci passa la settimana."]
      } },
    "Montagna di Polpette": { tag: "",
      trex: {
        ok: ["Il T-Rex ringhia: {A} dà una spinta alla montagna di polpette e lui le segue giù come palline.",
          "Il T-Rex ha fame: {A} pianta uno stecchino nella polpetta più alta e lui la mangia come un lecca-lecca."],
        perde: ["Il T-Rex si sdraia a bocca aperta sotto la montagna di {A} e non lascia neanche il vassoio."],
        ferito: ["Valanga di polpette davanti al T-Rex: una rimbalza nell'occhio di {A}, che corre strizzandolo."],
        male: ["Il T-Rex chiede altre polpette: {A} impasta carne nella mensa dei guardiani, senza mai finire."]
      },
      raptor: {
        ok: ["Sei musi affamati: {A} lancia polpette, una a testa, e loro le prendono al volo come foche.",
          "{A} fa franare le polpette tra i raptor: si tuffano nel mucchio e riemergono solo per respirare."],
        perde: ["I raptor spingono la montagna di {A} come una palla di neve fin dentro la giungla."],
        ferito: ["Un raptor starnutisce nel sugo: la polpetta bollente atterra sul collo di {A}. Ahi!"],
        male: ["I raptor contano le polpette e ne manca una: {A} la cerca tra i tavoli della sagra, senza fretta."]
      } },
    "Barca Telecomandata": { tag: "",
      trex: {
        ok: ["Il T-Rex sul sentiero: {A} vara la barchetta nel canale e lui la segue lungo la riva fino al mare.",
          "La barca di {A} suona la sirena dallo stagno: il T-Rex si immerge a cercarla e fa solo bollicine."],
        perde: ["Il T-Rex soffia nella vela per aiutare {A}: la barchetta parte a razzo giù per la cascata."],
        ferito: ["Il T-Rex si tuffa dietro la barca: l'ondata centra {A}, che scappa con un orecchio pieno d'acqua."],
        male: ["Che regata! Il T-Rex non ne ha mai abbastanza e {A} prende la residenza sul pontile dei pescatori."]
      },
      raptor: {
        ok: ["Raptor in agguato vicino al canale: {A} fa partire la barca e loro corrono in fila lungo la riva.",
          "La barca di {A} trascina un filo d'erba: i raptor lo vogliono, si tuffano e restano a mollo."],
        perde: ["Cinque raptor salgono sulla barchetta di {A} tutti insieme: affonda con gran dignità di bollicine."],
        ferito: ["{A} si sporge per salvare la barca dai raptor: strappo al fianco e corsa piegata a virgola."],
        male: ["Fila di raptor sul molo per un giro in barca: {A} apre il noleggio nel casotto e fa affari d'oro."]
      } },
    "Cucciolo Robot che Piange": { tag: "",
      trex: {
        ok: ["Il T-Rex carica: {A} accende il cucciolo robot, che fa «uèè»: lui corre a dondolarlo.",
          "Il pianto del robot di {A} fa fermare il T-Rex: corre a cercargli una foglia da copertina."],
        perde: ["Il T-Rex adotta il cucciolo robot di {A} e lo porta a casa: sarà un genitore premuroso."],
        ferito: ["{A} alza il volume del robot davanti al T-Rex: il pianto rimbomba in testa per un'ora."],
        male: ["Il T-Rex chiede un babysitter: {A} dà il biberon al robot nel nido del parco, senza poterlo lasciare."]
      },
      raptor: {
        ok: ["Il branco punta {A}, ma il cucciolo robot piange e i raptor si fanno avanti per consolarlo.",
          "{A} fa gattonare il robot: i raptor lo seguono in punta di unghie per non spaventarlo."],
        perde: ["I raptor litigano su chi è la mamma e portano via il cucciolo robot di {A} tutti insieme."],
        ferito: ["Un raptor commosso piange sulla maglietta di {A}: un lago, e subito il raffreddore."],
        male: ["I raptor vogliono che qualcuno canti al piccolo: {A} fa la ninna nanna dall'amaca fino all'alba."]
      } },
    "Petardi a Raffica": { tag: "r",
      trex: {
        ok: ["Il T-Rex avanza: {A} fa scoppiare la raffica lontano e lui va a vedere chi sta facendo popcorn.",
          "Petardi di {A} davanti al T-Rex: lui saltella sui botti come sul pavimento che scotta, e via."],
        perde: ["Il T-Rex soffia sulla miccia di {A}: la fila scoppia in un colpo solo e resta un filo di fumo."],
        ferito: ["{A} accende i petardi per il T-Rex un po' troppo vicino: le orecchie sentono solo campane."],
        male: ["Il T-Rex si offende per il chiasso: {A} chiede asilo in biblioteca, dove si sta in silenzio, e ci resta."]
      },
      raptor: {
        ok: ["Il branco si avvicina: {A} fa scoppiare i petardi alle loro spalle e tutti si girano a ringhiare al nulla.",
          "Pam pam pam! Ai botti di {A} i raptor saltano, ci prendono gusto e ballano girati dall'altra parte."],
        perde: ["Un raptor scambia i petardi di {A} per una collana e li porta via: il branco va ad ammirarla."],
        ferito: ["La raffica saltella tra i raptor e {A} si mette a ballare sui botti: i piedi bruciano un po'."],
        male: ["I raptor spaventati corrono ovunque: {A} si rifugia in cima alle gradinate e lì aspetta i soccorsi."]
      } },
    "Kebab Intero": { tag: "",
      trex: {
        ok: ["Il T-Rex sbuca: {A} gli pianta davanti il kebab sullo spiedo e lui lo rosicchia girandoci attorno.",
          "Il T-Rex chiede cosa c'è dentro: {A} gli offre il kebab con tutta la cipolla. Lui piange e scappa."],
        perde: ["Il T-Rex infila il kebab di {A} come un ghiacciolo, spiedo compreso, e va a finirlo nel bosco."],
        ferito: ["Il T-Rex assaggia il kebab piccante e sbuffa dritto in faccia a {A}: sopracciglia abbrustolite."],
        male: ["Il T-Rex aspetta il bis sotto il furgone delle bibite: {A} sta sul tetto, e ci rimane per la notte."]
      },
      raptor: {
        ok: ["Sei raptor affamati: {A} affetta il kebab e li serve in ordine, col tovagliolo. Zampe in attesa.",
          "{A} fa ruotare il kebab e i raptor gli girano attorno per trovare il lato migliore: ore di studio."],
        perde: ["I raptor si mettono in spalla come un tronco il kebab di {A} e marciano via cantando."],
        ferito: ["Un raptor tira un filo di cipolla e il kebab schizza salsa bianca nell'occhio di {A}."],
        male: ["Il branco vuole il kebab ben cotto: {A} gira lo spiedo al chiosco della piazza e chiusura non c'è."]
      } },
    "Panino al Salame": { tag: "",
      trex: {
        ok: ["Il T-Rex arriva affamato: {A} gli offre il panino al salame e lui lo annusa come un gran regalo.",
          "{A} lancia il panino oltre il fosso: il T-Rex ci salta dietro per una fettina, goloso com'è."],
        perde: ["Il T-Rex si prende il panino e anche l'incarto, masticando piano piano. {A} passa senza pranzo."],
        ferito: ["Il T-Rex mangia il panino e ringrazia con un fiatone al salame che lascia {A} con gli occhi lucidi."],
        male: ["Finito il panino, il T-Rex cerca il secondo: {A} si ferma sul ponte pedonale a guardare le papere. A lungo."]
      },
      raptor: {
        ok: ["I raptor in cerchio: {A} dà una fetta di salame a testa e tutti si leccano le zampe, felici.",
          "Branco di raptor: {A} lancia il panino in aria e loro si buttano in una mischia che dura parecchio."],
        perde: ["I raptor portano via il panino strattonandolo in tre direzioni, con le briciole dietro. {A} scantona."],
        ferito: ["{A} nasconde il panino nel cappuccio per i raptor: lo trovano lo stesso, e pure il cappuccio. ¦ Efficienti."],
        male: ["Il panino finisce in un morso e il branco vuole il bis: {A} passa la giornata sul tetto della guardiola."]
      } },
    "Pallone da Calcio": { tag: "",
      trex: {
        ok: ["Il T-Rex sbarra la strada: {A} calcia il pallone lontano e lui parte di corsa, muso a terra.",
          "Col T-Rex davanti {A} palleggia di ginocchio: lui resta a contare fino a cento. ¦ Tifoso nuovo."],
        perde: ["Il T-Rex para il pallone col muso e lo fa esplodere. Guarda i pezzi deluso. {A} ha la via sgombra."],
        ferito: ["Per mandare via il T-Rex {A} calcia il pallone di punta: alluce grosso come una prugna."],
        male: ["Il T-Rex rimanda ogni pallone e pretende i supplementari: {A} resta in porta nel campetto, felice."]
      },
      raptor: {
        ok: ["I raptor in cerchio: {A} lancia il pallone in mezzo e parte un torello senza fine.",
          "Branco di raptor! {A} fa un tiro all'incrocio di due alberi e loro esultano, tutti in mucchio."],
        perde: ["Un raptor scappa col pallone tra le zampe e gli altri lo rincorrono per fallo. {A} segue il cartello uscita."],
        ferito: ["Un raptor fa fallo su {A}: capitombolo sull'erba e macchie verdi sui pantaloni."],
        male: ["I raptor formano due squadre e mettono {A} in porta: la partita va ai rigori, per ore."]
      } },
    "Frisbee": { tag: "",
      trex: {
        ok: ["Il T-Rex davanti! {A} lancia il frisbee e lui corre a prenderlo, agitando le braccine inutili.",
          "{A} fa volare il frisbee oltre gli alberi: il T-Rex lo insegue e torna con la lingua di fuori."],
        perde: ["Il T-Rex afferra il frisbee al volo, se lo mette per cappellino e se ne va fiero. {A} procede."],
        ferito: ["Il frisbee rimbalza sul naso del T-Rex e torna sulla fronte di {A}: bernoccolo tondo."],
        male: ["Il T-Rex riporta il frisbee senza mai stancarsi: {A} si ritira nella casetta del custode e ci fa un pisolino."]
      },
      raptor: {
        ok: ["Raptor tutt'intorno: {A} lancia il frisbee e si dividono in due squadre, subito in partita.",
          "{A} fa girare il frisbee in mezzo ai raptor: uno lo prende e gli altri lo inseguono nella giungla."],
        perde: ["I raptor si passano il frisbee di zampa in zampa e spariscono giocando. Il sentiero è tutto di {A}."],
        ferito: ["I raptor rimandano il frisbee tutti insieme: {A} si butta di lato e torna su col sedere dolorante."],
        male: ["Il frisbee si incastra lassù e i raptor guardano storto: {A} sale su un altro albero e ci resta a dondolare."]
      } },
    "Scatoletta di Tonno": { tag: "",
      trex: {
        ok: ["Il T-Rex ringhia: {A} apre la scatoletta con uno schiocco e lui ci avvicina il nasone, curioso.",
          "Davanti al T-Rex {A} lancia la scatoletta: lui si mette a cercare il modo di aprirla con le braccine."],
        perde: ["Il T-Rex inghiotte la scatoletta con tutta la latta e se ne va tintinnando. {A} tira un bel sospiro."],
        ferito: ["{A} apre in fretta la scatoletta davanti al T-Rex e la linguetta graffia il pollice."],
        male: ["Il T-Rex lecca la scatoletta e ne vuole altre: {A} sale sul tetto della dispensa e lassù si fa una siesta."]
      },
      raptor: {
        ok: ["Raptor in cerchio: {A} posa la scatoletta e loro fanno il turno per leccare l'olio.",
          "I raptor stringono: {A} fa specchiare il sole nel coperchio e loro inseguono il riflesso."],
        perde: ["I raptor si passano la scatoletta a calci d'artiglio fino in fondo alla valle. {A} può andare."],
        ferito: ["L'olio della scatoletta vola su {A} e i raptor annusano: capelli unti fino a domani."],
        male: ["La scatoletta non basta al branco: {A} si piazza sul ponticello del giardino a contare pesciolini, a lungo."]
      } },
    "Trombetta da Stadio": { tag: "r",
      trex: {
        ok: ["Il T-Rex prende fiato per ruggire, {A} lo batte sul tempo con la trombetta e lui ammutolisce.",
          "{A} suona il coro da stadio in faccia al T-Rex: lui scodinzola a tempo e lascia il passaggio."],
        perde: ["Il T-Rex inghiotte la trombetta e se ne va strombazzando a ogni passo: {A} si rimette in cammino. ¦ Banda di uno."],
        ferito: ["{A} soffia nella trombetta contro il T-Rex con tanta forza da ritrovarsi con gli occhi storti."],
        male: ["Il T-Rex cerca l'amico che strombazza: {A} sale con la trombetta sul pallone frenato e ci resta beatamente."]
      },
      raptor: {
        ok: ["I raptor circondano {A}, che suona la trombetta: saltano tutti insieme e scappano tra i cespugli. ¦ Di corsa.",
          "Trombetta a tutto volume! I raptor si mettono in fila e marciano come una banda, lontano da {A}. ¦ Stonati."],
        perde: ["Un raptor strappa la trombetta, ci soffia dentro e il branco lo segue suonando. {A} va per la sua strada."],
        ferito: ["I raptor saltano addosso al rumore e {A} finisce nel fango con la trombetta stretta: ora è marrone."],
        male: ["I raptor rispondono in coro alla trombetta: {A} si gode il concerto dal tetto del baracchino e non scende più."]
      } },
    "Pizza Quattro Formaggi": { tag: "",
      trex: {
        ok: ["Il T-Rex sbuffa sul viale: {A} gli lancia la pizza come un disco e lui la prende con la bocca.",
          "Davanti al T-Rex {A} apre il cartone: il profumo lo stordisce, fa gli occhi dolci e si sposta."],
        perde: ["La pizza si spalma sul muso del T-Rex, che va a cercare un lago per lavarsi. {A} svolta l'angolo."],
        ferito: ["{A} morde una fetta per calmarsi davanti al T-Rex e si scotta il palato."],
        male: ["Il T-Rex vuole anche la margherita: {A} si chiude nella pizzeria del parco ad aspettare il forno."]
      },
      raptor: {
        ok: ["I raptor in cerchio: {A} taglia sei fette e tutti si mettono a litigare sul gorgonzola.",
          "Raptor ovunque: {A} agita la pizza e i fili di formaggio li legano uno all'altro."],
        perde: ["I raptor portano via la pizza come un lenzuolo, un pezzo di crosta a testa. {A} ne approfitta."],
        ferito: ["Un filo di formaggio tirato dai raptor si spezza e schiocca sul naso di {A}."],
        male: ["Il gorgonzola fa infuriare il raptor capo: {A} resta sul tetto del ristorante a finire i bordi."]
      } },
    "Osso di Plastica": { tag: "",
      trex: {
        ok: ["Il T-Rex si para davanti: {A} lancia l'osso di plastica e lui lo mordicchia come un cane sul tappeto. ¦ Bravo cagnone.",
          "Di fronte al T-Rex {A} fa squittire l'osso: lui si accuccia e aspetta che glielo tirino."],
        perde: ["Il T-Rex si mette l'osso di plastica in bocca e va via squittendo a ogni passo: {A} si rimette in marcia."],
        ferito: ["{A} lancia l'osso al T-Rex, che lo riporta con una leccata di affetto dalla testa ai piedi."],
        male: ["Il T-Rex scopre che l'osso è finto e si offende: {A} sale su un tronco caduto e ci fa un picnic fino a sera."]
      },
      raptor: {
        ok: ["Sei raptor in cerchio: {A} lancia l'osso di plastica e partono in mischia per averlo.",
          "{A} fa squittire l'osso di plastica: i raptor piegano la testa di lato e si siedono ad ascoltare."],
        perde: ["I raptor si tirano l'osso di plastica in cinque direzioni e lo portano via a turno. {A} ha via libera."],
        ferito: ["I raptor contendono l'osso a {A}, che tira troppo forte e si ritrova per terra col sedere dolente."],
        male: ["Un raptor sputa l'osso di plastica e fissa {A}, che sale sulla pensilina e ci resta a prendere il fresco."]
      } },
    "Secchio di Popcorn": { tag: "",
      trex: {
        ok: ["Il T-Rex davanti: {A} gli lancia popcorn in bocca, uno alla volta, e lui si gode lo spettacolo.",
          "Col T-Rex che ringhia, {A} sparge popcorn fino al fossato: lui li becca tutti in fila."],
        perde: ["Il T-Rex infila il secchio sul naso come una maschera e se ne va a tentoni. {A} saluta la compagnia."],
        ferito: ["{A} offre il secchio al T-Rex, che starnuta dentro: popcorn e moccio nei capelli."],
        male: ["Il T-Rex finisce i popcorn e aspetta il seguito: {A} si sistema nel cinema del parco e chi si alza più."]
      },
      raptor: {
        ok: ["I raptor in cerchio: {A} lancia manciate di popcorn e loro saltano ad acchiapparli a bocca aperta.",
          "Branco di raptor! {A} rovescia il secchio e loro nuotano nei popcorn come in una piscina."],
        perde: ["I raptor si rubano il secchio e se ne vanno camminandoci dentro in due. {A} aggira il banchetto."],
        ferito: ["Un popcorn sparato dai raptor finisce su per il naso di {A}: starnuti a ripetizione."],
        male: ["I raptor vogliono anche il film coi popcorn: {A} fa il proiezionista nella cabina e ci si diverte un mondo."]
      } },
    "Costume da Dinosauro": { tag: "",
      trex: {
        ok: ["C'è il T-Rex: {A} si infila il costume e fa un piccolo ruggito. Lui saluta il collega.",
          "Col costume addosso {A} mima le braccine corte davanti al T-Rex: lui si commuove, è la sua vita. ¦ Finalmente uno che capisce."],
        perde: ["Il T-Rex afferra il costume per la zip e se lo porta via come un amico: {A} riprende il sentiero."],
        ferito: ["{A} sfila col costume davanti al T-Rex, inciampa nella coda di gommapiuma e ora zoppica un po'."],
        male: ["Il T-Rex si innamora del costume: {A} si chiude nel camerino del teatrino e ci resta a provare parrucche."]
      },
      raptor: {
        ok: ["I raptor circondano {A}, che infila il costume: lo salutano, lo annusano e lo lasciano andare.",
          "Vestito da dinosauro {A} balla in mezzo ai raptor: loro copiano i passi, uno per uno."],
        perde: ["I raptor si infilano in tre nel costume, uno sull'altro, e partono barcollando. {A} prosegue."],
        ferito: ["Dentro il costume, col caldo e i raptor intorno, {A} suda due litri e ha la faccia rossa come un pomodoro."],
        male: ["Col costume {A} diventa il cucciolo dei raptor: il nido è così comodo che ci si ferma volentieri."]
      } },
    "Radiolina Accesa": { tag: "",
      trex: {
        ok: ["Il T-Rex sbarra la via: {A} accende la radiolina sulle previsioni e lui resta a sentire se piove.",
          "Davanti al T-Rex {A} lascia la radiolina su un ceppo: lui crede che dentro ci sia un omino e lo cerca."],
        perde: ["Il T-Rex si perde la radiolina dentro l'orecchio e se ne va ballando. {A} mette la quarta."],
        ferito: ["{A} alza il volume davanti al T-Rex e parte la sigla: canticchiarla diventa un tormento."],
        male: ["La radiolina annuncia «bistecche in omaggio», il T-Rex si agita: {A} nel gabbiotto si gode le canzoni e resta."]
      },
      raptor: {
        ok: ["I raptor in cerchio: la radiolina di {A} trasmette la partita e tutti tendono l'orecchio.",
          "Branco di raptor! {A} cambia stazione di continuo e loro girano la testa a ogni voce."],
        perde: ["Il raptor capo ruba la radiolina e la tiene sulla spalla come un ragazzo al mare. Nessuno bada più a {A}."],
        ferito: ["{A} cerca la stazione giusta tra i raptor e l'antenna si infila nel naso."],
        male: ["La radiolina gracchia e i raptor accorrono: {A} si arrampica sull'antenna e resta a prendere il segnale."]
      } },
    "Palla da Spiaggia": { tag: "",
      trex: {
        ok: ["Il T-Rex in mezzo al viale: {A} gli tira la palla da spiaggia e lui prova a palleggiare col naso.",
          "{A} lancia in alto la palla davanti al T-Rex: lui la insegue col muso per aria e sparisce dietro il bosco."],
        perde: ["Il T-Rex morde la palla da spiaggia, che scoppia, e va a soffiare via i pezzetti: {A} scappa."],
        ferito: ["Il T-Rex rimanda la palla con un colpo di coda e a {A} resta la faccia stampata a spicchi."],
        male: ["Il T-Rex vuole giocare a palla fino a domani: {A} sale sul trampolino della piscina e lassù prende il sole."]
      },
      raptor: {
        ok: ["I raptor in cerchio: {A} lancia la palla e parte una partita a pallavolo con regole loro.",
          "La palla da spiaggia rotola tra i raptor: la spingono col muso fino in fondo alla valle, via da {A}."],
        perde: ["Un artiglio buca la palla, che parte fischiando con tutto il branco dietro. Per {A} strada libera."],
        ferito: ["{A} calcia la palla verso i raptor e per lo slancio perde una scarpa nella boscaglia."],
        male: ["I raptor giocano a palla e {A} arbitra: col fischietto in bocca, di andare via non si parla più."]
      } },
    "Formaggio Puzzolente": { tag: "",
      trex: {
        ok: ["Il T-Rex davanti: {A} gli mette il formaggio sotto il naso e lui fa dietrofront tappandoselo.",
          "Col T-Rex sulla strada, {A} lancia il formaggio nel fosso: lui lo segue come un profumo di casa."],
        perde: ["Il T-Rex calpesta il formaggio e se ne va a passi appiccicosi. {A} si rimette a correre."],
        ferito: ["{A} tiene il formaggio in tasca per il T-Rex e ora ci si sente arrivare da lontano."],
        male: ["Il T-Rex adora il formaggio e ne vuole ancora: {A} si chiude nella cella frigorifera dei gelati, che pacchia."]
      },
      raptor: {
        ok: ["Raptor in cerchio: {A} apre il formaggio e loro indietreggiano come davanti a un calzino.",
          "I raptor stringono: {A} fa rotolare il formaggio e loro lo spingono lontano, col muso arricciato."],
        perde: ["I raptor seppelliscono il formaggio con grande serietà e se ne vanno a lavarsi. {A} se ne va a cuor leggero."],
        ferito: ["Il formaggio si scioglie nelle mani di {A} tra i raptor: dita puzzolenti per tre giorni."],
        male: ["I raptor vanno matti per la puzza di formaggio: {A} si sistema in cima al mulino e lì resta, col venticello."]
      } },
    "Hamburger Doppio": { tag: "",
      trex: {
        ok: ["Il T-Rex grugnisce affamato: {A} gli dà l'hamburger doppio e lui si siede a mangiare, stringendolo.",
          "{A} posa l'hamburger su un sasso: il T-Rex si china, ci arriva a fatica con le braccine e ci si dedica."],
        perde: ["Il T-Rex inghiotte l'hamburger con tutta la carta e va a cercare un tovagliolo. {A} fila via."],
        ferito: ["Il T-Rex morde l'hamburger e una fontana di ketchup si spande sulla testa di {A}."],
        male: ["Il T-Rex finisce l'hamburger e ne cerca un altro: {A} sale sul campanile e si mette a suonare le campane."]
      },
      raptor: {
        ok: ["I raptor accerchiano {A}, che smonta l'hamburger a strati: uno prende il pane, uno il formaggio.",
          "Branco di raptor: {A} lancia il cetriolino e loro vanno ad assaggiarlo, facendo smorfie."],
        perde: ["I raptor portano via l'hamburger sollevandolo come una coppa vinta: {A} riprende la fuga."],
        ferito: ["{A} offre l'hamburger ai raptor e uno strappa pure il tovagliolo: mani unte fino a sera."],
        male: ["L'hamburger è uno e il branco è enorme: {A} si sistema nel furgone abbandonato, che è pure comodo, e resta lì."]
      } },
    "Pollo di Gomma": { tag: "",
      trex: {
        ok: ["Il T-Rex ringhia: {A} strizza il pollo di gomma e lo strillo lo fa saltare indietro. ¦ Fifone.",
          "Davanti al T-Rex {A} fa cantare il pollo di gomma: lui risponde «chicchirichì» e va a dormire."],
        perde: ["Il T-Rex ingoia il pollo, che gli strilla in pancia a ogni passo: scappa da solo. {A} applaude."],
        ferito: ["{A} fa squittire il pollo per il T-Rex e nel farlo si morde la lingua."],
        male: ["Il T-Rex rompe il fischietto del pollo e se la prende: {A} sale sul trampolino e resta a fare tuffi."]
      },
      raptor: {
        ok: ["Raptor in cerchio: {A} strilla col pollo di gomma e loro si mettono a rispondere, tutti galli.",
          "I raptor attaccano: il pollo di gomma di {A} lancia un urlo e loro scappano a zampe all'aria."],
        perde: ["I raptor si passano il pollo strizzandolo a turno e spariscono in un concerto. {A} fa il pollice su e va."],
        ferito: ["Il pollo di gomma tirato dai raptor torna indietro a fionda sulla fronte di {A}."],
        male: ["Il capo raptor adotta il pollo di gomma: {A} fa da balia nel pollaio e ci si trova così bene che resta."]
      } },
    "Cesto di Frutta": { tag: "",
      trex: {
        ok: ["Il T-Rex avanza: {A} gli offre un'anguria dal cesto e lui la schiaccia felice tra i denti.",
          "{A} mette una banana sul naso del T-Rex, che resta immobile a guardarsela, strabico."],
        perde: ["Il T-Rex infila il muso nel cesto, ne esce con una corona d'uva e va a pavoneggiarsi. {A} parte."],
        ferito: ["{A} tira un'arancia al T-Rex, che la rimanda con un colpo di muso: bernoccolo da competizione."],
        male: ["Il T-Rex vede il cesto di frutta e si indigna: {A} si infila nel trenino e ci resta, sbucciando mandarini."]
      },
      raptor: {
        ok: ["I raptor circondano {A}, che fa rotolare le mele: partono tutti dietro, scivolando sulle bucce.",
          "Branco di raptor: {A} distribuisce le banane e loro imparano a sbucciarle, concentratissimi."],
        perde: ["I raptor si caricano il cesto di frutta e se ne vanno con le ciliegie alle orecchie. {A} ringrazia."],
        ferito: ["{A} scivola su una buccia lanciata ai raptor e si rialza con il sedere pieno di polpa."],
        male: ["I raptor snobbano il cesto di frutta e puntano chi lo porta: {A} sale sulla palma finta e fa vacanza."]
      } },
    "Aquilone": { tag: "",
      trex: {
        ok: ["Il T-Rex avanza: {A} alza l'aquilone e lui lo segue col naso in aria verso la collina.",
          "Davanti al T-Rex {A} fa fare le capriole all'aquilone: lui prova a imitarle e resta a pancia in su."],
        perde: ["Il T-Rex acchiappa la coda dell'aquilone e il vento lo porta via. {A} strizza l'occhio e va."],
        ferito: ["Il filo dell'aquilone si avvolge attorno a {A} davanti al T-Rex: si cammina a saltelli."],
        male: ["L'aquilone si incaglia e il T-Rex aspetta lì sotto: {A} sta sul ramo a guardare le nuvole, beatamente."]
      },
      raptor: {
        ok: ["I raptor in cerchio: {A} lancia l'aquilone e loro, col muso in su, si scontrano tra loro.",
          "Branco di raptor! L'aquilone di {A} passa rasoterra e tutti gli corrono dietro in fila."],
        perde: ["Un raptor afferra il filo e decolla, gli altri corrono sotto a chiamarlo. {A} si allontana canticchiando."],
        ferito: ["Il vento strattona l'aquilone e {A} vola per due metri, atterrando sui raptor col sedere."],
        male: ["I raptor tagliano il filo dell'aquilone coi denti: dal tetto del planetario {A} conta le stelle e non scende."]
      } },
    "Sveglia a Campanelle": { tag: "",
      trex: {
        ok: ["Il T-Rex sbadiglia davanti a {A}, che fa suonare la sveglia: lui scatta sull'attenti e va a lavorare.",
          "{A} fa squillare la sveglia e la lancia: il T-Rex la insegue per farla tacere, come ogni lunedì."],
        perde: ["Il T-Rex inghiotte la sveglia e va via con la pancia che suona a ogni ora. {A} continua la corsa."],
        ferito: ["La sveglia suona in tasca mentre {A} passa sotto il T-Rex: lui sobbalza e la coda tira un'orecchiata."],
        male: ["La sveglia suona e il T-Rex, che se ne andava, torna: {A} sale sul muretto e ci schiaccia un pisolino."]
      },
      raptor: {
        ok: ["Sei raptor in cerchio: la sveglia di {A} esplode di campanelle e tutti saltano dal letto immaginario.",
          "La sveglia di {A} vola tra i raptor: si chinano a sentire il tic tac, incantati."],
        perde: ["I raptor portano via la sveglia per mettere in riga il nido. {A} se ne va senza più orario."],
        ferito: ["La sveglia parte mentre {A} la tiene vicino all'orecchio per calmare i raptor: fischio per un'ora."],
        male: ["I raptor spengono la sveglia e fissano {A}, che in cima allo scivolo resta a guardare le stelle."]
      } },
    "Torta di Compleanno": { tag: "",
      trex: {
        ok: ["Il T-Rex sbuca: {A} gli canta «tanti auguri» e accende le candeline. Lui si commuove. ¦ Che festa.",
          "Davanti al T-Rex {A} porge la torta: lui soffia sulle candeline ed esprime un desiderio a occhi chiusi."],
        perde: ["Il T-Rex infila la faccia nella torta e se ne va con la panna agli occhi. {A} prosegue in santa pace."],
        ferito: ["Il T-Rex soffia sulle candeline e la panna schizza addosso a {A} da capo a piedi."],
        male: ["Il T-Rex pretende un regalo con la torta: {A} si chiude nella bottega dei ricordi a fare pacchetti, felice."]
      },
      raptor: {
        ok: ["Raptor in cerchio: {A} dà una fetta a ciascuno e loro si mettono i cappellini di foglie.",
          "I raptor attaccano: {A} soffia una candelina e tutti si bloccano ad aspettare la torta."],
        perde: ["I raptor portano la torta alla festa della mamma, senza sporcare niente. {A} agita la mano e va."],
        ferito: ["Nella calca sulla torta un raptor spinge {A} di faccia nella panna."],
        male: ["I raptor vogliono un'altra torta: {A} si ferma in pasticceria a impastarla e ci prende gusto."]
      } },
    "Burro d'Arachidi": { tag: "",
      trex: {
        ok: ["Il T-Rex arriva ruggendo: {A} gli spalma il burro d'arachidi sul muso e lui passa ore a leccarsi.",
          "{A} lascia il barattolo aperto: il T-Rex ci infila la lingua e resta lì a schioccarla, beato."],
        perde: ["Il T-Rex si ritrova il barattolo di burro d'arachidi sul dente e va via scuotendo la testa: {A} sorride."],
        ferito: ["{A} spalma il burro su un ramo per il T-Rex: finisce che ce l'ha anche nei capelli."],
        male: ["Il T-Rex finisce il burro d'arachidi e brontola: {A} si chiude in una cabina e ci fa parole crociate."]
      },
      raptor: {
        ok: ["I raptor stringono: {A} dà un po' di burro a ciascuno e nessuno riesce più a chiudere la bocca. ¦ Silenzio radio.",
          "Col burro d'arachidi sulle zampe i raptor si incollano tra loro. {A} passa mentre si staccano."],
        perde: ["I raptor si strappano il barattolo di burro d'arachidi e spariscono col muso beige. {A} va avanti."],
        ferito: ["{A} apre il barattolo tra i raptor, che glielo tirano: burro d'arachidi fino ai gomiti."],
        male: ["I raptor annusano le mani di {A} in cerca di burro d'arachidi: sul terrazzo del bar ci si ferma, al fresco."]
      } },
    "Tamburo": { tag: "r",
      trex: {
        ok: ["Il T-Rex avanza pestando: {A} tiene il ritmo sul tamburo e lui si mette a marciare a tempo. ¦ Sissignore.",
          "{A} suona un rullo davanti al T-Rex, che si inchina come se stesse entrando il re."],
        perde: ["Il T-Rex buca il tamburo con un dente e se ne va portandolo al collo. {A} si rimette in viaggio."],
        ferito: ["{A} batte sul tamburo contro il T-Rex così forte che le mani tremano come budini."],
        male: ["Il T-Rex scambia il tamburo per un tuono e indaga: {A} si ficca nel tunnel di cemento e ci canta felice."]
      },
      raptor: {
        ok: ["I raptor in cerchio: {A} dà un colpo di tamburo e tutti saltano, poi un altro, poi ballano.",
          "Tamburellando piano {A} fa addormentare i raptor uno dopo l'altro, con la coda sul naso."],
        perde: ["I raptor salgono in quattro sul tamburo e se lo portano via suonando: {A} può ripartire."],
        ferito: ["Un raptor salta sul tamburo, che rimbalza e colpisce il mento di {A}: denti che battono."],
        male: ["Il tamburo richiama venti raptor: {A} sale sul palco delle premiazioni e ci resta a fare inchini."]
      } },
    "Calzini Usati": { tag: "",
      trex: {
        ok: ["Il T-Rex sbarra la strada: {A} sventola i calzini e lui va a cercare aria fresca altrove.",
          "Col T-Rex davanti, {A} lancia i calzini sul suo muso: lui scappa strofinandoselo con le felci."],
        perde: ["Il T-Rex sniffa i calzini, li trova buonissimi e se li infila sugli artigli. {A} supera tutti al trotto."],
        ferito: ["{A} si sfila i calzini per il T-Rex e prosegue a piedi nudi sui sassi caldi."],
        male: ["Il T-Rex segue l'odore dei calzini fino a {A}, che dal palo del bucato si gode l'aria buona e resta su."]
      },
      raptor: {
        ok: ["I raptor in cerchio: {A} tira fuori i calzini e il cerchio si allarga di dieci metri.",
          "Raptor ovunque: {A} appende un calzino a una canna e loro lo trattano come un mostro."],
        perde: ["Un raptor prende un calzino, gli altri l'altro, e scappano a fare la guerra dei calzini. {A} trova il varco."],
        ferito: ["Un raptor rilancia il calzino a {A}: dritto in faccia, lì resta il profumo."],
        male: ["I raptor capiscono da dove vengono i calzini e fanno la fila: {A} sale sul mulino e ci resta al fresco."]
      } },
    "Gelato a Cinque Palline": { tag: "",
      trex: {
        ok: ["Il T-Rex ringhia accaldato: {A} gli passa il cono a cinque palline e lui si scioglie di gioia.",
          "Davanti al T-Rex {A} sventola il gelato: lui lo lecca, sente il freddo al cervello e si ferma a pensare."],
        perde: ["Il T-Rex prende il cono con la punta della lingua e va a gustarlo lontano. {A} imbocca il ponticello."],
        ferito: ["{A} porge il gelato al T-Rex, che dà una leccata: cinque gusti in testa."],
        male: ["Il T-Rex vuole un sesto gusto: {A} si chiude in gelateria e resta lì ad assaggiarli tutti."]
      },
      raptor: {
        ok: ["Raptor in cerchio: {A} dà una pallina a testa, cinque raptor felici e uno che piange.",
          "I raptor stringono: {A} agita il gelato e loro, per non sporcarsi, stanno fermi come statue."],
        perde: ["I raptor litigano per il pistacchio e scappano tutti col cono in mezzo. {A} si incammina tranquillamente."],
        ferito: ["Una pallina cade tra i raptor e {A} ci scivola sopra come su un pattino."],
        male: ["Cinque palline non bastano al branco: {A} sale sul carretto dei gelati e ci resta a suonare il campanello."]
      } },
    "Trenino Elettrico": { tag: "",
      trex: {
        ok: ["Il T-Rex arriva: {A} fa partire il trenino e lui gli trotta accanto come davanti a una giostra.",
          "{A} monta i binari in cerchio attorno al T-Rex, che resta in mezzo a guardare il treno girare. ¦ Capotreno."],
        perde: ["Il T-Rex si stringe al petto la locomotiva del trenino e va via fischiando: {A} continua a piedi."],
        ferito: ["Il trenino deraglia davanti al T-Rex e il vagone merci atterra sul mignolo del piede di {A}."],
        male: ["I binari del trenino finiscono sui piedi del T-Rex: {A} si infila nella galleria e gioca lì fino a sera."]
      },
      raptor: {
        ok: ["I raptor circondano {A}: il trenino fa ciuf ciuf e tutti si mettono in coda per salirci. ¦ Senza biglietto.",
          "{A} manda il trenino in salita: i raptor fanno il tifo, seguono i vagoni e dimenticano la caccia."],
        perde: ["I raptor saltano sul trenino, che parte di corsa verso la giungla. Per {A} il sentiero è sgombro."],
        ferito: ["{A} si china sul trenino e un raptor per gioco cala il cappello fin sul mento. ¦ Buio pesto."],
        male: ["Il fischio del trenino richiama i cugini raptor: {A} sale sul tetto e ci resta a fare da capostazione."]
      } },
    "Cassetta di Uova": { tag: "",
      trex: {
        ok: ["Il T-Rex chiude la via: {A} gli posa accanto un uovo della cassetta e lui, commosso, si siede a covarlo.",
          "{A} lancia le uova una a una: il T-Rex le prende al volo e fa la frittata direttamente in bocca. ¦ Senza padella."],
        perde: ["Il T-Rex inghiotte la cassetta di uova, cartone compreso, e va via soddisfatto. {A} avanza."],
        ferito: ["{A} inciampa davanti al T-Rex e si ritrova con sei tuorli in testa."],
        male: ["Il T-Rex prende la cassetta di uova per un nido rapito: {A} si chiude nel capanno e ci si trova benissimo."]
      },
      raptor: {
        ok: ["I raptor circondano {A}, che apre la cassetta: ognuno prende un uovo e scappa a nasconderlo.",
          "{A} dà un uovo a ogni raptor: li tengono in equilibrio sul muso e non si azzardano più a muoversi."],
        perde: ["I raptor portano via la cassetta di uova in punta di zampe, attentissimi. {A} se la svigna."],
        ferito: ["{A} tira le uova ai raptor per distrarli, ma il vento le riporta indietro: maglietta a chiazze gialle."],
        male: ["Finite le uova, i raptor prendono {A} per la chioccia: si fa la nanna nel nido, e chi si muove."]
      } },
    "Bidone dell'Umido": { tag: "",
      trex: {
        ok: ["Il T-Rex si mette di traverso: {A} apre il bidone e lui ci infila il muso per cercare i tesori.",
          "{A} rovescia il bidone giù per la discesa: il T-Rex corre dietro alle bucce, che profumo!"],
        perde: ["Il T-Rex si infila in testa il bidone dell'umido e se ne va senza vedere niente. {A} ha campo libero."],
        ferito: ["{A} apre il bidone dell'umido al T-Rex e si porta via una puzza che farà lacrimare per tutto il giorno."],
        male: ["Il T-Rex svuota il bidone e vuole altro: {A} sale sul tetto della baracca e ci resta a godersi l'aria pulita."]
      },
      raptor: {
        ok: ["I raptor in cerchio: {A} rovescia l'umido e si tuffano a caccia di lische, tutti felici. ¦ Cena a buffet.",
          "Il bidone aperto attira il branco: i raptor ci si buttano dentro in fila e {A} passa senza fretta."],
        perde: ["I raptor trascinano il bidone dell'umido come una slitta, con la scia di bucce. {A} riparte."],
        ferito: ["{A} solleva il coperchio per i raptor e una buccia di banana si appiccica sulla faccia."],
        male: ["I raptor svuotano il bidone e poi annusano {A}: sul pergolato, tra l'uva, ci si ferma con gran piacere."]
      } },
    "Lisca di Pesce": { tag: "",
      trex: {
        ok: ["Il T-Rex ha qualcosa tra i denti: {A} porge la lisca come stuzzicadenti e lui ringrazia di cuore.",
          "Davanti al T-Rex {A} usa la lisca come un pettine sul suo mento: lui chiude gli occhi beato. ¦ Dal barbiere."],
        perde: ["Il T-Rex appende la lisca nel nido come un quadro e resta ad ammirarla: {A} se la svigna."],
        ferito: ["Il T-Rex annusa la lisca e sbuffa: la puzza di pesce finisce tutta tra i capelli di {A}."],
        male: ["Il T-Rex cerca il resto della lisca: {A} si siede sul molo a pescare per lui e ci sta d'incanto."]
      },
      raptor: {
        ok: ["Cerchio di raptor curiosi: {A} suona le spine della lisca come un'arpa e loro ascoltano, incantati.",
          "{A} pianta la lisca su un bastone: i raptor la credono la bandiera di un capo e si mettono sull'attenti."],
        perde: ["Il raptor più furbo ruba la lisca, se la mette per corona e il branco lo porta in trionfo. {A} riparte."],
        ferito: ["{A} agita la lisca contro i raptor e una spina si aggancia alla manica: strappo fino al gomito."],
        male: ["I raptor chiedono la ciccia sulla lisca: {A} scende nel pozzo asciutto, al fresco, e lì fa la nanna."]
      } },
    "Barattolo di Miele": { tag: "",
      trex: {
        ok: ["Il T-Rex ringhia: {A} gli versa il miele sulle zampine e lui passa il resto del giorno a leccarle.",
          "{A} spalma il miele sul tronco: il T-Rex lo lecca, ci resta attaccato con il naso e ride. ¦ Appiccicoso."],
        perde: ["Il T-Rex infila la lingua nel barattolo di miele e se lo porta via così: {A} tira dritto."],
        ferito: ["{A} versa il miele a terra per il T-Rex e ci resta incollata una scarpa."],
        male: ["Il miele richiama il T-Rex e le api: {A} si chiude in una cabina e resta a telefonare a tutta la famiglia."]
      },
      raptor: {
        ok: ["I raptor accerchiano {A}: un filo di miele a terra e si incollano in fila, zampa dopo zampa.",
          "{A} porge il miele ai raptor: uno si lecca, gli altri pure, e tutti si addormentano nel dolce."],
        perde: ["Un raptor infila la testa nel miele e il branco lo scorta via come un principe. {A} si avvia."],
        ferito: ["{A} scivola sul miele sparso per i raptor e si rialza con le foglie incollate ovunque."],
        male: ["Finito il miele, i raptor leccano le mani di {A}, che sull'altalena più alta dondola beatamente e non scende."]
      } },
    "Patatine Fritte": { tag: "",
      trex: {
        ok: ["Fame di T-Rex in vista: {A} scuote il cartoccio e lui prende le patatine una per volta.",
          "Il T-Rex punta {A}, che allinea le patatine fino al lago: lui le segue e si ferma a bere."],
        perde: ["Il T-Rex aspira le patatine di {A} e usa il cartoccio come cappello a punta."],
        ferito: ["{A} offre le patatine bollenti al T-Rex, che soffia: sale grosso in tutti gli occhi."],
        male: ["Manca il ketchup e il T-Rex non ci sta: {A} resta in friggitoria a cercare bustine fino a sera."]
      },
      raptor: {
        ok: ["Branco in arrivo: {A} lancia patatine come coriandoli e i raptor saltano a bocca aperta.",
          "{A} mette il cartoccio per terra: sei musi ci entrano insieme e restano incastrati."],
        perde: ["I raptor portano via il cartoccio di {A} a testa in giù, perdendo patatine lungo la strada."],
        ferito: ["Un raptor ruba l'ultima patatina e pizzica il dito di {A}, ancora salato."],
        male: ["I raptor chiedono la porzione famiglia: {A} si mette a friggere al chiosco accanto allo stagno."]
      } },
    "Palloncino a Forma di Cagnolino": { tag: "",
      trex: {
        ok: ["Il T-Rex abbaia forte: {A} gli porge il cagnolino di palloncino e lui lo porta a spasso col filo.",
          "Un T-Rex di malumore: {A} fa squittire il palloncino, e lui si mette a fargli i grattini col naso."],
        perde: ["Il T-Rex accarezza con l'artiglio il cagnolino di {A}: pop. Resta a cercarlo col muso tra l'erba."],
        ferito: ["{A} gonfia un cagnolino dietro l'altro sotto il muso del T-Rex e resta senza fiato, color prugna."],
        male: ["Un cagnolino tira l'altro: {A} resta sulla giostra dei cavalli ad annodarne per il T-Rex."]
      },
      raptor: {
        ok: ["Branco in arrivo: {A} fa «bau bau» col palloncino e i raptor, mai visto un cane, scappano su un sasso.",
          "{A} tiene il cagnolino al guinzaglio tra i raptor: loro fanno la fila per accarezzarlo piano piano."],
        perde: ["Il raptor più piccolo adotta il cagnolino di {A} e il branco lo scorta via in punta di piedi."],
        ferito: ["Il palloncino scoppia tra i raptor e il contraccolpo lascia a {A} il singhiozzo."],
        male: ["Un cucciolo di palloncino per ogni raptor: {A} si ritira nella serra delle zucche ad annodare."]
      } },
    "Ciambellone": { tag: "",
      trex: {
        ok: ["Il T-Rex ringhia: {A} gli infila il ciambellone sul muso come un collare e lui lo rosicchia in giro.",
          "Il T-Rex guarda storto: {A} fa rotolare il ciambellone, lui lo crede una ruota e corre a fermarla."],
        perde: ["Il T-Rex mette il ciambellone di {A} al dito e va a mostrare l'anello di fidanzamento."],
        ferito: ["{A} tira il ciambellone al T-Rex, che lo rimbalza: rientra sul naso e lascia un bel gonfiore."],
        male: ["Col ciambellone ci vuole il tè: {A} scalda l'acqua nella casetta delle nonne e non esce più."]
      },
      raptor: {
        ok: ["Sei raptor in attesa: {A} lancia il ciambellone e se lo infilano a turno come un anello da giostra.",
          "Il ciambellone di {A} rotola tra le zampe: i raptor lo rincorrono fino in fondo alla discesa."],
        perde: ["I raptor spezzano il ciambellone di {A} in sei spicchi e spariscono masticando."],
        ferito: ["Un raptor molla il ciambellone di colpo: {A} finisce sul sedere e corre massaggiandosi."],
        male: ["I raptor la prossima volta lo vogliono glassato: {A} resta in pasticceria a preparare glassa."]
      } },
    "Cocomero che Rotola": { tag: "",
      trex: {
        ok: ["Il T-Rex davanti: {A} fa rotolare il cocomero tra le sue zampe e lui corre a fare lo strike.",
          "{A} spinge il cocomero in discesa: il T-Rex lo insegue a testa bassa e frena solo giù al fiume."],
        perde: ["Il T-Rex schiaccia col piede il cocomero di {A}, ne beve il succo e se ne va: restano i semi."],
        ferito: ["Spinto in salita, il cocomero torna giù e passa sui piedi di {A}: il T-Rex, seduto, applaude."],
        male: ["Il T-Rex rivuole il cocomero: {A} va a coglierne un altro nell'orto e ci passa la giornata."]
      },
      raptor: {
        ok: ["I raptor si stringono: il cocomero di {A} rotola in mezzo e loro provano a starci sopra in equilibrio.",
          "{A} spacca il cocomero in sei fette: i raptor ci affondano il muso e sorridono con la buccia."],
        perde: ["I raptor fanno rotolare il cocomero di {A} giù per la valle, col naso, in gara. Vince il cocomero."],
        ferito: ["I raptor sputano i semi tutti insieme: uno centra {A} sul naso, che diventa rosso come il cocomero."],
        male: ["I raptor organizzano il torneo dei semi: {A} tiene il fischietto in cima al campo di meloni, a oltranza."]
      } },
    "Megafono": { tag: "r",
      trex: {
        ok: ["Il T-Rex ruggisce: {A} risponde nel megafono con un «silenzio!» e lui abbassa il muso, mortificato.",
          "Con il megafono {A} annuncia che al lago c'è il buffet: il T-Rex ci va subito."],
        perde: ["Il T-Rex ingoia il megafono di {A}: ogni ruggito esce moltiplicato e se ne va a provarli."],
        ferito: ["{A} urla nel megafono contro il T-Rex e resta senza voce: parla solo a soffi."],
        male: ["Il T-Rex si appassiona alla tombola: {A} chiama i numeri dal palco della piazza, cartella su cartella."]
      },
      raptor: {
        ok: ["Zanne e code attorno a {A}: basta un «a cuccia!» nel megafono e sei sederi toccano terra.",
          "{A} fa il verso della mamma raptor col megafono: corrono tutti verso la voce, dall'altra parte."],
        perde: ["I raptor si mettono a gridare nel megafono di {A} a turno e scappano facendo eco."],
        ferito: ["Un raptor urla nel megafono proprio nell'orecchio di {A}: fischietto per ore."],
        male: ["I raptor nominano {A} speaker del parco: annunci nel gabbiotto, «bambino smarrito», fino a tardi."]
      } },
    "Sacco di Croccantini": { tag: "",
      trex: {
        ok: ["Passi pesanti: è il T-Rex. {A} scuote il sacco di croccantini e lui si siede, coda che batte.",
          "{A} lancia un croccantino alla volta davanti al T-Rex: lui li conta col naso e perde il conto."],
        perde: ["Il T-Rex prende per il fondo il sacco di {A} e va via seminando croccantini dietro di sé."],
        ferito: ["{A} trascina il sacco fino al T-Rex: ora ha le braccia che arrivano alle ginocchia."],
        male: ["Il T-Rex vuole la pappa a orari fissi: tocca a {A} servirla, nella casetta del guardiano, fino ai soccorsi."]
      },
      raptor: {
        ok: ["Sei musi spuntano dalle felci: {A} fa una scia di croccantini fino dentro un barile vuoto. Tutti dentro.",
          "Un fruscio del sacco di {A} e i raptor si mettono seduti, zampina alzata, come a casa."],
        perde: ["I raptor bucano il sacco di {A} e se ne vanno becchettando la scia, uno dietro l'altro."],
        ferito: ["Tra i raptor il sacco si rovescia: {A} scivola sulle palline e atterra sulla schiena."],
        male: ["I raptor seguono {A} come il padrone: la passeggiata finisce al canile del parco, e lì si resta."]
      } },
    "Pesce Volante di Gomma": { tag: "",
      trex: {
        ok: ["Il T-Rex sbuca: {A} lancia in aria il pesce di gomma, lui salta a prenderlo e ricade a pancia in su.",
          "Il T-Rex ha un capriccio: {A} fa rimbalzare il pesce sui sassi e lui lo insegue fino al torrente."],
        perde: ["Il T-Rex porta il pesce di {A} a fare il bagno nel fiume e se ne va nuotando insieme a lui."],
        ferito: ["Il pesce di gomma lanciato al T-Rex rimbalza indietro e schiaffeggia {A} su una guancia."],
        male: ["Il T-Rex vuole un acquario: a {A} tocca gonfiare pesci nel laboratorio fino ai soccorsi."]
      },
      raptor: {
        ok: ["I raptor alzano il muso: il pesce di gomma di {A} vola in tondo e loro fanno ciac ciac in coro.",
          "{A} strizza il pesce, che fischia: i raptor lo credono un uccello raro e tacciono."],
        perde: ["Un raptor addenta il pesce di {A} e scappa a guance gonfie, con tutto il branco dietro."],
        ferito: ["Un raptor rilancia il pesce in faccia a {A}: impronta di squame sulla guancia."],
        male: ["I raptor aprono una pescheria di pesci di gomma: {A} resta al banco fino ai soccorsi."]
      } },
    "Pannocchia Arrostita": { tag: "",
      trex: {
        ok: ["Il T-Rex sbuca: {A} gli porge la pannocchia arrostita e lui ci suona sopra come su un'armonica.",
          "C'è il T-Rex: {A} sgrana la pannocchia per terra e lui becca chicco per chicco, concentrato."],
        perde: ["Il T-Rex usa la pannocchia di {A} come spazzolino e va a pulirsi i denti al fiume."],
        ferito: ["{A} porge la pannocchia bollente al T-Rex: brucia così tanto che le dita fanno fumo."],
        male: ["La merenda del T-Rex continua coi popcorn: {A} resta nella baracca a scoppiarne fino a Natale."]
      },
      raptor: {
        ok: ["Sei raptor curiosi: {A} lancia chicchi in aria e loro fanno la gara a chi ne prende di più.",
          "La pannocchia di {A} rotola in mezzo ai raptor: la mordono come un flauto e litigano sul turno."],
        perde: ["I raptor spogliano la pannocchia di {A} fino al torsolo e se lo portano via per il nido."],
        ferito: ["Un chicco sparato dai raptor finisce su per il naso di {A}."],
        male: ["Scorte per l'inverno, decidono i raptor: {A} sgrana mais nel granaio davanti a sei musi."]
      } },
    "Zuppa di Pesce": { tag: "",
      trex: {
        ok: ["Il T-Rex si avvicina a {A}, che scoperchia il pentolino: lui fiuta il pesce a occhi chiusi.",
          "Muso di T-Rex a un passo: {A} versa il brodo di pesce in una buca e lui ci fa le bolle."],
        perde: ["Il T-Rex beve la zuppa di {A} dalla pentola e poi si porta via anche la pentola, per le scorte."],
        ferito: ["Davanti al T-Rex {A} agita il mestolo e una cozza bollente schizza nel colletto."],
        male: ["Zuppa senza crostini? Il T-Rex protesta: {A} resta in trattoria a tostarne, e il conto del pane è infinito."]
      },
      raptor: {
        ok: ["Tutto il branco fiuta: {A} dà un mestolo a testa e i raptor soffiano in coro per raffreddarlo.",
          "Il profumo della zuppa di {A} porta i raptor a tuffare il muso nel calderone, uno sopra l'altro."],
        perde: ["Sei raptor spingono il calderone di {A} su per la collina per mangiarsela in pace."],
        ferito: ["Un raptor tira il mestolo e lancia a {A} una vongola sul naso."],
        male: ["Arriva l'ora del secondo: {A} pulisce cozze sul retro della mensa con il branco in coda."]
      } },
    "Boomerang": { tag: "",
      trex: {
        ok: ["Fauci di T-Rex all'orizzonte: {A} lancia il boomerang e lui, a guardarlo, gira su se stesso.",
          "Il T-Rex sul sentiero: {A} lancia il boomerang, torna in mano e lui resta ad aspettare il bis."],
        perde: ["Il T-Rex acchiappa al volo il boomerang di {A} e se lo porta via: è il suo nuovo ciondolo."],
        ferito: ["Il boomerang torna mentre {A} guarda il T-Rex: bernoccolo a forma di virgola."],
        male: ["Il T-Rex vuole lezioni di lancio: {A} gliele dà sul prato del golf e il corso non finisce più."]
      },
      raptor: {
        ok: ["Raptor a semicerchio: il boomerang di {A} sibila sopra le teste e tutti si abbassano in fila.",
          "{A} lancia il boomerang, i raptor lo inseguono all'andata e al ritorno: ormai girano in tondo."],
        perde: ["Un raptor ferma il boomerang di {A} col muso e corre a mostrarlo ai cugini."],
        ferito: ["{A} si volta per tenere d'occhio i raptor e il boomerang torna sulla nuca."],
        male: ["I raptor organizzano il campionato: {A} tiene i punti dal palchetto del campo da gioco e resta là."]
      } },
    "Caramella alla Menta": { tag: "",
      trex: {
        ok: ["Il T-Rex ringhia a {A}, che gli lancia la caramella: quel fresco lo sorprende e va a soffiare sul lago.",
          "Il T-Rex apre la bocca per ruggire: {A} ci lancia la caramella e il ruggito esce freschissimo."],
        perde: ["Il T-Rex ingoia la caramella alla menta e, con la bocca gelata, va a cercare una tisana. {A} sguscia via."],
        ferito: ["{A} lancia la caramella in bocca al T-Rex: il suo soffio alla menta spettina da capo a piedi."],
        male: ["Il T-Rex vuole altre caramelle: {A} si rifugia nel chiosco delle cartoline e ci resta a scriverne venti."]
      },
      raptor: {
        ok: ["I raptor stringono il cerchio: {A} scarta la caramella, il fruscio li incuriosisce e annusano la carta.",
          "{A} fa rotolare la caramella: il raptor più piccolo la succhia, fa una faccia e il branco lo consola."],
        perde: ["Un raptor mangia la caramella con la carta e il branco gli corre dietro per annusarlo: {A} può andare."],
        ferito: ["La caramella che {A} succhia per farsi coraggio tra i raptor va di traverso: tosse per un'ora."],
        male: ["Una caramella per sei raptor è poca: {A} si arrampica sulla biglietteria e lassù si gode il panorama."]
      } },
    "Insalatina": { tag: "",
      trex: {
        ok: ["Il T-Rex spalanca le fauci: {A} ci butta l'insalatina. Sapore di prato! Corre a sciacquarsi al fiume.",
          "{A} mostra al T-Rex l'insalatina con aria severa: lui pensa alla dieta e torna indietro pensieroso."],
        perde: ["Il T-Rex soffia l'insalatina oltre il vulcano per cercare la carne sotto, poi se ne va: {A} riparte."],
        ferito: ["Il T-Rex rispedisce l'insalatina con uno sbuffo: {A} si ritrova la rucola nelle orecchie."],
        male: ["Il T-Rex trova offensiva l'insalatina: {A} se la gusta in cima a un pino, e da lì non si muove."]
      },
      raptor: {
        ok: ["Raptor affamati in cerchio: {A} offre l'insalatina e loro si voltano schifati, tutti insieme.",
          "{A} mette una foglia d'insalatina in testa al capo dei raptor: il branco lo trova bellissimo e posa."],
        perde: ["I raptor usano l'insalatina per coriandoli e spostano la festa giù per la valle: {A} va oltre."],
        ferito: ["I raptor lanciano in aria l'insalatina e l'olio piove tutto sugli occhiali di {A}."],
        male: ["I raptor ci vogliono anche il pollo: in attesa, {A} mangia verdura sul tetto della serra e sta benone."]
      } },
    "Cracker Sbriciolati": { tag: "",
      trex: {
        ok: ["Il T-Rex sul sentiero: {A} scuote il pacchetto di briciole e lui si mette a raccoglierle col muso.",
          "{A} sparge le briciole all'indietro: il T-Rex le segue una per una, con grandissima pazienza."],
        perde: ["Il T-Rex inghiotte il pacchetto di cracker e se ne va tossendo briciole fino al cancello. {A} riparte."],
        ferito: ["Il T-Rex soffia sulle briciole e a {A} resta una pioggia di cracker nei capelli."],
        male: ["Al T-Rex i cracker non bastano: {A} salta sul trenino e continua a fare il giro del laghetto, felice."]
      },
      raptor: {
        ok: ["Sei raptor in cerchio: {A} butta le briciole e loro becchettano come galline in un pollaio.",
          "{A} lascia una scia di cracker fino al recinto vuoto: i raptor la seguono dentro, tutti contenti."],
        perde: ["I raptor si litigano i cracker finché il pacchetto scoppia, poi portano via la carta. {A} scantona."],
        ferito: ["{A} soffia le briciole verso i raptor, ma il vento le restituisce: occhi pieni di cracker."],
        male: ["Finiti i cracker, i raptor frugano nelle tasche di {A}: su per una scaletta, e lì si resta a sognare."]
      } },
    "Coniglio di Peluche": { tag: "",
      trex: {
        ok: ["Il T-Rex sta per ruggire: {A} gli porge il coniglio di peluche. Lui lo annusa e abbassa la voce.",
          "{A} fa fare ciao al coniglio di peluche: il T-Rex risponde con la zampina e arretra educato."],
        perde: ["Il T-Rex porta il coniglio a fare la nanna e gli rimbocca una foglia: {A} sgattaiola via."],
        ferito: ["{A} lancia il coniglio al T-Rex, che glielo restituisce pieno di bava: maglietta fradicia."],
        male: ["Il T-Rex vuole che qualcuno faccia parlare il coniglio: {A} resta a doppiarlo nel teatrino, felice."]
      },
      raptor: {
        ok: ["I raptor stringono il cerchio: {A} culla il coniglio e loro si mettono a camminare in punta di piedi.",
          "{A} nasconde il coniglio di peluche dietro la schiena e lo fa sbucare: i raptor ridono e giocano a cucù."],
        perde: ["I raptor fanno da mamma al coniglio di peluche e se lo portano via a turno: {A} si rimette in marcia."],
        ferito: ["Tiro alla fune col coniglio: a {A} resta il batuffolo della coda e un polso indolenzito."],
        male: ["I raptor vogliono la favola della buonanotte: {A} la racconta dall'amaca e presto russano tutti."]
      } },
    "Carota": { tag: "",
      trex: {
        ok: ["Il T-Rex abbassa il muso: {A} gli porge la carota e lui, mai vista, la annusa sospettoso per un'ora.",
          "{A} appende la carota a un ramo davanti al T-Rex: lui la fissa, convinto che sia un dente arancione."],
        perde: ["Il T-Rex usa la carota da stuzzicadenti e se ne va a sistemarsi la bocca: {A} si rimette in moto."],
        ferito: ["Il T-Rex sputa la carota con disgusto: dritta sulla fronte di {A}, bernoccolo a punta."],
        male: ["Il T-Rex guarda la carota, poi {A}, che si arrampica sul lampione e ci resta a salutare tutti."]
      },
      raptor: {
        ok: ["I raptor circondano {A}: la carota nella mano li fa dubitare, e vanno a chiedere ai parenti.",
          "{A} lancia la carota: un raptor la riporta e gli altri lo prendono in giro fino a sera."],
        perde: ["Il raptor più piccolo usa la carota da sigaro e il branco lo segue come un boss. {A} fila."],
        ferito: ["{A} rincorre la carota caduta tra i raptor e si ritrova con le ginocchia verdi di erba."],
        male: ["I raptor scartano la carota e cercano altro: {A} sale sulla cupola delle farfalle e non scende, incanto."]
      } },
    "Gomma da Masticare": { tag: "",
      trex: {
        ok: ["Passi di T-Rex: {A} stende la gomma sul sentiero e lui ci incolla il piedone. ¦ Ne avrà per un po'.",
          "{A} fa un pallone rosa enorme davanti al T-Rex: scoppia, e lui scappa convinto di un attacco."],
        perde: ["Il T-Rex prende la gomma, scopre i palloni rosa e va a gonfiarne di giganti: {A} passa oltre."],
        ferito: ["La gomma scoppia in faccia a {A} proprio sotto il T-Rex: baffi rosa appiccicati al naso."],
        male: ["Il T-Rex vuole tutte le gomme: {A} si chiude nell'edicola a leggere i fumetti, e ci sta a meraviglia."]
      },
      raptor: {
        ok: ["I raptor accerchiano {A}, che tira un filo di gomma: il primo lo tocca e si incolla al secondo.",
          "{A} fa scoppiare la gomma come un petardo: i raptor saltano in braccio l'uno all'altro."],
        perde: ["I raptor si attaccano alla gomma e partono in un unico gomitolo rosa a venti zampe: {A} riparte."],
        ferito: ["Un raptor rilancia la gomma: finisce nei capelli di {A}, che dovrà tagliarsi la frangia."],
        male: ["I raptor vogliono altri palloni di gomma: {A} resta a gonfiarli sul carretto e se la gode un mondo."]
      } },
    "Biscotto della Fortuna": { tag: "",
      trex: {
        ok: ["Il T-Rex blocca il passo: {A} rompe il biscotto e legge «svolta a sinistra». Lui obbedisce subito.",
          "{A} porge il biscotto al T-Rex e gli legge il biglietto: «amore in arrivo». Lui corre a pettinarsi."],
        perde: ["Il T-Rex ingoia il biscotto, biglietto «farai un viaggio» compreso, e parte per il mare: {A} riparte."],
        ferito: ["Il T-Rex soffia sul biscotto: le briciole entrano tutte nel colletto di {A} e pungono."],
        male: ["Il biglietto dice «resta dove sei»: {A} si fida e ordina una bibita al chiosco, contentissimi tutti."]
      },
      raptor: {
        ok: ["Sei raptor in cerchio: {A} legge il biglietto con voce solenne e loro, serissimi, si inchinano.",
          "{A} dà il biscotto al raptor più timido: lui si gonfia d'orgoglio e ordina al branco di lasciar stare."],
        perde: ["I raptor rompono il biscotto e vanno via litigando sul significato del biglietto: {A} se la batte."],
        ferito: ["{A} spezza il biscotto in sei per i raptor con tanta forza che salta un'unghia."],
        male: ["Ogni raptor vuole la sua profezia: nel gabbiotto {A} le inventa tra gli applausi e ci resta."]
      } },
    "Broccolo": { tag: "",
      trex: {
        ok: ["Il T-Rex chiude il sentiero: {A} gli mostra il broccolo e lui fa marcia indietro, schifato. ¦ Come i bambini.",
          "{A} alza il broccolo come una torcia: il T-Rex lo scambia per un albero e gira alla larga."],
        perde: ["Il T-Rex assaggia il broccolo per educazione e va a nasconderlo sotto un sasso. {A} sfila via."],
        ferito: ["{A} tira il broccolo al T-Rex, che lo rimanda indietro con un colpo di coda: naso verde."],
        male: ["Il T-Rex detesta il broccolo e se la prende con {A}, che nella serra del parco si ferma a potare le rose."]
      },
      raptor: {
        ok: ["I raptor circondano {A}, che sventola il broccolo: tutti fanno smorfie e scappano a sciacquarsi.",
          "{A} lancia il broccolo nel mezzo: nessun raptor lo vuole toccare e si aprono per farlo passare."],
        perde: ["I raptor giocano a calcio col broccolo e finiscono nella valle accanto: {A} si rimette in cammino."],
        ferito: ["{A} mordicchia il broccolo per dare l'esempio ai raptor e resta con un alberello tra i denti."],
        male: ["Un raptor sputa il broccolo e il branco assedia la torre di guardia: {A} lassù, col binocolo, sta benissimo."]
      } },
    "Pallina da Ping Pong": { tag: "",
      trex: {
        ok: ["Il T-Rex abbassa il muso: {A} fa rimbalzare la pallina e lui la segue con la testa. Toc, toc: se ne va.",
          "{A} soffia la pallina sul nasone del T-Rex: ci sta in equilibrio e lui cammina via piano per non perderla."],
        perde: ["La pallina finisce nella narice del T-Rex, che se ne va starnutendo per cercarla: {A} scivola via."],
        ferito: ["{A} schiaccia la pallina contro il T-Rex, che la rimanda di testa: bollo tondo sul mento."],
        male: ["Il T-Rex vuole la rivincita al meglio dei mille scambi: {A} resta a palleggiare sul tavolo del bar."]
      },
      raptor: {
        ok: ["Cerchio di raptor: {A} fa rimbalzare la pallina sul sasso e sei teste vanno su e giù a tempo.",
          "{A} tira la pallina in mezzo ai raptor: parte un campionato e l'arbitro è il più piccolo."],
        perde: ["Un raptor ingoia la pallina, gli viene un singhiozzo che suona e il branco lo porta via: {A} va."],
        ferito: ["La pallina rimbalza tra i raptor e torna in pieno sull'orecchio di {A}, che ora fischia."],
        male: ["I raptor vogliono un torneo completo: {A} fa il giudice dall'alto della sedia da bagnino, beatamente."]
      } },
    "Fotografia di una Bistecca": { tag: "",
      trex: {
        ok: ["Il T-Rex arriva con l'acquolina: {A} gli mostra la foto della bistecca e lui la contempla in silenzio. ¦ Arte moderna.",
          "{A} appiccica la foto della bistecca a un tronco: il T-Rex ci sbatte il muso per provare a morderla."],
        perde: ["Il T-Rex mangia la foto della bistecca, fa di no con la testa e se ne va deluso. {A} riparte."],
        ferito: ["{A} porge la foto della bistecca al T-Rex, che ci dà una leccata: manica fradicia fino al gomito."],
        male: ["Il T-Rex vuole la bistecca vera: {A} si chiude nella macelleria del parco, tra i salami finti, e ci resta."]
      },
      raptor: {
        ok: ["I raptor in cerchio: {A} fa vedere la foto e loro la studiano, discutendo sulla cottura.",
          "{A} mostra la foto della bistecca e poi la nasconde dietro: i raptor cercano la carne ovunque."],
        perde: ["Il capo raptor porta la foto della bistecca nel nido per appenderla: {A} può andare."],
        ferito: ["{A} agita la foto sotto il naso dei raptor: si taglia il dito con il bordo di carta."],
        male: ["I raptor non credono alla foto: {A} sale sulla pensilina del trenino e scatta panorami fino a sera."]
      } },
    "Hamburger di Lenticchie": { tag: "",
      trex: {
        ok: ["Il T-Rex chiede carne: {A} gli porge l'hamburger di lenticchie. Lui ci crede e si lecca i baffi.",
          "{A} mette l'hamburger di lenticchie su una foglia: il T-Rex lo assaggia e va a cercare la ricetta."],
        perde: ["Il T-Rex pianta l'hamburger di lenticchie in terra e ci si siede accanto ad aspettare l'albero: {A} fila."],
        ferito: ["Il T-Rex sputa le lenticchie a raffica: {A} ne ha una in ogni tasca e due nel naso."],
        male: ["Il T-Rex scopre le lenticchie e vuole spiegazioni: {A} gliele dà dal pergolato, dove si sta benissimo."]
      },
      raptor: {
        ok: ["I raptor annusano in cerchio: {A} divide l'hamburger in sei e loro fanno le facce dei critici.",
          "{A} giura ai raptor che è carne: il più furbo assaggia, mente agli altri e li porta a cercarne ancora."],
        perde: ["I raptor giocano a calcio con l'hamburger di lenticchie e se ne vanno dietro al panino: {A} riparte."],
        ferito: ["Un raptor rifiuta il morso e rimette il boccone in mano a {A}: dita verdi fino a sera."],
        male: ["I raptor vogliono altre lenticchie: {A} li serve dal chiosco e ci si affeziona tanto da restare."]
      } },
    "Minestrina": { tag: "",
      trex: {
        ok: ["Il T-Rex ha il naso che cola: la minestrina calda di {A} lo guarisce in tre sorsi. Che gratitudine.",
          "{A} posa la scodella per il T-Rex: lui si scotta la punta della lingua e va a cercare il ruscello."],
        perde: ["Il T-Rex beve la minestrina e si porta via la scodella come un trofeo. {A} se ne va per i fatti propri."],
        ferito: ["{A} porge la minestrina al T-Rex, che soffia: stelline di pasta su tutta la faccia."],
        male: ["Il T-Rex detesta la minestrina e brontola: {A} si chiude nel chiosco delle limonate e si serve di gusto."]
      },
      raptor: {
        ok: ["Sei raptor in cerchio e {A} serve minestrina: si soffiano addosso, si lamentano che scotta, si distraggono.",
          "{A} versa la minestrina in una pozza: i raptor la leccano piano e, a pancia calda, si addormentano."],
        perde: ["I raptor si portano via la pentola di minestrina tenendola in due: {A} può proseguire."],
        ferito: ["{A} distribuisce la minestrina ai raptor e una cucchiaiata torna indietro dritta nel colletto."],
        male: ["I raptor trovano sciapa la minestrina e protestano: {A} sale sul tetto del bar e ci resta a prendere il sole."]
      } },
    "Papera da Bagno": { tag: "",
      trex: {
        ok: ["Il T-Rex arriva a fauci aperte: {A} strizza la papera e lui si scioglie. Vuole fare il bagnetto.",
          "{A} posa la papera in una pozza: il T-Rex ci soffia dietro col naso e la accompagna fino allo stagno."],
        perde: ["Il T-Rex si mette la papera in testa e va a presentarla ai parenti: {A} prosegue."],
        ferito: ["Il T-Rex si butta nella pozza dietro la papera e l'ondata inzuppa le mutande di {A}."],
        male: ["Il T-Rex vuole la schiena lavata con la papera: {A} sta a bordo piscina, piedi in acqua, e non va più via."]
      },
      raptor: {
        ok: ["Raptor in cerchio: {A} fa fare «quack» alla papera e loro rispondono «quack» uno per volta, seri.",
          "{A} nasconde la papera dietro un sasso e la fa squittire: sei raptor partono per la caccia all'anatra."],
        perde: ["I raptor eleggono regina la papera e la portano via in corteo su una foglia: {A} va oltre."],
        ferito: ["Un raptor tira la papera così forte che il becco scatta e pizzica il palmo di {A}."],
        male: ["I raptor vogliono «quack» tutta la sera: {A} fa repliche dal pedalò e ci resta, a mollo nella pace."]
      } },
    "Cetriolo": { tag: "",
      trex: {
        ok: ["Il T-Rex ha gli occhi stanchi: {A} gli mette due fette di cetriolo sulle palpebre e passa. ¦ Spa.",
          "Davanti al T-Rex {A} tende il cetriolo: lui lo morde, fa la faccia acida e scappa a cercare la torta."],
        perde: ["Il T-Rex usa il cetriolo da telefono e se ne va parlando con la mamma: {A} non disturba e passa."],
        ferito: ["Il T-Rex rispedisce il cetriolo con uno sbuffo: {A} ha una rondella incollata sulla fronte."],
        male: ["Il T-Rex vuole la maschera di bellezza completa: {A} affetta cetrioli nel centro estetico, contenti tutti."]
      },
      raptor: {
        ok: ["Raptor in cerchio: {A} punta il cetriolo come una spada da pirata e loro si arrendono ridendo.",
          "{A} lancia rondelle di cetriolo: i raptor se le mettono sugli occhi e restano lì sdraiati."],
        perde: ["I raptor fanno la staffetta col cetriolo e si allontanano di corsa: {A} si rimette in marcia."],
        ferito: ["Nella presa del cetriolo un raptor lo spezza in due e il rimbalzo colpisce il naso di {A}."],
        male: ["I raptor mettono il cetriolo in bacheca e {A} fa da custode: sgabello comodo, e ci si resta."]
      } },
    "Fetta di Limone": { tag: "",
      trex: {
        ok: ["Il T-Rex ruggisce a bocca spalancata: {A} ci lancia il limone. Che faccia! Corre a bere al lago.",
          "{A} fa vedere al T-Rex il limone e lo succhia facendo smorfie: lui si impressiona e gira l'angolo."],
        perde: ["Il T-Rex si porta via il limone tra i denti come un sorriso giallo: {A} allunga il passo."],
        ferito: ["{A} strizza il limone verso il T-Rex e il succo sceglie l'occhio sbagliato."],
        male: ["Il T-Rex vuole la limonata, con ghiaccio e cannuccia: {A} la prepara al bancone fino a sera, con gusto."]
      },
      raptor: {
        ok: ["I raptor annusano in cerchio: {A} spreme il limone e sei musi si arricciano. Ritirata generale.",
          "{A} fa assaggiare il limone al capo dei raptor: lui fa una smorfia e il branco, serissimo, lo imita."],
        perde: ["I raptor portano via il limone per la gara di chi resiste senza smorfie: {A} è già oltre."],
        ferito: ["Un raptor sputa il limone e il seme finisce nell'orecchio di {A}."],
        male: ["I raptor vogliono il pesce col limone: {A} va sul pontile a pescare al sole e non torna più indietro."]
      } },
    "Aeroplanino di Carta": { tag: "",
      trex: {
        ok: ["Il T-Rex chiude la strada: {A} lancia l'aeroplanino e lui ne segue il volo fin dietro la collina.",
          "{A} fa planare l'aeroplanino sul naso del T-Rex, che ci incrocia gli occhi e resta a fissarlo."],
        perde: ["Il T-Rex acchiappa al volo l'aeroplanino e se lo porta a casa come un trofeo. {A} continua."],
        ferito: ["L'aeroplanino fa il giro e torna contro {A}, che scansandosi finisce col sedere nel fango."],
        male: ["Il vento riporta l'aeroplanino e il T-Rex: {A} sale in cima al faro del lago e ci resta a pescare."]
      },
      raptor: {
        ok: ["Sei raptor in cerchio: l'aeroplanino di {A} passa sopra le teste e li porta via in fila.",
          "{A} lancia l'aeroplanino verso il burrone: i raptor lo inseguono fino al ciglio e ne discutono a lungo."],
        perde: ["I raptor prendono l'aeroplanino e se lo lanciano fino a sparire: {A} si rimette in viaggio."],
        ferito: ["{A} punta l'aeroplanino sui raptor e per la spinta si stira il braccio."],
        male: ["I raptor vogliono altri aeroplanini: nel chiosco dei ricordi {A} piega fogli tutto il giorno, beatamente."]
      } },
    "Fischiettata": { tag: "r",
      trex: {
        ok: ["Il T-Rex blocca il viale: {A} fischietta una ninna nanna e le palpebre gli calano piano piano.",
          "{A} fischia come un uccellino: il T-Rex si mette fermo perché spera che gli si posi sul naso."],
        perde: ["Il T-Rex va via sputacchiando per la valle, deciso a imparare il fischio: {A} si rimette a correre."],
        ferito: ["{A} fischietta forte al T-Rex e resta con le labbra a becco fino a cena."],
        male: ["Il T-Rex vuole tutto il repertorio: {A} fa il concerto dal gazebo della banda, col pubblico fisso."]
      },
      raptor: {
        ok: ["Sei raptor in cerchio: {A} fischia come un vigile e loro si bloccano. Passaggio libero.",
          "{A} fischietta un motivetto allegro: i raptor muovono la coda a tempo e scordano la caccia."],
        perde: ["I raptor se ne vanno fischiettando il motivetto, che diventa la sigla del branco: {A} passa oltre."],
        ferito: ["Il raptor capo risponde al fischio dritto nell'orecchio di {A}, che ora sente una sirena."],
        male: ["I raptor vogliono fischiare in coppia: {A} si sdraia sulla panchina del belvedere e ci sta benone."]
      } },
    "Osso per Cagnolini": { tag: "",
      trex: {
        ok: ["Il T-Rex ringhia: {A} gli porge l'ossicino per cagnolini e lui lo tiene tra due denti. ¦ Che signore.",
          "«Seduto!», ordina {A} alzando l'ossicino: il T-Rex, con aria sorpresa, obbedisce."],
        perde: ["Il T-Rex seppellisce l'ossicino in mezzo al viale e va a cercare una pala: {A} tira dritto."],
        ferito: ["{A} tende l'osso al T-Rex, che lo prende con tutta la mano: bava fino al gomito."],
        male: ["L'ossicino sparisce tra i denti del T-Rex: {A} sale sul tetto del bagno e ci resta finché lui lo cerca."]
      },
      raptor: {
        ok: ["I raptor in cerchio: {A} lancia l'osso e il più piccolo lo porta alla mamma, scodinzolando.",
          "{A} fa vedere l'osso: i raptor si siedono in fila, uno alla volta dà la zampa."],
        perde: ["Il capo raptor porta l'ossicino al nido in processione, con tutto il branco dietro: {A} può andare."],
        ferito: ["{A} contende l'osso per cagnolini a un raptor e cade all'indietro, con le gambe per aria."],
        male: ["Il branco si offende per l'ossicino: {A} sale sull'albero dei pappagalli e chiacchiera con loro fino a sera."]
      } },
    "Oliva": { tag: "",
      trex: {
        ok: ["Il T-Rex ruggisce: {A} gli lancia un'oliva in gola e quello fa «ic» e va a cercare da bere.",
          "Il T-Rex abbassa il muso: {A} gli offre l'oliva sullo stecchino, lui la gusta da intenditore. ¦ Aperitivo."],
        perde: ["L'oliva di {A} finisce nella narice del T-Rex, che se ne va soffiando il naso per tutta la valle."],
        ferito: ["Il T-Rex sputa il nocciolo dell'oliva come un razzo: {A} ha un bollo tondo sulla fronte."],
        male: ["Dopo l'oliva il T-Rex aspetta le tartine: {A} le prepara al bar della piscina, vassoio dopo vassoio."]
      },
      raptor: {
        ok: ["Sei raptor affamati: {A} lancia l'oliva in aria, tutti la seguono e si scontrano.",
          "{A} fa rotolare l'oliva sul tavolo di sasso: i raptor ci giocano a biglie, serissimi."],
        perde: ["Il più svelto ingoia l'oliva di {A} e il branco gli corre dietro per fargliela sputare."],
        ferito: ["Zuffa per l'oliva tra i raptor: il succo schizza in un occhio di {A} e brucia."],
        male: ["I raptor seppelliscono l'oliva per farne un albero: {A} innaffia e aspetta, molto a lungo, nell'uliveto."]
      } },
    "Peperoncino": { tag: "",
      trex: {
        ok: ["Il T-Rex ringhia: {A} gli lancia il peperoncino e lui corre al lago a bocca aperta. ¦ Drago!",
          "Il T-Rex annusa il peperoncino di {A}: starnutisce così forte da voltarsi e andare dall'altra parte."],
        perde: ["Il T-Rex mastica il peperoncino di {A} e, pur piangendo, non lo molla: lo finisce fino al picciolo."],
        ferito: ["{A} strofina il peperoncino per il T-Rex e poi si tocca gli occhi: lacrime a fontana."],
        male: ["Al T-Rex pizzica la lingua e pretende yogurt: {A} lo serve in latteria, senza orario di chiusura."]
      },
      raptor: {
        ok: ["Raptor curiosi: {A} mostra il peperoncino, il capo lo assaggia e il branco corre a soccorrerlo.",
          "{A} agita il peperoncino: i raptor ne annusano il pizzico, si grattano il naso e arretrano."],
        perde: ["Sei raptor si passano il peperoncino di {A}, un morso a testa, e si tuffano tutti nel fiume."],
        ferito: ["Un raptor col fuoco in bocca sbuffa su {A}: orecchio caldo come un termosifone."],
        male: ["Il branco scopre l'orto e vuole lezioni: {A} resta nella serra a insegnare come si coltivano."]
      } },
    "Zucchero Filato": { tag: "",
      trex: {
        ok: ["Un T-Rex goloso blocca il sentiero: {A} gli porge la nuvola rosa e lui ci affonda il muso.",
          "Muso del T-Rex in arrivo: {A} fa dondolare lo zucchero filato, lui lo crede un barboncino e lo segue."],
        perde: ["Il T-Rex lecca lo zucchero di {A}, la nuvola sparisce in bocca e resta solo il bastone. ¦ Magia."],
        ferito: ["Il T-Rex sbuffa lo zucchero filato in faccia a {A}, che scappa alla cieca e picchia il ginocchio."],
        male: ["Prima il rosa, poi l'azzurro: il T-Rex li vuole tutti e {A} fa girare la macchina al luna park."]
      },
      raptor: {
        ok: ["Branco in agguato: {A} strappa ciuffi di zucchero filato e i raptor li mangiano facendo gli occhi dolci.",
          "{A} appoggia la nuvola rosa sul capo dei raptor: il branco si inchina davanti alla parrucca."],
        perde: ["I raptor si fanno le parrucche con lo zucchero di {A} e se ne vanno in passerella."],
        ferito: ["Un raptor appiccicoso abbraccia {A} e per staccarsi tira: ciocca in meno e testa che brucia."],
        male: ["I raptor vogliono altri bastoncini: {A} resta alla bancarella delle feste a girare zucchero fino a notte."]
      } },
    "Noccioline": { tag: "",
      trex: {
        ok: ["Il T-Rex sul sentiero: {A} lancia noccioline nel prato e lui, per acchiapparle, va sempre più lontano.",
          "{A} fa crocchiare il sacchetto e il T-Rex, curioso, apre una nocciolina alla volta con le braccine."],
        perde: ["Il T-Rex aspira le noccioline di {A}, sacchetto compreso, e va a cercare da bere."],
        ferito: ["{A} tira le noccioline al T-Rex, che soffia: una finisce nell'orecchio e ci fa rumore."],
        male: ["Il T-Rex impara il gioco delle tre noccioline: {A} muove i gusci sul palchetto e lo spettacolo non ha fine."]
      },
      raptor: {
        ok: ["Sbucano i raptor: {A} sparge noccioline e loro si chinano a sbucciarle, concentratissimi.",
          "{A} lancia una nocciolina oltre il fosso: sei raptor saltano insieme e finiscono di là."],
        perde: ["I raptor si riempiono le guance con le noccioline di {A} e scappano senza dire grazie."],
        ferito: ["I raptor tirano il sacchetto e le bucce: {A} ci scivola sopra e cade di fianco."],
        male: ["I raptor vogliono il bis: {A} vende noccioline dal carretto all'ingresso del giardino, fino al buio."]
      } },
    // ---- 🏚️ Il Rifugio ----
    "Bunker dei Ranger": { tag: "",
      mandria: {
        ok: ["Arriva la mandria: {A} chiude il portellone del bunker e sente appena un tremolio nel tè. ¦ Non ne esce una goccia.",
          "La mandria passa sopra il bunker. Sotto, {A} trova la scorta di biscotti dei ranger e fa merenda."],
        perde: ["La mandria passa e un triceratopo incastra il corno nel bunker di {A}: il portellone non chiude più."],
        ferito: ["Arriva la mandria e il portellone del bunker sbatte di colpo: a {A} fischiano le orecchie come un bollitore."],
        male: ["Un collo lungo si addormenta sul portellone del bunker: sotto, {A} gioca a carte aspettando che si svegli."]
      },
      notte: {
        ok: ["Fuori è buio pieno di versi. {A} chiude il bunker, accende la lucina e dorme come un sasso. ¦ Russando.",
          "Di notte qualcuno bussa al bunker. È un cucciolo: {A} gli fa «buonanotte» dallo spioncino e lui va a nanna."],
        perde: ["Di notte un raptor pigia i tasti del bunker e cambia il codice: {A} esce a fare pipì e non rientra più."],
        ferito: ["Notte nel bunker: la branda dei ranger è lunga la metà. {A} si sveglia con le gambe addormentate."],
        male: ["È notte e il portellone del bunker si inceppa: {A} resta là sotto con trenta scatole di fagioli."]
      } },
    "Sala Controllo": { tag: "",
      mandria: {
        ok: ["Arriva la mandria: in Sala Controllo {A} preme «apri» su un recinto vuoto e loro ci entrano in fila. ¦ Richiusi.",
          "Triceratopi sugli schermi: {A} accende gli irrigatori del viale opposto e tutti corrono a fare la doccia."],
        perde: ["La mandria strappa i cavi: la Sala Controllo diventa buia e fumante, e {A} esce tastando i muri."],
        ferito: ["Passa la mandria, in Sala Controllo saltano le scintille: {A} esce coi capelli dritti come una spazzola."],
        male: ["La mandria fa scattare l'allarme: le porte blindate si sigillano e {A} resta dentro con le merendine."]
      },
      notte: {
        ok: ["Versi nel buio: {A} guarda dalle telecamere della Sala Controllo e scopre che il «mostro» è una rana. ¦ Buonanotte.",
          "Fa notte: in Sala Controllo {A} dorme sulla poltrona del capo, con dodici schermi di dinosauri che russano."],
        perde: ["Un raptor notturno rosicchia tutti i cavi: la Sala Controllo resta spalancata e {A} cambia rifugio."],
        ferito: ["In Sala Controllo gli schermi restano accesi tutta notte: {A} si ritrova gli occhi a quadretti."],
        male: ["Di notte {A} preme il tasto rosso per spegnere la luce: era il blocco totale. Si esce lunedì."]
      } },
    "Grotta con l'Ingresso Stretto": { tag: "",
      mandria: {
        ok: ["Trema la terra: {A} si infila di taglio nella grotta. I triceratopi ci provano, ma non passa neanche il muso.",
          "La mandria corre fuori, {A} guarda dalla fessura della grotta e conta i dinosauri che passano. Sono 212."],
        perde: ["Un triceratopo di corsa urta la grotta, un masso tappa l'ingresso: {A} deve cercarsi un altro riparo."],
        ferito: ["Arriva la mandria e {A} si tuffa nella grotta così di fretta che ci lascia dentro una scarpa."],
        male: ["Arriva la mandria: {A} si infila nella grotta e mangia sei panini. La pancia non ripassa più: si resta lì."]
      },
      notte: {
        ok: ["Fa buio e qualcosa annusa l'ingresso: il naso non entra. {A} gli dà un colpetto di «ciao» e torna a dormire.",
          "Piove a dirotto nella notte, ma la grotta è asciutta: {A} fa le ombre cinesi e i raptor fuori guardano rapiti."],
        perde: ["Di notte un cucciolo di T-Rex decide che la grotta è la sua cuccia e {A} gliela lascia in punta di piedi."],
        ferito: ["Notte in grotta: {A} si sveglia di scatto per un ruggito e batte la testa. Spunta un bernoccolo a uovo."],
        male: ["Nel buio {A} trova in fondo alla grotta un lago così bello che decide di aspettare lì i guardiani."]
      } },
    "Torre di Avvistamento": { tag: "",
      mandria: {
        ok: ["Polvere all'orizzonte: dalla torre {A} la vede con un quarto d'ora di anticipo e fa pure merenda.",
          "La mandria passa sotto la torre: un collo lungo si affaccia in cima e {A} gli presta il binocolo."],
        perde: ["Un triceratopo si gratta su una gamba della torre: scricchiola, si piega, e {A} scende appena in tempo."],
        ferito: ["Per scappare dalla mandria {A} si arrampica sulla torre tutto d'un fiato: le braccia restano molli."],
        male: ["La mandria si porta via la scala della torre: {A} resta in cima. ¦ Si vede pure il parcheggio."]
      },
      notte: {
        ok: ["Notte: in cima alla torre non arriva nessun muso, e {A} dorme con la luna a portata di mano.",
          "Occhi nel buio: dalla torre {A} punta il binocolo. È un T-Rex che conta le pecore, e crolla a sette."],
        perde: ["A mezzanotte uno pterodattilo sceglie la torre come casa e spinge fuori {A}, con tutto il cuscino."],
        ferito: ["In cima alla torre tira un vento matto e {A} scende con la voce di un fischietto."],
        male: ["Nel buio la botola della torre si chiude a scatto: {A} resta lassù ad aspettare l'elicottero."]
      } },
    "Casa sull'Albero": { tag: "",
      mandria: {
        ok: ["La mandria arriva a valanga: {A} sale sulla casa sull'albero e si tira dietro la scala. Passano sotto.",
          "Polvere ovunque: dalla casa sull'albero {A} saluta i colli lunghi di passaggio e uno ricambia con una leccata."],
        perde: ["I triceratopi usano il tronco per grattarsi la schiena: la casa sull'albero viene giù, {A} salta nel fieno."],
        ferito: ["Passa la mandria, l'albero balla: nella casa lassù {A} si prende un mal di mare da crociera."],
        male: ["La mandria si porta via la scala della casa sull'albero: {A} resta lassù, con una vista magnifica."]
      },
      notte: {
        ok: ["Notte piena di versi: nella casa sull'albero {A} dorme in alto, mentre sotto i raptor girano a vuoto.",
          "È buio. {A} si affaccia dalla casa sull'albero e scopre che uno pterodattilo fa la guardia sul tetto. ¦ Gratis."],
        perde: ["Di notte un collo lungo si mangia il tetto della casa sull'albero: {A} scende a cercare un altro letto."],
        ferito: ["Nella casa sull'albero {A} dorme tra le zanzare: al mattino ha il naso come un peperone."],
        male: ["Nel buio {A} trova nella casa sull'albero un nido di uova che si schiudono. Ora fa da babysitter, lassù."]
      } },
    "Laboratorio Sotterraneo": { tag: "",
      mandria: {
        ok: ["La terra trema: {A} chiude il portellone d'acciaio del laboratorio e la mandria ci galoppa sopra.",
          "Sopra galoppano in cento. Sotto, nel laboratorio, {A} si mette un camice e mescola succhi colorati."],
        perde: ["Il peso della mandria sfonda il soffitto: il laboratorio si riempie di terra e {A} esce dal montacarichi."],
        ferito: ["Fuggendo giù nel laboratorio {A} inciampa in un secchio di gelatina verde: resta un piede fluorescente."],
        male: ["La mandria parcheggia sopra la botola: {A} resta nel laboratorio a contare provette."]
      },
      notte: {
        ok: ["Fuori è pieno di ruggiti, ma nel laboratorio non entrano: {A} dorme al calduccio dell'incubatrice.",
          "Notte sottoterra: {A} trova il distributore degli scienziati e cena a cioccolatini in santa pace."],
        perde: ["Si schiudono venti uova al buio: i piccoli si prendono il laboratorio e {A} cede il posto."],
        ferito: ["Nel buio del laboratorio {A} si lava i denti con una pomata misteriosa: ora ha il sorriso blu."],
        male: ["La porta del laboratorio chiede la password di notte: {A} prova «dinosauro» fino a domani. ¦ Sbagliata."]
      } },
    "Hotel del Parco": { tag: "r",
      mandria: {
        ok: ["La mandria corre in piazza: {A} infila la porta girevole dell'hotel. Un triceratopo gira tre volte ed esce.",
          "Arriva il branco: {A} si rifugia nella hall dell'hotel e si accomoda al buffet, ancora tutto apparecchiato."],
        perde: ["La mandria travolge l'hotel: {A} esce in accappatoio mentre il tetto crolla nella piscina."],
        ferito: ["Fuggendo dalla mandria, {A} scivola sul pavimento lucido dell'hotel: ora cammina come un pinguino."],
        male: ["La mandria blocca ogni uscita dell'hotel. {A} resta nella suite con l'idromassaggio. ¦ Che disgrazia."]
      },
      notte: {
        ok: ["Notte di ruggiti: {A} appende «non disturbare» alla suite dell'hotel e i raptor rispettano il cartello.",
          "Nella notte piovosa {A} dorme all'hotel tra quattro cuscini e al mattino ruba due saponette."],
        perde: ["Di notte un collo lungo infila la testa nella finestra dell'hotel e ruba il letto a {A}, col materasso."],
        ferito: ["In hotel l'aria condizionata si blocca sul gelo: {A} esce al mattino con la voce di una papera."],
        male: ["La sera {A} si addormenta in hotel così bene che si sveglia alle tre del pomeriggio. L'ultimo bus è partito."]
      } },
    "Caveau della Biglietteria": { tag: "",
      mandria: {
        ok: ["La mandria carica la biglietteria: {A} tira la porta del caveau, spessa un metro, e non sente una zampa.",
          "Arrivano di corsa: {A} dallo spioncino del caveau lancia monete, e i triceratopi le rincorrono luccicanti."],
        perde: ["Un triceratopo usa il caveau come palla: rotola giù nel lago e {A} esce appena in tempo."],
        ferito: ["Nel caveau il passaggio della mandria fa cadere i sacchi di monetine sull'alluce di {A}."],
        male: ["La porta a tempo del caveau scatta: si riapre domattina, e {A} intanto fa torri di monete."]
      },
      notte: {
        ok: ["Nel caveau {A} dorme su un sacco di biglietti: con quel muro non si sente nemmeno un ruggito.",
          "Un raptor gira la rotella del caveau: {A} da dentro fa «clic clac» finché quello si arrende."],
        perde: ["Un T-Rex si porta via il caveau come una scatola di biscotti: {A} scivola fuori e lo saluta."],
        ferito: ["{A} passa la notte sui rotoli di monete: schiena a pois."],
        male: ["La chiave del caveau si spezza nella serratura: {A} resta dentro a contare monete fino al fabbro."]
      } },
    "Container d'Acciaio": { tag: "r",
      mandria: {
        ok: ["La mandria carica: {A} si chiude nel container. Tre BONG, e i triceratopi col mal di testa se ne vanno.",
          "Arrivano di corsa: il container d'acciaio non si sposta di un dito. Dentro {A} batte il ritmo sulle pareti."],
        perde: ["La mandria spinge il container d'acciaio fino al burrone: {A} salta giù in tempo, il container no."],
        ferito: ["La mandria urta il container e dentro suona come una campana: a {A} la testa fa DON per un'ora."],
        male: ["Un triceratopo appoggia il sedere sul portellone del container: {A} non esce più, ma ci sta al fresco."]
      },
      notte: {
        ok: ["Calata la notte, {A} si barrica nel container d'acciaio. I raptor bussano, nessuno apre, e rinunciano.",
          "Fuori piove e ringhia: nel container {A} trova una cassa di peluche del parco e ci fa un materasso."],
        perde: ["Di notte uno stegosauro scambia il container per un divano: {A} sguscia fuori prima che si schiacci."],
        ferito: ["Notte nel container: piove sul metallo senza sosta. {A} esce con un tic all'occhio a tempo di goccia."],
        male: ["Di notte il container scivola in discesa con {A} dentro e finisce in mezzo a uno stagno: si aspetta lì."]
      } },
    "Museo dei Fossili": { tag: "",
      mandria: {
        ok: ["La mandria entra nel museo, vede lo scheletro del bisnonno e si ferma in silenzio: {A} esce dal retro.",
          "Arriva il branco: nel museo {A} si mette in posa tra le ossa e passa per un reperto. ¦ Raro."],
        perde: ["Un triceratopo urta lo scheletro gigante: crolla a domino tutto il museo e {A} esce tra le costole."],
        ferito: ["Schivando la mandria tra le vetrine, {A} infila il piede in un teschio finto: ora cammina facendo toc."],
        male: ["La mandria contempla il museo per ore: {A} resta lì a leggere tutte le targhette."]
      },
      notte: {
        ok: ["Versi fuori: {A} fa ombre enormi con lo scheletro del T-Rex e i raptor, spaventati, se ne vanno.",
          "Notte al museo: {A} dorme nel nido fossile, tra uova di pietra che non si schiudono."],
        perde: ["Arriva un cucciolo a fare scorta di ossa giganti: il museo cade a pezzi, {A} trasloca."],
        ferito: ["Il cuscino di {A} è una zanna fossile: la testa resta piegata di lato per un bel po'."],
        male: ["La saracinesca del museo si blocca: {A} resta tra le ossa a chiacchierare con lo scheletro."]
      } },
    "Clinica dei Dinosauri": { tag: "",
      mandria: {
        ok: ["Arriva la mandria: {A} si affaccia dalla clinica gridando «chi fa la puntura?» e fanno tutti dietrofront.",
          "La mandria passa: nella clinica {A} si sdraia sul lettino da collo lungo e si gode lo spettacolo."],
        perde: ["Un triceratopo con mal di pancia entra di prepotenza: occupa tutta la clinica e {A} gliela lascia."],
        ferito: ["In clinica la mandria fa tremare le mensole: {A} si ritrova con un cerotto da dinosauro in faccia."],
        male: ["La mandria si mette in fila per la visita: {A} non esce più, deve dare i cerotti a tutti."]
      },
      notte: {
        ok: ["Fa buio: {A} si stende sul materassino riscaldato per le uova e dorme come nel letto di casa.",
          "Un T-Rex ringhia alla porta della clinica: {A} agita un termometro lungo un metro, e lui scappa."],
        perde: ["Un T-Rex col raffreddore starnutisce: la clinica vola via come un palloncino e {A} la saluta dal prato."],
        ferito: ["{A} dorme accanto alle vitamine per dinosauri e si alza saltellando come una cavalletta."],
        male: ["Nella notte la clinica si mette in quarantena da sola: {A} ci resta una settimana, con la gelatina."]
      } },
    "Faro sul Lago": { tag: "r",
      mandria: {
        ok: ["La mandria scende al lago: {A} sale nel faro e fa i cerchi con la luce. Loro la seguono dall'altra parte.",
          "La mandria avanza: {A} dalla cima del faro suona la sirena e tutti fanno dietrofront."],
        perde: ["Un collo lungo si gratta contro il faro finché si piega: {A} fa un tuffo nel lago e nuota a riva."],
        ferito: ["Fuggendo dalla mandria, {A} sale tutti i 190 scalini del faro: le gambe tremano come budini."],
        male: ["La mandria si sdraia tutta intorno al faro: {A} resta in cima, con il lago e un binocolo."]
      },
      notte: {
        ok: ["Fa notte e compaiono occhi: {A} accende il faro. I dinosauri, abbagliati, vanno a dormire dall'altra riva.",
          "Nel buio il faro gira e {A} dorme a meraviglia. Giù un dinosauro del lago applaude a ogni giro."],
        perde: ["Di notte mille insetti fanno scoppiare la lampada del faro: {A} scende al buio a cercare altro."],
        ferito: ["La luce del faro gira tutta la notte: {A} chiude gli occhi e vede ancora lampi a intermittenza."],
        male: ["Di notte {A} scende a controllare il lago, il livello sale e il faro diventa un'isoletta."]
      } },
    "Isolotto in Mezzo al Lago": { tag: "",
      mandria: {
        ok: ["La mandria si ferma a riva: {A} saluta dall'isolotto: le loro zampe non ci arrivano. Ciao ciao.",
          "Arrivano di corsa: dall'isolotto {A} lancia sassi piatti nell'acqua e i triceratopi stanno a contare i salti."],
        perde: ["Un branco di colli lunghi attraversa il lago e fa un'onda: l'isolotto sparisce, {A} nuota a riva."],
        ferito: ["Raggiungendo l'isolotto a nuoto, {A} si ritrova una ninfea in testa e una rana nella tasca."],
        male: ["La mandria si porta via la barchetta dell'isolotto: {A} resta lì con il lago a 360 gradi."]
      },
      notte: {
        ok: ["Notte: sull'isolotto {A} accende un fuocherello, e i dinosauri, che odiano bagnarsi, restano a riva.",
          "Occhi nel buio di là dall'acqua: {A} sul suo isolotto dorme beatamente, tanto non sanno nuotare."],
        perde: ["L'isolotto, di notte, apre un occhio: era un dinosauro a mollo, che nuota via. {A} va a riva."],
        ferito: ["Zanzare in festa sull'isolotto: {A} ha un orecchio grosso come una ciabatta."],
        male: ["Il lago sale nella notte e la riva è lontana: {A} aspetta la barca dei guardiani giocando coi pesci."]
      } },
    "Vecchio Aereo Precipitato": { tag: "",
      mandria: {
        ok: ["La mandria corre verso {A}, che si rintana nella carlinga del vecchio aereo: passano sotto le ali.",
          "Arrivano i triceratopi: {A} si siede al posto del pilota e fa «brum brum» nel microfono. Loro si scansano."],
        perde: ["Un triceratopo di corsa spezza in due il vecchio aereo: {A} scende dall'uscita di emergenza."],
        ferito: ["Nel vecchio aereo, {A} si allaccia la cintura per la mandria: non si slaccia più. Cammina col sedile."],
        male: ["La mandria spinge il vecchio aereo nel fango fino ai finestrini: {A} aspetta sull'ala i soccorsi."]
      },
      notte: {
        ok: ["Di notte {A} reclina il sedile del vecchio aereo, mette la mascherina e dorme in prima classe.",
          "Versi nella giungla: nell'aereo precipitato {A} scopre le noccioline del carrello. ¦ Scadute? Pazienza."],
        perde: ["Di notte uno pterodattilo fa il nido nel vecchio aereo: {A} trova uova sul sedile e trasloca."],
        ferito: ["Sul vecchio aereo {A} dorme tra due poltrone rotte: si sveglia con la schiena a fisarmonica."],
        male: ["Nel buio una leva dell'aereo gonfia lo scivolo, che lancia {A} in cima a un albero. Si resta lì."]
      } },
    "Diga di Cemento": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} è in cima alla diga, dove le zampe non salgono. Loro passano sotto, contenti.",
          "Branco in arrivo: {A} apre un rubinetto della diga e una fontana gigante li fa correre altrove."],
        perde: ["La mandria dà una culata alla diga: si apre una crepa, l'acqua allaga tutto e {A} scende di corsa."],
        ferito: ["Sulla diga, mentre passa la mandria, uno spruzzo gelato colpisce {A}: pantaloni inzuppati."],
        male: ["La mandria occupa le due estremità della diga: {A} resta nel mezzo, con un panorama da cartolina."]
      },
      notte: {
        ok: ["Buio e versi: nella stanzetta della diga {A} chiude la porta di ferro e l'acqua fa da ninna nanna.",
          "Un raptor cammina sulla diga: {A} accende i riflettori e quello si ripara gli occhi e torna indietro."],
        perde: ["Al buio i dinocastori rosicchiano la diga: la stanzetta si allaga e {A} se ne va col salvagente."],
        ferito: ["Col rumore della cascata {A} deve fare la pipì ogni cinque minuti, tutta la notte."],
        male: ["La diga di notte apre le paratoie: il sentiero finisce sott'acqua e {A} resta lì a contare spruzzi."]
      } },
    "Stazione della Monorotaia": { tag: "",
      mandria: {
        ok: ["La mandria arriva a tutta velocità: {A} sale sulla banchina alta della stazione. Passano sotto i piedi.",
          "Arrivano i dinosauri col becco: {A} suona il gong della stazione e annuncia «binario chiuso». Si fermano."],
        perde: ["La mandria abbatte i pilastri: la stazione si piega come una sdraio e {A} scivola giù fino all'erba."],
        ferito: ["Per schivare la mandria {A} infila il tornello della stazione: ne esce con la sbarra stampata sulla pancia."],
        male: ["La mandria porta via la scala della stazione: {A} aspetta un treno che passa lunedì."]
      },
      notte: {
        ok: ["Cala la notte: {A} chiude i cancelli della stazione e si fa un letto sulla panchina riscaldata.",
          "Occhi nel buio: {A} annuncia «allontanarsi dalla linea gialla» all'altoparlante e i raptor obbediscono."],
        perde: ["Di notte i raptor fanno della stazione un luna park, con file ai tornelli: {A} cede il posto e se ne va."],
        ferito: ["L'altoparlante della stazione grida gli orari tutta notte: {A} si sveglia con un tic all'orecchio."],
        male: ["Di notte {A} sale sul vagoncino per dormire: quello parte e si ferma in mezzo al lago, su un pilone."]
      } },
    "Voliera Vuota": { tag: "",
      mandria: {
        ok: ["La mandria carica: {A} si chiude nella voliera e le sbarre altissime li fanno girare al largo.",
          "Triceratopi in corsa: {A} dalla voliera strilla come un'aquila gigante e loro fanno inversione."],
        perde: ["La mandria passa sulla voliera come sul prato: resta un groviglio di rete e {A} esce da un buco."],
        ferito: ["Nella voliera, per scansare le zampe, {A} si siede in una ciotola di semi: ne esce col becchime nelle tasche."],
        male: ["Un triceratopo si appoggia al cancello della voliera: {A} resta dentro, a cinguettare ai guardiani."]
      },
      notte: {
        ok: ["Fa notte: nella voliera {A} trova un nido grande come un letto matrimoniale e ci si arrotola.",
          "Versi fuori: nella voliera {A} scuote una campanella per pappagalli e i raptor scappano offesi."],
        perde: ["Rientrano gli pterodattili, padroni di casa: {A} restituisce la voliera e saluta."],
        ferito: ["Sul mucchio di piume della voliera, a {A} ne resta una sul naso che non si stacca."],
        male: ["Il vento sbatte il cancello della voliera: si chiude, e {A} resta dentro a fare colazione coi semi."]
      } },
    "Fortino di Tronchi": { tag: "",
      mandria: {
        ok: ["La mandria avanza: {A} chiude il portone del fortino di tronchi, e le punte li fanno girare al largo.",
          "Arrivano i triceratopi: {A} li guarda dalla torretta del fortino e sventola una bandierina. Vanno oltre."],
        perde: ["Un triceratopo sfila un tronco dal fortino come a Shanghai: crolla tutto e {A} ne esce tra le assi."],
        ferito: ["Spiando la mandria dal fortino di tronchi, {A} si riempie le mani di schegge. ¦ Sembra un riccio."],
        male: ["La mandria fa la siesta contro il portone del fortino: {A} non esce e gioca a tris sui tronchi. ¦ Vince sempre."]
      },
      notte: {
        ok: ["Cala il buio: {A} accende le torce sul fortino di tronchi e i raptor girano alla larga, offesi.",
          "Notte di versi: {A} fa la guardia al fortino battendo due pentole, e i raptor scappano tappandosi le orecchie."],
        perde: ["Di notte un cucciolo di T-Rex rosicchia il portone: {A} si sveglia in mezzo a una staccionata."],
        ferito: ["Sul pavimento del fortino {A} dorme su un formicaio: al mattino gratta, balla e gratta."],
        male: ["Di notte il chiavistello del fortino si incastra: {A} resta dentro con le noccioline e ci sta benone."]
      } },
    "Cabina della Funivia": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} sale in cabina, la funivia sale piano e sotto restano solo schiene e corna.",
          "Passa il branco: dalla cabina della funivia {A} butta giù il volantino del parco e loro si fermano a leggerlo."],
        perde: ["Un collo lungo aggancia il cavo col muso: la cabina di {A} rotola sul prato e si sfascia."],
        ferito: ["Mentre la mandria fa oscillare la funivia, {A} sente lo stomaco andare su e giù per un'ora."],
        male: ["La mandria abbatte il pilone: la cabina resta appesa a metà, con {A} che saluta le nuvole."]
      },
      notte: {
        ok: ["Buio sotto: la cabina è a trenta metri, i musi non arrivano e {A} dorme dondolando piano.",
          "Notte di occhi: dall'alto {A} conta dodici coppie di occhietti, sbadiglia al tredicesimo e dorme."],
        perde: ["Di notte uno pterodattilo becca il gancio: la cabina di {A} scivola fino al prato e si sfascia."],
        ferito: ["Tutta la notte di dondolio in cabina: {A} scende camminando da marinaio."],
        male: ["La funivia si ferma a metà per la notte: {A} aspetta lassù il turno delle nove."]
      } },
    "Osservatorio Astronomico": { tag: "",
      mandria: {
        ok: ["La mandria sale la collina: {A} chiude la cupola dell'osservatorio e li guarda sfilare col telescopio.",
          "Arrivano i colli lunghi: {A} apre la cupola e uno infila la testa a guardare le stelle. ¦ Appassionato."],
        perde: ["La mandria urta la cupola dell'osservatorio, che rotola giù per la collina: {A} si salva a piedi."],
        ferito: ["Per vedere la mandria nel telescopio {A} si schiaccia l'occhio: resta un cerchio nero da panda."],
        male: ["La mandria si accampa sotto la collina: per {A} la fuga finisce tra il telescopio e i pianeti."]
      },
      notte: {
        ok: ["Nella notte {A} apre la cupola dell'osservatorio, conta le stelle cadenti e si addormenta al decimo desiderio.",
          "Occhi che brillano fuori: {A} li guarda nel telescopio. Sono lucciole. Si va a letto."],
        perde: ["Di notte un fulmine centra la cupola dell'osservatorio, che resta un colabrodo: {A} se ne va."],
        ferito: ["Notte all'osservatorio: {A} dorme sulla sedia girevole e si sveglia con la testa che gira ancora."],
        male: ["La porta dell'osservatorio si blocca: {A} resta a guardare Saturno finché torna l'astronomo."]
      } },
    "Magazzino dei Mangimi": { tag: "",
      mandria: {
        ok: ["La mandria arriva affamata: {A} apre il portellone e rotolano fuori balle di fieno. Pranzo, e niente corsa.",
          "Passa il branco: {A} si arrampica sulla montagna di sacchi di mangime e li guarda masticare di sotto."],
        perde: ["La mandria fiuta il fieno e si mangia il magazzino intero, porte comprese. {A} esce con un sacchetto."],
        ferito: ["Nel magazzino il passaggio della mandria fa cadere un sacco di farina: {A} sembra un fantasma."],
        male: ["La mandria si accampa a mangiare sulla porta del magazzino: {A} resta lì finché non finiscono i sacchi."]
      },
      notte: {
        ok: ["Fa notte: {A} si fa un letto di fieno nel magazzino, profumato e morbidissimo. Sogna la campagna.",
          "Un raptor gratta alla porta: {A} gli lancia una carota, lui fa la faccia schifata e va via."],
        perde: ["Uno stegosauro fa lo spuntino di mezzanotte: il magazzino di {A} finisce nella sua pancia."],
        ferito: ["Il fieno fa il solletico: a {A} partono starnuti a mitraglia."],
        male: ["La porta del magazzino si incastra sotto i sacchi crollati: {A} fa colazione a crocchette."]
      } },
    "Serra Tropicale": { tag: "",
      mandria: {
        ok: ["La mandria passa: {A} si mimetizza tra le banane della serra e un triceratopo prende solo un casco.",
          "Arriva il branco: nella serra {A} apre gli irrigatori. I dinosauri, fradici, cambiano strada."],
        perde: ["La mandria ha voglia di palme: sfonda la serra e la spazza via, {A} esce con una banana."],
        ferito: ["Nascondendosi dalla mandria nella serra, {A} abbraccia un cactus. ¦ Non era un cuscino."],
        male: ["La mandria si ferma a brucare davanti alla porta della serra: {A} resta fra le orchidee."]
      },
      notte: {
        ok: ["Notte fresca: nella serra {A} dorme sulle foglie giganti, mentre la pianta carnivora mangia le zanzare.",
          "Cala il buio e nella serra le lucciole fanno da lampadine: {A} legge le etichette e dorme beatamente."],
        perde: ["Di notte uno stegosauro cena dentro la serra: {A} gli lascia il posto e va a cercare un altro tetto."],
        ferito: ["Nella serra caldissima {A} passa la notte sudando: al mattino ha la pelle di un lampone lessato."],
        male: ["Di notte le porte automatiche della serra si bloccano: {A} fa colazione a banane per una settimana."]
      } },
    "Teatro dello Spettacolo": { tag: "r",
      mandria: {
        ok: ["La mandria arriva: {A} alza il sipario e parte la musica dello spettacolo. Loro si accomodano in platea.",
          "Branco in corsa: sul palco {A} fa un inchino, i triceratopi si fermano ad applaudire con le zampe."],
        perde: ["La mandria sfonda il sipario per chiedere il bis: crolla tutto il palco e {A} esce dalle quinte."],
        ferito: ["Scappando tra le quinte, {A} si infila nel costume da pulcino: la cerniera non scende più."],
        male: ["La mandria resta in platea e non va via: {A} continua a recitare. ¦ Repliche tutti i giorni."]
      },
      notte: {
        ok: ["Notte di versi: {A} dorme nella buca del suggeritore, e i raptor cercano sul palco senza fortuna.",
          "Occhi al buio: {A} accende un riflettore e fa una voce grossa dal microfono. I raptor scappano."],
        perde: ["Un cucciolo di T-Rex si appende al sipario, tira giù tutto il teatro e {A} trasloca."],
        ferito: ["{A} dorme sul cavallo di scena del teatro e scende a gambe larghe, come dopo un rodeo."],
        male: ["Il teatro si chiude a chiave con il custode: {A} passa la notte nel baule dei costumi. Comodo."]
      } },
    "Baita del Guardiacaccia": { tag: "",
      mandria: {
        ok: ["Passa la mandria: {A} chiude le persiane della baita e tira fuori la polenta del guardiacaccia.",
          "Arrivano di corsa: {A} appende fuori dalla baita il campanaccio del guardiacaccia e loro girano alla larga."],
        perde: ["Un triceratopo entra dalla porta della baita ed esce dal retro: {A} resta con due pareti e il camino."],
        ferito: ["Mentre passa la mandria, nella baita a {A} cade in testa il corno da caccia: spunta un bernoccolo."],
        male: ["La mandria blocca la porta della baita: {A} resta davanti al camino a leggere riviste del 1987."]
      },
      notte: {
        ok: ["Buio pesto e passi: nella baita {A} accende il camino e il T-Rex si siede fuori a scaldarsi la schiena.",
          "Notte di pioggia: nella baita del guardiacaccia {A} trova il suo pigiama a righe e dorme beatamente."],
        perde: ["Di notte un cucciolo di collo lungo tira il camino della baita: {A} esce un attimo prima del crollo."],
        ferito: ["Nella baita {A} si infila sotto la lana grezza del guardiacaccia: al mattino si gratta dal collo ai piedi."],
        male: ["La notte il vento chiude la baita col chiavistello da fuori: {A} resta con la polenta e il camino."]
      } },
    "Acquario del Parco": { tag: "",
      mandria: {
        ok: ["La mandria passa: nel tunnel di vetro dell'acquario {A} li guarda sfilare fuori con i pesci intorno.",
          "Arriva il branco: {A} si nasconde tra le vasche e loro, vedendo lo squalo di plastica, girano alla larga."],
        perde: ["Un triceratopo si fa un tuffo nella vasca grande: l'acquario si allaga tutto e {A} esce con le pinne."],
        ferito: ["Nell'acquario, mentre passa la mandria, un polpo offeso spruzza {A}: faccia blu inchiostro."],
        male: ["La mandria blocca le porte dell'acquario: {A} resta a fare compagnia ai pesci palla."]
      },
      notte: {
        ok: ["Fa notte: {A} dorme davanti alle meduse luminose, la lucina più bella del parco.",
          "Un raptor annusa l'acquario: dietro {A} spunta un pesce enorme a bocca aperta e quello scappa."],
        perde: ["Un collo lungo assetato si beve l'acqua delle vasche e sfonda il vetro: {A} va altrove, a piedi."],
        ferito: ["{A} dorme accanto ai granchi e uno si affeziona al suo naso. ¦ Con la chela."],
        male: ["La porta dell'acquario si sigilla per le pompe: {A} resta tra i pesci fino al turno dei guardiani."]
      } },
    "Galleria della Ferrovia": { tag: "r",
      mandria: {
        ok: ["La mandria arriva: {A} entra nella galleria e urla. L'eco li convince che dentro c'è un mostro.",
          "Tremano i sassi: nella galleria della ferrovia {A} si mette in una nicchia e li vede sfilare in fila."],
        perde: ["La mandria corre sopra la galleria e crolla il soffitto: {A} esce e l'ingresso resta una montagnola."],
        ferito: ["In galleria {A} scappa dalla mandria inciampando nelle traversine: ora cammina a passettini."],
        male: ["La mandria chiude i due lati della galleria: {A} fa amicizia con un pipistrello e aspetta domani."]
      },
      notte: {
        ok: ["Fa notte: nella galleria {A} accende un fiammifero, l'ombra diventa enorme e i raptor scappano.",
          "È buio: {A} dorme nella galleria su un vecchio vagoncino. I versi fuori sembrano una ninna nanna."],
        perde: ["Di notte la galleria si allaga fino al soffitto: {A} esce a nuoto e il riparo resta ai pesci."],
        ferito: ["Nella galleria gocciola tutta la notte sul naso di {A}: al mattino starnuta a ripetizione."],
        male: ["Nel buio della galleria {A} prende la direzione sbagliata e sbuca in un recinto: meglio aspettare lì."]
      } },
    "Palafitta sulla Laguna": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} è sulla palafitta e tira su la passerella. Loro restano a guardare dalla riva.",
          "Branco al galoppo: sulla palafitta {A} si siede coi piedi a penzoloni e li vede sfangare nel pantano."],
        perde: ["Un triceratopo pesante prova la passerella: crollano i pali, la palafitta affonda e {A} nuota a riva."],
        ferito: ["Sulla palafitta, al passaggio della mandria, {A} vola in acqua: esce con le alghe in testa."],
        male: ["La mandria abbatte la passerella: {A} resta sulla palafitta a pescare calzini nella laguna."]
      },
      notte: {
        ok: ["Buio e rane: nella palafitta {A} dorme con la laguna che culla i pali. Nessun muso arriva fin lì.",
          "Occhi sull'acqua: {A} dà un colpo di mestolo al palo e la laguna gracida così forte che scappano tutti."],
        perde: ["Un dinosauro di laguna si gratta sui pali: la palafitta se ne va galleggiando senza {A}."],
        ferito: ["L'umido della laguna gonfia i capelli di {A} come un cespuglio."],
        male: ["La marea notturna porta via la passerella: {A} aspetta la canoa dei soccorsi. ¦ Domani alle dieci."]
      } },
    "Gabbia Antisqualo": { tag: "",
      mandria: {
        ok: ["La mandria travolge tutto: {A} si chiude nella gabbia antisqualo e i triceratopi ci rimbalzano sopra.",
          "Arrivano di corsa: dentro la gabbia antisqualo {A} fa linguacce a tutti, al sicuro dietro le sbarre."],
        perde: ["La mandria calcia la gabbia antisqualo nel burrone: {A} salta fuori un secondo prima."],
        ferito: ["La mandria fa rotolare la gabbia: {A} esce come da una lavatrice e cammina a zig zag."],
        male: ["La mandria incastra la gabbia tra due alberi: {A} dondola là dentro come un pappagallo in salotto."]
      },
      notte: {
        ok: ["Cala la notte: nella gabbia antisqualo {A} dorme e i raptor girano intorno senza trovare la maniglia.",
          "Un muso enorme annusa le sbarre nel buio: {A} gli gratta il naso, e il bestione fa le fusa e se ne va."],
        perde: ["Di notte un collo lungo usa la gabbia di {A} come stuzzicadenti e poi la butta nel lago, vuota."],
        ferito: ["Nella gabbia antisqualo {A} dorme contro le sbarre: al mattino ha le righe stampate sulla faccia."],
        male: ["Di notte la chiave della gabbia cade fuori: {A} resta lì, col lucchetto in piena vista."]
      } },
    "Centrale Elettrica": { tag: "r",
      mandria: {
        ok: ["La mandria arriva: {A} abbassa la leva della centrale e tutti i lampioni si accendono. Loro fanno dietrofront.",
          "Branco in corsa: {A} alza al massimo il ronzio della centrale e i triceratopi, infastiditi, tornano indietro."],
        perde: ["Un corno di triceratopo infilza il quadro elettrico: la centrale va in fumo e {A} se la squaglia."],
        ferito: ["Nella centrale, al passaggio della mandria, {A} tocca un palo: capelli a riccio di mare."],
        male: ["La mandria fa scattare l'allarme e i cancelli si chiudono: {A} resta dentro a contare lampadine."]
      },
      notte: {
        ok: ["Notte: nella centrale {A} dorme vicino al motore caldo, e il ronzio fa da ninna nanna.",
          "Versi nel buio: {A} accende tutto insieme e il parco diventa giorno. I raptor tornano a letto."],
        perde: ["Di notte un cucciolo di collo lungo lecca il quadro: black-out, fumo, e {A} cerca altro."],
        ferito: ["La centrale ronza tutta notte: {A} si mette a parlare ronzando come un frigo."],
        male: ["La centrale va in blocco sicurezza: porte chiuse fino a domani e {A} passa la notte a torcia."]
      } },
    "Rovine del Tempio": { tag: "",
      mandria: {
        ok: ["La mandria carica le rovine: {A} si infila tra due colonne e loro passano da fuori, rispettose.",
          "Arriva il branco: {A} suona un gong antico nelle rovine e i triceratopi si inchinano e tornano indietro."],
        perde: ["La mandria fa strike sulle colonne del tempio: a {A} resta in mano un sassolino di ricordo."],
        ferito: ["Schivando la mandria tra le rovine, {A} preme una pietra: parte un getto di polvere in faccia."],
        male: ["La mandria blocca l'uscita delle rovine: {A} scopre un sotterraneo con statue e aspetta lì."]
      },
      notte: {
        ok: ["Notte di ruggiti: nelle rovine {A} accende un braciere antico e i raptor si fermano ad ammirarlo.",
          "Occhi nel buio tra le colonne: sono le statue del tempio. {A} le saluta e dorme sull'altare di muschio."],
        perde: ["Di notte un T-Rex si sdraia tra le rovine e le schiaccia: {A} salva solo un sasso ricordo."],
        ferito: ["Nelle rovine {A} dorme con la testa su una pietra: al mattino ha il collo storto come un punto di domanda."],
        male: ["Nel buio {A} cade in un vecchio pozzo delle rovine: ci si sta bene, ma per uscire serve il verricello."]
      } },
    "Garage delle Jeep": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} chiude la serranda del garage e da lì sente solo un brontolio lontano.",
          "Branco in corsa: {A} suona il clacson di dieci jeep insieme nel garage, e i triceratopi fanno il giro."],
        perde: ["La mandria passa dentro il garage come al bowling: jeep a gambe all'aria e {A} esce dal retro."],
        ferito: ["Nel garage, mentre passa la mandria, a {A} si rovescia addosso il secchio del grasso."],
        male: ["La mandria accartoccia la serranda, che non si alza più: {A} resta tra le jeep senza chiavi."]
      },
      notte: {
        ok: ["Fa notte: {A} si stende sul sedile di dietro di una jeep nel garage e dorme con il plaid del ranger.",
          "Un raptor curiosa sotto la serranda: {A} fa lampeggiare i fari di una jeep e lui scappa abbagliato."],
        perde: ["Uno stegosauro insonne entra nel garage: occupa tutto il posto e {A} dorme altrove."],
        ferito: ["Sulle gomme accatastate {A} si prende il battistrada stampato sulla guancia."],
        male: ["Il telecomando del garage si scarica: la serranda resta giù e {A} fa la notte e la mattina lì."]
      } },
    "Rifugio di Montagna": { tag: "",
      mandria: {
        ok: ["La mandria corre a valle: dal rifugio di montagna {A} la guarda con una cioccolata calda in mano.",
          "Arriva il branco: {A} chiude il rifugio e suona il corno alpino. I dinosauri, commossi, cambiano sentiero."],
        perde: ["La mandria spinge il rifugio giù come una slitta: {A} salta nella neve e la slitta finisce a valle."],
        ferito: ["Per correre al rifugio prima della mandria, {A} fa la salita a mille: ha le gambe di gelatina."],
        male: ["La mandria fa merenda davanti alla porta del rifugio: {A} si gode la montagna e aspetta l'elicottero."]
      },
      notte: {
        ok: ["Fuori nevica e ringhia: nel rifugio {A} beve il brodo e scrive sul libro degli ospiti «ottimo».",
          "Notte di passi: {A} accende la stufa del rifugio, arriva un cucciolo caldo e fa da cuscino."],
        perde: ["Di notte uno pterodattilo solleva il tetto del rifugio come un cappello: {A} deve sloggiare."],
        ferito: ["Nel letto a castello del rifugio {A} scatta su a un ruggito: bernoccolo contro il soffitto."],
        male: ["La notte nevica tanto che la porta del rifugio non si apre più: {A} aspetta con la fonduta."]
      } },
    "Sommergibile in Secca": { tag: "r",
      mandria: {
        ok: ["Arriva la mandria: {A} chiude il boccaporto del sommergibile e la guarda dal periscopio. ¦ In secca, al sicuro.",
          "Carica di triceratopi: {A} fa suonare il sonar, PING! Loro cercano chi chiama e vanno da un'altra parte."],
        perde: ["I triceratopi spingono il sommergibile fino al fiume: finalmente galleggia, e se ne va senza {A}."],
        ferito: ["Passa la mandria, il sommergibile rolla: {A} scende con il mal di mare senza aver visto il mare."],
        male: ["Un collo lungo si sdraia sul boccaporto del sommergibile: {A} resta sotto a giocare a battaglia navale."]
      },
      notte: {
        ok: ["Cala la notte: {A} dorme nella cuccetta del capitano e dall'oblò si vedono solo lucciole.",
          "Lucine sulla riva: {A} alza il periscopio, li conta e tira il lenzuolo fino al mento. ¦ Missione finita."],
        perde: ["Di notte piove, il sommergibile in secca si stacca dal fango e parte sul fiume: {A} salta a riva."],
        ferito: ["Ruggito in piena notte: {A} scatta in piedi nel sommergibile e il tubo basso lascia un bel bozzo."],
        male: ["Alle due la ruota del boccaporto si incastra: {A} resta nel sommergibile con le scatolette di tonno."]
      } },
    "Castello Medievale delle Feste": { tag: "",
      mandria: {
        ok: ["Trema il prato: {A} sale sulla torre del castello con la corona di carta. La mandria sfila come in parata.",
          "Arriva il branco: {A} chiude il portone del castello e si siede sul trono con un vassoio di patatine."],
        perde: ["La mandria prende il castello per una torta di compleanno: lo travolge e {A} esce tra i palloncini."],
        ferito: ["Corna in vista: {A} si infila in un'armatura del castello e la visiera, chiudendosi, pizzica il naso."],
        male: ["La mandria si accampa davanti al portone del castello: {A} resta dentro a finire tutte le torte."]
      },
      notte: {
        ok: ["Notte di versi: {A} dorme nel lettone a baldacchino del castello, con le tende tirate. ¦ Maestà.",
          "Ruggiti al buio: {A} mette un'armatura alla finestra con la torcia dietro. I raptor salutano e vanno."],
        perde: ["Un T-Rex, di notte, scambia la torre del castello per uno stuzzichino: {A} scende e cerca un'altra reggia."],
        ferito: ["Nel buio {A} dorme sul tavolo del banchetto: al mattino ha il collo storto e la glassa sul naso."],
        male: ["Nel sonno il chiavistello del portone scatta: {A} resta nel castello, col banchetto apparecchiato."]
      } },
    "Silo del Grano": { tag: "",
      mandria: {
        ok: ["Trema il campo: {A} apre il rubinetto del silo e sul viale scende una collina di grano. Spuntino!",
          "Branco al galoppo: {A} sale dalla scala del silo, alto come un palazzo, e sventola una spiga. ¦ Ciao."],
        perde: ["La mandria dà una culata al silo, che si apre: una cascata di grano, loro felici e {A} scivola via."],
        ferito: ["Nel silo, al passaggio della mandria, {A} affonda nel grano: pizzica fin dentro le orecchie."],
        male: ["La mandria si siede a mangiare il grano che cola dal silo: {A} resta in cima finché non lo finiscono."]
      },
      notte: {
        ok: ["Cala la notte: {A} dorme nel silo, sul grano caldo di sole, come su una spiaggia.",
          "Fruscii fuori dal silo: {A} fa «uuuu» dentro il silo e il vocione che esce spaventa anche un T-Rex."],
        perde: ["Mille topolini si mangiano il grano e pure le assi: {A} lascia il silo a loro."],
        ferito: ["Nel silo, di notte, {A} respira polvere di grano: al mattino starnuta come un cannone."],
        male: ["La botola del silo si chiude di notte: {A} resta là sopra, a contare chicchi."]
      } },
    "Miniera Abbandonata": { tag: "",
      mandria: {
        ok: ["La mandria scuote la collina: {A} salta sul carrello della miniera e scivola giù al fresco.",
          "Arriva il branco: dal fondo della miniera {A} urla e l'eco fa sembrare che ci sia una folla. Frenata."],
        perde: ["Sotto il peso della mandria l'ingresso della miniera crolla: {A} sbuca dall'altra parte, a mani vuote."],
        ferito: ["Il prato trema: {A} si tuffa nella miniera e ne esce con il naso gonfio e nero di carbone."],
        male: ["La mandria copre l'ingresso della miniera: {A} resta giù a cercare pietre che brillano."]
      },
      notte: {
        ok: ["Fa buio: {A} accende il caschetto da minatore e trova una grotta piena di cristalli. Si dorme tra le stelle.",
          "Versi fuori: nel buio della miniera {A} fa rotolare un secchio vuoto e il frastuono li manda via."],
        perde: ["Un temporale allaga la miniera fino alle travi: {A} risale la scala e la lascia ai rospi."],
        ferito: ["Nel buio {A} sente un verso, scatta in piedi e dà una zuccata alla trave. Il caschetto era per terra."],
        male: ["A notte fonda {A} sale sul carrello per dormire: parte, fa dieci curve e si ferma in fondo. Si aspetta lì."]
      } },
    "Banca del Parco": { tag: "r",
      mandria: {
        ok: ["Ecco il branco: {A} butta dalla finestra della banca banconote del Monopoli. Loro le inseguono.",
          "Corna puntate sull'ingresso: {A} abbassa la serranda blindata e il primo triceratopo ci suona il gong."],
        perde: ["La mandria fa un prelievo tutto suo: sfonda la banca col muso e {A} esce tra le monetine."],
        ferito: ["Arriva il branco: {A} si infila sotto lo sportello e il timbro «PAGATO» picchia sulla fronte."],
        male: ["La mandria si mette in fila allo sportello: {A} resta a contare monete finché chiude la banca."]
      },
      notte: {
        ok: ["Notte: {A} dorme su un divano di velluto della banca, dietro un vetro spesso come un libro.",
          "Occhi alla vetrina: {A} avvia il contasoldi al massimo, che fa TRRRR. I raptor scappano."],
        perde: ["Di notte un raptor gioca col tasto antincendio: la banca si allaga e {A} va a dormire altrove."],
        ferito: ["Nel buio della banca {A} si addormenta sulle monete: al mattino ha il collo rigido come un salvadanaio."],
        male: ["La porta della banca si sigilla fino a lunedì: {A} resta dentro con le caramelle degli sportelli."]
      } },
    "Planetario": { tag: "",
      mandria: {
        ok: ["La mandria si avvicina: {A} accende il planetario e proietta una meteora enorme. Loro scappano a naso in su.",
          "Galoppo in vista: nel planetario {A} si stende in poltrona e la vede sfilare dal vetro, tra Marte e Giove."],
        perde: ["La mandria sfonda la cupola del planetario: pianeti di gommapiuma dappertutto, {A} esce con Saturno."],
        ferito: ["Per la mandria {A} si arrampica sul proiettore, che gira: scende vedendo stelline ovunque."],
        male: ["La mandria resta a fissare la cupola del planetario: {A} deve far girare le stelle fino a nuovo ordine."]
      },
      notte: {
        ok: ["Notte nera fuori: {A} accende il cielo del planetario e dorme sotto duemila stelle, senza una zanzara.",
          "Fa notte: {A} fa partire la voce che presenta Saturno. I raptor, per educazione, si addormentano."],
        perde: ["Di notte un fulmine centra la cupola del planetario: stelle spente, e {A} va a dormire sotto quelle vere."],
        ferito: ["Sulla poltrona reclinata del planetario {A} passa la notte: ora cammina col mento verso il soffitto."],
        male: ["Il planetario si blocca sullo spettacolo completo: porte chiuse, e {A} resta a vederlo sei volte."]
      } },
    "Sotterranei del Castello": { tag: "",
      mandria: {
        ok: ["Triceratopi in cortile: {A} scende nei sotterranei del castello e sente solo il gocciolio. Fresco.",
          "Un tuono di zampe: {A} scuote le catene giù nel sotterraneo. Da sopra pare un fantasma, e loro deviano."],
        perde: ["La mandria calpesta il pavimento del cortile: crolla il sotterraneo, {A} riemerge tra le carote dell'orto."],
        ferito: ["Giù per la scala a chiocciola, mentre passa la mandria, {A} fa venti gradini col sedere."],
        male: ["La mandria si sdraia sulla botola: {A} resta nel sotterraneo tra le botti di succo."]
      },
      notte: {
        ok: ["Fa buio: {A} accende una torcia e scopre nei sotterranei un letto di paglia con cuscino. ¦ Cinque stelle.",
          "Ringhi dal cortile: {A} fa rimbombare un pentolone, e l'eco tra le volte spaventa tutta la giungla."],
        perde: ["Il fossato straripa nei sotterranei: {A} li abbandona ai pesci rossi."],
        ferito: ["{A} dorme nel sotterraneo tra le ragnatele: la mattina ha il torcicollo e i capelli tutti bianchi."],
        male: ["La grata del sotterraneo si chiude a scatto: {A} aspetta il custode con il mazzo di chiavi."]
      } },
    "Villa del Direttore": { tag: "",
      mandria: {
        ok: ["Il giardino trema: {A} preme «fontane» sul citofono della villa e loro si fermano a bere.",
          "Passano i colli lunghi: {A} guarda dal balcone della villa in ciabatte del Direttore. ¦ Taglia 46, comodissime."],
        perde: ["La mandria attraversa il salotto della villa da vetrata a vetrata: {A} saluta il lampadario e se ne va."],
        ferito: ["La mandria fa tremare il lampadario della villa: una goccia di cristallo lascia a {A} un bozzo di lusso."],
        male: ["La mandria si gode il prato del Direttore: {A} resta nella villa, a mangiare i suoi cioccolatini."]
      },
      notte: {
        ok: ["Fa notte: {A} dorme nel letto ad acqua del Direttore, con le tende chiuse e il cioccolatino sul cuscino.",
          "Versi nel giardino: {A} accende tutte le luci della villa. I raptor pensano sia tornato il Direttore e via."],
        perde: ["A mezzanotte scatta l'allarme della villa: sirene, spruzzi, caos. {A} fugge in vestaglia a cercare altro."],
        ferito: ["Nella notte {A} prova la poltrona massaggiante del Direttore: per un'ora parla a vibrazione."],
        male: ["Di notte la villa chiude tutte le persiane blindate: {A} resta dentro col frigo del Direttore."]
      } },
    "Stazione dei Pompieri": { tag: "r",
      mandria: {
        ok: ["Polvere sul piazzale: {A} apre l'idrante della stazione e la doccia li manda a cercare un asciugamano.",
          "Branco sulla strada: {A} suona la sirena dei pompieri. I triceratopi accostano sulla destra, bravissimi."],
        perde: ["La mandria prende la stazione per un garage aperto: l'attraversa e la spiana. {A} salta dal palo."],
        ferito: ["Scendendo dal palo dei pompieri per la mandria, {A} atterra un po' forte: ginocchia di burro."],
        male: ["La mandria si accampa sul piazzale dei pompieri: {A} resta in cima, col casco e il caffè."]
      },
      notte: {
        ok: ["Notte: {A} dorme nella camerata dei pompieri, con gli stivali pronti e la coperta rossa.",
          "A notte fonda, occhietti gialli: {A} accende il faro lampeggiante. I raptor pensano a un incendio e scappano."],
        perde: ["Di notte un cucciolo di collo lungo tira il tubo dell'idrante: la stazione si allaga, {A} via."],
        ferito: ["Nel cuore della notte parte la sirena: {A} casca dal letto a castello e si ritrova il sedere piatto."],
        male: ["La saracinesca della stazione si blocca: {A} resta con il camion, a lucidare i fari."]
      } },
    "Ponte Levatoio Chiuso": { tag: "",
      mandria: {
        ok: ["Triceratopi alla carica: tra loro e {A} c'è il ponte alzato. Frenano sul fossato e tornano indietro.",
          "Ecco i triceratopi: {A} molla la manovella, il ponte fa un BAM da tuono e loro cambiano strada."],
        perde: ["Un collo lungo si appoggia al ponte levatoio e le catene saltano: giù tutto, e {A} scappa dal retro."],
        ferito: ["Per alzare il ponte prima della mandria {A} gira la manovella a mille: braccia molli come spaghetti."],
        male: ["La manovella del ponte levatoio si rompe: la mandria non entra, ma {A} non esce. Si resta nel castello."]
      },
      notte: {
        ok: ["Cala la notte: col ponte alzato e il fossato pieno di rane, {A} dorme come in una fortezza.",
          "Ombre di là dal fossato: {A} fa ciao dal ponte alzato e loro, non potendo passare, se ne vanno."],
        perde: ["La catena cede nel buio e il ponte levatoio piomba giù: entra mezzo bosco e {A} cambia rifugio."],
        ferito: ["Nella notte {A} usa la catena del ponte come cuscino: al mattino ha una fila di anelli sulla guancia."],
        male: ["Di notte il fossato si gonfia e il ponte resta alzato: {A} è su un'isola, ad aspettare il barcaiolo."]
      } },
    "Recinto Elettrico Ancora Acceso": { tag: "",
      mandria: {
        ok: ["La mandria punta il recinto: {A} è dentro il recinto ancora acceso. Loro sentono il ronzio e fanno il giro.",
          "Ecco i triceratopi: {A} scrive «SCOSSA» sul cartello del recinto. Il primo sa leggere e frena."],
        perde: ["La mandria abbatte il palo maestro: il recinto si spegne e si sfascia, e {A} scavalca i fili molli."],
        ferito: ["Per scansare la mandria {A} sfiora il filo elettrico: capelli dritti e scintille al mignolo."],
        male: ["La mandria resta a brucare intorno al recinto: {A} sta nel mezzo, al sicuro, e non ha fretta."]
      },
      notte: {
        ok: ["Cala la notte: nel recinto acceso {A} dorme col ronzio che tiene lontani musi e zanzare.",
          "Qualcosa raspa al buio: {A} accende la lampadina collegata al recinto. I raptor la vedono e girano al largo."],
        perde: ["Alle quattro salta la corrente: il recinto si spegne, le galline ci passano sopra e {A} se ne va."],
        ferito: ["Nel sonno {A} si gira e sfiora il filo: un bel «zzz» e la mattina i peli delle braccia ballano."],
        male: ["Di notte il cancello del recinto si chiude da solo: {A} si accomoda ad aspettare il guardiano."]
      } },
    "Nave Pirata della Laguna": { tag: "r",
      mandria: {
        ok: ["Zampe sulla riva: {A} spiega la vela della nave pirata, che la porta in mezzo alla laguna. ¦ Arrr.",
          "Branco sulla riva: {A} sale sulla coffa della nave e urla «terra!». I triceratopi si voltano a guardare."],
        perde: ["La mandria sale sulla passerella della nave pirata: troppo peso, affonda piano e {A} nuota a riva."],
        ferito: ["Arrivano di corsa: {A} si aggrappa a una cima della nave e scende con le mani rosse come gamberi."],
        male: ["La mandria resta ad abbeverarsi intorno alla nave: {A} sta a bordo con un forziere di monete di cioccolato."]
      },
      notte: {
        ok: ["Notte sulla laguna: {A} dorme nell'amaca del capitano mentre la nave culla. Nessun muso sa nuotare fin lì.",
          "Versi a riva: {A} fa parlare il pappagallo di plastica, che grida «all'arrembaggio!». Fuggono."],
        perde: ["Un dinosauro di laguna, a notte fonda, rosicchia la chiglia: la nave imbarca acqua e {A} scende in scialuppa."],
        ferito: ["Al buio sulla nave {A} inciampa in un barile: per un po' cammina con la gamba rigida, da corsaro."],
        male: ["Di notte la corrente stacca la nave pirata: {A} va alla deriva fino all'isoletta, e lì si sta bene."]
      } },
    "Chiosco dei Panini": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} abbassa la serranda del chiosco, prepara un panino e aspetta.",
          "Arrivano i triceratopi: dal chiosco {A} lancia lattughe fuori e la mandria frena a fare la spesa."],
        perde: ["La mandria sente profumo di insalata e mangia il chiosco: {A} salva solo la maionese e va via."],
        ferito: ["Nel chiosco, al passaggio della mandria, a {A} si rovescia in testa il barattolo di maionese."],
        male: ["La mandria si mette in fila davanti al chiosco: {A} non può più uscire e serve panini a oltranza."]
      },
      notte: {
        ok: ["È notte e un raptor bussa al chiosco: {A} gli passa un panino, e quello se ne va a pancia piena.",
          "Buio e pancia vuota: nel chiosco {A} dorme sui sacchi di pane, che fanno da materasso."],
        perde: ["Di notte un cucciolo di T-Rex fiuta le salsicce e scoperchia il chiosco: {A} glielo lascia."],
        ferito: ["{A} passa la notte nel chiosco accanto alle cipolle: per due giorni ne porta addosso l'odore."],
        male: ["La serranda del chiosco si blocca: {A} resta dentro a guardare la notte dallo sportellino."]
      } },
    "Negozio di Souvenir": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} mette in vetrina il peluche gigante di triceratopo e loro lo salutano in fila.",
          "Branco in corsa: {A} ruggisce dal negozio con la maschera da T-Rex e i triceratopi, intimiditi, svoltano."],
        perde: ["La mandria vuole un ricordino: entra dalla vetrina e il negozio finisce a brandelli, {A} esce."],
        ferito: ["Nel negozio tremante, una calamita a forma di coda si appiccica al sedere di {A} e non si stacca."],
        male: ["La mandria si ferma davanti alla vetrina: {A} vende calamite finché non comprano qualcosa."]
      },
      notte: {
        ok: ["Buio e versi: {A} dorme tra i peluche del negozio e i raptor non capiscono qual è quello vero.",
          "Occhi alla vetrina: {A} accende il dinosauro che canta e i raptor se ne vanno per non sentirlo."],
        perde: ["Un cucciolo di T-Rex si fa la scorta di peluche: sfascia il negozio e {A} se ne va."],
        ferito: ["{A} usa le tazze del negozio come materasso: la schiena è tutta manici."],
        male: ["La serranda del negozio scende con l'allarme: {A} resta tra le magliette fino a mezzogiorno."]
      } },
    "Tenda da Campeggio": { tag: "",
      mandria: {
        ok: ["La mandria in arrivo: {A} chiude la tenda verde, che sembra un prato, e i dinosauri tirano dritto.",
          "Polvere e zampe: {A} si ficca nella tenda, che vola via come un paracadute e atterra lontano dal branco."],
        perde: ["Un triceratopo calpesta la tenda con {A} appena fuori: ora è un tappetino con due picchetti."],
        ferito: ["Scappando nella tenda dalla mandria, {A} chiude la cerniera così in fretta che ci lascia un ciuffo."],
        male: ["La mandria si porta via la tenda con {A} dentro: viaggio fino all'isoletta in mezzo al fiume."]
      },
      notte: {
        ok: ["Notte di versi: {A} chiude la tenda, gonfia il materassino e i raptor la scambiano per un grosso sasso.",
          "Piove e brillano occhi: nella tenda {A} fa le ombre con la torcia. Un T-Rex fuori scappa dal coniglio."],
        perde: ["Di notte uno stegosauro inciampa nei tiranti e porta via la tenda: {A} resta col materassino."],
        ferito: ["Nella tenda {A} dorme su un sasso appuntito: al mattino cammina piegato a metà."],
        male: ["La cerniera della tenda si inceppa: {A} passa la giornata a contare le formiche."]
      } },
    "Bagni Pubblici": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si chiude nel bagno e tira tutti gli sciacquoni. Loro, offesi, cambiano strada.",
          "Branco in corsa: {A} sale sul lavandino del bagno e li guarda passare dal finestrino alto. ¦ Occupato."],
        perde: ["Un triceratopo assetato tira le tubature: il bagno pubblico crolla e {A} scappa senza una goccia."],
        ferito: ["Nel bagno il passaggio della mandria fa partire l'asciugamani: a {A} la frangia resta in verticale."],
        male: ["La mandria si mette in coda fuori dal bagno e non si muove: {A} resta dentro. Fila eterna."]
      },
      notte: {
        ok: ["Fa notte: {A} si chiude nel bagno grande e pulito, e dorme col profumo di sapone alla lavanda.",
          "Un raptor bussa al bagno: {A} risponde «un attimo!» ogni dieci minuti finché quello se ne va."],
        perde: ["Salta un tubo: il bagno diventa una piscina e {A} esce a cercare un altro letto."],
        ferito: ["{A} si appisola sul lavandino: il rubinetto lascia un bel timbro sulla coscia."],
        male: ["La serratura del bagno si rompe: {A} resta dentro con la carta igienica fino all'arrivo dell'idraulico."]
      } },
    "Roulotte dei Ranger": { tag: "",
      mandria: {
        ok: ["La mandria è in arrivo: {A} toglie il freno alla roulotte, che scivola fuori strada e la evita.",
          "Arrivano i triceratopi: nella roulotte {A} accende la radio dei ranger a volume altissimo e loro deviano."],
        perde: ["La mandria ribalta la roulotte come una frittata: {A} esce dal finestrino e le ruote restano in aria."],
        ferito: ["La mandria fa traballare la roulotte e a {A} si rovescia addosso tutto il barattolo del cacao."],
        male: ["La mandria incastra la roulotte nel fango: {A} resta lì a fare il solitario. ¦ Con calma."]
      },
      notte: {
        ok: ["Fuori è buio e ringhia: nella roulotte {A} si stende sul lettino e legge il manuale dei ranger.",
          "Notte di insetti: {A} chiude la zanzariera della roulotte e beve latte caldo mentre fuori ronzano."],
        perde: ["Di notte un collo lungo si gratta sulla roulotte e la spinge nel fiume: {A} salta a riva in ciabatte."],
        ferito: ["Nel lettino della roulotte {A} sogna di guidare: al mattino ha il crampo da pedale."],
        male: ["La porta della roulotte si blocca: {A} resta a fare colazione finché arrivano i soccorsi."]
      } },
    "Castello Gonfiabile": { tag: "r",
      mandria: {
        ok: ["La mandria carica il gonfiabile: rimbalzano all'indietro uno dopo l'altro e {A} salta dalla gioia.",
          "Branco in arrivo: {A} saltella nel castello gonfiabile e loro, stupiti, si fermano a guardare i salti."],
        perde: ["Un corno di triceratopo buca il castello: fischia, si affloscia come un budino e {A} striscia fuori."],
        ferito: ["Nel gonfiabile, al passaggio della mandria, {A} fa una capriola e si ritrova la maglietta al rovescio."],
        male: ["La mandria si tuffa sul bordo: il castello catapulta {A} in cima a un albero, con vista."]
      },
      notte: {
        ok: ["Fa notte: nel castello gonfiabile {A} dorme come su un materasso ad aria grande quanto una casa.",
          "Un T-Rex infila un piede nel castello: rimbalza, casca sul sedere e va via mortificato. {A} ride."],
        perde: ["La pompa si spegne: il castello si sgonfia in una coperta di plastica e {A} esce da sotto."],
        ferito: ["Nel gonfiabile {A} rimbalza a ogni respiro e si alza col mal di mare."],
        male: ["Il castello sospinto dal vento vola via di notte: atterra sul tetto del museo con {A} sopra."]
      } },
    "Biblioteca del Parco": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} apre la porta della biblioteca e fa «shh!». I triceratopi passano in punta di zampa.",
          "Arriva il branco: {A} si arrampica sullo scaffale più alto della biblioteca e legge finché passa."],
        perde: ["La mandria urta la biblioteca: gli scaffali cadono a domino e {A} esce sotto una pioggia di libri."],
        ferito: ["Per la mandria {A} si nasconde in biblioteca: un atlante da sei chili cade sul piede."],
        male: ["La mandria blocca l'ingresso: {A} resta in biblioteca a leggere «Dinosauri: che fare», dal capitolo uno."]
      },
      notte: {
        ok: ["Notte di ruggiti: {A} legge ad alta voce una fiaba in biblioteca e un cucciolo si addormenta sul tappeto.",
          "Buio e versi: in biblioteca {A} si fa un letto di enciclopedie e legge il capitolo «Come non farsi trovare»."],
        perde: ["Di notte uno stegosauro si mangia i libri sotto il naso di {A}, che esce a cercare un altro letto."],
        ferito: ["Nella biblioteca {A} si addormenta col naso in un libro polveroso: al mattino starnuta a pagine."],
        male: ["La porta della biblioteca si blocca di notte: {A} resta con diecimila libri e tanta calma."]
      } },
    "Ruota Panoramica Ferma": { tag: "",
      mandria: {
        ok: ["La mandria passa: {A} è nel seggiolino più alto della ruota e li vede sfilare come formiche.",
          "Branco in corsa: {A} fa dondolare il seggiolino della ruota, che cigola così forte da farli scappare."],
        perde: ["La mandria urta la base: la ruota parte a rotolare da sola, {A} salta giù e lei sparisce nel lago."],
        ferito: ["Dal seggiolino più alto, mentre passa la mandria, {A} guarda giù: le gambe diventano di cartone."],
        male: ["La mandria resta a grattarsi sui pali della ruota: {A} non scende, e il panorama è pure bello."]
      },
      notte: {
        ok: ["Fa notte: nel seggiolino della ruota {A} dorme con la sciarpa, lontano da denti e insetti bassi.",
          "Versi giù in basso: {A} dall'alto fa «buu» col megafono della biglietteria e i raptor scappano."],
        perde: ["Un collo lungo scambia il seggiolino per una culla e se lo porta via: {A} scende prima."],
        ferito: ["Lassù tira un freddo cane: {A} parla coi denti che fanno nacchere."],
        male: ["La ruota scricchiola e si blocca col seggiolino in cima: {A} aspetta la gru fino a domani."]
      } },
    "Ristorante a Tema": { tag: "",
      mandria: {
        ok: ["La mandria passa: nel ristorante a tema {A} si siede tra i dinosauri di plastica e nessuno ci fa caso.",
          "Arrivano di corsa: {A} chiude il ristorante, mette il cartello «pieno» e la mandria va altrove."],
        perde: ["La mandria scambia il ristorante per un abbeveratoio: {A} esce tra tavoli volanti e uova di gesso."],
        ferito: ["Per la mandria {A} si tuffa sotto un tavolo del ristorante e si rialza con un piatto in testa."],
        male: ["La mandria si ferma davanti al ristorante: {A} resta dentro e assaggia tutto il menù."]
      },
      notte: {
        ok: ["Cala la notte: {A} cena a lume di candela nel ristorante, e i raptor restano fuori col naso sul vetro.",
          "Versi nel buio: {A} accende il T-Rex meccanico del ristorante, che ruggisce e tiene lontani tutti."],
        perde: ["Di notte un T-Rex sfida il finto T-Rex del ristorante: {A} esce mentre crolla la sala."],
        ferito: ["Nel ristorante {A} dorme sul divanetto di finta pelle: al mattino si stacca lasciandoci un calzino."],
        male: ["La serranda del ristorante scende da sola: {A} resta in cucina, tra le patatine, fino a domani."]
      } },
    "Fienile": { tag: "",
      mandria: {
        ok: ["La mandria arriva: nel fienile {A} si tuffa dall'alto nel fieno mentre loro masticano solo la porta.",
          "Branco in arrivo: {A} spalanca il fienile davanti e dietro e la mandria lo attraversa senza fermarsi."],
        perde: ["La mandria si mangia il fienile partendo dal tetto di paglia: {A} esce con una spiga in bocca."],
        ferito: ["Nel fienile che trema, {A} pesta un rastrello giocattolo e il manico rimbalza sul naso."],
        male: ["La mandria si sdraia contro il portone del fienile: {A} resta in compagnia di galline curiose."]
      },
      notte: {
        ok: ["Notte: nel fienile {A} dorme nel fieno con due galline che fanno la guardia. Precise come un allarme.",
          "Un raptor spinge la porta del fienile: le galline lo rincorrono starnazzando, e {A} torna a dormire."],
        perde: ["Di notte uno stegosauro si prende il fieno e il tetto con la coda: {A} deve cambiare aria."],
        ferito: ["Il gallo del fienile canta all'alba dentro l'orecchio di {A}, che ora sente solo chicchirichì."],
        male: ["Il portone del fienile si chiude col paletto: {A} fa le uova strapazzate fino all'arrivo dei guardiani."]
      } },
    "Autobus Abbandonato": { tag: "",
      mandria: {
        ok: ["La mandria in corsa: {A} sale sull'autobus abbandonato e chiude le porte. Passano sotto i finestrini.",
          "Arriva il branco: {A} si mette al volante dell'autobus e suona il clacson. Loro cambiano strada."],
        perde: ["La mandria prende l'autobus di striscio: parte in discesa senza autista e {A} salta giù."],
        ferito: ["Sull'autobus, al passaggio della mandria, {A} vola di sedile in sedile: ginocchio gonfio."],
        male: ["La mandria si sdraia attorno all'autobus. A bordo {A} fa gli annunci: «Prossima fermata, i soccorsi»."]
      },
      notte: {
        ok: ["Notte di passi: {A} dorme sugli ultimi sedili dell'autobus, con la giacca dell'autista come cuscino.",
          "Occhi nel buio: {A} accende i fari dell'autobus abbandonato e i raptor, abbagliati, si scusano."],
        perde: ["Di notte un collo lungo spinge l'autobus nella scarpata: {A} scende in tempo e lo saluta."],
        ferito: ["Sul sedile rotto dell'autobus {A} passa la notte: al mattino cammina a forma di virgola."],
        male: ["Di notte le porte dell'autobus si inceppano: {A} resta a bordo con la radio e aspetta i guardiani."]
      } },
    "Trenino Fermo": { tag: "r",
      mandria: {
        ok: ["La mandria arriva: {A} fa fischiare il trenino e i triceratopi scappano con le zampe sulle orecchie.",
          "Branco in corsa: {A} sta nel vagone di coda del trenino e li saluta come da un finestrino."],
        perde: ["La mandria spinge il trenino: parte senza binari e finisce in un fosso, {A} scende al volo."],
        ferito: ["Sul trenino urtato dal branco, {A} batte la fronte sulla campana: DIN per tutto il pomeriggio."],
        male: ["La mandria si ferma sui binari davanti al trenino: {A} resta a bordo, capolinea per oggi."]
      },
      notte: {
        ok: ["Buio e versi: {A} dorme nella locomotiva del trenino, col berretto da capotreno calato sugli occhi.",
          "Occhi nel buio: {A} suona il fischio del trenino a mezzanotte e i raptor scappano in pigiama."],
        perde: ["Senza freni il trenino va in discesa e si rovescia nel prato: {A} va avanti a piedi."],
        ferito: ["Nel vagoncino per bambini {A} dorme a fisarmonica: al mattino cammina a zeta."],
        male: ["Le porte del trenino si bloccano per la notte: {A} timbra il biglietto e aspetta il primo giro."]
      } },
    "Gelateria": { tag: "",
      mandria: {
        ok: ["La mandria accaldata arriva: {A} mette fuori dalla gelateria un secchio di crema e loro si fermano in fila.",
          "Arrivano di corsa: nella gelateria {A} abbassa la serranda e assaggia il pistacchio mentre passano."],
        perde: ["La mandria entra in gelateria per il caldo e la mangia: per {A} resta un cono vuoto."],
        ferito: ["Per evitare la mandria {A} si tuffa dietro il bancone e atterra nella vaschetta di fragola."],
        male: ["La mandria si ferma a leccare la vetrina della gelateria: {A} resta dentro finché non è pulita."]
      },
      notte: {
        ok: ["Fa caldo e fa notte: {A} dorme in gelateria con un cono in mano e i raptor, fuori, sbavano sul vetro.",
          "Occhi che brillano: {A} lancia una pallina di limone dalla gelateria, e un cucciolo fa la faccia acida."],
        perde: ["Di notte un T-Rex infila il muso nella gelateria di {A} ed esce con il congelatore in testa."],
        ferito: ["Nella gelateria {A} mangia gelato per tutta la notte: al mattino ha il mal di pancia da record."],
        male: ["La saracinesca della gelateria si blocca: per {A} la gita finisce tra quaranta gusti. ¦ Poteva andare peggio."]
      } },
    "Lavanderia dell'Hotel": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} stende le lenzuola bagnate davanti alla porta e loro non trovano più la strada.",
          "Branco in corsa: {A} si tuffa nei panni puliti: la mandria sente solo odore di bucato e se ne va."],
        perde: ["La mandria passa e si porta via il muro della lavanderia: le lavatrici rotolano, {A} esce in pigiama."],
        ferito: ["Mentre passa la mandria, {A} si infila nell'asciugatrice tiepida: esce con l'elettricità nei capelli."],
        male: ["La mandria si ferma a strusciarsi sulle lenzuola: {A} resta a piegare calzini fino a domani."]
      },
      notte: {
        ok: ["Fa notte: in lavanderia {A} dorme su una montagna di accappatoi caldi. Sembra un albergo di lusso.",
          "Un raptor si affaccia: {A} avvia la centrifuga, e il rombo basta a farlo scappare."],
        perde: ["Di notte un cucciolo si fa il bagno nella lavatrice grande: la lavanderia si allaga, {A} se ne va."],
        ferito: ["{A} dorme tra le saponette e ora lascia una scia di violetta per tutto il parco."],
        male: ["La porta della lavanderia si chiude a tempo: {A} piega lenzuola finché non arriva la squadra."]
      } },
    "Cascata con la Nicchia Dietro": { tag: "",
      mandria: {
        ok: ["La mandria corre al fiume: {A} si infila dietro la cascata e loro bevono proprio davanti senza vedere.",
          "Arriva il branco: dietro la tenda d'acqua {A} fa ciao a un triceratopo, che crede di vedere un miraggio."],
        perde: ["La mandria si fa la doccia nella cascata e fa crollare la nicchia: {A} finisce in acqua e nuota a riva."],
        ferito: ["Dietro la cascata, nascondendosi dalla mandria, {A} si fa una doccia gelata: ora ha i capelli a spazzola."],
        male: ["La mandria fa il bagno lì davanti per ore: {A} resta dietro la cascata, con la merenda."]
      },
      notte: {
        ok: ["Notte nella giungla: il rumore dell'acqua copre il russare di {A} e i raptor non sentono un bel niente.",
          "Versi nel buio: dietro la cascata {A} trova un letto di muschio e la luna come lampadina."],
        perde: ["Di notte piove forte, la cascata diventa un diluvio e {A} deve uscire dalla nicchia a nuoto."],
        ferito: ["Dietro la cascata gli schizzi non finiscono mai: {A} si sveglia con le dita da prugna secca."],
        male: ["Di notte il fiume si gonfia e chiude il passaggio: {A} si accomoda nella nicchia e aspetta la barca."]
      } },
    "Asilo del Parco": { tag: "",
      mandria: {
        ok: ["La mandria arriva: nell'asilo {A} intona la ninna nanna e i triceratopi, sbadigliando, se ne vanno.",
          "Branco in corsa: {A} costruisce una torre di cubi sulla porta, loro ammirano e girano attorno."],
        perde: ["Un triceratopo si siede sulla casetta dell'asilo: resta una sedia piccolissima e {A} esce."],
        ferito: ["Scappando nell'asilo {A} atterra sui mattoncini a piedi scalzi: cammina come sul fuoco."],
        male: ["La mandria si mette nel cortile dell'asilo per la merenda: {A} resta dentro coi pastelli."]
      },
      notte: {
        ok: ["Fa buio: all'asilo {A} dorme sul materassino con l'orsetto, e la lucina fa le stelle sul soffitto.",
          "Occhi alla finestra: {A} mostra il libro dei dinosauri e i raptor, a naso sul vetro, si addormentano."],
        perde: ["Un raptor ladro ruba tutti i giochi e smonta le pareti di cartone: {A} trova un altro posto."],
        ferito: ["Il lettino dell'asilo è minuscolo: le ginocchia di {A} restano sotto il mento."],
        male: ["Il cancelletto di sicurezza dell'asilo si apre solo con la maestra: {A} la aspetta colorando."]
      } },
    "Pizzeria": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} inforna dieci pizze nella pizzeria e lancia la margherita fuori. Loro cambiano idea.",
          "Passa il branco: {A} si nasconde nella pizzeria dietro il forno a legna spento, e conta le zampe."],
        perde: ["La mandria sente il basilico e passa dentro la pizzeria come un tram: {A} esce col mattarello."],
        ferito: ["Scappando in pizzeria dalla mandria, {A} mette una mano sulla teglia calda: ohi ohi."],
        male: ["La mandria si siede ai tavoli fuori dalla pizzeria: {A} impasta per tutti e da lì non si muove."]
      },
      notte: {
        ok: ["Di notte i raptor bussano alla pizzeria: {A} gli lancia una margherita e loro se la litigano, lontano.",
          "Buio e rumori: nella pizzeria {A} dorme sul banco farina, morbido come una nuvola."],
        perde: ["Di notte un T-Rex si siede sopra il forno della pizzeria: {A} esce dalla finestra in grembiule."],
        ferito: ["{A} dorme in pizzeria vicino al forno acceso: al mattino ha il naso rosso come un pomodoro."],
        male: ["La porta della pizzeria si inceppa: {A} fa calzoni in attesa che qualcuno venga ad aprire."]
      } },
    "Casa degli Specchi": { tag: "",
      mandria: {
        ok: ["La mandria segue {A} nella casa degli specchi: vede mille triceratopi e scappa di corsa.",
          "Branco in arrivo: {A} si mette in mezzo agli specchi e loro caricano il riflesso sbagliato. ¦ Ce n'erano cento."],
        perde: ["Un triceratopo dà una testata al suo riflesso: tutti gli specchi vanno in pezzi e {A} esce dal retro."],
        ferito: ["Fuggendo nella casa degli specchi, {A} sbatte il naso contro il vetro: ora è rosso come una ciliegia."],
        male: ["La mandria chiude l'uscita e {A} non trova più la porta vera tra i cento specchi. Si aspetta lì."]
      },
      notte: {
        ok: ["Notte: un raptor entra, vede venti raptor che lo fissano e scappa urlando. {A} continua a dormire.",
          "Fa buio: {A} accende una candela nella casa degli specchi e dorme con mille lucine tutt'intorno."],
        perde: ["Un cucciolo sfida il suo riflesso a suon di codate: la casa va in frantumi, {A} esce."],
        ferito: ["{A} si guarda nello specchio che fa le gambe corte e per un'ora cammina a passettini."],
        male: ["Nel buio {A} gira tra gli specchi senza trovare la porta: resta lì finché arriva il custode."]
      } },
    "Sala Giochi": { tag: "r",
      mandria: {
        ok: ["La mandria arriva: {A} accende tutte le macchinette della sala giochi e il chiasso la fa deviare.",
          "Arriva il branco: nella sala giochi {A} si infila nella cabina della moto e fa il giro d'onore mentre passano."],
        perde: ["La mandria sfonda la sala giochi e schiaccia i flipper: piovono gettoni e {A} corre fuori."],
        ferito: ["Nella sala giochi, al passaggio della mandria, a {A} cade sul piede la palla del bowling."],
        male: ["La mandria si ferma a guardare i neon: la sala giochi resta assediata e {A} vince a freccette fino a domani."]
      },
      notte: {
        ok: ["Fa notte: {A} lascia la macchina dei peluche accesa e un cucciolo ci gioca per ore davanti alla sala.",
          "Versi nel buio: {A} mette al massimo la musica dei videogiochi e i raptor ballano invece di entrare."],
        perde: ["Di notte un fulmine manda in tilt la sala giochi: scintille, fumo, e {A} corre fuori."],
        ferito: ["Nella sala giochi la musichetta suona tutta notte: al mattino {A} la canticchia senza fermarsi."],
        male: ["La porta della sala giochi si chiude a chiave: {A} resta dentro coi gettoni finché torna il gestore."]
      } },
    "Barca Capovolta": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si infila sotto la barca rovesciata e loro, vedendo un guscio, la saltano.",
          "Branco in corsa: sotto la barca {A} batte sul fondo come un tamburo e i triceratopi cambiano strada."],
        perde: ["Un triceratopo ci mette sopra il muso, la barca si spacca in due e {A} rotola fuori."],
        ferito: ["Sotto la barca, mentre passa il branco, {A} si ritrova con il catrame sulla guancia."],
        male: ["La mandria usa lo scafo come una panca: {A} resta sotto, a contare i nodi del legno."]
      },
      notte: {
        ok: ["Fa notte e piove: sotto la barca capovolta {A} non prende una goccia e dorme col tic tic sullo scafo.",
          "Un raptor annusa la barca: {A} canta da sotto la musichetta dello squalo e quello scappa via."],
        perde: ["Il fiume sale, raddrizza la barca e se la porta via: {A} resta sull'erba a salutarla."],
        ferito: ["{A} dorme sul salvagente sotto la barca: sulla pancia resta un bel cerchio."],
        male: ["La barca sprofonda coi bordi nel fango e non si alza più: {A} resta sotto finché arriva la squadra."]
      } },
    "Tronco Cavo": { tag: "",
      mandria: {
        ok: ["La mandria in arrivo: {A} si infila nel tronco cavo e i triceratopi lo saltano come un ostacolo.",
          "Arrivano le zampe: dentro il tronco cavo {A} incontra una famiglia di scoiattoli e si stringono insieme."],
        perde: ["Un triceratopo calcia il tronco cavo come un barattolo: rotola nel fiume e se ne va senza {A}."],
        ferito: ["Nel tronco cavo, al passaggio della mandria, {A} rotola tre volte: ora cammina girando in tondo."],
        male: ["La mandria calcia il tronco cavo in mezzo a uno stagno: {A} resta lì sopra, come su una nave."]
      },
      notte: {
        ok: ["Notte di occhi: {A} chiude il tronco cavo con una foglia gigante e i raptor passano senza notare niente.",
          "Piove: il tronco cavo è asciutto e profuma di resina. {A} si appallottola come un riccio e dorme."],
        perde: ["Di notte un cucciolo di stegosauro rosicchia il tronco cavo e {A} si ritrova all'aperto."],
        ferito: ["Nel tronco cavo le formiche passano sulla pancia di {A} tutta la notte: al mattino gratta a ritmo."],
        male: ["Di notte una frana tappa i due buchi del tronco: {A} resta là dentro, al calduccio, e il parco chiude."]
      } },
    "Piscina Vuota": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si appoggia alla parete in fondo alla piscina vuota. Loro saltano oltre.",
          "Branco in corsa: {A} dalla piscina vuota fa l'eco con la voce e i triceratopi credono ci sia un gigante."],
        perde: ["Un triceratopo scivola nella piscina e ci resta: {A} gliela lascia e sale la scaletta."],
        ferito: ["Sul fondo liscio della piscina {A} fa un volo sul sedere: per un po' si mangia in piedi."],
        male: ["La mandria stacca la scaletta: {A} resta nella piscina vuota a fare il giro delle piastrelle."]
      },
      notte: {
        ok: ["Buio e occhi: nella piscina {A} dorme su un materassino, e i musi non si fidano a scendere.",
          "Fa notte: {A} gonfia un coccodrillo da piscina e lo appoggia sul bordo. I raptor non si avvicinano."],
        perde: ["Piove a secchiate: la piscina si riempie fino all'orlo e {A} se ne va a cercare un posto asciutto."],
        ferito: ["Sulle piastrelle la schiena di {A} diventa un foglio a quadretti."],
        male: ["Di notte gli irrigatori riempiono la piscina: {A} resta a galla su un materassino fino a domani."]
      } },
    "Palestra dell'Hotel": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} entra in palestra e accende il tapis roulant davanti alla porta. Scivolano via.",
          "Arriva il branco: {A} si arrampica sulla spalliera della palestra, e i triceratopi guardano in su delusi."],
        perde: ["La mandria prende la palestra per una stalla: piovono pesi e {A} scappa dalla porta di servizio."],
        ferito: ["In palestra, scappando dalla mandria, {A} inciampa nella cyclette: ora zoppica a ritmo di spinning."],
        male: ["La mandria si specchia sulla vetrata della palestra e non se ne va: {A} fa flessioni per giorni."]
      },
      notte: {
        ok: ["Fuori è buio: {A} dorme sul tappetino della palestra e i raptor, vedendo i pesi, girano al largo.",
          "Ruggiti di notte: nella palestra {A} batte i piatti da dieci chili e i dinosauri scappano dal gong."],
        perde: ["Di notte un collo lungo si mangia il tetto della palestra: {A} raccoglie il tappetino e trasloca."],
        ferito: ["{A} passa la notte in palestra e fa cento flessioni per calmarsi: al mattino non alza il cucchiaino."],
        male: ["La porta della palestra si blocca: {A} resta a fare la sauna fino a domattina."]
      } },
    "Pollaio": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si accovaccia nel pollaio. Le galline fanno un chiasso che li fa sterzare.",
          "Passa il branco: nel pollaio {A} indossa le piume e fa coccodè. I triceratopi salutano la gallina."],
        perde: ["La mandria calpesta il pollaio: {A} esce in una nuvola di piume con le galline dietro."],
        ferito: ["Nel pollaio, sotto la mandria, a {A} si appiccicano le uova rotte: cammina e fa «splash»."],
        male: ["La mandria si mette a mangiare il mangime davanti al pollaio: {A} resta a covare coi polli."]
      },
      notte: {
        ok: ["Di notte un raptor annusa il pollaio di {A}: il gallo canta e quello scappa, credendo sia mattina.",
          "Versi nel buio: {A} si addormenta nel pollaio con una gallina sulla pancia, calda come una borsa dell'acqua."],
        perde: ["Di notte un cucciolo di T-Rex gioca a nascondino nel pollaio: lo smonta asse dopo asse e {A} esce."],
        ferito: ["Nel pollaio {A} dorme sul trespolo: il gallo scambia i capelli per un nido e ci si accomoda."],
        male: ["La porticina del pollaio si incastra: {A} resta a fare compagnia alle galline fino a nuovo avviso."]
      } },
    "Ambulatorio": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} accende la sirena dell'ambulatorio e i triceratopi accostano tutti da un lato.",
          "Branco in corsa: {A} chiude la porta col cartello «pausa pranzo» e loro, educati, ripassano domani."],
        perde: ["La mandria sfonda il muro dell'ambulatorio: volano bende e cotone, e {A} esce tra le nuvolette."],
        ferito: ["In ambulatorio il passaggio della mandria fa saltare l'armadietto: {A} ha un cerotto sul naso."],
        male: ["La mandria si mette sulla porta per farsi medicare: {A} resta a fasciare code fino a sera."]
      },
      notte: {
        ok: ["Notte: {A} dorme sul lettino dell'ambulatorio con il termos di camomilla del dottore. Beato sonno.",
          "Un raptor spinge la porta: {A} mostra una siringa giocattolo gigante e quello se la svigna."],
        perde: ["Di notte un cucciolo gioca coi rotoli di garza, impacchetta tutto l'ambulatorio e {A} esce."],
        ferito: ["Il lettino è stretto: {A} cade tre volte e colleziona tre bozzi."],
        male: ["La porta dell'ambulatorio ha il blocco notturno: {A} resta in compagnia dello scheletro di plastica."]
      } },
    "Officina": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} chiude la saracinesca dell'officina e accende il compressore. Fiii, se ne vanno.",
          "Passa il branco: {A} rotola sotto il ponte sollevatore dell'officina e conta le zampe che passano."],
        perde: ["La mandria abbatte la saracinesca dell'officina: {A} esce tra chiavi inglesi volanti."],
        ferito: ["Nell'officina, al passaggio della mandria, {A} si rovescia l'olio addosso: ora scivola ovunque."],
        male: ["La mandria si parcheggia davanti all'officina e non riparte: {A} resta lì a riparare un tosaerba."]
      },
      notte: {
        ok: ["Di notte ruggiti e occhi: {A} accende il faretto dell'officina e un raptor scappa dalla propria ombra.",
          "Buio e passi: in officina {A} fa un letto di gommoni e dorme cullando una chiave inglese."],
        perde: ["Di notte un T-Rex scambia l'officina per un garage: ci si infila e la sfonda, mentre {A} sguscia via."],
        ferito: ["In officina {A} dorme sul banco da lavoro: al mattino ha la guancia a forma di bullone."],
        male: ["La saracinesca elettrica resta giù: {A} passa la notte in officina ad aspettare la corrente."]
      } },
    "Montagne Russe Ferme": { tag: "r",
      mandria: {
        ok: ["La mandria carica: {A} sale sul primo carrello delle montagne russe, in alto. Sotto passa tutto.",
          "Arriva il branco: {A} si arrampica sulle montagne russe ferme e fa il tifo dal punto più alto."],
        perde: ["La mandria scuote i pali delle montagne russe: crollano come un domino e {A} scende in tempo."],
        ferito: ["In cima alle montagne russe per la mandria, a {A} si annebbia la vista: vertigini tutto il giorno."],
        male: ["La mandria si ferma sotto le montagne russe: {A} resta in cima, sul carrello, con una vista gratis."]
      },
      notte: {
        ok: ["Cala la notte: in cima alle montagne russe {A} dorme nel carrello, lontano da denti e zanzare.",
          "Occhi nel buio: un fulmine riaccende le montagne russe, {A} fa un giro, e i raptor scappano alle urla."],
        perde: ["Di notte un collo lungo mastica il binario delle montagne russe: {A} scende dalla scaletta e va via."],
        ferito: ["Nel carrello delle montagne russe {A} dorme con la barra sulla pancia: al mattino ha il solco."],
        male: ["Di notte torna la corrente: {A} fa dodici giri, poi il vagoncino si ferma in cima e ci resta."]
      } },
    "Cabina del Fotografo": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} urla «sorridete!» dalla cabina del fotografo e i triceratopi si mettono in posa.",
          "Branco in arrivo: {A} tira giù il fondale col tramonto dipinto e loro credono sia già sera."],
        perde: ["Un triceratopo vuole un primo piano: si porta via col corno tutta la cabina, {A} esce dalla tendina."],
        ferito: ["Nella cabina, per la mandria, {A} si infila il cappello con le piume del set: incastrato."],
        male: ["La mandria chiede una foto ciascuno: {A} resta a scattare finché non escono bene. Mai."]
      },
      notte: {
        ok: ["Notte: {A} dorme sul divanetto finto reale della cabina del fotografo. Sembra di stare in una reggia.",
          "Un raptor si affaccia: {A} gli mostra il suo ritratto e quello si spaventa della sua faccia."],
        perde: ["La macchina del flash va in fumo: la cabina fuma e {A} esce tossendo."],
        ferito: ["{A} appoggia la faccia sulle stampe fresche: ha un triceratopo sulla guancia."],
        male: ["La porta della cabina si blocca e parte l'autoscatto: {A} si fa mille foto fino al mattino."]
      } },
    "Mulino a Vento Finto": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si chiude nel mulino finto e le pale, girando, li mandano dall'altra parte.",
          "Passa il branco: dalla finestrella del mulino {A} lancia farina e i triceratopi, a occhi chiusi, svoltano."],
        perde: ["Un triceratopo passa dentro il mulino di cartongesso: {A} esce dal retro con una pala in mano."],
        ferito: ["Per la mandria {A} si attacca a una pala del mulino: fa tre giri e scende col mal di mare."],
        male: ["La mandria si siede tutta attorno al mulino: {A} resta lassù a macinare farina finta."]
      },
      notte: {
        ok: ["Notte di occhi: {A} fa girare le pale del mulino, e i raptor, ipnotizzati, si addormentano sul prato.",
          "Piove forte: il mulino finto è piccolo ma asciutto, e {A} dorme al ritmo delle pale."],
        perde: ["Di notte il vento forte porta via le pale e il tetto del mulino finto: {A} resta col pavimento."],
        ferito: ["Nel mulino il cigolio delle pale dura tutta notte: {A} al mattino ha le occhiaie fino alle ginocchia."],
        male: ["La scala del mulino si spezza di notte: {A} resta al primo piano a guardare le stelle."]
      } },
    "Rimessa delle Canoe": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} chiude la rimessa e li guarda passare tra le fessure, con un remo in mano.",
          "Branco in corsa: {A} mette una canoa di traverso davanti alla porta e loro la scansano a passi lunghi."],
        perde: ["La mandria passa nella rimessa: le canoe finiscono nel fiume, il tetto nel fango e {A} fuori."],
        ferito: ["Un triceratopo urta la rimessa, un remo cade in testa a {A}: spunta un bernoccolo a punta."],
        male: ["La mandria si ferma a bere davanti alla rimessa: {A} aspetta in una canoa senza acqua."]
      },
      notte: {
        ok: ["Buio e rane: {A} dorme in una canoa con il giubbotto salvagente come cuscino. Meglio di un letto.",
          "Versi fuori: {A} batte due remi insieme e il CLAC CLAC fa scappare i raptor giù per la riva."],
        perde: ["Il fiume entra nella rimessa: le canoe partono in gita e {A} esce a piedi."],
        ferito: ["I piedi di {A} penzolano fuori dalla canoa: scarpe piene d'acqua."],
        male: ["La porta della rimessa si incastra: {A} resta a remare a secco fino all'arrivo dei guardiani."]
      } },
    "Labirinto di Siepi": { tag: "",
      mandria: {
        ok: ["La mandria entra nel labirinto: {A} conosce la scorciatoia e loro restano a girare in tondo tutto il giorno.",
          "Arriva il branco: {A} si nasconde dietro la siepe e i triceratopi si perdono. ¦ Si chiedono indicazioni."],
        perde: ["La mandria taglia dritto e apre un'autostrada nelle siepi: {A} si ritrova senza labirinto."],
        ferito: ["Nel labirinto, fuggendo dalla mandria, {A} sbatte tre volte nello stesso vicolo cieco: naso rosso."],
        male: ["La mandria scombina le siepi: {A} non trova più l'uscita del labirinto e si accampa con un panino."]
      },
      notte: {
        ok: ["Di notte i raptor entrano nel labirinto: dentro un'ora si perdono, e {A} dorme al centro a meraviglia.",
          "Buio tra le siepi: {A} segue le lucciole fino alla panchina al centro e ci dorme beatamente."],
        perde: ["Di notte uno stegosauro affamato mangia le siepi una dopo l'altra: {A} si trova in mezzo a un prato."],
        ferito: ["Nel labirinto {A} dorme contro la siepe: al mattino ha i capelli pieni di rametti."],
        male: ["Di notte {A} va in cerca del bagno tra le siepi: all'alba è ancora al vicolo cieco numero sette."]
      } },
    "Capanno degli Attrezzi": { tag: "",
      mandria: {
        ok: ["Arrivano a testa bassa: {A} apre l'irrigatore dal capanno e gira a ventaglio. Il branco fa il giro asciutto.",
          "Un rombo di zampe: {A} accende il tosaerba nel capanno e il ronzio li convince a passare altrove."],
        perde: ["La mandria inciampa nel capanno: assi, rastrelli e carriola volano in giro. {A} recupera solo un guanto."],
        ferito: ["Nel capanno che trema, {A} pesta il rastrello e si prende il manico sul mento."],
        male: ["La mandria si gratta contro la porta del capanno: {A} resta tra i vasetti, a catalogare bulbi."]
      },
      notte: {
        ok: ["Fa buio: {A} si fa un letto di sacchi nella carriola del capanno e dorme come in una culla.",
          "Passi nell'erba: {A} infila i guanti da giardino su due scope alla finestra. Sembrano artigli: via."],
        perde: ["Di notte uno stegosauro fiuta i semi e scoperchia il capanno: {A} lascia la casa al giardiniere."],
        ferito: ["Notte al capanno accanto al concime: al mattino {A} ha il naso tappato e la voce da papera."],
        male: ["La scala del capanno cade davanti alla porta: {A} resta dentro a sbadigliare tra i rastrelli."]
      } },
    "Pozzo Asciutto": { tag: "",
      mandria: {
        ok: ["La terra trema: {A} si cala nel pozzo col secchio e li vede passare in un cerchietto di cielo.",
          "Branco lanciato: {A} urla dal fondo del pozzo «di là!». L'eco li manda dall'altra parte."],
        perde: ["La mandria inciampa nel muretto del pozzo e lo riempie di terra: {A} esce col secchio in mano."],
        ferito: ["Per la mandria {A} si cala troppo in fretta nel pozzo: mani rosse per la corda."],
        male: ["La mandria passa sopra il pozzo e la corda cade dentro: {A} resta giù a guardare le nuvole."]
      },
      notte: {
        ok: ["Fa buio: {A} dorme in fondo al pozzo, al fresco, con un quadrato di stelle sopra.",
          "Sopra il pozzo ringhiano: {A} fa «CUCÙ» dal pozzo, l'eco ripete dieci volte e i raptor scappano."],
        perde: ["Il pozzo si riempie: l'acqua ritorna, e {A} risale con la corda lasciandolo alle rane."],
        ferito: ["Sul fondo di pietra {A} dorme a gomitolo: al mattino la schiena non si vuole srotolare."],
        male: ["Nella notte la scaletta del pozzo scivola giù: {A} aspetta il secchio dei soccorsi."]
      } },
    "Roccia a Forma di Fungo": { tag: "",
      mandria: {
        ok: ["Polvere in arrivo: {A} sta sotto il cappello della roccia a fungo e li guarda passare attorno.",
          "Passano i colli lunghi: {A} si arrampica sul cappello della roccia e fa lo gnomo. Loro passano sotto."],
        perde: ["Un collo lungo si appoggia al gambo del fungo di roccia: si spezza, il cappello rotola via da {A}."],
        ferito: ["Al passaggio della mandria {A} si alza di scatto sotto la roccia e si fa un bernoccolo da fungo."],
        male: ["La mandria si siede attorno alla roccia a fungo: {A} resta in cima, con un panino e il vento."]
      },
      notte: {
        ok: ["Cala la notte e piove: il cappello della roccia fa da ombrello, {A} ci dorme sul muschio.",
          "Fa buio e si sentono passi: {A} mette la torcia sotto il fungo, che pare un lampione gigante. Raptor in fuga."],
        perde: ["Di notte un triceratopo usa il fungo di roccia come sgrattatoio e lo stende: {A} trasloca."],
        ferito: ["Sotto la roccia {A} passa la notte sul muschio: ora ha il muschio fin dentro le orecchie."],
        male: ["Un masso rotola e chiude il riparo sotto il fungo: {A} aspetta che lo spostino."]
      } },
    "Stalla dei Pony": { tag: "",
      mandria: {
        ok: ["Arriva il branco: i pony si mettono in fila davanti a {A} e nitriscono in coro. I triceratopi girano.",
          "La terra rimbomba: {A} si accuccia nella stalla e il pony più piccolo fa da cuscino."],
        perde: ["La mandria sfonda la stalla: i pony trottano via felici e {A} resta con un secchio di avena."],
        ferito: ["Nella stalla, al passaggio della mandria, un pony spaventato pesta il piede di {A}."],
        male: ["La mandria si mette davanti alla stalla: {A} resta con i pony a spazzolare criniere. ¦ Contenti tutti."]
      },
      notte: {
        ok: ["Notte fredda: {A} dorme nella paglia con un pony caldo accanto, che russa piano. ¦ Termosifone.",
          "Versi fuori: un pony scalcia il secchio, CLANG, e i raptor scappano. {A} gli dà una carota."],
        perde: ["Di notte un T-Rex allunga il muso per il fieno e porta via il tetto: {A} e i pony traslocano."],
        ferito: ["Nella notte un pony mastica i capelli di {A} credendoli fieno e tira forte: che male alla zucca!"],
        male: ["La porta della stalla si chiude col paletto: {A} resta a fare la guardia ai pony fino al maniscalco."]
      } },
    "Furgone dei Giornalisti": { tag: "",
      mandria: {
        ok: ["Ecco il branco in corsa: {A} accende la telecamera dal furgone e fa la diretta. Loro si mettono in posa.",
          "Arrivano a valanga: {A} alza l'antenna del furgone e suona il jingle del telegiornale. Cambiano canale."],
        perde: ["La mandria vuole andare in onda: si accalca sul furgone e lo ribalta. {A} esce col microfono."],
        ferito: ["Nel furgone scosso dalla mandria {A} inciampa nei cavi: capocciata al microfono."],
        male: ["La mandria resta davanti all'obiettivo del furgone: {A} deve intervistarla fino a sera."]
      },
      notte: {
        ok: ["Notte: {A} dorme sulla poltrona della regia del furgone, con la finestra sul parco spento.",
          "Fruscii tra le palme: {A} accende il riflettore da studio. I raptor, in diretta, scappano timidi."],
        perde: ["Di notte uno pterodattilo si porta via l'antenna col tettuccio: {A} saluta il furgone senza tetto."],
        ferito: ["{A} passa la notte con le cuffie in testa: al mattino sente solo il fruscio della radio."],
        male: ["La batteria del furgone si scarica e il portellone elettrico non si apre: {A} resta lì."]
      } },
    "Casa delle Farfalle": { tag: "",
      mandria: {
        ok: ["Zampe sul prato: {A} apre la casa delle farfalle e mille ali sfrecciano in faccia alla mandria.",
          "Il branco punta qui: {A} si fa coprire di farfalle e pare un cespuglio fiorito. Passano oltre."],
        perde: ["La mandria sfonda i teli: le farfalle volano via in gita e della casa resta un palo. {A} va oltre."],
        ferito: ["Per la mandria {A} si infila nella serra: una farfalla fa il solletico e parte uno starnuto infinito."],
        male: ["La mandria si incanta davanti alle farfalle e non se ne va: {A} resta dentro fino ai soccorsi."]
      },
      notte: {
        ok: ["Cala la notte: {A} dorme nella casa delle farfalle, con una farfalla blu posata sul naso.",
          "Qualcuno annusa i teli: {A} accende la lucina e mille ali fanno ombre enormi. I raptor scappano."],
        perde: ["Di notte il vento gonfia i teli come vele e la casa delle farfalle decolla: {A} resta a terra."],
        ferito: ["Le farfalle lasciano la polvere delle ali su {A}, che la mattina non smette più di starnutire."],
        male: ["La porta a tenda della casa si annoda: {A} resta tra le farfalle finché arriva il giardiniere."]
      } },
    "Cespuglio": { tag: "",
      mandria: {
        ok: ["Arriva la mandria: {A} si butta in un cespuglio pieno di spine, e i triceratopi preferiscono scansarlo.",
          "Il branco passa: {A} si fa piccolo nel cespuglio e un cucciolo coglie una mora e gliela porge."],
        perde: ["Un triceratopo si mangia il cespuglio in due bocconi: {A} resta in mezzo al prato e corre altrove."],
        ferito: ["Dentro il cespuglio per la mandria, {A} scopre che erano ortiche: si gratta per due chilometri."],
        male: ["La mandria bruca tutto intorno al cespuglio per ore: {A} non osa uscire e il parco chiude."]
      },
      notte: {
        ok: ["Cala la notte: nel cespuglio {A} dorme tra le foglie e i raptor, al buio, passano a un palmo.",
          "Versi nel buio: il cespuglio è pieno di lucciole e {A} ha la lampada più bella del parco."],
        perde: ["Di notte un collo lungo trova il cespuglio saporito e lo sradica: {A} si sveglia senza tetto."],
        ferito: ["{A} passa la notte nel cespuglio: al mattino le zanzare hanno disegnato una mappa sul braccio."],
        male: ["Di notte le spine del cespuglio agganciano i vestiti di {A}: serve un guardiano con le forbici."]
      } },
    "Scatolone di Cartone": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si mette lo scatolone sopra la testa e cammina piano. Passano senza notare.",
          "Branco in corsa: {A} disegna due occhiacci sullo scatolone e il triceratopo si scansa."],
        perde: ["Un triceratopo ci mette sopra una zampa: lo scatolone diventa un tappetino piatto, {A} fuori."],
        ferito: ["Nello scatolone, per schivare la mandria, {A} rotola: un pezzo di nastro adesivo in testa."],
        male: ["Il branco spinge lo scatolone giù per la discesa: {A} finisce in cima a un covone e ci resta."]
      },
      notte: {
        ok: ["Fa notte: nello scatolone {A} si arrotola con le patatine e il rumore dei raptor resta fuori.",
          "Un T-Rex annusa lo scatolone di {A}: sente solo cartone, sbadiglia e se ne va."],
        perde: ["Comincia a piovere: lo scatolone si ammoscia come un biscotto nel latte e {A} cerca altro."],
        ferito: ["Ginocchia in gola tutta la notte: {A} esce dallo scatolone camminando come un granchio."],
        male: ["Di notte un corriere chiude lo scatolone col nastro: {A} finisce sullo scaffale più alto del parco."]
      } },
    "Ombrellone": { tag: "",
      mandria: {
        ok: ["La mandria in arrivo: {A} apre l'ombrellone di colpo e il triceratopo davanti inchioda e sterza.",
          "Passa il branco: {A} si accuccia sotto l'ombrellone e loro, vedendo righe gialle e rosse, cambiano rotta."],
        perde: ["La mandria infilza l'ombrellone e lo porta via come un cappello da festa: {A} resta col manico."],
        ferito: ["Sotto l'ombrellone, al passaggio della mandria, {A} si ritrova il manico sul piede."],
        male: ["La mandria sbatte contro l'ombrellone che decolla: {A} atterra in un isolotto in mezzo al lago."]
      },
      notte: {
        ok: ["Notte di pioggia: {A} pianta l'ombrellone come una tenda e ride dei raptor che si bagnano.",
          "Occhi nel buio: {A} fa ruotare l'ombrellone a righe, i velociraptor si incantano e vanno via in tondo."],
        perde: ["Di notte il vento strappa l'ombrellone dalle mani di {A} e lo manda sul laghetto come un veliero."],
        ferito: ["Sotto l'ombrellone {A} dorme con un piede fuori: le zanzare ci fanno la cena."],
        male: ["La notte l'ombrellone si richiude su {A}: per uscire si aspettano le guardie."]
      } },
    "Cabina Telefonica": { tag: "",
      mandria: {
        ok: ["La mandria arriva: dalla cabina {A} fa squillare tutti i telefoni del parco e loro vanno a cercarli.",
          "Branco in corsa: {A} si stringe nella cabina telefonica mentre le zampe passano a un pelo dal vetro."],
        perde: ["Un triceratopo urta la cabina e se la porta a spasso sul corno: {A} scende alla prima curva."],
        ferito: ["Nella cabina urtata, la cornetta gira e lega {A} al filo: si slega dopo mezz'ora di giri."],
        male: ["La mandria appoggia il fianco alla cabina: {A} resta dentro e chiama aiuto con l'unico gettone."]
      },
      notte: {
        ok: ["Fa buio: nella cabina accesa {A} dorme in piedi come un cavallo, e i raptor non aprono le porte.",
          "Un verso nel buio: {A} alza la cornetta e sente la voce registrata. La ripete a un raptor, che fugge."],
        perde: ["La cabina va in corto e si riempie di scintille: {A} esce di corsa e la lascia lampeggiare."],
        ferito: ["{A} dorme con l'orecchio sulla cornetta: al mattino sente solo «tu tu tu»."],
        male: ["La porta della cabina si blocca: {A} telefona alla mamma a lungo, fino all'arrivo dei soccorsi."]
      } },
    "Armadio dei Costumi": { tag: "",
      mandria: {
        ok: ["La mandria passa: {A} esce dall'armadio con addosso un costume da triceratopo, e il branco saluta.",
          "Arriva il branco: {A} si infila tra le maschere dell'armadio e i dinosauri scambiano tutto per bucato."],
        perde: ["La mandria travolge l'armadio: piovono tutù e parrucche, e {A} scappa con un mantello da mago."],
        ferito: ["Nell'armadio dei costumi la mandria fa cadere gli attaccapanni su {A}: un bernoccolo da pirata."],
        male: ["La mandria si appoggia alle ante dell'armadio: {A} resta dentro a provare cappelli fino ai soccorsi."]
      },
      notte: {
        ok: ["Di notte i raptor curiosano: {A} si mette un costume da T-Rex nell'armadio, e loro fanno l'inchino.",
          "Buio e versi: nell'armadio dei costumi {A} dorme su un mucchio di pellicce di peluche, come in un letto reale."],
        perde: ["Di notte un cucciolo entra nell'armadio e si porta via tutto, ante comprese. {A} va altrove."],
        ferito: ["Sul costume di lana dell'armadio {A} dorme tutta la notte: al mattino gratta come una scimmietta."],
        male: ["La chiave dell'armadio gira da fuori: {A} passa la notte al caldo, con un casco da astronauta."]
      } },
    "Bidone della Spazzatura": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si cala nel bidone, mette il coperchio e loro arricciano il naso e sterzano.",
          "Branco in corsa: nel bidone {A} fa un BOM col coperchio e il primo triceratopo inchioda di colpo."],
        perde: ["Un triceratopo dà un calcio al bidone, che rotola giù in fondo al burrone, {A} salta fuori."],
        ferito: ["Nel bidone, al passaggio della mandria, {A} si ritrova con una buccia di banana in testa."],
        male: ["La mandria ribalta il bidone col coperchio sotto: {A} resta dentro come sotto una campana."]
      },
      notte: {
        ok: ["Notte: nel bidone {A} dorme col coperchio socchiuso, e l'odore è così forte che i raptor evitano.",
          "Un raptor solleva il coperchio: {A} fa «buu!» dal fondo e quello salta fino alla luna."],
        perde: ["Di notte un cucciolo di T-Rex svuota il bidone e lo usa come cappello: {A} resta fuori."],
        ferito: ["Il profumo del bidone resta addosso a {A}: le zanzare fanno la fila."],
        male: ["All'alba il camion si porta via il bidone: {A} finisce ai cassoni del parco e aspetta lì."]
      } },
    "Panchina": { tag: "",
      mandria: {
        ok: ["La mandria in arrivo: {A} si mette sulla panchina col giornale in faccia. Passano senza disturbare.",
          "Il branco passa: {A} si infila sotto la panchina, e un triceratopo ci sosta a leggere l'orario."],
        perde: ["{A} si alza appena in tempo: un triceratopo si siede sulla panchina e restano solo le gambe di ferro."],
        ferito: ["Sotto la panchina, al passaggio della mandria, {A} si alza di scatto e dà una testata allo schienale."],
        male: ["La mandria si siede tutta intorno alla panchina: {A} passa la giornata a dare briciole ai piccioni."]
      },
      notte: {
        ok: ["Notte di versi: {A} si stende sulla panchina e un cucciolo ci sale a fare da cuscino caldo.",
          "Buio e occhi: {A} dorme sulla panchina, immobile, e i raptor credono sia una statua del parco."],
        perde: ["Di notte uno stegosauro aggancia la panchina con la coda: {A} rotola nell'erba e la saluta."],
        ferito: ["Sulla panchina di legno {A} passa la notte: al mattino si alza scricchiolando come una sedia vecchia."],
        male: ["Piove tutta la notte: {A} si incolla alla panchina appena verniciata e aspetta il custode."]
      } },
    "Bagno Chimico": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si chiude nel bagno chimico e l'odore li fa allargare di dieci metri.",
          "Branco in corsa: {A} dal bagno chimico sbatte la porta a ritmo e loro, scandalizzati, passano oltre."],
        perde: ["Un triceratopo lo urta: il bagno chimico fa un capitombolo e resta nel fango, {A} ne esce in tempo."],
        ferito: ["Nel bagno chimico che dondola, {A} si arrotola nella carta: esce come una mummia a metà."],
        male: ["Il bagno chimico si ribalta con la porta sotto: {A} resta là dentro fino alla gru."]
      },
      notte: {
        ok: ["Fa notte: {A} fa un pisolino nel bagno chimico, e nessun muso si avvicina a quella porta azzurra.",
          "Un raptor bussa al bagno chimico: {A} grida «un momento!» e quello arrossisce e va via."],
        perde: ["Un T-Rex curioso rovescia il bagno chimico come un barattolo: si sfascia e {A} scappa."],
        ferito: ["{A} passa la notte a naso tappato: adesso parla come da un tubo."],
        male: ["La maniglia del bagno chimico si stacca in mano a {A}: si esce quando arriva il tecnico."]
      } },
    "Statua di Dinosauro Cava": { tag: "",
      mandria: {
        ok: ["La mandria passa: {A} entra nella statua cava e il branco saluta il vecchio amico di pietra.",
          "Arriva il branco: {A} si nasconde nella pancia della statua e ruggisce dentro. Il branco scappa."],
        perde: ["Un triceratopo geloso incorna la statua di dinosauro e {A} esce dalle macerie di cartapesta."],
        ferito: ["Nella statua cava il passaggio della mandria fa rimbombare tutto: a {A} resta il fischio nelle orecchie."],
        male: ["La mandria si affeziona alla statua e si accampa lì: {A} resta nella pancia finché ripartono."]
      },
      notte: {
        ok: ["Fa notte: nella statua cava {A} russa forte e i raptor fuori pensano che il dinosauro stia dormendo.",
          "Versi nel buio: dalla bocca della statua {A} guarda le stelle, al caldo nella pancia."],
        perde: ["Di notte un T-Rex vuole sfidare la statua: la stacca dal piedistallo e {A} scivola fuori."],
        ferito: ["Nella statua cava {A} dorme in equilibrio sulla coda finta: al mattino ha un crampo dappertutto."],
        male: ["Di notte la statua cava diventa un nido: uno pterodattilo ci sta sopra e {A} resta dentro."]
      } },
    "Coperta sulla Testa": { tag: "",
      mandria: {
        ok: ["La mandria arriva: con la coperta sulla testa {A} si finge un masso, e i triceratopi fanno il giro.",
          "Passa il branco: {A} si copre fino ai piedi. La mandria vede un fantasma a quadretti e scappa."],
        perde: ["Un triceratopo infilza la coperta e la porta via come una bandiera: {A} corre in cerca d'altro."],
        ferito: ["Con la coperta sugli occhi per non vedere la mandria, {A} centra un palo: bernoccolo in fronte."],
        male: ["Il branco si ferma a dormire sulla coperta di {A}: non si esce da sotto fino al mattino."]
      },
      notte: {
        ok: ["Buio e ruggiti: sotto la coperta {A} applica la legge dei bambini, se non si vede il T-Rex non c'è.",
          "Due occhi nel buio: sotto la coperta {A} trema, un cucciolo ci si infila e fa le fusa."],
        perde: ["Di notte un T-Rex usa la coperta come tovagliolo e se ne va col collo pieno: {A} resta in pigiama."],
        ferito: ["Sotto la coperta di lana {A} passa la notte: al mattino ha i capelli dritti per l'elettricità."],
        male: ["Sotto la coperta {A} dorme fino al pomeriggio: l'ultimo autobus per l'uscita è andato."]
      } },
    "Pianta di Banane": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si nasconde sotto le foglie giganti della banana e loro passano a naso in su.",
          "Branco in corsa: {A} scuote la pianta, cadono banane, e i triceratopi si fermano a fare la scorpacciata."],
        perde: ["La mandria si mangia la pianta intera, foglie e tutto: {A} resta con una sola banana in mano."],
        ferito: ["Dietro il banano, al passaggio della mandria, {A} scivola su una buccia: gomito viola."],
        male: ["Il branco fiuta le banane e non si muove: {A} resta in cima alla pianta, a sbucciare."]
      },
      notte: {
        ok: ["Piove a secchi: {A} si ripara sotto una foglia di banano grande come un lenzuolo. E cena a banane.",
          "Un raptor curiosa: {A} scuote il banano, quello si prende un casco in testa e se ne va offeso."],
        perde: ["Di notte uno stegosauro fa lo spuntino di banane, mangiando il tetto di {A}. Si cambia posto."],
        ferito: ["I ragni del banano passeggiano su {A}: parte il ballo dello sgrullone."],
        male: ["Di notte {A} scivola su una buccia in un buco morbido tra le radici: ci sta bene, ma non ne esce."]
      } },
    "Cuccia del Cane": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si infila nella cuccia a quattro zampe e abbaia forte. Il branco gira al largo.",
          "Passa il branco: {A} si infila nella cuccia e il cane del parco si stringe un po'. ¦ Per gli ospiti si fa."],
        perde: ["Un triceratopo ci inciampa e la cuccia diventa stuzzicadenti: {A} sguscia via tra le schegge."],
        ferito: ["Nella cuccia per la mandria {A} dimentica fuori i piedi: un triceratopo glieli lecca."],
        male: ["La mandria fa il pisolino davanti alla cuccia: {A} resta a quattro zampe a fare il cane da guardia."]
      },
      notte: {
        ok: ["Di notte {A} si accoccola nella cuccia: il cane, rimasto fuori, monta la guardia e nessun raptor passa.",
          "Buio e versi: nella cuccia {A} dorme con un osso di gomma sotto la testa. ¦ Cuscino ufficiale."],
        perde: ["Di notte un cucciolo di T-Rex porta via in bocca la cuccia: {A} rotola fuori in calzini."],
        ferito: ["{A} passa la notte nella cuccia tra le pulci: al mattino si gratta dietro l'orecchio col piede."],
        male: ["Nella cuccia {A} si addormenta a ciambella e non si srotola più: servono due guardiani e un cric."]
      } },
    "Piscinetta delle Palline": { tag: "",
      mandria: {
        ok: ["La mandria in arrivo: {A} si tuffa tra le palline fino al naso. Nessun dinosauro nota la differenza.",
          "Arriva il branco: {A} lancia manciate di palline rosse e i triceratopi scivolano come sui pattini."],
        perde: ["Un triceratopo fa il bagno nella piscinetta e le palline volano via: {A} resta sul fondo vuoto."],
        ferito: ["Sotto il mare di palline, al passaggio della mandria, {A} ne riceve una sul naso: ora è rosso."],
        male: ["La mandria gioca a palline fino a sera: {A} respira con una cannuccia, là sotto, e tiene il punteggio."]
      },
      notte: {
        ok: ["Notte di versi: {A} si seppellisce tra le palline fino al mento e dorme. Il raptor vede solo colori.",
          "Buio e occhi: {A} accende la luce della piscinetta e le palline sembrano coriandoli. Si dorme."],
        perde: ["Di notte un cucciolo buca la piscinetta con gli artigli: {A} si ritrova sul telo vuoto."],
        ferito: ["{A} dorme tra le palline: al mattino ne ha una in ogni tasca e due nelle scarpe, che non escono più."],
        male: ["Di notte il custode chiude la piscinetta col telone: {A} sta là sotto a sognare fino a chissà quando."]
      } },
    "Telo da Picnic": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si avvolge nel telo a quadretti e passa per una tovaglia abbandonata.",
          "Branco in corsa: {A} sventola il telo da picnic come un torero e i triceratopi ci passano di fianco."],
        perde: ["Un triceratopo si porta via il telo sul corno, come un mantello: {A} resta col panino in mano."],
        ferito: ["Sotto il telo, mentre passa il branco, {A} finisce col sedere nella maionese avanzata."],
        male: ["La mandria si accomoda sul telo per il picnic: {A} non si muove da lì sotto fino a sera."]
      },
      notte: {
        ok: ["Fa notte: {A} si tira il telo fin sotto il mento e dorme sotto le stelle, coi panini accanto.",
          "Un raptor annusa il telo: {A} gli offre un tramezzino da sotto, lui lo prende e se ne va."],
        perde: ["Le formiche si portano via il telo da picnic in processione: {A} le saluta."],
        ferito: ["Una fetta di salame del picnic resta incollata alla fronte di {A}."],
        male: ["Il vento arrotola il telo da picnic con {A} dentro, come una piadina: si aspettano i guardiani."]
      } },
    "Bancone delle Informazioni": { tag: "",
      mandria: {
        ok: ["La mandria rallenta: {A} dal bancone mostra la mappa con una freccia «a sinistra». Vanno a sinistra.",
          "Passa il branco: {A} si infila sotto il bancone tra le mappe, e il branco legge e tira dritto."],
        perde: ["La mandria passa dritta attraverso il bancone: piovono depliant e {A} corre via con una mappa."],
        ferito: ["Sotto il bancone per la mandria, {A} si fa cadere in testa la campanella del servizio."],
        male: ["La mandria si mette in coda al bancone per le informazioni: {A} risponde a tutti fino al tramonto."]
      },
      notte: {
        ok: ["Di notte spunta un raptor: {A} suona il campanello del bancone e quello scappa per il DLIN.",
          "Fa buio: {A} si costruisce un letto di depliant sotto il bancone e dorme col numero di turno in mano."],
        perde: ["Di notte uno stegosauro rovescia il bancone: {A} resta col solo cartello «Chiuso» in mano."],
        ferito: ["Sotto il bancone {A} dorme sul cuscinetto dell'inchiostro: al mattino ha le orecchie blu."],
        male: ["La saracinesca del bancone scende di notte: {A} sta dietro a timbrare moduli finché torna il personale."]
      } },
    "Cartellone Pubblicitario": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si mette dietro il cartellone col T-Rex disegnato e loro fanno dietrofront.",
          "Branco in corsa: dietro il cartellone del gelato {A} li guarda fermarsi a leccare il disegno."],
        perde: ["La mandria passa dritta attraverso il cartellone: coriandoli di carta, e {A} si sposta."],
        ferito: ["Dietro il cartellone, mentre passa il branco, la colla fresca incolla i capelli di {A} al legno."],
        male: ["La mandria spinge il cartellone, che cade su {A} come un coperchio: si aspetta sotto il gelato."]
      },
      notte: {
        ok: ["Fa notte e piove: dietro il cartellone {A} non si bagna e sogna il panino disegnato.",
          "Occhi nel buio: {A} accende le luci del cartellone e i raptor si fermano a leggere le offerte."],
        perde: ["Il vento stacca il cartellone, che vola via come un aquilone: {A} resta col palo."],
        ferito: ["{A} appoggia la guancia sul cartellone fresco e si porta via «SCONTO 50%»."],
        male: ["Di notte gli operai incartano il cartellone col nuovo poster: {A} resta sotto fino a domani."]
      } },
    "Sacco a Pelo": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si chiude nel sacco a pelo, immobile, e loro scambiano il sacco per un tronco.",
          "Branco in corsa: {A} saltella via nel sacco come in una gara e loro si fermano a tifare."],
        perde: ["Un triceratopo afferra il sacco per il cordino: se lo porta via appeso al corno, {A} sguscia."],
        ferito: ["Nel sacco, al passaggio della mandria, {A} rotola: la cerniera resta sul mento."],
        male: ["La mandria si sdraia accanto al sacco: {A} non osa uscire, e russa pure la mandria."]
      },
      notte: {
        ok: ["Fa notte: nel sacco a pelo {A} si infila fino al naso e dorme di un sonno che non sente nessuno.",
          "Un raptor spinge il sacco col muso: dentro {A} russa così forte che lui fugge spaventato."],
        perde: ["Di notte una famiglia di procioni si prende il sacco a pelo: {A} glielo lascia, sono in cinque."],
        ferito: ["Nel sacco a pelo {A} si sveglia con una lumaca sulla pancia. Che solletico."],
        male: ["La cerniera si incastra: {A} fa il bruco fino all'arrivo dei guardiani, e poi ancora un po'."]
      } },
    "Amaca": { tag: "",
      mandria: {
        ok: ["La mandria passa: {A} dondola nell'amaca tra due palme, in alto. I triceratopi guardano invidiosi.",
          "Arriva il branco: l'amaca gira, {A} si avvolge come un involtino e i dinosauri credono sia un frutto."],
        perde: ["Un collo lungo si impiglia nell'amaca e se la porta via: {A} atterra sulle foglie e la saluta."],
        ferito: ["Dall'amaca, al passaggio della mandria, {A} cade di pancia e resta senza fiato."],
        male: ["La mandria dondola l'amaca e {A} vola su un ramo altissimo: da lì non si scende senza una scala."]
      },
      notte: {
        ok: ["Di notte {A} dorme nell'amaca: sotto passano raptor e rane, ma nessuno alza la testa.",
          "Buio e versi: nell'amaca {A} si dondola piano, conta le stelle e si addormenta a metà della terza."],
        perde: ["Di notte un cucciolo di T-Rex fa l'altalena sull'amaca di {A}: la corda si spezza, e lui se ne va."],
        ferito: ["Nell'amaca {A} dorme a forma di banana: al mattino la schiena non si raddrizza."],
        male: ["Di notte l'amaca si attorciglia: {A} penzola come un salame fino alla colazione dei guardiani."]
      } },
    "Aiuola di Fiori": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si sdraia tra i fiori alti e i triceratopi, sensibili al polline, sterzano.",
          "Branco in corsa: nell'aiuola {A} mette un tulipano in testa e loro passano senza pestare il bel prato."],
        perde: ["La mandria fa un pranzo di petali: l'aiuola diventa terra nuda e {A} se ne va con un gambo."],
        ferito: ["Tra i fiori, al passaggio della mandria, {A} infila la mano in un nido di api: dito gonfio."],
        male: ["La mandria si ferma ad annusare l'aiuola per ore: {A} non si muove più dalle rose."]
      },
      notte: {
        ok: ["Fa notte: nell'aiuola {A} dorme tra le margherite profumate e i nasi curiosi sentono solo fiori.",
          "Un T-Rex annusa l'aiuola e ha un colpo di allergia: scappa soffiando, e {A} si rigira."],
        perde: ["Di notte un cucciolo fa il bagno di terra nell'aiuola e la spiana: {A} trasloca."],
        ferito: ["{A} si sveglia nell'aiuola con le guance gialle di polline: sembra un tuorlo."],
        male: ["Alle quattro partono gli irrigatori e il cancello si chiude: {A} aspetta nel capanno dei fiori."]
      } },
    "Tunnel per Bambini": { tag: "",
      mandria: {
        ok: ["La mandria in corsa: {A} si infila nel tunnel colorato. I triceratopi non entrano, sono taglia XXL.",
          "Arriva il branco: nel tunnel dei bambini {A} fa «cucù» dall'altra parte. Il primo si confonde e devia."],
        perde: ["Un triceratopo calpesta il tunnel: si appiattisce come una fisarmonica, {A} esce dal fondo."],
        ferito: ["Nel tunnel stretto {A} scappa dalla mandria a gattoni: ne esce color pomodoro e senza fiato."],
        male: ["La mandria si mette alle due uscite del tunnel: {A} fa il verme colorato fino a domattina."]
      },
      notte: {
        ok: ["Di notte {A} dorme nel tunnel giallo e verde, e i raptor pensano che sia un verme gigante. Via.",
          "Piove: nel tunnel dei bambini {A} sta al riparo e un cucciolo ci si infila per dormire accanto."],
        perde: ["Di notte un collo lungo mangia il tunnel come liquirizia: {A} esce da sotto e cambia riparo."],
        ferito: ["Nel tunnel {A} dorme in ginocchio: al mattino cammina come una papera per mezz'ora."],
        male: ["Di notte il tunnel rotola giù con {A} dentro: fine corsa tra i rovi, e da lì si aspetta l'elicottero."]
      } },
    "Mucchio di Foglie": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si tuffa nel mucchio di foglie e sparisce. Loro passano sul sentiero accanto.",
          "Branco in corsa: {A} butta per aria le foglie, loro si distraggono a prenderle col naso."],
        perde: ["I triceratopi fanno vento e tutte le foglie volano via: {A} corre a cercare un altro nascondiglio."],
        ferito: ["Nel mucchio di foglie, mentre passa il branco, {A} si siede su un riccio di castagna."],
        male: ["La mandria si tuffa a giocare nel mucchio di foglie e non smette più: {A} resta sul fondo fino a domani."]
      },
      notte: {
        ok: ["Fa notte: {A} dorme sotto le foglie come un riccio, al caldo, e i raptor le credono solo foglie.",
          "Versi nel buio: un passo fa «crac» sulle foglie, {A} grida «chi è?» e quello scappa."],
        perde: ["Di notte un colpo di vento soffia via il mucchio: {A} si ritrova in pigiama sul sentiero."],
        ferito: ["{A} si sveglia con un nido di foglie nei capelli e un passero che ci abita."],
        male: ["Il giardiniere all'alba carica il mucchio sul camion: {A} finisce nel compost del parco."]
      } },
    "Cabina delle Fototessere": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} chiude la tendina della cabina e scatta. Il flash abbaglia il primo, e sterzano.",
          "Passa il branco: nella cabina {A} si fa quattro foto, e sulla terza c'è un triceratopo che fa le corna."],
        perde: ["La mandria travolge la cabina delle fototessere: {A} esce con quattro foto e nessun tetto."],
        ferito: ["Nella cabina il passaggio della mandria fa partire il flash venti volte: {A} vede solo pallini."],
        male: ["La mandria appoggia un fianco sulla porta della cabina: {A} fa fototessere fino alla fine del rullino."]
      },
      notte: {
        ok: ["Notte di occhi: {A} scatta un flash ogni volta che sente un verso. I raptor, accecati, si arrendono.",
          "Buio e rumori: {A} dorme sullo sgabello della cabina, con la tendina chiusa e la scritta «occupato»."],
        perde: ["Di notte un T-Rex vuole la sua fototessera: spacca la cabina, e {A} esce con le foto in mano."],
        ferito: ["Sullo sgabello girevole della cabina {A} passa la notte: al mattino cammina in tondo."],
        male: ["La cabina si blocca e non sputa le foto: {A} si rifiuta di uscire senza. Il parco chiude."]
      } },
    "Ascensore Fermo": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} chiude le porte dell'ascensore e sente solo la musichetta. Passano fuori.",
          "Branco in corsa: {A} preme l'allarme dell'ascensore e il DRIIIN li manda a gambe levate."],
        perde: ["Un triceratopo appoggia il corno sulle porte e le piega: l'ascensore è inutile e {A} esce dal tetto."],
        ferito: ["Nell'ascensore urtato dal branco {A} sbatte sui tasti: i numeri dei piani restano stampati in fronte."],
        male: ["La mandria blocca le porte: {A} resta tra due piani con la musica in ascensore fino a domani."]
      },
      notte: {
        ok: ["Fa buio: nell'ascensore fermo {A} dorme a porte chiuse, e nessun muso trova il pulsante.",
          "Un raptor pigia il bottone: le porte si aprono, {A} fa «piano terra, si scende» e quello va."],
        perde: ["Di notte l'ascensore scende nella cantina allagata: {A} salta fuori in tempo e lo lascia a mollo."],
        ferito: ["{A} dorme in piedi nell'angolo dell'ascensore: al mattino ha il corrimano sulla schiena."],
        male: ["L'ascensore si ferma tra i due piani e la lampadina si spegne: {A} aspetta il tecnico."]
      } },
    "Tavolino del Bar": { tag: "",
      mandria: {
        ok: ["La mandria in arrivo: {A} rovescia il tavolino del bar e ci si mette dietro come uno scudo. Passano.",
          "Passa il branco: sotto il tavolino {A} porge il caffè a un triceratopo, che ringrazia e va."],
        perde: ["La mandria usa il tavolino del bar come zerbino: {A} salva solo la zuccheriera."],
        ferito: ["Sotto il tavolino per la mandria {A} si rovescia addosso il cappuccino: baffi di schiuma."],
        male: ["La mandria fa la fila al bar: {A} resta sotto il tavolino finché servono l'ultimo caffè."]
      },
      notte: {
        ok: ["Di notte {A} dorme sotto il tavolino con la tovaglia fino a terra: il raptor crede sia chiuso e va via.",
          "Buio e versi: {A} mette in fila tre tavolini del bar e fa un tetto. Dentro c'è posto per un cucciolo."],
        perde: ["Di notte il vento porta via il tavolino come un disco volante, e {A} resta col cucchiaino."],
        ferito: ["{A} dorme con la testa sul tavolino: al mattino ha il segno di una tazzina sulla fronte."],
        male: ["Di notte scatta l'antifurto del bar e scende la serranda: {A} resta dentro con le bustine di zucchero."]
      } },
    "Tappeto Arrotolato": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si infila nel tappeto arrotolato, e il branco salta il rotolo come un tronco.",
          "Passa il branco: {A} srotola il tappeto davanti a loro e i triceratopi, educati, ci camminano in fila."],
        perde: ["Un triceratopo si arrotola nel tappeto e se ne va vestito da involtino: {A} cerca un altro nascondiglio."],
        ferito: ["Nel tappeto per la mandria {A} rotola giù per la discesa: gira la testa fino a sera."],
        male: ["La mandria si sdraia sul tappeto arrotolato: {A} fa il ripieno dell'involtino per tutto il giorno."]
      },
      notte: {
        ok: ["Fa notte: {A} si arrotola nel tappeto come un cannolo, e i raptor non trovano dove annusare.",
          "Buio e pioggia: nel tappeto rosso {A} dorme al caldo, con il naso fuori da un lato."],
        perde: ["Di notte un cucciolo di T-Rex trascina via il tappeto coi denti: {A} si sveglia sul pavimento."],
        ferito: ["Nel tappeto polveroso {A} passa la notte: al mattino fa una raffica di starnuti da battaglia."],
        male: ["{A} si arrotola nel tappeto troppo bene: il mattino dopo ci vogliono tre guardiani per srotolare."]
      } },
    "Vasca dell'Idromassaggio": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si immerge nell'idromassaggio con solo il naso fuori, tra le bolle. Passano.",
          "Branco in corsa: {A} accende le bolle al massimo, la schiuma invade il viale e loro scivolano via."],
        perde: ["Un triceratopo si infila nella vasca per farsi le bolle: non ci sta, si crepa tutto, {A} esce."],
        ferito: ["Nella vasca urtata dalla mandria, {A} finisce col costume pieno di schiuma fino alle orecchie."],
        male: ["La mandria si sdraia intorno alla vasca a godersi il vapore: {A} si fa la pelle da prugna."]
      },
      notte: {
        ok: ["Notte fresca: {A} chiude a metà il coperchio della vasca e dorme al tepore, lontano dai denti.",
          "Occhi nel buio: {A} accende le luci colorate della vasca e i raptor, abbagliati, fanno marcia indietro."],
        perde: ["Un collo lungo si beve l'idromassaggio come una tisana e rompe la vasca. {A} va via."],
        ferito: ["{A} fa la nanna nell'acqua calda e le dita diventano uvetta."],
        male: ["Il coperchio della vasca si richiude a scatto: {A} resta nel vapore fino all'arrivo dei guardiani."]
      } },
    "Porta Senza Casa": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} chiude la porta senza casa e mette il chiavistello. I triceratopi, educati, bussano.",
          "Passa il branco: {A} apre la porta senza casa e dice «prego». Il primo entra, esce dietro e si perde."],
        perde: ["Un triceratopo passa attraverso la porta senza casa e se la porta via al collo: {A} resta senza riparo."],
        ferito: ["Nascondendosi dietro la porta dalla mandria, {A} si prende la maniglia in pancia."],
        male: ["La mandria resta davanti alla porta aspettando che qualcuno apra: {A} non osa e rimane fino a sera."]
      },
      notte: {
        ok: ["Di notte {A} appende alla porta il cartello «torno subito». I raptor aspettano, si stufano e se ne vanno.",
          "Versi nel buio: {A} si appoggia alla porta senza casa, la chiude a chiave e finalmente dorme."],
        perde: ["Di notte un T-Rex bussa troppo forte e sfonda la porta senza casa: {A} cambia indirizzo."],
        ferito: ["{A} passa la notte contro la porta: al mattino ha il collo storto e il segno del pomello."],
        male: ["Di notte {A} gira la chiave, che si spezza: resta a fare la guardia alla porta aspettando il fabbro."]
      } },
    "Guscio d'Uovo Gigante": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si mette dentro il guscio gigante e i triceratopi fanno attenzione all'uovo.",
          "Branco in corsa: {A} batte sul guscio da dentro, loro credono che nasca un piccolo e girano al largo."],
        perde: ["Un triceratopo inciampa nel guscio e lo sbriciola come un biscotto: {A} ne esce tra le schegge."],
        ferito: ["Nel guscio che rotola tra le zampe {A} fa quattro capriole: ora vede due di tutto."],
        male: ["La mandria decide di covare il guscio: {A} resta dentro al calduccio fino a chissà quando."]
      },
      notte: {
        ok: ["Fa notte: {A} dorme a pallina nel guscio come un pulcino, e i raptor tirano dritto.",
          "Un T-Rex mamma annusa il guscio: {A} fa «pio» e lei copre il guscio di foglie e va a cercare la pappa."],
        perde: ["Di notte il guscio scricchiola e si apre in due come un melone: {A} deve cercarsi un letto."],
        ferito: ["Il guscio è ancora appiccicoso: {A} si porta il giallo d'uovo sui calzini."],
        male: ["Uno pterodattilo porta il guscio nel suo nido: {A} resta lassù a fare merenda con la famiglia."]
      } },
    "Ombra di un Albero": { tag: "",
      mandria: {
        ok: ["La mandria arriva: {A} si mette nell'ombra dell'albero, immobile. Il tronco li fa sterzare tutti.",
          "Passa il branco: nell'ombra {A} sembra un tronco, e un collo lungo ci si appoggia a fare la pennichella."],
        perde: ["La mandria abbatte l'albero e l'ombra se ne va con lui: {A} si ritrova in pieno sole."],
        ferito: ["Nell'ombra per la mandria, {A} si appoggia a un formicaio: balla il twist senza musica."],
        male: ["La mandria fa la siesta all'ombra dell'albero: {A} sale sul ramo di sopra e fa la siesta fino ai soccorsi."]
      },
      notte: {
        ok: ["Fa notte: tutto è ombra, e {A} dorme ai piedi dell'albero. I raptor non sanno più dove cercare.",
          "Buio e occhi: {A} fa le ombre cinesi sul tronco e il cucciolo di stegosauro applaude con la coda."],
        perde: ["Cala la notte e l'ombra sparisce nel buio: {A} la cerca a tentoni e deve trovare un altro posto."],
        ferito: ["{A} dorme all'ombra dell'albero: al mattino ha la resina nei capelli, dritti come una cresta."],
        male: ["Di notte cade un ramo enorme e chiude tutto: {A} resta sotto le foglie ad aspettare il giardiniere."]
      } },
    "Buca nella Sabbia": { tag: "",
      mandria: {
        ok: ["Arriva la mandria: {A} si infila nella buca fino al collo. I triceratopi girano intorno a quella testa strana.",
          "Zoccoli in spiaggia: {A} fa un castello sopra la buca e il primo della mandria frena. ¦ Non si calpesta l'arte."],
        perde: ["La mandria passa sulla spiaggia e la buca si riempie di sabbia: {A} salta fuori un attimo prima."],
        ferito: ["Dalla buca, al passaggio della mandria, {A} si becca una palata di sabbia in ogni orecchio."],
        male: ["La mandria si sdraia al sole intorno alla buca: {A} si ritrova in spiaggia, in prima fila, e ci resta."]
      },
      notte: {
        ok: ["Cala il buio: la sabbia della buca è ancora calda di sole e {A} ci dorme come sotto una coperta.",
          "Di notte una tartarughina cade nella buca: {A} le scava una rampa e la accompagna al lago."],
        perde: ["Di notte sale l'acqua del lago e la buca diventa una vasca da bagno: {A} esce strizzando i calzini."],
        ferito: ["Notte nella buca: un granchio cerca compagnia e pizzica l'alluce di {A}."],
        male: ["Di notte {A} scava per stare più al largo: ora la buca è un pozzo e i soccorsi porteranno una scala."]
      } },
    "Poncho Mimetico": { tag: "",
      mandria: {
        ok: ["Branco vicino: {A} si infila il poncho a foglie. Un triceratopo prova a brucarlo, poi ci ripensa.",
          "Mandria alle spalle: {A} si accovaccia col poncho e pare un cespuglio. Passano a un palmo, ignari."],
        perde: ["Un triceratopo di corsa aggancia il poncho col corno: {A} lo vede sventolare via lontano."],
        ferito: ["Per la mandria {A} si butta a terra sopra un formicaio: il poncho nasconde, le formiche no."],
        male: ["La mandria mangia tutta l'erba intorno al poncho: {A} deve restare immobile fino a sera."]
      },
      notte: {
        ok: ["Notte di pioggia: {A} tira su il cappuccio del poncho e dorme come sotto una piccola tenda.",
          "Due raptor curiosi: {A} allarga il poncho e fa «uh-uh» come un gufo gigante. Tagliano la corda."],
        perde: ["Una famiglia di uccellini fa il nido dentro il poncho: {A} non ha cuore di sfrattarla."],
        ferito: ["{A} dorme nel poncho che prude: al mattino si gratta come un orso su un tronco."],
        male: ["Il poncho funziona troppo: di notte i guardiani passano e non vedono {A}, che resta lì ad aspettare."]
      } },
    "Mucchio di Cuscini": { tag: "",
      mandria: {
        ok: ["La mandria carica il mucchio di cuscini e ci rimbalza sopra. {A}, là sotto, sente solo dei gran «puf».",
          "Triceratopi in corsa: {A} lancia un cuscino, uno lo rilancia col corno. ¦ La battaglia finisce in parità."],
        perde: ["La mandria si porta via i cuscini infilati sulle corna: a {A} resta in mano una federa."],
        ferito: ["Al passaggio della mandria scoppia un cuscino: {A} sputa piume fino a sera, come un pollo."],
        male: ["La mandria trova morbido e si sdraia sul mucchio: {A} sta lì sotto, al calduccio, e non ha fretta."]
      },
      notte: {
        ok: ["Notte fonda: {A} prova tre cuscini, sceglie quello giusto e dorme come in un albergo.",
          "Di notte un cucciolo di triceratopo trema dal freddo: {A} gli cede il cuscino più grande e si addormentano."],
        perde: ["Nel buio un collo lungo si fa il letto coi cuscini, uno per ogni vertebra. Per {A} non ne avanza."],
        ferito: ["{A} passa la notte su dodici cuscini, tutti diversi: al mattino ha il collo storto da una parte."],
        male: ["{A} sprofonda nei cuscini alle nove di sera. A mezzogiorno è ancora lì: ancora cinque minuti."]
      } },
    "Baule dei Travestimenti": { tag: "",
      mandria: {
        ok: ["Si sentono le zampe: {A} esce dal baule col naso finto e i baffoni. I triceratopi non riconoscono nessuno.",
          "Branco in piazza: {A} si chiude nel baule e suona la trombetta di Carnevale. Spavento e dietrofront."],
        perde: ["La mandria calcia il baule: volano cappelli, barbe e nasi finti, e {A} rotola via con un tutù."],
        ferito: ["Nel baule chiuso al passaggio della mandria, {A} picchia la zucca sul coperchio. Parrucca e bozzo."],
        male: ["La mandria si siede sul coperchio del baule: {A} resta dentro a provare scarpe da pagliaccio."]
      },
      notte: {
        ok: ["Fa buio: {A} dorme nel baule su un letto di mantelli di velluto, col coperchio socchiuso.",
          "Un raptor gratta il baule: {A} salta su dal baule con la maschera da mostro. Quello sviene dal ridere."],
        perde: ["Le tarme giganti si mangiano costumi e baule: {A} si ritrova sul prato in pigiama."],
        ferito: ["{A} dorme con la barba finta addosso: al mattino è incollata e pizzica da matti."],
        male: ["La serratura del baule scatta nel sonno: {A} aspetta il mago che conosce la combinazione."]
      } },
    "Scivolo Coperto": { tag: "",
      mandria: {
        ok: ["Arriva la mandria: {A} si ferma a metà dello scivolo e la sente passare sotto, come un temporale.",
          "Un piccolo triceratopo si infila nello scivolo: {A} lo spinge giù e la mamma, grata, sposta la mandria."],
        perde: ["Un corno aggancia lo scivolo e la mandria se lo porta via come un cannocchiale: {A} scende al volo."],
        ferito: ["La mandria urta lo scivolo, {A} parte a pancia in giù e atterra di naso."],
        male: ["La mandria fa la fila allo scivolo: {A} fa salire uno per volta, e la fila ricomincia sempre da capo."]
      },
      notte: {
        ok: ["Di notte un raptor prova a salire dallo scivolo e scivola giù. Riprova. {A} si addormenta contandolo.",
          "Cala la notte: {A} si sdraia nel tubo dello scivolo, dove le stelle si vedono da un buco solo, tutte per sé."],
        perde: ["Di notte un collo lungo scambia lo scivolo per una cannuccia e lo porta al lago: {A} resta all'aperto."],
        ferito: ["{A} dorme in cima allo scivolo, si gira e arriva giù di sedere: per due giorni cammina a gambe larghe."],
        male: ["Di notte {A} trova nello scivolo il letto perfetto: i soccorsi possono chiamare, ma nessuno scende."]
      } },
    "Botte Vuota": { tag: "",
      mandria: {
        ok: ["La mandria è vicina: {A} si chiude nella botte. Un triceratopo la annusa: aceto. Se ne vanno tutti.",
          "La mandria calcia la botte, che rotola fino al prato: {A} sbuca da dentro e fa l'inchino. ¦ Applausi, zero."],
        perde: ["La mandria passa sulla botte e ne fa stuzzicadenti: {A} era già dietro l'albero."],
        ferito: ["La mandria fa rotolare la botte per tutto il viale: {A} esce e continua a camminare in tondo."],
        male: ["Un triceratopo si siede sul coperchio della botte: {A} aspetta al fresco, con un buco per il panorama."]
      },
      notte: {
        ok: ["Nella notte {A} parla dentro la botte: esce un vocione da orco e i raptor corrono dalla mamma.",
          "Piove, di notte: {A} mette la botte su un fianco e dorme all'asciutto, col rumore delle gocce sul legno."],
        perde: ["Di notte la botte rotola giù per la collina da sola e finisce nel lago: {A} le augura buon viaggio."],
        ferito: ["Notte nella botte: al mattino {A} ha la schiena tonda e puzza di aceto da lontano."],
        male: ["{A} si infila nella botte per la notte, e uscire è un altro discorso: i soccorsi porteranno il burro."]
      } },
    "Carrello della Lavanderia": { tag: "",
      mandria: {
        ok: ["Un boato di zampe: {A} si tuffa nel carrello sotto le lenzuola e rotola in discesa, lontano da tutti.",
          "Triceratopi in corridoio: {A} solleva il lenzuolo dal carrello come un fantasma. Il primo si spaventa e gira."],
        perde: ["La mandria aggancia il carrello e lo porta in gita in mezzo al viale: {A} salta giù a metà."],
        ferito: ["Nel carrello lanciato per la mandria, {A} si scontra con un palo: naso a patata."],
        male: ["La mandria spinge il carrello in un fosso: {A} resta lì tra i calzini spaiati, comodamente."]
      },
      notte: {
        ok: ["Notte: {A} dorme nel carrello tra lenzuola profumate, con le ruote bloccate. ¦ Culla deluxe.",
          "Versi fuori: {A} fa cigolare le ruote del carrello, urlano come un mostro e i raptor se ne vanno."],
        perde: ["Un raptor insonne scopre il carrello e se lo porta a spasso per gioco: {A} si sveglia sulle foglie."],
        ferito: ["{A} dorme nel carrello col calzino di uno sconosciuto sulla faccia: al risveglio tossisce."],
        male: ["Il freno si molla nel sonno: {A} rotola fino al laghetto e lì aspetta, tra le lenzuola a mollo."]
      } },
    "Vaso da Giardino": { tag: "",
      mandria: {
        ok: ["Mandria sul viale: {A} si accuccia nel vaso con un ciuffo d'erba in testa. ¦ Annaffiatura compresa.",
          "Un triceratopo della mandria strappa il ciuffo dal vaso, vede {A}, si imbarazza e lo rimette a posto."],
        perde: ["Una codata della mandria e il vaso è in mille cocci: {A} se ne va con un geranio in mano."],
        ferito: ["La mandria sfiora il vaso, che gira come una trottola: {A} vede doppi anche i triceratopi."],
        male: ["La mandria bruca il prato tutto intorno al vaso: {A} ci resta a fare la pianta, e comincia a piacere."]
      },
      notte: {
        ok: ["Di notte {A} si rannicchia nel vaso. Una lucciola ci entra per sbaglio e resta a fare da abat-jour.",
          "Notte e raptor in giardino: {A}, nel vaso, sta così immobile che uno ci appoggia la schiena e si addormenta."],
        perde: ["Di notte un collo lungo si porta via il vaso da mettere sul balcone: {A} esce prima del trasloco."],
        ferito: ["Notte nel vaso sulla terra umida: al mattino {A} starnuta margherite."],
        male: ["Di notte il giardiniere automatico annaffia e concima il vaso: {A} resta ad aspettare la primavera."]
      } },
    "Sagoma per le Foto Buffe": { tag: "",
      mandria: {
        ok: ["Sfilata di corna: {A} infila la faccia nel buco del cavaliere di cartone. Loro cambiano strada.",
          "Il branco carica: {A} fa capolino dalla sagoma del T-Rex disegnato. Il primo triceratopo inchioda."],
        perde: ["La mandria passa attraverso la sagoma: il cavaliere di cartone si sbriciola, {A} no."],
        ferito: ["Dietro la sagoma, al passaggio della mandria, {A} si incastra nel buco: per sfilarsi, mento gonfio."],
        male: ["La mandria si ferma a posare accanto alla sagoma: {A} deve sorridere nel buco fino a sera."]
      },
      notte: {
        ok: ["Cala la notte: {A} dorme dietro la sagoma dell'astronauta, che sembra fare la guardia.",
          "Passi che si avvicinano: {A} mette la faccia nel buco del mostro a sei braccia. I raptor se la svignano."],
        perde: ["Di notte il vento fa volare la sagoma via come un aquilone: {A} resta senza niente intorno."],
        ferito: ["{A} si addormenta con la testa nel buco: al mattino ha il collo a forma di ciambella."],
        male: ["La faccia di {A} non esce più dal buco: servono burro e due guardiani con pazienza."]
      } }
  },
  senza: {
    recinti: {
      ok: ["I recinti saltano e {A} non ha un mezzo: si aggrega a una fila di papere, che sanno sempre da dove si esce.",
        "Suona l'allarme e {A} parte a piedi. I dinosauri inseguono i pulmini: chi cammina piano non interessa.",
        "La corrente va via, i recinti si aprono. {A} non ha un mezzo, ma ha già le scarpe comode. ¦ La mamma l'aveva detto.",
        "I dinosauri escono dai recinti. Senza un mezzo, {A} passa in mezzo alla folla dicendo «permesso»."],
      ferito: ["I recinti saltano e {A} corre a piedi con le ciabatte dell'hotel. Dopo un chilometro ne resta una.",
        "Suona l'allarme: {A} non ha un mezzo e scavalca il cancelletto. I pantaloni invece restano sul cancelletto.",
        "Escono i dinosauri e {A} scappa a piedi guardando indietro. ¦ Il palo stava davanti.",
        "I recinti si aprono e {A} corre così forte che perde il fiato, il cappellino e una stringa."]
    },
    ponte: {
      ok: ["Il ponte è crollato e {A} non ha un mezzo. Meglio: su quell'unica asse rimasta ci passa giusto una persona.",
        "Il ponte non c'è più. {A} cammina lungo il fiume e trova un guado con l'acqua alle caviglie. ¦ Tiepida.",
        "Crollato il ponte, {A} attraversa il fiume sulla schiena di un collo lungo che beve. ¦ Lui ha fatto finta di niente.",
        "Niente ponte e niente mezzo: {A} passa saltando da un sasso all'altro. Il quinto sasso era una tartaruga."],
      ferito: ["Il ponte è crollato e {A} passa il fiume a piedi. Le scarpe adesso fanno «ciac» a ogni passo.",
        "Senza ponte {A} attraversa appendendosi a una liana. Arriva di là, ma con le braccia lunghe il doppio.",
        "Ponte crollato: {A} salta. Manca un pelo, e in quel pelo c'era tutto il fango del fiume.",
        "Senza ponte {A} passa il fiume un sasso alla volta. Sull'ultimo dormiva una rana: tuffo e raffreddore."],
      male: ["Il ponte è crollato e {A} è a piedi. Stende l'asciugamano sulla riva: prima o poi i soccorsi passano di lì.",
        "Senza ponte {A} prova a guadare e trova un isolotto con l'ombra e il venticello. Aspetta lì l'elicottero.",
        "{A} guarda il ponte crollato, l'acqua, le proprie scarpe nuove. Torna indietro e aspetta i soccorsi al bar.",
        "Crollato il ponte, {A} ne costruisce un altro. Viene bene, ma ci vogliono tre settimane: resta lì."]
    },
    persi: {
      ok: ["{A} si perde nella giungla senza una guida. Segue l'odore di patatine fritte e ritrova la strada del parco.",
        "Il sentiero è sparito. {A} tira a sorte con una foglia: gambo di qua, si va di qua. ¦ Era giusto.",
        "Persi, senza guida: {A} segue le impronte di un triceratopo. Portano dritte alla strada asfaltata.",
        "Nessuna guida e nessun cartello: {A} segue una fila di formiche. Loro la strada la sanno."],
      ferito: ["{A} si perde nella giungla e gira attorno allo stesso albero per due ore. La testa gira ancora.",
        "Senza guida {A} prende la scorciatoia. Era un campo di ortiche. ¦ Molto corta, molto intensa.",
        "Persi: {A} sale su un albero per vedere la strada. La vede, e scende più in fretta del previsto.",
        "{A} si perde e chiede la strada a uno pterodattilo. Lui risponde nell'orecchio: adesso fischia tutto."],
      male: ["{A} si perde nella giungla senza una guida e finisce in una radura con le amache. Aspetta lì i soccorsi.",
        "Il sentiero è sparito. {A} si siede, accende un fuocherello e aspetta che vengano a cercare.",
        "Senza guida {A} cammina tutto il giorno e torna davanti alla biglietteria, all'ingresso. ¦ Dalla parte sbagliata.",
        "{A} segue il cartello «Uscita», girato dal vento: porta dalle caprette. Tra le caprette si sta benissimo."]
    },
    fiato: {
      ok: ["{A} non ce la fa più dal caldo. Un collo lungo esce dal lago e si scrolla: doccia fresca, si riparte.",
        "Crampo al polpaccio, e nessuna guida. {A} si siede, mangia mezza banana, conta fino a cento: passato.",
        "{A} ha il singhiozzo dallo spavento. Un ruggito vicino glielo fa passare. ¦ Un po' forte, ma funziona.",
        "Gambe finite: {A} dorme dieci minuti sotto una felce e si sveglia come dopo una vacanza."],
      ferito: ["{A} ha caldo e beve dal primo ruscello. Era il ruscello dove si lavano i triceratopi: pancia che brontola.",
        "A {A} manca il fiato e nessuno porta lo zaino. Lo zaino vince: ora la schiena è a punto interrogativo.",
        "{A} toglie una spina dal piede senza aiuto. Era quella sbagliata: adesso zoppica dall'altra parte.",
        "Colpo di calore: {A} saluta una palma chiamandola zia. La palma non ricambia, il mal di testa sì."],
      male: ["{A} non ce la fa più e si siede un minuto. Il minuto diventa una notte: i soccorsi arriveranno col caffè.",
        "Le gambe di {A} dicono basta, e nessuno le convince. C'è una panchina all'ombra: la fuga finisce lì.",
        "{A} non ce la fa più e trova le terme dei dinosauri: acqua calda, bolle, silenzio. Non si muove più da lì.",
        "Le gambe non vanno più: {A} arriva al primo chiosco aperto e aspetta i soccorsi con una granita."]
    },
    trex: {
      ok: ["Davanti a {A} c'è il T-Rex, e di esche neanche l'ombra. Immobilità totale: lui annusa, sbadiglia e passa.",
        "Il T-Rex sbarra la strada. Senza esca, {A} indica un punto lontano: «Guarda!». Lui guarda. ¦ Ci cascano tutti.",
        "Arriva il T-Rex. Senza un'esca, {A} gli gratta il mento. ¦ Con quelle braccia non ci arrivava da anni.",
        "Il T-Rex insegue {A}, vede la propria ombra e insegue quella. ¦ È molto più grossa, conviene."],
      ferito: ["Il T-Rex ruggisce in faccia a {A}, che non ha un'esca. I capelli restano pettinati all'indietro.",
        "Senza esca davanti al T-Rex, {A} gli offre il cappello. Lui prende anche il ciuffo sotto.",
        "Il T-Rex annusa {A} da capo a piedi e starnutisce. ¦ Due litri, tiepidi.",
        "{A} scappa dal T-Rex a mani vuote e si infila in un tronco. Dentro ci stava già un porcospino."],
      male: ["Il T-Rex insegue {A} fin su un albero, poi si addormenta proprio lì sotto. Si aspettano i soccorsi.",
        "Arriva il T-Rex e {A} si chiude nella biglietteria. Lui fa la guardia fuori: serviranno i soccorsi.",
        "Il T-Rex vuole giocare e {A} non ha niente da lanciargli: sale sul tetto del chiosco e aspetta gli elicotteri.",
        "Il T-Rex non ha fretta e {A} non ha un'esca. Si guardano attraverso la vetrina dei souvenir, fino ai soccorsi."]
    },
    raptor: {
      ok: ["I raptor circondano {A}, che non ha un'esca e gioca a «un, due, tre, stella». Loro si bloccano tutti. ¦ Bravissimi.",
        "Sei raptor circondano {A}, che si gratta l'orecchio. Loro copiano, e intanto la strada è libera.",
        "Arriva il branco di raptor. Senza esca, {A} apre una porta e fa «prego». Entrano tutti: era il ripostiglio.",
        "I raptor puntano {A}. Passa una farfalla gialla. ¦ Ciao raptor."],
      ferito: ["I raptor circondano {A}, che non ha un'esca: gli portano via una scarpa e ci giocano. Si prosegue saltellando.",
        "Senza un'esca {A} corre a zig zag tra i raptor. Funziona, ma la schiena resta a zig zag.",
        "I raptor annusano le tasche di {A}. Niente da mangiare: si tengono le tasche.",
        "Il branco di raptor insegue {A} fino a un roveto. Loro si fermano prima: maglietta a frange."],
      male: ["Senza un'esca {A} sale sulla giostra. I raptor aspettano sotto e la giostra gira, gira, fino ai soccorsi.",
        "{A} si chiude nella cabina delle fototessere. I raptor si mettono in fila fuori: si aspettano i soccorsi.",
        "I raptor inseguono {A} fin sul tetto del cinema. La vista è bella, la scala l'hanno rosicchiata: si resta lì.",
        "Il branco insegue {A} fino alla voliera e il cancello si chiude: raptor fuori. Dentro si aspettano i soccorsi."]
    },
    mandria: {
      ok: ["Arriva la mandria in corsa e {A} non ha un rifugio: si mette di profilo dietro un palo. Passano tutti di lato.",
        "Triceratopi al galoppo! Senza un riparo, {A} apre l'ombrellino della bibita. ¦ Per sicurezza deviano.",
        "La mandria corre dritta verso {A}, che si sposta di due passi. ¦ Bastavano due passi.",
        "Terra che trema: arriva la mandria. {A} corre con loro, in mezzo, e per un chilometro fa parte del gruppo."],
      ferito: ["La mandria passa e {A} non ha dove ripararsi: ne esce color polvere, ciglia comprese.",
        "Senza rifugio {A} si butta nel fosso mentre passa la mandria. Il fosso era pieno. ¦ Meglio non dire di cosa.",
        "Passano i triceratopi in corsa e {A} si aggrappa a un ramo. La mandria va via, le braccia tremano ancora.",
        "La mandria sfiora {A}, che gira su se stesso come una trottola. Adesso cammina in diagonale."],
      male: ["Arriva la mandria e {A} sale su un collo lungo che dorme. Lui si alza: da lassù non si scende più.",
        "La mandria corre in tondo attorno a {A} e non smette. In mezzo c'è un bel prato: lì si aspettano i soccorsi.",
        "Senza un riparo {A} sale sul palo della luce. La mandria si ferma a brucare proprio lì sotto, e non ha fretta.",
        "La mandria passa e la strada diventa fango. {A} resta su un sasso, in mezzo, ad aspettare gli elicotteri."]
    },
    notte: {
      ok: ["Cala la notte e {A} non ha un rifugio: dorme contro la pancia di un collo lungo. ¦ Trentasette gradi, russa piano.",
        "Notte nella giungla senza un tetto: {A} sale su un ramo largo e conta gli pterodattili. Al dodicesimo dorme.",
        "Buio e versi strani: {A} canta la ninna nanna per farsi coraggio. Si addormentano prima i dinosauri.",
        "È notte e {A} non ha un rifugio. Le lucciole fanno luce, una felce fa da coperta. ¦ Colazione non inclusa."],
      ferito: ["Notte all'aperto: {A} usa un sasso come cuscino. Al mattino la testa ha la forma del sasso.",
        "Senza rifugio {A} dorme in un prato. Quattrocento zanzare ringraziano: gonfiore dappertutto.",
        "Piove tutta la notte e {A} non ha un tetto. Si riparte con la tosse e le dita a prugna.",
        "Notte all'aperto: un grillo canta sempre la stessa nota e {A} non dorme. Adesso la canta di giorno."],
      male: ["È notte e {A} segue una luce: è un distributore di merendine, pieno. Non serve andare più lontano.",
        "Al buio, senza un riparo, {A} entra nella prima buca. È calda, morbida, col soffitto. Da lì non si muove più.",
        "Notte senza rifugio: {A} si siede su un sasso. All'alba arrivano i soccorsi con le coperte: finita qui.",
        "Senza rifugio, di notte, {A} suona alla porta dell'hotel del parco. Aprono. ¦ Mezza pensione fino ai soccorsi."]
    }
  },
  finale: {
    alba: ["{A} arriva all'uscita a piedi, con una scarpa sola. Il cancello si chiude alle spalle. ¦ Fuori dal parco!",
      "L'uscita è lì. {A} passa il tornello, che chiede il biglietto. Lo trova in tasca: è fuori dal parco!",
      "Un collo lungo appoggia la testa sul muro del parco. {A} ci scivola sopra come su uno scivolo ed è fuori.",
      "{A} arriva al cancello insieme al T-Rex. «Dopo di lei», gli dice. Lui si ferma per educazione: uscita!",
      "Il cancello è chiuso. {A} legge il cartello: «Tirare». Tira. ¦ Fuori dal parco, dopo tutta quella strada.",
      "Da lontano si vede il parcheggio. {A} lo raggiunge, ritrova la macchina al primo colpo e parte. ¦ Un miracolo vero.",
      "{A} esce dal parco e il guardiano chiede: «Le è piaciuto?». «Bello, ma un po' lungo».",
      "Dietro a {A} si chiude il cancello del parco. Un cucciolo saluta con la zampa dalle sbarre."],
    elicottero: ["{A} e {B} arrivano insieme all'uscita. Il tornello fa passare una persona per volta, e {B} cerca il biglietto.",
      "{A} vede l'uscita e corre. {B} vede l'uscita e il negozio di calamite. ¦ Vince chi non colleziona.",
      "Il cancello si chiude: {A} passa, {B} resta con un braccio di qua a salutare. I soccorsi aprono tra un'ora."]
  },
  eventi: {
    incontro: {
      intro: ["Il sentiero si stringe: ci passa una persona sola. Da una parte arriva {A}, dall'altra {B}. Si decide a carta, forbice, sasso.",
        "{A} e {B} vedono la stessa scorciatoia nello stesso momento. «Prima io». «No, prima io». Si fa la conta, con pegno.",
        "Bivio: un cartello solo e due visitatori, {A} e {B}. Chi perde a pari e dispari lascia qualcosa all'altro.",
        "{A} e {B} si nascondono dietro lo stesso albero. È un albero piccolo. Si gioca per il posto, a morra cinese.",
        "Nel distributore è rimasta l'ultima merendina. {A} e {B} hanno una moneta a testa: si decide alla conta, con pegno.",
        "{A} e {B} arrivano insieme alla passerella. Regge una persona per volta: chi perde alla conta paga un pegno."],
      ruba: {
        mezzo: ["Carta, forbice, sasso: vince {B}. {A} paga il pegno e consegna il suo mezzo, col pieno e i tappetini.",
          "{A} perde alla conta. {B} sale sul mezzo appena vinto, regola lo specchietto e saluta col clacson.",
          "Vince {B}, e per pegno si prende il mezzo di {A}. Il sedile lo sposta subito in avanti."],
        guida: ["{B} vince a pari e dispari. Il pegno è la guida di {A}, che cambia compagnia senza voltarsi.",
          "{A} perde alla conta e deve cedere la guida. {B} chiede subito: «Allora, da che parte?».",
          "Vince {B}. La guida di {A} raccoglie le sue cose e passa dall'altra parte del sentiero: ordini della conta."],
        esca: ["{B} vince a carta, forbice, sasso. {A} consegna l'esca, con le istruzioni: «Lanciare lontano».",
          "{A} sceglie forbice, {B} sasso. L'esca passa di mano, e tutti i nasi della giungla si girano.",
          "Alla conta esce {B}: il pegno è l'esca di {A}. La mette in tasca e adesso profuma di pericolo."],
        rifugio: ["{B} vince e per pegno vuole il rifugio di {A}, che consegna la chiave e spiega dove sono le coperte.",
          "Pari e dispari: vince {B}. Il rifugio di {A} cambia padrone, e lo zerbino pure.",
          "{A} perde alla conta. {B} si prende il rifugio e chiede se la colazione è compresa."]
      },
      guai: {
        mezzo: ["La guida di {A} suggerisce: «Fai sasso!». {B} ha sentito e fa carta: si prende il mezzo.",
          "«Il mio capo vince sempre!» urla la guida di {A}. Non era vero: il mezzo adesso è di {B}."],
        guida: ["La guida di {A} fa la conta e sbaglia a contare. Vince {B}, e la guida va con chi sa contare.",
          "La guida tiene il punteggio e lo dà a {B}. Poi, coerente, se ne va insieme a {B}, senza {A}."],
        esca: ["La guida di {A} mostra a tutti com'è fatta l'esca. A {B} piace: vince la conta e se la tiene.",
          "«Tanto l'esca non ci serve», dice la guida di {A} prima della conta. Vince {B}, che ringrazia."],
        rifugio: ["Prima della conta la guida di {A} descrive il rifugio stanza per stanza. {B} si impegna, vince e ci va.",
          "La guida di {A} lascia la chiave del rifugio sul ceppo. Vince {B}, che la trova già pronta."]
      },
      difende: {
        guida: ["La guida di {A} trova un altro sentiero, largo il doppio. Passa anche {B}, e nessuno paga pegni.",
          "«Sento la mandria», dice la guida di {A}. {B} non aspetta la conta e se ne va. ¦ Non era la mandria.",
          "La guida di {A} propone di giocare al meglio dei cento. Al dodicesimo giro {B} rinuncia al pegno."],
        esca: ["{A} tira fuori l'esca e in fondo al sentiero si gira un T-Rex. {B} cede il passo, molto volentieri.",
          "{B} vuole un pegno e indica l'esca di {A}. Poi l'annusa e cambia idea: strada libera, niente pegno.",
          "{A} e {B} stanno per giocare, ma l'esca ha già attirato tre raptor curiosi. Partita rinviata, di corsa."],
        fortuna: ["Carta contro carta, sasso contro sasso, per otto volte. {A} e {B} si stringono la mano: pari, niente pegni.",
          "{B} sta per vincere, ma un collo lungo solleva {A} per lo zaino e via, dall'altra parte.",
          "{B} fa sasso, {A} fa carta. La carta era quella buona: strada libera e nessun pegno."]
      },
      allea: ["Dopo dieci pareggi {A} e {B} si mettono a ridere. Tanto vale andare insieme, per un pezzo.",
        "Dietro {B} c'è un raptor, dietro {A} anche. Si coprono le spalle a vicenda: per un po' si va in due.",
        "{A} ha i cracker ma non l'acqua, {B} ha l'acqua ma non i cracker. Alleanza fatta.",
        "{A} e {B} scoprono di aver preso lo stesso pullman per venire al parco. Si va avanti insieme, da vicini di posto."]
    },
    duello: {
      intro: ["In fondo al viale c'è l'ultima jeep per l'uscita, col motore acceso e un posto solo. La vedono {A} e {B}.",
        "«Ultima jeep in partenza, un posto libero!» gracchia l'altoparlante. Nel parco restano {A} e {B}.",
        "L'autista dell'ultima jeep guarda l'orologio: aspetta una persona e basta. In arrivo ce ne sono due, {A} e {B}.",
        "Restano {A}, {B} e una jeep con un sedile solo. Tra loro e la jeep, un T-Rex che fa la siesta."],
      corsa: {
        con: ["La guida di {A} conosce una scorciatoia tra le felci: alla jeep manca poco. {B} segue ancora i cartelli.",
          "«Di qua!» dice la guida, e {A} arriva al viale della jeep. {B} arriva alle toilette.",
          "La guida di {A} legge le impronte delle gomme e trova la jeep. {B} trova un bel laghetto."],
        senza: ["{A} non ha una guida: segue il rumore del motore e arriva al viale. {B} discute ancora sulla mappa.",
          "Senza guida {A} corre verso la jeep e basta. {B} fa il giro panoramico.",
          "Nessuno indica la strada a {A}: la indica un cartello, «Jeep». {B} stava leggendo quello dei gelati."]
      },
      scaletta: {
        prima: {
          con: ["Il T-Rex si sveglia davanti alla jeep. {A} usa l'esca, lui si sposta, si parte. {B} fa ciao dalla siepe.",
            "{A} lancia l'esca lontano, il T-Rex la segue e la jeep è libera. {B} arriva quando si allaccia la cintura.",
            "Con l'esca {A} fa spostare il T-Rex di tre metri: ne bastavano due. A {B} resta la jeep di domani."],
          senza: ["Il T-Rex dorme davanti alla jeep. {A} non ha un'esca: passa in punta di piedi. {B} starnutisce, e deve tornare indietro.",
            "Senza un'esca {A} dice al T-Rex: «Scusi, scendo alla prossima». Lui si sposta. {B} non ci crede ancora.",
            "{A} non ha un'esca, ma il T-Rex guarda {B}, che ha la maglietta a fiori. La jeep è libera: a bordo!"]
        },
        dopo: {
          con: ["{B} è già alla jeep, ma sul sedile c'è un raptor. {A} arriva, lo attira fuori con l'esca e si siede.",
            "{B} arriva prima e il T-Rex sbarra la strada. {A} lo distrae con l'esca e sale in jeep.",
            "{B} ha la mano sulla maniglia, poi si volta: il T-Rex è sveglio. {A} lancia l'esca, apre e parte."],
          senza: ["{B} arriva alla jeep e fa una foto ricordo. Mentre si mette in posa, {A} ha già allacciato la cintura.",
            "{B} tira la portiera, che si apre spingendo. {A} sale dall'altra parte. ¦ Era aperta.",
            "{B} arriva prima, ma ha dimenticato il cappello e torna indietro. {A} il cappello non ce l'ha: sale e parte."]
        }
      },
      fine: ["La jeep parte con {A} a bordo ed esce dal parco. {B} aspetta la prossima con un gelato in mano.",
        "Il cancello si apre e {A} è fuori dal parco. {B} sale sul tetto del chiosco e saluta: tra un'ora tocca ai soccorsi.",
        "L'ultima jeep porta {A} fuori dal parco. {B} fa amicizia coi cuccioli, che sanno già fare «seduto».",
        "L'ultima jeep passa il cancello: {A} ce l'ha fatta! {B} resta col T-Rex, che in fondo è un tenerone."]
    }
  }
};
window.SG_ASTA_MONDI = window.SG_ASTA_MONDI || {};
window.SG_ASTA_MONDI.dinosauri = Object.assign({
  "id": "dinosauri",
  "nome": "Fuga dal Parco dei Dinosauri",
  "icona": "🦖",
  "posti": [
    "mezzo",
    "guida",
    "esca",
    "rifugio"
  ],
  "emergenze": {
    "recinti": {
      "posto": "mezzo",
      "nome": "I recinti saltano",
      "e": "🚨"
    },
    "ponte": {
      "posto": "mezzo",
      "nome": "Il ponte crollato",
      "e": "🌉"
    },
    "persi": {
      "posto": "guida",
      "nome": "Persi nella giungla",
      "e": "🧭"
    },
    "fiato": {
      "posto": "guida",
      "nome": "Non ce la faccio più",
      "e": "🥵"
    },
    "trex": {
      "posto": "esca",
      "nome": "Il T-Rex",
      "e": "🦖"
    },
    "raptor": {
      "posto": "esca",
      "nome": "Il branco di velociraptor",
      "e": "🦎"
    },
    "mandria": {
      "posto": "rifugio",
      "nome": "La mandria in corsa",
      "e": "🦕"
    },
    "notte": {
      "posto": "rifugio",
      "nome": "La notte nella giungla",
      "e": "🌙"
    }
  },
  "primo": [
    "recinti"
  ],
  "notte": [
    "trex",
    "notte",
    "persi",
    "ponte"
  ],
  "giorno": [
    "mandria",
    "raptor",
    "fiato",
    "ponte"
  ],
  "diNotte": true,
  "pesante": "",
  "cura": "fiato",
  "finale": "mezzo",
  "inc": {
    "arma": "esca",
    "comp": "guida"
  },
  "duello": {
    "tipo": "jeep",
    "nome": "L'ultima jeep",
    "e": "🚙",
    "corsa": "guida",
    "scaletta": "esca"
  },
  "testi": {
    "fasi": [
      "Chilometro 1",
      "Chilometro 2",
      "Chilometro 3",
      "Chilometro 5",
      "Chilometro 6",
      "Chilometro 8",
      "Chilometro 10",
      "Chilometro 12",
      "Chilometro 13",
      "Chilometro 15"
    ],
    "fasiDuello": "L'ultimo chilometro",
    "faseIcona": "🦖",
    "posto": {
      "mezzo": "🚙 Mezzo",
      "guida": "🧑‍🔬 Guida",
      "esca": "🥩 Esca",
      "rifugio": "🏚️ Rifugio"
    },
    "spiega": {
      "recinti": "Va via la corrente e i dinosauri escono: tocca ai mezzi.",
      "ponte": "Il ponte sul fiume è crollato: tocca ai mezzi.",
      "persi": "Il sentiero è sparito: tocca alle guide.",
      "fiato": "Le gambe non vanno più: tocca alle guide.",
      "trex": "Il T-Rex sbarra la strada: tocca alle esche.",
      "raptor": "Un branco di velociraptor: tocca alle esche.",
      "mandria": "Arriva una mandria di corsa: tutti nei rifugi.",
      "notte": "Cala la notte: tocca ai rifugi.",
      "jeep": "L'ultima jeep ha un posto solo: decidono la guida e l'esca."
    },
    "ok": "✅ {n} se la cava",
    "cura": "💚 {n} torna in forma",
    "male": "🌳 {n} aspetta i soccorsi",
    "ferito": "🤕 Un acciacco per {n}",
    "scappa": "👋 La guida se ne va",
    "perde": {
      "mezzo": "❌ {n} senza più il mezzo",
      "guida": "❌ {n} senza guida",
      "esca": "❌ {n} senza esca",
      "rifugio": "❌ {n} senza rifugio"
    },
    "fuori": "🌳",
    "feritoIcona": "🤕",
    "vivi": [
      "🏃",
      "in fuga"
    ],
    "alba": "🚪 L'uscita!",
    "vince": "🏆 {n} esce dal parco!",
    "att": "👀 Si fa notare: ",
    "coppia": "🤝 In due: con ",
    "incontro": "🌿 Il sentiero stretto",
    "allea": "🤝 Per un pezzo si va in due",
    "sale": "🚙 {n} sale sull'ultima jeep",
    "senza": {
      "guida": "Senza guida",
      "esca": "Senza esca"
    },
    "classifica": {
      "vince": "🚪 Fuori dal parco",
      "terra": "🥈 Per un sedile",
      "fuori": "🌳 Aspetta i soccorsi · "
    },
    "chi": "🦖 Chi esce dal parco?",
    "aCheSiamo": "🦖 Il parco: chi esce dal parco?",
    "maledetta": "attira i dinosauri"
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
        "arma": 0.69,
        "rifugio": 1.263,
        "trasporto": 1.47,
        "compagno": 0.9,
        "mezzo": 1.452,
        "guida": 0.853,
        "esca": 0.672
      },
      "medi": {
        "arma": 0.72,
        "rifugio": 1.22,
        "trasporto": 1.08,
        "compagno": 0.99,
        "mezzo": 1.352,
        "guida": 0.826,
        "esca": 0.843
      },
      "tanti": {
        "arma": 0.88,
        "rifugio": 1.346,
        "trasporto": 1.25,
        "compagno": 0.9,
        "mezzo": 1.12,
        "guida": 0.851,
        "esca": 0.923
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
}, { frasi: window.SG_ASTA_DINOSAURI });
