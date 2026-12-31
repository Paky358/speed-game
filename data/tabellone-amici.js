// 🎲 IL TABELLONE — il mazzo degli amici (13 dic 2026). I testi sono quelli dei fogli del proprietario (REGOLE_TABELLONE.docx e
// REGOLE_BOSS.pdf, copie in D:/SG-tabellone-prove/regole/), così come sono. Una sola frase cambiata: nella 3/26 l'inizio è neutro.
// Un secondo mazzo («pubblico») si aggiunge accanto a questo, con la stessa forma: il gioco non cambia.
//   caselle: numero → chiave della sfida: LA tabella casella → sfida (1-71, come sul disegno «drago»; 71 = l'arrivo «Sei un bollito»)
//   sfide: titolo, icona, testo, tipo (come la fa il gioco) e i numeri che servono al tipo
//   preset: i tasti pronti di «Chi beve?» (chi: "io" = chi fa la sfida, "tutti", "altri"; n = quanti shottini)
//   bevono: i nomi sulla casella, un tocco = 1 shottino segnato (chi: "tutti"/"altri"; uno = un tocco di nuovo lo toglie; piu = si tocca più volte, − toglie)
//   rifiuta: il tasto «🙅 Si rifiuta: beve N» (solo dove la sfida non ha già la sua misura per chi non ce la fa)
//   liste: scioglilingua e Democrazia del proprietario (+ «…Aggiunte» nostre, a parte); Serenata e Memery scritte da noi
window.SG_TABELLONE_MAZZI = window.SG_TABELLONE_MAZZI || {};
window.SG_TABELLONE_MAZZI.amici = {
  nome: "Il mazzo degli amici",
  // 🐙 LA MAPPA (29 dic 2026, il proprietario: «ne facciamo solo 4, così la gente si divide a caso su quei 4»): un polpo con 4 tentacoli.
  // Ognuno: 8 caselle del suo tentacolo (4 «sue» + 4 «comuni»), il giro del corpo (20), le 8 attorno al centro, il centro.
  // 👉 giri: quante volte si fa il giro del corpo. 1 = 36 sfide a testa (tutte e 31, cinque due volte), circa 2 ore: «io direi un giro» (il
  // proprietario, 30 dic). 2 = 56 sfide a testa, circa 3 ore.
  mappa: {
    giri: 1,
    piu: 0,   // ➕ pezzi da 5 caselle in più, rifacendo un tratto del corpo: 0 = 37 caselle, 1 = 42, 2 = 47, 3 = 52, 4 = 57 (lo sceglie il proprietario)
    sue: {   // le prime 4 di ogni tentacolo: col giro solo sono diverse in ognuno (shottini pari), con due giri sono le stesse in ordine diverso
      1: [
        ["talpa", "president", "mimmedesimo", "leftright"],
        ["mano", "daltony", "toty", "flautaro"],
        ["bimbum", "compagno", "miguardi", "baka"],
        ["paccr", "tell", "ruota", "balzamo"]
      ],
      2: [
        ["casa", "leftright", "compagno", "miguardi"],
        ["leftright", "compagno", "miguardi", "casa"],
        ["compagno", "miguardi", "casa", "leftright"],
        ["miguardi", "casa", "leftright", "compagno"]
      ]
    },
    comuni: [
        ["nomignolo", "prove", "cartabassa", "retegui"],
        ["cartabassa", "nomignolo", "retegui", "prove"],
        ["prove", "retegui", "nomignolo", "cartabassa"],
        ["cartabassa", "prove", "retegui", "nomignolo"]
      ],
    corpo: ["daltony", "baka", "talpa", "roulette", "mimmedesimo", "ruota", "rima", "tell", "toty", "paccr", "sottrazione", "flautaro", "president", "mano", "bimbum", "voto", "rima", "promett", "serenata", "balzamo"],   // (30 dic: via «Attento che ti cito», la seconda Rima al suo posto; la fa giro6/mappa6.js)
    dentro: ["casa", "democrazia", "leftright", "roulette", "compagno", "fantastici", "miguardi", "mezzostack"]
  },
  // 🐍 LA STRADA UNICA (31 dic 2026): le 60 caselle da sopra a sotto, ogni sfida DUE volte («ne facciamo 2 di ogni sfida»), senza Somma stonks. Chi parte
  // da sotto le fa al contrario. Ragionata (attrezzo giro9/ordine.js): la prima è veloce da tutti e due i capi; compagno, nomignolo, baka e rima
  // nelle prime 10 di ogni capo; le altre penitenze entro le prime 20; le lunghe e di gruppo verso il centro, mai due di fila; le due copie lontane
  // almeno 16 e non a specchio; «Not stonks» né vicino alla partenza né all'arrivo di nessuno. Bevute pari nei due versi (43 e 43)
  // 👉 I NOMI DEI DUE CAPI E LO SFONDO (31 dic 2026, uno scherzo per la serata del proprietario): cambiarli QUI, tutti e due, quando il gioco uscirà per tutti.
  // capi[0] = sopra, capi[1] = sotto. arrivo: il titolo quando uno arriva LÌ; dove: «Marco è arrivato …». sfondo: "" = fondo scuro semplice
  capi: [
    { nome: "I BOLLITI", uno: "Bollito", arrivo: "Sei un bollito!", dove: "dai Bolliti" },
    { nome: "I CUMMATI", uno: "Cummato", arrivo: "Sei un cummato!", dove: "dai Cummati" }
  ],
  sfondo: "carte/tabellone/capi1.webp",
  strada: [
    "casa", "leftright", "compagno", "toty", "baka", "cartabassa", "nomignolo", "miguardi", "rima", "president",
    "ruota", "flautaro", "mezzostack", "mimmedesimo", "serenata", "antitoty", "balzamo", "roulette", "mano", "tell",
    "sottrazione", "prove", "fantastici", "paccr", "democrazia", "bimbum", "daltony", "leftright", "voto", "retegui",
    "ruota", "president", "serenata", "casa", "roulette", "talpa", "sottrazione", "tell", "cartabassa", "miguardi",
    "mezzostack", "flautaro", "fantastici", "mimmedesimo", "voto", "retegui", "balzamo", "democrazia", "bimbum", "daltony",
    "mano", "antitoty", "baka", "paccr", "compagno", "prove", "rima", "talpa", "nomignolo", "toty"
  ],
  // (il tabellone vecchio, il disegno «drago»: resta solo per le prove e le partite salvate prima)
  caselle: {
    1: "casa", 17: "casa", 33: "casa", 43: "casa", 61: "casa", 66: "casa",
    2: "compagno", 22: "compagno",
    3: "president", 26: "president",
    4: "toty", 28: "toty",
    5: "ruota", 25: "ruota",
    6: "somma", 21: "somma",
    7: "rima", 37: "rima",
    8: "promett", 54: "promett",
    9: "mimmedesimo", 55: "mimmedesimo",
    10: "flautaro", 19: "flautaro",
    11: "talpa", 44: "talpa", 67: "talpa",
    12: "paianty", 52: "paianty",
    13: "trex", 34: "trex",
    14: "serenata", 35: "serenata",
    15: "bimbum", 40: "bimbum",
    16: "miguardi", 31: "miguardi", 59: "miguardi",
    18: "beerbong", 56: "beerbong",
    20: "prove", 49: "prove",
    23: "sottrazione", 36: "sottrazione",
    24: "paccr", 53: "paccr",
    27: "democrazia", 58: "democrazia",
    29: "contrario", 63: "contrario",
    30: "goat", 47: "goat",
    32: "mezzostack", 64: "mezzostack",
    38: "balzamo", 45: "balzamo",
    39: "retegui", 57: "retegui",
    41: "memery", 46: "memery",
    42: "voto", 50: "voto",
    48: "titolare",
    51: "leftright", 65: "leftright",
    60: "fantastici", 69: "fantastici",
    62: "zolla",
    68: "indietro", 70: "indietro",   // (sul tabellone: «Sottrazione not stonks ×2»)
    71: "bollito"                     // l'arrivo
  },
  sfide: {
    casa: { titolo: "Casa", icona: "🏠", tipo: "casa", tutti: 1,
      testo: "Crafting table e fornace, letteralmente sei a CASA. Offri da bere, quindi bevono tutti." },
    compagno: { titolo: "Compagno di bevute", icona: "🍻", tipo: "compagno", turni: 3,
      testo: "Holijund ha De Bruyne, Lautaro ha Thuram e tu chi hai? Scegli chi deve bere insieme a te ogni volta che devi bere tu (dura per 3 turni)." },
    president: { titolo: "Who's your president?", icona: "🎓", tipo: "quiz", shot: { 1: 3, 2: 2, 3: 1 },
      testo: "Questa è la casella di Kekko, qui dovrai rispondere ad una domanda di cultura generale, puoi scegliere se averla: facile, media o difficile. La differenza sta nel fatto che se sbagli la facile bevi 3 shottini, se sbagli la media 2 se sbagli la difficile 1. Quanto te la rischi? (Kekko sceglie l'argomento della domanda)" },
    toty: { titolo: "Absolute Totynema", icona: "🃏", tipo: "toty", shot: 1,
      testo: "Bevi uno shottino, hitta la move del toty e prendi questo toty-jolly che ti permetterà di delegare una tua futura sfida a chiunque tu voglia." },
    // 💥 31 dic 2026: al posto di «To promett» sulla strada (scelta del proprietario)
    antitoty: { titolo: "Anti-Totynema", icona: "💥", tipo: "antitoty", shot: 1,
      testo: "Bevi uno shottino e prendi l'Anti-Totynema. Quando vuoi, durante una sfida, scegli un altro giocatore: quello che beve lui raddoppia. Se deve berne 4, ne beve 8. Si usa una volta sola, poi sparisce. Se lui passa la sfida col Totynema, si salva." },
    ruota: { titolo: "Ruota Fortunata", icona: "🎡", tipo: "ruota",   // (14 dic 2026: «Ruota della fortuna» è il nome del programma TV: nelle scritte mai, regola fissa)
      testo: "Eccoti nei panni di Gerry Scotti / Samira scegli una persona del sesso opposto che sarà la tua / il tuo Samira / Gerry che girerà la ruota con il numero degli shottini (2, 3 o 4) per prima, una volta visto il numero gira tu la ruota dei nomi per scoprire chi dovrà berli. Buona fortuna" },
    somma: { titolo: "Somma stonks", icona: "📈", tipo: "muovi", verso: 1,
      testo: "No, la sfida non è fare un intervento da cartellino rosso e portati a casa crociati e caviglie, bensì prendi e tira di nuovo il dado e scopri di quante caselle vai avanti, buona fortuna." },
    // (14 dic 2026, il proprietario: il gioco delle rime si fa dal telefono (28 dic 2026: «al di fuori dei telefoni personali», ora solo dallo schermo); chi si rifiuta beve 3, chi lo fa male ne beve 1)
    // (14 dic 2026, il Cervello per il proprietario: il tasto «🎤 Apri il gioco delle rime» apre «Rime a ritmo» da qui; senza rete la base si fa battendo le mani)
    // 30 dic 2026, il proprietario: «Rima-sto e Rima Sosa sono la stessa cosa»; «serve solo la regola del parlare in rima, non serve il gioco»
    rima: { titolo: "Rima Sosa", icona: "🎤", tipo: "penitenza", pen: "rima", turni: 1, inizio: true, errore: 1,
      testo: "Sei un trapper: ogni volta che parli devi parlare in rima, per un intero turno, finché non tocca di nuovo a te. Ogni volta che parli senza fare la rima bevi 1 shottino e ti dura un turno in più." },
    // To promett e Claudio Equilibrio sono la stessa casella (30 dic 2026). La sfida il proprietario non l'ha ancora scelta: fino ad allora le 5 flessioni di prima
    promett: { titolo: "To promett", icona: "💪", tipo: "flessioni", quante: 5,
      testo: "Uomo!! Fai subito 5 flessioni, se non arrivi a 5 bevi per quante flessioni ti mancano per arrivare a 5. V'facc fa nu grand' fisic, vo promett." },
    mimmedesimo: { titolo: "Mimmedesimo", icona: "🙋", tipo: "penitenza", pen: "terza", turni: 1, inizio: true, errore: 2,
      testo: "Sappiamo che hai molta fiducia nelle tue capacità, ma per tutto il round sarai il tuo stesso ammiratore, parla in 3° persona, se sbagli bevi 2 shottini e la penitenza si allunga di un'altro round" },
    flautaro: { titolo: "Flautaro nelle big", icona: "👻", tipo: "penitenza", pen: "fantasma", turni: 1, inizio: true,
      testo: "Sei Lautaro Martinez nelle big quindi letteralmente un fantasma, da questo momento, nessuno può parlarti o risponderti. Se qualcuno lo fa, beve. Se tu riesci a far parlare qualcuno, beve lui e tu torni visibile." },
    // (14 dic 2026, il proprietario: dove la regola dice «beve» senza numero, 1 shottino; e il conto lo fa il gioco: un tocco sul nome)
    talpa: { titolo: "La Talpa", icona: "🐀", tipo: "testo", bevono: { chi: "altri", uno: true, domanda: "Chi tradisci? Tocca chi beve: 1 shottino." },
      testo: "ZIKULII MA CHE FAI?? Tradisci un tuo compagno e lo obblighi a bere." },
    paianty: { titolo: "Paianty", icona: "🎨", tipo: "paianty", shot: 2, secondi: 60,
      testo: "Ei Ei Ei.. Disegna con la bocca, se gli altri non capiscono cosa hai disegnato, bevi 2 shottini." },
    serenata: { titolo: "Serenata", icona: "🎧", tipo: "serenata", shot: 2,
      testo: "Disperenati perché ora c'è da fare la classica whisper challenge, scopri il pezzo scelto per te, ascoltalo a tutto volume nelle orecchie e cerca di capire cosa ti sta dicendo una persona scelta dalla ruota dei nomi, se non capisci bevi 2 shottini, scopriamo se sei una vera baddies." },
    bimbum: { titolo: "Bim-Bum-Bamba", icona: "✊", tipo: "mani", avversari: 3, sorteggio: true, rifiuta: 3, cosa: "carta sasso forbici",
      testo: "Sfida 3 partecipanti a carta sasso forbici, bevi ogni volta che perdi, invece per ogni turno che vinci beve l'avversario." },
    miguardi: { titolo: "Mi Guardi", icona: "👀", tipo: "testo", conto: 3, bevono: { chi: "tutti", domanda: "Chi ha incrociato lo sguardo? Tocca i nomi: 1 shottino a testa." },
      testo: "Classico sabato sera a Napoli centro, tutti al tavolo fanno parte di una baby gang e guai ad incrociare gli sguardi. Ora tutti abbassate la testa, scegliete chi guardare e al 3 tutti su. Se due persone incrociano lo sguardo bevono." },
    // (14 dic 2026, il proprietario: «chi si rifiuta di fare la sfida beve 3 shottini… solo dov'è necessario»: qui, a Bim-Bum-Bamba e a Mezzo stack)
    prove: { titolo: "Non ho le prove", icona: "🕵️", tipo: "testo", rifiuta: 3, bevono: { chi: "tutti", uno: true, domanda: "Chi ha riso o distolto lo sguardo per primo? Tocca chi beve: 1 shottino." },
      testo: "Credi che il tuo amico abbia avuto contatti con Alfonso Signorini di recente ma non hai le prove? La gara degli sguardi chiarirà tutto, scegli il tuo avversario, chi ride o distoglie lo sguardo per primo, beve." },
    sottrazione: { titolo: "Sottrazione not stonks", icona: "📉", tipo: "muovi", verso: -1,
      testo: "Cacchiarola quell'imprudente di Alessio ti ha tranciato, lancia di nuovo il dado e scopri di quante caselle torni indietro (nun t preoccupà e ra n'facc)." },
    paccr: { titolo: "O'paccr ro'surdat", icona: "👋", tipo: "testo",
      preset: [{ t: "Indovinato: bevono tutti", chi: "tutti", n: 1 }, { t: "Sbagliato: bevi tu", chi: "io", n: 1 }],
      testo: "Chi capita qui deve poggiare la fronte sul tavolo, uno da dietro ti toccherà il collo o la spalla se indovini chi è stato bevono tutti. Sennò bevi tu." },
    democrazia: { titolo: "Democrazia", icona: "🗳️", tipo: "democrazia",
      testo: "Da questo momento contano solo i numeri. Scegli un tema dal foglio democrazia, scrivi il tuo voto segreto sul fogliettino. Chi si ritrova nel gruppo più piccolo (la minoranza) beve. Se c'è un pareggio, meglio ancora, bevono tutti!" },
    contrario: { titolo: "Tutto al contrario", icona: "🙃", tipo: "contrario", domande: 4, shot: 1,
      testo: "Qui vince l'ignoranza, 4 domande a risposta multipla, ma devi dire quella sbagliata, se dici quella giusta bevi." },
    mezzostack: { titolo: "Mezzo stack", icona: "🎴", tipo: "mani", avversari: 3, rifiuta: 3, cosa: "7 e mezzo",
      testo: "32.. per i veri esperti il \u201cmezzo stack\u201d Scegli 3 avversari con cui giocare a 7 e mezzo, bevi per ogni mano che perdi e bevono gli altri quando perdono loro." },
    balzamo: { titolo: "Balzamo st'ora", icona: "🌍", tipo: "penitenza", pen: "lingua", turni: 1, inizio: true, errore: 2,
      testo: "Casella di Imma, se in futuro vuoi trovare lavoro scegli una lingua e per tutta la durata del round parla quella lingua, se parli italiano per sbaglio bevi 2 shottini." },
    retegui: { titolo: "Re te gui", icona: "⚽", tipo: "retegui", shot: 4,
      testo: "Chiudi gli occhi ed immagina, sei contro Antonio al fantacalcio ed hai subito poker da retegui, bevi 4 shottini." },
    voto: { titolo: "Voto segreto", icona: "🤫", tipo: "voto",
      testo: "Sei nel confessionale del grande fratello, prima che arrivi Signorini a giocare con te, scrivi su un foglio il nome di chi vuoi far bere, il nome con più voti beve." },
    titolare: { titolo: "Voglio essere titolare", icona: "🦵", tipo: "titolare",
      testo: "BASTA PANCHINA!! Entra a gamba tesa nelle caviglie del primo sul tabellone e scambiatevi il posto, se invece sei già primo scambiati di posto con l'ultimo." },
    leftright: { titolo: "Left or right", icona: "↔️", tipo: "leftright", shot: 1,   // (la regola l'ha detta il proprietario al Cervello il 28 dic 2026)
      testo: "Tutti al tavolo: ognuno sceglie destra o sinistra, poi la ruota decide quale lato beve. Una parte beve, una parte no." },
    fantastici: { titolo: "I Fantastici 4", icona: "👏", tipo: "testo", bevono: { chi: "tutti", piu: true, domanda: "Chi sbaglia? Ogni tocco sul nome è 1 shottino (− per toglierlo)." },
      testo: "Si inizia a contare a giro: 1, 2, 3... ma ogni volta che si incontra il numero 4, un suo multiplo quindi (8, 12 e via discorrendo) o un numero che lo contiene (come 14, 24 eccetera..), bisogna battere le mani invece di dirlo. Chi sbaglia, beve." },
    // (68 e 70: la regola l'ha detta il proprietario al Cervello il 13 dic 2026; la frase è nostra)
    indietro: { titolo: "Sottrazione not stonks ×2", icona: "📉", tipo: "muovi", verso: -2,
      testo: "Come la Sottrazione not stonks, ma doppia: lancia di nuovo il dado e torni indietro del doppio del numero che fai." },
    bollito: { titolo: "Sei un bollito", icona: "🍲", tipo: "arrivo",
      testo: "Sei arrivato in fondo al tabellone: la partita è finita." },
    // (28 dic 2026: le sfide nuove scelte dal proprietario; per ora in nessuna casella: vanno sulla mappa a polpo)
    mano: { titolo: "La Mano de Dios", icona: "✋🏼", tipo: "penitenza", pen: "mano", turni: 1, inizio: true, usi: 3,
      testo: "Da adesso fino al tuo prossimo turno hai la Mano de Dios: quando vuoi, anche durante la sfida di un altro, alzi la mano in silenzio. Tutti devono alzarla e l'ultimo che se ne accorge beve. Puoi farlo tre volte." },
    cesarini: { titolo: "Zona Cesarini", icona: "⏱️", tipo: "tieni", cosa: "cesarini",
      testo: "Questa te la tieni. Una volta sola, quando vuoi, gridi «Cesarini!» sulla sfida di un altro: quella sfida vale doppio, chi beve beve il doppio." },
    tell: { titolo: "Guglielmo Tell", icona: "🥤", tipo: "tell", tentativi: 3,
      // (31 dic 2026, la regola giusta del proprietario: «tu con delle palline devi cercare di lanciargli la pallina per fargli cadere il bicchiere dalla testa»)
      testo: "La ruota sceglie un amico, che si mette un bicchiere di plastica in testa. Tu gli lanci tre palline per farglielo cadere: ogni volta che cade beve lui, ogni volta che resta su bevi tu." },
    roulette: { titolo: "Roulette Russa", icona: "🔫", tipo: "roulette",
      // (31 dic 2026: la regola nuova del proprietario. Quella di prima, spenta con ROULETTE_NUOVA in tabellone.js, sta in testoPrima)
      testo: "Hai sei colpi e ogni colpo fa bere qualcuno: te, oppure un amico scelto dal gioco. I primi tre li spari per forza. Poi, a ogni colpo, decidi: ti fermi o spari ancora? Più vai avanti, più rischi tu.",
      testoPrima: "Sei colpi, uno è carico. Premi il grilletto quante volte vuoi, fino a cinque: ogni clic a vuoto è uno shottino da dare a chi vuoi tu. Fermati quando te la senti, perché se parte il colpo quelli accumulati li bevi tu." },
    // (28 dic 2026: le quattro sfide nuove del proprietario, regole con le sue parole. Quanto durano e chi beve se sbaglia: «un giro» e 1 come nelle altre)
    nomignolo: { titolo: "Nomignolo", icona: "🏷️", tipo: "nomignolo", pen: "nomignolo", turni: 0,   // (turni 0 = tutta la partita; 1 = fino al suo prossimo turno)
      testo: "La ruota sceglie chi ti dà il nomignolo, e quella persona lo decide e basta. Per tutta la partita tutti devono chiamarti così: chi non ti chiama in quel modo beve." },
    cartabassa: { titolo: "Carta più bassa", icona: "🃏", tipo: "cartabassa", shot: 1,
      testo: "Una carta napoletana a testa, per tutto il tavolo. Chi ha la carta più bassa beve. Se due persone hanno la stessa carta più bassa, bevono tutte e due." },
    tentacolo: { titolo: "Tentacolo", icona: "🐙", tipo: "tentacolo", pen: "tentacolo", turni: 1, inizio: true,
      testo: "Per l'intero round devi stare a braccetto con una persona: la sceglie la ruota. Chi si stacca beve." },
    baka: { titolo: "Baka", icona: "🗯️", tipo: "penitenza", pen: "baka", turni: 1, inizio: true, errore: 1,
      testo: "Per un intero giro, ogni volta che dici una frase sei obbligato a dire «baka». Se te lo scordi bevi 1 e ti dura un turno in più." },
    daltony: { titolo: "Daltony", icona: "🌈", tipo: "daltony", quante: 6, shot: 1,
      testo: "Escono sei parole, una alla volta: ognuna è il nome di un colore scritto con un ALTRO colore. Devi dire il colore che vedi, non la parola che leggi. A ogni errore bevi." },
    vuota: { titolo: "Casella libera", icona: "😮‍💨", tipo: "vuota",
      testo: "Qui non succede niente: respira." }
  },
  // 🗑️ TOLTE dal proprietario il 28 dic 2026 («Il GOAT», «Zolla di campo», «Memery», «Il T-Rex», «Beer Bong»: al suo posto Guglielmo Tell): NON vanno sulla mappa a polpo.
  // I testi restano qui; finché c'è il tabellone vecchio le sue caselle le leggono ancora da qui.
  tolte: {
    beerbong: { titolo: "Beer Bong", icona: "🏓", tipo: "beerbong", tentativi: 3,
      testo: "Questa è la classica sfida beer pong, hai 3 tentativi, per ogni centro scegli chi deve bere e per ogni errore bevi tu, scopriamo quanta aura hai." },
    trex: { titolo: "Il T-Rex", icona: "🦖", tipo: "penitenza", pen: "trex", turni: 1,
      testo: "Le maiste chiede il conto, sono 7.30€ per una bottiglietta d'acqua, se non vuoi pagare devi tenere i gomiti attaccati ai fianchi come un T-Rex fino al prossimo turno. Se devi bere, devi farlo in questa posizione, se tiri i dadi devi farlo in questa posizione. Se stacchi i gomiti bevi doppio." },
    goat: { titolo: "IL GOAT", icona: "🐐", tipo: "goat", volte: 3, shot: 1,
      testo: "Che per te sia Messi, Ronaldo o Berardi non importa, dai la lista degli scioglilingua alla persona alla tua destra o alla tua sinistra che ne sceglierà uno per te, da ripetere 3 volte velocemente, se sbagli bevi." },
    memery: { titolo: "Memery", icona: "🧠", tipo: "memery", carte: 8, secondi: 15, shot: 2,
      testo: "Vediamo se sei ancora lucido, hai 15 secondi ricorda la sequenza di 8 carte, se non la ricordi bevi 2 shottini." },
    zolla: { titolo: "Zolla di campo", icona: "🕳️", tipo: "zolla", esce: 5,
      testo: "Accidenti a te, hai scelto di prenotare il campo alla gioventù parthenope a scampia e caschi in una zolla. Non puoi passare finché non fai un numero tra 5 e 6 ogni volta che tiri il dado bevi, se vuoi che il signore delle casacche venga prima senza aspettare di nuovo il tuo turno puoi bere un altro shottino per tirare la seconda volta, ma se vuoi tirare per la terza volta ne bevi 2, per la quarta 3 e così via." }
  },
  liste: {
    // IL GOAT: gli scioglilingua del proprietario (SCIOGLILINGUA.pdf, 13 dic 2026), così come sono (solo «trenitni» → «trentini»)
    scioglilingua: [
      "La Capra: Sopra la panca la capra campa, sotto la panca la capra crepa.",
      "Le Tigri: Tre tigri contro tre tigri.",
      "Le Acciughe: Sette acciughe secche.",
      "La Rana: Una rara rana nera sulla rena errò.",
      "Il Piatto: In un piatto poco cupo poco pepe cape.",
      "Le Navi: Nove navi nuove navigavano.",
      "Gli Spettri: Stanno stretti sotto i letti sette spettri a denti stretti.",
      "I Kiwi: Li vuoi quei kiwi? E se non vuoi quei kiwi, che kiwi vuoi?",
      "Trentatré trentini: Trentatré trentini entrarono a Trento tutti e trentatrè trotterellando.",
      "Supercalifragilistichespiralidoso",
      "BONUS: Non è la macchina che guidi che guida, lei non si fida di chi alla guida non guida, sgrida chi non guida"
    ],
    // (le nostre aggiunte, nello stesso stile: il proprietario ha detto «puoi aggiungerne anche altri»)
    scioglilinguaAggiunte: [
      "Apelle: Apelle figlio di Apollo fece una palla di pelle di pollo.",
      "Il Pepe: Il papà pesa e pesta il pepe a Pisa, e Pisa pesa il pepe al papà.",
      "Il Cielo: Sereno è, sereno sarà, se non sarà sereno si rasserenerà.",
      "L'Arcivescovo: Se l'arcivescovo di Costantinopoli si disarcivescoviscostantinopolizzasse, vi disarcivescoviscostantinopolizzereste voi?",
      "Il Pittore: Paolo, povero pittore, pitta per poco prezzo porte, portoni, pareti e pavimenti."
    ],
    // DEMOCRAZIA: i temi del proprietario (DEMOCRAZIA_.pdf, 13 dic 2026): [tema, prima scelta, seconda scelta]. Il gruppo più piccolo beve; pareggio = tutti
    democrazia: [
      ["The alla pesca o al limone?", "Alla pesca", "Al limone"], ["Dolce o salato?", "Dolce", "Salato"], ["Estate o inverno?", "Estate", "Inverno"],
      ["Cane o gatto?", "Cane", "Gatto"], ["Mare o montagna?", "Mare", "Montagna"], ["Film o serie tv?", "Film", "Serie tv"],
      ["Pizza o sushi?", "Pizza", "Sushi"], ["Ketchup o maionese?", "Ketchup", "Maionese"], ["Coca o fanta?", "Coca", "Fanta"],
      ["Giorno o notte?", "Giorno", "Notte"], ["Acqua naturale o frizzante?", "Naturale", "Frizzante"], ["Piscina o mare?", "Piscina", "Mare"]
    ],
    // (le nostre aggiunte, nello stesso stile)
    democraziaAggiunte: [
      ["Pandoro o panettone?", "Pandoro", "Panettone"], ["Messi o Ronaldo?", "Messi", "Ronaldo"], ["Spritz o birra?", "Spritz", "Birra"],
      ["Pasta o riso?", "Pasta", "Riso"], ["Treno o aereo?", "Treno", "Aereo"], ["Alba o tramonto?", "Alba", "Tramonto"]
    ],
    // (le frasi da sussurrare a chi ha la musica nelle orecchie)
    serenata: [
      "Stasera offro io a tutti", "Il gatto ha mangiato la mia pizza", "Domani vado in palestra alle sei",
      "Ho perso le chiavi della macchina", "La carbonara con la panna è buonissima", "Il mio idolo è Gerry Scotti",
      "Ho comprato un paio di mocassini viola", "Mia nonna gioca meglio di te a carte", "Questa canzone mi fa piangere",
      "Voglio un cane che si chiama Gennaro", "Sabato prossimo andiamo in montagna", "Ho sognato di vincere al fantacalcio",
      "Il caffè della macchinetta fa schifo", "Mi sono innamorato del barista", "Chi ha finito le patatine?", "Domani mi taglio i capelli"
    ],
    // (le carte di Memery)
    memery: ["🍕", "⚽", "🐸", "🚀", "🎸", "🍩", "🦁", "🌵", "🎲", "🍉", "🐙", "👑", "🔥", "🍺", "🦄", "⏰", "🎈", "🧀", "🐧", "🌈"]
  }
};
