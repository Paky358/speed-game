/* =========================================================
   🏦 L'ASTA · IL COLPO IN BANCA · il mondo e le frasi del racconto finale (3 dic 2026 notte, il proprietario: «facciamo il colpo in
   banca… meglio poche cose fatte bene che tante fatte a cazzo»). Lo stesso motore dello zombie (js/asta-zombie.js) e lo stesso disegno
   (js/asta-zombie-vista.js): qui il MONDO (SG_ASTA_MONDI.rapina) e le FRASI (SG_ASTA_RAPINA). Le carte del tema: data/asta-rapina.js.
   LA STORIA: ognuno ha la sua banda (🧠 la Mente, 🎭 il Travestimento, 🚗 la Fuga, 🏚️ il Nascondiglio) e tutti hanno scelto la stessa banca
   la stessa notte. La Notte 1 è sempre il colpo (🔐 il caveau: la Mente), poi notti a caso (🚓 inseguimento, 🔦 retata, 🕵️ indagine) e
   giorni a caso (🚧 posto di blocco, 📺 identikit, 🚪 perquisizione). Nelle prime due fasi nessuno finisce dentro. Si esce FINENDO DENTRO;
   al posto della ferita si diventa RICERCATI (un buon travestimento all'identikit lo toglie); la Mente può mollare la banda, il travestimento
   si strappa, il mezzo resta per strada, il nascondiglio va lasciato. Vince chi la fa franca. Gli eventi rari: 🍻 il bar dei ladri (chi ha
   meno prova a soffiare all'altro la cosa migliore: difendono il nascondiglio e la Mente, la Mente scarsa combina guai; o fanno un patto per
   la notte) e ✈️ l'ultimo volo (ne restano due, un posto solo: la corsa all'aeroporto la decide la Fuga, il controllo al gate il Travestimento).
   LE REGOLE DEL MONDO (valgono per ogni frase; guida intera: D:\SG-asta-prove\rapina\frasi\GUIDA.md): guardie, telecamere, allarmi, polizia e
   cani poliziotto SONO la minaccia; il rumore e la luce attirano le guardie, chi si fa notare viene notato; la polizia non è scema; tono da
   commedia: nessuno si fa male, mai armi, mai ostaggi, mai fare qualcosa alle persone (si inganna, si distrae, si passa inosservati);
   esplosivi solo su porte e casseforti, a distanza, mai vicino a nessuno; un oggetto fa solo quello che può fare; niente nomi di film, serie,
   personaggi, marche o banche vere. Ogni frase è «fatto ¦ battuta», {A} = chi gioca (mai maschile né femminile), {B} il secondo negli eventi.
   tag: r = dà nell'occhio (attira la polizia), p = mezzo pesante (rallenta negli inseguimenti), s = discreto.
   ========================================================= */
window.SG_ASTA_RAPINA = {
  ogg: {
    // ---------------- 🧠 LA MENTE ----------------
    "Genio dell'Informatica": { tag: "s",
      caveau: {
        ok: ["Il genio scrive tre righe di codice e il caveau di {A} si apre con un clic. ¦ Ha aggiornato anche il sistema.",
          "Il genio fa credere al sistema che la banca sia chiusa per ferie. {A} porta via il bottino con calma."],
        scappa: ["Il genio trova un'offerta di lavoro in una banca vera, con ferie pagate. Saluta {A} con un biglietto."],
        ferito: ["Il genio spegne tutte le telecamere, ma una fa il backup nel cloud. Da stamattina la faccia di {A} è in rete."]
      },
      indagine: {
        ok: ["Il genio entra nel server della polizia e sposta le prove di {A} nella cartella «Gatti Carini». ¦ Il commissario guarda i gatti.",
          "L'alibi di {A} è già nei registri del cinema, con biglietto e popcorn. Il genio ha pensato anche a quelli."],
        scappa: ["Il genio scopre che il commissario ha una connessione più veloce e si offende. Lascia {A} senza salutare."],
        ferito: ["Il genio cancella tutto, ma dimentica i file temporanei: uno scontrino col nome di {A}."],
        male: ["Il genio cancella con tanta cura che resta un buco a forma di {A}. Il commissario ci mette le manette."]
      } },
    "Ex-Agente Segreto": { tag: "s",
      caveau: {
        ok: ["L'ex agente entra con un pass di servizio scaduto, ma il guardiano non lo sa. Il bottino di {A} esce.",
          "L'ex agente conta i passi della guardia e i secondi tra due giri. {A} esce con il bottino prima del terzo."],
        scappa: ["L'ex agente scopre che la banca è della sua vecchia agenzia e cambia identità. {A} resta senza di lui."],
        ferito: ["L'ex agente cancella ogni impronta, ma {A} sorride a una telecamera vecchia che nessuno aveva segnalato."]
      },
      indagine: {
        ok: ["L'ex agente fa arrivare al commissario una soffiata falsa: tutti guardano a est, {A} è già a ovest.",
          "Per il commissario {A} ha un alibi di ferro: un timbro vero su un biglietto del treno falso."],
        scappa: ["L'ex agente nota un'auto sospetta sotto casa e svanisce. {A} trova solo un biglietto: «Non cercatemi»."],
        ferito: ["L'ex agente depista il commissario alla perfezione, ma il vecchio edicolante ricorda bene il volto di {A}."],
        male: ["Il commissario ha fatto lo stesso corso dell'ex agente e smonta il depistaggio in un'ora. Manette per {A}."]
      } },
    "Hacker d'Elite": { tag: "s",
      caveau: {
        ok: ["L'hacker mette in loop dieci secondi di telecamere vuote: {A} è un fantasma. Ne bastano otto.",
          "L'hacker fa credere all'allarme che il caveau sia aperto da mesi: {A} lo svuota e nessuna sirena suona."],
        scappa: ["L'hacker riceve un'offerta per lavorare da casa e smette coi colpi dal vivo. Saluta {A} dal portatile."],
        ferito: ["L'hacker oscura la banca intera, ma lo sportello esterno ha un cavo suo. Registra {A} che sorride."]
      },
      indagine: {
        ok: ["L'hacker riscrive i log del commissario: per i computer della polizia {A} era in vacanza. ¦ Con tanto di selfie.",
          "L'hacker riempie il database con migliaia di sospetti falsi. Il nome di {A} annega in mezzo."],
        scappa: ["L'hacker legge i messaggi del commissario e scopre che parlano di lui, non di {A}. Si dilegua coi cavi."],
        ferito: ["L'hacker cancella tutto, ma il commissario ha una stampa su carta. Il nome di {A} è sottolineato in rosso."],
        male: ["L'hacker preme il pulsante sbagliato: la polizia riceve tutte le prove contro {A}. Arrivano le manette."]
      } },
    "Chimico degli Esplosivi": { tag: "r",
      caveau: {
        ok: ["Il chimico prepara una carica sulla serratura: da lontano, il caveau di {A} si apre con un colpo ovattato.",
          "Il chimico scioglie il lucchetto con una pastiglia fumante: la guardia pensa all'aerazione. {A} esce."],
        scappa: ["Il chimico dice che nessun caveau vale la sua reputazione e vuole fare il pasticciere. Saluta {A}."],
        ferito: ["La carica apre il caveau da lontano, ma il lampo accende una telecamera: {A} spunta nell'inquadratura."]
      },
      indagine: {
        ok: ["Il chimico fa evaporare ogni traccia con uno spray di sua invenzione. Il commissario annusa e non trova {A}.",
          "Il chimico crea un odore di pulito così forte che i cani non sentono più {A}. ¦ Sa di limone e di fregatura."],
        scappa: ["Il chimico scopre che il commissario vuole interrogarlo sui suoi barattoli e fugge. {A} resta senza chimico."],
        ferito: ["Lo spray cancella le impronte, ma lascia un alone verde sulla maniglia, a forma della mano di {A}."],
        male: ["Lo spray tinge di viola quello che ha toccato {A}. Il commissario segue la scia fino alla cella."]
      } },
    "Ex Rapinatore di Banche": { tag: "",
      caveau: {
        ok: ["L'ex rapinatore conosce il vecchio piano a memoria: {A} entra, prende ed esce prima che finisca il caffè.",
          "L'ex rapinatore sa quale guardia si addormenta e quale porta cigola. {A} esce dal retro."],
        scappa: ["L'ex rapinatore si commuove davanti al caveau e cambia vita. Se ne va con una parte del bottino di {A}."],
        ferito: ["La banca ha un sensore nuovo che l'ex rapinatore non conosce: scatta una foto, e nella foto c'è {A}."]
      },
      indagine: {
        ok: ["L'ex rapinatore sa come ragionano i commissari: fa trovare una pista vecchia di vent'anni e {A} resta fuori.",
          "L'ex rapinatore ha già pronto un alibi: {A} era al ristorante con venti testimoni che hanno pagato il conto."],
        scappa: ["L'ex rapinatore vede il commissario che lo arrestò e se la dà a gambe. Lascia {A} con il piano a metà."],
        ferito: ["L'ex rapinatore ripulisce come un tempo, ma un portafoglio con il nome di {A} finisce al commissario."],
        male: ["Il commissario riconosce il metodo dell'ex rapinatore e arriva alla cella. La carriera di {A} finisce qui."]
      } },
    "Falsario Geniale": { tag: "",
      caveau: {
        ok: ["Il falsario stampa un badge così perfetto che la porta del caveau saluta {A} per nome.",
          "Il falsario fa un timbro da direttore: il custode apre il caveau a {A} e augura buon lavoro."],
        scappa: ["Il falsario decide di fare le banconote per conto suo e lascia {A} con una pila di fac-simile."],
        ferito: ["Il badge falso passa ogni controllo, ma sul documento la foto è proprio quella di {A}. Ora la polizia ce l'ha."]
      },
      indagine: {
        ok: ["Il falsario crea per {A} una carta d'imbarco con la data di ieri e un timbro d'aeroporto. Alibi di ferro.",
          "Il falsario sostituisce il verbale del commissario con uno quasi uguale. Nel nuovo, {A} non c'è."],
        scappa: ["Il falsario si mette a firmare quadri da collezione e smette con le banche. Saluta {A} con una dedica."],
        ferito: ["Il falsario fabbrica l'alibi, ma sbaglia la data di un giorno. Il commissario ricorda il nome di {A}."],
        male: ["Il commissario guarda il timbro dell'alibi con la lente: è fatto con una patata. Manette per {A}."]
      } },
    "Ingegnere dei Sistemi": { tag: "s",
      caveau: {
        ok: ["L'ingegnere scorre gli schemi, trova un circuito spento e {A} passa sotto i sensori come in gita.",
          "L'ingegnere abbassa la tensione di un solo pannello: il caveau di {A} si apre e l'allarme dorme."],
        scappa: ["L'ingegnere calcola che il bottino non copre i suoi costi, manda una fattura a {A} e se ne va."],
        ferito: ["L'ingegnere esclude ogni sensore, ma non quello montato ieri. Lo scatto ha dentro la faccia di {A}."]
      },
      indagine: {
        ok: ["L'ingegnere programma il sistema d'allarme perché registri {A} fuori città. Il commissario non capisce niente.",
          "L'ingegnere sposta i timestamp dei sensori di tre ore. Secondo l'orario, {A} stava dormendo."],
        scappa: ["L'ingegnere trova un errore nel piano del commissario e va a lavorare per lui. Lascia {A}."],
        ferito: ["L'ingegnere sposta gli orari, ma una telecamera ha un orologio diverso: a mezzanotte c'è la faccia di {A}."],
        male: ["L'ingegnere calcola tutto tranne il commissario: un sensore rimasto acceso porta dritto a {A}. Manette."]
      } },
    "Criminologo Esperto": { tag: "",
      caveau: {
        ok: ["Il criminologo sa cosa fa un ladro e fa il contrario: {A} svuota il caveau dalla porta senza guardie.",
          "Il criminologo studia le statistiche: il caveau resta senza guardie al cambio turno. {A} entra in quel minuto."],
        scappa: ["Il criminologo calcola che il colpo ha pochissime probabilità, ma riesce. Offeso, lascia la banda di {A}."],
        ferito: ["Il criminologo prevede ogni mossa tranne la telecamera dietro il vaso. Nello scatto, la faccia di {A}."]
      },
      indagine: {
        ok: ["Il criminologo fa scrivere un profilo falso: mancino, appassionato di bridge. Non è il profilo di {A}.",
          "Il criminologo fa pensare al commissario che i ladri siano due fratelli. Cercano ovunque tranne da {A}."],
        scappa: ["Il criminologo scopre che il commissario ha scritto un libro su di lui e va a conoscerlo. Lascia {A}."],
        ferito: ["Il profilo falso regge quasi del tutto, ma un barista ricorda chi ha preso il caffè da solo: {A}."],
        male: ["Il commissario ha letto lo stesso manuale del criminologo e conosce il trucco. Sceglie proprio {A}: manette."]
      } },
    "Fisico Nucleare": { tag: "",
      caveau: {
        ok: ["Il fisico calcola la traiettoria dei raggi del sensore e {A} passa fra l'uno e l'altro come in un balletto.",
          "Il fisico usa un magnete grande come una moneta e il caveau di {A} si apre senza tocchi."],
        scappa: ["Il fisico spiega alla banda che il piano viola tre leggi della fisica e se ne va. {A} resta con le formule."],
        ferito: ["Il fisico evita tutti i raggi, ma {A} inciampa nell'unico non calcolato e una telecamera scatta."]
      },
      indagine: {
        ok: ["Il fisico dimostra con tre equazioni che {A} non era in banca. Il commissario annuisce, senza capire.",
          "Il fisico mostra al commissario un grafico così complicato che l'inchiesta si ferma. {A} respira."],
        scappa: ["Il fisico si convince che il commissario sia un fenomeno quantistico e va a studiarlo. Lascia {A}."],
        ferito: ["Il fisico cancella le prove, ma non la porta aperta. Il commissario cerca {A} con una calcolatrice."],
        male: ["Il fisico dimostra che {A} non c'era, ma sbaglia il segno meno. Il commissario ricontrolla: manette."]
      } },
    "Negoziatore Professionista": { tag: "",
      caveau: {
        ok: ["Il negoziatore convince la guardia a fare una pausa in un'altra stanza. {A} svuota il caveau con calma.",
          "Il negoziatore chiacchiera col custode di vacanze e nipoti. Quando finisce, il caveau di {A} è già aperto."],
        scappa: ["Il negoziatore ottiene per sé un posto in banca con una stretta di mano e se ne va, salutando {A}."],
        ferito: ["Il negoziatore convince tutti, tranne la signora delle pulizie che fa una foto di {A} per ricordo."]
      },
      indagine: {
        ok: ["Il negoziatore parla così bene di una pista falsa al commissario che lui lo ringrazia. {A} se la cava.",
          "Il negoziatore convince un testimone che quello visto accanto a {A} era un gatto. ¦ Il gatto ha un alibi."],
        scappa: ["Il negoziatore sta così bene al tavolo del commissario che accetta un lavoro da lui. Saluta {A}."],
        ferito: ["Il negoziatore persuade quasi tutti, ma il testimone più testardo ricorda bene {A}."],
        male: ["Il negoziatore parla per ore, ma il commissario ascolta e basta. Alla fine ci sono le manette per {A}."]
      } },
    "Contabile Forense": { tag: "",
      caveau: {
        ok: ["Il contabile sa dove sono i soldi che nessuno cerca: {A} svuota un caveau che la banca ha scordato.",
          "Il contabile ordina il bottino per taglio e serie. {A} esce con la borsa in ordine."],
        scappa: ["Il contabile trova un errore di tre euro nei conti della banda e se ne va indignato. {A} resta senza di lui."],
        ferito: ["Il contabile sistema i registri, ma lascia uno scontrino del caffè con sopra il nome di {A}."]
      },
      indagine: {
        ok: ["Il contabile fa tornare i conti: ogni euro di {A} ha una fattura e un timbro. Il commissario si arrende.",
          "Il contabile intasa il commissario di moduli: per capire i conti di {A} servono sei mesi di lavoro."],
        scappa: ["Il contabile scopre un errore nel bilancio del commissario e decide di restare a fargli i conti. Lascia {A}."],
        ferito: ["Il contabile pareggia ogni cifra, ma una ricevuta con il nome di {A} finisce nel fascicolo della polizia."],
        male: ["Il commissario conta due volte, la somma non torna, e le manette sì: per {A}."]
      } },
    "Esperto di Casseforti": { tag: "s",
      caveau: {
        ok: ["L'esperto ascolta i meccanismi come un medico un cuore: il caveau di {A} cede con tre giri e un sospiro.",
          "L'esperto sa che la combinazione è la data di nascita del direttore: {A} entra al primo tentativo."],
        scappa: ["L'esperto trova un caveau così bello che decide di fare solo il collezionista di serrature. Saluta {A}."],
        ferito: ["L'esperto apre il caveau in silenzio, ma {A} tocca la maniglia a mani nude. Impronte perfette sul metallo."]
      },
      indagine: {
        ok: ["L'esperto rimonta la serratura come se nessuno l'avesse toccata. Per il commissario {A} non c'è mai stato.",
          "L'esperto lascia una serratura intatta e un biglietto vecchio. Il commissario si confonde, {A} respira."],
        scappa: ["L'esperto riceve l'invito a un congresso di serrature e parte. {A} resta con la chiave inglese."],
        ferito: ["L'esperto cancella ogni segno, ma dimentica un guanto bucato. L'impronta che resta porta il nome di {A}."],
        male: ["Il commissario riconosce il segno dell'esperto su una serratura e ricostruisce la strada fino a {A}. Manette."]
      } },
    "Stratega Militare": { tag: "",
      caveau: {
        ok: ["Lo stratega divide il colpo in fasi a cronometro: {A} esce dal caveau con quindici secondi di anticipo.",
          "Lo stratega manda un diversivo a est e il colpo a ovest. {A} svuota il caveau mentre guardano altrove."],
        scappa: ["Lo stratega trova il piano troppo semplice e va a cercare una guerra più grande. Lascia {A}."],
        ferito: ["Lo stratega prevede ogni mossa, ma non la telecamera del bar di fronte. Ora c'è la faccia di {A}."]
      },
      indagine: {
        ok: ["Lo stratega fa muovere falsi indizi come pedine: il commissario insegue il vento e {A} resta fuori.",
          "Lo stratega prepara tre alibi, uno per ogni mossa che il commissario può fare. {A} ne usa uno e vince."],
        scappa: ["Lo stratega riceve la promozione a generale di una banda concorrente e lascia {A} con una stretta di mano."],
        ferito: ["Il ripiegamento è perfetto, ma un testimone ha visto un'uniforme strana e un volto: quello di {A}."],
        male: ["Lo stratega vince ogni battaglia tranne quella col commissario: chiude l'ultima strada e {A} finisce dentro."]
      } },
    "Architetto degli Impianti": { tag: "s",
      caveau: {
        ok: ["L'architetto ha disegnato i condotti: {A} esce dal caveau passando per un cunicolo dimenticato.",
          "L'architetto trova il muro che non regge niente: una piccola carica a distanza e il caveau di {A} si apre."],
        scappa: ["L'architetto litiga sul bottino: il disegno del colpo era più bello del colpo. Lascia {A} con la carta lucida."],
        ferito: ["L'architetto sceglie il percorso più discreto, ma un condotto ha una telecamera nuova: spunta {A}."]
      },
      indagine: {
        ok: ["L'architetto corregge le piante nell'archivio del comune: il passaggio di {A} non è mai esistito.",
          "L'architetto dimostra che la porta della fuga è un muro. Il commissario guarda il muro, non {A}."],
        scappa: ["L'architetto trova un progetto per ristrutturare il commissariato e non resiste. Va a lavorarci e saluta {A}."],
        ferito: ["L'architetto cancella la pianta, ma un geometra ricorda le linee che ha firmato accanto a {A}."],
        male: ["Il commissario ottiene la pianta originale dal comune e vede subito il passaggio segreto di {A}. Manette."]
      } },
    "Ex Croupier di Las Vegas": { tag: "",
      caveau: {
        ok: ["L'ex croupier mischia le attenzioni come le carte e fa sembrare tutto un gioco: {A} esce col bottino.",
          "L'ex croupier distrae la guardia con un trucco della moneta. Il caveau di {A} si apre e si richiude."],
        scappa: ["L'ex croupier punta tutta la sua parte su un cavallo e se ne va a vedere la corsa. {A} non lo rivede più."],
        ferito: ["L'ex croupier fa svanire il bottino come un asso, ma una telecamera ha visto l'asso. E {A}."]
      },
      indagine: {
        ok: ["L'ex croupier gioca una mano con il commissario e lo manda fuori strada. {A} guadagna una notte.",
          "L'ex croupier mescola gli indizi come un mazzo: il nome di {A} finisce in fondo."],
        scappa: ["L'ex croupier ricorda che deve soldi a tutti e svanisce in una notte. {A} resta con il mazzo vuoto."],
        ferito: ["L'ex croupier bara bene, ma una signora ha visto tutto da lontano. Adesso ricorda anche {A}."],
        male: ["Il commissario conosce il trucco dei tre bicchieri e scopre subito sotto quale c'è {A}. Manette."]
      } },
    "Illusionista Professionista": { tag: "",
      caveau: {
        ok: ["L'illusionista fa svanire il bottino dentro un cappello. {A} lo porta fuori con un grande inchino.",
          "L'illusionista fa guardare tutti dalla parte sbagliata: il caveau di {A} è vuoto quando la guardia si volta."],
        scappa: ["L'illusionista svanisce davvero, con una nuvola di fumo e metà della cassa. {A} sente un applauso lontano."],
        ferito: ["Il trucco funziona, ma uno specchio riflette {A} su una telecamera. La polizia ora ha una foto."]
      },
      indagine: {
        ok: ["L'illusionista fa trovare al commissario una pista che svanisce quando la tocca. {A} si rilassa.",
          "L'illusionista fa scomparire le prove dal fascicolo davanti al commissario. {A} applaude da lontano."],
        scappa: ["L'illusionista scopre che il commissario conosce i suoi trucchi e parte per un tour. Lascia {A}."],
        ferito: ["Il trucco della carta svanita riesce, ma un bambino ha visto {A} riflesso nello specchio."],
        male: ["Il commissario ha un nipote che adora la magia: conosce il trucco e scopre {A}. Manette."]
      } },
    "Ladro Gentiluomo in Pensione": { tag: "",
      caveau: {
        ok: ["Il ladro gentiluomo entra coi guanti bianchi e lascia un biglietto di scuse. Il caveau di {A} è vuoto.",
          "Il ladro gentiluomo saluta il custode con il cappello e gli chiede l'ora. Nel frattempo {A} svuota il caveau."],
        scappa: ["Il ladro gentiluomo trova la banda poco elegante e si ritira in campagna. Lascia {A} con un inchino."],
        ferito: ["Il ladro gentiluomo è impeccabile, ma {A} dimentica il fazzoletto con le iniziali ricamate."]
      },
      indagine: {
        ok: ["Il ladro gentiluomo invita il commissario a prendere il tè: due ore di giardinaggio e {A} se la cava.",
          "Il ladro gentiluomo recapita al commissario una pista cortese e dettagliata: tocca seguirla. {A} sorride."],
        scappa: ["Il ladro gentiluomo decide che la banda di {A} non è all'altezza del suo smoking e se ne va."],
        ferito: ["Il tè è delizioso, ma il commissario nota due tazze sporche: ora cerca chi ha bevuto dalla seconda, cioè {A}."],
        male: ["Il ladro gentiluomo serve il tè al commissario, che sorseggia e chiede di {A}. A fine tazza, manette."]
      } },
    "Scassinatore Svizzero": { tag: "s",
      caveau: {
        ok: ["Lo scassinatore svizzero apre il caveau con precisione d'orologio: {A} esce col bottino in silenzio.",
          "Lo scassinatore svizzero ha una chiave per ogni serratura: il caveau di {A} è una delle sue preferite."],
        scappa: ["Lo scassinatore svizzero è puntuale: finito il colpo, alle diciotto in punto, va a cena. Lascia {A}."],
        ferito: ["Il caveau si apre in perfetto silenzio, ma {A} dimentica il cappuccio davanti all'ultima telecamera."]
      },
      indagine: {
        ok: ["Lo scassinatore svizzero richiude ogni serratura alla perfezione. Per il commissario nulla è successo a {A}.",
          "Lo scassinatore svizzero sistema le serrature come mai toccate. Il caso di {A} resta senza prove."],
        scappa: ["Lo scassinatore svizzero riceve un'offerta da una banca svizzera. Lascia {A} con un cioccolatino."],
        ferito: ["Lo scassinatore svizzero non lascia traccia, tranne un orologio d'oro che {A} ha perso nel corridoio."],
        male: ["Il commissario trova una serratura troppo perfetta per essere vera e capisce che dietro c'è {A}. Manette."]
      } },
    "Mago della Logistica": { tag: "",
      caveau: {
        ok: ["Il mago della logistica ha organizzato tutto al minuto: {A} esce dal caveau con ogni sacco al posto giusto.",
          "Il mago della logistica sposta il bottino in tre viaggi da dieci secondi. {A} non incrocia nessuno."],
        scappa: ["Il mago della logistica trova un piano migliore per consegnare pacchi e fa il corriere. Lascia {A}."],
        ferito: ["La consegna è perfetta, ma il pacco porta l'etichetta con il nome di {A}. Il commissario la legge."]
      },
      indagine: {
        ok: ["Il mago della logistica spedisce le prove a un indirizzo che non esiste. Il commissario le cerca, {A} ride.",
          "Il mago della logistica prepara per {A} un alibi con orari e ricevute. Il commissario si perde nell'archivio."],
        scappa: ["Il mago della logistica ricalcola la rotta e scopre che il percorso più corto passa lontano da {A}. Va."],
        ferito: ["Il mago spedisce i documenti in tutto il mondo, ma una bolla di consegna resta in banca con il nome di {A}."],
        male: ["Il mago della logistica sbaglia una consegna e le prove arrivano proprio al commissariato. Manette per {A}."]
      } },
    "Professore di Matematica Geniale": { tag: "",
      caveau: {
        ok: ["Il professore calcola ogni combinazione e il caveau di {A} cede al quarto tentativo.",
          "Il professore scrive su un bigliettino un numero e il caveau di {A} si apre. ¦ Era il numero civico."],
        scappa: ["Il professore scopre un teorema nuovo guardando il bottino e lascia la banda di {A} per pubblicarlo."],
        ferito: ["I conti tornano ovunque, tranne che alla telecamera: lì c'è il volto di {A} da qualunque angolo."]
      },
      indagine: {
        ok: ["Il professore dimostra al commissario che la probabilità che {A} sia colpevole è dello zero virgola zero uno.",
          "Il professore riempie la lavagna del commissario di formule e {A} resta fuori da tutti gli addendi."],
        scappa: ["Il professore si chiude in aula per il resto dell'anno e lascia la banda. {A} riceve un esercizio."],
        ferito: ["Il professore dimostra tutto, tranne che un testimone ricordi bene {A}. Il commissario scrive il suo nome."],
        male: ["Il commissario ricontrolla la dimostrazione del professore e trova un errore di segno: manette per {A}."]
      } },
    "Truccatore del Cinema": { tag: "",
      caveau: {
        ok: ["Il truccatore dà a {A} la faccia del direttore con matita e cipria: il custode saluta e apre il caveau.",
          "Il truccatore invecchia {A} di trent'anni con matita e cipria. Il custode tiene pure aperta la porta."],
        scappa: ["Il truccatore riceve un ruolo da protagonista a teatro e lascia la banda di {A} tra cipria e applausi."],
        ferito: ["Il trucco è perfetto, ma si scioglie sotto un faretto e una telecamera riprende il vero viso di {A}."]
      },
      indagine: {
        ok: ["Il truccatore cambia faccia a {A} ogni giorno: i testimoni descrivono tre persone diverse.",
          "Il truccatore dà a {A} una barba finta e un neo vistoso: i testimoni ricordano il neo e non la faccia."],
        scappa: ["Il truccatore litiga col commissario sulle buste di cipria e se ne va indignato. {A} resta senza trucchi."],
        ferito: ["Il neo finto si stacca davanti a un bar: il barista ricorda la faccia vera di {A}."],
        male: ["Il truccatore è bravissimo, ma sotto la barba finta il commissario riconosce subito {A}. Manette."]
      } },
    "Esperto di Allarmi": { tag: "s",
      caveau: {
        ok: ["L'esperto di allarmi taglia il filo giusto tra undici: il caveau di {A} resta muto e aperto.",
          "L'esperto di allarmi sa quanto dura il ritardo del sensore: {A} esce col bottino un secondo prima che suoni."],
        scappa: ["L'esperto di allarmi si sente in colpa per aver spento un sistema così bello. Lascia {A} e va in banca."],
        ferito: ["L'esperto di allarmi spegne tutto, ma un sensore a batteria resta acceso. Ha scattato la faccia di {A}."]
      },
      indagine: {
        ok: ["L'esperto di allarmi riscrive il registro: la porta del caveau risulta aperta già da ieri. {A} se la cava.",
          "L'esperto di allarmi fa trovare al commissario dieci falsi allarmi con dieci sospetti. {A} è in fondo."],
        scappa: ["L'esperto di allarmi scopre che il suo allarme di casa è guasto e corre a ripararlo. Lascia {A}."],
        ferito: ["L'esperto di allarmi cancella ogni segnale, ma il registro a mano del custode ha ancora la firma di {A}."],
        male: ["L'esperto di allarmi disattiva tutto tranne l'allarme del commissariato. Per {A} arrivano le manette."]
      } },
    "Studente di Ingegneria": { tag: "",
      caveau: {
        ok: ["Lo studente costruisce un attrezzo con un tubo e una molla: il caveau di {A} si apre al secondo tentativo.",
          "Lo studente ha letto il manuale dell'impianto per un esame: {A} sa dove passare e dove no."],
        scappa: ["Lo studente ricorda l'esame di domani e lascia la banda di {A}, con tutti i suoi appunti."],
        ferito: ["Il colpo riesce, ma lo studente lascia sul caveau la tessera universitaria. Il commissario cerca anche {A}."]
      },
      indagine: {
        ok: ["Lo studente scrive un programma per mischiare i dati del commissario: il nome di {A} annega tra diecimila.",
          "Lo studente prepara per {A} un alibi con orario d'aula e firma del professore. Il commissario ci crede."],
        scappa: ["Lo studente scopre che per laurearsi non può avere precedenti e lascia {A} con un sorriso imbarazzato."],
        ferito: ["Lo studente cancella molto, ma un compagno di corso lo riconosce e racconta di {A} al commissario."],
        male: ["Il programma dello studente si blocca davanti al commissario e mostra le prove contro {A}. Manette."]
      } },
    "Elettricista di Quartiere": { tag: "",
      caveau: {
        ok: ["L'elettricista stacca il contatore giusto e per un minuto la banca resta al buio: il caveau di {A} si apre.",
          "L'elettricista riconosce il cavo giusto e lo scavalca con una pinza. {A} entra e nessun allarme suona."],
        scappa: ["L'elettricista riceve una chiamata per un guasto in una villa e lascia {A} con un cacciavite in mano."],
        ferito: ["L'elettricista toglie la corrente, ma una luce d'emergenza scatta e illumina il volto di {A} per un attimo."]
      },
      indagine: {
        ok: ["L'elettricista fa saltare la luce del commissariato per tutta la notte: i fascicoli su {A} restano al buio.",
          "L'elettricista cambia i contatori di mezza zona: per i registri la banca era al buio. {A} non c'entra."],
        scappa: ["L'elettricista scopre una bolletta da pagare al commissario e si dilegua, lasciando {A}."],
        ferito: ["Il blackout copre il colpo, ma una vicina con la torcia ha visto in faccia {A}."],
        male: ["Il blackout dell'elettricista finisce quando arriva il commissario: la luce illumina {A}. Manette."]
      } },
    "Programmatore Junior": { tag: "",
      caveau: {
        ok: ["Il programmatore junior prova tre password e la terza funziona: «admin». Il caveau di {A} si apre.",
          "Il programmatore junior copia il codice da un sito e, a sorpresa, funziona. {A} entra ed esce senza guai."],
        scappa: ["Il programmatore junior ottiene uno stage e smette subito di fare il ladro. Lascia {A} con un adesivo."],
        ferito: ["Il programmatore junior dimentica di spegnere la webcam del portatile: la faccia di {A} è su un server."]
      },
      indagine: {
        ok: ["Il programmatore junior cancella un file, lo ripristina, lo cancella. Alla fine non resta niente di {A}.",
          "Il programmatore junior riempie il commissariato di notifiche: il computer si blocca, {A} guadagna tempo."],
        scappa: ["Il programmatore junior si accorge di aver cancellato anche il suo compenso e si offende. Lascia {A}."],
        ferito: ["Il programmatore junior cancella tutto, ma lascia online un backup col nome di {A}."],
        male: ["Il programmatore junior cancella il disco sbagliato: il commissario ritrova le prove di {A}. Manette."]
      } },
    "Appassionato di Enigmi": { tag: "",
      caveau: {
        ok: ["L'appassionato guarda la combinazione come un rebus: dopo due minuti il caveau di {A} fa «click».",
          "L'appassionato risolve l'indovinello sul pannello. Il caveau di {A} gli risponde con un tonfo d'apertura."],
        scappa: ["L'appassionato trova un cruciverba difficilissimo e dimentica il colpo. Lascia {A} con le sillabe."],
        ferito: ["L'appassionato risolve tutto, ma firma sul registro con un anagramma che, ricomposto, dice {A}."]
      },
      indagine: {
        ok: ["L'appassionato lascia al commissario tre indizi che si contraddicono. Mentre li risolve, {A} cambia città.",
          "L'appassionato fa un rebus con le prove: il commissario ci passa la notte, e {A} la passa a dormire."],
        scappa: ["L'appassionato non sopporta che il commissario risolva un enigma prima di lui. Se ne va offeso, lasciando {A}."],
        ferito: ["L'enigma del depistaggio è perfetto, ma il commissario lo risolve a metà: sa il quartiere e il nome di {A}."],
        male: ["Il commissario ama i rebus e risolve quello dell'appassionato in dieci minuti. La soluzione è {A}: manette."]
      } },
    "Ex Guardia Giurata": { tag: "s",
      caveau: {
        ok: ["L'ex guardia sa i giri di ronda a memoria: {A} entra nel caveau mentre il collega controlla il parcheggio.",
          "L'ex guardia sa che il cambio turno dura quattro minuti. Il caveau di {A} ne richiede tre."],
        scappa: ["L'ex guardia sente la sirena e il vecchio senso del dovere: lascia {A} e va a chiedere il posto in banca."],
        ferito: ["L'ex guardia conosce ogni telecamera, tranne quella montata ieri. Adesso la polizia ha una foto di {A}."]
      },
      indagine: {
        ok: ["L'ex guardia conosce le abitudini degli agenti e porta {A} fuori dal giro dei controlli.",
          "L'ex guardia dà al commissario una falsa pista, con la voce di un collega. Lui va fuori città, {A} no."],
        scappa: ["L'ex guardia incontra un vecchio capo che le offre il posto e lascia {A} sul marciapiede."],
        ferito: ["L'ex guardia sa dove non guardare, ma un suo ex collega ha già visto il volto di {A} e lo riferisce."],
        male: ["Il commissario riconosce la vecchia divisa dell'ex guardia e, seguendo lei, arriva a {A}: manette."]
      } },
    "Perito Chimico": { tag: "",
      caveau: {
        ok: ["Il perito chimico scioglie il chiavistello con un liquido speciale. Il caveau di {A} si apre in silenzio.",
          "Il perito chimico crea un profumo di caffè: la guardia segue l'odore e {A} svuota il caveau."],
        scappa: ["Il perito chimico trova nel bottino una sostanza rara e corre in laboratorio. Lascia {A} con un barattolo."],
        ferito: ["Il perito chimico pulisce con un prodotto fluorescente, che sotto la luce nera brilla con la mano di {A}."]
      },
      indagine: {
        ok: ["Il perito chimico fa credere alla polizia che le tracce siano di un detersivo: {A} non è sospetto.",
          "Il perito chimico lascia polvere sospetta: è zucchero, ma il laboratorio ci mette una settimana. {A} respira."],
        scappa: ["Il perito chimico perde la pazienza quando il commissario scambia l'acido per aceto e se ne va. {A} resta."],
        ferito: ["Il perito chimico lava via tutto, ma lascia un'impronta di spray fluo che porta alla porta di {A}."],
        male: ["Il perito chimico sbaglia l'etichetta e il commissario trova un barattolo con il nome di {A}. Manette."]
      } },
    "Fan di Film di Rapine": { tag: "",
      caveau: {
        ok: ["Il fan ha visto cento colpi al cinema e li rifà tutti: il caveau di {A} si apre come in un copione.",
          "Il fan fa il conto alla rovescia come negli ultimi minuti di un film. {A} esce col bottino a zero."],
        scappa: ["Il fan scopre che nella vita vera i colpi sono noiosi e lascia {A} per vedere il finale di un film."],
        ferito: ["Il fan guarda in camera con aria da attore e la faccia di {A}, vicino a lui, resta nell'inquadratura."]
      },
      indagine: {
        ok: ["Il fan costruisce l'alibi come in un film: scontrini e due testimoni veri. {A} è fuori.",
          "Il fan fa svanire gli indizi come nei film: un camion, un cambio di targa e un buon montaggio. {A} respira."],
        scappa: ["Il fan si convince di essere il protagonista e che la banda di {A} sia troppo piccola. Va a cercare un cast."],
        ferito: ["Il fan copia una scena troppo bene: il commissario l'ha vista anche lui e riconosce lo stile di {A}."],
        male: ["Il fan mette in scena un finale da film, ma il commissario spoilera: manette per {A} prima dei titoli di coda."]
      } },
    "Giocatore di Scacchi": { tag: "",
      caveau: {
        ok: ["Il giocatore di scacchi prevede otto mosse della guardia: {A} entra, esce e prende il bottino in tempo.",
          "Il giocatore di scacchi muove {A} come un pedone: una casella alla volta fino a sfondare. Il caveau si apre."],
        scappa: ["Il giocatore di scacchi propone patta alla banda e se ne va a un torneo. {A} resta con la scacchiera."],
        ferito: ["Il giocatore di scacchi ha pensato a tutto, ma non allo specchio dell'ingresso. {A} è nell'inquadratura."]
      },
      indagine: {
        ok: ["Il giocatore di scacchi sacrifica una pista di poco conto: il commissario la mangia e {A} se ne va.",
          "Il giocatore di scacchi nasconde le prove dietro un'apertura: il commissario sposta pedine, {A} se ne va."],
        scappa: ["Il giocatore di scacchi capisce di aver perso e lascia la banda di {A} con un inchino."],
        ferito: ["Il giocatore di scacchi prevede il commissario a dieci mosse, ma l'undicesima è un testimone che ricorda {A}."],
        male: ["Il commissario sacrifica una torre falsa e il giocatore ci casca: scacco matto, e manette per {A}."]
      } },
    "Videomaker di Tutorial": { tag: "r",
      caveau: {
        ok: ["Il videomaker spiega a bassa voce ogni passo del colpo come in un tutorial. {A} segue e il caveau si apre.",
          "Il videomaker ha provato il colpo dieci volte. Al caveau di {A} manca solo «iscrivetevi al canale»."],
        scappa: ["Il videomaker ha già pubblicato un video del colpo e lascia la banda di {A} per rispondere ai commenti."],
        ferito: ["Il videomaker lascia la camera accesa per sbaglio. In rete c'è un video con la faccia di {A} in primo piano."]
      },
      indagine: {
        ok: ["Il videomaker monta le immagini della banca in modo che sembrino vecchie. {A} resta fuori dal fascicolo.",
          "Il videomaker pubblica un video che dice che {A} era a una fiera. Cinquanta commenti confermano."],
        scappa: ["Il videomaker scopre che il commissario ha più iscritti di lui e va a seguirlo. Lascia {A}."],
        ferito: ["Il videomaker cancella il video, ma qualcuno l'aveva già scaricato. Il nome di {A} è nei commenti."],
        male: ["Il video dell'alibi diventa virale e il commissario lo guarda al rallentatore: si vede {A}. Manette."]
      } },
    "Cassiere di Banca Pentito": { tag: "",
      caveau: {
        ok: ["Il cassiere pentito sussurra il codice del caveau con un sospiro: {A} lo digita e il bottino esce.",
          "Il cassiere pentito sa quando arriva il furgone e quando se ne va. {A} svuota il caveau nel minuto giusto."],
        scappa: ["Il cassiere pentito si commuove davanti al suo vecchio sportello e torna a lavorare. Lascia {A}."],
        ferito: ["Il cassiere pentito fa il colpo, ma saluta una collega per abitudine. Lei ricorda il nome di {A}."]
      },
      indagine: {
        ok: ["Il cassiere pentito sistema i registri: il commissario non trova ammanchi di nessun tipo. {A} se la cava.",
          "Il cassiere pentito inventa un modulo nuovo che il commissario compila per tre giorni. {A} intanto si defila."],
        scappa: ["Il cassiere pentito confessa di sentirsi in colpa e va a pregare in chiesa. Lascia {A} a casa."],
        ferito: ["Il cassiere pentito ripulisce i registri, ma una ex collega ricorda un cliente curioso: {A}."],
        male: ["Il cassiere pentito si pente al telefono col commissario e gli sfugge l'indirizzo di {A}. Manette."]
      } },
    "Studente di Giurisprudenza": { tag: "",
      caveau: {
        ok: ["Lo studente ripassa gli articoli del codice mentre {A} svuota il caveau. ¦ Non ha ripassato quelli utili.",
          "Lo studente sa che il turno finisce alle due. {A} entra alle una e cinquantotto."],
        scappa: ["Lo studente scopre sul codice che il colpo è un reato e lascia la banda di {A} con un cavillo."],
        ferito: ["Lo studente fa firmare un modulo a {A} per un cavillo. Sul modulo ci sono nome, indirizzo e foto."]
      },
      indagine: {
        ok: ["Lo studente trova un vizio di forma nel verbale: tutto quello che riguarda {A} vale zero.",
          "Lo studente cita articoli a raffica: il commissario, sommerso, rinvia tutto a lunedì. {A} guadagna tempo."],
        scappa: ["Lo studente si accorge che per fare l'avvocato non deve avere amici ladri e lascia {A}."],
        ferito: ["Il cavillo salva {A} in aula, ma non dal gossip del quartiere: tutti sanno il suo nome."],
        male: ["Lo studente cita l'articolo sbagliato e il commissario lo corregge. Per {A} scattano le manette."]
      } },
    "Radioamatore": { tag: "",
      caveau: {
        ok: ["Il radioamatore ascolta le frequenze della sorveglianza: {A} sa quando passa il giro e svuota il caveau.",
          "Il radioamatore manda un sibilo sul canale della guardia: va a controllare l'antenna sul tetto. {A} lavora."],
        scappa: ["Il radioamatore capta un segnale misterioso e lascia la banda di {A} per seguirlo."],
        ferito: ["Il radioamatore chiede conferma via radio, ma il commissario ascolta. {A} ripete il proprio nome in chiaro."]
      },
      indagine: {
        ok: ["Il radioamatore trasmette un falso messaggio: la polizia corre a est mentre {A} va a ovest.",
          "Il radioamatore ripete in codice un alibi per {A} su tutte le frequenze. Il commissario annota, senza capire."],
        scappa: ["Il radioamatore sente la voce di un vecchio amico lontano e parte, lasciando {A}."],
        ferito: ["Il radioamatore copre ogni canale, ma un ragazzo ha registrato tutto e conosce la voce di {A}."],
        male: ["Il commissario intercetta il messaggio del radioamatore e arriva dritto a {A}. Scattano le manette."]
      } },
    "Riparatore di Cellulari": { tag: "",
      caveau: {
        ok: ["Il riparatore smonta il pannello del caveau con un cacciavite da telefonini. {A} entra in cinque minuti.",
          "Il riparatore ha un cavo per tutto: lo infila nel sensore e {A} ha la strada libera."],
        scappa: ["Il riparatore riceve cinquanta telefoni da sistemare e lascia la banda di {A} per ripararli."],
        ferito: ["Il riparatore fa un selfie con il telefono della guardia per provare la fotocamera. Dietro c'è {A}."]
      },
      indagine: {
        ok: ["Il riparatore ripulisce il telefono di {A} da ogni messaggio sospetto e lo riconsegna a nuovo.",
          "Il riparatore rimette a zero il telefono di {A}: niente cronologia, niente posizione, solo sfondi di montagna."],
        scappa: ["Il riparatore rompe per sbaglio il cellulare del commissario e fugge per la paura. Lascia {A}."],
        ferito: ["Il riparatore cancella il telefono, ma il cloud ricorda tutto: il commissario ha la posizione di {A}."],
        male: ["Il riparatore lascia il tracciamento acceso: il puntino rosso porta il commissario da {A}. Manette."]
      } },
    "Impiegato Comunale": { tag: "",
      caveau: {
        ok: ["L'impiegato comunale ha il timbro per l'ispezione: la guardia lascia entrare {A} e firma pure la ricevuta.",
          "L'impiegato comunale ha la pianta del palazzo con tutti i passaggi dimenticati. {A} esce dall'archivio."],
        scappa: ["L'impiegato comunale scopre che il turno è finito e se ne va, bottino o no. {A} resta senza di lui."],
        ferito: ["L'impiegato comunale fa firmare a {A} il registro dei visitatori. Il commissario lo legge a colazione."]
      },
      indagine: {
        ok: ["L'impiegato comunale smarrisce la pratica di {A}: per la burocrazia non esiste. ¦ E non esisterà fino a lunedì.",
          "L'impiegato comunale manda il commissario di sportello in sportello. {A} guadagna una settimana di tempo."],
        scappa: ["L'impiegato comunale riceve il trasferimento a un altro ufficio e lascia {A} con un modulo da compilare."],
        ferito: ["L'impiegato comunale perde la pratica, ma una copia carbone sopravvive con il nome di {A}."],
        male: ["L'impiegato comunale ritrova la pratica proprio mentre passa il commissario. Per {A} manette, con timbro."]
      } },
    "Cruciverbista Provetto": { tag: "",
      caveau: {
        ok: ["Il cruciverbista risolve il codice come una definizione: sette lettere, e il caveau di {A} si apre.",
          "Il cruciverbista trova il codice del caveau nelle parole crociate del direttore. {A} lo digita."],
        scappa: ["Il cruciverbista trova un cruciverba gigante e si dimentica la banda. Lascia {A} con tre orizzontali."],
        ferito: ["Il cruciverbista compila anche il modulo della banca: la parola in verticale è il nome di {A}."]
      },
      indagine: {
        ok: ["Il cruciverbista fa degli indizi una griglia di incroci sbagliati. Il commissario si incastra, {A} no.",
          "Il cruciverbista dà una definizione per ogni prova: il commissario arriva a una pasticceria. {A} respira."],
        scappa: ["Il cruciverbista si accorge che il commissario non sa le parole crociate e si annoia. Se ne va, lasciando {A}."],
        ferito: ["Il cruciverbista fa un ottimo depistaggio, ma il commissario risolve una definizione e legge {A}."],
        male: ["Il commissario completa il cruciverba dell'alibi e le lettere formano una parola sola: {A}. Manette."]
      } },
    "Appassionato di Droni": { tag: "r",
      caveau: {
        ok: ["L'appassionato di droni manda un drone a ronzare nel cortile: la guardia va a vedere e {A} svuota il caveau.",
          "L'appassionato di droni controlla i corridoi con una piccola telecamera volante. {A} sa dove andare."],
        scappa: ["L'appassionato di droni vede un drone nuovo in vetrina e lascia la banda di {A} per comprarlo."],
        ferito: ["Il drone controlla il tetto, ma una sua luce illumina il volto di {A} davanti a una telecamera."]
      },
      indagine: {
        ok: ["L'appassionato di droni fa volare tre droni su tre quartieri: il commissario cerca ovunque, tranne da {A}.",
          "L'appassionato di droni filma un finto sospetto in fuga. Il commissario gli corre dietro e {A} cambia strada."],
        scappa: ["Il drone cade sul tetto del commissariato e l'appassionato scappa a recuperarlo. Lascia {A}."],
        ferito: ["Il drone riprende una strada, ma anche un balcone, dove si vede {A} con la finestra aperta."],
        male: ["Il drone ronza così forte che il commissario alza lo sguardo, vede {A} e chiama le volanti. Manette."]
      } },
    "Guardia Notturna": { tag: "s",
      caveau: {
        ok: ["La guardia notturna sa quando fa il giro un collega e quando fa il pisolino. {A} entra nel buco giusto.",
          "La guardia notturna spegne l'interruttore giusto e dice «tutto bene» alla radio. Il caveau di {A} è aperto."],
        scappa: ["La guardia notturna sente il turno finire e va a casa a dormire, lasciando la banda di {A}."],
        ferito: ["La guardia notturna copre {A} fino all'ultimo, ma timbra il cartellino con due nomi."]
      },
      indagine: {
        ok: ["La guardia notturna dice al commissario che quella notte ha visto solo gatti. {A} ringrazia.",
          "La guardia notturna scrive un giro di ronda perfetto: il commissario non trova un buco, e {A} un alibi."],
        scappa: ["La guardia notturna scopre che il commissario fa turni peggiori dei suoi e va a consolarlo. Lascia {A}."],
        ferito: ["La guardia notturna racconta il minimo al commissario, ma sbaglia una virgola e il nome di {A} esce."],
        male: ["La guardia notturna sbadiglia e dice il nome di {A}. Il commissario ringrazia: manette."]
      } },
    "Perito Informatico": { tag: "",
      caveau: {
        ok: ["Il perito informatico guarda i log e trova il minuto in cui nessuno controlla. {A} entra nel caveau.",
          "Il perito informatico ritocca il badge: il caveau di {A} lo accetta come quello del direttore."],
        scappa: ["Il perito informatico viene chiamato in tribunale e lascia la banda di {A} con una perizia."],
        ferito: ["Il perito informatico non lascia log, ma l'impronta digitale sul lettore sì: è di {A}."]
      },
      indagine: {
        ok: ["Il perito informatico scrive una perizia: i file prodotti da {A} non sono quelli del colpo.",
          "Il perito informatico dimostra al commissario che l'orario del video è sbagliato. {A} se la cava."],
        scappa: ["Il perito informatico viene assunto dalla polizia e lascia {A} con una copia di backup."],
        ferito: ["Il perito informatico fa una perizia perfetta, ma un file residuo ricorda ancora il nome di {A}."],
        male: ["Il commissario ordina una contro-perizia e la contro-perizia trova il file di {A}. Manette."]
      } },
    "Organizzatore di Matrimoni": { tag: "",
      caveau: {
        ok: ["L'organizzatore di matrimoni pianifica tutto con la lista invitati: il caveau di {A} si apre come il buffet.",
          "L'organizzatore distrae la guardia con una torta di nozze fuori programma. La guardia mangia e {A} lavora."],
        scappa: ["L'organizzatore riceve il matrimonio dell'anno e lascia la banda di {A} per una lista di tavoli."],
        ferito: ["L'organizzatore fa passare {A} per un fotografo, ma la foto di gruppo è così nitida che si vede la faccia."]
      },
      indagine: {
        ok: ["L'organizzatore consegna al commissario una lista di duecento invitati con un alibi per {A}: tavolo sette.",
          "L'organizzatore riempie il commissariato di partecipazioni da contare. {A} esce tra un confetto e l'altro."],
        scappa: ["L'organizzatore si accorge che al commissariato manca un rinfresco e si offre di cucinarlo. Lascia {A}."],
        ferito: ["L'organizzatore sistema ogni cosa, ma una invitata ricorda il nome di {A} e lo scrive su un biglietto."],
        male: ["L'organizzatore scrive il nome di {A} sul segnaposto sbagliato, proprio al tavolo del commissario. Manette."]
      } },
    "Giocatore di Poker della Domenica": { tag: "",
      caveau: {
        ok: ["Il giocatore di poker bluffa con un finto tesserino di manutenzione. La guardia passa e {A} svuota il caveau.",
          "Il giocatore di poker conta le guardie come carte e passa per la mano più sicura. {A} apre il caveau."],
        scappa: ["Il giocatore di poker sente odore di una partita grossa e lascia la banda di {A} a metà colpo."],
        ferito: ["Il giocatore di poker non fa una piega, ma la telecamera nota {A} che sorride per sbaglio."]
      },
      indagine: {
        ok: ["Il giocatore di poker bluffa col commissario con una faccia di pietra: la pista falsa regge e {A} è fuori.",
          "Il giocatore di poker rilancia con un alibi enorme. Il commissario non vede, e {A} incassa."],
        scappa: ["Il giocatore di poker riceve un invito a un torneo e lascia {A} con un asso in mano."],
        ferito: ["Il bluff regge a metà: il commissario fiuta qualcosa e chiede in giro di {A}."],
        male: ["Il commissario vede il bluff e rilancia: scala reale di manette. Il piatto è {A}."]
      } },
    "Appassionato di Escape Room": { tag: "",
      caveau: {
        ok: ["L'appassionato cerca il codice dietro il quadro e sotto il tappeto: il caveau di {A} cede in pochi minuti.",
          "L'appassionato di escape room tratta il caveau come un gioco col tempo: indizi, ordine, e {A} esce in tempo."],
        scappa: ["L'appassionato di escape room trova la banda troppo facile e lascia {A} per una stanza più difficile."],
        ferito: ["L'appassionato cerca tutti gli indizi, ma lascia nel caveau il foglio di appunti con il nome di {A}."]
      },
      indagine: {
        ok: ["L'appassionato nasconde le prove in un lucchetto a combinazione che nessuno indovina. {A} è al sicuro.",
          "L'appassionato mette davanti al commissario tre indizi a catena: ci passa tre giorni. {A} si riposa."],
        scappa: ["L'appassionato trova al commissariato una stanza chiusa e non resiste: ci entra e lascia {A}."],
        ferito: ["Il commissario risolve il primo indizio e trova il secondo: una foto di {A}."],
        male: ["Il commissario esce dalla stanza degli enigmi in quarantacinque minuti e trova {A}. Le manette scattano."]
      } },
    "Fabbro di Paese": { tag: "",
      caveau: {
        ok: ["Il fabbro conosce ogni serratura del paese e quella del caveau è sua cugina. {A} apre in un minuto.",
          "Il fabbro lima la chiave giusta su due piedi. Il caveau di {A} gira con un clic d'olio."],
        scappa: ["Il fabbro riceve una chiamata per aprire una porta di un vecchio cliente e lascia la banda di {A}."],
        ferito: ["Il fabbro lavora in silenzio, ma la chiave inglese di {A} cade sul pavimento con il suo nome scritto sopra."]
      },
      indagine: {
        ok: ["Il fabbro cambia tutte le serrature toccate dalla banda: il commissario trova porte nuove. {A} se la cava.",
          "Il fabbro mette al caveau una serratura identica: per il commissario nessuno l'ha mai aperta. {A} sorride."],
        scappa: ["Il fabbro vede una porta blindata troppo bella e lascia {A} per andare ad ammirarla."],
        ferito: ["Il fabbro cambia la serratura, ma il vecchio cilindro finisce in una discarica dove un testimone ricorda {A}."],
        male: ["Il fabbro lascia aperta una porta secondaria: il commissario entra e trova {A}. Manette."]
      } },
    "Segretaria Super Organizzata": { tag: "",
      caveau: {
        ok: ["La segretaria ha un piano scritto con colori diversi per ogni minuto. {A} svuota il caveau seguendo le frecce.",
          "La segretaria sa gli orari di ogni dipendente: il caveau di {A} si apre mentre tutti sono in pausa pranzo."],
        scappa: ["La segretaria controlla il bottino per colore, lo trova disordinato e lascia la banda di {A} con una nota."],
        ferito: ["La segretaria scrive tutto in agenda, e l'agenda finisce sulla scrivania del commissario con il nome di {A}."]
      },
      indagine: {
        ok: ["La segretaria prepara per {A} un fascicolo con date e testimoni: il commissario chiude la pista.",
          "La segretaria fissa al commissario trenta appuntamenti falsi. Lui è sempre impegnato e {A} guadagna tempo."],
        scappa: ["La segretaria viene assunta in commissariato per il suo ordine e lascia {A} con un fascicolo."],
        ferito: ["La segretaria spedisce un fax sbagliato: al commissariato arriva una pagina con il nome di {A}."],
        male: ["La segretaria etichetta tutto con ordine, anche la cartella «Colpo di {A}». Il commissario la trova: manette."]
      } },
    "Ex Militare di Leva": { tag: "",
      caveau: {
        ok: ["L'ex militare sa muoversi nel buio come in marcia: {A} entra nel caveau senza far scricchiolare un'asse.",
          "L'ex militare dà il passo e tiene l'ordine: {A} esce dal caveau con il bottino a ritmo."],
        scappa: ["L'ex militare riceve un richiamo del suo vecchio reparto e lascia la banda di {A} con un saluto."],
        ferito: ["L'ex militare marcia alla perfezione, ma i suoi stivali lasciano un'impronta accanto a quella di {A}."]
      },
      indagine: {
        ok: ["L'ex militare organizza la fuga di {A} in tre scaglioni, in perfetta formazione. Il commissario si perde.",
          "L'ex militare ripete «non ricordo niente» identico per un'ora: l'interrogatorio si arena e {A} resta fuori."],
        scappa: ["L'ex militare vede il commissario con le mostrine e fa il saluto per riflesso. Poi scappa, lasciando {A}."],
        ferito: ["L'ex militare scatta sull'attenti davanti a {A}: «Agli ordini, capo!». Un agente ricorda quella faccia."],
        male: ["L'ex militare risponde «signorsì» al commissario e gli dà il nome di {A}. Manette."]
      } },
    "Il Cugino che Formatta i PC": { tag: "",
      caveau: {
        ok: ["Il cugino formatta per sbaglio la sicurezza: il caveau di {A} si apre mentre il computer si riavvia. ¦ Fortuna sfacciata.",
          "Il cugino riavvia il router della banca per «provare». Per un minuto le porte sono aperte e {A} ne approfitta."],
        scappa: ["Il cugino prende il computer di {A} per «dargli una pulita» e lo restituisce vuoto. Se ne va offeso."],
        ferito: ["Il cugino formatta le telecamere, tranne quella che registra su un cloud. C'è la faccia di {A}."]
      },
      indagine: {
        ok: ["Il cugino cancella la cartella sbagliata del commissario: svanisce un'indagine, quella su {A}.",
          "Il cugino formatta il disco del commissariato «per far bene». Tutti i fascicoli tornano vuoti e {A} respira."],
        scappa: ["Il cugino capisce di aver formattato il computer sbagliato e fugge per la vergogna. Lascia {A}."],
        ferito: ["Il cugino formatta tutto, ma dimentica la chiavetta con le foto delle vacanze, dove compare {A}."],
        male: ["Il cugino formatta il disco sbagliato: svanisce l'alibi di {A}. Il commissario ride e mette le manette."]
      } },
    "Quello col Computer del Novantotto": { tag: "",
      caveau: {
        ok: ["Il computer del novantotto fischia come un modem: la guardia va a controllare la linea. {A} lavora.",
          "Il vecchio computer impiega venti minuti ad avviarsi e la sicurezza lo ignora. {A} entra."],
        scappa: ["Il computer si blocca per la quinta volta e quello col computer del novantotto lascia la banda di {A}, offeso."],
        ferito: ["La vecchia stampante della banca sputa una pagina con il piano e il nome di {A}. Il commissario la trova."]
      },
      indagine: {
        ok: ["Il commissario prova a leggere i dischi del computer del novantotto e non trova un lettore. {A} se la cava.",
          "Il vecchio computer cancella i file con un tasto introvabile. Il commissario lo cerca e {A} guadagna tempo."],
        scappa: ["Il computer si spegne con un botto di ventola e quello col computer del novantotto fugge, lasciando {A}."],
        ferito: ["Il computer del novantotto non cancella niente: ogni cosa resta nei suoi dischi, nome di {A} compreso."],
        male: ["Il commissario riconosce il rumore del modem e lo segue fino a {A}. Manette."]
      } },
    "Il Complottista del Bar": { tag: "r",
      caveau: {
        ok: ["Il complottista fa una predica sui satelliti nella piazza: la guardia esce a discutere. {A} entra nel caveau.",
          "Il complottista racconta alla guardia dei rettiliani nella banca: lei ascolta due ore. {A} apre il caveau."],
        scappa: ["Il complottista si convince che la banda di {A} sia una trappola dei servizi e svanisce nel nulla."],
        ferito: ["Il complottista ripete ad alta voce il piano al bar. Il barista ricorda bene il nome di {A}."]
      },
      indagine: {
        ok: ["Il complottista dice al commissario che il colpevole è la luna. Lui scrive e perde un'ora. {A} se la cava.",
          "Il complottista riempie il bar di indizi falsi: il commissario ne segue uno e si perde. {A} guadagna tempo."],
        scappa: ["Il complottista nota che il commissario ha un'antenna sul tetto e lascia {A} per paura dei segnali."],
        ferito: ["Il complottista parla a vanvera, ma sbaglia e dice un indirizzo vero: quello di {A}."],
        male: ["Il complottista giura che il colpevole non è {A} e lo ripete cinque volte. Il commissario capisce: manette."]
      } },
    "La Cartomante di Quartiere": { tag: "",
      caveau: {
        ok: ["La cartomante gira una carta e dice «adesso»: {A} entra nel caveau proprio mentre le telecamere si riavviano. ¦ Fortuna, non magia.",
          "La cartomante sente un cattivo presagio e fa aspettare {A} quattro minuti: la guardia passa e non torna."],
        scappa: ["La cartomante vede una torre che cade nel futuro di {A} e se ne va in fretta."],
        ferito: ["La cartomante dice a {A} di guardare in alto: una telecamera sorride e registra la faccia."]
      },
      indagine: {
        ok: ["La cartomante riempie il commissario di profezie fumose: passa la mattina a decifrarle. {A} ne approfitta. ¦ Il Toro non c'entra.",
          "La cartomante dà al commissario un nome inventato: ci vuole mezza giornata per scartarlo. {A} guadagna tempo."],
        scappa: ["La cartomante vede nei fondi del caffè il commissario in persona e lascia {A} senza un saluto."],
        ferito: ["La cartomante dice a un testimone che vede il suo futuro: lui, per ricambiare, ricorda il viso di {A}."],
        male: ["La cartomante legge i tarocchi al commissario e per sbaglio indovina dov'è {A}. Scattano le manette."]
      } },
    "Il Nipote Gamer": { tag: "",
      caveau: {
        ok: ["Il nipote gamer sa che le guardie fanno un percorso fisso, come i mostri nei livelli. {A} lo segue.",
          "Il nipote trova il punto cieco delle telecamere come un bug del gioco. {A} ci passa in mezzo."],
        scappa: ["Il nipote ha raggiunto il livello massimo e lascia la banda di {A} per tornare al suo salotto."],
        ferito: ["Il nipote urla «dietro di te» nelle cuffie: la guardia sente da lontano e la telecamera riprende {A}."]
      },
      indagine: {
        ok: ["Il nipote fa partire uno streaming dove {A} sta giocando in diretta a quell'ora: seimila testimoni.",
          "Il nipote dice al commissario che a quell'ora era connesso con {A} a una partita online. Il registro conferma."],
        scappa: ["Il nipote riceve un invito per un torneo e lascia {A} a metà partita."],
        ferito: ["Il nipote scrive in chat il vero nome di {A} per distrazione. Qualcuno lo copia."],
        male: ["Il nipote urla il nome di {A} nelle cuffie con il microfono aperto verso il commissario. Game over: manette."]
      } },
    "La Maestra delle Elementari": { tag: "",
      caveau: {
        ok: ["La maestra rimprovera la guardia per le scarpe slacciate: lei fa il nodo e perde il giro. {A} passa.",
          "La maestra suona il fischietto in giardino, lontano. La guardia va a controllare e {A} svuota il caveau."],
        scappa: ["La maestra guarda l'orologio: è l'ora della ricreazione. Lascia {A} con una nota sul diario."],
        ferito: ["La maestra mette un adesivo con il nome di {A} sulla borsa del bottino. Il commissario ci scopre il nome."]
      },
      indagine: {
        ok: ["La maestra giura al commissario che {A} era alla recita della scuola, con venti genitori. Lui ne prende nota.",
          "La maestra mostra al commissario il registro delle presenze: la sua classe era a casa. {A} respira."],
        scappa: ["La maestra capisce che la banda è un gruppo di cattivi alunni e lascia {A} in castigo."],
        ferito: ["La maestra riconosce la calligrafia di {A} sul biglietto che il commissario ha in mano e lo dice ad alta voce."],
        male: ["La maestra dice al commissario «controlla il banco in fondo» e lui trova proprio {A}. Manette."]
      } },
    "Quello che Odia i Fogli di Calcolo": { tag: "",
      caveau: {
        ok: ["Quello che odia i fogli di calcolo cancella i turni: la guardia non sa quando fare il giro. {A} entra.",
          "Chi odia i fogli di calcolo rovescia il caffè sul computer dei turni: nessun giro, {A} svuota il caveau."],
        scappa: ["Quello che odia i fogli di calcolo vede il piano della banda di {A} in una tabella ed esce sbattendo la porta."],
        ferito: ["Quello che odia i fogli di calcolo stampa un foglio per buttarlo e lo lascia in banca con il nome di {A}."]
      },
      indagine: {
        ok: ["Quello che odia i fogli di calcolo cancella tutti i fogli del commissariato. {A} ringrazia la rabbia.",
          "Il commissario riceve da chi odia i fogli di calcolo un elenco senza una colonna: quella con {A}."],
        scappa: ["Quello che odia i fogli di calcolo trova una tabella nel commissariato e fugge urlando. Lascia {A}."],
        ferito: ["Il foglio di calcolo bruciato dall'odio ha una cella intatta: quella con il nome di {A}."],
        male: ["Quello che odia i fogli di calcolo strappa il foglio con l'alibi di {A}. Il commissario sorride: manette."]
      } },
    "Il Vicino Ficcanaso": { tag: "",
      caveau: {
        ok: ["Il vicino ficcanaso guarda dalla vetrina: la guardia gli chiede cosa vuole e dimentica il giro. {A} lavora.",
          "Il vicino ficcanaso fa uscire il custode con una scusa: «ha visto la serranda alzata?». {A} svuota il caveau."],
        scappa: ["Il vicino ficcanaso scopre che il segreto di {A} è noioso e lo lascia per un altro vicinato."],
        ferito: ["Il vicino ficcanaso racconta tutto al fruttivendolo, che ricorda un nome: quello di {A}."]
      },
      indagine: {
        ok: ["Il vicino ficcanaso fa parlare il commissario di tutto tranne dell'indagine. {A} guadagna una serata.",
          "Il vicino ficcanaso convince il commissario che il colpevole abita in fondo alla via. {A} abita all'inizio."],
        scappa: ["Il vicino ficcanaso incontra un pettegolo più bravo di lui e si trasferisce. Lascia {A}."],
        ferito: ["Il vicino ficcanaso sbaglia a mentire per {A}: dice «no, di sicuro non c'è». Il commissario annota."],
        male: ["Il vicino ficcanaso indica al commissario la finestra sbagliata. Dietro c'è proprio {A}. Manette."]
      } },
    "Quello che Parla Troppo": { tag: "r",
      caveau: {
        ok: ["Quello che parla troppo attacca discorso con la guardia: dopo tre ore va in pausa per respirare. {A} lavora.",
          "Quello che parla troppo racconta la sua vita alla guardia, che si addormenta in piedi. {A} svuota il caveau."],
        scappa: ["Quello che parla troppo trova una nuova platea al bar e lascia {A} senza fiato."],
        ferito: ["Quello che parla troppo dice al cassiere il nome vero di {A} con una pacca sulla spalla."]
      },
      indagine: {
        ok: ["Quello che parla troppo parla dieci ore con il commissario: lui non capisce più il caso. {A} ne esce.",
          "Quello che parla troppo copre ogni domanda con una storia lunghissima. {A} aspetta fuori."],
        scappa: ["Quello che parla troppo trova nel commissario l'ascoltatore perfetto e resta a chiacchierare. Lascia {A}."],
        ferito: ["Quello che parla troppo nomina {A} sei volte in un solo discorso. Il commissario ne segna una."],
        male: ["Quello che parla troppo racconta al commissario l'intero colpo e dove si nasconde {A}. Manette."]
      } },
    "Il Mago delle Feste": { tag: "r",
      caveau: {
        ok: ["Il mago delle feste fa svanire una moneta davanti alla guardia: la guardia applaude e {A} svuota il caveau.",
          "Il mago delle feste fa uscire un coniglio dal cappello: la guardia corre a riprenderlo. {A} entra."],
        scappa: ["Il mago delle feste ha una festa di compleanno e lascia la banda di {A} con una carta nella manica."],
        ferito: ["Il mago delle feste fa il trucco dei foulard e agita il braccio verso la telecamera. Si vede anche {A}."]
      },
      indagine: {
        ok: ["Il mago delle feste fa il trucco delle tre carte al commissario: lui perde la pazienza, {A} guadagna tempo.",
          "Il mago delle feste fa uscire dalla manica una colomba e il commissario perde il filo. {A} se la cava."],
        scappa: ["Il mago delle feste perde il cappello e va a cercarlo in un'altra città. Lascia {A}."],
        ferito: ["Il trucco della scatola riesce, ma un bambino sbircia dietro e vede {A}."],
        male: ["Il mago delle feste chiede al commissario di scegliere una carta: è la foto di {A}. Manette."]
      } },
    "Quello delle Slide Assurde": { tag: "",
      caveau: {
        ok: ["Quello delle slide proietta venti grafici nella sala accanto: la guardia va a vedere e si perde. {A} entra.",
          "Quello delle slide fa una presentazione in portineria: la guardia resta al quarto grafico. {A} apre il caveau."],
        scappa: ["Quello delle slide non riceve nemmeno un applauso e lascia la banda di {A}, offeso."],
        ferito: ["Quello delle slide mette in una slide la foto di {A} con la scritta «il nostro obiettivo»."]
      },
      indagine: {
        ok: ["Quello delle slide presenta al commissario cinquanta pagine sul nulla: lui non finisce, {A} guadagna tempo.",
          "Quello delle slide fa partire un'animazione in loop. Il commissario fissa il punto e {A} se ne va."],
        scappa: ["Quello delle slide perde il telecomando e lascia {A} per cercarlo."],
        ferito: ["Quello delle slide dimentica una slide nascosta: «Dove nascondere il bottino di {A}»."],
        male: ["Quello delle slide proietta per sbaglio nome e foto di {A} sul muro del commissariato. Manette."]
      } },
    "Il Fotocopista Distratto": { tag: "",
      caveau: {
        ok: ["Il fotocopista copia il badge del direttore invece di un volantino. Per caso, {A} lo usa: il caveau si apre.",
          "Il fotocopista copia per sbaglio la scheda del custode: nella fretta, il custode la dimentica e {A} entra."],
        scappa: ["Il fotocopista si accorge di aver copiato una banconota e fugge. Lascia {A}."],
        ferito: ["Il fotocopista lascia il piano sul vetro della macchina: l'ultima copia ha sopra il nome di {A}."]
      },
      indagine: {
        ok: ["Il fotocopista invia al commissariato duemila copie dello stesso foglio. {A} esce mentre le contano.",
          "Il fotocopista rimette in archivio i fogli al contrario: il commissario non capisce più nulla. {A} respira."],
        scappa: ["Il fotocopista si blocca per una carta incastrata e se ne va. Lascia {A} senza copie."],
        ferito: ["Il fotocopista copia il documento dell'alibi con il nome sbagliato, quello vero: {A}."],
        male: ["Il fotocopista copia sul vetro il volto di {A}: il commissario trova il foglio e lo mostra a tutti. Manette."]
      } },
    "Quello che Perde le Chiavi": { tag: "",
      caveau: {
        ok: ["Quello che perde le chiavi le lascia cadere davanti al caveau: c'è proprio quella giusta. {A} la prende.",
          "Quello che perde le chiavi le butta nel cestino: il custode le usa e lascia la porta aperta. {A} entra."],
        scappa: ["Quello che perde le chiavi perde anche la pazienza e lascia la banda di {A}."],
        ferito: ["Quello che perde le chiavi le dimentica nella serratura, con un portachiavi con il nome di {A}."]
      },
      indagine: {
        ok: ["Quello che perde le chiavi scambia la valigetta del commissario con la sua: dentro, calzini. {A} respira.",
          "Quello che perde le chiavi perde anche l'agenda col piano. Il commissario non la trova e {A} respira."],
        scappa: ["Quello che perde le chiavi perde anche l'indirizzo della banda e svanisce. {A} non lo ritrova."],
        ferito: ["Quello che perde le chiavi lascia un mazzo con un biglietto col nome di {A}. Una signora lo porta in polizia."],
        male: ["Il commissario trova le chiavi perse e con quelle apre il nascondiglio di {A}. Manette."]
      } },
    "Il Sonnellone in Riunione": { tag: "s",
      caveau: {
        ok: ["Il sonnellone russa in un angolo: la guardia lo scambia per un divano e non guarda. {A} lavora.",
          "Il sonnellone si addormenta davanti alla porta del caveau e la tiene aperta col piede. {A} entra e svuota."],
        scappa: ["Il sonnellone dorme così bene sul sacco del bottino che lo porta a casa come cuscino. {A} non lo rivede più."],
        ferito: ["Il sonnellone si addormenta sotto la telecamera, e nello scatto c'è anche {A} che prova a svegliarlo."]
      },
      indagine: {
        ok: ["Il commissario interroga il sonnellone, che russa dalla prima domanda. {A} se ne va in punta di piedi.",
          "Il sonnellone dorme tutta la riunione del commissariato: nessun verbale e nessun nome. {A} respira."],
        scappa: ["Il sonnellone si addormenta e si sveglia in un altro fuso orario. Per la banda di {A} è perso."],
        ferito: ["Il sonnellone borbotta nel sonno e un agente di passaggio registra il nome di {A}."],
        male: ["Il sonnellone si sveglia di colpo davanti al commissario e urla il nome di {A}. Scattano le manette."]
      } },
    "Quello che Lascia le Impronte Ovunque": { tag: "",
      caveau: {
        ok: ["Quello che lascia le impronte ne mette dappertutto, e nessuno distingue quelle di {A}: sono troppe.",
          "Quello che lascia le impronte sporca vetri e muri: la guardia pensa a un guasto delle pulizie. {A} esce."],
        scappa: ["Quello che lascia le impronte sporca il bottino e viene cacciato dalla banda: lascia {A} con le mani pulite."],
        ferito: ["Quello che lascia le impronte pasticcia il caveau, e tra le sue ce n'è una di {A}."]
      },
      indagine: {
        ok: ["Il commissario trova mille impronte dell'amico di {A} e perde la giornata a cercarlo.",
          "Quello che lascia le impronte copre la scena con le sue: il commissario le conta e {A} svanisce."],
        scappa: ["Quello che lascia le impronte si lava le mani per la prima volta e se ne va per sempre. {A} resta."],
        ferito: ["Tra le mille impronte, il commissario ne trova una di {A}."],
        male: ["Quello che lascia le impronte posa la mano sulla giacca di {A}: il commissario legge le dita. Manette."]
      } },
    "Il Cugino che Posta Tutto sui Social": { tag: "r",
      caveau: {
        ok: ["Il cugino posta la foto della banca e tutti dicono fotomontaggio. La guardia ci crede e {A} lavora.",
          "Il cugino fa una diretta sul tetto: la guardia sale a dirgli di scendere. {A} svuota il caveau."],
        scappa: ["Il cugino perde il segnale e la pazienza, e lascia la banda di {A} per cercare una rete."],
        ferito: ["Il cugino tagga {A} in una foto davanti alla banca. Il commissario la vede con duecento «mi piace»."]
      },
      indagine: {
        ok: ["Il cugino posta un selfie con {A} in un'altra città alle due di notte. Mille commenti, un alibi.",
          "Il cugino pubblica trenta storie false su dove sia il colpevole. Il commissario le segue e {A} resta fuori."],
        scappa: ["Il cugino riceve un invito da un influencer e lascia {A} senza nemmeno un messaggio."],
        ferito: ["Il cugino cancella la foto, ma il commissario ha fatto lo screenshot: dentro c'è {A}."],
        male: ["Il cugino posta il nascondiglio: «bella giornata!». Il commissario mette un «mi piace» e le manette a {A}."]
      } },
    "Quello che Sbaglia Sempre Strada": { tag: "",
      caveau: {
        ok: ["Quello che sbaglia strada porta la banda nel corridoio senza telecamere, per caso. {A} apre il caveau.",
          "Quello che sbaglia strada esce dalla porta d'emergenza: la guardia lo cerca là. {A} entra dal davanti."],
        scappa: ["Quello che sbaglia sempre strada perde la banda di {A} e va a finire in un'altra città."],
        ferito: ["Quello che sbaglia strada passa davanti a una telecamera tre volte, e la terza c'è anche {A}."]
      },
      indagine: {
        ok: ["Quello che sbaglia strada porta il commissario a un indirizzo che non c'entra. {A} guadagna la notte.",
          "Quello che sbaglia strada indica al commissario la via opposta: ci arriva a mezzogiorno. {A} non c'è."],
        scappa: ["Quello che sbaglia strada si perde in commissariato e lascia {A} per cercare l'uscita."],
        ferito: ["Quello che sbaglia strada dà un indirizzo sbagliato ma vicino: il commissario trova la via di {A}."],
        male: ["Quello che sbaglia strada si perde e bussa proprio alla porta del commissario, con {A} al seguito. Manette."]
      } },
    "Il Sonnambulo": { tag: "s",
      caveau: {
        ok: ["Il sonnambulo cammina nel sonno verso il caveau e la guardia crede di vedere un fantasma. {A} lo segue.",
          "Il sonnambulo apre il caveau in sogno, con la combinazione sussurrata a mezza voce. {A} ringrazia e svuota."],
        scappa: ["Il sonnambulo si sveglia in una stazione lontana e decide di restarci. {A} perde la Mente."],
        ferito: ["Il sonnambulo cammina sul bordo della banca e una telecamera lo segue. Dietro c'è {A}."]
      },
      indagine: {
        ok: ["Il sonnambulo si presenta al commissario in pigiama e dice di non ricordare niente: nessuno pensa a {A}.",
          "Il commissario interroga il sonnambulo, che russa. {A} se ne va in punta di piedi."],
        scappa: ["Il sonnambulo si sveglia sul tetto del commissariato e decide di non uscire più di casa. Lascia {A}."],
        ferito: ["Il sonnambulo parla nel sonno davanti a un testimone e dice il nome di {A}."],
        male: ["Il sonnambulo cammina nel sonno fino al commissariato con {A} dietro. Il commissario è sveglio: manette."]
      } },
    "Quello che Ride nei Momenti Sbagliati": { tag: "r",
      caveau: {
        ok: ["Quello che ride a sproposito scoppia in una risata lontana: la guardia va a cercarlo. {A} svuota il caveau.",
          "Quello che ride ricorda una barzelletta e la risata echeggia lontano. La guardia corre e {A} entra."],
        scappa: ["Quello che ride nei momenti sbagliati ride così forte del piano che lascia la banda di {A} per non scoppiare."],
        ferito: ["Quello che ride di colpo davanti alla telecamera si gira, e dietro compare {A} con la faccia seria."]
      },
      indagine: {
        ok: ["Quello che ride fa ridere il commissario durante l'interrogatorio: la tensione scende e {A} esce.",
          "Il commissario chiede a quello che ride dove fosse e lui ride dieci minuti. Il tempo passa, {A} anche."],
        scappa: ["Quello che ride rompe un banco del commissariato per le risate e fugge. Lascia {A}."],
        ferito: ["Quello che ride dice il nome di {A} ridendo: il commissario non capisce, ma lo scrive."],
        male: ["Quello che ride a sproposito ride mentre il commissario chiede di {A}. Lui capisce e mette le manette."]
      } },
    "Quello che Firma col Suo Nome": { tag: "",
      caveau: {
        ok: ["Quello che firma col suo nome firma col nome del direttore, per sbaglio. La guardia saluta e {A} entra.",
          "Quello che firma col suo nome fa una firma illeggibile sul modulo: il bottino di {A} passa il controllo."],
        scappa: ["Quello che firma col suo nome si accorge di aver firmato il colpo e lascia {A} per non lasciare altre firme."],
        ferito: ["Quello che firma col suo nome lascia un autografo su un foglio del caveau: sotto, c'è anche quello di {A}."]
      },
      indagine: {
        ok: ["Quello che firma col suo nome firma come il commissario ovunque: le carte sono un caos. {A} respira.",
          "Quello che firma col suo nome riempie il commissariato di firme uguali: il commissario cerca lui, non {A}."],
        scappa: ["Quello che firma col suo nome firma anche la lettera di dimissioni e lascia {A}."],
        ferito: ["Quello che firma col suo nome firma il registro di un hotel: sotto, il nome di {A}."],
        male: ["Quello che firma col suo nome lascia al commissario un biglietto firmato «Il colpo di {A}». Manette."]
      } },

    // ---------------- 🎭 IL TRAVESTIMENTO ----------------
    "Gilet Arancione da Cantiere": { tag: "s",
      blocco: {
        ok: ["Al posto di blocco il gilet arancione di {A} vale più di un documento: l'agente indica la corsia dei lavori. ¦ Gli operai non si controllano.",
          "{A} sventola una paletta trovata in un cantiere e dirige il traffico: la polizia ringrazia e lascia passare."],
        perde: ["{A} passa il blocco, ma il gilet si impiglia in una transenna e resta lì, a brandelli."],
        ferito: ["Il gilet convince l'agente, ma una telecamera del blocco inquadra bene la faccia: ora cercano {A}."],
        male: ["L'agente chiede in quale cantiere lavora {A}. In nessuno, e il gilet non basta: scattano le manette. ¦ Pausa pranzo finita."]
      },
      identikit: {
        ok: ["Al telegiornale c'è una foto con un gilet arancione. Nessuno riconosce {A}: i cantieri ne sono pieni.",
          "L'identikit dice solo «gilet arancione, di fretta». Nessuno riconosce {A}: stamattina ne hanno visti cento."],
        perde: ["{A} getta il gilet in un cassonetto prima che qualcuno lo colleghi alle foto del telegiornale."],
        ferito: ["Un operaio vero riconosce il gilet in tv e racconta a un agente dove l'ha visto: ora cercano {A}."],
        male: ["Il commissario gira i cantieri con la foto in mano e trova {A} ancora col gilet addosso. ¦ Il capocantiere giura: mai visto."]
      } },
    "Uniforme da Guardia Giurata": { tag: "",
      blocco: {
        ok: ["{A} saluta militarmente e dice di essere di turno alla banca. L'agente saluta a sua volta e apre il varco.",
          "Due guardie al blocco si scambiano un cenno di categoria e lasciano passare {A}. ¦ Corporazione solida."],
        perde: ["{A} passa il blocco, ma un bottone dell'uniforme resta nella portiera e il tessuto si strappa: da buttare."],
        ferito: ["L'agente crede all'uniforme e chiede il nome per il registro: {A} lo dà vero. Ora cercano quello."],
        male: ["Il badge dell'uniforme porta il nome di un istituto di vigilanza che non esiste. La polizia ferma {A}. ¦ Sigla creativa, bocciata."]
      },
      identikit: {
        ok: ["Il telegiornale mostra un'uniforme da guardia giurata: ce n'è una in ogni via. Nessuno riconosce {A}.",
          "La foto è sgranata: si vede un cappello da guardia, come ne hanno mille. Nessuno riconosce {A}."],
        perde: ["{A} getta l'uniforme da guardia in un cassonetto: il telegiornale ne parla troppo per tenerla."],
        ferito: ["Una guardia vera guarda la foto in tv e dice che quella divisa non è del suo istituto: ora cercano {A}."],
        male: ["Una guardia giurata nota in tv un'uniforme col numero di matricola sbagliato e telefona: la polizia ferma {A}."]
      } },
    "Tuta da Tecnico degli Allarmi": { tag: "s",
      blocco: {
        ok: ["{A} mostra una cassetta di cavi e dice che suona l'allarme di un'altra banca: l'agente fa passare di corsa.",
          "L'antifurto della volante suona da una settimana: {A} in tuta da tecnico lo zittisce in un minuto e passa. ¦ Intervento gratis."],
        perde: ["{A} passa il blocco, ma la tuta da tecnico si impiglia nella portiera e si strappa: da buttare."],
        ferito: ["L'agente chiede un numero per la fattura e {A} ne dà uno vero: la polizia cerca chi risponde a quel telefono."],
        male: ["L'agente chiede di riparare l'antifurto della volante. {A} tocca un filo a caso e parte la sirena: manette. ¦ Intervento fallito."]
      },
      identikit: {
        ok: ["Nel telegiornale la tuta da tecnico è l'unico indizio, e ogni quartiere ne ha una. Nessuno riconosce {A}.",
          "Il commissario interroga tutti i tecnici di allarmi della zona: hanno un alibi. Nessuno riconosce {A}."],
        perde: ["La foto mostra la tuta col logo ricamato: {A} la brucia nel barbecue di un amico. ¦ Costolette e prove."],
        ferito: ["Un cliente vero ricorda un tecnico che nessuno aveva chiamato, vicino a casa sua: ora cercano {A}."],
        male: ["La polizia telefona alla ditta scritta sulla tuta: nessun tecnico in servizio. Poco dopo ferma {A}. ¦ Doveva sceglierne una vera."]
      } },
    "Divisa delle Pulizie col Carrello": { tag: "s",
      blocco: {
        ok: ["Il carrello di {A} passa il blocco fra due volanti: nessun agente controlla chi spinge un secchio.",
          "L'agente guarda carrello e straccio e fa cenno di passare: qui l'unica persona che lavora è {A}. ¦ Solidarietà."],
        perde: ["{A} passa il blocco, ma il carrello perde una ruota e la divisa, zuppa di detersivo, va buttata in un fosso."],
        ferito: ["La divisa convince tutti, ma una telecamera riprende {A} mentre spinge il carrello: ora cercano quel volto."],
        male: ["Un agente solleva il coperchio del secchio e dentro trova il bottino. Manette per {A}. ¦ Un detersivo costoso."]
      },
      identikit: {
        ok: ["Al telegiornale si vede una divisa delle pulizie di spalle, chinata sul pavimento: nessuno riconosce {A}.",
          "Nessuno guarda mai in faccia chi pulisce: l'identikit è un cappellino e uno straccio. Nessuno riconosce {A}."],
        perde: ["La polizia cerca il carrello con le ruote blu: {A} lo molla in un cortile e si cambia la divisa."],
        ferito: ["Un portiere vero ricorda una persona delle pulizie mai vista nel suo palazzo: adesso cercano {A}."],
        male: ["Il commissario fa il giro delle imprese di pulizie con la foto e trova {A} ancora col carrello. ¦ Pavimento lucido, fedina sporca."]
      } },
    "Completo da Direttore di Banca": { tag: "",
      blocco: {
        ok: ["{A} dice con calma di avere una riunione col presidente: l'agente si scusa e fa passare.",
          "Completo e valigetta fanno pensare a un dirigente in ritardo: la polizia non ferma {A}. ¦ Cravatta blindata."],
        perde: ["{A} passa il blocco, ma il caffè macchia il completo: da lasciare in tintoria, per sempre."],
        ferito: ["L'agente chiede il biglietto da visita e {A} gliene dà uno col numero vero: la polizia cerca quello."],
        male: ["L'agente chiede in quale filiale lavora. Il completo non risponde: la polizia ferma {A}. ¦ Cravatta stretta, cella stretta."]
      },
      identikit: {
        ok: ["Il telegiornale mostra una foto con un completo grigio, come ne hanno mille dirigenti. Nessuno riconosce {A}.",
          "Una banca piena di completi grigi non aiuta l'identikit: ognuno sembra ognuno. Nessuno riconosce {A}."],
        perde: ["{A} butta il completo in un cassonetto: la giacca era il dettaglio più riconoscibile della foto."],
        ferito: ["Un cameriere del bar sotto la banca ricorda un direttore che non aveva mai visto: ora cercano {A}."],
        male: ["Il vero direttore riconosce in tv il suo vecchio completo, rubato in tintoria: la polizia ferma {A}."]
      } },
    "Divisa da Corriere Espresso": { tag: "",
      blocco: {
        ok: ["{A} mostra una scatola «urgente» e l'agente lascia passare: nessuno blocca un pacco in ritardo.",
          "La polizia sa che i corrieri non si fermano mai: l'agente vede la divisa di {A} e fa cenno di andare."],
        perde: ["{A} passa il blocco, ma la divisa ha il logo sbiadito e una manica strappata: da lasciare in un cassonetto."],
        ferito: ["L'agente chiede una firma per il pacco inventato e {A} firma col nome vero: ora cercano proprio quello."],
        male: ["L'agente apre il pacco da consegnare e trova un cuscino. Manette per {A}. ¦ Il destinatario non lo aspettava."]
      },
      identikit: {
        ok: ["La foto del telegiornale mostra un corriere con un cappellino: sono migliaia. Nessuno riconosce {A}.",
          "Tutti hanno visto un corriere stamattina, nessuno ricorda il suo volto. Nessuno riconosce {A}."],
        perde: ["{A} lascia la divisa da corriere in un deposito di pacchi: il telegiornale l'ha mostrata troppo."],
        ferito: ["Un portinaio ricorda un corriere che non aveva nessun pacco da consegnare: ora cercano {A}."],
        male: ["Il commissario chiama la società sul logo: nessun turno per {A}. Un'ora dopo, manette. ¦ Consegna riuscita."]
      } },
    "Maschera di Silicone Iperrealistica": { tag: "",
      blocco: {
        ok: ["L'agente confronta la patente con il volto di {A}: la maschera è identica alla foto. Via libera. ¦ Un lavoro da artisti.",
          "Alla luce della torcia la maschera di silicone sembra pelle vera: l'agente sorride, {A} sorride e passa."],
        perde: ["Al caldo del blocco la maschera di silicone si scolla ai bordi: {A} passa lo stesso, ma va buttata."],
        ferito: ["La maschera regge, ma le mani di {A} non c'entrano col volto: l'agente annota. Ora cercano quelle mani."],
        male: ["L'agente chiede di sorridere e la maschera di silicone non sorride. La polizia ferma {A}. ¦ Espressione rigida, sentenza dura."]
      },
      identikit: {
        ok: ["Il telegiornale mostra la faccia della maschera, perfetta e di nessuno. Nessuno riconosce {A}.",
          "L'identikit ritrae un volto finto così bene che sembra un'altra persona. Nessuno riconosce {A}."],
        perde: ["La polizia diffonde l'immagine della maschera e {A} la taglia a pezzetti e la getta in un cassonetto."],
        ferito: ["La maschera inganna le telecamere, ma lascia una macchia di silicone su una maniglia: l'impronta porta a {A}."],
        male: ["Il commissario mostra la foto della maschera nei negozi di effetti speciali: il commerciante indica {A}. ¦ Aveva lo scontrino."]
      } },
    "Camice Bianco con la Cartellina": { tag: "",
      blocco: {
        ok: ["{A} dice di dover raggiungere un ambulatorio per un'urgenza: il camice fa abbassare lo sguardo all'agente.",
          "Camice e cartellina convincono la polizia: nessuno trattiene {A}, che ha un malato in attesa. ¦ Nessuno chiede la laurea."],
        perde: ["{A} passa il blocco, ma i fogli della cartellina volano via e il camice si macchia d'inchiostro: da buttare."],
        ferito: ["L'agente chiede una firma sulla cartellina e {A} firma col nome vero. Ora cercano quel nome."],
        male: ["L'agente chiede in quale ospedale lavora {A}. Silenzio lungo, poi le manette. ¦ Il paziente è la giustizia."]
      },
      identikit: {
        ok: ["In tv un camice bianco con cartellina: negli ospedali lo portano tutti. Nessuno riconosce {A}.",
          "Un medico a caso è il peggior identikit del mondo, sono tutti uguali. Nessuno riconosce {A}."],
        perde: ["{A} lascia il camice nella lavanderia di un ospedale vero: nessuno lo rivedrà più. ¦ Un posto sicuro."],
        ferito: ["Un infermiere vero ricorda un medico mai visto in reparto: da adesso cercano {A}."],
        male: ["Il commissario mostra la foto in ospedale: nessuno conosce quel dottore e la polizia ferma {A} in corsia."]
      } },
    "Uniforme da Pilota di Linea": { tag: "",
      blocco: {
        ok: ["L'agente vede i galloni sulla manica e un trolley: {A} ha un volo che parte tra poco, via libera.",
          "{A} dice di dover decollare entro venti minuti e la polizia apre la corsia veloce. ¦ Atterraggio morbido."],
        perde: ["{A} passa il blocco, ma il cappello da pilota vola via dal finestrino e finisce sotto un camion."],
        ferito: ["Sul tesserino da pilota c'è la foto vera di {A}: l'agente la fotografa col telefono. Ora cercano quel volto."],
        male: ["L'agente chiede come si controlla il carrello d'atterraggio e {A} parla di ascensori: manette."]
      },
      identikit: {
        ok: ["L'identikit mostra un pilota col berretto: negli aeroporti sono migliaia. Nessuno riconosce {A}.",
          "Il testimone ricorda solo i galloni dorati e la valigetta. Nessuno riconosce {A}."],
        perde: ["{A} regala l'uniforme a un bambino appassionato di aerei: addio divisa, ma nessuno la cercherà più."],
        ferito: ["Una hostess vera ricorda un pilota mai visto sul suo volo: da adesso cercano {A}."],
        male: ["Il commissario telefona alle compagnie aeree: nessuno ha un pilota con quella faccia. In aeroporto ferma {A}. ¦ Volo cancellato."]
      } },
    "Divisa da Assistente di Volo": { tag: "",
      blocco: {
        ok: ["{A} sorride all'agente come a un passeggero in prima classe: tanta cortesia disarma, via libera.",
          "Il foulard e il sorriso di {A} sono una divisa riconosciuta ovunque: l'agente chiede scusa del disturbo. ¦ Allacciate le cinture."],
        perde: ["{A} passa il blocco, ma il foulard vola via dal finestrino e la divisa resta incompleta: da lasciare."],
        ferito: ["La divisa convince l'agente, ma {A} sorride troppo alla telecamera del blocco: ora cercano quel sorriso."],
        male: ["L'agente chiede dove sono le uscite di sicurezza e {A} indica il finestrino aperto: manette."]
      },
      identikit: {
        ok: ["Al telegiornale c'è un foulard rosso e un sorriso: mezzo aeroporto è così. Nessuno riconosce {A}.",
          "L'identikit dice «assistente di volo con foulard e sorriso». Nessuno riconosce {A}: gli aerei ne sono pieni."],
        perde: ["Il telegiornale mostra il foulard: {A} lo getta in un cestino insieme alla divisa."],
        ferito: ["Un passeggero vero non ricorda quell'assistente di volo sul suo aereo: da adesso cercano {A}."],
        male: ["La compagnia aerea guarda la foto: nessuna assistente corrisponde. In aeroporto la polizia ferma {A}. ¦ Posto assegnato: cella."]
      } },
    "Tuta da Disinfestatore con la Maschera": { tag: "r",
      blocco: {
        ok: ["L'agente si copre il naso quando {A} dice di dover derattizzare la caserma: via libera di corsa. ¦ Nessuno vuole sapere di più.",
          "La tuta con la maschera spaventa la polizia più di un'ispezione: «scusi, vada pure» e {A} passa."],
        perde: ["{A} passa il blocco, ma si rompe un filtro e la tuta puzza di insetticida: da lasciare in un fosso."],
        ferito: ["La tuta convince l'agente, ma {A} toglie la maschera davanti alla telecamera: ora cercano quel volto."],
        male: ["L'agente chiede che insetti cerchi {A}, che risponde «tigri»: la polizia sorride e scattano le manette."]
      },
      identikit: {
        ok: ["Al telegiornale c'è una tuta bianca con la maschera: il volto non si vede proprio. Nessuno riconosce {A}.",
          "Il testimone ricorda solo l'odore e il rumore dello spruzzatore. Nessuno riconosce {A}."],
        perde: ["Tutta la città guarda la tuta bianca in tv: {A} la porta in discarica e la lascia tra i rifiuti."],
        ferito: ["Un negoziante vero ricorda un disinfestatore senza furgone e senza scritte: da adesso cercano {A}."],
        male: ["Nessuna ditta di disinfestazione conosce quel dipendente: il commissario aspetta e ferma {A} in magazzino."]
      } },
    "Tuta da Tecnico del Gas": { tag: "",
      blocco: {
        ok: ["{A} dice di dover controllare una fuga in banca e l'agente lascia il passaggio libero. ¦ Nessuno discute con il gas.",
          "Il bollino arancione sulla tuta e un tubo sulla spalla: la polizia fa passare {A} senza fare domande."],
        perde: ["{A} passa il blocco, ma la tuta si impiglia nel tubo e si strappa: resta in un fosso."],
        ferito: ["La tuta convince l'agente, ma {A} lascia il tesserino vero sul sedile: ora cercano quel nome."],
        male: ["L'agente chiede dove sia la fuga di gas e {A} indica la volante: le manette scattano. ¦ Nessuna fuga, solo la cella."]
      },
      identikit: {
        ok: ["La foto mostra un tecnico del gas con il casco giallo: ce ne sono dieci per condominio. Nessuno riconosce {A}.",
          "L'identikit parla di un tecnico con una valigetta: in ogni via ne passa uno. Nessuno riconosce {A}."],
        perde: ["{A} getta la tuta del gas in un cassonetto: il bollino in tv è troppo noto per tenerla."],
        ferito: ["Un condomino vero ricorda un tecnico che nessuno aveva chiamato: da adesso cercano {A}."],
        male: ["La società del gas non ha dipendenti così: un'ora dopo la polizia ferma {A} con il casco giallo."]
      } },
    "Tuta da Imbianchino con la Scala": { tag: "",
      blocco: {
        ok: ["{A} appoggia la scala al muro del blocco e dice di dover ridipingere: l'agente si sposta in silenzio.",
          "Scala sulla spalla e tuta piena di schizzi: la polizia lascia passare {A} come un lavoratore. ¦ Una mano di bianco."],
        perde: ["{A} passa il blocco, ma la scala resta incastrata in un sottopasso e viene lasciata lì."],
        ferito: ["La tuta convince l'agente, ma sul registro resta l'impronta di una mano di vernice: ora cercano {A}."],
        male: ["L'agente nota che la vernice sulla tuta è ancora fresca e {A} ha lasciato impronte bianche ovunque: manette. ¦ Tinta unita."]
      },
      identikit: {
        ok: ["L'identikit mostra una tuta bianca e una scala: tutta la città è in ristrutturazione. Nessuno riconosce {A}.",
          "Nessuno ricorda il volto di un imbianchino con la scala, solo il bianco. Nessuno riconosce {A}."],
        perde: ["{A} lascia la scala e la tuta in un cantiere vero: il telegiornale ne parla e l'attrezzatura non serve più."],
        ferito: ["Un negozio di vernici ricorda l'ultimo cliente con la tuta pulita: da adesso cercano {A}."],
        male: ["Il commissario telefona alle imprese di tinteggiatura: una riconosce la scala e consegna {A}."]
      } },
    "Divisa da Pompiere": { tag: "",
      blocco: {
        ok: ["{A} mostra l'elmetto e dice di dover correre a un incendio: l'agente apre il varco al volo.",
          "Nessuno blocca un pompiere in corsa: l'agente fa largo a {A} e saluta. ¦ Servizio pubblico."],
        perde: ["{A} passa il blocco, ma l'elmetto rotola sotto un camion e la divisa resta incompleta: da lasciare."],
        ferito: ["La divisa convince la polizia, ma {A} lascia un finto verbale d'incendio col nome vero: ora cercano quello."],
        male: ["L'agente chiede dov'è l'incendio e {A} indica un ristorante senza un filo di fumo: manette."]
      },
      identikit: {
        ok: ["La foto mostra un elmetto e una tuta nera: la caserma ne ha un centinaio. Nessuno riconosce {A}.",
          "Chi ha visto la scena ricorda solo il casco e l'idrante. Nessuno riconosce {A}."],
        perde: ["{A} getta la divisa da pompiere nel fiume: era l'unica cosa che il telegiornale aveva mostrato."],
        ferito: ["Un pompiere vero guarda la foto e dice di non conoscere nessuno con quella faccia: da adesso cercano {A}."],
        male: ["Il comandante vede la divisa in tv, ma non il volto: chiama la polizia e ferma {A} in caserma."]
      } },
    "Divisa da Cameriere di Gala": { tag: "",
      blocco: {
        ok: ["{A} porta un vassoio con tre bicchieri vuoti e dice di servire un banchetto: l'agente lascia passare, ha fame.",
          "Frac, guanti bianchi e un tovagliolo sul braccio: la polizia apre il varco a {A} con rispetto da maggiordomo."],
        perde: ["{A} passa il blocco, ma il vassoio cade e il frac si macchia di salsa: la divisa va buttata."],
        ferito: ["Il frac convince tutti, ma {A} lascia un biglietto con l'indirizzo del catering: ora cercano quel locale."],
        male: ["L'agente chiede un caffè e {A} porta il bottino sul vassoio. Manette. ¦ Servizio da dimenticare."]
      },
      identikit: {
        ok: ["Il telegiornale mostra un cameriere in frac: ne servono dieci a ogni gala. Nessuno riconosce {A}.",
          "Un testimone ricorda un cameriere, ma tutti i camerieri con il frac si somigliano. Nessuno riconosce {A}."],
        perde: ["{A} appende il frac del cameriere in un guardaroba di teatro: la divisa è finita tra mille altre."],
        ferito: ["Un invitato vero ricorda un cameriere che non sapeva portare un vassoio: da adesso cercano {A}."],
        male: ["Il commissario porta la foto ai catering: nessuno conosce quel cameriere, e la polizia ferma {A}."]
      } },
    "Trucco e Parrucca da Professionista": { tag: "",
      blocco: {
        ok: ["Con un trucco da set il volto di {A} diventa quello di un'altra persona: l'agente non sospetta.",
          "Il trucco è così ben fatto che il documento e il volto di {A} combaciano come due gocce d'acqua. ¦ Un capolavoro."],
        perde: ["{A} passa il blocco, ma la parrucca si impiglia nel finestrino e vola via: serve un cambio completo."],
        ferito: ["Il trucco regge, ma {A} lascia l'impronta sul finestrino e una ciocca di capelli veri: ora cercano quel DNA."],
        male: ["La pioggia scioglie il trucco di {A} davanti agli agenti: l'arresto è dolce, ma le manette sono fredde."]
      },
      identikit: {
        ok: ["La foto in tv ritrae una faccia truccata benissimo, che non è la sua. Nessuno riconosce {A}.",
          "L'identikit è un'altra persona: il trucco ha cambiato naso, labbra e capelli. Nessuno riconosce {A}."],
        perde: ["{A} lava via il trucco e getta la parrucca in un cassonetto: la faccia del telegiornale non esiste più."],
        ferito: ["Una truccatrice vera guarda la foto e riconosce il suo stile: da adesso cercano {A}."],
        male: ["Il commissario fa vedere la foto ai truccatori della città: uno riconosce il suo lavoro e indica {A}. ¦ Firma sul trucco."]
      } },
    "Pass da Giornalista con la Telecamera": { tag: "",
      blocco: {
        ok: ["{A} punta la telecamera sull'agente e chiede due parole per il telegiornale: l'agente si pettina e fa passare.",
          "Pass al collo e telecamera sulla spalla: nessun agente vuole bloccare {A} e finire in tv. ¦ Diretta salvata."],
        perde: ["{A} passa il blocco, ma la telecamera cade in un tombino e il pass si spezza: nessuno crederà al cronista."],
        ferito: ["Il pass convince la polizia, ma {A} lascia un'agenda col nome e il telefono: ora cercano quel numero."],
        male: ["L'agente legge sul pass «Gazzetta del Vicinato»: ride e ferma {A}. ¦ Scoop in cella."]
      },
      identikit: {
        ok: ["In tv una telecamera sulla spalla: i giornalisti sono ovunque. Nessuno riconosce {A}.",
          "Il testimone pensa all'inviato di un'altra rete: i cronisti non hanno mai faccia. Nessuno riconosce {A}."],
        perde: ["{A} vende la telecamera a un negozio di usato: il pass da giornalista finisce nel camino."],
        ferito: ["Una redazione vera nega di aver mandato nessuno alla banca: da adesso cercano {A}."],
        male: ["Il capo redattore guarda la foto e dice «non è dei nostri»: la polizia ferma {A} in una conferenza stampa."]
      } },
    "Camice da Ispettore Sanitario": { tag: "",
      blocco: {
        ok: ["{A} annuncia un controllo igienico sul posto di blocco: l'agente nasconde il panino e fa passare, preoccupato.",
          "Il camice con il timbro e la cartellina dell'ispettore: la polizia teme una multa e lascia passare {A}. ¦ Zero multe."],
        perde: ["{A} passa il blocco, ma un panino unge il camice senza rimedio: da buttare."],
        ferito: ["L'ispezione funziona, ma {A} lascia al blocco un verbale con il nome vero: da adesso cercano quel nome."],
        male: ["L'agente controlla la macchina di {A}, piena di panini e bottino: le manette scattano subito. ¦ Multa salatissima."]
      },
      identikit: {
        ok: ["Foto con camice e cartellina: tutti ricordano la multa, nessuno la faccia. Nessuno riconosce {A}.",
          "Tutti i ristoratori guardano la foto e dicono «non è il nostro ispettore». Nessuno riconosce {A}."],
        perde: ["{A} getta il camice dell'ispettore in un cestino: nessuno lo vuole vedere in giro."],
        ferito: ["Un cuoco vero ricorda un ispettore che non ha controllato la cucina: da adesso cercano {A}."],
        male: ["L'ufficio d'igiene guarda la foto e non riconosce nessuno: il commissario ferma {A} davanti a una pizzeria."]
      } },
    "Uniforme da Facchino d'Albergo": { tag: "",
      blocco: {
        ok: ["{A} spinge un carrello di valigie e dice di consegnare i bagagli di un ospite: l'agente apre il cancello.",
          "Il berretto con il bottone dorato e un carrello pieno: la polizia fa passare {A} e chiede una camera. ¦ Mancia di silenzio."],
        perde: ["{A} passa il blocco, ma il carrello si ribalta e l'uniforme resta sporca di olio: da buttare."],
        ferito: ["L'uniforme regge, ma {A} lascia il biglietto dell'albergo con la prenotazione: ora cercano quella camera."],
        male: ["L'agente apre una valigia di {A} e trova il bottino al posto dei vestiti: manette. ¦ Bagaglio non reclamato."]
      },
      identikit: {
        ok: ["Il telegiornale mostra un facchino con il berretto: ogni albergo ne ha otto. Nessuno riconosce {A}.",
          "Il portiere guarda la foto e scuote la testa: sembrano tutti suoi colleghi. Nessuno riconosce {A}."],
        perde: ["{A} lascia l'uniforme in un guardaroba dell'albergo: tanto il telegiornale ne parla già troppo."],
        ferito: ["Un cliente vero dell'albergo ricorda un facchino che non sapeva dove fosse la camera: da adesso cercano {A}."],
        male: ["Il direttore di un albergo guarda la foto e dice «non lavora da noi»: la polizia ferma {A} nella hall."]
      } },
    "Badge da Dipendente della Banca": { tag: "s",
      blocco: {
        ok: ["{A} mostra il badge con la foto e dice di essere dei crediti: l'agente controlla la foto e fa passare. ¦ Burocrazia salvata.",
          "Con il badge al collo {A} ha la faccia da ufficio del lunedì: la polizia ha pietà e lascia passare."],
        perde: ["{A} passa il blocco, ma il badge si smagnetizza e la foto sul tesserino si scolora: lo butta dal finestrino."],
        ferito: ["Il badge funziona, ma l'agente legge a voce alta la matricola di {A}: ora cercano chi la possiede."],
        male: ["L'agente passa il badge nel lettore della banca: «inesistente». Manette per {A}."]
      },
      identikit: {
        ok: ["In tv un badge appeso al collo: in banca sono cinquecento. Nessuno riconosce {A}.",
          "Il commissario cerca fra gli impiegati ma tutti sono usciti a pranzo insieme. Nessuno riconosce {A}."],
        perde: ["{A} getta il badge in un tombino: il numero in tv è l'unica cosa che porterebbe a casa."],
        ferito: ["L'ufficio personale controlla il badge e scopre che era di un dipendente in ferie: da adesso cercano {A}."],
        male: ["L'ufficio personale non trova nessuno con quella foto, ma trova {A} nel parcheggio con il badge al collo. ¦ Giornata no."]
      } },
    "Occhiali Scuri e Cappello": { tag: "s",
      blocco: {
        ok: ["Occhiali scuri e cappello calato: {A} abbassa il finestrino quanto basta e mostra i documenti.",
          "Cappello calato e bavero alzato: per l'agente {A} è un'ombra qualsiasi. Uno sguardo e passa."],
        perde: ["{A} passa il blocco, ma un colpo di vento porta via il cappello e gli occhiali scivolano nel fosso."],
        ferito: ["L'agente è convinto, ma {A} toglie gli occhiali davanti alla telecamera: ora la polizia ha la faccia."],
        male: ["Di notte nessuno porta gli occhiali scuri: l'agente li fa togliere e ferma {A}. ¦ Era un po' troppo buio."]
      },
      identikit: {
        ok: ["Il telegiornale mostra cappello e occhiali scuri: metà città ne ha in tasca. Nessuno riconosce {A}.",
          "L'identikit è un'ombra con gli occhiali: nessuno riconosce {A}, nemmeno un amico."],
        perde: ["{A} getta cappello e occhiali in un cassonetto: ormai li conoscono tutti, grazie al telegiornale."],
        ferito: ["Un barista ricorda un cliente che teneva gli occhiali anche al buio: da adesso cercano {A}."],
        male: ["Il commissario ferma tutti quelli con occhiali scuri in un'ora di sole: solo {A} ha un bottino nello zaino. ¦ Che sfortuna."]
      } },
    "Baffi Finti": { tag: "",
      blocco: {
        ok: ["Con i baffi finti {A} ha un'aria di famiglia. L'agente guarda baffi e documento e dice «buona serata».",
          "I baffi sono un po' storti, ma l'agente è distratto dal cellulare: la polizia lascia passare {A}. ¦ Baffi di fortuna."],
        perde: ["{A} passa il blocco, ma uno starnuto stacca i baffi che finiscono nel cruscotto: da buttare."],
        ferito: ["L'agente nota i baffi ma non dice niente: dopo averli visti da vicino ha una descrizione precisa e cerca {A}."],
        male: ["Un baffo si stacca al momento di firmare il registro. L'agente lo raccoglie e le manette scattano su {A}."]
      },
      identikit: {
        ok: ["L'identikit disegna i baffi e basta: la foto non somiglia a niente. Nessuno riconosce {A}.",
          "Un testimone ricorda solo un baffone nero: per il quartiere i baffi sono un volto. Nessuno riconosce {A}."],
        perde: ["I baffi sono in tv: {A} li stacca e li butta in un cassonetto. Faccia pulita, travestimento perso."],
        ferito: ["Il barbiere di zona ricorda di aver venduto dei baffi finti a un cliente: da adesso cercano {A}."],
        male: ["Il commissario mostra la foto dei baffi: un agente nota che quelli di {A} sono incollati storti. ¦ Baffo di troppo."]
      } },
    "Parrucca Bionda Riccia": { tag: "r",
      blocco: {
        ok: ["La parrucca bionda riccia di {A} incanta gli agenti: guardano i ricci, non la faccia. Via libera.",
          "L'agente pensa a una cantante in ritardo: {A} sorride, la parrucca si muove e la polizia fa passare. ¦ Standing ovation."],
        perde: ["{A} passa il blocco, ma la parrucca bionda si impiglia nel finestrino e vola via: serve un'altra acconciatura."],
        ferito: ["La parrucca distrae, ma la telecamera inquadra {A} mentre la sistema: la polizia ha il volto."],
        male: ["Il vento alza la parrucca bionda davanti all'agente e scopre i capelli veri: la polizia ferma {A}."]
      },
      identikit: {
        ok: ["Il telegiornale mostra una chioma bionda riccia, che nessuno associa a un volto. Nessuno riconosce {A}.",
          "Tutti cercano una bionda riccia in città: ne trovano quaranta. Nessuno riconosce {A}."],
        perde: ["{A} regala la parrucca a una vecchia amica: il telegiornale cerca una chioma che non esiste più."],
        ferito: ["Un parrucchiere vero guarda la foto e dice che la parrucca è sua: da adesso cercano {A}."],
        male: ["Il commissario ferma tutte le bionde ricce del quartiere e trova {A} con la parrucca sotto il braccio."]
      } },
    "Tuta da Ginnastica Anonima": { tag: "s",
      blocco: {
        ok: ["{A} corre sul posto in tuta grigia e dice di essere in jogging: l'agente conta i passi e fa passare.",
          "Una tuta grigia e un'aria da maratoneta stanco: nessuno ferma {A} perché non c'è niente da vedere."],
        perde: ["{A} passa il blocco, ma la tuta si strappa su una recinzione e il cappuccio resta appeso lì."],
        ferito: ["La tuta grigia funziona, ma {A} beve a una fontanella davanti a una telecamera: ora cercano quel volto."],
        male: ["Di notte nessuno corre con uno zaino pieno di banconote: l'agente lo vede, lo apre e ferma {A}. ¦ Allenamento finito."]
      },
      identikit: {
        ok: ["La foto mostra una tuta grigia: ne hanno tutti una nell'armadio. Nessuno riconosce {A}.",
          "L'identikit è un'ombra grigia che corre: il testimone ricorda il passo, non il volto. Nessuno riconosce {A}."],
        perde: ["{A} lascia la tuta grigia in un cassonetto per i vestiti usati: tanto l'hanno vista in tv."],
        ferito: ["Un runner vero ricorda un corridore con le scarpe da città: da adesso cercano {A}."],
        male: ["Controllo ai parchi: tra mille podisti, solo {A} ha il fiatone e il bottino nello zaino."]
      } },
    "Impermeabile e Cappello a Tesa": { tag: "s",
      blocco: {
        ok: ["Con impermeabile e cappello a tesa {A} sembra uscire da un vecchio film giallo: l'agente passa oltre.",
          "Piove e nessuno ha voglia di guardare in faccia chi ha il bavero alzato. La polizia lascia passare {A}."],
        perde: ["{A} passa il blocco, ma il cappello vola via in una raffica e l'impermeabile si impiglia nella portiera."],
        ferito: ["L'impermeabile copre tutto, ma {A} lascia una bustina di zucchero col nome del bar: ora cercano quel bar."],
        male: ["L'agente fa togliere il cappello: sotto l'impermeabile asciutto, con il sole, c'è {A}. Scattano le manette."]
      },
      identikit: {
        ok: ["In tv un impermeabile beige e un cappello: il testimone ricorda la nebbia. Nessuno riconosce {A}.",
          "Un cappello a tesa e un bavero alzato fanno un identikit quasi perfetto: nessuno riconosce {A}."],
        perde: ["{A} getta l'impermeabile in un fiume: tanto era l'unica cosa che il telegiornale aveva descritto."],
        ferito: ["Un ombrellaio ricorda un cliente con l'impermeabile e senza ombrello: da adesso cercano {A}."],
        male: ["Il commissario sospetta di ogni impermeabile asciutto e in una trattoria trova {A}. ¦ Menu del giorno: cella."]
      } },
    "Zaino Termico da Rider": { tag: "",
      blocco: {
        ok: ["{A} dice di consegnare una pizza ancora calda e l'agente si scansa: nessuno vuole una pizza fredda.",
          "Lo zaino termico di {A} profuma di pizza: l'agente chiede un assaggio e lascia passare. ¦ Mancia in natura."],
        perde: ["{A} passa il blocco, ma la cerniera dello zaino termico cede poco dopo: da lasciare in un cassonetto."],
        ferito: ["Il rider convince l'agente, ma {A} lascia lì lo scontrino con l'indirizzo: da adesso cercano quel civico."],
        male: ["L'agente apre lo zaino termico e sotto la pizza fredda trova il bottino: manette per {A}. ¦ Consegna in ritardo."]
      },
      identikit: {
        ok: ["Al telegiornale c'è un rider con lo zaino termico: in città ce ne sono mille. Nessuno riconosce {A}.",
          "L'identikit è un casco e uno zaino quadrato: ogni sera ne passano dieci sotto casa. Nessuno riconosce {A}."],
        perde: ["{A} lascia lo zaino termico a un rider vero: la prova più grande del telegiornale scompare tra le consegne."],
        ferito: ["Una pizzeria vera guarda la foto e dice che nessuno ha ordinato quella consegna: da adesso cercano {A}."],
        male: ["Il commissario fa il giro di tutte le pizzerie e in una trova {A} con lo zaino addosso. ¦ La scusa era una margherita."]
      } },
    "Camicia Hawaiana da Turista": { tag: "r",
      blocco: {
        ok: ["{A} si lamenta in un italiano inventato con una mappa al contrario: l'agente ride e passa. ¦ Guardano la camicia.",
          "Camicia hawaiana e macchina fotografica al collo: per l'agente {A} è in vacanza e cerca la spiaggia. ¦ Benvenuti in città."],
        perde: ["{A} passa il blocco, ma la camicia hawaiana si impiglia e si strappa: le palme se ne vanno una a una."],
        ferito: ["La camicia convince l'agente, ma {A} si mette in posa per la foto di un turista vero: ora cercano quel selfie."],
        male: ["Il turista falso non ha crema solare e parla il dialetto locale: la polizia capisce e ferma {A}."]
      },
      identikit: {
        ok: ["In tv una camicia a fiori molto colorata: nessuno ricorda la faccia. Nessuno riconosce {A}.",
          "L'identikit è una camicia hawaiana e basta: i testimoni ricordano le palme. Nessuno riconosce {A}."],
        perde: ["{A} getta la camicia hawaiana in un cestino dell'aeroporto: ormai tutta la città ricorda le palme."],
        ferito: ["Un fotografo turista guarda le sue foto in tv e riconosce la camicia: da adesso cercano {A}."],
        male: ["Il commissario porta in giro la foto della camicia: una receptionist indica {A} al bar della piscina."]
      } },
    "Grembiule e Cappello da Cuoco": { tag: "",
      blocco: {
        ok: ["{A} dice di portare la cena al banchetto del sindaco e l'agente lascia passare, sperando in un assaggio. ¦ Una cena a prova di polizia.",
          "Cappello da cuoco e mestolo sul sedile: nessun agente discute con {A} che trasporta una pentola."],
        perde: ["{A} passa il blocco, ma il grembiule si impiglia nella portiera e si strappa: da lavare e da buttare."],
        ferito: ["Il cuoco convince l'agente, ma {A} lascia una ricetta col numero del ristorante: ora cercano quel locale."],
        male: ["L'agente assaggia la cena e dice che è cruda: scopre il bottino sotto la pentola e le manette scattano su {A}."]
      },
      identikit: {
        ok: ["Il telegiornale mostra un cappello da cuoco: mezzo quartiere ha un parente in cucina. Nessuno riconosce {A}.",
          "I testimoni ricordano l'odore di soffritto e il grembiule: nessuno riconosce {A}."],
        perde: ["{A} getta cappello e grembiule in un forno ancora caldo: la prova non ha più forma."],
        ferito: ["Un cuoco vero guarda la foto e dice di non conoscere quel collega: da adesso cercano {A}."],
        male: ["Il commissario passa in rassegna le cucine e in una trova {A} che frigge patatine col grembiule."]
      } },
    "Abito da Sposa col Velo": { tag: "r",
      blocco: {
        ok: ["{A} sventola il velo e grida «sono in ritardo per le nozze»: l'agente si commuove e fa scortare il corteo. ¦ Lacrime di polizia.",
          "Un abito da sposa con lo strascico al blocco: la polizia lascia passare {A} per non rovinare la festa."],
        perde: ["{A} passa il blocco, ma lo strascico resta nella portiera e si strappa: l'abito va lasciato per strada."],
        ferito: ["Il velo copre tutto, ma {A} lo alza per baciare uno sposo inesistente: ora cercano quel volto."],
        male: ["L'agente chiede dove sia lo sposo e {A} indica la volante. Nessuna cerimonia, solo manette. ¦ Sì, lo voglio… evadere."]
      },
      identikit: {
        ok: ["Il telegiornale mostra una sposa in fuga: tutti ricordano il velo, nessuno la faccia. Nessuno riconosce {A}.",
          "L'identikit dice «sposa in bianco, ore 11». Nessuno riconosce {A}: di domenica ce ne sono quaranta."],
        perde: ["Tutti ricordano l'abito da sposa, quindi {A} lo lascia in una chiesa vuota. ¦ Matrimonio annullato."],
        ferito: ["Un fotografo di matrimoni guarda la foto: quella sposa non è nel suo album. Ora cercano {A}."],
        male: ["Il commissario chiede nelle chiese chi si sposava ieri: nessuno. Poi vede {A} col velo in un bar."]
      } },
    "Felpa col Cappuccio Tirato Su": { tag: "s",
      blocco: {
        ok: ["{A} guarda dritto col cappuccio su: per l'agente è una felpa come mille e fa cenno di passare.",
          "La felpa grigia e il cappuccio calato: nessuno guarda due volte {A}, la polizia ha altri guai in strada. ¦ Banale ma efficace."],
        perde: ["{A} passa il blocco, ma il cappuccio si impiglia in una recinzione e la felpa si strappa in due."],
        ferito: ["Il cappuccio cade proprio sotto la telecamera del blocco: la polizia ha un'immagine nitida e ora cerca {A}."],
        male: ["L'agente fa abbassare il cappuccio e riconosce la faccia dalla foto in centrale: manette per {A}."]
      },
      identikit: {
        ok: ["La foto mostra una felpa col cappuccio: nel telegiornale sembrano tutti uguali. Nessuno riconosce {A}.",
          "L'identikit è un cappuccio e un'ombra: la polizia ne ha visti cento oggi. Nessuno riconosce {A}."],
        perde: ["{A} getta la felpa in un cassonetto per gli abiti usati: era l'unica descrizione del telegiornale."],
        ferito: ["Un negoziante ricorda un cliente col cappuccio che fissava le telecamere: da adesso cercano {A}."],
        male: ["Il commissario ferma ogni felpa col cappuccio e, alla centesima, trova {A} con il bottino nello zaino."]
      } },
    "Divisa da Postino": { tag: "",
      blocco: {
        ok: ["{A} agita un mazzo di lettere e parla di raccomandata urgente: l'agente fa passare senza discutere.",
          "Il cappello da postino e la borsa a tracolla: la polizia lascia passare {A} come da regolamento. ¦ Fine consegna."],
        perde: ["{A} passa il blocco, ma la borsa si rompe e le lettere volano: la divisa si sporca d'inchiostro e va buttata."],
        ferito: ["La divisa regge, ma {A} lascia una raccomandata di prova col nome vero: ora cercano quel destinatario."],
        male: ["L'agente chiede di consegnare una lettera al suo comando: la borsa di {A} è vuota e le manette scattano."]
      },
      identikit: {
        ok: ["In tv un postino con la borsa a tracolla: in ogni via ne passa uno al giorno. Nessuno riconosce {A}.",
          "Un testimone ricorda un postino in bicicletta, ma il postino cambia ogni giorno. Nessuno riconosce {A}."],
        perde: ["{A} lascia la divisa da postino nella cassetta delle lettere di un ufficio: la prova scompare tra la posta."],
        ferito: ["Il postino vero guarda la foto e dice di non aver mai consegnato in quella via: da adesso cercano {A}."],
        male: ["Il commissario telefona alle poste: nessun dipendente ha quella faccia. Poi ferma {A} con una lettera."]
      } },
    "Costume da Babbo Natale": { tag: "r",
      blocco: {
        ok: ["{A} fa un «oh oh oh» all'agente, che si ricorda di essere stato buono e fa passare. ¦ Regalo accettato.",
          "Un Babbo Natale a luglio non si ferma: la polizia teme di rovinare la magia e lascia passare {A}."],
        perde: ["{A} passa il blocco, ma la barba bianca resta incollata al finestrino e il costume va buttato."],
        ferito: ["Il costume convince tutti, ma {A} regala una caramella con il biglietto da visita: ora cercano quel nome."],
        male: ["L'agente chiede la lista dei bambini buoni. {A} non ne ha una e finisce nella lista dei cattivi: manette. ¦ Carbone per tutti."]
      },
      identikit: {
        ok: ["In tv un Babbo Natale in fuga: ricordano tutti la barba bianca, nessuno il volto. Nessuno riconosce {A}.",
          "Un Babbo Natale in mezzo ai negozi a dicembre: ce ne sono venti per via. Nessuno riconosce {A}."],
        perde: ["{A} getta il costume rosso in un cassonetto: Babbo Natale in tv è già troppo famoso per rientrare in scena."],
        ferito: ["Un bambino vero racconta di aver ricevuto una caramella da un Babbo Natale sospetto: da adesso cercano {A}."],
        male: ["Il commissario gira i centri commerciali e in uno trova {A} col sacco sulle spalle e il bottino nel sacco."]
      } },
    "Barba Finta da Boscaiolo": { tag: "",
      blocco: {
        ok: ["Barba folta e camicia a quadri: l'agente non chiede niente a {A}, che porta un tronco in spalla. ¦ Niente domande.",
          "La barba finta da boscaiolo copre mezza faccia: l'agente guarda la barba e dimentica la patente. {A} passa."],
        perde: ["{A} passa il blocco, ma la barba si incolla al volante e resta lì: da buttare."],
        ferito: ["La barba regge, ma {A} la sistema davanti alla telecamera: ora cercano quel volto."],
        male: ["Un colpo di tosse e la barba finta cade in grembo all'agente. Le manette scattano sui polsi di {A}."]
      },
      identikit: {
        ok: ["In tv un boscaiolo con la barba folta: il testimone non ricorda altro. Nessuno riconosce {A}.",
          "Una barba così non somiglia a niente di reale: il volto sotto resta un mistero. Nessuno riconosce {A}."],
        perde: ["{A} getta la barba finta nel camino: la barba è perduta, il volto torna ordinario."],
        ferito: ["Un barbiere vero guarda la foto e dice che quella barba è di colla: da adesso cercano {A}."],
        male: ["Il commissario trova in un negozio di scherzi la barba identica a quella della foto e il commesso ricorda {A}. ¦ Con scontrino."]
      } },
    "Tuta Mimetica da Caccia": { tag: "s",
      blocco: {
        ok: ["{A} dice di essere in battuta di caccia al cinghiale e l'agente, non volendo disturbare, fa passare. ¦ Silenzio, c'è un cinghiale.",
          "Tuta mimetica nel buio: l'agente quasi non vede {A} e lascia passare per non rovinare l'appostamento."],
        perde: ["{A} passa il blocco, ma la tuta mimetica si impiglia nei rovi del fosso e resta lì, a pezzi."],
        ferito: ["La tuta funziona, ma {A} lascia un'esca per cinghiali sul sedile: ora cercano chi l'ha usata."],
        male: ["Una tuta mimetica in pieno centro sembra un cespuglio che cammina: l'agente ride e ferma {A}."]
      },
      identikit: {
        ok: ["In tv una chiazza verde: il testimone ricorda solo la mimetica. Nessuno riconosce {A}.",
          "L'identikit di una tuta mimetica è una macchia: nessuno riconosce {A}."],
        perde: ["{A} getta la tuta mimetica in un bosco: nessuno la ritroverà, nemmeno i cacciatori."],
        ferito: ["Un cacciatore vero guarda la foto e dice che la tuta è di una sua taglia: da adesso cercano {A}."],
        male: ["Il commissario ferma i cacciatori in città: uno ha la tuta ma non ha mai visto un cinghiale. È {A}."]
      } },
    "Casco Integrale da Motociclista": { tag: "s",
      blocco: {
        ok: ["{A} tiene il casco integrale e alza un dito per salutare: l'agente non vede gli occhi e fa passare.",
          "Nessuno obbliga un motociclista a togliere il casco al buio: la polizia lascia passare {A} dritto. ¦ Sicurezza prima di tutto."],
        perde: ["{A} passa il blocco, ma il casco cade dal portapacchi e rotola in un fosso, mezzo rotto."],
        ferito: ["Il casco copre il volto, ma {A} lo toglie davanti a una telecamera: ora cercano quel volto."],
        male: ["L'agente chiede di togliere il casco. Sotto c'è la faccia dell'avviso di ricerca: manette per {A}."]
      },
      identikit: {
        ok: ["La foto mostra un casco nero integrale: sotto non si vede niente. Nessuno riconosce {A}.",
          "L'identikit è una sfera nera su una moto: tutta la città corre in moto. Nessuno riconosce {A}."],
        perde: ["Il casco in tv è troppo riconoscibile e {A} lo getta in un canale: la moto resta senza."],
        ferito: ["Un meccanico ricorda di aver venduto un casco identico a un cliente a viso scoperto: ora cercano {A}."],
        male: ["Il commissario controlla ogni motociclista col casco nero: sotto uno trova la faccia di {A}. ¦ Targa non in regola."]
      } },
    "Sciarpa e Cappellino da Tifoso": { tag: "r",
      blocco: {
        ok: ["{A} canta un coro stonato e agita la sciarpa: l'agente si ricorda la partita e lascia passare. ¦ Forza, ragazzi!",
          "In sciarpa e cappellino in una sera di campionato: la polizia fa passare {A} e chiede solo il risultato. ¦ Derby del cuore."],
        perde: ["{A} passa il blocco, ma la sciarpa resta impigliata nel cancello e il cappellino rotola sotto la volante."],
        ferito: ["Il cappellino funziona, ma {A} lo toglie per cantare davanti alla telecamera: ora cercano quel volto."],
        male: ["L'agente tifa l'altra squadra e sfotte {A} a lungo, poi guarda i documenti con attenzione: manette."]
      },
      identikit: {
        ok: ["La foto mostra una sciarpa a righe e un cappellino: lo stadio ne ha ventimila. Nessuno riconosce {A}.",
          "Il testimone ricorda solo la sciarpa e il coro. Nessuno riconosce {A}: era sera di partita."],
        perde: ["{A} getta sciarpa e cappellino in uno stadio vuoto: dopo la partita nessuno ne farà caso."],
        ferito: ["Un altro tifoso ricorda un vicino di posto che sbagliava i cori: da adesso cercano {A}."],
        male: ["Il commissario passa tra i tifosi con la foto: in curva {A} sbaglia un coro e la polizia drizza le orecchie."]
      } },
    "Toga da Avvocato": { tag: "",
      blocco: {
        ok: ["{A} dice di essere in ritardo per un'udienza e cita un articolo a caso: l'agente non osa. ¦ Obiezione accolta.",
          "La toga e un fascicolo spesso così: la polizia teme una denuncia per ritardo e lascia passare {A}."],
        perde: ["{A} passa il blocco, ma la toga si impiglia in una portiera e si strappa fino al colletto: da buttare."],
        ferito: ["L'agente chiede il tesserino dell'albo e {A} dà quello vero di un amico: da adesso cercano quel nome."],
        male: ["L'agente chiede in quale tribunale ha udienza {A} e il fascicolo contiene solo ricette di cucina: manette. ¦ Condanna esemplare."]
      },
      identikit: {
        ok: ["Il telegiornale mostra una toga nera: il tribunale ne conta cento ogni mattina. Nessuno riconosce {A}.",
          "Un avvocato è sempre di fretta e senza faccia: i testimoni ricordano solo la toga. Nessuno riconosce {A}."],
        perde: ["{A} lascia la toga nell'armadio di un tribunale: tra altre cento nessuno la distinguerà mai."],
        ferito: ["Un cancelliere vero guarda la foto e dice che nessun collega ha quel volto: da adesso cercano {A}."],
        male: ["Il commissario mostra la foto all'ordine degli avvocati: nessuno la riconosce. Fuori dal tribunale ferma {A}."]
      } },
    "Mantella da Parrucchiere": { tag: "",
      blocco: {
        ok: ["{A} dice di dover pettinare una sposa in ritardo e l'agente apre il varco: nessuno rovina un'acconciatura.",
          "Una mantella nera e un pettine nel taschino: la polizia si tocca i capelli e lascia passare {A}. ¦ Taglio e piega."],
        perde: ["{A} passa il blocco, ma la mantella resta incastrata nella portiera e si strappa: da buttare."],
        ferito: ["L'agente chiede una spuntatina e {A} gliela fa davanti alla telecamera: ora cercano quel volto."],
        male: ["L'agente chiede una piega veloce, ma {A} non sa nemmeno accendere il phon: manette. ¦ Taglio e piega finiti."]
      },
      identikit: {
        ok: ["Al telegiornale c'è una mantella nera e un pettine: l'identikit di ogni salone. Nessuno riconosce {A}.",
          "Un parrucchiere di zona ricorda solo una mantella: tutti i saloni ne hanno decine. Nessuno riconosce {A}."],
        perde: ["{A} getta la mantella del parrucchiere in un cestino del salone: non serve più."],
        ferito: ["Un salone vero ricorda un finto collega che non sapeva usare le forbici: da adesso cercano {A}."],
        male: ["Il commissario passa i saloni e in uno trova {A} che taglia i capelli a un cliente con la mantella."]
      } },
    "Toga e Tocco da Laurea": { tag: "r",
      blocco: {
        ok: ["{A} fa il segno della vittoria con la pergamena: l'agente si commuove, ricorda la sua laurea e lascia passare.",
          "Toga e tocco e una corona d'alloro in testa: la polizia fa passare {A} fra i fischi degli amici. ¦ Dottore!"],
        perde: ["{A} passa il blocco, ma il tocco vola via con il vento e la corona d'alloro si spezza: la toga resta vuota."],
        ferito: ["La laurea convince l'agente, ma {A} lascia cadere la pergamena con il nome vero: da adesso cercano quel nome."],
        male: ["L'agente chiede quale facoltà ha frequentato {A}: risposta «fuga». Le manette scattano senza discussioni."]
      },
      identikit: {
        ok: ["Il telegiornale mostra un tocco e una toga: ogni estate ne passano mille. Nessuno riconosce {A}.",
          "L'identikit è una corona d'alloro e un sorriso. Nessuno riconosce {A}: le lauree sono ogni giorno."],
        perde: ["{A} regala toga e tocco a un laureando vero: la divisa è perduta, ma nessuno cercherà un dottore."],
        ferito: ["Un'università vera guarda la foto e dice che nessuno si è laureato oggi: da adesso cercano {A}."],
        male: ["Il commissario va alla sede della facoltà e in un'aula vuota ferma {A} che prova il discorso con la pergamena."]
      } },
    "Completo da Golfista a Quadri": { tag: "r",
      blocco: {
        ok: ["{A} dice di avere il tee-time alle otto e l'agente non osa fermare chi ha i pantaloni a quadri. ¦ Buca in uno.",
          "Pantaloni a quadri e sacco da golf nel baule: la polizia lascia passare {A} per non rovinare il campo."],
        perde: ["{A} passa il blocco, ma i pantaloni si impigliano nel paraurti e si strappano: il completo è da buttare."],
        ferito: ["Il completo convince l'agente, ma {A} lascia una pallina col nome del circolo: ora cercano quel circolo."],
        male: ["L'agente chiede i punti alla prima buca; la risposta «tre milioni» di {A} non regge: manette. ¦ Handicap: la cella."]
      },
      identikit: {
        ok: ["In tv pantaloni a quadri e cappellino: i golfisti si somigliano tutti. Nessuno riconosce {A}.",
          "Un testimone ricorda i pantaloni a quadri e basta. Nessuno riconosce {A}: nei circoli sono la divisa di tutti."],
        perde: ["{A} getta il completo da golfista in un laghetto: nessuno lo recupererà."],
        ferito: ["Il custode del campo da golf ricorda un giocatore senza mazze: da adesso cercano {A}."],
        male: ["Il commissario fa il giro dei circoli di golf: uno riconosce il completo a quadri e dà l'indirizzo di {A}. ¦ Bandierina rossa."]
      } },
    "Muta da Sub con le Pinne": { tag: "r",
      blocco: {
        ok: ["{A} sbatte le pinne per strada e dice di dover raggiungere il lago: l'agente, incredulo, si fa da parte.",
          "La muta nera e la maschera sulla fronte: la polizia pensa a un sub in ritardo e lascia passare {A}. ¦ Immersione guidata."],
        perde: ["{A} passa il blocco, ma una pinna resta incastrata nella portiera e la muta si apre sul fianco: da buttare."],
        ferito: ["La muta convince la polizia, ma sul sedile resta l'impronta della pinna di {A}: ora cercano quel piede."],
        male: ["L'agente chiede in quale mare si è immerso {A}. L'asciutto sotto la muta parla chiaro e scattano le manette."]
      },
      identikit: {
        ok: ["Il telegiornale mostra una muta nera e una maschera da sub: il volto è coperto. Nessuno riconosce {A}.",
          "L'identikit è una rana nera e sorridente: i testimoni ricordano solo le pinne. Nessuno riconosce {A}."],
        perde: ["{A} getta la muta e le pinne in fondo al lago: la prova è sott'acqua e nessuno la ripescherà."],
        ferito: ["Un istruttore vero di sub guarda la foto e dice che quella muta è del suo corso: da adesso cercano {A}."],
        male: ["Il commissario ferma i sub al lago: uno perde la maschera e sotto c'è la faccia di {A}."]
      } },
    "Giornale con i Buchi per gli Occhi": { tag: "",
      blocco: {
        ok: ["{A} legge un giornale con due buchi per gli occhi: l'agente pensa a un pendolare strano e fa passare.",
          "Una pagina sportiva davanti al viso: la polizia dà una pacca sulle spalle a {A} e chiede chi ha vinto. ¦ La squadra del cuore."],
        perde: ["{A} passa il blocco, ma una raffica di vento fa volare via il giornale e lo manda sotto una volante."],
        ferito: ["Il giornale copre la faccia, ma {A} lo abbassa per l'oroscopo davanti alla telecamera: ora cercano quel volto."],
        male: ["L'agente nota che il giornale ha tre giorni e chiede l'oroscopo di oggi: i buchi tradiscono {A}. Manette."]
      },
      identikit: {
        ok: ["La foto mostra un giornale con due fori e due occhi in fondo: nessuno ricorda il resto. Nessuno riconosce {A}.",
          "L'identikit è un quotidiano che cammina: la città guarda le notizie, non la faccia. Nessuno riconosce {A}."],
        perde: ["{A} getta il giornale bucato in una raccolta di carta: il suo posto in tv è finito."],
        ferito: ["Un edicolante ricorda di aver venduto un giornale bucato a un cliente nervoso: ora cercano {A}."],
        male: ["Il commissario ferma tutti quelli che leggono il giornale al contrario: tra loro trova {A}. ¦ Doveva leggerlo dritto."]
      } },
    "Occhiali col Naso Finto": { tag: "r",
      blocco: {
        ok: ["L'agente ride così forte per il naso finto che si dimentica di chiedere i documenti a {A}. ¦ Si è fatto un selfie.",
          "Il capo pattuglia ha un figlio in festa e vuole gli occhiali col naso: scambia il favore e lascia passare {A}."],
        perde: ["{A} passa il blocco, ma il naso finto resta sul volante dell'agente: gli occhiali sono un regalo."],
        ferito: ["L'agente ride e posta un selfie: il naso e la faccia sotto girano in rete e ora cercano {A}."],
        male: ["Il naso finto si stacca dagli occhiali e rotola ai piedi dell'agente. Le manette scattano su {A}. ¦ Naso a naso con la legge."]
      },
      identikit: {
        ok: ["In tv un naso enorme: la città ricorda il naso, nessuno la faccia. Nessuno riconosce {A}.",
          "L'identikit è un naso di plastica: il testimone ride troppo per ricordare altro. Nessuno riconosce {A}."],
        perde: ["Tutti conoscono il naso dalla tv, quindi {A} lo getta nella spazzatura insieme agli occhiali."],
        ferito: ["Una telecamera riprende gli occhiali che si abbassano: sotto c'è la faccia vera. Ora cercano {A}."],
        male: ["La polizia cerca il naso ovunque. In un negozio di scherzi un commesso ricorda chi l'ha comprato e indica {A}."]
      } },
    "Costume da Banana Gigante": { tag: "r",
      blocco: {
        ok: ["Al posto di blocco la polizia ride così tanto della banana che fa passare {A} senza documenti. ¦ Hanno fatto un video.",
          "Tutti gli agenti guardano la banana e nessuno la faccia: mezzo posto di blocco si fa fotografare con {A}."],
        perde: ["{A} passa il blocco, ma la banana si schiaccia nella portiera: il costume è una marmellata da lasciare."],
        ferito: ["Un agente ride, poi guarda bene sotto la buccia e fotografa la faccia: da adesso la polizia cerca {A}."],
        male: ["L'agente fa togliere la buccia: sotto non c'è il frutto, c'è una faccia ricercata. La polizia ferma {A}. ¦ Buccia di banana, e giù."]
      },
      identikit: {
        ok: ["Il telegiornale mostra una banana gigante in fuga: nessuno ricorda altro. Nessuno riconosce {A}.",
          "L'identikit è una banana con le gambe: la città cerca un frutto, non una persona. Nessuno riconosce {A}."],
        perde: ["Tutta la città cerca la banana, quindi {A} la regala a un bambino con la scusa del carnevale."],
        ferito: ["Un passante ha una foto della banana con il volto scoperto sotto l'apertura: ora cercano {A}."],
        male: ["Il commissario porta la foto ai negozi di costumi: il commesso ricorda chi l'ha comprato e indica {A}."]
      } },
    "Lenzuolo da Fantasma": { tag: "r",
      blocco: {
        ok: ["Due agenti si fanno il segno della croce e fanno passare in fretta {A} nel lenzuolo. ¦ Niente domande a un fantasma.",
          "Il lenzuolo bianco con i buchi: l'agente fa passare {A} «per non disturbare le anime». ¦ Nessuno chiede il documento a un fantasma."],
        perde: ["{A} passa il blocco, ma il lenzuolo si impiglia in una portiera e si strappa: il fantasma si è dissolto."],
        ferito: ["Il lenzuolo scivola per un secondo davanti a una telecamera: la polizia ha il volto e da adesso cerca {A}."],
        male: ["Un agente scettico tira il lenzuolo: sotto non c'è un'anima ma {A}, con il bottino. Le manette scattano. ¦ Aldilà dei diritti."]
      },
      identikit: {
        ok: ["In tv un lenzuolo bianco con due buchi: si ricorda il fantasma, non chi c'era sotto. Nessuno riconosce {A}.",
          "L'identikit di un fantasma è un lenzuolo: la polizia non sa da dove cominciare. Nessuno riconosce {A}."],
        perde: ["{A} lascia il lenzuolo su un letto d'albergo: la polizia cerca un fantasma e trova un letto fatto."],
        ferito: ["Un bambino ha fotografato da una finestra il fantasma che si toglie il lenzuolo: ora cercano {A}."],
        male: ["Il commissario non crede ai fantasmi e controlla i lenzuoli stesi: in uno spuntano le scarpe di {A}."]
      } },
    "Calza di Nylon in Testa": { tag: "",
      blocco: {
        ok: ["L'agente vede una calza in testa e pensa a un tipo stravagante: guarda i documenti di {A} e lascia andare.",
          "Alle due di notte l'agente è troppo stanco per chiedersi perché {A} ha una calza in testa e lascia passare."],
        perde: ["{A} passa il blocco, ma la calza si smaglia fino a strapparsi: da buttare."],
        ferito: ["La calza distorce il volto, ma la telecamera ha ripreso i capelli che spuntano dalle maglie: ora cercano {A}."],
        male: ["L'agente fa togliere la calza e riconosce la faccia della foto in centrale: la polizia ferma {A}."]
      },
      identikit: {
        ok: ["Al telegiornale c'è la foto: si vede solo una calza. Mezza città ha una calza, nessuno guarda {A}.",
          "L'identikit è un volto schiacciato dalla calza: nessuno ricorda come fosse sotto. Nessuno riconosce {A}."],
        perde: ["La calza di nylon è famosa in tv e {A} la brucia nel camino. ¦ Una calza in meno."],
        ferito: ["La calza ha lasciato un segno: una telecamera ha ripreso il naso schiacciato e ora cercano {A}."],
        male: ["Il commissario ferma chiunque indossi una calza in testa: tra loro {A} ha ancora il bottino nello zaino. ¦ Una calza che non perdona."]
      } },
    "Costume da Pollo Gigante": { tag: "r",
      blocco: {
        ok: ["Gli agenti si fanno un selfie con il pollo e nessuno controlla i documenti di {A}. ¦ Pedaggio in risate.",
          "Il capo pattuglia ha fame, vede un pollo e dimentica il turno: lascia passare {A}. ¦ Pollo da asporto."],
        perde: ["{A} passa il blocco, ma una piuma si impiglia nel finestrino e il costume si strappa: pollo spennato."],
        ferito: ["Il pollo balla per un selfie con gli agenti: sotto il becco la telecamera vede la faccia e ora cercano {A}."],
        male: ["L'agente perquisisce il pollo gigante: sotto le piume c'è il bottino. Manette per {A}."]
      },
      identikit: {
        ok: ["In tv un pollo gigante che balla: il testimone ricorda i balletti. Nessuno riconosce {A}.",
          "La polizia cerca un pollo, non una persona: il quartiere si chiede dove sia. Nessuno riconosce {A}."],
        perde: ["Il pollo è famoso in città: {A} lo lascia a un fast food e il costume trova una nuova famiglia."],
        ferito: ["Un bambino ha fotografato il pollo che si toglie la testa per bere: ora tutta la città cerca {A}."],
        male: ["Il commissario fa il giro di tutti i fast food. In uno trova {A} a mangiare un panino con il costume da pollo. ¦ Cannibalismo."]
      } },
    "Baffi Disegnati col Pennarello": { tag: "",
      blocco: {
        ok: ["{A} ha i baffi disegnati col pennarello e l'agente, di notte, non ci fa caso. ¦ Arte moderna.",
          "Due righe nere sul labbro e un sorriso innocente: l'agente è distratto da una telefonata e fa passare {A}."],
        perde: ["Comincia a piovere e i baffi di {A} colano sul mento: il blocco è già passato, ma il pennarello è rovinato."],
        ferito: ["I baffi regalano un sorriso all'agente, che li fotografa: ora circolano in caserma e cercano {A}."],
        male: ["L'agente passa un fazzoletto umido sul labbro di {A}: i baffi vanno via e resta una faccia ricercata. Manette."]
      },
      identikit: {
        ok: ["In tv due baffi come righe di pennarello: i testimoni cercano un baffuto. Nessuno riconosce {A}.",
          "Il testimone giura che i baffi erano veri: la polizia cerca un baffuto. Nessuno riconosce {A}."],
        perde: ["Sapone e acqua e i baffi di {A} scompaiono: il pennarello è perso per sempre."],
        ferito: ["Un barista ricorda un cliente con i baffi che sbavavano nel cappuccino: da adesso cercano {A}."],
        male: ["Il commissario fa lavare la faccia a ogni baffuto della città: dopo due ore {A} resta con il labbro pulito. ¦ Baffi liquidati."]
      } },
    "Scatolone con i Buchi per gli Occhi": { tag: "",
      blocco: {
        ok: ["Uno scatolone coi buchi arriva al blocco: gli agenti, distratti dalla radio, lo credono un pacco. Passa {A}.",
          "Nel buio del blocco l'agente, al telefono, scambia lo scatolone coi buchi per un pacco in consegna: passa {A}."],
        perde: ["Comincia a piovere e lo scatolone di {A} si affloscia come un budino: da lasciare in un fosso."],
        ferito: ["Lo scatolone passa, ma due occhi tra i buchi sono ripresi da una telecamera: ora cercano {A}."],
        male: ["L'agente solleva lo scatolone per vedere cosa contiene: c'è {A} con il bottino. Le manette scattano. ¦ Corriere in ritardo."]
      },
      identikit: {
        ok: ["Il telegiornale mostra uno scatolone con due buchi: nessuno ricorda altro. Nessuno riconosce {A}.",
          "L'identikit è un cartone con due occhi dentro: dove cercare? Nessuno riconosce {A}."],
        perde: ["{A} abbandona lo scatolone in un cassonetto per la carta: la polizia cerca un pacco e trova un riciclo."],
        ferito: ["Un negozio vicino ricorda di aver venduto uno scatolone identico a un cliente di fretta: ora cercano {A}."],
        male: ["La polizia ferma tutti i pacchi sospetti: uno si muove da solo e dentro c'è {A}. ¦ Consegna a domicilio."]
      } },
    "Costume da Dinosauro Gonfiabile": { tag: "r",
      blocco: {
        ok: ["Il dinosauro gonfiabile ondeggia al blocco e gli agenti, ridendo, lo salutano col pollice: {A} si inchina.",
          "Nessuno controlla i documenti di un dinosauro: gli agenti si fanno un video e lasciano passare {A}. ¦ Era una festa."],
        perde: ["{A} passa il blocco, ma una spina in un cespuglio fora il dinosauro: si sgonfia e resta lì, ripiegato."],
        ferito: ["Il dinosauro si sgonfia un attimo davanti alla telecamera e dalla bocca spunta {A}: ora cercano quel volto."],
        male: ["Un agente curioso svita la valvola del dinosauro: pfff, dentro c'è {A}. Manette. ¦ Estinzione."]
      },
      identikit: {
        ok: ["In tv un dinosauro gonfiabile in fuga: ricordano tutti le braccia piccole. Nessuno riconosce {A}.",
          "L'identikit è un T-rex di plastica: la città non ha mai visto la faccia che c'è dentro. Nessuno riconosce {A}."],
        perde: ["Il dinosauro è famoso, quindi {A} lo regala a una festa di compleanno: ora il costume è tra i palloncini."],
        ferito: ["Una foto di un bambino mostra il dinosauro che si ferma a bere: sotto il collo c'è il volto. Ora cercano {A}."],
        male: ["Il commissario cerca il dinosauro alle feste: in una pizzeria trova {A} con la testa sotto il braccio."]
      } },
    "Pigiama Intero con le Orecchie": { tag: "r",
      blocco: {
        ok: ["Un pigiama con le orecchie al blocco: l'agente si intenerisce e lascia passare {A} col cuore in mano. ¦ Dolce sonno.",
          "L'agente pensa a una passeggiata nel sonno e non vuole interromperla: lascia passare {A} senza fare rumore."],
        perde: ["{A} passa il blocco, ma una delle orecchie resta nella portiera e il pigiama si strappa: addio pelouche."],
        ferito: ["L'agente chiede dove abita {A}, che inventa una via esistente davvero: ora la polizia cerca proprio quella."],
        male: ["L'agente fa togliere il cappuccio con le orecchie: sotto c'è un volto sveglio. Manette per {A}. ¦ Sogni d'oro."]
      },
      identikit: {
        ok: ["Il telegiornale mostra un pigiama con le orecchie in fuga: nessuno ricorda altro. Nessuno riconosce {A}.",
          "L'identikit è un orso di peluche che cammina nella notte: nessuno riconosce {A}."],
        perde: ["{A} getta il pigiama con le orecchie in un cestino: il telegiornale ne ha parlato fin troppo."],
        ferito: ["Un vicino ha visto qualcuno entrare in un portone in pigiama: da adesso cercano {A} lì."],
        male: ["La polizia perquisisce una cameretta: sul letto, russando, c'è {A} con il pigiama addosso. ¦ Dolce risveglio."]
      } },
    "Sacchetto del Pane in Testa": { tag: "",
      blocco: {
        ok: ["Con un sacchetto del pane in testa {A} fa uno strano effetto, ma l'agente non vuole guardare e fa passare.",
          "Mollica sul sacchetto e un buon profumo: l'agente chiede dove si compra il pane e scorda {A}."],
        perde: ["{A} passa il blocco, ma il sacchetto si strappa e le briciole attirano tutti i piccioni della via: da buttare."],
        ferito: ["Il sacchetto è trasparente da un lato: la telecamera vede un occhio e un naso e ora cercano {A}."],
        male: ["L'agente chiede di togliere il sacchetto: dentro c'è una faccia, ma non un filone. Le manette scattano su {A}."]
      },
      identikit: {
        ok: ["In tv un sacchetto del pane in testa: il testimone ricorda l'odore di pane caldo. Nessuno riconosce {A}.",
          "L'identikit è un sacchetto bianco con la scritta del fornaio. Nessuno riconosce {A}: cercano una pagnotta."],
        perde: ["Il sacchetto è già inzuppato di sudore: {A} lo butta nella spazzatura e la prova va via con lui."],
        ferito: ["Un fornaio guarda la foto e riconosce il suo sacchetto: ricorda chi l'ha preso e da adesso cercano {A}."],
        male: ["Il commissario va dal fornaio di quartiere: un cliente fa il bis di pane col sacchetto. Sotto c'è {A}. ¦ Pane per la legge."]
      } },
    "Costume da Supereroe Fatto in Casa": { tag: "r",
      blocco: {
        ok: ["Il mantello è una tovaglia, ma l'agente ama i supereroi e saluta {A}: «Gli eroi non si fermano».",
          "Calzamaglia e mantello a un posto di blocco: la polizia pensa a una festa di compleanno e fa passare {A}. ¦ In volo."],
        perde: ["{A} passa il blocco, ma il mantello si impiglia nella portiera e si strappa: l'eroe perde l'identità."],
        ferito: ["La maschera è di cartone e si piega davanti alla telecamera: ora la polizia ha il volto e cerca {A}."],
        male: ["L'agente chiede di vedere i superpoteri: {A} sa solo fare il verso del volo e scattano le manette. ¦ Poteri esauriti."]
      },
      identikit: {
        ok: ["In tv un mantello rosso e una calzamaglia gialla: ricordano il mantello, non la faccia. Nessuno riconosce {A}.",
          "L'identikit è un eroe con la tovaglia: i testimoni descrivono il mantello. Nessuno riconosce {A}."],
        perde: ["{A} lascia il costume fatto in casa in un cassonetto: la sua identità segreta torna a essere ordinaria."],
        ferito: ["Un vicino riconosce in tv la tovaglia della nonna: ora la polizia cerca chi gliel'ha presa, cioè {A}."],
        male: ["Il commissario chiama le sarte: una riconosce la sua tovaglia nel mantello e indica {A}."]
      } },
    "Occhiali da Sole a Forma di Cuore": { tag: "r",
      blocco: {
        ok: ["Gli occhiali a cuore fanno sorridere l'agente, che saluta {A} con «Buon San Valentino».",
          "A un blocco gli occhiali a forma di cuore sono troppo teneri: la polizia lascia passare {A} sorridendo."],
        perde: ["{A} passa il blocco, ma un cuore si rompe sul volante: gli occhiali restano con una lente sola."],
        ferito: ["L'agente fa il verso al cuore e scatta una foto: gli occhiali non coprono la faccia e ora cercano {A}."],
        male: ["L'agente fa togliere gli occhiali: si vedono occhi molto ricercati e il cuore si spezza. Manette per {A}."]
      },
      identikit: {
        ok: ["In tv un paio di occhiali a cuore: i testimoni descrivono solo quelli. Nessuno riconosce {A}.",
          "L'identikit è un cuore rosa con un volto dietro: la città ricorda l'amore. Nessuno riconosce {A}."],
        perde: ["Gli occhiali a cuore sono famosi in tv e {A} li getta in un cestino: il cuore si spezza per sempre."],
        ferito: ["Un negozio di souvenir ricorda l'acquirente degli occhiali a cuore: da adesso cercano {A}."],
        male: ["Il commissario guarda ogni coppia che passeggia: un paio di occhiali a cuore tradisce {A}. ¦ Amore a prima vista."]
      } },
    "Cappello da Cowboy con gli Speroni": { tag: "r",
      blocco: {
        ok: ["Gli speroni tintinnano forte e l'agente guarda i piedi di {A}, non la faccia: «Giri a sinistra, cowboy».",
          "Cappello da cowboy: l'agente chiede dove ha lasciato il cavallo e scorda i documenti di {A}."],
        perde: ["{A} passa il blocco, ma lo sperone si incastra nel tappetino e il cappello vola via: da lasciare."],
        ferito: ["Gli speroni tintinnano nel silenzio e gli agenti si girano tutti: ora la polizia ha un'immagine e cerca {A}."],
        male: ["Il tintinnio degli speroni anticipa {A} di cento metri: l'agente è già pronto con le manette. ¦ Il West finisce qui."]
      },
      identikit: {
        ok: ["In tv un cappello da cowboy e due speroni: i testimoni ricordano il tintinnio. Nessuno riconosce {A}.",
          "L'identikit è un cowboy senza cavallo: la città cerca un cavaliere. Nessuno riconosce {A}."],
        perde: ["Gli speroni hanno un suono unico in città: {A} li getta in un fiume e il cappello con loro."],
        ferito: ["Un negoziante ha sentito tintinnare gli speroni e ha visto la faccia: ora cercano {A}."],
        male: ["Il commissario ascolta il tintinnio di tutta la città: segue il suono e trova {A} in un bar con il cappello. ¦ Duello perso."]
      } },
    "Vestito da Clown con le Scarpe Giganti": { tag: "r",
      blocco: {
        ok: ["{A} inciampa nelle scarpe giganti davanti all'agente: tra le risate e gli applausi, via libera.",
          "L'agente è terrorizzato dai clown e fa passare {A} il prima possibile senza guardare. ¦ Mai fidarsi."],
        perde: ["{A} passa il blocco, ma una scarpa gigante resta nel sottopasso: il costume zoppica e va lasciato."],
        ferito: ["Il trucco da clown si sbava per un attimo con la pioggia: la telecamera vede la faccia vera e ora cercano {A}."],
        male: ["L'agente chiede un palloncino a forma di cane: {A} non sa farlo, l'illusione svanisce e scattano le manette."]
      },
      identikit: {
        ok: ["In tv un clown con scarpe giganti: ricordano tutti il naso rosso. Nessuno riconosce {A}.",
          "L'identikit è un clown qualunque: ne passano cento per ogni festa. Nessuno riconosce {A}."],
        perde: ["Il clown è famoso in tv e {A} lascia le scarpe giganti in un circo vuoto: addio al costume."],
        ferito: ["Un bambino ha fotografato il clown che si asciuga il trucco con un fazzoletto: ora cercano {A}."],
        male: ["La polizia ferma ogni clown della città: uno non sa fare nemmeno un trucco con le carte. È {A}. ¦ Spettacolo finito."]
      } },
    "Maschera di Carnevale con le Piume": { tag: "r",
      blocco: {
        ok: ["Maschera, piume e un inchino veneziano: l'agente pensa a una festa e lascia passare {A} con un «divertitevi».",
          "L'agente guarda le piume, non la faccia di {A}: il blocco finisce in un applauso."],
        perde: ["{A} passa il blocco, ma una raffica porta via le piume e la maschera resta sul parabrezza dell'agente."],
        ferito: ["La maschera scivola un attimo davanti a una telecamera: ora cercano proprio il volto di {A}."],
        male: ["L'agente alza la maschera e trova una faccia ricercata. Carnevale finito, manette per {A}."]
      },
      identikit: {
        ok: ["Il telegiornale mostra una maschera con le piume: ogni festa ne ha mille. Nessuno riconosce {A}.",
          "L'identikit è un ventaglio di piume in fuga. Nessuno riconosce {A}: è tempo di Carnevale."],
        perde: ["{A} lascia la maschera in un guardaroba di teatro: tra costumi e piume, nessuno la rivedrà."],
        ferito: ["Un fotografo di Carnevale ha una foto della maschera che si toglie: da adesso cercano {A}."],
        male: ["La polizia ferma ogni maschera sospetta: una scivola e lascia a nudo la faccia di {A}. ¦ Il ballo è finito."]
      } },
    "Costume da Albero di Natale": { tag: "r",
      blocco: {
        ok: ["Un albero di Natale cammina fino al blocco e l'agente lo saluta con gli auguri: {A} ringrazia sfavillando.",
          "L'agente ha l'albero a casa e sorride: lascia passare {A} e chiede se le luci sono a basso consumo. ¦ Natale arrivato."],
        perde: ["{A} passa il blocco, ma le lucine si staccano e il costume resta senza stella: da buttare."],
        ferito: ["Le luci lampeggiano sopra il volto e la telecamera lo riprende in dieci pose: ora cercano {A}."],
        male: ["L'agente perquisisce l'albero: sotto le palline c'è il bottino. Manette per {A}."]
      },
      identikit: {
        ok: ["Il telegiornale mostra un albero di Natale in fuga: tutta la città ricorda le luci. Nessuno riconosce {A}.",
          "L'identikit è un abete decorato: nessuno cerca l'abete in agosto. Nessuno riconosce {A}."],
        perde: ["Il costume da albero è già troppo famoso: {A} lo lascia in una piazza con le decorazioni accese."],
        ferito: ["Un vigile ha visto l'albero che si toglie la stella per respirare: ora cercano {A}."],
        male: ["La polizia perquisisce i mercatini di Natale: l'albero più alto sbuffa troppo e dentro c'è {A}. ¦ Albero addio."]
      } },
    "Tutù Rosa da Ballerina": { tag: "r",
      blocco: {
        ok: ["{A} fa una piroetta davanti all'agente, che applaude: nessuno ferma chi è in ritardo per il saggio. ¦ Bis, bis!",
          "Il tutù rosa e la grazia di un cigno: la polizia scorta {A} fino al teatro, per non rovinare l'esibizione."],
        perde: ["{A} passa il blocco, ma il tutù si impiglia in una portiera e si strappa a metà: addio spettacolo."],
        ferito: ["La piroetta riesce, ma una telecamera riprende la faccia nel giro: ora la polizia cerca {A}."],
        male: ["L'agente chiede un passo di danza e {A} fa un «giro» da cavallo: le manette scattano. ¦ Ultimo applauso."]
      },
      identikit: {
        ok: ["Il telegiornale mostra un tutù rosa in fuga: nessuno ricorda altro. Nessuno riconosce {A}.",
          "L'identikit è una ballerina che gira: troppo veloce per ricordare un volto. Nessuno riconosce {A}."],
        perde: ["{A} lascia il tutù rosa su una sbarra di una scuola di danza: tra mille altri, non lo troveranno."],
        ferito: ["Una maestra di danza guarda la foto e dice che quella piroetta non è sua: da adesso cercano {A}."],
        male: ["Il commissario cerca nelle scuole di danza: un passo sbagliato tradisce {A} tra le allieve."]
      } },
    "Parrucca Arcobaleno Fosforescente": { tag: "r",
      blocco: {
        ok: ["La parrucca arcobaleno illumina il blocco come una discoteca: l'agente guarda i colori e lascia passare {A}.",
          "L'agente pensa a un corteo di festa: i colori fanno il resto e la polizia lascia passare {A}. ¦ Luci a cadenza."],
        perde: ["{A} passa il blocco, ma la parrucca prende un po' d'acqua dalla pioggia e perde i colori: da buttare."],
        ferito: ["La parrucca fosforescente accende l'obiettivo della telecamera: la faccia sotto è nitida e ora cercano {A}."],
        male: ["Di notte la parrucca brilla come un faro: la volante la vede a un chilometro e ferma {A} con una luce blu."]
      },
      identikit: {
        ok: ["In tv una chioma arcobaleno: si ricorda il colore, non il volto. Nessuno riconosce {A}.",
          "L'identikit è un arcobaleno che cammina: la polizia cerca capelli normali. Nessuno riconosce {A}."],
        perde: ["{A} getta la parrucca fosforescente in un cassonetto: il telegiornale l'ha fatta troppo nota."],
        ferito: ["Un negozio di scherzi ha riconosciuto la parrucca fosforescente e ha dato la descrizione: ora cercano {A}."],
        male: ["La polizia ferma ogni chioma fosforescente: in una discoteca vuota balla {A}. ¦ La musica è finita."]
      } },
    "Barba di Schiuma da Barba": { tag: "",
      blocco: {
        ok: ["{A} dice di aver interrotto la rasatura per un'emergenza e l'agente non vuole imbarazzare nessuno: via libera. ¦ Con delicatezza.",
          "La schiuma nasconde il volto: l'agente guarda la barba e fa cenno di passare a {A} per non sporcarsi."],
        perde: ["{A} passa il blocco, ma la schiuma si scioglie col caldo in due minuti: addio barba."],
        ferito: ["La schiuma cola e lascia scoperto un angolo del volto davanti alla telecamera: ora cercano {A}."],
        male: ["L'agente chiede di finire la rasatura e {A} non ha il rasoio: un ciuffo di schiuma cade e scattano le manette."]
      },
      identikit: {
        ok: ["Il telegiornale mostra una persona con la schiuma sulle guance: nessuno ricorda altro. Nessuno riconosce {A}.",
          "L'identikit è una nuvola di schiuma: i testimoni la descrivono come «bianca e soffice». Nessuno riconosce {A}."],
        perde: ["La barba di schiuma è già un ricordo: {A} si lava il volto e il telegiornale resta senza prove."],
        ferito: ["Il barbiere sotto casa ricorda un cliente con la schiuma dal sapore di menta: da adesso cercano {A}."],
        male: ["Il commissario controlla tutti i barbieri: uno ha la schiuma in faccia e nessun rasoio. Manette per {A}."]
      } },
    "Elmo da Vichingo con le Corna": { tag: "r",
      blocco: {
        ok: ["L'agente vede due corna enormi e non osa chiedere niente: {A} passa con un cenno di saluto.",
          "Un elmo da vichingo e uno sguardo fiero: la polizia pensa a un appassionato di storia e lascia passare {A}. ¦ Odino approva."],
        perde: ["{A} passa il blocco, ma un corno si incastra in un cartello stradale e si spezza: l'elmo resta lì."],
        ferito: ["Le corna sfiorano una telecamera e fanno cadere l'elmo: la faccia è ripresa in HD e ora cercano {A}."],
        male: ["L'agente sposta un corno e l'elmo gli resta in mano: sotto c'è una faccia ricercata. Manette per {A}."]
      },
      identikit: {
        ok: ["Il telegiornale mostra un elmo con due corna: tutti ricordano il corno. Nessuno riconosce {A}.",
          "L'identikit è un vichingo in strada: mezza città ha un cugino così a Carnevale. Nessuno riconosce {A}."],
        perde: ["L'elmo con le corna è famoso: {A} lo getta in un fiume come fanno i vichinghi con i tesori."],
        ferito: ["Un negoziante di souvenir ricorda l'acquirente dell'elmo: da adesso cercano {A}."],
        male: ["La polizia ferma ogni vichingo di Carnevale: uno non sa nemmeno il nome di Odino. È {A}. ¦ Valhalla negata."]
      } },

    // ---------------- 🚗 LA FUGA ----------------
    "Elicottero Nero": { tag: "r",
      inseguimento: {
        ok: ["L'elicottero sorvola i tetti a luci spente: la volante cerca da terra e perde {A} tra i palazzi. ¦ Il rumore però si sente.",
          "L'elicottero si alza dietro un palazzo mentre la volante gira l'angolo: {A} è già in aria."],
        perde: ["L'elicottero finisce il carburante sopra un campo: {A} atterra morbido e lo abbandona lì. Si torna a piedi."],
        ferito: ["Una turista filma l'elicottero che decolla: nel video si vede benissimo la faccia di {A}. ¦ Gran bel primo piano."],
        male: ["L'elicottero atterra sul tetto sbagliato: è quello della questura. Il commissario aspetta {A} con le manette."]
      } },
    "Furgone Blindato": { tag: "p",
      inseguimento: {
        ok: ["Il furgone blindato si accoda a una colonna di camion: la volante ne ferma uno a caso e {A} esce dalla città.",
          "{A} imbocca la strada dei portavalori veri: la volante vede un furgone blindato come gli altri e non sospetta."],
        perde: ["Il furgone blindato pesa troppo per il ponte vecchio e resta incastrato: {A} scappa a piedi."],
        ferito: ["La volante fotografa la targa del furgone blindato mentre {A} svolta: ora sanno a chi è intestato."],
        male: ["Il furgone blindato si incastra nella stradina: la volante gli si ferma davanti e scattano le manette per {A}."]
      } },
    "Auto Sportiva Truccata": { tag: "r",
      inseguimento: {
        ok: ["L'auto sportiva ruggisce e la volante rinuncia dopo tre incroci: {A} ha già svoltato. ¦ Il rombo si sente fino al mare.",
          "{A} lancia l'auto sportiva in una galleria con tre uscite e prende la meno ovvia: la volante è spiazzata."],
        perde: ["Il motore truccato dell'auto sportiva fuma e muore: {A} la molla in una rimessa e va a piedi."],
        ferito: ["Un autovelox fotografa l'auto sportiva: nella foto la faccia di {A} è perfetta. ¦ Sorriso incluso."],
        male: ["L'auto sportiva è velocissima, ma la strada finisce in un cantiere: la volante aspetta con le manette per {A}."]
      } },
    "Jet Privato": { tag: "r",
      inseguimento: {
        ok: ["Il jet privato decolla da una pista d'aeroclub mentre {A} sventola la mano al finestrino. ¦ Colazione servita in quota.",
          "La volante arriva ai cancelli dell'hangar, ma il jet è già in pista con {A} a bordo."],
        perde: ["Il jet privato resta senza carburante sopra un campo: {A} atterra e prosegue in autostop."],
        ferito: ["Il jet decolla, ma sul modulo di partenza c'è scritto il nome di {A}. ¦ Aveva lasciato anche il telefono."],
        male: ["Il commissario avvisa la torre di controllo: il jet è fermo prima del decollo e scattano le manette per {A}."]
      } },
    "Motoscafo Turbo": { tag: "r",
      inseguimento: {
        ok: ["Il motoscafo salta le onde del porto: la volante resta sul molo e nessuna strada porta dove va {A}.",
          "{A} spegne i motori del motoscafo nella nebbia e scivola tra le barche: la sirena passa oltre."],
        perde: ["Il motoscafo turbo si incaglia su un banco di sabbia: {A} lo lascia e torna a riva con dei pescatori."],
        ferito: ["Un pescatore sul molo ricorda bene chi c'era al timone del motoscafo: da adesso cercano {A}."],
        male: ["La capitaneria sbarra il porto con una barca di traverso: il motoscafo si ferma e scattano le manette per {A}."]
      } },
    "Moto da Cross Truccata": { tag: "r",
      inseguimento: {
        ok: ["La moto da cross sale sui prati dove la volante non può entrare: la sirena si perde e {A} se ne va.",
          "{A} taglia un campo di girasoli con la moto da cross: la volante gira per le strade e non trova nessuno."],
        perde: ["La moto da cross si pianta nel fango fino al manubrio: {A} la lascia lì e va a piedi."],
        ferito: ["Il drone della polizia ritrae la moto da cross su un sentiero: il casco è slacciato e si riconosce {A}."],
        male: ["La moto da cross entra in un sentiero senza uscita: in fondo la volante aspetta e per {A} scattano le manette."]
      } },
    "SUV Blindato": { tag: "p",
      inseguimento: {
        ok: ["Il SUV blindato è pesante, ma la volante resta bloccata dietro un autobus in fermata e {A} esce dalla città.",
          "{A} infila il SUV blindato nel garage di un palazzo e abbassa la serranda: la volante tira dritto."],
        perde: ["Il SUV blindato si impunta in un vicolo troppo stretto: {A} lo abbandona e va a piedi."],
        ferito: ["Il SUV blindato ha i vetri scuri, ma al distributore la telecamera riprende {A} che paga. ¦ In contanti, almeno."],
        male: ["Il SUV blindato resta senza benzina davanti alla questura: il commissario apre la portiera e ammanetta {A}."]
      } },
    "Treno Proiettile": { tag: "r",
      inseguimento: {
        ok: ["Il treno superveloce parte prima che la volante arrivi in stazione: {A} sventola la mano al finestrino.",
          "{A} sale sull'ultima carrozza del treno superveloce: la volante controlla le strade e nessuno guarda i binari."],
        perde: ["Il treno superveloce si ferma per un guasto in campagna: {A} scende, lo abbandona e continua a piedi."],
        ferito: ["Sul treno superveloce il biglietto è nominativo: il controllore lo registra e ora cercano {A}. ¦ Prenotato con sconto."],
        male: ["Il treno superveloce arriva puntualissimo al binario dove aspetta la polizia: per {A} scattano le manette."]
      } },
    "Auto da Rally": { tag: "r",
      inseguimento: {
        ok: ["L'auto da rally prende una stradina di campagna: la volante si ferma al dosso, {A} è già oltre la collina.",
          "{A} derapa sulla ghiaia con l'auto da rally: la volante, che non è fatta per quelle strade, guarda la polvere."],
        perde: ["L'auto da rally scivola in un fosso pieno di fango e non ne esce più: {A} se ne va a piedi."],
        ferito: ["Sulla portiera dell'auto da rally c'è ancora l'adesivo del campionato: porta dritto alla squadra e a {A}."],
        male: ["L'auto da rally prende la scorciatoia giusta, ma un camion sbarra la strada: scattano le manette per {A}."]
      } },
    "Limousine Blindata": { tag: "p",
      inseguimento: {
        ok: ["La polizia vede la limousine blindata e saluta: tutti pensano a un ministro, {A} ricambia con un cenno.",
          "La limousine blindata occupa due corsie in curva: la volante non sorpassa e {A} arriva al porto."],
        perde: ["La limousine blindata resta incastrata nella galleria stretta: {A} esce da una portiera e scappa a piedi."],
        ferito: ["Il portiere dell'hotel ricorda la limousine blindata all'ingresso e il volto di {A} al finestrino."],
        male: ["La limousine blindata si ferma al semaforo davanti alla questura: il commissario bussa e ammanetta {A}."]
      } },
    "Volante della Polizia Rubata": { tag: "",
      inseguimento: {
        ok: ["La volante rubata si mette in coda con le altre: nessuno guarda chi guida e {A} esce dal blocco. ¦ Con tanto di lampeggiante.",
          "{A} accende il lampeggiante della volante rubata e tutti si spostano: la strada si apre da sola."],
        perde: ["La radio della volante rubata chiama in codice e nessuno risponde: {A} la lascia in un parcheggio."],
        ferito: ["La volante rubata ha il localizzatore acceso: la polizia sa dove è passata e ora cerca {A}."],
        male: ["La centrale chiama la volante rubata e nessuno sa il nome in codice: i colleghi arrivano e ammanettano {A}."]
      } },
    "Idrovolante": { tag: "r",
      inseguimento: {
        ok: ["L'idrovolante si alza dalla laguna: la volante resta sulla riva e {A} sventola la mano al finestrino.",
          "Nessuna strada porta in mezzo al lago: {A} ammara con l'idrovolante vicino a un molo privato."],
        perde: ["L'idrovolante si adagia in una baia deserta dopo una raffica: {A} lo lascia lì e torna a riva con un gommone."],
        ferito: ["Il guardiano del porto lacustre ha visto l'idrovolante ammarare e ricorda chi c'era a bordo: ora cercano {A}."],
        male: ["L'idrovolante ammara nel porticciolo dove la guardia costiera fa colazione: tazze in mano, manette per {A}."]
      } },
    "Auto Elettrica Silenziosa": { tag: "s",
      inseguimento: {
        ok: ["L'auto elettrica scivola nella notte senza rumore: la volante passa accanto e non nota {A}. ¦ Nemmeno il cane.",
          "{A} spegne le luci dell'auto elettrica e svolta in una via laterale: la sirena si allontana nel silenzio."],
        perde: ["La batteria dell'auto elettrica si scarica in cima a una salita senza colonnine: {A} la lascia e va a piedi."],
        ferito: ["L'auto elettrica è silenziosa, ma l'applicazione sul telefono di {A} registra ogni percorso."],
        male: ["L'auto elettrica è così silenziosa che {A} non sente la volante accostarsi: al semaforo scattano le manette."]
      } },
    "Berlina con Targa Diplomatica": { tag: "",
      inseguimento: {
        ok: ["La volante legge la targa diplomatica e rallenta: nessuno vuole guai internazionali. {A} passa sorridendo.",
          "Al blocco la berlina diplomatica ha la precedenza: i poliziotti si mettono sull'attenti e {A} se ne va."],
        perde: ["Dall'ambasciata dicono che la targa è falsa: {A} deve abbandonare la berlina e continuare a piedi."],
        ferito: ["Il vigile controlla la targa diplomatica e non trova nessun ambasciatore con quel numero: ora cercano {A}."],
        male: ["La berlina si accosta davanti al vero ambasciatore, che chiama la polizia: manette per {A}."]
      } },
    "Sottomarino Privato": { tag: "ps",
      inseguimento: {
        ok: ["Il sottomarino scende sotto il molo e la volante guarda l'acqua piatta: di {A} c'è una sola bolla.",
          "Il sottomarino risale tra due pescherecci a mezzo miglio dal porto: la sirena è lontana e {A} è al sicuro."],
        perde: ["Il sottomarino privato si incaglia sul fondale: {A} lo abbandona e risale con il battello di salvataggio."],
        ferito: ["Il periscopio del sottomarino spunta davanti a un bagnante con la macchina fotografica: nella foto c'è {A}."],
        male: ["Il sottomarino risale sotto la motovedetta della finanza: il portello si apre e scattano le manette per {A}."]
      } },
    "Monoposto da Corsa": { tag: "r",
      inseguimento: {
        ok: ["La monoposto passa sotto il blocco prima che la volante abbassi la sbarra: {A} è già fuori città.",
          "{A} guida la monoposto tra le auto in coda come tra paletti: la volante resta bloccata dietro."],
        perde: ["La monoposto è fatta per l'asfalto liscio: il primo tombino la ferma e {A} la abbandona in strada."],
        ferito: ["Una telecamera sul rettilineo riprende la monoposto e il casco di {A}: troppo riconoscibile."],
        male: ["La monoposto non ha la retromarcia: {A} entra in un vicolo cieco e la volante arriva con le manette."]
      } },
    "Zaino a Reazione": { tag: "r",
      inseguimento: {
        ok: ["Lo zaino a reazione sbuffa e porta {A} sopra i tetti: la volante frena in strada e non sa dove guardare.",
          "{A} sorvola un tetto con lo zaino a reazione e atterra dietro un camion: la sirena passa sotto."],
        perde: ["Lo zaino a reazione finisce il carburante sopra un prato: {A} atterra morbido e lo lascia lì. ¦ Non si porta in treno."],
        ferito: ["Il getto dello zaino a reazione finisce nei video di tutto il quartiere: in uno si vede bene {A}."],
        male: ["Lo zaino a reazione porta {A} sul balcone del commissario che beve il caffè: manette con la tazzina."]
      } },
    "Deltaplano a Motore": { tag: "r",
      inseguimento: {
        ok: ["Il deltaplano a motore plana sopra la tangenziale e la volante resta nel traffico: {A} atterra in un campo.",
          "{A} sale con il deltaplano a motore dalla collina e punta dritto al sole: la volante non vede niente."],
        perde: ["Una raffica strappa la vela del deltaplano a motore: {A} scende piano su un prato e lo abbandona."],
        ferito: ["Un escursionista fotografa il deltaplano a motore con il teleobiettivo: nell'immagine c'è il profilo di {A}."],
        male: ["Il deltaplano a motore atterra nel campo dove si allena la polizia a cavallo: manette per {A}."]
      } },
    "Hovercraft": { tag: "r",
      inseguimento: {
        ok: ["L'hovercraft attraversa la palude dove non arrivano né strade né volanti: {A} esce dall'altra parte.",
          "{A} fa scivolare l'hovercraft sul fiume a pelo d'acqua mentre la sirena si perde nel rumore del motore."],
        perde: ["L'hovercraft si sgonfia sulla riva con un lungo sospiro: {A} lo lascia lì e continua a piedi."],
        ferito: ["Il vento dell'hovercraft scompiglia un fotografo che inquadrava il tramonto: nella foto c'è {A}."],
        male: ["L'hovercraft esce dalla palude nel parcheggio della questura: il commissario applaude e ammanetta {A}."]
      } },
    "Moto da Gran Premio": { tag: "r",
      inseguimento: {
        ok: ["La moto da gran premio è troppo veloce per la volante: al terzo semaforo il traffico si richiude dietro {A}.",
          "{A} infila la moto da gran premio tra due camion: la volante non entra nel varco e perde la corsa."],
        perde: ["La moto da gran premio ha le gomme lisce sulla strada bagnata: {A} la ferma in un parcheggio e la abbandona."],
        ferito: ["Il rombo della moto da gran premio fa affacciare tutto il quartiere: dieci testimoni descrivono {A}."],
        male: ["La moto da gran premio finisce il carburante dove la volante fa il pieno: per {A} le manette sono gratis."]
      } },
    "Treno Merci Fuori Orario": { tag: "p",
      inseguimento: {
        ok: ["La polizia controlla le stazioni, ma il treno merci non è su nessun tabellone: {A} passa il confine.",
          "La volante supera sulla strada il treno merci che attraversa la campagna, senza sapere che {A} è dentro."],
        perde: ["Il treno merci fuori orario viene dirottato su un binario di servizio: {A} scende e continua a piedi."],
        ferito: ["Il capostazione vede passare il treno merci fuori orario con un volto al finestrino: ora cercano {A}."],
        male: ["Il treno merci si ferma davanti alla stazione della polizia ferroviaria: per {A} il capolinea ha le manette."]
      } },
    "Galleria Scavata Fino al Porto": { tag: "s",
      inseguimento: {
        ok: ["{A} percorre la galleria fino al porto con la torcia: quando esce, la volante è ancora davanti alla banca.",
          "Un vecchio condotto, una scala, ed ecco il porto: {A} sbuca dalla galleria e si mescola con i turisti."],
        perde: ["La galleria scavata fino al porto si allaga e va chiusa per sempre: {A} esce sulla banchina a piedi."],
        ferito: ["In fondo alla galleria c'è un lucchetto con la maniglia: {A} ci lascia l'impronta. ¦ Da oggi c'è una scheda."],
        male: ["La galleria sbuca nell'ufficio della capitaneria di porto: il comandante offre un caffè e le manette a {A}."]
      } },
    "Utilitaria Rubata": { tag: "s",
      inseguimento: {
        ok: ["L'utilitaria rubata è la più comune del mondo: la volante ne incrocia dieci uguali e nessuno nota {A}.",
          "{A} guida l'utilitaria rubata a trenta all'ora con il gomito fuori. ¦ Come chi va al mercato."],
        perde: ["Il proprietario vero denuncia online il furto dell'utilitaria: {A} la molla in un parcheggio e va a piedi."],
        ferito: ["Il benzinaio ricorda chi ha pagato il pieno dell'utilitaria rubata con la propria carta: ora cercano {A}."],
        male: ["L'utilitaria rubata si spegne davanti alla caserma: i poliziotti escono col caffè e ammanettano {A}."]
      } },
    "Taxi col Motore Truccato": { tag: "r",
      inseguimento: {
        ok: ["Il taxi truccato ha la luce «libero» accesa: la volante lo ignora come ogni altro e {A} passa il blocco.",
          "Il taxi col motore truccato brucia il giallo: la volante frena e {A} svolta in una via piena di altri taxi."],
        perde: ["Il motore truccato del taxi fuma e si spegne: {A} lascia il mezzo sul ciglio e prende un autobus vero."],
        ferito: ["La telecamera interna del taxi, che nessuno aveva pensato di spegnere, riprende il viso di {A}."],
        male: ["Un cliente alza il braccio per fermare il taxi truccato: è un agente in borghese e porta {A} in questura."]
      } },
    "Scooter Scassato": { tag: "r",
      inseguimento: {
        ok: ["Lo scooter scassato scoppietta come un fattorino in ritardo: la volante lo ignora e {A} esce dalla città.",
          "{A} sfila lo scooter scassato tra le auto in coda e la volante, bloccata, vede solo i fanalini."],
        perde: ["Lo scooter scassato resta senza benzina in piazza: {A} lo lascia sul cavalletto e si confonde tra la gente."],
        ferito: ["Dallo scooter scassato cade un pezzo con il numero di telaio: la polizia risale a {A}."],
        male: ["Lo scooter scassato si pianta davanti alla volante in sosta: gli agenti aiutano a spingere e ammanettano {A}. ¦ Gentili, almeno."]
      } },
    "Bicicletta da Corsa": { tag: "s",
      inseguimento: {
        ok: ["La bicicletta da corsa fila nei vicoli dove le auto non entrano: la volante si perde e {A} esce dal paese.",
          "{A} si mischia a un gruppo di ciclisti: la volante cerca una fuga e vede venti maglie uguali."],
        perde: ["La catena della bicicletta da corsa salta in salita e non torna più: {A} la molla a un cancello e va a piedi."],
        ferito: ["Un ciclista amatore fotografa la bicicletta da corsa e la faccia di {A}, che aveva tolto il casco."],
        male: ["La bicicletta da corsa è veloce, ma il blocco è al traguardo: i poliziotti applaudono e ammanettano {A}."]
      } },
    "Furgone del Pane": { tag: "p",
      inseguimento: {
        ok: ["Il furgone del pane è atteso ovunque e la volante lo lascia passare: {A} regala una pagnotta ai poliziotti.",
          "All'alba il furgone del pane non desta sospetti: la volante saluta e {A} esce dalla città."],
        perde: ["Il furgone del pane resta senza gasolio davanti a un forno: {A} lo lascia lì e prosegue con una pagnotta."],
        ferito: ["Il fornaio vero denuncia il furto del furgone e descrive {A} nei dettagli: la polizia ora ha un identikit."],
        male: ["La volante segue il profumo di pane caldo fino al furgone: per {A} scattano le manette e un buongiorno."]
      } },
    "Monopattino Elettrico": { tag: "s",
      inseguimento: {
        ok: ["Il monopattino elettrico scivola sul marciapiede dove la volante non può andare: {A} svanisce dietro l'angolo.",
          "{A} piega il monopattino elettrico e lo infila sotto il braccio: la volante vede solo chi passeggia."],
        perde: ["Il noleggio blocca a distanza il monopattino elettrico: {A} lo lascia sul marciapiede e prosegue a piedi."],
        ferito: ["Il monopattino elettrico a noleggio registra il tragitto: la polizia ora ha il nome dell'utente, {A}."],
        male: ["Il monopattino elettrico sfila davanti a due vigili in bici: al semaforo scattano le manette per {A}."]
      } },
    "Camioncino dei Traslochi": { tag: "p",
      inseguimento: {
        ok: ["Il camioncino dei traslochi sembra uno dei tanti del sabato: la volante lo sorpassa e {A} esce dalla città.",
          "{A} ferma il camioncino dei traslochi a un portone e scarica scatoloni: la volante passa senza fermarsi."],
        perde: ["Il camioncino dei traslochi non entra nel sottopasso: {A} lo lascia lì e va a piedi tra gli scatoloni."],
        ferito: ["Sulla fiancata del camioncino dei traslochi c'è il nome della ditta di {A}: la polizia sa dove andare."],
        male: ["Il camioncino dei traslochi è troppo largo per la corsia: la volante lo blocca e scattano le manette per {A}."]
      } },
    "Golf Cart": { tag: "p",
      inseguimento: {
        ok: ["Il golf cart attraversa il campo da golf dove la volante non può entrare: {A} esce dal cancello sul retro.",
          "{A} guida il golf cart tra i giocatori in visiera: la volante cerca una fuga e trova solo persone in polo."],
        perde: ["Il golf cart resta senza batteria in mezzo al green: {A} lo lascia vicino a una buca e cerca un'altra strada."],
        ferito: ["Il custode del campo da golf ha visto il golf cart sfrecciare sul prato e ricorda bene {A}."],
        male: ["Il golf cart va a venti all'ora: la volante lo raggiunge con una passeggiata e ammanetta {A}. ¦ Sul green."]
      } },
    "Station Wagon di Famiglia": { tag: "s",
      inseguimento: {
        ok: ["La station wagon di famiglia ha un seggiolino e un peluche: nessuna volante ferma una gita e {A} passa.",
          "{A} canta alla radio nella station wagon piena di borse: al blocco i poliziotti sorridono e lasciano passare."],
        perde: ["Una vicina riconosce la station wagon, che è di un'altra famiglia: {A} la abbandona prima di dover spiegare."],
        ferito: ["Il biglietto del parcheggio nella station wagon ha l'orario d'uscita: la telecamera ha ripreso {A}."],
        male: ["Al blocco aprono il bagagliaio: sotto la borsa da spiaggia c'è il bottino. Manette per {A}."]
      } },
    "Trattore Agricolo": { tag: "pr",
      inseguimento: {
        ok: ["Il trattore agricolo va a venti all'ora, ma sui sentieri la volante non lo segue: {A} se ne va tra i filari.",
          "Un trattore sulla provinciale è un tappo lungo un chilometro: la volante resta dietro, {A} gira in un campo."],
        perde: ["Il trattore agricolo affonda nel fango fino ai fari: {A} lo abbandona e finisce a piedi la corsa."],
        ferito: ["Un contadino vede il trattore nel campo sbagliato e fa un identikit preciso di {A}."],
        male: ["Il trattore agricolo ci mette un'ora a entrare nel vicolo: la volante beve un caffè e ammanetta {A}."]
      } },
    "Roulotte": { tag: "p",
      inseguimento: {
        ok: ["La roulotte attaccata al gancio sembra una vacanza: la volante la lascia passare e {A} arriva al mare.",
          "{A} parcheggia la roulotte in un campeggio di roulotte uguali: la volante le controlla tutte, tranne questa."],
        perde: ["Il gancio della roulotte cede in curva e la roulotte resta in un prato: {A} prosegue senza."],
        ferito: ["Sulla roulotte c'è l'adesivo del campeggio con la prenotazione a nome di {A}: la polizia trova il registro."],
        male: ["La roulotte si blocca in un ponte stretto con la volante dietro: tutti scendono e le manette scattano per {A}."]
      } },
    "Motocarro a Tre Ruote": { tag: "r",
      inseguimento: {
        ok: ["Il motocarro tossisce tra i vicoli stretti: la volante, troppo larga, non passa e {A} esce dal paese.",
          "{A} carica casse di pomodori sul motocarro: la volante vede solo un carico di frutta e fa cenno di andare."],
        perde: ["Il motocarro perde una ruota su tre in una buca: {A} lo abbandona e va a piedi."],
        ferito: ["Il rumore del motocarro sveglia tutto il condominio: dalle finestre dieci testimoni descrivono {A}."],
        male: ["Il motocarro si ferma sulle strisce davanti a due poliziotti che aspettano di attraversare: manette per {A}."]
      } },
    "Auto Ibrida": { tag: "s",
      inseguimento: {
        ok: ["L'auto ibrida passa dal benzina all'elettrico senza un rumore: la volante non sente niente e {A} svolta.",
          "{A} sceglie il silenzio elettrico dell'auto ibrida nei vicoli: la sirena si allontana e nessuno si gira."],
        perde: ["Il cruscotto dell'auto ibrida si riempie di segnali e la chiave non gira più: {A} la abbandona."],
        ferito: ["L'auto ibrida tiene lo storico dei percorsi nel navigatore: la polizia lo legge e ora cerca {A}."],
        male: ["L'auto ibrida è così silenziosa che {A} non nota la volante che affianca: al semaforo scattano le manette."]
      } },
    "Minibus Turistico": { tag: "p",
      inseguimento: {
        ok: ["Il minibus turistico passa con la guida che racconta la piazza: la volante si accoda e {A} esce dal centro.",
          "{A} guida il minibus pieno di visitatori con il cappello: la polizia cerca una fuga e vede trenta turisti."],
        perde: ["Il minibus turistico resta in panne in cima al belvedere: {A} lo abbandona e scende a piedi tra i turisti."],
        ferito: ["Il cartellino del minibus turistico porta il nome di {A} in lettere grandi: la polizia ha già l'indirizzo."],
        male: ["Il minibus turistico si ferma davanti alla questura per la visita: la guida elenca i ricercati, c'è {A}."]
      } },
    "Skateboard Elettrico": { tag: "s",
      inseguimento: {
        ok: ["Lo skateboard elettrico sfreccia nei sottopassi: la volante non scende le scale e {A} esce dall'altra parte.",
          "{A} scivola con lo skateboard tra i ragazzi del parco: la volante cerca una fuga e vede ragazzini."],
        perde: ["Lo skateboard elettrico si spacca con una ruota nel tombino: {A} lo lascia lì e prosegue a piedi."],
        ferito: ["Un ragazzo del parco filma lo skateboard elettrico per un video: nello sfondo si riconosce bene {A}."],
        male: ["Lo skateboard elettrico non sale i gradini: davanti a una scalinata la volante blocca e ammanetta {A}."]
      } },
    "Auto d'Epoca": { tag: "r",
      inseguimento: {
        ok: ["L'auto d'epoca si infila in un raduno di auto storiche: la volante cerca una sportiva moderna e {A} se ne va. ¦ Con la capote aperta.",
          "{A} si unisce a un corteo di nozze con l'auto d'epoca: la volante lascia passare tutti e fa gli auguri."],
        perde: ["L'auto d'epoca si pianta con il motore fumante dopo due chilometri: {A} la lascia in un garage e va a piedi."],
        ferito: ["Un collezionista riconosce l'auto d'epoca e scatta venti foto ravvicinate: nell'obiettivo c'è anche {A}."],
        male: ["L'auto d'epoca ha un solo faro e la volante lo nota subito: un controllo e finisce per ammanettare {A}."]
      } },
    "Carretto dei Gelati": { tag: "r",
      inseguimento: {
        ok: ["Il carretto dei gelati suona la musichetta e la volante pensa a un banale ambulante: {A} se ne va.",
          "Una fila di bambini circonda il carretto dei gelati: la volante deve aspettare e {A} serve ancora tre coni."],
        perde: ["Il ghiaccio del carretto dei gelati si scioglie e il mezzo non serve più: {A} lo abbandona e va a piedi."],
        ferito: ["Il gelataio vero riconosce il suo carretto e descrive {A} nei dettagli. ¦ Prima testimonianza al gusto di fragola."],
        male: ["La musichetta del carretto dei gelati si sente a un chilometro: la volante la segue e ammanetta {A}."]
      } },
    "Quad Fuoristrada": { tag: "r",
      inseguimento: {
        ok: ["Il quad fuoristrada sale sul sentiero dove la volante non arriva: {A} taglia la collina ed entra in paese.",
          "{A} attraversa un torrente con il quad fuoristrada: la volante guarda l'acqua dalla riva e rinuncia."],
        perde: ["Il quad fuoristrada finisce in un fosso pieno di fango fino al sedile: {A} lo abbandona e va a piedi."],
        ferito: ["Le gomme del quad fuoristrada lasciano un solco nel fango fino a una casa: la polizia ora cerca {A}."],
        male: ["Il quad fuoristrada esce dal bosco dove la polizia fa il picnic: panini a mezz'aria, manette per {A}."]
      } },
    "Barca a Remi Veloce": { tag: "s",
      inseguimento: {
        ok: ["La barca a remi scivola senza rumore sotto i ponti: la volante corre sulla riva e {A} esce dall'altra parte.",
          "{A} rema con calma accanto ai turisti: la polizia cerca un motoscafo e non guarda la barca a remi."],
        perde: ["Un remo della barca si spezza contro un pilone: {A} lascia la barca alla corrente e prosegue a piedi."],
        ferito: ["Il pescatore sulla riva saluta la barca a remi e ricorda bene il volto di {A}. ¦ Aveva pure chiesto l'ora."],
        male: ["La barca a remi è silenziosa, ma il fiume finisce in una chiusa con la polizia fluviale: manette per {A}."]
      } },
    "Camion della Frutta": { tag: "p",
      inseguimento: {
        ok: ["Il camion della frutta ha la precedenza ai mercati: la volante lo lascia passare e {A} esce dalla città.",
          "{A} guida il camion della frutta tra i banchi: la volante ferma tutti tranne quello che profuma di arance."],
        perde: ["Il camion della frutta perde il carico di meloni in mezzo alla strada: {A} lo abbandona e scappa a piedi."],
        ferito: ["Su una cassetta del camion della frutta {A} lascia l'impronta sul bollino delle mele: la polizia la nota."],
        male: ["Il camion della frutta lascia una scia di arance sull'asfalto: la volante la segue, manette per {A}."]
      } },
    "Pullman di Pellegrini": { tag: "p",
      inseguimento: {
        ok: ["Il pullman di pellegrini canta a squarciagola: la volante rispetta il convoglio e {A} esce dalla città.",
          "{A} si infila nella fila del pullman di pellegrini e fa un cenno gentile al blocco: passano tutti."],
        perde: ["Il pullman di pellegrini si ferma a un santuario e il gruppo scende: {A} lo lascia nel piazzale e va a piedi."],
        ferito: ["Il gruppo dei pellegrini scatta la foto ricordo davanti al pullman e al centro c'è {A}."],
        male: ["Il pullman di pellegrini si ferma per il pranzo davanti alla questura: per {A} il menù comprende le manette."]
      } },
    "Motorino del Pizzaiolo": { tag: "r",
      inseguimento: {
        ok: ["Al blocco la volante cerca un'auto in fuga e vede un motorino col bauletto delle pizze: {A} passa.",
          "Il blocco si riempie di clienti affamati che aspettano le pizze: nessuno nota {A} che sguscia via."],
        perde: ["Il motorino del pizzaiolo perde il bauletto con le pizze in curva: {A} lo abbandona, ormai senza benzina."],
        ferito: ["Il profumo del motorino del pizzaiolo attira i curiosi: tutti ricordano il volto di {A}, con un cartone."],
        male: ["Il motorino del pizzaiolo arriva alla consegna: l'indirizzo è la questura. Per {A} una pizza e le manette."]
      } },
    "Cavallo da Corsa": { tag: "",
      inseguimento: {
        ok: ["Il cavallo da corsa galoppa fuori dall'ippodromo: la volante non insegue sui prati e {A} esce dalla città.",
          "{A} fa galoppare il cavallo da corsa sulla spiaggia al tramonto: la volante cerca un'auto, non zoccoli."],
        perde: ["Il cavallo da corsa si impunta davanti a un cancello e non va più avanti: {A} lo lascia a una scuderia."],
        ferito: ["Un fantino riconosce il cavallo da corsa lungo la strada e descrive chi lo montava: ora cercano {A}."],
        male: ["Il cavallo da corsa trotta fino all'ippodromo dove la polizia aspetta al traguardo: manette per {A}."]
      } },
    "Taxi Acqueo di Venezia": { tag: "r",
      inseguimento: {
        ok: ["Il taxi acqueo sfreccia tra i canali e la volante resta sul ponte a guardare l'acqua: {A} è già in laguna.",
          "Nel traffico di gondole e vaporetti {A} nasconde il taxi acqueo in mezzo a una fila di taxi uguali."],
        perde: ["Il taxi acqueo si incaglia nei bassi fondali con la marea calata: {A} lo abbandona e sale sul vaporetto."],
        ferito: ["Un gondoliere vede il taxi acqueo sfrecciare e ricorda il volto di {A}: lo racconta a mezza laguna."],
        male: ["Il taxi acqueo imbocca un canale senza uscita e la polizia lo chiude con due barche: manette per {A}."]
      } },
    "Bici col Cestino": { tag: "s",
      inseguimento: {
        ok: ["Nel cestino della bici c'è una baguette e dei fiori: chi penserebbe a un furto? La volante lascia passare {A}.",
          "{A} pedala piano con la bici col cestino tra la gente della passeggiata: la volante non guarda neanche."],
        perde: ["La bici col cestino ha la ruota bucata e il cestino si stacca: {A} la lascia contro un muro e va a piedi."],
        ferito: ["Dal cestino della bici cade il tesserino del circolo con il nome di {A}."],
        male: ["La bici col cestino è lenta: il vigile la raggiunge a piedi e sotto il pane trova il bottino. Manette per {A}."]
      } },
    "Monopattino Scarico": { tag: "",
      inseguimento: {
        ok: ["{A} spinge il monopattino scarico con aria sconsolata: la volante crede a una batteria finita e passa.",
          "{A} entra nel portone con il monopattino scarico sottobraccio: per la volante è solo un residente di ritorno."],
        perde: ["Il monopattino scarico non si muove più nemmeno spinto: {A} lo molla contro una cabina e va a piedi."],
        ferito: ["Sul manubrio del monopattino scarico {A} lascia un'impronta perfetta: la polizia la ritrova in un vicolo."],
        male: ["Il monopattino scarico non va né avanti né indietro: la volante arriva con calma e ammanetta {A}. ¦ Neppure spingere è servito."]
      } },
    "Triciclo da Bambini": { tag: "",
      inseguimento: {
        ok: ["{A} accompagna il triciclo da bambini con la mano come un genitore distratto: la volante passa senza guardare.",
          "La volante cerca un'auto in fuga, non un triciclo da bambini: {A} lo spinge via come un genitore in ritardo."],
        perde: ["Il triciclo da bambini ha la ruota storta e si pianta nella sabbia di un parco giochi: {A} lo abbandona."],
        ferito: ["Una mamma al parco filma il triciclo da bambini con sopra {A}: il video gira per tutto il quartiere."],
        male: ["Il triciclo da bambini non supera i cinque all'ora: i vigili lo raggiungono a piedi e ammanettano {A}."]
      } },
    "Carriola Arrugginita": { tag: "r",
      inseguimento: {
        ok: ["La carriola arrugginita è piena di foglie: al blocco la volante vede del giardinaggio e lascia passare {A}.",
          "{A} spinge la carriola arrugginita in un cantiere rumoroso: il cigolio si perde e la volante passa."],
        perde: ["La ruota della carriola arrugginita si stacca e rotola via: {A} la molla in un'aiuola e prosegue."],
        ferito: ["La carriola arrugginita lascia un solco nella terra fino al cancello di {A}: la polizia segue la scia."],
        male: ["Il cigolio della carriola arrugginita si sente a due isolati: la volante lo segue, manette per {A}."]
      } },
    "Slitta senza Neve": { tag: "r",
      inseguimento: {
        ok: ["{A} trascina la slitta senza neve sul prato: i poliziotti pensano a uno scherzo di carnevale.",
          "La slitta senza neve stride, ma {A} la trascina in un cantiere polveroso: la volante perde il filo."],
        perde: ["La slitta senza neve si rompe sull'asfalto con un crac: {A} la abbandona in un cortile."],
        ferito: ["Il solco della slitta senza neve sul marciapiede porta dritto al portone di {A}."],
        male: ["Senza neve la slitta si ferma al semaforo: la volante lì accanto chiude con le manette il viaggio di {A}."]
      } },
    "Macchinina a Pedali": { tag: "",
      inseguimento: {
        ok: ["{A} pedala sulla macchinina a pedali nel parco giochi: la volante cerca una fuga e non guarda i bambini.",
          "La macchinina a pedali è così piccola che la volante la scambia per un giocattolo e {A} svolta."],
        perde: ["La macchinina a pedali perde una ruota vicino a un'altalena: {A} la lascia lì e continua a piedi."],
        ferito: ["Un nonno al parco scatta una foto alla macchinina a pedali: sul sedile si riconosce {A}."],
        male: ["La macchinina a pedali è lenta come il traffico di domenica: la volante la sorpassa e ammanetta {A}."]
      } },
    "Carrello della Spesa": { tag: "",
      inseguimento: {
        ok: ["{A} spinge il carrello della spesa pieno di sacchetti: la volante vede una persona tornare dal supermercato.",
          "{A} cerca il parcheggio con il carrello della spesa e un'aria persa: la volante pensa a un cliente smarrito."],
        perde: ["Il carrello della spesa ha la ruota storta e si pianta davanti a un negozio: {A} lo abbandona nel parcheggio."],
        ferito: ["La telecamera del parcheggio riprende {A} che butta le borse nel carrello della spesa."],
        male: ["Il carrello ha ancora il gettone del supermercato: il direttore lo riconosce e chiama la volante per {A}."]
      } },
    "Passeggino Vuoto": { tag: "",
      inseguimento: {
        ok: ["{A} spinge il passeggino vuoto coperto da una coperta: nessun poliziotto osa chiedere di guardare.",
          "La volante vede il passeggino vuoto e pensa a una passeggiata in famiglia: {A} passa tra i sorrisi dei vigili."],
        perde: ["Il passeggino vuoto resta incastrato nella porta di un autobus: {A} lo lascia lì e prosegue a piedi."],
        ferito: ["Un passante nota che nel passeggino vuoto non c'è nessun bambino e ricorda chi lo spingeva: ora cercano {A}."],
        male: ["Un poliziotto sbircia nel passeggino vuoto per salutare il bebè: non c'è nessuno, manette per {A}."]
      } },
    "Segway Rotto": { tag: "",
      inseguimento: {
        ok: ["{A} spinge il due ruote da turisti rotto con un cappellino colorato: per la volante è una gita.",
          "Il due ruote da turisti rotto ha una luce che lampeggia: la volante pensa a un'attrazione e {A} se ne va."],
        perde: ["Il due ruote da turisti rotto perde il manubrio in discesa: {A} lo lascia in un'aiuola e va a piedi."],
        ferito: ["Il due ruote da turisti rotto lascia un pezzo di plastica con il nome del noleggio: la polizia risale a {A}."],
        male: ["Il due ruote da turisti rotto cigola così forte che i poliziotti lo seguono a orecchio e prendono {A}."]
      } },
    "Hoverboard Scarico": { tag: "",
      inseguimento: {
        ok: ["{A} porta l'hoverboard scarico sottobraccio come un'asse da stiro: la volante pensa a un mobile.",
          "Tra i banchi del mercato {A} spinge l'hoverboard scarico come chi vende giocattoli: la volante lo ignora."],
        perde: ["L'hoverboard scarico non si accende più e si stacca una ruota: {A} lo molla in un cestino dei rifiuti."],
        ferito: ["Un commesso riconosce l'hoverboard scarico da un graffio: l'aveva venduto solo a {A}, e lo dice alla polizia."],
        male: ["{A} spinge a mano l'hoverboard scarico davanti alla volante: dopo tre passi scattano le manette."]
      } },
    "Zattera di Fortuna": { tag: "",
      inseguimento: {
        ok: ["La zattera di fortuna galleggia a fatica: la volante cerca un motoscafo e {A} scivola via tra le canne.",
          "{A} rema con un'asse sulla zattera: dal ponte la polizia vede solo un pezzo di legno nella corrente."],
        perde: ["La zattera di fortuna si sfascia contro un pilone e galleggia in pezzi: {A} nuota fino a riva e la abbandona."],
        ferito: ["La zattera di fortuna lascia una tavola con il nome di {A} scritto col pennarello: la polizia la raccoglie."],
        male: ["La zattera di fortuna arriva fino a una diga con una motovedetta ferma: i poliziotti ridono e ammanettano {A}."]
      } },
    "Trattorino da Giardino": { tag: "r",
      inseguimento: {
        ok: ["Il trattorino da giardino fa un fracasso da prato inglese: la volante pensa al giardiniere e lascia {A}.",
          "{A} falcia con il trattorino da giardino lungo la strada come se fosse un lavoro: la polizia sorride e passa."],
        perde: ["Il trattorino da giardino si impunta in un'aiuola: {A} lo lascia lì e prosegue tra le siepi."],
        ferito: ["Il trattorino da giardino lascia una striscia d'erba tagliata lungo la strada: la polizia la segue fino a {A}."],
        male: ["Il trattorino da giardino va a otto all'ora: la volante ha il tempo di parcheggiare e ammanettare {A}."]
      } },
    "Pattini a Rotelle": { tag: "",
      inseguimento: {
        ok: ["{A} scivola sui pattini a rotelle tra la gente del lungomare: la volante cerca un'auto, non pattini.",
          "{A} si confonde tra i ragazzi della pista di pattinaggio: la volante non sa chi seguire."],
        perde: ["Una rotella dei pattini si stacca e rimbalza lontano: {A} li butta in un cassonetto e va a piedi."],
        ferito: ["Le rotelle dei pattini lasciano il segno nell'asfalto fresco: la polizia segue le tracce fino a {A}."],
        male: ["I pattini a rotelle portano {A} in discesa fino alla questura: il commissario apre il cancello e ammanetta."]
      } },
    "Monociclo da Circo": { tag: "r",
      inseguimento: {
        ok: ["Il monociclo da circo fa fermare tutti ad applaudire: la volante guarda e {A} esce tra gli applausi. ¦ Con un inchino.",
          "{A} si esibisce sul monociclo da circo davanti al blocco: i poliziotti applaudono e lasciano passare."],
        perde: ["Il monociclo da circo perde la ruota in un tombino: {A} lo lascia sul bordo e prosegue a piedi."],
        ferito: ["Un bimbo che applaude il monociclo da circo racconta tutto a casa: la descrizione di {A} è perfetta."],
        male: ["Il monociclo da circo si ferma in equilibrio davanti alla questura: il commissario applaude e ammanetta {A}."]
      } },
    "Gondola Bucata": { tag: "",
      inseguimento: {
        ok: ["La gondola bucata galleggia finché c'è calma: {A} la fa scivolare sotto i ponti e la volante cerca altrove.",
          "{A} rema con una pentola sulla gondola bucata: la polizia sul ponte crede a una gita goliardica."],
        perde: ["La gondola bucata si riempie d'acqua e va a fondo piano: {A} salta su un pontile e la lascia andare."],
        ferito: ["Un gondoliere vero riconosce la sua barca e descrive {A} nei dettagli: il verbale dura tre pagine."],
        male: ["La gondola bucata affonda piano davanti al molo della polizia: gli agenti tendono una mano e ammanettano {A}."]
      } },
    "Asino Testardo": { tag: "r",
      inseguimento: {
        ok: ["L'asino testardo si pianta in mezzo alla strada: la volante deve fare il giro e {A} se ne va dall'altra parte.",
          "L'asino testardo si pianta al blocco e ferma la fila: per liberare la strada i poliziotti fanno passare {A}."],
        perde: ["L'asino testardo decide che è l'ora della pausa e si sdraia: {A} lo lascia a una fattoria e va a piedi."],
        ferito: ["L'asino testardo raglia così forte che il paese si affaccia: nessuno ricorda il muso, tutti ricordano {A}."],
        male: ["L'asino testardo si ferma nel mezzo del blocco e non si muove più: la volante guarda a lungo e ammanetta {A}."]
      } },
    "Navetta dell'Aeroporto in Ritardo": { tag: "p",
      inseguimento: {
        ok: ["La navetta dell'aeroporto in ritardo passa quando tutti dormono: {A} arriva in piazza e nessuno controlla.",
          "La polizia guarda dentro la navetta dell'aeroporto: solo viaggiatori assonnati coi trolley, tra cui {A}."],
        perde: ["La navetta dell'aeroporto viene soppressa per sempre dalla compagnia: {A} deve arrangiarsi a piedi."],
        ferito: ["Il biglietto della navetta dell'aeroporto è nominativo: l'autista ha letto bene il nome di {A}."],
        male: ["La navetta dell'aeroporto arriva al terminal con un'ora di ritardo: la polizia aspettava {A} proprio lì. ¦ Puntuali loro."]
      } },
    "Ascensore Bloccato": { tag: "s",
      inseguimento: {
        ok: ["L'ascensore bloccato tra due piani è un posto sicuro: la volante cerca nelle scale e {A} aspetta.",
          "{A} resta nell'ascensore bloccato mentre la polizia controlla ogni porta: nessuno pensa a un ascensore guasto."],
        perde: ["L'ascensore bloccato viene riparato e portato al piano terra: {A} esce in strada e il mezzo non serve più."],
        ferito: ["La telecamera dell'ascensore bloccato registra tutto il tempo la faccia di {A}: la polizia la guarda dopo."],
        male: ["L'ascensore bloccato riparte da solo e si apre davanti al commissario sul pianerottolo: manette per {A}."]
      } },
    "Tandem in Salita": { tag: "p",
      inseguimento: {
        ok: ["Il tandem in salita ha un posto vuoto: la volante lo supera e non vede che {A} pedala per due.",
          "{A} pedala il tandem in mezzo al gruppo del giro cicloturistico: la volante vede un gruppo e passa."],
        perde: ["Il tandem in salita perde la catena e gli ingranaggi: {A} lo lascia a un bar e va a piedi."],
        ferito: ["In cima alla salita un ciclista nota il tandem con una persona sola e ricorda bene {A}."],
        male: ["Il tandem in salita non supera i quattro all'ora: la volante cammina accanto, chiacchiera e poi ammanetta {A}."]
      } },
    "Mongolfiera Sgonfia": { tag: "pr",
      inseguimento: {
        ok: ["La mongolfiera sgonfia plana su un campo e la volante, guardando il cielo, non vede dove atterra {A}.",
          "{A} usa la mongolfiera sgonfia come un telo sul prato: la volante passa accanto a un mucchio di stoffa."],
        perde: ["La mongolfiera sgonfia si affloscia sul prato e non si rialza: {A} la lascia lì e va via a piedi."],
        ferito: ["La mongolfiera sgonfia lascia una scia di tessuto colorato sulla collina: la polizia la segue fino a {A}."],
        male: ["La mongolfiera sgonfia atterra nel cortile della questura: per {A} sono pronte le manette e una tazza di tè."]
      } },

    // ---------------- 🏚️ IL NASCONDIGLIO ----------------
    "Isola Privata ai Caraibi": { tag: "s",
      perquisizione: {
        ok: ["La polizia sbarca in gommone sulla spiaggia sbagliata e cerca per ore: {A} sorseggia in pace dall'altra parte. ¦ Isola grande, polizia piccola.",
          "Un elicottero sorvola l'isola, vede solo palme e un ombrellone, e se ne va. {A} alza il bicchiere."],
        perde: ["La polizia pattuglia l'isola senza trovare {A}, ma ormai la spiaggia è nota a tutti: tocca cambiare isola."],
        ferito: ["Un agente in barca fotografa il molo da lontano: {A} è sullo sfondo, con la faccia ben in vista. ¦ Bella foto, purtroppo."],
        male: ["Il commissario sbarca con la motovedetta e trova {A} sull'amaca. Le manette brillano al sole. ¦ Almeno l'abbronzatura è fatta."]
      },
      retata: {
        ok: ["Di notte i cani poliziotto annusano la costa sbagliata: l'isola è grande e {A} dorme dall'altra parte.",
          "Di notte le torce scorrono sul mare, ma la villa di {A} è coperta dalla giungla. Il blitz finisce al buio."],
        perde: ["Il blitz notturno non trova {A}, ma i cani hanno scoperto il sentiero: l'isola è bruciata, si salpa."],
        ferito: ["Nel blitz notturno una torcia inquadra {A} per mezzo secondo sul pontile. ¦ Mezzo secondo basta."],
        male: ["All'alba i cani poliziotto guidano la squadra dritta alla villa: le manette si chiudono sui polsi di {A}. ¦ Niente colazione, solo cella."]
      } },
    "Villa Bunker in Svizzera": { tag: "s",
      perquisizione: {
        ok: ["La polizia suona al citofono del bunker e un maggiordomo risponde «nessuno in casa». {A} non fa una piega.",
          "Gli agenti bussano alla villa di {A}, ma serve un permesso con sette timbri. Tornano un'altra volta. ¦ La burocrazia svizzera salva."],
        perde: ["Il bunker regge alla perquisizione, ma gli agenti hanno la targa dell'ingresso: {A} deve lasciare la villa."],
        ferito: ["Una telecamera sul citofono della villa registra un volto alla finestra: da adesso cercano {A}."],
        male: ["La polizia ottiene i sette timbri in tempo record e apre il portone: {A} mangia fonduta in cantina. Manette."]
      },
      retata: {
        ok: ["Il blitz si ferma davanti a una porta d'acciaio spessa un palmo. {A} ronfa, i cani abbaiano al metallo.",
          "Torce e cani circondano la villa, ma le finestre sono blindate e il portone non cede. {A} chiude la tenda."],
        perde: ["Il blitz non entra, ma i cani hanno fiutato l'ingresso segreto: {A} deve lasciare la villa per sempre."],
        ferito: ["Durante il blitz una telecamera della polizia riprende {A} che sbircia da una feritoia. ¦ Che curiosità."],
        male: ["I cani trovano il passaggio dalla serra, la squadra entra in cucina e {A} finisce dentro. ¦ La fonduta si raffredda."]
      } },
    "Rifugio sulle Alpi": { tag: "s",
      perquisizione: {
        ok: ["La polizia sale per tre ore e trova solo il cartello «Chiuso per neve». {A} tace sotto le coperte.",
          "Con la nebbia fitta la pattuglia non vede nemmeno il rifugio. {A} sente le voci passare e sorride."],
        perde: ["Gli agenti non trovano {A}, ma lasciano un nastro col numero della baita sulla porta: il rifugio è segnato."],
        ferito: ["Un escursionista saluta dalla finestra e un agente lo fotografa con {A} alle spalle. ¦ Ricordo di montagna."],
        male: ["Gli agenti arrivano con gli sci e bussano: {A} apre pensando sia il servizio panini. Manette. ¦ Niente panino."]
      },
      retata: {
        ok: ["Nel blitz notturno la tormenta cancella le tracce dei cani. La pattuglia torna a valle, {A} si scalda.",
          "I cani fiutano solo il camino di un altro rifugio, più in basso. {A} spegne la luce e aspetta l'alba."],
        perde: ["Il blitz fallisce nella neve, ma le impronte portano alla baita: {A} deve scendere a valle per sempre."],
        ferito: ["Una torcia sulla neve illumina il fumo del camino e un finestrino: nei verbali compare il profilo di {A}."],
        male: ["Il cane più testardo scava fino alla porta del rifugio e il commissario sorride: {A} finisce dentro."]
      } },
    "Yacht in Alto Mare": { tag: "r",
      perquisizione: {
        ok: ["La motovedetta si avvicina, ma lo yacht di {A} batte bandiera di un paese minuscolo: non si sale. ¦ Che cortesia.",
          "Lo yacht ha champagne e ospiti vestiti da camerieri: la polizia fa un saluto e se ne va. {A} brinda."],
        perde: ["La polizia non sale a bordo, ma ha segnato la barca: {A} deve vendere lo yacht a un cugino di Ibiza."],
        ferito: ["Un elicottero sorvola lo yacht e filma {A} sul ponte con un cocktail. ¦ L'ombrellino è bellissimo."],
        male: ["La guardia costiera affianca lo yacht, gli agenti salgono e {A} li accoglie col vassoio. Manette."]
      },
      retata: {
        ok: ["Il blitz notturno cerca una barca nel buio, ma lo yacht di {A} naviga a luci spente in mezzo al mare.",
          "I cani sulla motovedetta fiutano solo odore di pesce: lo yacht di {A} è già lontano, con le luci spente."],
        perde: ["La notte passa senza arresti, ma un faro ha rivelato il nome sullo scafo: {A} deve abbandonare lo yacht."],
        ferito: ["Durante il blitz un faro illumina il ponte per un secondo: la faccia di {A} finisce nel rapporto."],
        male: ["I motoscafi circondano lo yacht all'alba. Il commissario sale la scaletta e {A} offre un caffè. ¦ Ultimo caffè."]
      } },
    "Bunker Sotterraneo Blindato": { tag: "s",
      perquisizione: {
        ok: ["La polizia cerca il bunker per ore: l'ingresso è sotto un tombino. {A} legge un fumetto.",
          "Gli agenti battono sul pavimento del palazzo: sotto ci sono tre metri di cemento. {A} non sente niente."],
        perde: ["Il bunker regge, ma gli agenti vedono l'aeratore e sorvegliano la zona: per {A} ora è inutilizzabile."],
        ferito: ["Un agente trova il tombino e scatta una foto: sullo sfondo si intravede il profilo di {A}."],
        male: ["Un tecnico del comune indica il tombino: la polizia scende, bussa e {A} apre per riflesso. Manette."]
      },
      retata: {
        ok: ["Nel blitz notturno i cani abbaiano sopra il tombino per ore. Dentro c'è silenzio e {A} dorme come un sasso.",
          "Le torce frugano il cortile, ma l'ingresso è nascosto da un cassonetto. Il blitz va a vuoto, {A} dorme."],
        perde: ["Il blitz non trova niente, ma un cane scava vicino alla porta: il bunker di {A} è scoperto."],
        ferito: ["Una telecamera della polizia riprende l'uscita di sicurezza del bunker: quando si apre, si vede {A}."],
        male: ["I cani trovano l'ingresso, la squadra apre con la chiave dell'amministratore e {A} finisce dentro. ¦ Condominio indiscreto."]
      } },
    "Castello Scozzese": { tag: "",
      perquisizione: {
        ok: ["Al portone del castello un coro di cornamuse copre ogni voce: la perquisizione slitta a domani. {A} saluta.",
          "Il castello ha duecento stanze: la polizia ne visita dieci e si arrende. {A} fa colazione nella ventunesima."],
        perde: ["La polizia perquisisce il castello senza trovare {A}, ma una guida ha postato le foto: si cambia maniero."],
        ferito: ["Una scolaresca in gita fotografa il castello e ritrae {A} a una finestra col kilt. ¦ Fotogenico, purtroppo."],
        male: ["Gli agenti salgono nella torre: {A} sta provando un'armatura. Le manette stonano col metallo."]
      },
      retata: {
        ok: ["Nel blitz i cani abbaiano a un fantasma e scappano. {A} ride sotto il baldacchino.",
          "Le torce si perdono nei corridoi e gli agenti ripassano tre volte dallo stesso salotto. {A} dorme."],
        perde: ["Il blitz non prende nessuno, ma i cani scovano il passaggio segreto: il castello di {A} è bruciato."],
        ferito: ["Un agente si perde, apre la porta giusta e vede {A} in vestaglia. Il verbale lo ricorderà."],
        male: ["La squadra segue il cane fino alla stanza segreta del castello e le manette tintinnano sui polsi di {A}. ¦ Il cane era scozzese."]
      } },
    "Grotta Segreta": { tag: "s",
      perquisizione: {
        ok: ["La polizia cerca nella valle, ma l'ingresso è dietro una tenda d'edera. {A} ascolta gli stivali passare.",
          "Gli agenti passano a tre metri dall'ingresso senza vederlo. {A} trattiene il respiro."],
        perde: ["La pattuglia non entra, ma trova impronte fresche: la grotta è bruciata e {A} cerca un'altra tana."],
        ferito: ["Un cane tira verso la grotta e un agente fotografa l'ingresso: nel buio brilla l'orologio di {A}."],
        male: ["Un agente si ripara dalla pioggia proprio all'ingresso della grotta e trova {A} con la torcia. ¦ Che sfortuna."]
      },
      retata: {
        ok: ["Il blitz fruga il bosco con le torce, ma la grotta è dietro un masso. {A} trattiene il fiato.",
          "I cani poliziotto fiutano una volpe e inseguono lei. La grotta resta nel buio e {A} sospira."],
        perde: ["Il blitz non entra, ma un cane ha segnato la roccia: la grotta è marcata e {A} la lascia al mattino."],
        ferito: ["Un lampo di torcia entra nella grotta e illumina {A} per un istante. Un agente prende nota."],
        male: ["Il cane scava sotto l'edera, la squadra entra nella grotta: le manette si chiudono sui polsi di {A}."]
      } },
    "Base Segreta nel Deserto": { tag: "s",
      perquisizione: {
        ok: ["Le jeep attraversano il deserto, ma la base è sotto un telo color sabbia. {A} guarda la polvere.",
          "Gli agenti cercano la base per ore, poi il caldo li batte. {A} beve un'aranciata fresca."],
        perde: ["Le jeep non trovano la base, ma un agente fotografa il telo mosso dal vento: {A} deve traslocare."],
        ferito: ["Un drone della polizia sorvola il deserto e riprende {A} che porta fuori la spazzatura. ¦ Che peccato."],
        male: ["Una jeep fora una gomma sul tetto della base: gli agenti entrano a chiedere aiuto e trovano {A}. Manette."]
      },
      retata: {
        ok: ["Il blitz notturno cerca la base con le torce, ma la luna è coperta e la sabbia cancella le tracce. {A} dorme.",
          "I cani inseguono un cammello per un'ora. La base resta nascosta e {A} ringrazia il cammello."],
        perde: ["Il blitz fallisce, ma il cane ha scavato vicino alla botola: la base è scoperta e {A} deve cambiare posto."],
        ferito: ["Un faro del blitz illumina l'ingresso e il drone registra il passo di {A}. ¦ Un passo molto riconoscibile."],
        male: ["I cani trovano la botola, la squadra entra e le manette si chiudono su {A}. ¦ Neanche il deserto ha segreti."]
      } },
    "Chalet in Antartide": { tag: "s",
      perquisizione: {
        ok: ["Il rompighiaccio della polizia non passa tra i ghiacci. {A} prepara una cioccolata calda.",
          "Una pattuglia in motoslitta vede solo un igloo e una stufa spenta, e torna indietro. {A} sorride."],
        perde: ["La polizia non entra, ma la foto di un pinguino rivela lo chalet: {A} deve cambiare continente."],
        ferito: ["Una scienziata in visita fotografa i pinguini e sullo sfondo, alla finestra, appare {A}. ¦ Un pinguino sorride."],
        male: ["Un elicottero atterra sul ghiaccio e due agenti bussano: {A} apre pensando sia la posta. Manette gelate."]
      },
      retata: {
        ok: ["Il blitz non parte nemmeno: le torce si congelano e i cani rifiutano di scendere. {A} dorme in pace.",
          "La tormenta antartica spegne ogni torcia e ogni cane. La squadra torna alla base e {A} accende il camino."],
        perde: ["Il blitz non arriva, ma un satellite riprende il tetto: ormai tutti sanno dove sta lo chalet di {A}."],
        ferito: ["Un satellite scatta una foto nitida dello chalet e di {A} che spala la neve. ¦ Il pinguino ha fatto la spia."],
        male: ["Il cane da slitta del commissario fiuta lo chalet, gli agenti entrano e {A} finisce dentro. ¦ Ghiaccio nelle manette."]
      } },
    "Resort Privato alle Maldive": { tag: "r",
      perquisizione: {
        ok: ["La polizia arriva in motoscafo, ma il portinaio nega tutto e offre cocktail. {A} si gode il tramonto.",
          "Gli agenti cercano tra le ville sull'acqua, tutte uguali e lontane. {A} legge il giornale sul pontile."],
        perde: ["La polizia non trova {A}, ma i camerieri hanno fatto il nome del resort a tutti: bisogna cambiare spiaggia."],
        ferito: ["Un agente in costume fotografa la spiaggia e nella foto spunta {A} con un cocktail. ¦ Ombrellino evidente."],
        male: ["La polizia chiede al barman dov'è la suite sul mare e per una mancia lo scopre. Manette per {A}."]
      },
      retata: {
        ok: ["Il blitz cerca nelle ville sull'acqua, ma il resort è un labirinto. {A} dorme col condizionatore.",
          "I cani poliziotto si bagnano e rinunciano. La squadra torna in barca e {A} spegne il condizionatore."],
        perde: ["Il blitz non trova niente, ma una torcia ha illuminato il resort: {A} cambia isola."],
        ferito: ["Nella confusione del blitz una guardia scatta una foto: {A} in accappatoio corre verso il molo."],
        male: ["I cani poliziotto trovano la suite sull'acqua. La squadra entra in canoa e le manette si chiudono su {A}. ¦ Brutto risveglio."]
      } },
    "Fortezza in Montagna": { tag: "s",
      perquisizione: {
        ok: ["La polizia guarda la rocca da lontano: mura alte e ponte levatoio. {A} chiude i portoni.",
          "Gli agenti bussano, un sorvegliante risponde «nessuno» e alza il ponte. {A} sorride dietro un merlo."],
        perde: ["La fortezza resiste, ma la polizia ha una mappa dei sotterranei: {A} deve lasciare la rocca per sempre."],
        ferito: ["Un agente con un binocolo vede un volto affacciarsi da una torre: la foto di {A} finisce al commissario."],
        male: ["Un agente trova la porticina di servizio e le manette si chiudono sui polsi di {A}, nella sua stessa rocca."]
      },
      retata: {
        ok: ["Il blitz si ferma ai piedi delle mura: le torce non arrivano in alto e i cani non salgono. {A} dorme.",
          "Il sentiero è un burrone e i cani abbaiano a un camoscio. {A} si gira dall'altra parte."],
        perde: ["Il blitz non entra, ma i cani hanno scoperto il passaggio dei rifornimenti: la fortezza di {A} è bruciata."],
        ferito: ["Una torcia sul burrone illumina una finestra e un volto: nei verbali ora c'è una descrizione di {A}."],
        male: ["I cani trovano il passaggio dei rifornimenti, la squadra entra in cucina e {A} finisce dentro. ¦ Anche il cuoco ride."]
      } },
    "Attico a Dubai": { tag: "r",
      perquisizione: {
        ok: ["La polizia suona all'attico, ma l'ascensore chiede una scheda che non ha. {A} guarda la città.",
          "Il maggiordomo serve tè e dolcetti agli agenti e li congeda coi cioccolatini. {A} fa ciao dal balcone."],
        perde: ["La polizia non sale, ma la portineria ha dato l'indirizzo a un giornale: {A} cerca un altro piano."],
        ferito: ["Un turista sul grattacielo di fronte fotografa il tramonto e nella foto compare {A} sul balcone. ¦ Foto virale."],
        male: ["La polizia ottiene la scheda dall'amministratore e sale: {A} sorseggia il tè sul divano. Manette d'oro. ¦ Almeno brillano."]
      },
      retata: {
        ok: ["Il blitz si ferma all'ultimo piano, dove l'ascensore non risponde. {A} spegne le luci e aspetta.",
          "I cani fiutano fino al sessantesimo piano e abbaiano al portiere. {A} ascolta dal divano e non si muove."],
        perde: ["Il blitz non sale, ma l'indirizzo dell'attico è ormai troppo noto: {A} deve cambiare grattacielo."],
        ferito: ["Una telecamera dell'ascensore riprende {A} che esce di casa a mezzanotte. ¦ Passeggiata notturna sfortunata."],
        male: ["Il cane poliziotto prende l'ascensore di servizio e si ferma alla porta giusta: {A} apre per sbaglio. Manette."]
      } },
    "Bunker Nucleare Dismesso": { tag: "s",
      perquisizione: {
        ok: ["La polizia trova il portone, vede il simbolo di pericolo e non entra. {A} ride sentendo i passi andar via.",
          "Gli agenti trovano il portone sigillato da un cartello di pericolo e aspettano i tecnici. {A} controlla."],
        perde: ["Il portone regge, ma la polizia mette i sigilli all'ingresso: il bunker di {A} non si può più usare."],
        ferito: ["Un agente fotografa il cartello d'ingresso e nella foto si vede {A} dalla fessura. ¦ Occhi inconfondibili."],
        male: ["Un ispettore delle bonifiche guida la polizia nel bunker e trovano {A} ai fornelli. Manette di ferro."]
      },
      retata: {
        ok: ["I cani non vogliono entrare nel tunnel buio. La squadra rinuncia e {A} dorme sotto sei metri di cemento.",
          "Le torce non passano il primo portone di piombo. Il blitz finisce a vuoto e {A} brinda in silenzio."],
        perde: ["Il blitz non passa, ma gli annunci delle ruspe dicono che il bunker verrà demolito: {A} lo lascia."],
        ferito: ["Un agente scatta una foto del tunnel e il flash illumina {A} in fondo al corridoio. ¦ Tutti sorridono."],
        male: ["Il cane trova la ventola dell'aria, la squadra scende le scale e le manette si chiudono su {A}. ¦ Aria di sconfitta."]
      } },
    "Isola Segreta nel Pacifico": { tag: "s",
      perquisizione: {
        ok: ["La polizia cerca l'isola sulle carte, ma non c'è. Passa a tre miglia senza vederla. {A} fa il bagno.",
          "Un aereo di pattuglia scorge solo una nuvola dove c'è l'isola di {A}. Il pilota scrive «niente» sul registro."],
        perde: ["La polizia non sbarca, ma dei pescatori hanno visto il fumo: l'isola di {A} non è più segreta."],
        ferito: ["Da un aereo da turismo un passeggero fotografa un bagnante sull'isola. La foto arriva alla polizia: è {A}."],
        male: ["Una barca scientifica scopre l'isola e la polizia arriva in un giorno: {A} sta pescando. Manette."]
      },
      retata: {
        ok: ["Il blitz cerca l'isola con i radar, ma il mare è piatto e le onde cancellano tutto. {A} dorme in spiaggia.",
          "I cani poliziotto, a bordo di una nave, abbaiano a una balena. Dell'isola di {A} nessuna traccia."],
        perde: ["Il blitz non sbarca, ma il radar ha segnato un puntino: l'isola è scoperta e {A} deve lasciarla."],
        ferito: ["Un faro del blitz illumina la spiaggia e un agente riprende un'ombra: nel video si riconosce {A}."],
        male: ["I cani sbarcano all'alba e in due minuti raggiungono la capanna. {A} offre una noce di cocco. Manette."]
      } },
    "Grattacielo con la Stanza Segreta": { tag: "s",
      perquisizione: {
        ok: ["La polizia perquisisce cinquanta piani, ma la stanza segreta è dietro un finto armadio. {A} ascolta.",
          "Gli agenti controllano uffici e cantine e non trovano niente. La stanza segreta di {A} sta tra il 33 e il 34. ¦ Piano inesistente."],
        perde: ["La stanza segreta resta nascosta, ma un tecnico ha trovato il piano e lo ha segnato: {A} cambia grattacielo."],
        ferito: ["Un agente scatta foto a un piano vuoto e nello specchio si intravede {A} alla finestra. ¦ Specchio traditore."],
        male: ["Un architetto con la planimetria nota che manca un metro di parete e la polizia lo abbatte. Dentro c'è {A}."]
      },
      retata: {
        ok: ["Il blitz notturno scende piano per piano, ma l'ascensore segreto non è sulla mappa. {A} resta in poltrona.",
          "I cani poliziotto fiutano dappertutto, tranne dietro l'armadio finto. {A} accende la tv a volume bassissimo."],
        perde: ["Il blitz non trova la stanza, ma una torcia ha illuminato la parete: il piano di {A} è bruciato."],
        ferito: ["Un agente nota una luce sotto la parete e scatta una foto: nel riflesso c'è la faccia di {A}."],
        male: ["Il cane abbaia davanti all'armadio finto, la squadra lo sposta e trova {A} in poltrona. Manette. ¦ Armadio traditore."]
      } },
    "Faro Abbandonato su un'Isola": { tag: "s",
      perquisizione: {
        ok: ["La polizia vede il faro spento e non sbarca: «abbandonato da vent'anni». {A} spegne la candela.",
          "Il mare grosso impedisce l'attracco alla motovedetta. La perquisizione finisce al molo, {A} beve il caffè."],
        perde: ["La polizia non sbarca, ma segna il faro sulla carta come «sospetto»: {A} lo lascia prima che arrivino davvero."],
        ferito: ["Un pescatore avvista una luce nel faro e avvisa gli agenti: alla finestra c'è {A}."],
        male: ["La motovedetta attracca con la bonaccia: gli agenti salgono duecento scalini e ammanettano {A} in cima."]
      },
      retata: {
        ok: ["Il blitz è bloccato dalla nebbia: i cani non salgono in barca e le torce si perdono. {A} dorme.",
          "Le onde sbattono sulla scogliera e la squadra rinuncia a sbarcare. Il faro resta buio e {A} dorme."],
        perde: ["Il blitz non sbarca, ma ha acceso un faro sul faro: tutti lo hanno visto e {A} deve lasciarlo."],
        ferito: ["Il faro del blitz illumina il faro vero e una sagoma alla finestra: i rapporti ricordano la silhouette di {A}."],
        male: ["I cani sbarcano, salgono la scala a chiocciola e trovano la porta aperta. {A} aspettava il caffè. Manette."]
      } },
    "Vigna in Toscana con Cantina Segreta": { tag: "",
      perquisizione: {
        ok: ["La polizia cammina tra i filari e non trova niente. La cantina segreta di {A} è dietro un tino. ¦ Annata buona.",
          "Il contadino offre vino e pecorino: dopo tre bicchieri nessuno ricorda la perquisizione. {A} brinda."],
        perde: ["La cantina regge, ma gli agenti vedono la botola dietro il tino: il nascondiglio di {A} è finito."],
        ferito: ["Un agente fotografa la vendemmia e nel gruppo c'è {A} con un cesto d'uva. ¦ Contadino finto, foto vera."],
        male: ["Un agente appassionato di vino bussa su un tino vuoto: suona vuoto. Dietro c'è {A}. Manette tra i grappoli."]
      },
      retata: {
        ok: ["Il blitz si perde tra i filari e i cani mangiano gli acini. La cantina resta nascosta e {A} dorme.",
          "Nel buio, tra le viti, le torce non trovano altro che un casale dormiente. {A} si volta nel letto."],
        perde: ["Il blitz non scende in cantina, ma i cani scavano all'ingresso: {A} deve abbandonare il nascondiglio."],
        ferito: ["Un agente cade in un filare e vede {A} dalla finestra della cantina. ¦ Non era nel programma."],
        male: ["Il cane più goloso fiuta il formaggio in cantina e abbaia: la squadra scende e {A} finisce dentro. ¦ Colpa del pecorino."]
      } },
    "Trullo con Tunnel Sotterraneo": { tag: "s",
      perquisizione: {
        ok: ["La polizia ispeziona il trullo: un ambiente, un letto, niente. Il tunnel di {A} è sotto il tappeto.",
          "Gli agenti cercano nel trullo, bevono un caffè e salutano. Il tunnel sotto la botola resta un segreto di {A}."],
        perde: ["Il trullo non cede niente, ma i vicini hanno parlato del tunnel: la botola è scoperta e {A} la abbandona."],
        ferito: ["Un agente scatta una foto del tetto a cono e una finestrella mostra il volto di {A}. ¦ Piccola finestra, grande errore."],
        male: ["L'agente sposta il tappeto per sbaglio, la botola cigola e sotto c'è {A} con le mani in alto. Manette."]
      },
      retata: {
        ok: ["Il blitz notturno circonda il trullo, ma {A} ha già percorso il tunnel e dorme tre campi più in là.",
          "I cani poliziotto abbaiano contro il trullo, ma {A} è nel tunnel e risponde con un silenzio da campione."],
        perde: ["Il blitz trova il trullo vuoto ma i cani scoprono lo sbocco del tunnel: il nascondiglio di {A} è bruciato."],
        ferito: ["Mentre esce dal tunnel, {A} incrocia una torcia lontana. L'agente scrive «persona in fuga»."],
        male: ["Il cane trova l'uscita del tunnel e la squadra aspetta nel campo: {A} esce e incontra le manette."]
      } },
    "Sottomarino Ormeggiato al Largo": { tag: "s",
      perquisizione: {
        ok: ["La polizia vede un sommergibile ormeggiato e pensa a una gita. {A} chiude il portello senza rumore.",
          "Gli agenti passano in barca e vedono solo un periscopio coperto d'alghe. {A} non muove un dito."],
        perde: ["Il sommergibile resta chiuso, ma la guardia costiera annota il numero di serie: {A} cerca un'altra tana."],
        ferito: ["Un sub in immersione fotografa lo scafo e nell'obiettivo, a un oblò, c'è {A}. ¦ Pesce curioso."],
        male: ["Una squadra di sommozzatori bussa al portello. {A} apre pensando sia il pizzaiolo. Manette subacquee."]
      },
      retata: {
        ok: ["Il blitz scandaglia il mare con le torce, ma il sommergibile è sceso di cinquanta metri. {A} dorme.",
          "I cani sulla barca fiutano solo il pesce. Il sommergibile di {A} è immerso e muto come una carpa."],
        perde: ["Il blitz non lo trova, ma le bolle d'aria hanno tradito il punto: {A} deve cambiare mare."],
        ferito: ["La torcia illumina il periscopio: un agente riprende il video e si vede {A} che spia dall'oculare."],
        male: ["La guardia costiera affianca il sommergibile col sonar e sale a bordo: {A} finisce dentro. ¦ Immersione finita."]
      } },
    "Monastero sulle Montagne del Tibet": { tag: "s",
      perquisizione: {
        ok: ["La polizia sale per giorni fino al monastero, dove i monaci offrono il tè. {A} medita in un angolo.",
          "Gli agenti si fermano alla porta, i monaci dicono «qui c'è solo pace». {A} sbadiglia in un corridoio."],
        perde: ["Il monastero tace e nessuno parla, ma la polizia ha notato un dettaglio fuori posto: {A} deve andarsene."],
        ferito: ["Durante la visita un agente fotografa una cerimonia e sul fondo c'è {A} con una tunica troppo corta."],
        male: ["Un monaco non regge la domanda del commissario e indica {A} con lo sguardo. Manette tra i campanelli."]
      },
      retata: {
        ok: ["Il blitz si scontra con la tormenta e i cani rifiutano di salire. I monaci pregano, {A} dorme in cella.",
          "Le torce si spengono nel vento e i cani si addormentano. La squadra torna giù e {A} accende l'incenso."],
        perde: ["Il blitz non entra, ma i monaci chiedono a {A} di andare via: troppa polizia alla porta."],
        ferito: ["Un lampo di torcia illumina il cortile e un agente vede la sagoma di {A} con la tunica gialla. ¦ Troppo evidente."],
        male: ["I cani trovano la cella di {A} seguendo l'incenso. La squadra entra in silenzio e le manette tintinnano."]
      } },
    "Hotel di Lusso Tutto Prenotato per Voi": { tag: "r",
      perquisizione: {
        ok: ["La polizia chiede all'hotel dei clienti sospetti: «riservatezza assoluta». {A} chiama il servizio in camera.",
          "Gli agenti cercano al ristorante, in piscina e nella spa: {A} è in una suite con la porta «non disturbare»."],
        perde: ["L'hotel regge, ma il portiere ha detto il nome della camera a un agente: {A} deve cambiare albergo."],
        ferito: ["Una telecamera dell'hall riprende {A} in accappatoio che chiede più ghiaccio. ¦ Servizio impeccabile, purtroppo."],
        male: ["Il facchino conosce la camera di {A}, la polizia sale in ascensore e bussa: «servizio in camera». Manette."]
      },
      retata: {
        ok: ["Il blitz invade l'atrio, ma l'hotel è un labirinto e il personale rallenta tutto. {A} dorme.",
          "I cani poliziotto fiutano la cucina e si fermano a mangiare. La suite di {A} resta nel silenzio."],
        perde: ["Il blitz non apre la suite, ma l'albergo è ormai sorvegliato: {A} lo lascia col primo furgone."],
        ferito: ["Nel corridoio una telecamera riprende {A} che apre la porta in vestaglia. ¦ Ottima definizione, purtroppo."],
        male: ["Il cane si ferma davanti alla suite «non disturbare», la squadra bussa e {A} apre in vestaglia. Manette."]
      } },
    "Stazione Spaziale": { tag: "s",
      perquisizione: {
        ok: ["La polizia manda un'ispezione col razzo, ma sbaglia orbita di quattrocento chilometri. {A} saluta dall'oblò.",
          "Gli ispettori chiedono di attraccare e il comandante nega per questioni di spazio. {A} sorride, fluttuando."],
        perde: ["L'ispezione non sale, ma la polizia ha segnato la stazione come sospetta: {A} deve cambiare orbita."],
        ferito: ["Un telescopio della polizia inquadra la stazione e un oblò: nella foto spunta {A} che saluta."],
        male: ["La navetta di polizia arriva col permesso giusto, attracca e due agenti fluttuano in sala: {A} finisce dentro."]
      },
      retata: {
        ok: ["Il blitz punta le torce al cielo, ma la stazione di {A} passa troppo in alto. I cani abbaiano alla luna.",
          "La squadra non ha cani poliziotto che sopportino l'assenza di gravità. {A} dorme appeso alla parete."],
        perde: ["Il blitz fallisce, ma un radar ha agganciato la stazione: l'orbita è bruciata e {A} deve cambiarla."],
        ferito: ["Un telescopio della polizia vede un puntino luminoso e un'ombra: nei verbali c'è la sagoma di {A}."],
        male: ["La navetta dei cani poliziotto, in tuta spaziale, attracca di notte e le manette fluttuano verso {A}. ¦ Zero gravità, zero scuse."]
      } },
    "B&B in Periferia": { tag: "",
      perquisizione: {
        ok: ["L'albergatrice mostra il registro alla polizia: «solo turisti». {A} è lì con un cognome tedesco.",
          "Gli agenti fanno il giro delle stanze mentre {A} sta al buffet della colazione. Nessuno guarda."],
        perde: ["La perquisizione passa, ma l'albergatrice ha raccontato tutto a una vicina: il B&B di {A} è bruciato."],
        ferito: ["Un agente legge il registro e fotocopia la pagina: il nome inventato di {A} ha la calligrafia vera. ¦ Errore da principiante."],
        male: ["La colazione è inclusa, l'arresto pure: l'albergatrice indica la camera 4 e {A} finisce dentro."]
      },
      retata: {
        ok: ["Nel blitz i cani fiutano la cucina e la squadra mangia i biscotti dell'ospitalità. {A} dorme in camera 7.",
          "Le torce frugano il corridoio, ma la camera di {A} è dietro la lavanderia. Il blitz esce a mani vuote."],
        perde: ["Il blitz non prende {A}, ma i cani hanno abbaiato davanti alla porta giusta: il B&B non è più sicuro."],
        ferito: ["Nel corridoio una torcia illumina {A} in pigiama con le ciabatte. ¦ Pigiama a fiori, memorabile."],
        male: ["Il cane si ferma davanti alla camera 7, la chiave dell'albergatrice scatta e {A} finisce dentro. ¦ Camera con vista cella."]
      } },
    "Garage Sotterraneo": { tag: "",
      perquisizione: {
        ok: ["Gli agenti controllano le auto del garage: {A} è dentro un camper tra altri cento. Nessuno apre le tende.",
          "La polizia passa tra i box con una torcia e legge le targhe. {A} sta sul sedile con un cartone sopra."],
        perde: ["La perquisizione non scopre {A}, ma una telecamera ha ripreso il box: serve un altro garage."],
        ferito: ["Un agente nota una luce in un box e scatta una foto: dietro la tenda si riconosce il profilo di {A}."],
        male: ["Un agente si siede su una macchina per riposarsi e sente un rumore dal bagagliaio: dentro c'è {A}. Manette."]
      },
      retata: {
        ok: ["Il blitz scende in garage ma l'eco copre il rumore dei cani. {A} resta nell'ombra di un pilone.",
          "Le torce illuminano file di auto uguali e i cani confondono tutto. {A} sgattaiola sulla rampa di uscita."],
        perde: ["Il blitz non trova {A}, ma i cani hanno scoperto il suo box: il garage è bruciato per sempre."],
        ferito: ["Mentre scappa tra i box, {A} passa sotto una telecamera. L'agente incolla il fotogramma sul fascicolo."],
        male: ["I cani trovano l'odore di {A} sul sedile di una macchina e la squadra circonda il box. Manette sotto i neon."]
      } },
    "Baita di Montagna": { tag: "s",
      perquisizione: {
        ok: ["Gli agenti salgono alla baita: porta sprangata da fuori, quindi vuota. {A} è già sul sentiero dietro.",
          "La polizia bussa alla baita, {A} aspetta accanto al camino spento. I passi si allontanano."],
        perde: ["La baita regge, ma gli agenti fotografano la targhetta con il numero: {A} deve andarsene."],
        ferito: ["Il fumo del camino tradisce la baita e un agente fotografa la finestra: nell'angolo si vede {A}."],
        male: ["Il fumo del camino è il segnale: la polizia entra e trova {A} che si scalda le mani. Manette. ¦ Camino traditore."]
      },
      retata: {
        ok: ["Il blitz non trova nemmeno il sentiero: le torce si perdono tra i larici e i cani si stancano. {A} dorme.",
          "La neve fresca cancella ogni impronta. I cani fiutano un cervo e vanno via. {A} tira il sospiro di sollievo."],
        perde: ["Il blitz non entra, ma le tracce della slitta di {A} portano alla baita: va lasciata."],
        ferito: ["Una torcia illumina la finestra della baita e un agente scatta: {A} che spegne la candela è nell'inquadratura."],
        male: ["I cani trovano il camino ancora tiepido e la squadra sfonda la porta: {A} finisce dentro. ¦ Meglio il caffè freddo."]
      } },
    "Casa al Mare Fuori Stagione": { tag: "",
      perquisizione: {
        ok: ["La polizia chiede a un vicino: «d'inverno qui non c'è nessuno». {A} sta dietro una tapparella.",
          "Gli agenti passano davanti alla casa con le tapparelle abbassate e non la guardano. {A} sorseggia una tisana."],
        perde: ["La polizia non entra, ma ha segnato la casa chiusa con le luci accese: {A} deve cercare un'altra spiaggia."],
        ferito: ["Un gabbiano fa cadere un secchiello, un agente alza lo sguardo e vede {A} alla finestra. ¦ Il gabbiano ha parlato."],
        male: ["Il custode del lido ha le chiavi, apre la porta e trova {A} con un plaid. Manette sulla sabbia. ¦ Fuori stagione, fuori gioco."]
      },
      retata: {
        ok: ["Il blitz attraversa il lungomare vuoto: i cani abbaiano alle onde e le torce ignorano la casa di {A}.",
          "La luce del faro sulla spiaggia passa davanti alle finestre ma {A} è già sotto le coperte."],
        perde: ["Il blitz non trova {A}, ma un cane ha lasciato il segno sullo zerbino: la casa è notata e da lasciare."],
        ferito: ["Una torcia illumina il balcone e una sagoma fuma una sigaretta. Nei verbali {A} ha un'ombra."],
        male: ["I cani fiutano la salsedine e poi il profumo di zuppa: la squadra bussa alla casa e {A} apre. Manette."]
      } },
    "Dietro la Cascata": { tag: "s",
      perquisizione: {
        ok: ["Gli agenti guardano la cascata, vedono roccia bagnata e un arcobaleno, e se ne vanno. {A} è dietro l'acqua.",
          "La polizia scivola due volte sul sentiero e rinuncia alla cascata. {A} ascolta le imprecazioni."],
        perde: ["La polizia non entra, ma un cane ha fiutato l'umidità della caverna: {A} deve trovare un posto asciutto."],
        ferito: ["Un escursionista fotografa la cascata e dietro l'acqua spunta una sagoma: la polizia riconosce {A}."],
        male: ["Un agente passa dietro la cascata per un selfie e trova {A} con l'acqua alle caviglie. Manette. ¦ Il selfie è venuto bene."]
      },
      retata: {
        ok: ["Nel blitz il fragore dell'acqua copre i passi e le torce non penetrano la nebbia. {A} sta al riparo.",
          "I cani rifiutano di salire sulle rocce bagnate. La squadra torna al furgone e {A} si asciuga i capelli."],
        perde: ["Il blitz non entra, ma i cani hanno abbaiato dietro la cascata: il nascondiglio di {A} è bruciato."],
        ferito: ["Un fascio di torcia taglia la cascata e illumina il viso di {A} per un secondo. ¦ Un secondo basta."],
        male: ["Il cane più coraggioso attraversa la cascata e abbaia: la squadra lo segue e {A} finisce dentro."]
      } },
    "Cascina di Campagna": { tag: "",
      perquisizione: {
        ok: ["Gli agenti trovano un contadino, un trattore e mille galline. Nessuno parla. {A} sta nel fienile.",
          "La polizia chiede in giro e un vecchio risponde in dialetto stretto. {A} si finge un sacco di grano."],
        perde: ["La cascina regge, ma una gallina ruba il berretto a un agente: nel caos il fienile è scoperto e {A} trasloca."],
        ferito: ["Un agente fotografa il cortile e sullo sfondo una persona in tuta lavora il fieno: è {A}. ¦ Mani troppo pulite per quel fieno."],
        male: ["Il gallo canta nel momento sbagliato e tutti guardano il pollaio. Dentro c'è {A} tra le uova. Manette."]
      },
      retata: {
        ok: ["Nel blitz il cane da guardia abbaia più forte di quelli della polizia: la confusione protegge {A}.",
          "Le torce si perdono tra i covoni e i cani inseguono il gatto. {A} si sposta tra le balle di fieno."],
        perde: ["Il blitz non prende nessuno, ma i cani hanno fiutato il fienile: la cascina di {A} è finita."],
        ferito: ["Nella confusione un agente scatta una foto al buio: {A} è a faccia in su sul fienile. ¦ Flash fatale."],
        male: ["I cani trovano {A} sotto un cumulo di paglia: le manette si chiudono tra il fieno. ¦ Ago nel pagliaio, trovato."]
      } },
    "Magazzino Abbandonato": { tag: "",
      perquisizione: {
        ok: ["La polizia entra nel magazzino, urla «c'è nessuno?» e sente solo l'eco. {A} è dietro un bancale e non fiata.",
          "Gli agenti guardano tra gli scaffali vuoti ed escono schifati dalla polvere. {A} starnutisce nel gomito."],
        perde: ["La perquisizione non trova {A}, ma ha lasciato le sue orme nella polvere: il magazzino è da abbandonare."],
        ferito: ["Un raggio di sole illumina un finestrino rotto e un agente scatta una foto: dentro c'è la faccia di {A}."],
        male: ["Un agente starnutisce nella polvere e un altro starnuto gli risponde da dietro uno scaffale. È {A}. Manette."]
      },
      retata: {
        ok: ["Il blitz notturno inciampa nei cartoni e i cani abbaiano al buio. {A} scivola lungo un muro e non si muove.",
          "Le torce non bastano per un capannone così grande. La squadra esce a fine turno e {A} sospira."],
        perde: ["Il blitz non trova {A}, ma i cani hanno scavato sotto la serranda: il magazzino va lasciato."],
        ferito: ["Un faro illumina il soppalco e una sagoma. Nei verbali compare un identikit di {A}."],
        male: ["I cani fiutano un panino mezzo mangiato, seguono il profumo e trovano {A}. Manette tra i bancali. ¦ Merenda fatale."]
      } },
    "Motel sulla Statale": { tag: "r",
      perquisizione: {
        ok: ["La polizia chiede chi alloggia: «camionisti e turisti». {A} dorme nella stanza 12 come «Mario Rossi».",
          "Gli agenti leggono le targhe del parcheggio e se ne vanno. {A} guarda la tv con le tende chiuse."],
        perde: ["La perquisizione non cede {A}, ma il gestore, minacciato di multa, ricorda la camera: il motel è da lasciare."],
        ferito: ["Un agente fotografa il parcheggio e in un finestrino aperto, tra le tende, spunta {A}. ¦ La tv era troppo alta."],
        male: ["Il gestore del motel, per pochi euro di sconto sulla multa, indica la camera di {A}. Manette sul copriletto."]
      },
      retata: {
        ok: ["Il blitz ferma i camion nel piazzale e i cani si fermano alle merendine: la stanza 12 di {A} resta chiusa.",
          "Le sirene coprono il rumore del telefono di {A}, che esce in silenzio dal retro."],
        perde: ["Il blitz non prende nessuno, ma fotografa la targa del motel: {A} lascia la stanza all'alba."],
        ferito: ["La luce rossa dell'insegna lampeggia e una pattuglia fotografa chi esce dalla stanza 12: è {A}."],
        male: ["I cani si fermano davanti alla stanza 12, il gestore apre con la chiave di riserva e {A} finisce dentro. ¦ Check-out forzato."]
      } },
    "Casa della Nonna": { tag: "",
      perquisizione: {
        ok: ["La nonna offre il caffè agli agenti e chiede se sono sposati. Se ne vanno sazi. {A} sta dietro la tenda.",
          "La nonna mostra le foto dei nipoti agli agenti: dopo un'ora nessuno ricorda cosa cerca. {A} sta in cucina."],
        perde: ["La nonna regge, ma il vicino ha visto troppi movimenti: la casa è segnata e {A} deve scappare."],
        ferito: ["Tra le foto dei nipoti, un agente nota {A} nell'ultima: la posa è identica a quella di una telecamera. ¦ Foto di famiglia."],
        male: ["La nonna fa cadere i biscotti per un agente biondo e nel trambusto la polizia trova {A} in camera. Manette."]
      },
      retata: {
        ok: ["Il blitz suona e la nonna in vestaglia dice che il nipote dorme. Il commissario si scusa. {A} russa.",
          "I cani fiutano la teglia di lasagne e restano sulla soglia. La nonna li sfama, {A} resta in camera."],
        perde: ["Il blitz non trova {A}, ma la nonna ha parlato nel sonno: il nascondiglio è da abbandonare."],
        ferito: ["La torcia illumina la finestra della camera e una sagoma che sistema il cuscino: è {A}. ¦ Che cuscino riconoscibile."],
        male: ["I cani fiutano le lasagne, poi {A}: la squadra entra con garbo e la nonna sospira. Manette in cucina."]
      } },
    "Container del Porto": { tag: "",
      perquisizione: {
        ok: ["La polizia apre dieci container su cento e si stanca. {A} sta nell'undicesimo, tra cartoni di scarpe.",
          "Gli agenti seguono l'elenco, ma il numero del container di {A} è corretto a penna da un amico del porto."],
        perde: ["La perquisizione non apre il container, ma il suo numero è stato segnato sul registro: {A} deve cambiare molo."],
        ferito: ["Una telecamera del porto riprende {A} che esce dal container per sgranchirsi. ¦ Gru e occhi dappertutto."],
        male: ["Il cane antidroga del porto abbaia al container giusto, per un panino al prosciutto. {A} finisce dentro. ¦ Un panino costoso."]
      },
      retata: {
        ok: ["Il blitz si perde tra le torri di container e i cani abbaiano a un gatto. {A} fa silenzio assoluto.",
          "Le torce non illuminano le fessure e i cani rinunciano dopo il quarto piano di container. {A} sorride."],
        perde: ["Il blitz non apre il container di {A}, ma un cane l'ha segnato: va abbandonato prima dell'alba."],
        ferito: ["Un faro del porto illumina un container aperto e una persona che si stira: nei rapporti c'è {A}."],
        male: ["Un portuale apre per errore il container giusto e la squadra trova {A} tra le scarpe. Manette sul molo. ¦ Doppio sbaglio."]
      } },
    "Capanno degli Attrezzi": { tag: "",
      perquisizione: {
        ok: ["La polizia guarda nel capanno e vede vanghe, un tosaerba e ragnatele. {A} sta dietro un sacco di concime.",
          "Gli agenti aprono la porta del capanno, sentono l'odore del concime e richiudono. {A} ringrazia ogni vanga."],
        perde: ["Il capanno non svela {A}, ma gli agenti annotano il numero del lucchetto: serve un altro posto."],
        ferito: ["Un agente guarda dalla fessura e fotografa un occhio nel buio: il verbale parla di {A}. ¦ Occhio indiscreto."],
        male: ["L'agente sposta il tosaerba per curiosità e trova {A} dietro. Manette di giardino."]
      },
      retata: {
        ok: ["Il blitz si sofferma sul giardino e il capanno resta nel buio. {A} stringe una vanga per coraggio.",
          "I cani abbaiano al concime e nessuno pensa a guardare nel capanno. {A} spera che passi presto."],
        perde: ["Il blitz non entra nel capanno, ma il cane ha segnato la porta: {A} deve cambiare nascondiglio."],
        ferito: ["La torcia illumina la finestrella del capanno e una sagoma: è {A}, e un agente la memorizza."],
        male: ["Il cane abbaia alla porta del capanno e la squadra apre: {A} finisce dentro tra le vanghe. ¦ Vanghe inutili."]
      } },
    "Appartamento in Affitto": { tag: "",
      perquisizione: {
        ok: ["Gli agenti chiedono dell'inquilino. «Pagato fino a giugno, mai visto.» {A} aspetta dietro la porta.",
          "La polizia bussa ma l'inquilino è «in vacanza»: così dice il biglietto sulla porta, scritto da {A}."],
        perde: ["La polizia non entra, ma il proprietario spiffera il nome sul contratto: {A} lascia l'appartamento."],
        ferito: ["Un vicino curioso ha fatto una foto dal pianerottolo e l'ha data alla polizia: nell'inquadratura c'è {A}."],
        male: ["Il proprietario arriva con le chiavi proprio per l'idraulico, la polizia entra con lui e trova {A}. Manette."]
      },
      retata: {
        ok: ["Il blitz bussa a tre piani sbagliati e sveglia il condominio. {A} spia dallo spioncino.",
          "Le torce frugano la rampa, ma il citofono dice «Bianchi» e non il nome sul contratto. {A} spegne la luce."],
        perde: ["Il blitz non entra, ma il portiere ha detto il piano: {A} paga la cauzione e saluta l'appartamento."],
        ferito: ["Il flash del blitz illumina il pianerottolo e l'ombra di {A} che sbircia dalla porta. ¦ Spioncino troppo luminoso."],
        male: ["Il cane si ferma sul pianerottolo giusto, il portiere apre con il passepartout e {A} finisce dentro. ¦ Affitto scaduto."]
      } },
    "Rifugio di Caccia": { tag: "s",
      perquisizione: {
        ok: ["Gli agenti trovano trofei, un cane che dorme e un cartello «Solo cacciatori». {A} sta nel soppalco.",
          "La polizia bussa, {A} grida «non è stagione» con voce cavernosa e gli agenti pensano al guardiacaccia."],
        perde: ["Il rifugio non svela {A}, ma gli agenti hanno visto le impronte nella neve: la tana è bruciata."],
        ferito: ["Un agente fotografa il rifugio e nell'inquadratura un cappello da cacciatore sulla finestra: sotto c'è {A}."],
        male: ["Il vero guardiacaccia guida la polizia al rifugio e le manette si chiudono su {A}, col cappello troppo grande."]
      },
      retata: {
        ok: ["Nel blitz i cani inseguono un cervo e la squadra li segue. {A} chiude la porta con calma.",
          "Le torce si perdono tra i faggi e il rifugio resta nel buio. {A} tira il fiato e si tappa la bocca."],
        perde: ["Il blitz non prende {A}, ma il cane ha segnato un tronco vicino alla porta: il rifugio va lasciato."],
        ferito: ["Un lampo di torcia entra dalla finestra e un agente vede {A} che spegne la candela. ¦ Candela troppo tardi."],
        male: ["Il cane segue l'odore di salsiccia fino al rifugio e abbaia: la squadra entra e {A} finisce dentro. ¦ Che olfatto."]
      } },
    "Scantinato del Palazzo": { tag: "",
      perquisizione: {
        ok: ["La polizia scende in cantina e vede solo biciclette rotte e cartoni. {A} sta dietro il contatore.",
          "Gli agenti aprono tre cantine; per la quarta, di {A}, serve il permesso dell'azienda. Per ora salutano."],
        perde: ["Lo scantinato regge, ma l'amministratore riceve il verbale: {A} deve cambiare lucchetto e posto."],
        ferito: ["Una telecamera nuova dell'ascensore inquadra {A} mentre scende in cantina con una busta della spesa."],
        male: ["Un'inquilina scende con la spesa e avverte la polizia: «c'è qualcuno in cantina». Manette per {A}."]
      },
      retata: {
        ok: ["Il blitz controlla portone e scale, ma nessuno guarda la botola del ripostiglio. {A} resta in silenzio.",
          "I cani abbaiano alla caldaia e la squadra si convince che il rumore sia quello. {A} respira piano."],
        perde: ["Il blitz non scende, ma i cani hanno abbaiato verso la botola: {A} deve lasciare il palazzo."],
        ferito: ["Nel buio la torcia colpisce {A} mentre esce dal ripostiglio per un bicchiere d'acqua. ¦ Sete traditrice."],
        male: ["Il cane scende le scale con aria decisa, annusa il ripostiglio e abbaia: {A} finisce dentro. ¦ Fiuto da professore."]
      } },
    "Ostello per Studenti": { tag: "r",
      perquisizione: {
        ok: ["La polizia entra e vede cinquanta ragazzi con zaini: nessuno guarda {A}, che ha uno zaino enorme.",
          "Lo studente al banco si distrae col cellulare: {A} entra, sorride e si confonde nella folla. ¦ Uno zaino in più."],
        perde: ["L'ostello non svela {A}, ma la polizia ha annotato la camerata: tocca andare in un altro."],
        ferito: ["Uno studente fa un selfie di gruppo e dietro c'è {A} con lo spazzolino in bocca. ¦ Selfie virale."],
        male: ["Un compagno di camerata, in cambio di un caffè, indica il letto di {A} alla polizia. Manette tra gli zaini."]
      },
      retata: {
        ok: ["Il blitz trova una festa improvvisata: musica, pizza e cinquanta ragazzi. {A} si mimetizza col cappuccio.",
          "I cani poliziotto si fermano ai tavoli della pizza e la squadra non finisce il giro. {A} gira l'angolo."],
        perde: ["Il blitz perquisisce solo metà ostello, ma la camerata di {A} ormai è nota: tocca cambiare brandina."],
        ferito: ["La torcia illumina un letto a castello e un volto assonnato: nei verbali ora c'è {A}."],
        male: ["Nel blitz notturno un cane si ferma davanti al letto in alto e abbaia: {A} è lì, in pigiama, tra le manette."]
      } },
    "Casa in Costruzione": { tag: "",
      perquisizione: {
        ok: ["Gli agenti trovano un cantiere senza finestre e un cartello «Lavori in corso». {A} dorme tra i mattoni.",
          "La polizia scivola nel cemento fresco del cantiere: uno ride, l'altro impreca. {A} esce dal retro."],
        perde: ["La perquisizione non scopre {A}, ma il capocantiere ha trovato una coperta: il cantiere non è più un rifugio."],
        ferito: ["Un agente scatta una foto del cantiere e in una finestra vuota spunta la faccia di {A}. ¦ Finestra non ancora montata."],
        male: ["Il capocantiere sa chi ha lasciato una coperta: la polizia sale al primo piano e trova {A}. Manette."]
      },
      retata: {
        ok: ["Il blitz si perde tra impalcature e tubi. I cani abbaiano alla betoniera, {A} dorme su un sacco di calce.",
          "Le torce non illuminano i vani senza finestre e la squadra non ha voglia di salire. {A} tira un sospiro."],
        perde: ["Il blitz non sale, ma un cane lascia una zampata nel cemento fresco: il cantiere di {A} è bruciato."],
        ferito: ["Una torcia illumina un vano senza porta e un volto sporco di calce: il verbale lo attribuisce a {A}."],
        male: ["Il cane sale la scala senza ringhiera e abbaia su un sacco di calce: sotto c'è {A}. Manette bianche."]
      } },
    "Vecchia Fattoria": { tag: "",
      perquisizione: {
        ok: ["Gli agenti vedono vacche, un trattore e un fattore che dice «nessuno». {A} sta nel fienile con una vacca.",
          "La polizia fa il giro e inciampa in una mucca. Il trambusto allontana l'attenzione dal fienile di {A}."],
        perde: ["La fattoria regge, ma il fattore ha detto che aveva «un ospite»: {A} deve andarsene."],
        ferito: ["Un agente fotografa il cortile e sullo sfondo, tra le mucche, appare {A} con una carriola. ¦ Fattore improvvisato."],
        male: ["Il cane del fattore abbaia alla polizia e poi si siede davanti al fienile. Dentro c'è {A}. Manette. ¦ Cane onesto."]
      },
      retata: {
        ok: ["Il blitz sveglia tutte le galline e il fracasso copre ogni cosa. {A} esce dal retro e si perde nei campi.",
          "I cani inseguono le galline e la squadra insegue i cani. Nel caos {A} resta tra la paglia."],
        perde: ["Il blitz non trova {A}, ma i cani hanno scoperto il fienile: la fattoria è bruciata."],
        ferito: ["Nella confusione una torcia illumina il fienile e {A} che corre a quattro zampe. ¦ Sembrava una mucca."],
        male: ["Il cane più testardo arriva alla paglia, abbaia e la squadra tira fuori {A} come una carota. Manette."]
      } },
    "Fienile Isolato": { tag: "s",
      perquisizione: {
        ok: ["Un fienile lontano e il fattore che giura «solo fieno»: una chiamata richiama gli agenti. {A} si gode l'ombra.",
          "La polizia ci arriva e trova solo balle di fieno. {A} è dentro una balla, a tre passi, e non si gratta."],
        perde: ["Il fienile non svela {A}, ma gli agenti hanno scritto sul rapporto «luogo sospetto»: va lasciato."],
        ferito: ["Un contadino in trattore accompagna un agente al fienile: nella foto che scatta c'è {A} alla finestra."],
        male: ["Un agente allergico starnutisce vicino al fieno e un altro starnuto risponde dalla balla. Manette per {A}. ¦ Allergia reciproca."]
      },
      retata: {
        ok: ["Il blitz attraversa i campi ma i cani si fermano a una pozzanghera. Il fienile resta buio, {A} dorme.",
          "Le torce non arrivano così lontano e la squadra torna in macchina. {A} sorride tra le balle."],
        perde: ["Il blitz non arriva al fienile, ma un cane ha puntato nella sua direzione: {A} deve traslocare."],
        ferito: ["Un lampo di fari sulla strada illumina il fienile e una figura sul tetto: è {A}. ¦ Che posto per prendere il fresco."],
        male: ["I cani corrono dritti al fienile e abbaiano a una balla: dentro c'è {A}. Manette sul fieno."]
      } },
    "Camper Parcheggiato in Montagna": { tag: "",
      perquisizione: {
        ok: ["Gli agenti vedono un camper con targa straniera e tendine tirate: «turisti». {A} saluta con aria da turista.",
          "La polizia chiede i documenti al camper accanto e non guarda quello di {A}, che sta preparando una pasta."],
        perde: ["Il camper non svela {A}, ma la targa è stata annotata: bisogna cambiare mezzo e parcheggio."],
        ferito: ["Un turista fotografa il panorama e il camper ha la porta aperta: si vede {A} che taglia il pane."],
        male: ["Un agente bussa al camper e {A} risponde in un finto tedesco: «Nein, Urlaub!». Documenti, poi manette alpine. ¦ Accento da dilettante."]
      },
      retata: {
        ok: ["Il blitz trova una fila di camper e nessuno ha voglia di bussare a tutti. {A} spegne il fornello.",
          "I cani poliziotto fiutano la pasta al sugo e si fermano al camper sbagliato. {A} sorride dal letto."],
        perde: ["Il blitz non apre il camper di {A}, ma un cane ha segnato la ruota: serve un altro parcheggio."],
        ferito: ["Un faro illumina il camper e il vetro di {A} che sbircia. ¦ Il camper era in prima fila."],
        male: ["Il cane si siede davanti al camper e non si muove più: la squadra bussa e {A} apre in canottiera. Manette."]
      } },
    "Seconda Casa in Campagna": { tag: "",
      perquisizione: {
        ok: ["La polizia suona alla casa in campagna, nessuno risponde: «villeggianti». {A} resta in cucina in silenzio.",
          "Il vicino dice che i proprietari sono a Milano. Gli agenti lasciano un biglietto, {A} lo toglie."],
        perde: ["La polizia non entra, ma il vicino ha visto i fari nella notte: la seconda casa di {A} non è più sicura."],
        ferito: ["Un agente scatta una foto della casa e nella finestra del bagno si vede {A}. ¦ La finestra era aperta per l'aria."],
        male: ["Il vicino chiama il proprietario, la polizia entra e trova {A} in cucina. Manette in giardino."]
      },
      retata: {
        ok: ["Il blitz sbaglia strada e arriva dai vicini: l'uomo in pigiama urla e la squadra chiede scusa. {A} dorme.",
          "I cani poliziotto abbaiano ai grilli e le torce non trovano il vialetto giusto. {A} resta dietro la tenda."],
        perde: ["Il blitz non entra nella casa, ma ha lasciato una pattuglia davanti al cancello: {A} deve scappare dal retro."],
        ferito: ["Una torcia illumina la finestra e {A} che chiude la tenda. ¦ Il gesto è stato verbalizzato."],
        male: ["Il cane fiuta il camino ancora acceso e la squadra entra dalla porta aperta: {A} finisce dentro. ¦ Camino imprudente."]
      } },
    "Soffitta della Zia": { tag: "",
      perquisizione: {
        ok: ["La zia offre biscotti e una lunga storia sui nipoti: gli agenti se ne vanno con la marmellata. {A} sta su.",
          "Gli agenti guardano la scala della soffitta e la zia dice «c'è il tarlo»: nessuno sale. {A} ringrazia."],
        perde: ["La soffitta resta nascosta, ma la zia ha detto «mio nipote è su»: {A} deve trasferirsi."],
        ferito: ["Tra le foto di famiglia che la zia mostra agli agenti, c'è anche quella di {A} in posa. ¦ La zia è orgogliosa."],
        male: ["La zia, lusingata da un complimento, porta gli agenti in soffitta. Dentro c'è {A}. Manette e biscotti."]
      },
      retata: {
        ok: ["Il blitz bussa alla zia, che apre in camicia da notte con dei biscotti: la squadra si scusa. {A} sospira.",
          "I cani poliziotto fiutano i biscotti e la zia li accoglie in cucina. Nessuno sale in soffitta e {A} dorme."],
        perde: ["Il blitz non sale, ma i cani hanno abbaiato verso il soffitto: la soffitta di {A} è segnata."],
        ferito: ["Una torcia illumina l'abbaino e una testa che sbircia: nei verbali è {A}. ¦ Abbaino indiscreto."],
        male: ["La zia, sveglia di soprassalto, indica il soffitto per paura. Il commissario sale e {A} finisce dentro. ¦ Zia sincera."]
      } },
    "Barca Ormeggiata al Porto": { tag: "",
      perquisizione: {
        ok: ["La polizia chiede a un pescatore: «qui sono tutti turisti». {A} sta sotto coperta e tace.",
          "Gli agenti vedono tele, funi e sdraio: {A} sta sul ponte con un cappello da skipper."],
        perde: ["La barca non cede {A}, ma il nome sullo scafo è stato annotato: bisogna ridipingerla e trovare un altro molo."],
        ferito: ["Una guardia scatta una foto al porto e, tra le vele, sul ponte, c'è {A} con un caffè. ¦ Caffè con vista sul guaio."],
        male: ["Un pescatore indica la barca giusta alla polizia, per un favore. Manette sul ponte: {A} guarda il mare."]
      },
      retata: {
        ok: ["Il blitz notturno cammina sul molo e le torce sbattono sulle cime. La barca di {A} dondola in silenzio.",
          "I cani poliziotto abbaiano ai gabbiani e le onde coprono ogni rumore. {A} dorme in cabina."],
        perde: ["Il blitz non sale a bordo, ma un faro legge il nome sulla fiancata: {A} deve lasciare il molo."],
        ferito: ["Una torcia illumina l'oblò e una faccia: un agente scrive il nome dell'imbarcazione e una descrizione di {A}."],
        male: ["Il cane abbaia davanti alla barca giusta, la squadra sale a bordo e {A} finisce dentro. ¦ Equipaggio di uno."]
      } },
    "Rifugio Alpino Chiuso d'Inverno": { tag: "s",
      perquisizione: {
        ok: ["Gli agenti salgono con le ciaspole e trovano «Chiuso per la stagione». {A} sente l'eco dei passi e sorride.",
          "La polizia batte alla porta del rifugio e nessuno risponde: ovvio, è chiuso. {A} si copre con il sacco a pelo."],
        perde: ["Il rifugio chiuso non svela {A}, ma il custode ha visto il fumo: il rifugio non è più sicuro."],
        ferito: ["Un alpinista fotografa il rifugio chiuso e nella foto una finestra ha un volto: è {A}. ¦ Chiuso, ma abitato."],
        male: ["Il custode, tornato a controllare l'acqua, apre alla polizia: ammanettano {A} con la cioccolata in mano."]
      },
      retata: {
        ok: ["Nel blitz la tormenta spegne le torce e i cani non reggono il vento. La squadra scende, {A} dorme.",
          "I cani fiutano solo neve e legno. Il rifugio è chiuso e il blitz anche. {A} ringrazia il maltempo."],
        perde: ["Il blitz non apre la porta, ma i cani hanno abbaiato al camino: il rifugio di {A} è bruciato."],
        ferito: ["Un lampo di torcia attraversa la finestra e un agente vede {A} che mette un ceppo sul fuoco."],
        male: ["Il cane trova la porta sul retro e la squadra entra dalla legnaia: {A} finisce dentro con la cioccolata."]
      } },
    "Retro della Pizzeria del Cugino": { tag: "",
      perquisizione: {
        ok: ["Gli agenti ordinano una margherita e non guardano in cucina. Il cugino dice «nessuno» e {A} impasta.",
          "La polizia mangia, paga e se ne va soddisfatta. {A} si toglie il grembiule e ringrazia il cugino."],
        perde: ["La pizzeria regge, ma un cliente ha visto {A} dietro il banco: il cugino non può più nasconderlo."],
        ferito: ["Un cliente fa il selfie con la pizza e dietro, in cucina, spunta {A} con la farina sul naso. ¦ Foto con farina."],
        male: ["Un agente va in bagno, sbaglia porta e trova {A} nel retro. Manette e farina dappertutto. ¦ Pizza fredda."]
      },
      retata: {
        ok: ["Il blitz trova la pizzeria chiusa e il cugino che pulisce. I cani fiutano il forno e mangiano. {A} dorme.",
          "Le torce si perdono tra le scatole e la squadra accetta una pizza al taglio. {A} non fiata dietro il forno."],
        perde: ["Il blitz non entra nel retro, ma i cani hanno abbaiato al forno: il nascondiglio di {A} è bruciato."],
        ferito: ["Una torcia illumina il retro e un agente vede {A} che stende la pasta con le mani infarinate. ¦ Farina nel sacco."],
        male: ["Il cane fiuta il pomodoro, poi {A}, e abbaia davanti al forno. Manette sulle mani infarinate. ¦ Pizza saltata."]
      } },
    "Casa dei Tuoi Genitori": { tag: "",
      perquisizione: {
        ok: ["La mamma dice «è un santo» e infila una teglia di lasagne in mano all'agente. {A} intanto resta in cameretta.",
          "Gli agenti vedono il papà in canottiera e la mamma col mestolo: dopo il caffè nessuno cerca. {A} sorride."],
        perde: ["La perquisizione non trova {A}, ma la mamma ha spifferato ogni cosa alla vicina: la casa è bruciata."],
        ferito: ["La mamma mostra con orgoglio l'album di famiglia agli agenti, e la foto più recente è quella di {A}. ¦ Che orgoglio."],
        male: ["Il papà, sotto l'interrogatorio, cede subito: «è in camera sua». Il commissario sorride e {A} finisce dentro. ¦ Il papà è onesto."]
      },
      retata: {
        ok: ["Il blitz suona e la mamma in vestaglia sveglia il palazzo: il commissario, imbarazzato, va altrove. {A} dorme.",
          "I cani fiutano il ragù, la mamma li sfama e il blitz diventa una cena. {A} resta in camera col lenzuolo."],
        perde: ["Il blitz non prende {A}, ma i genitori hanno detto «forse è lì»: la casa è segnata e il rifugio è perso."],
        ferito: ["Una torcia illumina la cameretta: sul letto, sotto un poster, c'è {A}. ¦ Poster fatale."],
        male: ["La mamma indica la stanza con un sorriso e il commissario bussa: {A} apre in pigiama e finisce dentro. ¦ Mamma sincera."]
      } },
    "Sotto un Ponte": { tag: "",
      perquisizione: {
        ok: ["La polizia guarda sotto il ponte e vede cartone, coperta e un cane. {A} si confonde: sembra un altro randagio.",
          "Gli agenti si fermano sul ponte per una telefonata e non scendono. {A} sotto fa il cartone."],
        perde: ["La polizia non scende, ma un cane abbaia verso il ponte: il posto di {A} è bruciato."],
        ferito: ["Un passante butta una cartaccia dal ponte e un agente guarda giù: la faccia di {A} è in primo piano. ¦ Il passante è un testimone."],
        male: ["Un agente si sporge dal ponte per allacciarsi una scarpa e vede {A} sotto, con un cartone in testa. Manette."]
      },
      retata: {
        ok: ["Il blitz notturno attraversa il ponte con le sirene e non si ferma. {A} sotto, nel buio, ringrazia la fretta.",
          "Le torce si fermano sul fiume e i cani abbaiano a una nutria. Sotto il ponte {A} sta immobile come un cartone."],
        perde: ["Il blitz non scende, ma i cani hanno scavato nell'argine: il nascondiglio di {A} è bruciato."],
        ferito: ["Una torcia illumina il pilone e una faccia pallida: nei verbali compare la descrizione di {A}."],
        male: ["Il cane scende dall'argine, trova il cartone e abbaia: {A} finisce dentro. ¦ Il cartone era troppo bagnato."]
      } },
    "Dentro l'Armadio": { tag: "",
      perquisizione: {
        ok: ["Gli agenti aprono l'armadio e vedono cappotti: {A} sta dietro il più peloso e trattiene il fiato.",
          "La polizia controlla letto e bagno, guarda l'orologio e se ne va. {A} sta tra le grucce e non respira."],
        perde: ["L'armadio non rivela {A}, ma un agente ha notato il suo odore di naftalina: il nascondiglio non vale più."],
        ferito: ["Un agente apre l'armadio un attimo e lo richiude, ma il riflesso nello specchio mostra una sagoma: è {A}."],
        male: ["Uno starnuto rompe il silenzio: l'agente apre l'armadio e trova {A} tra i cappotti. Manette alla gruccia."]
      },
      retata: {
        ok: ["Il blitz rovista salotto e cucina, poi il cane mangia una crosta di pizza. {A} sta tra le giacche.",
          "Le torce frugano sotto il letto e dietro le tende, ma nessuno apre l'armadio pieno di scatole. {A} aspetta."],
        perde: ["Il blitz non apre l'armadio, ma un cane ha fiutato l'anta e abbaiato: l'armadio di {A} è bruciato."],
        ferito: ["Una torcia entra da uno spiraglio dell'anta e illumina un occhio: il verbale lo attribuisce a {A}."],
        male: ["Il cane gratta l'anta e abbaia fortissimo. L'agente apre e {A} finisce dentro. ¦ Armadio, ultimo rifugio, ultimo stipo."]
      } },
    "Cabina Telefonica": { tag: "r",
      perquisizione: {
        ok: ["Gli agenti vedono {A} in cabina, che finge una telefonata d'amore con voce svenevole. Nessuno disturba.",
          "La polizia passa davanti alla cabina e {A} finge di cercare la moneta. L'agente scuote la testa e va oltre."],
        perde: ["La cabina non svela {A}, ma un cartello sul vetro dice «guasta»: l'idea non funziona più."],
        ferito: ["La cabina ha un vetro trasparente: un agente passa in macchina e fotografa {A} che fa finta di telefonare."],
        male: ["Un agente ha bisogno di fare una telefonata e bussa alla cabina per usarla: dentro c'è {A}. Manette in rame."]
      },
      retata: {
        ok: ["Il blitz passa davanti alla cabina illuminata: dentro qualcuno parla piano. Nessuno insiste, {A} sbadiglia.",
          "I cani poliziotto fiutano l'ammoniaca nella cabina e girano alla larga. {A} ringrazia il cattivo odore."],
        perde: ["Il blitz non ferma {A}, ma un agente ha scritto l'indirizzo della cabina: l'idea è bruciata."],
        ferito: ["Il faro illumina il vetro e una faccia dentro: nei rapporti c'è la descrizione di {A} che finge di parlare."],
        male: ["Il cane si siede davanti alla cabina e scodinzola: la squadra apre e trova {A} con la cornetta. Manette."]
      } },
    "Dietro il Divano": { tag: "",
      perquisizione: {
        ok: ["Gli agenti aprono i cassetti e spostano i quadri, ma nessuno pensa al divano. {A} dietro trattiene una risata.",
          "Gli agenti aprono i cassetti, spostano i quadri, ma non il divano: troppo pesante. {A} dietro non respira."],
        perde: ["Il divano non rivela {A}, ma un agente ha lasciato un pezzo di pizza sul cuscino: il salotto non è più sicuro."],
        ferito: ["Un agente si china a raccogliere una penna e vede un piede che sporge: nel rapporto c'è la scarpa di {A}."],
        male: ["Un agente appoggia la schiena al divano per riposare e sente respirare dietro. Manette per {A}. ¦ Schienale parlante."]
      },
      retata: {
        ok: ["Il blitz perquisisce stanza per stanza, ma il divano è troppo vicino al muro per sospettare. {A} non si muove.",
          "I cani fiutano il pavimento e si addormentano sul tappeto. {A} dietro il divano pensa al ragù."],
        perde: ["Il blitz non sposta il divano, ma un cane ringhia contro lo schienale: il nascondiglio di {A} non regge più."],
        ferito: ["Una torcia punta sotto il divano e illumina una calza: il verbale ne descrive il proprietario, {A}."],
        male: ["Il cane abbaia allo schienale e due agenti spostano il divano: {A} finisce dentro. ¦ Divano alzato, fiato perso."]
      } },
    "Nel Bagagliaio dell'Auto": { tag: "",
      perquisizione: {
        ok: ["Al posto di blocco si apre il bagagliaio: valigia, ombrello, coperta. Nel fondo {A} trattiene il fiato.",
          "La polizia controlla i documenti dell'autista ma non il baule. Sotto una valigia, {A} evita lo starnuto."],
        perde: ["Il bagagliaio non rivela {A}, ma l'agente ha annotato la targa dell'auto: va cambiata, e in fretta."],
        ferito: ["Un agente fotografa il retro dell'auto e nell'immagine si vede una mano che spunta dal bagagliaio: è {A}."],
        male: ["Il cane antidroga si ferma al bagagliaio e abbaia a un panino. {A} dentro con il panino. Manette sull'asfalto."]
      },
      retata: {
        ok: ["Il blitz cerca nelle case e non guarda l'auto in garage. {A} dorme nel bagagliaio come un ghiro.",
          "I cani poliziotto fiutano un sacco di lardo nel bagagliaio e se ne vanno schifati. {A} lo ringrazia."],
        perde: ["Il blitz non apre il portellone, ma il cane ha graffiato la targa: l'auto è bruciata e {A} deve lasciarla."],
        ferito: ["Un faro illumina il parcheggio e il bagagliaio si apre un attimo per sbaglio: {A} esce a prendere aria."],
        male: ["Il cane abbaia davanti alla macchina, un agente apre il baule e trova {A} con un cuscino. Manette."]
      } },
    "Sopra un Albero": { tag: "",
      perquisizione: {
        ok: ["Gli agenti guardano a terra e sotto la panchina: nessuno guarda in alto. {A} sull'albero imita una civetta.",
          "La polizia passa sotto l'albero con la torcia spenta: di giorno non serve. {A} aspetta tra le foglie."],
        perde: ["L'albero non rivela {A}, ma un gatto ci è salito e ha fatto cadere un ramo: nascondiglio da lasciare."],
        ferito: ["Un agente vede il ramo piegato e scatta una foto: dalla foglia spunta il tallone di {A}. ¦ Albero poco fitto."],
        male: ["Una foglia cade sul berretto di un agente, che guarda su e vede {A} sul ramo. Manette sulla corteccia."]
      },
      retata: {
        ok: ["Nel blitz le torce illuminano il prato e i cani abbaiano alla luna. {A} se ne sta sull'albero.",
          "I cani fiutano il tronco, ma {A} ha lasciato i vestiti sporchi nel bosco: seguono quell'odore e se ne vanno."],
        perde: ["Il blitz non vede {A} sull'albero, ma i cani hanno abbaiato al tronco: serve un altro ramo."],
        ferito: ["Una torcia punta tra i rami e un agente fotografa una sagoma con le ginocchia al petto: è {A}."],
        male: ["Il cane abbaia intorno all'albero. La squadra alza lo sguardo e vede {A} sul ramo. Manette in cima."]
      } },
    "Nel Bidone della Spazzatura": { tag: "",
      perquisizione: {
        ok: ["Gli agenti guardano nel bidone e l'odore li fa arretrare. {A} sotto i rifiuti ringrazia il puzzo.",
          "La polizia alza il coperchio e lo richiude: nessuno cerca nell'immondizia. {A} fa la statua."],
        perde: ["Il bidone non rivela {A}, ma passa il camion della spazzatura: tocca saltare fuori e cambiare nascondiglio."],
        ferito: ["Un agente ha un riflesso e scatta una foto dentro il bidone: tra i sacchetti c'è {A}. ¦ Foto con filtro odore."],
        male: ["Un agente butta una cartaccia nel bidone e sente un colpo di tosse. Dentro c'è {A}. Manette tra i sacchetti. ¦ Non era riciclabile."]
      },
      retata: {
        ok: ["Il blitz ispeziona le case, ma i cani rifiutano di avvicinarsi al bidone puzzolente. {A} dorme sul sacco.",
          "Le torce frugano il vicolo ma nessuno vuole toccare i bidoni. {A} resta tra le bucce e sorride."],
        perde: ["Il blitz non apre il bidone, ma un cane ci ha lasciato una zampata: il nascondiglio di {A} è bruciato."],
        ferito: ["Una torcia illumina il bidone aperto un attimo: dentro c'è una faccia sporca di caffè. Nei verbali è {A}."],
        male: ["Il cane abbaia al bidone, l'agente alza il coperchio con due dita e trova {A}. Manette con profumo di scarto."]
      } },
    "Castello Gonfiabile": { tag: "r",
      perquisizione: {
        ok: ["La polizia vede un castello gonfiabile con bambini che saltano: {A} salta con loro e nessuno ci fa caso. ¦ Torneo di salti.",
          "Gli agenti cercano tra i bambini e le mamme, ma il castello è un caos di urla. {A} canta e batte le mani."],
        perde: ["La perquisizione non scopre {A}, ma il castello ha una perdita d'aria: si sgonfia e il nascondiglio va perso."],
        ferito: ["Una mamma filma il compleanno e nel video {A} salta con una faccia riconoscibile. ¦ Video con tre milioni di visualizzazioni."],
        male: ["Un agente sale sul castello, rimbalza fino al soffitto e da lassù riconosce {A}. Manette tra gli applausi."]
      },
      retata: {
        ok: ["Il blitz trova il castello sgonfio e il parco deserto: i cani ignorano il telo molle. {A} dorme sotto.",
          "Le torce illuminano una sagoma di gomma afflosciata: nessuno immagina che sotto ci sia {A}."],
        perde: ["Il blitz non sposta il telo, ma un cane ci ha fatto un buco: il castello gonfiabile di {A} è bucato."],
        ferito: ["Una torcia sul telo mostra un'ombra che respira: nel verbale ora si parla di {A}. ¦ Il telo non respira."],
        male: ["Il cane morde il telo, il castello si sgonfia di colpo e davanti alla squadra compare {A}. Manette d'aria."]
      } },
    "Sotto il Letto": { tag: "",
      perquisizione: {
        ok: ["Il poliziotto vede sotto il letto scatole e calzini sporchi e se ne va. {A} ringrazia i calzini.",
          "Gli agenti sollevano il copriletto ma non si chinano: {A} sotto si schiaccia contro il muro."],
        perde: ["Sotto il letto regge, ma un agente ha lasciato sul cuscino un nastro con la data: {A} deve traslocare."],
        ferito: ["Un agente fa cadere la penna sotto il letto e la recupera con una torcia: illumina la faccia di {A}. ¦ Penna fatale."],
        male: ["Il poliziotto si china a raccogliere una moneta e trova {A} sotto il letto. ¦ La moneta era del bottino."]
      },
      retata: {
        ok: ["Il blitz spegne la luce e il cane si addormenta sul tappeto. {A} sotto il letto conta le pecore.",
          "Le torce frugano armadio, bagno e balcone ma non sotto il letto: troppo ovvio. {A} sorride sotto il materasso."],
        perde: ["Il blitz non guarda sotto il letto, ma un cane ha ringhiato alla rete: il nascondiglio di {A} non vale più."],
        ferito: ["Un lampo di torcia sotto il materasso illumina una scarpa e un calzino spaiato: nel rapporto c'è {A}."],
        male: ["Il cane infila il naso sotto il letto e abbaia: la squadra solleva il materasso e {A} finisce dentro. ¦ Che brutto risveglio."]
      } },
    "Nella Cuccia del Cane": { tag: "",
      perquisizione: {
        ok: ["Il cane di casa ringhia davanti alla cuccia a chi si avvicina. Gli agenti rinunciano, {A} sorride dentro.",
          "La polizia guarda nella cuccia e vede un osso e una coperta. {A}, nel fondo, si finge un cuscino peloso."],
        perde: ["La cuccia non rivela {A}, ma il cane abbaia a lungo e i vicini notano: il nascondiglio non regge più."],
        ferito: ["Un agente fotografa il giardino e nell'ingresso della cuccia spunta una faccia: è {A}. ¦ Casa dolce cuccia."],
        male: ["Il cane si sposta, l'agente guarda dentro la cuccia e trova {A} che dorme sulla paglia. Manette. ¦ Il cane ha ceduto."]
      },
      retata: {
        ok: ["I cani poliziotto si fermano: quello di casa ringhia e nessuno vuole rissa. {A} ascolta nella cuccia.",
          "Il blitz notturno trova il cane del giardino che abbaia più degli altri. La confusione copre {A} nella cuccia."],
        perde: ["Il blitz non entra nella cuccia, ma un cane ha lasciato un segno: l'angolo di {A} non è più sicuro."],
        ferito: ["Una torcia entra nella cuccia e illumina due occhi e un orecchio che non sono del cane. Nei verbali c'è {A}."],
        male: ["Il cane poliziotto annusa la cuccia e fa amicizia con {A}: il commissario ne approfitta. Manette tra due musi."]
      } },
    "Roulotte in Campeggio": { tag: "",
      perquisizione: {
        ok: ["La polizia scorre le roulotte e saluta i villeggianti. {A} è l'unica col ventaglio e la maglia hawaiana.",
          "Gli agenti si fermano per un panino al camping e non controllano nessuno. {A} fa il turista a tempo pieno."],
        perde: ["La roulotte non svela {A}, ma il custode ha scritto la piazzola sul registro: il campeggio non è più sicuro."],
        ferito: ["Un villeggiante fa un video della grigliata e dietro c'è {A} con un piatto in mano. ¦ Grigliata virale."],
        male: ["Il custode del campeggio, per fare lo zelante, accompagna la polizia alla roulotte giusta. Manette per {A}. ¦ Custode troppo servizievole."]
      },
      retata: {
        ok: ["Il blitz si perde tra cento roulotte uguali e le sirene svegliano il campeggio. {A} esce in ciabatte.",
          "I cani poliziotto fiutano i barbecue e si fermano a mangiare. {A} spegne la luce della roulotte."],
        perde: ["Il blitz non trova {A}, ma il custode ha dato la piazzola: la roulotte va lasciata e l'estate è finita."],
        ferito: ["Un faro illumina la roulotte e un agente scatta una foto: dalla finestrella si vede {A} in canottiera."],
        male: ["Il cane si ferma davanti alla roulotte col tendalino rosso e abbaia: {A} apre e finisce dentro. ¦ Tendalino fatale."]
      } },
    "Capanno del Vicino": { tag: "",
      perquisizione: {
        ok: ["La polizia bussa al vicino, che risponde «non ho capanni»: gli agenti se ne vanno. {A} è nel capanno.",
          "Gli agenti guardano il capanno dal cancello e vedono il lucchetto del vicino: nessuno lo forza. {A} sbircia."],
        perde: ["Il capanno non rivela {A}, ma il vicino vede la porta socchiusa: il nascondiglio è bruciato."],
        ferito: ["Il vicino urla dalla finestra e un agente si volta: nella foto del capanno {A} sbircia dalla porta."],
        male: ["Il vicino prende il tagliaerba, apre il capanno e trova {A}. Chiama la polizia: manette in giardino."]
      },
      retata: {
        ok: ["Il blitz scavalca il cancello del vicino sbagliato e ci perde mezz'ora in scuse. {A} dorme nel capanno vero.",
          "I cani fiutano il fertilizzante e se ne vanno alla larga. Il capanno resta buio e {A} sospira."],
        perde: ["Il blitz non apre il capanno, ma il vicino ha deciso di cambiare serratura: {A} deve andarsene subito."],
        ferito: ["La luce del portico del vicino si accende e illumina una sagoma sul tetto del capanno: è {A}."],
        male: ["Il vicino in pigiama punta il capanno: «lì c'è qualcuno!». La squadra apre e {A} finisce dentro."]
      } },
    "In Mezzo alla Piazza": { tag: "r",
      perquisizione: {
        ok: ["Gli agenti attraversano la piazza e vedono {A} sulla panchina col giornale sulla faccia. Nessuno insiste.",
          "La polizia perquisisce i palazzi ma non la piazza, dove {A} fa la statua vivente. Applausi dai turisti."],
        perde: ["La piazza non rivela {A}, ma un vigile annota la panchina: il rifugio più scoperto d'Italia è bruciato."],
        ferito: ["Un turista fotografa la piazza e nella foto la faccia più in vista è quella di {A}. ¦ Selfie con sorpresa sullo sfondo."],
        male: ["Un agente cerca un posto per sedersi e si siede proprio accanto a {A}. «Buongiorno.» «Buongiorno.» Manette."]
      },
      retata: {
        ok: ["Il blitz notturno attraversa la piazza vuota ma i lampioni sono rotti e {A} sulla panchina resta nell'ombra.",
          "I cani fiutano il chiosco dei panini e si fermano. La piazza resta calma e {A} dorme sul marmo."],
        perde: ["Il blitz non nota {A}, ma i lampioni si sono accesi e le telecamere hanno ripreso la panchina: va lasciata."],
        ferito: ["Un lampione si accende per sbaglio e illumina {A} sulla panchina. ¦ L'elettricista era puntuale."],
        male: ["La fontana è l'unico rumore, finché un cane abbaia a una panchina: {A} finisce dentro, davanti a tutti."]
      } },
    "Spogliatoio della Palestra": { tag: "",
      perquisizione: {
        ok: ["La polizia entra nello spogliatoio e arretra per l'odore. {A} ride in accappatoio dietro un armadietto.",
          "Gli agenti cercano tra panche e armadietti, ma nessuno apre quelli chiusi. {A} ringrazia il sudore."],
        perde: ["Lo spogliatoio non svela {A}, ma il custode ha preso nota dell'armadietto: serve un'altra palestra."],
        ferito: ["Una telecamera della palestra riprende {A} in accappatoio che si asciuga i capelli. ¦ Telecamere in palestra, chi lo sapeva."],
        male: ["Un agente apre un armadietto: gli cade addosso una montagna di calzini. Dentro c'è {A}. Manette sudate."]
      },
      retata: {
        ok: ["Il blitz trova la palestra chiusa. I cani rifiutano di annusare calzini e {A} resta sotto la doccia.",
          "Le torce frugano la sauna ma la nebbia di vapore copre tutto. {A} dorme sul bancone dei tappetini."],
        perde: ["Il blitz non entra, ma il custode ha cambiato i lucchetti: {A} non può più rientrare."],
        ferito: ["Una torcia illumina il vapore e una sagoma con l'asciugamano in testa: nei verbali ora c'è {A}."],
        male: ["Il cane si ferma davanti alla doccia e abbaia al vapore. La squadra apre e {A} finisce dentro. ¦ Asciugamano da collo."]
      } },
    "Davanti alla Caserma (per Sbaglio)": { tag: "",
      perquisizione: {
        ok: ["La polizia esce dalla caserma senza guardare il marciapiede. {A} fa finta di aspettare l'autobus.",
          "Un agente fa colazione al bar della caserma e saluta {A} come un cliente fisso. Nessuno sospetta niente."],
        perde: ["La caserma non cerca {A}, ma un agente ha ricordato la panchina: va lasciata subito, con dignità."],
        ferito: ["Una telecamera sopra l'ingresso della caserma riprende {A} che aspetta l'autobus. ¦ Telecamere della caserma, ottima definizione."],
        male: ["Il comandante esce a prendere aria e riconosce {A} dai manifesti. Manette a due passi dalla cella."]
      },
      retata: {
        ok: ["Il blitz parte dalla caserma, ma nessuno guarda il portone dietro: {A} entra in silenzio.",
          "Le volanti escono a sirene spiegate e coprono il rumore dei passi di {A}. Nessuno si volta."],
        perde: ["Il blitz non nota {A}, ma il turno di notte vede la bici legata fuori: il posto è bruciato."],
        ferito: ["La luce di una pattuglia che esce illumina il marciapiede e {A} che fa finta di allacciarsi la scarpa."],
        male: ["Il blitz esce dalla caserma e un agente apre una portiera: sul sedile dietro c'è {A}. Manette senza viaggio."]
      } },
    "Sagra di Paese Affollata": { tag: "r",
      perquisizione: {
        ok: ["La polizia cerca tra mille persone, ma la fila per le salsicce è di quaranta metri. {A} è in coda col piatto.",
          "Gli agenti accettano vino e porchetta: dopo il secondo panino la perquisizione è dimenticata. {A} ride."],
        perde: ["La sagra non svela {A}, ma un fotografo ha scattato tutta la piazza: il paese è bruciato e va cambiato."],
        ferito: ["Il fotografo della sagra pubblica l'album sul sito del paese e in sesta foto c'è {A} con una salsiccia. ¦ Che sfiga."],
        male: ["La banda smette un attimo di suonare e un agente sente {A} ridere forte. Manette tra le bancarelle. ¦ Che festa."]
      },
      retata: {
        ok: ["Il blitz trova una balera con musica a tutto volume. I cani ballano il liscio e {A} resta tra i ballerini.",
          "Le sirene si confondono con la banda e nessuno crede al blitz. {A} dondola a ritmo e se ne va."],
        perde: ["Il blitz non nota {A}, ma i fuochi d'artificio illuminano la piazza e le telecamere: la sagra è bruciata."],
        ferito: ["I fuochi d'artificio illuminano la piazza: un agente vede {A} con la bocca piena di arrosticini."],
        male: ["Il cane fiuta gli arrosticini e segue il profumo fino a {A}, che gli porge un pezzo. Manette."]
      } },
    "Dietro la Tenda della Doccia": { tag: "",
      perquisizione: {
        ok: ["Gli agenti guardano in bagno: dietro la tenda c'è un'ombra. «Occupato», dice una voce. {A} canticchia.",
          "La polizia cerca in bagno e trova solo una tenda con le paperelle: nessuno la sposta. {A} non si muove."],
        perde: ["La tenda non rivela {A}, ma un agente lascia un'impronta sulla piastrella: il bagno è bruciato."],
        ferito: ["Un agente sbircia dalla fessura della tenda e vede il riflesso di {A} sullo specchio. ¦ Specchio indiscreto."],
        male: ["L'agente apre la tenda di colpo e trova {A} nella vasca, in piedi, con lo shampoo in mano. Manette bagnate."]
      },
      retata: {
        ok: ["Il blitz accende la luce in bagno e vede una tenda semplice. I cani se ne vanno. {A} sospira.",
          "Le torce frugano l'appartamento ma il bagno è l'ultimo posto. {A} dietro la tenda sente i passi allontanarsi."],
        perde: ["Il blitz non sposta la tenda, ma un cane l'ha tirata un po': il bagno è scoperto e {A} deve lasciarlo."],
        ferito: ["Una torcia attraversa la tenda e proietta un'ombra: nei verbali la sagoma è quella di {A}. ¦ Ombra cinese."],
        male: ["Il cane tira la tenda con i denti e la squadra trova {A} nella vasca asciutta. Manette sullo scarico."]
      } },
    "Bagno dell'Autogrill": { tag: "",
      perquisizione: {
        ok: ["La polizia controlla le auto dell'autogrill, non i bagni: nessuno apre cinque porte. {A} è nella terza.",
          "Gli agenti prendono un caffè e un cornetto, poi vanno via. {A} nel bagno non respira finché si allontanano."],
        perde: ["Il bagno non svela {A}, ma un'inserviente ha notato la porta chiusa da due ore: il posto non è più sicuro."],
        ferito: ["Una telecamera all'ingresso dei bagni riprende {A} che esce di corsa appena gli agenti se ne vanno. ¦ Passo veloce."],
        male: ["Un agente aspetta in fila per il bagno, la porta si apre e ne esce {A}. Si guardano. Manette tra i lavandini."]
      },
      retata: {
        ok: ["Il blitz invade l'autogrill e controlla i camion. Nessuno apre le cabine dei bagni: {A} dorme sul water.",
          "I cani poliziotto fiutano i panini e si fermano al bancone. La squadra rinuncia al bagno e {A} non respira."],
        perde: ["Il blitz non apre le cabine, ma la pulizia notturna avverte: il bagno di {A} non può più essere usato."],
        ferito: ["Un agente entra per lavarsi le mani e vede nello specchio una porta socchiusa e un volto: è {A}."],
        male: ["Il cane si ferma davanti a una cabina chiusa da due ore e abbaia. Un agente la apre e {A} finisce dentro. ¦ Occupato."]
      } },
    "Cassonetto dei Vestiti Usati": { tag: "",
      perquisizione: {
        ok: ["Gli agenti guardano il cassonetto giallo e lo ignorano: «roba da donare». {A} sta dentro, tra le giacche.",
          "La polizia sa che nei cassonetti dei vestiti non c'è mai niente. {A} sorride in mezzo alle gonne."],
        perde: ["Il cassonetto non svela {A}, ma arriva il camion della raccolta: bisogna saltare fuori. Nascondiglio finito."],
        ferito: ["Un agente butta una busta di vestiti nel cassonetto e una mano la prende: la mano è quella di {A}. ¦ Scambio di cortesie."],
        male: ["Un agente butta un maglione vecchio nel cassonetto e una voce dice «grazie». Dentro c'è {A}. Manette."]
      },
      retata: {
        ok: ["Il blitz controlla portoni e cortili ma non il cassonetto in strada. {A} dorme tra i cappotti, al caldo.",
          "I cani fiutano il sapone dei vestiti e starnutiscono. Nessuno apre il cassonetto e {A} resta dentro."],
        perde: ["Il blitz non apre il cassonetto, ma un cane l'ha segnato: {A} deve cambiare vestiario e nascondiglio."],
        ferito: ["Una torcia illumina l'apertura del cassonetto e un guanto che sbuca: nei rapporti c'è {A}."],
        male: ["Il cane abbaia al cassonetto giallo, l'agente lo apre e trova {A} con una sciarpa in testa. Manette."]
      } },

    // ---------------- LE CARTE IN PIÙ (25 dic 2026: 100 per round) ----------------
    "Orologiaio di Precisione": { tag: "s", caveau: {
      ok: ["Il caveau ha la serratura a tempo: l'orologiaio la anticipa di un'ora e {A} trova già aperto. ¦ Ora legale.",
        "Tre rotelline smontate e il portone del caveau si arrende in perfetto silenzio: {A} esce col bottino. ¦ Neanche un tic."],
      scappa: ["Dentro il caveau l'orologiaio trova un pendolo antico, se lo abbraccia e pianta {A} per restaurarlo. ¦ Amore a prima corda."],
      ferito: ["L'orologiaio scorda la sua lente nel caveau: sull'astuccio c'è il biglietto da visita di {A}. ¦ Precisione svizzera, memoria no."] },
      indagine: {
      ok: ["L'orologiaio manda avanti l'orologio della banca: per il commissario, durante il colpo {A} era al bar.",
        "L'orologiaio sposta di venti minuti la pendola del bar e {A} ha un alibi perfetto. ¦ Precisione svizzera."],
      scappa: ["Un interrogatorio fissato alle nove, il commissario arriva alle dieci: l'orologiaio, offeso, molla {A}. ¦ Non tollera i ritardi."],
      ferito: ["Un ticchettio nel caveau attira il commissario: è un orologio appena riparato, con la ricevuta di {A}."],
      male: ["L'orologiaio giura che il commissario torna alle sei: torna alle cinque, proprio da {A}. Manette. ¦ Che precisione."] } },
    "Regista di Colossal": { caveau: {
      ok: ["La guardia vede luci e ciak, crede che al caveau girino un film e tiene la porta a {A}. ¦ Senza copione.",
        "«Silenzio, si gira!»: in banca credono tutti al film e {A} porta fuori il bottino nelle casse di scena."],
      scappa: ["A caveau aperto, il regista decide che la scena merita un seguito, se ne va a scriverlo e saluta {A}. ¦ Sequel in vista."],
      ferito: ["Il regista pretende un primo piano davanti al caveau: ora la telecamera ha un bel ritratto di {A}. ¦ E con la luce giusta."] },
      indagine: {
      ok: ["Il commissario chiede dov'era {A}: il regista mostra il filmato, girato bene, di una cena mai avvenuta. ¦ Due minuti di applausi.",
        "Cinquanta comparse giurano al commissario di aver recitato con {A} tutta la notte. ¦ Pagate a panini."],
      scappa: ["In commissariato il regista trova le facce giuste per un poliziesco, resta a fare provini e lascia {A}. ¦ Il primo provino è il commissario."],
      ferito: ["L'alibi filmato è perfetto, ma nei titoli di coda c'è scritto: «Grazie a {A} per la rapina»."],
      male: ["Il regista dà una parte al commissario, che entra in scena con manette vere e arresta {A}. ¦ Buona la prima."] } },
    "Attrice di Teatro": { caveau: {
      ok: ["Travestita da direttrice, l'attrice ordina di aprire il caveau: il custode scatta e {A} fa il pieno.",
        "Un pianto disperato nell'atrio: le guardie corrono a consolare l'attrice e intanto {A} svuota il caveau. ¦ Che scena."],
      scappa: ["Il monologo davanti al caveau riesce così bene che l'attrice parte in tournée e lascia {A} senza saluti."],
      ferito: ["L'attrice chiude la recita con un inchino e presenta il cast alle telecamere: c'è anche {A}. ¦ Applausi."] },
      indagine: {
      ok: ["L'attrice si finge zia di {A} e giura al commissario che giocavano insieme a tombola: caso chiuso. ¦ Zia di primo grado.",
        "Le lacrime a comando dell'attrice commuovono il commissario, che chiude il fascicolo di {A}."],
      scappa: ["Il commissario non applaude nemmeno una volta: l'attrice, ferita nell'orgoglio, cambia città e lascia {A}. ¦ Senza pubblico non si lavora."],
      ferito: ["La deposizione fila liscia finché l'attrice chiede al commissario di salutarle {A}. Lui prende nota. ¦ Un saluto di troppo."],
      male: ["Al secondo interrogatorio l'attrice sbaglia personaggio, il commissario se ne accorge e arresta {A}."] } },
    "Campionessa Mondiale di Scacchi": { tag: "s", caveau: {
      ok: ["La scacchista prevede ogni giro di ronda dodici mosse prima: {A} lascia il caveau col sacco pieno. ¦ Arrocco compreso.",
        "Un passo a sinistra, due avanti: seguendo la scacchista {A} attraversa il caveau tra i sensori. ¦ Matto."],
      scappa: ["Troppo facile: davanti al caveau aperto la scacchista sbadiglia, pianta {A} e va a cercarsi un avversario. ¦ Scacco alla noia."],
      ferito: ["La scacchista disegna il piano sul muro, come una partita, e tra le pedine scrive il nome di {A}."] },
      indagine: {
      ok: ["Il commissario crede di stringere il cerchio, ma la scacchista gli offre un falso indizio: {A} respira.",
        "A ogni domanda del commissario c'è già la risposta: la scacchista ha preparato {A} fino alla mossa trenta. ¦ Ha studiato pure le pause."],
      scappa: ["Che dilettante, questo commissario: la scacchista, annoiata a morte, abbandona {A} a metà partita."],
      ferito: ["Un pedone dimenticato sul posto porta incisa un'iniziale: il commissario la collega a {A}."],
      male: ["La scacchista e {A} aspettano il commissario alla porta, ma quello entra dalla finestra: manette. ¦ Scorretto."] } },
    "Ex Direttore della Banca": { caveau: {
      ok: ["La chiave di riserva sta ancora dietro il ritratto in corridoio: l'ex direttore la porge a {A}. ¦ Classico.",
        "Il codice del caveau non è mai cambiato: l'ex direttore lo digita a occhi chiusi e {A} riempie le borse."],
      scappa: ["Rientrato nel suo vecchio ufficio, l'ex direttore si commuove, si siede alla scrivania e congeda {A}. ¦ La sedia gli mancava."],
      ferito: ["Per vizio l'ex direttore compila il registro del caveau e annota l'ingresso di {A}. Con tanto di ora. ¦ Le vecchie abitudini."] },
      indagine: {
      ok: ["L'ex direttore dimostra al commissario che i conti erano sbagliati da anni: nessun furto, {A} respira.",
        "Il commissario si fida dell'ex direttore, che accusa un vecchio cliente: la pista di {A} si spegne."],
      scappa: ["Per il commissario l'ex direttore è il primo sospettato: prende un treno e di {A} non vuol più sapere."],
      ferito: ["Tra le carte consegnate al commissario, l'ex direttore infila per sbaglio la rubrica col numero di {A}."],
      male: ["Il ritratto in corridoio non mente: il commissario riconosce l'ex direttore, lo segue e trova {A}. Cella."] } },
    "Restauratrice di Quadri": { tag: "s", caveau: {
      ok: ["La restauratrice piazza davanti al caveau una tela che copia il muro: la guardia passa oltre, {A} lavora.",
        "Col solvente per cornici la restauratrice ammorbidisce la vecchia serratura: il caveau si apre per {A}."],
      scappa: ["Nel caveau c'è una crosta del Seicento da salvare: la restauratrice se la porta via e molla {A}. ¦ L'arte prima di tutto."],
      ferito: ["Sulla porta del caveau restano ditate di vernice blu e un anello: dentro c'è inciso il nome di {A}."] },
      indagine: {
      ok: ["La restauratrice lascia un quadro falso: il commissario indaga su un pittore e {A} resta fuori.",
        "Con due pennellate sulla foto delle telecamere, al posto di {A} ora c'è una colonna molto elegante."],
      scappa: ["Il commissario chiede alla restauratrice l'identikit del ladro: lei si spaventa e molla {A}."],
      ferito: ["L'alibi dipinto è splendido, ma il commissario gratta un angolo e sotto spunta il nome di {A}."],
      male: ["Il quadro falso ha la vernice ancora fresca: il commissario ci lascia il dito, capisce tutto e arresta {A}. ¦ Asciugatura: quattro giorni."] } },
    "Acrobata del Circo": { caveau: {
      ok: ["Appesa a un cavo, l'acrobata passa sopra i laser del caveau e cala il bottino nelle mani di {A}. ¦ Senza rete.",
        "Il condotto d'aria è strettissimo, ma l'acrobata si piega in tre, apre il caveau da dentro e fa entrare {A}."],
      scappa: ["Un salto così bello che l'acrobata lo vuole fare davanti a un pubblico: torna sotto il tendone senza {A}. ¦ Mancava il rullo di tamburi."],
      ferito: ["L'acrobata si inchina alla telecamera del caveau e indica {A} per dividere l'applauso. ¦ Gentile."] },
      indagine: {
      ok: ["Il commissario trova impronte sul soffitto, conclude che è uno scherzo e archivia la pista di {A}. ¦ Piedi sul soffitto: roba da matti.",
        "L'acrobata salta tra i balconi e recupera il suo volantino perso: il commissario non arriva a {A}."],
      scappa: ["Quando il commissario misura il condotto, l'acrobata prende il cavo, saluta {A} e scivola via dal lucernario."],
      ferito: ["Sfuggita al commissario dalla finestra, l'acrobata perde il biglietto del circo intestato a {A}."],
      male: ["L'acrobata cade dal cavo in braccio al commissario, col piano di {A} in tasca: manette."] } },
    "Esperto di Tunnel": { tag: "p", caveau: {
      ok: ["Dal negozio di tende accanto, il tunnel sbuca dritto nel caveau: {A} riempie la carriola e torna indietro. ¦ La carriola non fa domande.",
        "Scava, scava, ecco il pavimento del caveau: {A} sale, carica il bottino e richiude la piastrella."],
      scappa: ["Il tunnel sbuca in una cantina piena di salami: l'esperto si ferma lì a vita e {A} resta senza di lui. ¦ Ha trovato la sua miniera."],
      ferito: ["Per sbaglio lo scavo finisce nel bagno della guardia: sul tappetino restano le impronte di {A}."] },
      indagine: {
      ok: ["Il commissario segue la terra fino a un vivaio: l'esperto l'aveva sparsa lì apposta e {A} dorme sereno.",
        "In una notte il buco è riempito e piastrellato: il commissario tasta il pavimento e non arriva a {A}."],
      scappa: ["Appena sente la parola «ruspe» in commissariato, l'esperto molla pala e {A} e va a scavare altrove."],
      ferito: ["Nei calzini lasciati nello scavo ci sono terra, sassi e un'etichetta col nome di {A}."],
      male: ["L'uscita del tunnel dà proprio sotto la scrivania del commissario: {A} sbuca dritto nelle manette."] } },
    "Psicologa": { caveau: {
      ok: ["La psicologa telefona alla guardia e la fa parlare della mamma per un'ora: {A} svuota il caveau in pace.",
        "«Cosa prova davanti a quella porta?»: il custode si sfoga, apre il caveau e {A} ringrazia in silenzio. ¦ Piange pure la porta."],
      scappa: ["Il custode si confida così tanto che la psicologa lo porta in studio per curarlo e molla {A}."],
      ferito: ["Parlando col custode, la psicologa si lascia scappare «come dice {A}». Lui se lo annota."] },
      indagine: {
      ok: ["Sul lettino il commissario racconta la sua infanzia e, a fine seduta, di {A} non si ricorda più. ¦ Seduta riuscita.",
        "«E questa indagine come la fa sentire?»: il commissario scoppia a piangere e archivia il fascicolo di {A}. ¦ Si sente capito."],
      scappa: ["Il commissario vuole due sedute alla settimana, ben pagate: la psicologa accetta e saluta {A}. ¦ Cliente fisso."],
      ferito: ["La psicologa analizza il commissario, ma i suoi appunti restano sulla sedia: in cima c'è il nome di {A}."],
      male: ["Liberato dai suoi blocchi grazie alla psicologa, il commissario ragiona benissimo e arresta {A}."] } },
    "Campionessa di Memoria": { tag: "s", caveau: {
      ok: ["La campionessa ha visto il codice del caveau un mese fa, lo ricorda ancora e {A} fa il carico. ¦ Memoria da elefante.",
        "La campionessa di memoria sa i turni delle guardie al secondo: {A} entra nel caveau tra uno e l'altro."],
      scappa: ["Nel caveau la campionessa ricorda che {A} le deve venti euro dal duemila e, offesa, se ne va. ¦ Gli interessi sono alti."],
      ferito: ["Recitando il codice a voce alta davanti al citofono del caveau, la campionessa ci aggiunge: «Vieni, {A}»."] },
      indagine: {
      ok: ["La campionessa recita al commissario trecento targhe a caso: lui ci perde giorni e {A} resta fuori.",
        "La campionessa ricorda ogni parola del commissario: lui si confonde e lascia in pace {A}."],
      scappa: ["La campionessa, chiamata in tribunale, finge di non aver mai visto {A} e parte per sempre."],
      ferito: ["La campionessa ripassa il piano ad alta voce alle poste, nome di {A} compreso. Qualcuno annota."],
      male: ["Interrogata, la campionessa di memoria non riesce a dimenticare niente, neanche l'indirizzo di {A}: cella. ¦ Che dono terribile."] } },
    "Direttrice d'Orchestra": { caveau: {
      ok: ["Un cenno di bacchetta e il cric solleva la grata, un altro e {A} passa nel caveau. Tempo perfetto. ¦ Allegro con brio.",
        "La direttrice fa scattare la serratura quando il traffico fa più chiasso: {A} porta via il bottino."],
      scappa: ["Uno della banda sbaglia i tempi: la direttrice, furiosa, spezza la bacchetta e molla {A}. ¦ Le stecche non si perdonano."],
      ferito: ["Per il gran finale la direttrice chiama {A} per nome davanti al microfono del caveau. ¦ Bis."] },
      indagine: {
      ok: ["La direttrice fa provare i testimoni come un coro: cantano tutti che {A} era a teatro.",
        "La direttrice fa partire un coro in strada: il commissario si incanta e non nota {A}."],
      scappa: ["Il teatro dell'opera chiama proprio mentre il commissario bussa: la direttrice molla {A} e corre."],
      ferito: ["Il coro dei finti testimoni stona: uno si confonde e si lascia scappare il nome di {A}."],
      male: ["Il commissario ha orecchio: sente una nota falsa nell'alibi della direttrice e ammanetta {A}."] } },
    "Idraulico del Palazzo Accanto": { caveau: {
      ok: ["L'idraulico arriva al caveau dalle tubature e passa i sacchi di soldi a {A}.",
        "Chiusa l'acqua alla banca, le guardie vanno a controllare in cantina e {A} apre il caveau senza pubblico. ¦ Il contatore ringrazia."],
      scappa: ["Sotto il caveau l'idraulico scopre una perdita enorme: resta a ripararla a tariffa notturna e molla {A}. ¦ La notte si paga doppia."],
      ferito: ["Finito il lavoro nel caveau, l'idraulico lascia la fattura sul tavolo: intestata a {A}. ¦ Con l'IVA."] },
      indagine: {
      ok: ["Il commissario trova il pavimento bagnato, l'idraulico giura che è una vecchia perdita e {A} resta fuori.",
        "L'idraulico allaga l'ufficio del commissario: il fascicolo di {A} diventa una pappa illeggibile. ¦ Poltiglia senza prove."],
      scappa: ["Una caldaia da riparare a casa del commissario? L'idraulico si sente spiato, chiude tutto e lascia {A}."],
      ferito: ["Gli attrezzi dimenticati sotto la banca arrivano sul tavolo del commissario, con l'etichetta di {A}."],
      male: ["L'idraulico aggiusta un rubinetto al commissario, che trova tra gli attrezzi il piano e arresta {A}."] } },
    "Bibliotecaria": { tag: "s", caveau: {
      ok: ["In una vecchia mappa d'archivio c'è una porticina dimenticata: la bibliotecaria ci porta {A} al caveau.",
        "«Sssst!»: la bibliotecaria zittisce perfino l'allarme e {A} esce dal caveau in punta di piedi. ¦ Perfino le porte tacciono."],
      scappa: ["Nel caveau trova un libro raro mai restituito: la bibliotecaria corre a catalogarlo e dimentica {A}. ¦ Scatterà la multa."],
      ferito: ["La bibliotecaria dimentica nel caveau il segnalibro: è la tessera di {A}, pure scaduta. ¦ Ci mancava solo la mora."] },
      indagine: {
      ok: ["Il commissario chiede le piante in archivio: la bibliotecaria gli dà quelle di un'altra città. {A} ringrazia.",
        "La scheda dei prestiti dimostra che {A} leggeva in sala la sera del colpo. ¦ Silenziosamente."],
      scappa: ["La bibliotecaria non sopporta il vocione del commissario: si fa trasferire lontano e molla {A}."],
      ferito: ["Tra i libri dati al commissario c'è un foglietto a matita, con la pianta del caveau e il nome di {A}."],
      male: ["Dentro un libro restituito in ritardo il commissario trova il piano di {A}: altro che multa, manette."] } },
    "Postina che Conosce Tutti": { caveau: {
      ok: ["La postina trattiene il custode con una raccomandata da firmare e {A} svuota il caveau. ¦ Firma qui, prego.",
        "Alla porta di servizio la postina dice «sono io!», la guardia apre senza guardare e {A} entra dietro."],
      scappa: ["Consegnando nella notte, la postina scopre che il vicino della banca si sposa: corre a dirlo e lascia {A}. ¦ Il pettegolezzo non aspetta."],
      ferito: ["La postina non resiste e saluta {A} per nome sotto la telecamera del caveau. ¦ Buongiorno a tutti."] },
      indagine: {
      ok: ["Tre ore di pettegolezzi dopo, il commissario fugge dalla postina senza chiedere di {A}.",
        "Una cartolina dal mare, con timbro e francobollo giusti, dimostra al commissario che {A} era lontano."],
      scappa: ["Il commissario chiede alla postina chi frequenta {A}: lei teme guai e sparisce dalla banda."],
      ferito: ["Chiacchierando in coda, la postina si lascia scappare che {A} ha comprato tre valigie nuove. ¦ Valigie di lusso, poi."],
      male: ["La postina consegna per sbaglio al commissario il piano del colpo: {A} finisce in manette."] } },
    "Amministratore di Condominio": { caveau: {
      ok: ["L'amministratore ha le chiavi di tutti gli stabili, caveau compreso: trova quella giusta e {A} fa il pieno. ¦ Un mazzo da tre chili.",
        "L'amministratore chiama la guardia a una riunione sull'ascensore: il caveau resta tutto per {A}."],
      scappa: ["Il caveau è aperto, ma manca il numero legale: l'amministratore rinvia tutto, se ne va e molla {A}. ¦ Senza quorum non si ruba."],
      ferito: ["Per scrupolo l'amministratore verbalizza il colpo al caveau e tra i presenti scrive il nome di {A}."] },
      indagine: {
      ok: ["Il commissario si ritrova in assemblea condominiale fino all'alba e rinuncia a interrogare {A}. ¦ Punto due: le biciclette.",
        "A verbale c'è che {A} discuteva di grondaie, con firma e millesimi. Il commissario non può obiettare."],
      scappa: ["Le domande del commissario sui conti delle scale lo agitano: l'amministratore si dimette e lascia {A}."],
      ferito: ["Nella pila di verbali consegnati al commissario ce n'è uno di troppo: «Spartizione del bottino di {A}»."],
      male: ["Con le ricevute in ordine, l'amministratore dà al commissario pure quella del piede di porco di {A}: cella."] } },
    "Commercialista": { tag: "s", caveau: {
      ok: ["La commercialista entra in banca «per la chiusura dei conti», apre il caveau e {A} incassa il saldo. ¦ Con ricevuta.",
        "Controllando le bollette, la commercialista sa quando l'allarme è in manutenzione: {A} passa dal caveau."],
      scappa: ["Contando il bottino, la commercialista scopre quante tasse ci sarebbero da pagare e scappa da {A}. ¦ Aliquota spaventosa."],
      ferito: ["La commercialista si fa fare la fattura per la torcia del colpo, e la intesta a {A}."] },
      indagine: {
      ok: ["Ogni euro di {A} ha una fattura: il commissario sfoglia tre faldoni, i numeri tornano e saluta.",
        "Alla domanda sui soldi nuovi la commercialista mostra un rimborso arretrato: {A} ha le carte in regola."],
      scappa: ["Il commissario nomina la finanza e la commercialista, pallida, chiude lo studio e abbandona {A}."],
      ferito: ["I conti tornano fin troppo bene: il commissario si insospettisce e cerchia il nome di {A}. ¦ La perfezione puzza."],
      male: ["Una voce in bilancio dice «colpo in banca, quota di {A}». Il commissario ringrazia e mette le manette."] } },
    "Barista di Fronte alla Banca": { caveau: {
      ok: ["Il barista porta il solito caffè lungo alla guardia, che esce a berlo: {A} entra nel caveau. ¦ Offre la casa.",
        "Alle undici la guardia va sempre a pagare il conto: il barista la trattiene sul resto e {A} svuota il caveau. ¦ Mancavano venti centesimi."],
      scappa: ["Il bar si riempie per una partita a mezzanotte: il barista lascia il caveau, torna al bancone e molla {A}. ¦ La partita è la partita."],
      ferito: ["Sulla cassaforte resta un vassoio col conto aperto di {A}: il barista se l'è scordato."] },
      indagine: {
      ok: ["Uno scontrino con l'ora esatta dimostra al commissario che {A} cenava dall'altra parte della città.",
        "Il commissario al bancone si beve le chiacchiere del barista: la colpa è di uno col cappello, non di {A}."],
      scappa: ["Un commissario come cliente fisso, al bancone tutto il giorno: il barista, coi nervi a pezzi, lascia {A}."],
      ferito: ["Sul tovagliolo dato al commissario c'è ancora la piantina della banca, firmata da {A} sotto il logo del bar."],
      male: ["Il barista dà di resto al commissario una banconota del caveau: si risale a {A}, manette."] } },
    "Guida Turistica": { tag: "r", caveau: {
      ok: ["La guida fa fotografare la facciata a trenta turisti, la guardia esce a sgridarli e {A} entra nel caveau.",
        "Dal vecchio passaggio delle suore, che la guida racconta a tutti, si va al caveau: {A} fa il pieno. ¦ Visita guidata con bottino."],
      scappa: ["Il gruppo di turisti reclama il pranzo: la guida alza l'ombrellino, li porta via e lascia {A} al caveau. ¦ La pausa pranzo è sacra."],
      ferito: ["«Ed ecco il caveau, a destra {A}», annuncia la guida col megafono. Qualcuno fotografa."] },
      indagine: {
      ok: ["Venti turisti giurano al commissario che {A} era nel giro in carrozza. Parlano sette lingue, nessuno ritratta. ¦ Tutti con lo stesso cappellino.",
        "La guida tiene il commissario tre ore davanti a un pozzo antico: la pista di {A} si raffredda."],
      scappa: ["Il commissario chiede la licenza da guida: lei, che non ne ha mai avuta una, scappa e pianta {A}."],
      ferito: ["Un turista mostra al commissario la foto ricordo della serata: dietro l'ombrellino sorride {A}."],
      male: ["«Venite, il covo dei ladri!»: per dare colore al giro la guida ci porta il commissario. {A} finisce dentro."] } },
    "Vigile in Pensione": { caveau: {
      ok: ["Il vigile conosce i turni delle pattuglie: nel buco tra le due e le tre {A} svuota il caveau.",
        "Col vecchio fischietto il vigile spedisce le volanti dalla parte sbagliata e {A} svuota il caveau."],
      scappa: ["Un'auto in doppia fila davanti alla banca: il vigile non resiste, va a fare la multa e lascia {A}. ¦ Il dovere chiama."],
      ferito: ["Per principio il vigile multa anche il furgone della banda e sul verbale scrive il nome di {A}."] },
      indagine: {
      ok: ["Il vigile porta i cornetti ai vecchi colleghi: il rapporto su {A} finisce in fondo alla pila.",
        "Un collega, convinto dal vigile, giura che {A} era in coda al mercato: caso chiuso."],
      scappa: ["Il commissario fa giurare il vigile sul vecchio distintivo: lui non può mentire e molla {A}. ¦ Il distintivo non perdona."],
      ferito: ["«Quella sera aiutavo {A}», si vanta il vigile, e il commissario prende nota."],
      male: ["Il vigile fischia davanti al covo: il commissario, suo vecchio allievo, lo riconosce e arresta {A}."] } },
    "Manutentore di Ascensori": { caveau: {
      ok: ["Dal vano dell'ascensore il manutentore scende fino al caveau: {A} si cala dietro di lui e riempie le sacche.",
        "Col cartello «fuori servizio» le guardie fanno sei piani a piedi: {A} ha tutto il tempo di aprire il caveau. ¦ Piano terra: saccheggio."],
      scappa: ["A metà colpo il manutentore resta incantato da un motore d'epoca nel vano e pianta {A} per smontarlo. ¦ Motore del '58, che gioiello."],
      ferito: ["Il manutentore perde nel caveau la targhetta: sul retro c'è scritto a penna il numero di {A}."] },
      indagine: {
      ok: ["L'ascensore è guasto, il commissario fa sei piani a piedi e arriva senza più domande su {A}. ¦ Musichetta compresa.",
        "Il registro degli ascensori prova che quella sera nessuno salì in banca: il commissario depenna {A}."],
      scappa: ["Alla domanda su chi aveva la chiave del vano, il manutentore prende le scale e abbandona {A}."],
      ferito: ["Sul registro di manutenzione, consegnato al commissario, c'è una nota: «Richiamare {A} dopo il colpo»."],
      male: ["{A} entra in ascensore col sacco e ci trova il commissario: due piani di domande, poi le manette."] } },
    "Dj di Provincia": { tag: "r", caveau: {
      ok: ["Il dj accanto pompa i bassi così forte che lo scatto del caveau non lo sente nessuno: {A} incassa.",
        "La sirena dell'allarme finisce nel ritornello: la gente balla, le guardie pure, {A} esce dal caveau."],
      scappa: ["La pista è piena e chiedono il bis: il dj lascia {A} al caveau e torna alla consolle per sempre. ¦ La consolle non aspetta."],
      ferito: ["Dal palco il dj manda una dedica: «Questa è per {A} che sta nel caveau!». Qualcuno alza il telefono."] },
      indagine: {
      ok: ["Il commissario trova trecento persone sicure di aver ballato con {A} fino all'alba.",
        "Interrogato, il dj risponde coi dischi: il commissario esce col mal di testa e senza il nome di {A}."],
      scappa: ["Senza casse, sequestrate per le indagini, il dj carica il mixer e lascia {A}."],
      ferito: ["Sulla registrazione della serata, tra un brano e l'altro, si sente «Vai, {A}!»."],
      male: ["Il dj mette il pezzo preferito di {A}, che balla sul palco proprio davanti al commissario: manette. ¦ Il ballo tradisce."] } },
    "Quello che Ha Paura di Tutto": { caveau: {
      ok: ["Il fifone controlla tre volte ogni filo del caveau, scopre l'allarme e {A} lo evita. ¦ Meglio quattro volte.",
        "Al primo bip il fifone sviene sul pulsante giusto: il caveau si apre e {A} lo trascina fuori col bottino."],
      scappa: ["Un topo attraversa il caveau: il fifone urla, corre fino al paese della mamma e di {A} non vuol sapere. ¦ Era un topo piccolo."],
      ferito: ["Tremando nel caveau, il fifone fa cadere il portafortuna: c'è incisa la dedica di {A}."] },
      indagine: {
      ok: ["Il fifone aveva bruciato ogni bigliettino per paura: il commissario non trova niente che porti a {A}.",
        "Appena il commissario apre bocca, il fifone sviene. Niente deposizione, niente nome di {A}. ¦ Sonni tranquilli, per modo di dire."],
      scappa: ["Il commissario suona alla porta: il fifone esce dal retro, prende il primo treno e molla {A}."],
      ferito: ["«Non conosco nessuno, men che meno {A}», giura venti volte il fifone. Il commissario segna."],
      male: ["Per la paura di dormire da solo, il fifone invita il commissario a casa di {A}. Lui accetta, con le manette."] } },
    "Il Nonno che Racconta Sempre la Stessa Storia": { caveau: {
      ok: ["Il nonno attacca la storia del militare e la guardia scappa a prendere aria: {A} incassa. ¦ Nessuno regge fino in fondo.",
        "Raccontando del '62, il nonno gira la manopola del caveau per abitudine e si apre: {A} ringrazia."],
      scappa: ["La guardia chiede come va a finire la storia: il nonno si siede lì a raccontarla e {A} resta senza di lui. ¦ Il finale è tra tre ore."],
      ferito: ["Nella storia del nonno entra «il mio amico {A}, bravissimo coi caveau». La guardia, sveglissima, annota."] },
      indagine: {
      ok: ["Dopo mezz'ora di naja il commissario scappa dalla stanza e la domanda su {A} non arriva mai. ¦ Si salvi chi può.",
        "Il nonno ripete cento volte che quella sera giocava a briscola con {A}: il commissario ci crede."],
      scappa: ["Il commissario cambia argomento: il nonno si offende a morte, prende il cappello e lascia {A}."],
      ferito: ["Alla decima ripetizione il nonno aggiunge un finale nuovo: «e il resto lo sa {A}». Il commissario annota."],
      male: ["Il commissario ha un nonno uguale, non si fa distrarre dalla storia e arresta {A}."] } },
    "Quello che Arriva Sempre Tardi": { caveau: {
      ok: ["Il ritardatario arriva un'ora dopo, a ronda già passata: apre il caveau e {A} incassa. ¦ Il tempismo è tutto.",
        "La banda aspetta il ritardatario così tanto che intanto l'allarme va in manutenzione: {A} incassa."],
      scappa: ["Il ritardatario arriva a caveau già vuoto, si offende perché non l'hanno aspettato e lascia {A}. ¦ Offesa imperdonabile."],
      ferito: ["Il ritardatario arriva a banca aperta e chiede alla cassiera dov'è {A}. Lei si segna il nome."] },
      indagine: {
      ok: ["Dieci persone giurano di aver aspettato il ritardatario tutta la sera insieme a {A}: alibi di ferro.",
        "Il ritardatario non arriva all'interrogatorio: il commissario se ne va e {A} resta fuori. ¦ Ci vediamo domani."],
      scappa: ["Il ritardatario arriva puntuale dal commissario, si spaventa di se stesso, cambia vita e molla {A}."],
      ferito: ["Il ritardatario irrompe in commissariato: «Scusa {A}, dopo il colpo ho perso l'autobus!» ¦ Il commissario prende nota."],
      male: ["Il ritardatario doveva avvisare {A} dell'arrivo del commissario: chiama a manette già scattate."] } },
    "Il Poeta di Quartiere": { caveau: {
      ok: ["Il poeta declama sotto la finestra, le guardie si affacciano a zittirlo e {A} apre il caveau.",
        "Per il caveau il poeta scrive un'ode: il vecchio custode si commuove, va a cercare un fazzoletto, {A} entra. ¦ Rime da lacrime."],
      scappa: ["Davanti alla cassaforte il poeta trova l'ispirazione della vita, corre a casa a scriverla e lascia {A}. ¦ La musa è più forte."],
      ferito: ["Sulla porta del caveau il poeta lascia un biglietto d'amore in rima, e la rima è col nome di {A}."] },
      indagine: {
      ok: ["Sul posto c'è una poesia che parla solo di gabbiani: il commissario si perde e non arriva a {A}.",
        "Al verbale il poeta risponde in endecasillabi: il commissario non trascrive una riga e {A} si salva."],
      scappa: ["«Rime scontate», sentenzia il commissario: il poeta, distrutto, va in eremitaggio e lascia {A}."],
      ferito: ["Il nuovo sonetto sul muro della caserma comincia con «O {A}, ladro gentile». Il commissario lo fotografa."],
      male: ["Il poeta recita al commissario la ballata del colpo: il primo verso è il nome di {A}. Manette."] } },
    "Quello che Chiede Scusa a Tutti": { caveau: {
      ok: ["Il tipo delle scuse dà il cambio alla guardia: lei ringrazia, va a casa e {A} apre il caveau. ¦ L'educazione apre le porte.",
        "Chiede scusa al sistema d'allarme digitando il codice, e il caveau si apre piano: {A} porta fuori le borse."],
      scappa: ["Il rimorso lo assale nel caveau: rimette la sua parte a posto, si scusa con {A} e torna a casa per sempre."],
      ferito: ["Nel caveau lascia un biglietto di scuse educatissimo, firmato anche a nome di {A}."] },
      indagine: {
      ok: ["Il commissario riceve così tante scuse per l'ora tarda che si dimentica di chiedere di {A}.",
        "Si scusa perfino con la sedia dell'interrogatorio: il commissario lo giudica innocuo e {A} resta fuori. ¦ La sedia non ha risposto."],
      scappa: ["Per scusarsi con la banca di persona parte con un mazzo di fiori e molla {A}."],
      ferito: ["«Mi scusi se non parlo di {A}», dice al commissario, che sorride e apre un fascicolo nuovo."],
      male: ["Pentito di una bugia, il tipo delle scuse dice tutto al commissario e lo porta fino a casa di {A}: manette."] } },
    "Lo Stagista al Primo Giorno": { caveau: {
      ok: ["Nessuno sa chi sia: lo stagista entra con un vassoio di caffè, finisce nel caveau e {A} ritira il bottino. ¦ Latte o zucchero?",
        "Il custode pensa sia il nuovo assunto e gli spiega dove si apre il caveau. {A} prende appunti."],
      scappa: ["La banca gli offre un contratto vero, con buoni pasto: lo stagista accetta subito e lascia {A}. ¦ Coi buoni pasto non si discute."],
      ferito: ["Lo stagista fotocopia il piano in banca e lascia l'originale nella macchina: in cima c'è il nome di {A}."] },
      indagine: {
      ok: ["Il commissario cerca lo stagista, ma nessuno ne sa il nome: la pista verso {A} finisce lì.",
        "Mandato a fare fotocopie in commissariato, lo stagista tritura per sbaglio il fascicolo di {A}. ¦ Zelante."],
      scappa: ["Quando minacciano di chiamare la scuola, lo stagista impallidisce e scappa via da {A}."],
      ferito: ["«Commissario, ha visto il mio badge? C'è scritto ospite di {A}», chiede lo stagista."],
      male: ["Lo stagista porta il caffè al commissario e chiacchiera: «{A} lo prende dolce dopo ogni colpo». Manette."] } },
    "Quello che Ha Sempre Fame": { caveau: {
      ok: ["Ordina la pizza all'ingresso della banca, la guardia va a discutere col fattorino e {A} apre il caveau. ¦ Margherita, senza fretta.",
        "L'affamato cerca merendine e trova la leva dell'allarme dietro il distributore: la spegne e {A} passa."],
      scappa: ["Nel caveau trova i cioccolatini del direttore, decide che è la vita giusta e lascia {A} col sacco. ¦ Fondente al settanta."],
      ferito: ["Dal caveau parte una scia di briciole fino al portone: in fondo c'è il tovagliolo col nome di {A}. ¦ Pollicino della rapina."] },
      indagine: {
      ok: ["Il commissario riceve la sua pizza preferita, pensa solo a mangiare e il fascicolo di {A} si ferma.",
        "Il ragazzo della rosticceria ricorda che {A} era lì a mangiare arancini per tre ore. ¦ Credibilissimo."],
      scappa: ["Un'ora di interrogatorio senza un panino è troppo: molla {A} e prende il primo treno per casa."],
      ferito: ["Sul tavolo del commissario resta una busta di patatine unta, con dietro l'elenco spese di {A}."],
      male: ["Il commissario offre cannoli all'affamato in cambio di un nome: al terzo gli scappa proprio quello di {A}."] } },
    "Quello che Starnutisce Sempre": { tag: "r", caveau: {
      ok: ["Il suo starnuto copre esattamente lo scatto della serratura: la guardia dice «salute» e {A} passa. ¦ Salute a te e al bottino.",
        "Per la polvere starnutisce verso il corridoio: le guardie vanno a cercare i fazzoletti e {A} riempie i sacchi. ¦ Etciù strategico."],
      scappa: ["La polvere del caveau è troppa: tra uno starnuto e l'altro fugge in montagna e di {A} non vuole saperne. ¦ Allergia al crimine."],
      ferito: ["Starnutendo perde il pacchetto di fazzoletti nel caveau: sopra, scritto a penna, c'è il nome di {A}."] },
      indagine: {
      ok: ["Gli starnuti fanno volare le carte del commissario dalla finestra: il foglio di {A} finisce nel fiume.",
        "Per i troppi starnuti il commissario sta lontano, chiude in tre minuti e non arriva a {A}."],
      scappa: ["Una stanza piena di gatti per l'interrogatorio: starnutisce fino alle lacrime e abbandona {A}."],
      ferito: ["Il commissario trova un fazzoletto nel caveau: il cartellino della lavanderia è intestato a {A}."],
      male: ["La telecamera della banca ha registrato lo starnuto: il commissario lo riconosce e ammanetta {A}."] } },
    "L'Animatore del Villaggio": { tag: "r", caveau: {
      ok: ["«Tutti insieme!»: l'animatore trascina guardie e passanti nel ballo di gruppo e {A} apre il caveau. ¦ Mani in alto, tutti a ballare.",
        "Con il microfono l'animatore annuncia il quiz a premi: il custode corre a partecipare e {A} incassa. ¦ Montepremi: un prosciutto."],
      scappa: ["Il gioco aperitivo gli manca troppo: a metà colpo saluta {A} e parte per la stagione al mare."],
      ferito: ["L'animatore fa fare a tutta la banca un coro col nome di {A}. La telecamera registra ogni cosa. ¦ Che affiatamento."] },
      indagine: {
      ok: ["L'animatore organizza in commissariato il trenino: il fascicolo di {A} finisce sotto una sedia.",
        "Cento vacanzieri giurano che {A} faceva il risveglio muscolare con l'animatore. ¦ A mezzanotte."],
      scappa: ["Il commissario si rifiuta di ballare: l'animatore, offeso, fa le valigie e lascia {A}."],
      ferito: ["Nel karaoke del commissariato l'animatore dedica la canzone a «{A}, il mio capo del colpo»."],
      male: ["Nel gioco delle sedie dell'animatore {A} finisce in braccio al commissario: scattano le manette."] } },
    "Quello che Conta con le Dita": { caveau: {
      ok: ["Il codice ha undici cifre: finite le dita passa ai piedi, ci prende al primo colpo e {A} apre il caveau. ¦ Il mignolino ha salvato tutto.",
        "Il socio conta male sulle dita e fa uscire {A} un minuto prima: la ronda passa un attimo dopo."],
      scappa: ["Dividendo il bottino sulle dita, gliene tocca la metà: la prende, scappa e lascia {A} a ricontare. ¦ La matematica non è sua."],
      ferito: ["Per non perdere il conto scrive sul muro del caveau le parti del bottino, e accanto il nome di {A}."] },
      indagine: {
      ok: ["Il commissario si fa spiegare le cifre, si ingarbuglia contando con lui e la pista di {A} finisce nel nulla.",
        "Il socio spiega l'alibi di {A} contando sulle dita per ore: il commissario si arrende e chiude il caso."],
      scappa: ["Il commissario chiede gli orari al socio, che finisce le dita, suda, molla {A} e sparisce."],
      ferito: ["Il foglio delle divisioni dato al commissario per errore dice «dieci a me, due a {A}»."],
      male: ["Il commissario conta bene le banconote sparite e i conti portano dritto a {A}: manette."] } },
    "Quello che Non Sa Dire Bugie": { caveau: {
      ok: ["La guardia chiede che ci fa lì: lui dice «svaligiamo il caveau», lei ride, lo saluta e {A} entra. ¦ Onestà premiata.",
        "Alla porta del caveau arrossisce tanto che la guardia va a prendergli un bicchiere d'acqua: {A} ne approfitta."],
      scappa: ["A colpo quasi fatto confessa a se stesso che non gli piace rubare: si toglie dai piedi e lascia {A}."],
      ferito: ["«Sei da solo?», chiede la guardia al caveau: lui non sa mentire e risponde «con {A}»."] },
      indagine: {
      ok: ["Il commissario chiede se ha rubato, lui dice sì: il commissario scoppia a ridere e libera {A} dai sospetti. ¦ Troppo semplice per essere vero.",
        "Racconta la verità con dettagli così strani che il commissario pensa a un romanzo e non cerca {A}."],
      scappa: ["Piuttosto che mentire al commissario, lui sceglie la fuga: lascia {A} e parte senza salutare."],
      ferito: ["Il commissario nomina {A} e il socio che non sa mentire arrossisce: finisce tutto a verbale."],
      male: ["«Dov'è {A}?», chiede il commissario, e il socio sincero dà via e numero civico: manette."] } },
    "Quello che Canticchia Sempre": { tag: "r", caveau: {
      ok: ["Il motivetto copre il bip dell'allarme: la guardia canticchia con lui e {A} svuota il caveau.",
        "Canticchiando trova il ritmo giusto della manopola: al ritornello il caveau si spalanca per {A}. ¦ Due giri a tempo di valzer."],
      scappa: ["Un talent cerca voci come la sua: molla il caveau a metà, scappa al provino e di {A} non si ricorda. ¦ Il giudice ha detto sì."],
      ferito: ["Nel caveau canta il nome di {A} sulla melodia del suo motivetto: la telecamera ha anche l'audio."] },
      indagine: {
      ok: ["Il commissario si ritrova il motivetto in testa, non riesce a pensare ad altro e archivia {A}.",
        "Sotto il suo fischiettio il commissario perde il filo delle domande: nel verbale non compare mai {A}."],
      scappa: ["Silenzio obbligato in commissariato: senza canzoni non resiste, saluta {A} e se ne va stonando."],
      ferito: ["In caserma canticchia senza pensarci: «Con {A} si va in banca». Il commissario batte il tempo e scrive."],
      male: ["Il commissario sente per strada la melodia registrata in banca: la segue e arriva a {A}."] } },
    "Quello che Disegna Male le Mappe": { caveau: {
      ok: ["La mappa è al contrario: seguendola al rovescio per errore, la banda arriva al caveau e {A} incassa. ¦ Due errori fanno un centro.",
        "Secondo il disegno il caveau è il bagno: lì dietro c'è la porta di servizio giusta e {A} passa."],
      scappa: ["Il socio segue la sua stessa mappa, finisce in un altro comune e non torna più da {A}. ¦ Altro che navigatore."],
      ferito: ["Dimentica la mappa nel caveau: in un angolo c'è la legenda, con una X e «casa di {A}»."] },
      indagine: {
      ok: ["Il commissario segue la mappa trovata in banca e arriva a un allevamento di capre: lontanissimo da {A}. ¦ Le capre non hanno visto niente.",
        "Il disegno del covo è così storto che il commissario perquisisce la gelateria e lascia in pace {A}."],
      scappa: ["Ridisegnare il percorso davanti al commissario è troppo: scoppia in lacrime e lascia {A}."],
      ferito: ["Sul retro della mappa consegnata al commissario c'è uno schizzo di {A}, brutto ma riconoscibile."],
      male: ["Il commissario capisce che la mappa va letta al contrario: segue la X e ammanetta {A}."] } },
    "Tuta da Autista di Ambulanza": { blocco: {
      ok: ["Gli agenti vedono la tuta da soccorritore e spostano le transenne: per {A} la corsia è libera. ¦ Che civiltà.",
        "«Comincia il mio turno in ambulanza!», grida {A}: l'agente alza la paletta e ferma tutti gli altri."],
      perde: ["Al blocco un tale ha un malore: {A} gli presta la tuta come coperta, indica l'ospedale e se la fila."],
      ferito: ["{A} passa, ma nomina un ospedale chiuso da anni: l'agente ci ripensa e dà l'allarme."],
      male: ["L'agente chiede di curargli il singhiozzo e {A} risponde «boh»: scattano le manette. ¦ Singhiozzo passato."] },
      identikit: {
      ok: ["In tv c'è una tuta arancione di spalle: ogni soccorritore è identico, e nessuno riconosce {A}.",
        "Il tg cerca «uno dell'ambulanza»: la gente pensa a chi l'ha soccorsa e non fa il nome di {A}. ¦ Gratitudine."],
      perde: ["In tv si vede lo strappo sul ginocchio della tuta: {A} la butta nel cassonetto prima del secondo servizio."],
      ferito: ["Un autista vero vede in tv la tuta rubata dal suo armadietto e si ricorda chi girava lì: {A}."],
      male: ["La lavandaia riconosce in tv la tuta ritirata da {A} e chiama: il commissario arriva con le manette."] } },
    "Divisa da Capotreno": { blocco: {
      ok: ["Alla richiesta dei documenti {A} fischia e vuole il biglietto: l'agente si fruga e fa cenno di andare.",
        "«Il regionale parte tra quattro minuti», spiega {A} agli agenti, e il posto di blocco si apre. ¦ Si fidano."],
      perde: ["Un agente pendolare vuole protestare per un ritardo: {A} scappa e gli lascia in mano giacca e berretto."],
      ferito: ["Un agente fanatico di treni fa passare {A}, ma nota i gradi sbagliati e si segna quella faccia."],
      male: ["L'agente chiede del prossimo treno: {A} giura che arriverà in orario. Nessuno ci crede: manette."] },
      identikit: {
      ok: ["In tv c'è un berretto da capotreno: i pendolari pensano solo ai ritardi, e nessuno riconosce {A}.",
        "L'identikit è un berretto e un fischietto: per chi prende il treno sono tutti uguali, e nessuno cerca {A}."],
      perde: ["La tv inquadra la matricola sul berretto: {A} lancia tutta la divisa su un vagone merci in partenza."],
      ferito: ["Un passeggero multato per finta riconosce il fischietto in tv e porta in caserma il ritratto di {A}."],
      male: ["Il commissario sale sul treno, trova {A} che oblitera biglietti e fa scattare le manette."] } },
    "Tuta da Ascensorista": { blocco: {
      ok: ["L'agente vede la tuta e chiede quando aggiusterà l'ascensore di sua mamma: {A} dice domani e passa.",
        "{A} attacca il cartello «fuori servizio» alla transenna: gli agenti, sconsolati, si spostano da soli."],
      perde: ["La cerniera della tuta si aggancia alla transenna: {A} sguscia fuori e lascia lì tuta e cacciavite."],
      ferito: ["Cade il cacciavite con l'etichetta di un condominio: {A} passa, ma ora la polizia sa dove chiedere."],
      male: ["L'agente fa riparare a {A} l'ascensore della questura: il tasto sbagliato porta dritto in cella."] },
      identikit: {
      ok: ["In tv una tuta appende un cartello «guasto»: la gente guarda solo il cartello e nessuno riconosce {A}.",
        "La città vede in tv l'ascensorista e si mette a parlare di guasti: nessuno pensa a {A}. ¦ Si parla di scale."],
      perde: ["Il tg zooma sulla toppa della ditta: {A} butta la tuta giù nel vano dell'ascensore, per sempre."],
      ferito: ["Il signore del quinto piano, salito a piedi con la spesa, ha visto bene chi era: {A}. E lo racconta."],
      male: ["Il commissario vede in tv {A} fare l'ascensorista in un palazzo senza ascensore: troppo strano, manette."] } },
    "Tuta da Giardiniere del Comune": { blocco: {
      ok: ["{A} si mette a potare la siepe accanto alle transenne: gli agenti passano dieci volte senza farci caso.",
        "Il soffiatore di {A} alza un polverone sul posto di blocco: tra uno starnuto e l'altro il varco è libero."],
      perde: ["La tuta resta impigliata nel roseto accanto al blocco: {A} passa oltre e la lascia a brandelli."],
      ferito: ["Il Comune non lavora di notte, e l'agente lo sa: {A} passa, ma la sua descrizione va a verbale."],
      male: ["L'agente guarda nel sacco delle foglie di {A}: in mezzo c'è il bottino. Arrivano le manette."] },
      identikit: {
      ok: ["La tv trasmette una siepe e mezzo rastrello: un giardiniere vale l'altro, e nessuno riconosce {A}.",
        "L'identikit dice «cappello di paglia e tuta verde»: in Comune vestono tutti così, nessuno sospetta di {A}."],
      perde: ["In tv si legge il numero della squadra sulla tuta: {A} la seppellisce in un'aiuola. ¦ Con sopra i gerani."],
      ferito: ["La pensionata che aspettava la siepe potata da mesi descrive {A} agli agenti con precisione commovente."],
      male: ["Il vero giardiniere vede in tv il suo soffiatore e indica il capanno dove dorme {A}: arresto all'alba."] } },
    "Tuta da Netturbino": { blocco: {
      ok: ["L'agente vede i sacchi neri, si tappa il naso e fa cenno di passare: cosa porta {A} non interessa.",
        "{A} passa il posto di blocco spazzando: i poliziotti alzano i piedi senza smettere di chiacchierare."],
      perde: ["Un sacco si rompe sulle scarpe dell'agente: {A} se la svigna e lascia tuta e puzza in mezzo alla strada."],
      ferito: ["Dal sacco di {A} scivola una banconota da cento: l'agente lascia correre, poi ci ripensa e dà l'allarme."],
      male: ["Un agente fruga proprio nel sacco di {A} in cerca di un anello perso: trova i soldi e tira fuori le manette."] },
      identikit: {
      ok: ["In tv c'è una schiena tra i cassonetti: chi porta via la spazzatura non lo guarda nessuno, e {A} è al sicuro.",
        "La polizia cerca qualcuno coi sacchi neri: tutti dicono di averne visti mille, nessuno nomina {A}."],
      perde: ["In tv la toppa a fiori sulla tuta fa scalpore: {A} la carica sul camion dei rifiuti e la saluta."],
      ferito: ["Il barista che ha offerto il caffè al netturbino ricorda la faccia di {A}, e anche l'odore."],
      male: ["Il commissario segue l'odore dalle immagini del tg fino al pianerottolo di {A}: sorride e ammanetta."] } },
    "Uniforme da Ufficiale di Marina": { blocco: {
      ok: ["L'agente vede i gradi dorati, scatta sull'attenti e dimentica il controllo: {A} saluta e va.",
        "{A} chiede all'agente dov'è il porto con aria severa: lui indica la strada e sposta le transenne."],
      perde: ["Al blocco {A} scivola in una pozza: il bianco diventa marrone e l'uniforme finisce nel fosso."],
      ferito: ["L'agente chiede il nome della nave: {A} dice «la Gondola» e quello, con un figlio in marina, dà l'allarme."],
      male: ["L'agente chiede un nodo da marinaio: {A} fa il fiocco delle scarpe. Manette. ¦ Due giri e doppio nodo."] },
      identikit: {
      ok: ["La tv mostra un'uniforme bianca e un berretto: la gente guarda i gradi e non riconosce {A}.",
        "La capitaneria ha mille ufficiali in bianco: l'indagine salpa a vuoto e {A} resta fuori."],
      perde: ["Il tg zooma sulla macchia di caffè sui bottoni d'oro: {A} affonda la divisa in fondo al laghetto."],
      ferito: ["Un venditore vede in tv quelle stellette storte: le ha vendute a {A}, e lo racconta alla polizia."],
      male: ["In capitaneria quell'ufficiale non esiste: il commissario sbarca a casa di {A} e chiude le manette."] } },
    "Camice da Veterinario": { blocco: {
      ok: ["Il cane poliziotto annusa il camice, trova i biscotti e si siede felice: {A} passa senza controllo.",
        "L'agente chiede del gatto che vomita: {A} dice «dieta» e riceve grazie e via libera. ¦ Parcella zero."],
      perde: ["Il gatto di un passante scappa dal trasportino e si arrampica su {A}: il camice a brandelli va buttato."],
      ferito: ["Il cane poliziotto vuole andare via con {A}: l'agente, geloso, dirama la descrizione di quella faccia."],
      male: ["L'agente fa visitare il cane della squadra: {A} gli misura la febbre sul naso. Ed ecco le manette."] },
      identikit: {
      ok: ["In tv c'è un camice verde con un cane in braccio: tutti guardano il cane, che è bellissimo, e non {A}.",
        "Il tg cerca un veterinario: sono tutti in ambulatorio con un gatto in mano. Nessuno cerca {A}."],
      perde: ["Il nome di un ambulatorio sul camice fa il giro dei tg: {A} lo trasforma in cuccia per un randagio."],
      ferito: ["La signora del bassotto visitato gratis riconosce in tv la voce di {A} e la imita in caserma."],
      male: ["Il veterinario del cane poliziotto vede in tv il suo camice e indica il portone di {A}: manette."] } },
    "Completo da Ambasciatore con la Fascia": { blocco: {
      ok: ["L'agente vede la fascia, fa un inchino e intona pure l'inno: {A} saluta con la mano e va.",
        "{A} parla una lingua inventata: senza interprete l'agente apre il varco, pur di non avere guai."],
      perde: ["Al blocco arriva l'ambasciatore vero con la stessa fascia: {A} la molla col completo e scappa in camicia."],
      ferito: ["Dopo mille inchini l'agente vuole un autografo: {A} firma col nome vero, e il foglio finisce a verbale."],
      male: ["«La capitale del suo paese?»: {A} risponde col nome di una pizza. Immunità finita, scattano le manette."] },
      identikit: {
      ok: ["In tv brilla una fascia coloratissima: la gente guarda solo quella e nessuno riconosce {A}.",
        "L'identikit parla di «un diplomatico elegante»: nessuno osa accusarne uno. Il nome di {A} non esce."],
      perde: ["La tv mostra il bottone d'oro mancante: {A} regala il completo a un teatrino e non lo rivede più."],
      ferito: ["Un interprete vede in tv quella stretta di mano molle e ricorda benissimo chi gliel'ha data: {A}."],
      male: ["L'ambasciata non ha mai sentito quel nome: il commissario suona da {A}, fa un inchino e ammanetta."] } },
    "Divisa da Controllore dell'Autobus": { blocco: {
      ok: ["{A} tira fuori il palmare delle multe: l'agente, col biglietto scaduto, guarda altrove e apre il varco.",
        "Gli agenti vedono la divisa, abbassano gli occhi e cercano l'abbonamento: {A} passa come un treno."],
      perde: ["Una vecchietta multata riconosce la divisa e rincorre {A}, che per scappare le lascia la giacca."],
      ferito: ["Come tesserino {A} mostra quello della palestra: passa, ma l'agente ricorda nome e foto."],
      male: ["L'agente è un abbonato e conosce tutti i controllori: {A} non è tra loro. Manette, senza sconti."] },
      identikit: {
      ok: ["In onda passa un controllore: chi ha viaggiato senza biglietto preferisce non ricordare niente di {A}.",
        "L'identikit ha solo cappello e palmare: nessuno guarda in faccia chi fa le multe, e {A} è al sicuro."],
      perde: ["Il tg legge la matricola sul taschino: {A} abbandona la divisa sul sedile in fondo alla linea 7."],
      ferito: ["Un ragazzo mostra ai poliziotti la finta multa scritta a mano da {A}. ¦ Con tanto di firma."],
      male: ["L'azienda dei bus vede il tg: quella faccia non lavora lì. La polizia ferma {A} al capolinea."] } },
    "Tuta da Tecnico della Fibra": { blocco: {
      ok: ["{A} mostra un cavo e promette internet tra dieci minuti: gli agenti, senza rete, spalancano il varco.",
        "L'agente supplica di dare un'occhiata al suo modem: {A} dice «torno subito» e non torna mai più."],
      perde: ["Gli agenti inseguono {A} per farsi aggiustare il wifi: per seminarli tocca mollare tuta e cavi."],
      ferito: ["{A} promette di richiamare e lascia il suo numero all'agente: ora la polizia sa dove cercare."],
      male: ["Chiamato a riparare la rete del blocco, {A} stacca la radio di servizio: silenzio e manette."] },
      identikit: {
      ok: ["In tv c'è qualcuno su un palo col cavo: ogni condominio ne aspetta uno, e nessuno riconosce {A}.",
        "In tv «il tecnico che è passato e non è tornato»: succede a tutti, e nessuno pensa a {A}."],
      perde: ["La tuta col logo arancione è su tutti gli schermi: {A} la infila in una centralina e chiude lo sportello."],
      ferito: ["La signora del terzo piano aspetta ancora internet, vede il tg e riconosce {A}. Chiama col fisso."],
      male: ["Il commissario aspetta il tecnico da un mese: quando vede {A} in tv corre a casa sua con le manette."] } },
    "Abito da Nonnina col Bastone": { blocco: {
      ok: ["L'agente prende {A} sottobraccio, fa attraversare il blocco alla nonnina e torna al suo posto. ¦ Che carino.",
        "{A} offre una caramella dalla borsetta: l'agente ringrazia, mastica e alza la sbarra."],
      perde: ["Una folata strappa scialle e parrucca grigia: {A} li lascia in strada e scappa con gambe da ragazzi."],
      ferito: ["La nonnina supera il blocco a passo di marcia: l'agente si segna quei piedi veloci e la faccia di {A}."],
      male: ["Il bastone cade e {A} lo riprende al volo con un salto da atleta: l'agente capisce e mette le manette."] },
      identikit: {
      ok: ["Uno scialle e una borsetta al telegiornale: chi accuserebbe una nonnina? Nessuno riconosce {A}.",
        "L'identikit è una nonna con gli occhiali: ognuno pensa alla propria, nessuno pensa a {A}."],
      perde: ["Il tg descrive lo scialle a rombi viola: {A} lo regala al gatto della vicina insieme al bastone."],
      ferito: ["Il ragazzo che ha aiutato la nonnina l'ha vista saltare i tombini e sa descrivere il viso di {A}."],
      male: ["La vera nonna riconosce in tv il vestito della domenica e il commissario porta le manette a {A}."] } },
    "Tuta da Lavavetri con l'Imbracatura": { blocco: {
      ok: ["{A} penzola sul palazzo sopra il blocco: gli agenti guardano le auto, mai in alto, e poi se ne vanno.",
        "{A} insapona tutto il parabrezza della volante: gli agenti ridono e strofinano, intanto il varco è libero."],
      perde: ["L'imbracatura si impiglia nella sbarra: {A} sgancia corde, secchio e spugna e fila via."],
      ferito: ["{A} si cala oltre il blocco, ma sul vetro della volante resta un'impronta perfetta nella schiuma."],
      male: ["L'agente fa pulire a {A} i vetri del quarto piano: gira tanto la testa che confessa tutto. Manette."] },
      identikit: {
      ok: ["La tv inquadra qualcuno appeso a un palazzo: tutti guardano l'altezza e nessuno la faccia di {A}.",
        "Il video mostra un secchio e una tuta piena di schiuma: nessuno riconosce {A}. ¦ Tutta schiuma, niente faccia."],
      perde: ["Il tg nota la scritta sull'imbracatura: {A} la lascia appesa al decimo piano, dove resta per sempre."],
      ferito: ["Un impiegato ricorda chi ha bussato al vetro del settimo piano chiedendo dell'ascensore: {A}."],
      male: ["Il commissario riconosce la finestra in tv, apre da dentro e trova {A} appeso: manette al volo."] } },
    "Completo da Geometra col Metro": { blocco: {
      ok: ["{A} stende il metro in mezzo al blocco e chiede di spostare le volanti di dodici centimetri: obbediscono.",
        "Col casco e la cartellina {A} scrive numeri a caso: l'agente teme una multa e fa segno di andare."],
      perde: ["Il metro si riavvolge di colpo nella cartellina e strappa la giacca: {A} molla tutto il completo."],
      ferito: ["L'agente chiede quanto è lunga la strada: {A} dice «tanto» e passa, ma lascia il suo biglietto da visita."],
      male: ["L'agente è un vero geometra e chiede la scala della mappa: {A} mostra una scala a pioli. Manette."] },
      identikit: {
      ok: ["Casco bianco e metro, dice il telegiornale: ogni marciapiede ha il suo geometra, e nessuno riconosce {A}.",
        "In tv c'è qualcuno chino su un tombino: a un geometra nessuno fa caso, e {A} è al sicuro."],
      perde: ["Il tg zooma sul casco con l'adesivo a papera: {A} lo lascia in una betoniera con tutto il completo."],
      ferito: ["Un signore in ansia per la veranda ha fissato a lungo {A}: ora descrive quella faccia in caserma."],
      male: ["Il commissario misura le foto del tg, trova il palazzo, suona da {A} e tira fuori le manette."] } },
    "Tuta da Sci con gli Occhiali": { blocco: {
      ok: ["Al posto di blocco l'agente vede solo occhialoni e sciarpa, pensa a una gita in montagna e fa passare {A}.",
        "È agosto e {A} si presenta in tuta da sci: l'agente suda solo a guardare e fa cenno di andare. ¦ Non voleva nemmeno sapere."],
      perde: ["L'agente chiede di abbassare la cerniera, che si incastra e si strappa fino ai piedi: {A} passa, la tuta no."],
      ferito: ["Al posto di blocco {A} passa, ma dalla tasca cade lo skipass con nome e foto. L'agente lo raccoglie."],
      male: ["L'agente fa scendere {A} dall'auto: con gli scarponi da sci non si scappa, e arrivano le manette. ¦ Scappare era fuori discussione."] },
      identikit: {
      ok: ["Il telegiornale mostra occhialoni e passamontagna: sotto può esserci chiunque, e nessuno pensa a {A}.",
        "Nelle foto della banca si vede una tuta da sci a luglio: tutti cercano tra le piste e nessuno pensa a {A}. ¦ Gli impianti sono chiusi."],
      perde: ["La tuta rossa è su tutti gli schermi: {A} la infila nel primo cassonetto e se ne va in maglietta."],
      ferito: ["Le telecamere inquadrano gli occhialoni a specchio, e nello specchio c'è riflesso il portone di casa di {A}."],
      male: ["Il telegiornale fa vedere il cartellino del noleggio sulla manica: il noleggiatore ha il nome di {A}. Manette."] } },
    "Kimono da Karate": { blocco: {
      ok: ["Al posto di blocco {A} fa un inchino così profondo che l'agente risponde con un inchino e apre la strada. ¦ Si sono inchinati tre volte.",
        "Sul kimono c'è la cintura nera: l'agente decide che è meglio non far perdere l'allenamento a {A} e saluta."],
      perde: ["La cintura si slaccia davanti alla paletta, il vento porta via il kimono nel fosso e {A} passa in canottiera."],
      ferito: ["Al posto di blocco {A} fa una mossa di karate, l'agente la filma per il figlio e il video va al commissario."],
      male: ["L'agente chiede una mossa di karate: {A} lancia un urlo, inciampa nella cintura e finisce in manette."] },
      identikit: {
      ok: ["L'identikit del telegiornale ha la fascia in fronte: senza fascia e kimono, {A} è un'altra persona.",
        "La foto mostra un kimono, ma in città c'è il raduno di karate: trecento sospetti e nessuno bada a {A}. ¦ Grazie, palestre."],
      perde: ["Il kimono è in prima serata con una macchia di sugo ben visibile: {A} lo brucia nel camino prima della sigla."],
      ferito: ["La telecamera riprende la scritta sulla schiena: è il nome della palestra di {A}. La polizia prende appunti."],
      male: ["Il maestro di karate guarda il telegiornale, riconosce quell'inchino sbilenco e chiama: la cella aspetta {A}. ¦ Sempre il solito piede sbagliato."] } },
    "Camice da Dentista con la Mascherina": { blocco: {
      ok: ["Al posto di blocco {A} con la mascherina chiede all'agente di dire «aaa»: lui stringe la bocca e fa passare.",
        "Visto il camice, l'agente giura che farà presto la pulizia dei denti e lascia andare {A} di corsa."],
      perde: ["Il poliziotto ha mal di denti e vuole il camice come garanzia dell'appuntamento: {A} glielo lascia e riparte."],
      ferito: ["Per non destare sospetti {A} lascia all'agente un biglietto per la visita, col suo numero vero sopra."],
      male: ["L'agente col mal di denti chiede quale sia il molare: {A} indica un canino. Scattano le manette. ¦ Almeno non ha usato il trapano."] },
      identikit: {
      ok: ["L'identikit del telegiornale è tutto mascherina e cuffietta: senza, nessuno riconosce {A}.",
        "La foto mostra un camice in banca: la città sospetta di tutti i dentisti, e {A} non lo è."],
      perde: ["Sul camice in televisione si legge il ricamo di uno studio: {A} lo taglia a pezzetti e ci lava i vetri."],
      ferito: ["La mascherina scivola mezzo secondo davanti alla telecamera: ora la polizia ha il naso e il mento di {A}."],
      male: ["Il telegiornale zooma sul taschino, dove c'è il tesserino della biblioteca di {A}. Arrivano le manette. ¦ Aveva anche un libro in ritardo."] } },
    "Divisa da Arbitro": { blocco: {
      ok: ["Al posto di blocco {A} tira fuori il cartellino giallo: l'agente ride, alza le mani e lascia passare.",
        "L'agente sta discutendo di un rigore col collega e chiede un parere a {A}, che dice «era netto» e se ne va."],
      perde: ["Un tifoso ancora offeso per domenica strappa la maglia nera: {A} se la svigna in canottiera tra le auto."],
      ferito: ["Al posto di blocco {A} passa, ma l'agente chiede un autografo sul taccuino, e la firma è quella vera."],
      male: ["L'agente è il papà di un portiere ammonito sabato: fruga finché trova il bottino e ammanetta {A}."] },
      identikit: {
      ok: ["In TV c'è un arbitro in banca: tutta Italia fischia lo schermo e nessuno guarda la faccia di {A}. ¦ Contano solo i rigori.",
        "Le telecamere riprendono un fischietto e una maglia nera: la polizia interroga il circolo arbitri, non {A}."],
      perde: ["La maglia finisce in televisione col numero sulla schiena: {A} la butta nello spogliatoio di un campetto."],
      ferito: ["Nel video si sente {A} fischiare la fine del colpo: al campetto riconoscono subito quel fischio stonato."],
      male: ["Dal taschino spunta in diretta il referto col nome di {A}: il commissario fischia e scattano le manette. ¦ Espulsione diretta."] } },
    "Poncho Impermeabile": { blocco: {
      ok: ["Sotto il diluvio passa una comitiva tutta in poncho giallo: l'agente ne conta venti e perde di vista {A}.",
        "Al posto di blocco il vento gonfia il poncho: l'agente crede a una mongolfiera e fa strada a {A}."],
      perde: ["Una raffica solleva il poncho di {A} sopra il lampione, proprio mentre l'agente dice «vada pure»."],
      ferito: ["Esce il sole e in strada si nota un solo poncho: l'agente si segna bene chi c'è sotto, cioè {A}."],
      male: ["L'agente chiede di aprire il poncho e da sotto rotolano mazzette fradice: {A} finisce nella volante. ¦ Impermeabile sì, i soldi no."] },
      identikit: {
      ok: ["Al telegiornale si vede un cappuccio che gocciola, ma nessun viso: nessuno pensa a {A}.",
        "La foto mostra il poncho che allo stadio vendono a migliaia: {A} si confonde in mezzo agli altri."],
      perde: ["Sul telegiornale il poncho ha una toppa a forma di papera inconfondibile: {A} lo abbandona su una panchina."],
      ferito: ["Sotto il cappuccio trasparente, la telecamera distingue il profilo di {A}. La polizia stampa l'immagine."],
      male: ["Il video segue le gocce dal caveau a un portone, dove il poncho di {A} è steso ad asciugare. Manette."] } },
    "Tuta da Apicoltore": { blocco: {
      ok: ["Al posto di blocco l'agente sente ronzare, ripensa all'ultima puntura e fa passare {A} a distanza.",
        "Un'ape vera cammina sul velo davanti al viso di {A} e l'agente fa segno da lontano: «Vada, vada, vada»."],
      perde: ["Uno sciame vero si innamora della tuta: {A} se la sfila di corsa e la lascia al posto di blocco."],
      ferito: ["L'agente vuole il miele a domicilio: {A}, senza pensarci, gli scrive l'indirizzo di casa."],
      male: ["L'agente è apicoltore e chiede di che razza sono le api: {A} risponde «gialle». Scattano le manette."] },
      identikit: {
      ok: ["Il telegiornale mostra un apicoltore davanti al caveau: tra velo e cappello, la faccia di {A} non si vede.",
        "La foto mostra solo velo e guantoni: la polizia interroga l'apicoltore del paese, non {A}. ¦ Parla solo di propoli."],
      perde: ["La tuta bianca è in ogni notiziario: {A} la appende allo spaventapasseri di un campo e se ne va."],
      ferito: ["Nel video della banca {A} alza il velo per grattarsi il naso. Alla polizia basta quel secondo."],
      male: ["La tuta ha l'etichetta della cooperativa del miele: il registro dei soci porta dritto a {A} e alle manette."] } },
    "Divisa della Banda Musicale": { tag: "r", blocco: {
      ok: ["Il posto di blocco è sulla strada della parata: l'agente saluta la fanfara e {A} sfila col resto della banda.",
        "L'agente chiede un assolo di tromba: {A} stecca così forte che lui si tappa le orecchie e fa segno di andare. ¦ Niente bis, grazie."],
      perde: ["La giacca coi bottoni d'oro resta impigliata nella sbarra: {A} scappa in camicia e la lascia appesa lì."],
      ferito: ["Tra le trombe {A} passa, ma l'agente filma la banda per la mamma e zooma sui volti nuovi."],
      male: ["Il maestro conta i musicisti davanti all'agente, ne trova uno in più e indica {A}. Manette."] },
      identikit: {
      ok: ["In TV si vede solo un pennacchio: la polizia interroga i quaranta musicisti della città, ma non {A}.",
        "Le telecamere riprendono una divisa da banda col pennacchio: tutti ridono e nessuno bada alla faccia di {A}."],
      perde: ["La divisa è in televisione con tanto di numero: {A} la chiude in una custodia e la getta nel fiume."],
      ferito: ["Il video non mostra il viso, ma si sente la tromba stonata: il vicino di {A} la riconosce subito."],
      male: ["Il video mostra {A} che si fa un selfie col pennacchio in alto: il commissario arriva con le manette."] } },
    "Cappello di Paglia da Contadino": { blocco: {
      ok: ["Al posto di blocco {A} regala tre zucchine all'agente, che le mette via e dimentica il resto.",
        "Sotto il cappellone l'agente vede un contadino, chiede il prezzo dei pomodori e lascia andare {A}."],
      perde: ["Il vento porta via il cappello di paglia proprio al momento del via libera: {A} non torna a riprenderlo."],
      ferito: ["L'agente vuole comprare i pomodori e {A} gli lascia il numero per le prossime cassette: il suo."],
      male: ["L'agente solleva le zucchine nella cesta, trova le mazzette e chiama la volante per {A}. ¦ Il raccolto più ricco dell'anno."] },
      identikit: {
      ok: ["Il telegiornale mostra solo una tesa di paglia: il viso resta in ombra e nessuno riconosce {A}.",
        "La foto della banca è di un contadino: la polizia va per i campi a chiedere ai vicini e {A} sta in città."],
      perde: ["Il cappello con la fascia a quadretti è su tutti gli schermi: {A} lo regala a un asino al pascolo."],
      ferito: ["La telecamera inquadra il cappello dall'alto, ma {A} alza la testa verso il campanile: faccia in piena luce."],
      male: ["Sul cappello in TV c'è il numero del banco al mercato: là c'è {A}, e arrivano le manette."] } },
    "Frac da Pianista": { blocco: {
      ok: ["Al posto di blocco {A} sfoglia uno spartito e dice che suona a un matrimonio: l'agente si sposta subito.",
        "L'agente si commuove per le code del frac, pensa alla propria festa di nozze e fa passare {A} con un sospiro."],
      perde: ["Le code del frac restano incastrate nella portiera e si strappano: {A} passa in maniche di camicia."],
      ferito: ["L'agente fa passare, ma chiede il biglietto da visita per le nozze della sorella: {A} glielo dà."],
      male: ["L'agente vede un piano nel bar e chiede un valzer: {A} pesta tasti a caso e arrivano le manette."] },
      identikit: {
      ok: ["Il telegiornale mostra un frac: la polizia gira i teatri e {A}, in felpa, non fa sospettare nulla.",
        "La foto mostra un papillon enorme che copre mezzo viso: nessuno riconosce {A}. ¦ Era tutto papillon."],
      perde: ["Il frac col fiore all'occhiello è ovunque sullo schermo: {A} lo ficca in un baule e il baule in un fiume."],
      ferito: ["La telecamera riprende {A} che fa scrocchiare le dita: il suo vecchio maestro di piano se ne ricorda."],
      male: ["Il video mostra il cartellino della sartoria sul frac: il sarto ha il nome di {A} e le manette arrivano."] } },
    "Tuta da Speleologo con la Torcia": { blocco: {
      ok: ["Al posto di blocco la torcia in fronte a {A} abbaglia l'agente, che strizza gli occhi e fa passare.",
        "La tuta è piena di fango finto: l'agente non vuole sporcare il verbale e manda avanti {A} senza perquisizione."],
      perde: ["L'agente si fa prestare la torcia per guardare sotto le auto, poi la tuta: {A} riparte in pigiama."],
      ferito: ["Il fango finto lascia un'impronta di mano sulla paletta: l'agente la guarda bene, mentre {A} se ne va."],
      male: ["L'agente chiede da quale grotta arriva: {A} indica il caveau con la torcia accesa. Scattano le manette."] },
      identikit: {
      ok: ["Il telegiornale mostra solo un lampo bianco sopra una tuta: la torcia di {A} ha accecato le telecamere.",
        "La foto mostra casco e fango: la polizia va a chiedere al gruppo grotte e nessuno di loro conosce {A}."],
      perde: ["La tuta arancione è in prima pagina: {A} la lascia in fondo a un pozzo asciutto, con tanto di casco."],
      ferito: ["La torcia si spegne per un attimo davanti alla telecamera, e il viso di {A} si vede benissimo."],
      male: ["Il video mostra il nome di {A} ricamato sul casco: il commissario non deve nemmeno indagare. ¦ Pure in stampatello."] } },
    "Gesso Finto alla Gamba": { blocco: {
      ok: ["Al posto di blocco {A} indica il gesso: l'agente si impietosisce e fa superare tutta la fila delle auto.",
        "Il gesso è pieno di cuoricini: l'agente ci aggiunge la sua firma e fa passare {A} con gli auguri."],
      perde: ["Il gesso finto si spacca contro il cordolo: {A} corre via sulle due gambe e lascia i pezzi all'agente."],
      ferito: ["L'agente fa passare, ma firma il gesso e chiede di ricambiare: {A} scrive il nome vero sul suo taccuino."],
      male: ["L'agente nota che {A} zoppica con la gamba senza gesso: un sorriso, le manette e la fila riparte. ¦ Errore di coordinazione."] },
      identikit: {
      ok: ["Il telegiornale cerca qualcuno con una gamba ingessata: {A} cammina benissimo e nessuno ci fa caso.",
        "La foto mostra un gesso e un cappello calato: la polizia visita gli ortopedici e il nome di {A} non c'è."],
      perde: ["In TV si legge sul gesso «Forza, guarisci»: {A} lo rompe col martello e getta i pezzi."],
      ferito: ["Le telecamere della banca inquadrano sul gesso la dedica di un amico a {A}. La polizia prende nota."],
      male: ["Il video mostra {A} che si toglie il gesso davanti alla telecamera per grattarsi. Scattano le manette."] } },
    "Divisa da Scout": { blocco: {
      ok: ["Al posto di blocco {A} sta aiutando un signore ad attraversare: l'agente applaude e non controlla niente.",
        "L'agente è goloso e compra due scatole di biscotti, poi saluta {A} con tre dita e apre la strada. ¦ Affare fatto."],
      perde: ["L'agente vuole vedere il nodo del fazzoletto, tira troppo e strappa tutta la divisa: {A} passa in canottiera."],
      ferito: ["Per la buona azione del giorno {A} lascia all'agente il modulo di iscrizione, col suo indirizzo stampato."],
      male: ["L'agente è capo scout: chiede un nodo a otto, {A} fa un fiocco da regalo e finisce nella volante."] },
      identikit: {
      ok: ["Il telegiornale mostra un cappello da scout: la polizia cerca tra i lupetti e nessuno sospetta di {A}.",
        "La foto mostra un foulard annodato fino al naso: per tutta la città è qualcuno in gita, non {A}."],
      perde: ["La divisa è in televisione con tutti i distintivi: {A} la appende a un ramo nel bosco e torna a casa."],
      ferito: ["Sul video si legge il distintivo della squadra di {A}: il commissario si segna il quartiere."],
      male: ["Il capo reparto riconosce in televisione la toppa cucita al contrario: è quella di {A}. Manette. ¦ Ago e filo mai andati d'accordo."] } },
    "Costume da Mucca": { tag: "r", blocco: {
      ok: ["La strada è piena di mucche della fiera: {A} si accoda alla mandria e supera le transenne muggendo.",
        "L'agente vede la mucca, abbassa la paletta e aspetta che attraversi: {A} ci mette dieci minuti buoni."],
      perde: ["Un contadino scambia la mucca per la sua e tira la coda: il costume si spacca in due e {A} lo molla."],
      ferito: ["Suona il campanaccio, l'agente si gira: la mucca ha le scarpe da ginnastica e il viso di {A}."],
      male: ["Un mercante mette la mucca sulla bilancia e {A} fa un «etciù» molto umano: arrivano le manette."] },
      identikit: {
      ok: ["Al telegiornale scappa una mucca col sacco: la gente ride della mucca e nessuno pensa a {A}. ¦ È virale.",
        "L'identikit è una mucca pezzata: quale delle tante alla fiera? Nessuno riconosce {A}."],
      perde: ["Il tg conta le macchie del costume: {A} lo lascia in una stalla, dove una mucca vera lo adotta."],
      ferito: ["Nel filmato in tv la mucca si toglie la testa per bere: per un istante compare il viso di {A}."],
      male: ["Il commissario gira la fiera facendo «muuu» e {A} risponde per abitudine. Manette agli zoccoli."] } },
    "Scafandro da Palombaro": { tag: "rp", blocco: {
      ok: ["L'oblò è tutto appannato e l'agente, che deve confrontare la foto, vede solo nebbia: {A} passa.",
        "Il palombaro esce dalla fontana: gli agenti pensano alla manutenzione e aprono le transenne a {A}."],
      perde: ["Lo scafandro si incastra tra due sbarre del blocco: {A} sbuca dal collo, fila e lo lascia lì."],
      ferito: ["Un passo da un quintale crepa il marciapiede: l'agente nota tutto, anche il naso di {A} dietro l'oblò."],
      male: ["L'agente chiede di togliere l'elmo, che è avvitato: in attesa del fabbro, {A} finisce in manette."] },
      identikit: {
      ok: ["In tv c'è un elmo di rame con un oblò: la città si chiede chi sia, ma nessuno può dire che è {A}.",
        "L'identikit è un tondo di vetro appannato: il commissario lo studia e rinuncia a cercare {A}."],
      perde: ["Tutti cercano uno scafandro: {A} lo affonda nella fontana, dove ora ci abitano i pesci rossi."],
      ferito: ["Orme pesantissime nel video: partono dalla banca e arrivano fino al cancello di {A}."],
      male: ["Il commissario segue il rumore di ferraglia fino a un garage e trova {A} nello scafandro: manette."] } },
    "Armatura da Cavaliere": { tag: "rp", blocco: {
      ok: ["{A} resta immobile davanti all'antiquario: gli agenti posano il caffè sull'elmo e se ne vanno.",
        "Cade la visiera e l'agente, imbarazzato, pensa a una sagra medievale: apre il varco a {A} senza insistere."],
      perde: ["L'armatura cigola troppo per passare il blocco: {A} lascia corazza e gambali in strada come un guscio."],
      ferito: ["La visiera si alza proprio davanti al fotografo della polizia: nello scatto c'è {A} che fa ciao."],
      male: ["Gli agenti seguono i cigolii fino a una scalinata, dove {A} non riesce a salire un gradino. Manette."] },
      identikit: {
      ok: ["Il video in tv mostra un elmo con la piuma: a visiera chiusa nessuno può dire che dentro c'è {A}.",
        "La tv cerca un cavaliere: i musei ne contano quaranta, immobili e innocenti. Nessuno cerca {A}."],
      perde: ["La tv ingrandisce l'ammaccatura sulla spalla: {A} porta l'armatura dal ferrivecchio e non la rivede più."],
      ferito: ["Il fabbro che ha oliato le giunture riconosce l'armatura in tv e tira fuori lo scontrino di {A}."],
      male: ["Il custode del museo conta un'armatura di troppo: il commissario alza la visiera e ammanetta {A}."] } },
    "Accappatoio e Cuffia da Doccia": { tag: "r", blocco: {
      ok: ["«Sono in ritardo per la piscina!», grida {A} in ciabatte: l'agente, che odia i ritardi, lascia passare.",
        "L'agente vede l'accappatoio fradicio, indica le terme con la paletta e non chiede altro a {A}."],
      perde: ["L'accappatoio resta impigliato nella sbarra: {A} scappa in costume da bagno e lo lascia lì."],
      ferito: ["Le ciabatte lasciano orme bagnate: l'agente le segue con gli occhi e si segna la faccia di {A}."],
      male: ["«In piscina con un sacco di banconote?», chiede l'agente: {A} non ha risposta e finisce in manette."] },
      identikit: {
      ok: ["La cuffia a fiori occupa mezzo schermo: la gente ride dei fiori e nessuno riconosce {A}.",
        "«Cercasi qualcuno fresco di doccia»: in città sono migliaia ogni mattina, e nessuno pensa a {A}."],
      perde: ["In tv si legge il nome delle terme sull'accappatoio: {A} lo ficca nel cesto dei panni sporchi e addio."],
      ferito: ["Il bagnino riconosce in tv la cuffia: è di chi ha pagato l'ingresso con un biglietto da 500, {A}."],
      male: ["Le terme indicano chi è uscito di fretta: il commissario trova {A} in sauna e chiude le manette."] } },
    "Costume da Unicorno": { tag: "r", blocco: {
      ok: ["«Sono in ritardo per una festa!», grida l'unicorno: l'agente, che ha una nipotina, fa passare {A}.",
        "Dei bambini circondano il blocco per un giro sull'unicorno: nel caos {A} passa con un nitrito."],
      perde: ["Il corno si conficca nella transenna e il costume si apre come una busta: {A} scappa senza."],
      ferito: ["L'agente si ritrova coperto di brillantini e in caserma descrive per bene il sorriso di {A}."],
      male: ["L'agente vuole far salire la figlia sull'unicorno: sotto c'è il bottino e {A} finisce in manette."] },
      identikit: {
      ok: ["L'unicorno in fuga fa il giro dei telegiornali: tutti parlano del corno e nessuno pensa a {A}.",
        "Le feste di compleanno sono piene di unicorni: il commissario ne interroga sei e nessuno è {A}."],
      perde: ["La tv mostra la criniera fucsia: {A} dona il costume all'asilo, da dove non tornerà più."],
      ferito: ["Una scia di brillantini va dalla banca fino alla porta di {A}: un agente l'ha già vista."],
      male: ["La mamma della festeggiata vede il tg, riconosce chi animava la festa e dà l'indirizzo: manette per {A}."] } },
    "Tovaglia come Mantello": { tag: "r", blocco: {
      ok: ["{A} passa il blocco con la tovaglia a quadretti che svolazza: gli agenti pensano a un picnic e salutano.",
        "L'agente fissa la macchia di sugo, pensa alle lasagne di casa e si distrae: {A} ne approfitta."],
      perde: ["La tovaglia si aggancia alla sbarra e resta a sventolare: {A} non ci pensa nemmeno a riprenderla."],
      ferito: ["L'agente affamato riconosce il ristorante dal ricamo, chiede al padrone e il nome di {A} salta fuori."],
      male: ["In coda al blocco c'è il ristoratore che urla «la mia tovaglia!»: l'agente ammanetta {A}."] },
      identikit: {
      ok: ["In tv c'è un mantello a quadretti: ogni trattoria ne ha cento uguali, e nessuno riconosce {A}.",
        "L'identikit parla di un supereroe con la macchia di sugo: tutti ridono e il nome di {A} non esce."],
      perde: ["La macchia è ormai famosa: {A} lava la tovaglia a novanta gradi e ne esce uno straccio."],
      ferito: ["Il cameriere che aspetta il conto vede il tg, sospira e dà alla polizia il volto di {A}."],
      male: ["Il commissario va a cena in quella trattoria: a un tavolo c'è {A} col tovagliolo. Conto e manette."] } },
    "Maschera di Bellezza al Cetriolo": { tag: "r", blocco: {
      ok: ["Faccia verde e due fette di cetriolo sugli occhi: l'agente indica la spa e lascia andare {A}.",
        "«Non posso muovere la faccia, si crepa!», mormora {A}: l'agente, comprensivo, alza la sbarra."],
      perde: ["La maschera cola al sole del blocco: {A} si pulisce col fazzoletto e la lascia lì, a chiazze."],
      ferito: ["Cade una fetta di cetriolo: l'agente guarda bene {A} negli occhi e poi li descrive in caserma."],
      male: ["L'agente toglie la crema col dito: sotto c'è la faccia vista sui manifesti, e {A} va dritto in cella."] },
      identikit: {
      ok: ["La tv mostra un volto verde coi cetrioli sugli occhi: il commissario lo studia e non riconosce {A}.",
        "L'identikit è un cetriolo con la bocca: la città ride e nessuno pensa a {A}. ¦ Ottima cera."],
      perde: ["Il tg cerca il barattolo di crema al cetriolo: {A} lo butta nel fiume con la maschera avanzata."],
      ferito: ["L'estetista vede il tg e si ricorda di chi ha voluto il doppio cetriolo pagando in contanti: {A}."],
      male: ["Il commissario arriva alla spa: sul lettino, con gli occhi ancora coperti, c'è {A}. Manette."] } },
    "Sombrero e Maracas": { tag: "r", blocco: {
      ok: ["Un papà al blocco chiede «sei per la festa?» e carica {A} in auto: l'agente saluta con un balletto.",
        "Le maracas fanno ritmo a ogni passo: l'agente balla e apre il varco a {A} con la paletta."],
      perde: ["Il vento porta il sombrero sotto un camion: {A} molla pure le maracas e scappa a mani vuote."],
      ferito: ["Per educazione {A} saluta l'agente levandosi il sombrero: quello si ricorda la faccia e la segnala."],
      male: ["L'agente vuole una canzone: dalle maracas di {A} escono le monete del caveau. Arrivano le manette."] },
      identikit: {
      ok: ["Il sombrero copre tutto il fermo immagine: restano due scarpe, e nessuno riconosce {A}.",
        "La città vede in tv le maracas e pensa a un compleanno: nessuno si sogna di pensare a {A}."],
      perde: ["La frangia verde del sombrero è su tutti i canali: {A} lo lascia in testa a una statua della piazza."],
      ferito: ["La mamma di un festeggiato riconosce in tv quelle maracas stonate e ricorda chi le suonava: {A}."],
      male: ["Il commissario sente «cha cha cha» dietro la porta: apre, trova {A} che prova e chiude le manette."] } },
    "Costume da Aragosta": { tag: "r", blocco: {
      ok: ["«Sono il piatto forte della sagra del pesce», spiega l'aragosta: l'agente ride e fa passare {A}.",
        "Le chele non riescono a sfogliare i documenti: l'agente si stufa di aspettare e manda avanti {A}."],
      perde: ["Un cuoco in coda afferra la chela con aria affamata: {A} gliela lascia insieme al resto e scappa."],
      ferito: ["Con le chele sul volante {A} suona il clacson: l'agente si volta e guarda bene chi c'è sotto le antenne."],
      male: ["L'agente vuole stringere la mano: la chela si incastra nella transenna e {A} non si muove. Manette."] },
      identikit: {
      ok: ["La telecamera ha ripreso due antenne rosse: di facce non ce n'è, e nessuno riconosce {A}.",
        "L'identikit dice «crostaceo di corsa»: il commissario chiama la pescheria, che di {A} non sa nulla."],
      perde: ["La tv mostra la chela scucita: {A} regala il costume alla sagra, che lo appende sul banco del fritto."],
      ferito: ["Il commissario ha in mano la foto della sagra: {A} senza cappuccio rosso, col cartoccio di fritto."],
      male: ["Alla sagra il commissario trova un'aragosta che ride troppo: toglie la testa, ecco {A}. Manette."] } },
    "Scolapasta in Testa": { tag: "r", blocco: {
      ok: ["«È arte contemporanea», dice {A} dello scolapasta: l'agente, che non vuole fare figure, apre il varco.",
        "Il sole rimbalza sullo scolapasta dritto negli occhi dell'agente: quando ci vede, {A} è già oltre."],
      perde: ["Lo scolapasta vola via alla sbarra e rotola nel tombino: {A} passa in fretta a testa scoperta."],
      ferito: ["Dai buchi spuntano i capelli: l'agente fa uno schizzo per gioco e il profilo di {A} finisce in caserma."],
      male: ["L'agente è un cuoco e riconosce lo scolapasta del ristorante accanto alla banca: ammanetta {A}."] },
      identikit: {
      ok: ["Il tg parla di un casco coi buchi: tutti corrono a controllare in cucina e nessuno pensa a {A}.",
        "In tv la foto è tutta un bagliore d'acciaio: il flash rimbalza e la faccia di {A} non si vede."],
      perde: ["Il manico storto dello scolapasta si vede benissimo in tv: {A} lo butta tra i metalli da riciclare."],
      ferito: ["La vicina riconosce in tv lo scolapasta prestato a {A} per la festa e lo va a chiedere in caserma."],
      male: ["Il commissario bussa a pranzo: {A} apre con lo scolapasta in mano, pieno di banconote. Manette."] } },
    "Tuta da Astronauta": { tag: "r", blocco: {
      ok: ["La visiera a specchio riflette solo l'agente, che si piace moltissimo: {A} passa con calma.",
        "«Inaugurazione del planetario, mi aspettano!», dice {A}: l'agente, emozionato, apre il varco."],
      perde: ["La tuta si impiglia nella transenna a metà passo lunare: {A} se la sfila e la lascia a penzolare."],
      ferito: ["Per prendere fiato {A} alza la visiera, proprio davanti alla telecamera della volante."],
      male: ["L'agente grida «alt», {A} scappa al rallentatore come sulla luna: le manette arrivano in un attimo."] },
      identikit: {
      ok: ["La visiera a specchio riflette il cameraman: il pubblico vede solo lui e nessuno riconosce {A}.",
        "La città pensa a una pubblicità del planetario e applaude l'astronauta in tv: nessuno sospetta di {A}."],
      perde: ["Il tg legge la sigla sulla spalla: {A} appende la tuta al planetario e non la riprende più."],
      ferito: ["Il guardiano del planetario sa bene chi ha chiesto in prestito la tuta: c'è pure la firma di {A}."],
      male: ["Il commissario vede {A} rientrare al rallentatore, arriva prima alla porta e tira fuori le manette."] } },
    "Costume da Pupazzo di Neve": { tag: "r", blocco: {
      ok: ["{A} si piazza immobile nel giardino accanto al blocco: gli agenti vanno a pranzo senza farci caso.",
        "L'agente saluta per scherzo il pupazzo con la carota e torna alla volante: {A} scivola via."],
      perde: ["Sotto il sole del blocco il pupazzo si sfalda: {A} molla cilindro, carota e costume e scappa."],
      ferito: ["Il pupazzo starnutisce accanto all'agente, che fa un salto, vede il naso vero di {A} e dà l'allarme."],
      male: ["Il cane poliziotto vuole la carota, tira e viene giù tutto il pupazzo: per {A} scattano le manette."] },
      identikit: {
      ok: ["Un pupazzo di neve che scappa al telegiornale: nessuno ci crede, e nessuno riconosce {A}.",
        "L'identikit ha carota, cilindro e due bottoni neri: il commissario guarda e non collega niente a {A}."],
      perde: ["La sciarpa a righe fa il giro dei tg: {A} infila costume e carota nel congelatore dello zio, per sempre."],
      ferito: ["La bambina che ha rimesso il naso al pupazzo dice al tg che aveva la voce di {A}."],
      male: ["In piena estate c'è un solo pupazzo in città: il commissario lo trova, lo spoglia e ammanetta {A}."] } },
    "Mummia di Carta Igienica": { tag: "r", blocco: {
      ok: ["«Vado al museo egizio», geme la mummia: l'agente, impressionato, fa strada a {A} con la paletta.",
        "{A} avanza a braccia tese: l'agente ride, pensa a una festa di Carnevale e lascia passare."],
      perde: ["La carta si impiglia nella sbarra e si srotola come un tappeto: {A} scappa in pigiama."],
      ferito: ["Al blocco pioviggina e dalla carta bagnata spunta il naso di {A}: l'agente avvisa la centrale."],
      male: ["L'agente tira un lembo: la mummia gira come una trottola e, finito il rotolo, a {A} toccano le manette."] },
      identikit: {
      ok: ["La telecamera inquadra una mummia dalla testa ai piedi: di {A} non si vede un centimetro.",
        "La gente vede in tv una mummia che corre e chiama il museo egizio: di {A} non parla nessuno."],
      perde: ["Il tg segue la scia bianca sul marciapiede: {A} raccoglie ogni strappo e lo brucia nel camino."],
      ferito: ["La cassiera riconosce dal tg la carta a fiorellini: l'ha venduta a {A}, trenta rotoli."],
      male: ["Il commissario segue un filo di carta lungo tre isolati: all'altro capo c'è {A}, e le manette."] } },
    "Vagone Segreto della Metropolitana": { tag: "s", inseguimento: {
      ok: ["La volante resta in piazza mentre {A} scivola col vagone segreto sotto la città, senza un rumore.",
        "Sottoterra {A} porta il vagone su un vecchio binario: lassù la sirena gira a vuoto. ¦ Un topo saluta."],
      perde: ["Il vagone di {A} si pianta nel buio del binario abbandonato: si esce da un tombino e il vagone resta laggiù."],
      ferito: ["Il vagone di {A} sbuca per errore alla stazione vera: un pendolare col telefono scatta una bella foto."],
      male: ["La scintilla dei binari tradisce il percorso: alla fermata murata il commissario aspetta {A} con le manette."] } },
    "Ambulanza con la Sirena": { tag: "r", inseguimento: {
      ok: ["La volante si accosta per far passare l'ambulanza, senza sapere che al volante c'è {A}. ¦ Che educazione.",
        "A lampeggiante acceso {A} passa col rosso e la polizia, gentile, ferma il traffico per aiutare."],
      perde: ["Arriva una chiamata vera: {A} lascia il posto ai volontari e l'ambulanza va a fare il suo lavoro."],
      ferito: ["L'ambulanza vola via, ma una signora chiede al pronto soccorso di ringraziare l'autista e descrive {A}."],
      male: ["La sirena chiama tutti: il commissario riconosce l'ambulanza rubata e aspetta {A} davanti all'ospedale."] } },
    "Aereo da Acrobazie": { tag: "r", inseguimento: {
      ok: ["La volante frena nel grano mentre {A} decolla, fa il giro della morte e si infila tra le nuvole.",
        "Con l'aereo di {A} in aria, gli agenti restano a bocca aperta davanti al cuore di fumo colorato."],
      perde: ["Il motore tossisce e {A} atterra in un pagliaio: l'aereo resta lì con le ali a penzoloni."],
      ferito: ["La volante resta a terra, ma la scia di fumo rosa di {A} finisce dritta sopra il giardino di casa."],
      male: ["Il fumo colorato scrive la rotta in cielo: all'atterraggio di {A} c'è già il commissario con le manette. ¦ Bastava non fare i ghirigori."] } },
    "Camion dei Pompieri": { tag: "rp", inseguimento: {
      ok: ["Le auto si scansano per i pompieri, poi si richiudono dietro: la volante resta bloccata, {A} no.",
        "A sirena spiegata {A} infila la corsia libera e fila via, mentre gli agenti salutano il camion rosso."],
      perde: ["Un bambino chiede di salvare il gatto sull'albero: {A} molla il camion lì e se ne va fischiettando."],
      ferito: ["La volante perde terreno, ma l'idrante si apre a metà piazza e i turisti fotografano {A} al volante."],
      male: ["Il camion dei pompieri di {A} non entra nel vicolo: la volante si piazza dietro e le manette fanno click."] } },
    "Camion con la Rampa": { tag: "p", inseguimento: {
      ok: ["Sotto il cavalcavia il camion abbassa la rampa, l'auto di {A} ci sale e la volante non la vede più.",
        "L'auto di {A} sale nel camion e la rampa si richiude: gli agenti chiedono in giro dove sia finita. ¦ Sparita."],
      perde: ["La rampa resta abbassata e si aggancia a un ponte: {A} scappa a piedi lasciando tutto il camion lì."],
      ferito: ["La rampa si chiude tardi: un ciclista vede l'auto di {A} entrare nel camion e ne ricorda la faccia."],
      male: ["La rampa striscia facendo scintille: la volante segue il solco e il camion si apre su {A}. Manette."] } },
    "Motoslitta": { inseguimento: {
      ok: ["La volante si impantana nella neve al primo tornante e {A} fila via tra gli abeti sulla motoslitta.",
        "La neve che cade copre la scia e {A}, col casco, si perde nel bosco: gli agenti tornano a piedi."],
      perde: ["La neve finisce all'improvviso: la motoslitta si pianta sull'erba e {A} prosegue a piedi col bottino."],
      ferito: ["La motoslitta lascia un'unica scia nel bosco: il commissario la segue fino a un bar dove si ricordano di {A}."],
      male: ["La motoslitta di {A} resta senza benzina nella radura: arrivano gli agenti con le ciaspole e le manette."] } },
    "Auto col Cambio Targa Automatico": { tag: "s", inseguimento: {
      ok: ["A ogni curva la targa cambia: la volante cerca un numero che non esiste più e {A} rallenta sorridendo.",
        "Dietro una curva la targa cambia: la volante crede di avere davanti un'altra auto e lascia andare {A}."],
      perde: ["Il meccanismo si inceppa a metà targa e fuma: {A} molla l'auto in un garage pubblico e si allontana a piedi."],
      ferito: ["La targa si incanta su «PIZZA 12»: un passante la ricorda e descrive anche la faccia di {A}. ¦ Era ora di pranzo."],
      male: ["Il congegno mostra per sbaglio la targa vera: la volante la controlla e trova {A} al semaforo. Manette."] } },
    "Aliante": { tag: "s", inseguimento: {
      ok: ["Senza motore e senza rumore, l'aliante di {A} passa sopra la volante ferma al semaforo: nessuno alza la testa.",
        "Una corrente d'aria porta {A} oltre la collina: la sirena resta giù a cercare sotto i ponti."],
      perde: ["Finita la corrente, l'aliante di {A} atterra in un orto altrui e resta infilzato tra i pomodori."],
      ferito: ["L'aliante scivola via in silenzio, ma la sua ombra passa sul bar e qualcuno guarda su: riconosce {A}."],
      male: ["L'aliante atterra dove capita, cioè nel cortile della questura. Il commissario porge le manette a {A}. ¦ Consegna a domicilio."] } },
    "Auto Anfibia": { inseguimento: {
      ok: ["La volante inchioda sulla riva mentre {A} entra nel lago con l'auto e saluta col tergicristallo acceso.",
        "Tra le barche dei pescatori l'auto anfibia di {A} sembra un motoscafo strano: gli agenti rinunciano a nuotare."],
      perde: ["Le alghe si avvolgono alle ruote: {A} raggiunge la riva a nuoto e l'auto resta nel lago."],
      ferito: ["L'auto passa il lago, ma un pescatore racconta a tutti che al volante c'era proprio {A}."],
      male: ["La polizia ha un gommone nuovo di zecca: affianca l'auto in mezzo al lago e passa le manette a {A}."] } },
    "Peschereccio col Doppio Fondo": { tag: "p", inseguimento: {
      ok: ["La guardia costiera apre il doppio fondo, sente l'odore delle alici e richiude subito: {A} salpa col bottino.",
        "La volante frena sul molo mentre {A} molla gli ormeggi: il peschereccio è lento, ma lì le sirene non nuotano."],
      perde: ["Il motore si ferma in mezzo al porto: {A} passa su una barchetta e il peschereccio va alla deriva."],
      ferito: ["Uno stormo di gabbiani segue la barca per tre chilometri: sul molo tutti notano chi la guida, {A}."],
      male: ["Il doppio fondo si apre, galleggiano banconote: la motovedetta accosta e scattano le manette per {A}."] } },
    "Teleferica Privata": { tag: "s", inseguimento: {
      ok: ["La volante resta ai piedi del monte mentre la cabina porta {A} dall'altra parte della valle, in silenzio.",
        "La cabina sale senza un rumore: quando gli agenti capiscono dove guardare, {A} è già in cima."],
      perde: ["La cabina si blocca a un metro dal pilone: {A} scende con la scala di corda e la teleferica resta lì."],
      ferito: ["La cabina dondola sopra il paese e il parroco la guarda col binocolo: vede bene il volto di {A}."],
      male: ["La polizia prende i comandi a valle: la cabina torna indietro piano piano e le manette aspettano {A}. ¦ Ultima fermata."] } },
    "Furgone della Lavanderia": { inseguimento: {
      ok: ["Il furgone di {A} apre il portellone davanti alla volante: gli agenti vedono solo lenzuola e ripartono.",
        "Gli agenti sentono profumo di bucato, pensano a un furgone innocente e sorpassano: {A} passa senza guai."],
      perde: ["Le lenzuola volano fuori in curva e coprono il parabrezza: {A} abbandona il furgone e sfila a piedi."],
      ferito: ["La volante desiste, ma dal furgone cade una camicia con l'etichetta a nome di {A}."],
      male: ["Il furgone deve consegnare le camicie in questura: {A} suona al citofono e trova le manette. ¦ Consegna sbagliata."] } },
    "Autobus di Linea": { tag: "p", inseguimento: {
      ok: ["L'autobus fa tutte le fermate con calma e la volante cerca un fuggitivo di corsa: {A} timbra il biglietto.",
        "Sulla corsia preferenziale {A} sorpassa tutto il traffico: la volante resta imbottigliata dietro un camper."],
      perde: ["Una passeggera chiede «scende alla prossima?»: {A} dice sì, si confonde tra la gente e l'autobus va via."],
      ferito: ["L'autobus semina la volante saltando le fermate, ma un signore rimasto a piedi ricorda chi guidava: {A}."],
      male: ["Alla fermata obbligatoria sale un controllore in borghese, che è il commissario: manette per {A}."] } },
    "Tram Storico": { tag: "rp", inseguimento: {
      ok: ["La volante non può seguire i binari nell'isola pedonale e {A} passa col tram suonando la campanella.",
        "Allo scambio {A} gira a sinistra col tram, la volante va dritta e la campanella se la ride da lontano."],
      perde: ["Il tram si ferma per un blackout: {A} scende tra i turisti e lascia il vecchio vagone fermo sui binari."],
      ferito: ["La volante si arrende, ma i turisti hanno fotografato tutto il tram, con {A} al posto del conducente."],
      male: ["Sui binari non si può cambiare strada: al capolinea gli agenti aspettano il tram e mettono le manette a {A}."] } },
    "Canoa": { tag: "s", inseguimento: {
      ok: ["La volante si ferma sul ponte mentre {A} pagaia nel canale stretto, dove non passa nemmeno un'auto.",
        "La corrente spinge la canoa di {A} dietro le canne: gli agenti vedono solo un gruppo di papere impettite."],
      perde: ["La canoa si incastra sotto il ponticello basso: {A} nuota fino alla scaletta e la lascia alle papere."],
      ferito: ["La canoa fila nel canale, ma una signora col pane per le papere ricorda bene il viso di {A}."],
      male: ["La corrente porta la canoa dritta al molo della polizia fluviale: un sorriso, e manette a {A}. ¦ Remare contro non è bastato."] } },
    "Carro Attrezzi": { tag: "p", inseguimento: {
      ok: ["Gli agenti lasciano la volante in doppia fila e vanno a piedi: {A} la carica sul carro attrezzi e via.",
        "Col lampeggiante giallo {A} sembra di turno: la volante rallenta, fa passare il soccorso e cerca altrove."],
      perde: ["Il gancio si impiglia in un cartello e il carro si pianta: {A} scende con la borsa e lo lascia lì."],
      ferito: ["Il carro attrezzi fila via, ma il proprietario di un'auto parcheggiata male ha visto bene {A}. ¦ Era già nervoso."],
      male: ["{A} aggancia la volante col carro attrezzi, ma dentro c'è ancora un agente: scende e scattano le manette."] } },
    "Camion della Nettezza Urbana": { tag: "p", inseguimento: {
      ok: ["Di notte un camion della spazzatura è normale: la volante lo sorpassa e cerca {A} più avanti.",
        "Il camion di {A} si mette di traverso per i cassonetti: la volante suona, ma resta bloccata lì dietro."],
      perde: ["Il camion si riempie e si blocca: {A} scappa a piedi tra i sacchi neri e lo lascia lì col motore acceso."],
      ferito: ["La volante sta lontana per la puzza, ma un portiere ferma {A} per un sacco dimenticato e ne studia la faccia."],
      male: ["Il camion di {A} lascia una scia di bucce fino al deposito: gli agenti la seguono e arrivano le manette."] } },
    "Carrozza coi Cavalli": { tag: "r", inseguimento: {
      ok: ["La carrozza entra nella zona pedonale al trotto: la volante resta fuori dai paletti e {A} saluta i passanti.",
        "Con un velo bianco appeso dietro, la carrozza di {A} sembra quella degli sposi: la volante fa gli auguri. ¦ Si sono pure commossi."],
      perde: ["I cavalli decidono che la giornata è finita e si fermano: {A} scende col bottino e la carrozza resta lì."],
      ferito: ["La carrozza sfila via, ma due sposi le scattano una foto ricordo, e in mezzo c'è la faccia di {A}."],
      male: ["Il passo tranquillo non basta: la volante si mette davanti ai cavalli e le manette salgono in carrozza da {A}."] } },
    "Traghetto": { tag: "p", inseguimento: {
      ok: ["La volante arriva al molo col portellone già chiuso: dal ponte {A} saluta, il prossimo è tra due ore.",
        "Gli agenti si mettono in coda con la macchina e perdono l'imbarco: {A} mangia un panino in mezzo al mare."],
      perde: ["Il mare è mosso e il traghetto torna in porto: {A} si cala su una barchetta e la traversata finisce lì."],
      ferito: ["La volante resta a riva, ma il cameriere del bar ricorda chi aveva il mal di mare: {A}."],
      male: ["La partenza è rinviata per il vento: sul traghetto fermo sale il commissario e {A} riceve le manette."] } },
    "Seggiovia": { tag: "s", inseguimento: {
      ok: ["La volante resta a valle: non sale sulle seggiovie, e {A} si gode il panorama fino in cima.",
        "La seggiovia va pianissimo, ma in salita non c'è strada: gli agenti guardano {A} allontanarsi, dondolando. ¦ Dieci minuti di saluti."],
      perde: ["La seggiovia si ferma a metà: {A} si cala sul prato col bottino e il seggiolino resta a oscillare."],
      ferito: ["La volante rinuncia, ma il bigliettaio conserva la tessera stagionale con la foto di {A}."],
      male: ["Il manovratore inverte la marcia: la seggiovia riporta giù {A}, dritto nelle manette del commissario."] } },
    "Auto della Scuola Guida": { inseguimento: {
      ok: ["La volante vede il cartello «principiante» e si tiene alla larga: {A} mette la freccia e svolta con calma.",
        "In salita {A} fa spegnere l'auto tre volte: nessun fuggitivo fa così, pensa la volante, e tira dritto."],
      perde: ["Il motore si ingolfa al semaforo: {A} scappa a piedi e lascia l'auto in mezzo all'incrocio."],
      ferito: ["La volante passa oltre, ma l'istruttore riconosce la sua auto e ricorda bene la faccia di {A}."],
      male: ["L'istruttore, ancora seduto accanto a {A}, schiaccia il suo freno proprio davanti alla volante. Manette. ¦ Esame di guida: bocciatura."] } },
    "Pedalò a Forma di Cigno": { inseguimento: {
      ok: ["Gli agenti fanno il giro del laghetto a piedi, ma il cigno di {A} taglia in mezzo e arriva prima.",
        "In fila con altri dieci cigni, {A} pedala piano: gli agenti non sanno quale fermare e se ne vanno."],
      perde: ["Il cigno si impiglia nelle ninfee e beccheggia: {A} salta sul pontile e il pedalò resta in mezzo allo stagno."],
      ferito: ["Il cigno arriva a riva, ma un bambino sul pontile disegna benissimo il volto di {A}."],
      male: ["I polpacci di {A} mollano a metà lago: gli agenti aspettano sulla riva con le manette e una coperta."] } },
    "Letto con le Rotelle": { inseguimento: {
      ok: ["La volante si arrende davanti alle scalinate, ma il letto di {A} le scende a rotta di collo col cuscino.",
        "Lenzuolo sul naso, {A} entra col letto nel corridoio dell'ospedale: tra cento barelle non si nota."],
      perde: ["Il freno si rompe in discesa: {A} salta sul marciapiede e il letto finisce nella fontana."],
      ferito: ["Il letto scappa dalla volante, ma la suora al portone ha visto bene il volto di {A} sul cuscino."],
      male: ["In fondo alla discesa il letto frena proprio davanti al commissario, che rimbocca le coperte e ammanetta {A}."] } },
    "Trampoli": { tag: "r", inseguimento: {
      ok: ["La volante resta nel traffico mentre {A} scavalca le auto a grandi passi e va oltre il mercato.",
        "In piazza ci sono altri cinque artisti sui trampoli: gli agenti non sanno chi seguire e {A} si allontana."],
      perde: ["Un colpo di vento e {A} si aggrappa a un balcone: i trampoli cadono per strada e restano lì."],
      ferito: ["La volante si arrende, ma dal secondo piano una signora ha visto passare la faccia di {A} alla finestra."],
      male: ["Un trampolo si infila in un tombino: {A} resta a mezz'aria e gli agenti aspettano con le manette. ¦ Sono pazienti."] } },
    "Macchinina dell'Autoscontro": { tag: "r", inseguimento: {
      ok: ["La volante trova venti macchinine uguali al luna park: {A} rimbalza in mezzo e nessuno sa quale sia.",
        "Il gettone finisce quando arriva la polizia: {A} aspetta il giro dopo come un cliente qualsiasi."],
      perde: ["La macchinina esce dalla pista e la scintilla in alto si spegne: {A} la lascia e se ne va tra le giostre."],
      ferito: ["La volante rimane fuori, ma il signore dei gettoni si ricorda chi ha pagato con una banconota nuova: {A}."],
      male: ["La macchinina di {A} rimbalza sul bordo e torna indietro dritta dal commissario, che ha già le manette."] } },
    "Trenino del Parco": { tag: "r", inseguimento: {
      ok: ["Il trenino va a venti all'ora tra i bambini che salutano: la volante cerca un bolide e non guarda {A}.",
        "La volante segue il trenino per un giro intero, poi per un altro, si stufa e lascia {A} a fischiare."],
      perde: ["I vagoni si staccano nella curva del laghetto: {A} salta giù e lascia il trenino ai bambini."],
      ferito: ["Il trenino passa la volante, ma ogni genitore ha filmato chi era alla guida: {A}."],
      male: ["Il trenino fa il giro tondo e torna al punto di partenza, dove il commissario aspetta {A}: manette."] } },
    "Cammello": { tag: "r", inseguimento: {
      ok: ["La volante resta nel fango dietro al circo in partenza, e {A} si mescola alla carovana sul cammello.",
        "Il cammello sputa sul parabrezza della volante, che deve fermarsi, e {A} se ne va ondeggiando."],
      perde: ["Il cammello si siede in mezzo alla piazza e non si rialza più: {A} prende la borsa e prosegue a piedi."],
      ferito: ["La volante perde la pista, ma il padrone del circo riconosce il suo cammello e descrive {A}."],
      male: ["Il cammello decide di fermarsi davanti al presepe della questura: gli agenti porgono le manette a {A}."] } },
    "Sedia da Ufficio con le Ruote": { inseguimento: {
      ok: ["La volante non entra nel corridoio del municipio: {A} spinge coi piedi sulla sedia e sbuca dall'altra parte.",
        "Durante il corteo dello sciopero la volante è bloccata, e {A} le passa accanto girando in tondo sulla sedia."],
      perde: ["Sulla rampa del garage una rotella salta via: {A} continua a piedi e la sedia resta a girare da sola."],
      ferito: ["La sedia fila via, ma il portiere dell'ufficio ha l'inventario e sa chi l'ha presa in prestito: {A}."],
      male: ["La sedia gira su se stessa tre volte di troppo e si ferma ai piedi del commissario: manette per {A}. ¦ Troppi giri."] } },
    "Bastone a Molla": { tag: "r", inseguimento: {
      ok: ["La volante gira l'angolo mentre {A} salta la siepe col bastone a molla e atterra in un altro giardino.",
        "A balzi tra le bancarelle {A} attraversa il mercato: la volante non passa e suona a vuoto."],
      perde: ["La molla parte di colpo e il bastone vola sul tetto di una chiesa: {A} se la fila sulle proprie gambe."],
      ferito: ["La volante resta indietro, ma a ogni balzo qualcuno si affaccia e vede bene il viso di {A}."],
      male: ["Al semaforo il bastone non sta fermo un attimo: {A} rimbalza avanti e indietro fino alle manette."] } },
    "Cyclette": { inseguimento: {
      ok: ["La volante passa davanti alla palestra e vede solo {A} che pedala in vetrina con la fascia in fronte.",
        "Gli agenti chiedono da quanto si allena: {A} indica i cento chilometri segnati sul display e loro se ne vanno. ¦ Erano del cliente di prima."],
      perde: ["Il personale chiude la palestra con la cyclette dentro: {A} esce dal retro e la bici finta resta lì."],
      ferito: ["La volante prosegue, ma l'istruttore chiede i dati per l'abbonamento e {A} scrive il nome vero."],
      male: ["La volante parcheggia davanti alla vetrina: {A} pedala fortissimo e non va da nessuna parte. Manette."] } },
    "Rullo Compressore": { tag: "rp", inseguimento: {
      ok: ["In pettorina arancione {A} stende l'asfalto a passo d'uomo: la volante devia per non rovinare il lavoro.",
        "Il rullo occupa tutta la via: gli agenti fanno marcia indietro, credendo a un cantiere, e {A} avanza piano."],
      perde: ["Il rullo sprofonda nell'asfalto fresco: {A} scende e lo lascia piantato in mezzo alla strada."],
      ferito: ["La volante gira al largo, ma sull'asfalto fresco restano le impronte delle scarpe di {A}."],
      male: ["Il rullo va così piano che il commissario cammina accanto e con calma mette le manette a {A}. ¦ Senza nemmeno il fiatone."] } },
    "Materassino da Mare": { tag: "s", inseguimento: {
      ok: ["La volante arriva in spiaggia e trova cento materassini: {A} galleggia col cappellino, tra gli altri.",
        "La corrente porta {A} oltre la boa senza muovere un dito: gli agenti, in divisa, si fermano alla sabbia."],
      perde: ["Il materassino fischia e si sgonfia: {A} nuota a rana fino alla spiaggia vicina e lo lascia alle onde."],
      ferito: ["Il materassino passa la boa, ma il bagnino col binocolo ha visto benissimo chi ci sta sopra: {A}."],
      male: ["La corrente riporta il materassino a riva, proprio ai piedi degli agenti: manette per {A}, ancora in costume."] } },
    "Valigia con le Ruote": { inseguimento: {
      ok: ["La volante resta in cima alle scale mentre {A} cavalca la valigia giù e si infila nel sottopasso.",
        "In aeroporto tutti corrono col trolley: la volante non capisce chi stia scappando e {A} passa tranquillamente."],
      perde: ["La valigia si apre a metà discesa: {A} raccoglie il bottino e lascia il guscio vuoto e le mutande."],
      ferito: ["La volante desiste, ma sul nastro dei bagagli resta l'etichetta col nome di {A}."],
      male: ["La valigia finisce da sola sul nastro dei bagagli con {A} sopra: al termine c'è il commissario. Manette."] } },
    "Passaggio in Autostop": { inseguimento: {
      ok: ["Un camionista chiacchierone carica {A} e racconta la sua vita: la volante sorpassa e non guarda dentro.",
        "{A} alza il cartello «Ovunque»: un'auto si ferma e riparte subito, mentre la volante svolta altrove."],
      perde: ["Il camionista parla da due ore: {A} scappa dalle chiacchiere al primo autogrill e il passaggio finisce lì."],
      ferito: ["La volante resta indietro, ma al distributore l'autista chiacchierone descrive per filo e segno {A}."],
      male: ["{A} fa l'autostop e la prima a fermarsi è una volante: il commissario apre la portiera col sorriso. ¦ E le manette."] } },
    "Museo delle Cere": { tag: "s", perquisizione: {
      ok: ["La polizia perquisisce il museo delle cere: {A} fa la statua tra un re e un pirata e passano oltre. ¦ Due minuti senza respirare.",
        "Un bambino fa la linguaccia a {A} in posa, poi strilla «si è mosso!», ma l'agente non gli crede."],
      perde: ["Fa caldo, una statua si scioglie e gli agenti le toccano tutte: {A} lascia il museo per sempre."],
      ferito: ["Un agente si fa un selfie con la «statua» più riuscita del museo: è {A}, e la foto finisce in commissariato."],
      male: ["«Che cera perfetta, suda pure»: l'agente tocca il braccio di {A}, sente il caldo e tira fuori le manette."] },
      retata: {
      ok: ["Di notte le torce passano su cento facce immobili: quella di {A} è una come le altre e il blitz se ne va.",
        "Il cane poliziotto fiuta solo cera e vernice, starnutisce e trascina l'agente lontano da {A}."],
      perde: ["Nel blitz notturno la torcia si ferma su {A} che batte le palpebre: fuga dal retro, addio museo."],
      ferito: ["Il blitz non trova nessuno, ma per terra c'è il biglietto d'ingresso col nome di {A}. ¦ Ridotto, per giunta."],
      male: ["Una candela fa fumo, {A} starnutisce tra le statue e le torce del blitz si girano: manette."] } },
    "Miniera d'Oro Abbandonata": { tag: "s", perquisizione: {
      ok: ["La polizia chiama {A} dall'ingresso della miniera, risponde solo l'eco e gli agenti tornano in ufficio. ¦ Nessuno discute con l'eco.",
        "Gli agenti entrano in miniera, partono i pipistrelli e scappano di corsa: {A} resta dov'è. ¦ Il distintivo non li spaventa."],
      perde: ["Gli agenti trovano l'ingresso e piazzano una guardia fissa: {A} esce dal pozzo dell'aria e non torna più."],
      ferito: ["Il carrello parte da solo e porta ai poliziotti il cappello di {A}, con il nome cucito dentro."],
      male: ["{A} scappa dagli agenti in carrello, il binario finisce all'uscita, davanti alla volante: manette."] },
      retata: {
      ok: ["Nel cuore della notte il cane abbaia, l'eco moltiplica per venti e i poliziotti non capiscono dove sia {A}. ¦ Venti sospetti, zero trovati.",
        "Le torce del blitz svegliano i pipistrelli, gli agenti scappano coprendosi la testa e {A} torna a dormire."],
      perde: ["I cani trovano la galleria giusta e {A} se ne va dal cunicolo più stretto: la miniera ormai è bruciata."],
      ferito: ["Il blitz trova solo il sacco a pelo, ancora caldo, con lo scontrino del negozio a nome di {A}."],
      male: ["{A} starnutisce in fondo alla galleria e l'eco ripete lo starnuto fino all'ingresso: il blitz segue il suono."] } },
    "Tempio nella Giungla": { perquisizione: {
      ok: ["Arriva la polizia, {A} tocca la pietra giusta e un muro si chiude a nascondere tutto: vedono solo rovine.",
        "Gli agenti arrivano sudati, le scimmie rubano i cappelli e loro le inseguono invece di cercare {A}. ¦ Indagine sui cappelli aperta."],
      perde: ["Una scimmia mostra ai poliziotti una mazzetta del bottino: {A} scappa tra le liane e il tempio è perso."],
      ferito: ["La scimmia ruba la tessera della palestra di {A} e la regala al primo agente in cambio di una banana. ¦ Affare fatto."],
      male: ["La pietra girevole si inceppa proprio quando arrivano gli agenti: dietro, in bella vista, c'è {A}."] },
      retata: {
      ok: ["Di notte i cani arrivano al tempio, le scimmie tirano noci di cocco e la squadra rinuncia a cercare {A}. ¦ Legittima difesa da scimmia.",
        "Le torce frugano il tempio, ma {A} è dietro la parete di pietra che si apre solo pestando il terzo gradino."],
      perde: ["Il blitz scopre la porta di pietra: {A} fugge tra le liane e al tempio non si può più tornare."],
      ferito: ["Di notte {A} scansa il blitz su una liana, ma lascia una scarpa col nome sul plantare. ¦ L'aveva scritto la mamma."],
      male: ["La scimmia vuole il bottino, strilla, le torce la seguono fino a {A} e gli agenti chiudono le manette."] } },
    "Suite su una Nave da Crociera": { perquisizione: {
      ok: ["La polizia sale a bordo al porto, la nave suona la partenza e gli agenti scendono senza trovare {A}.",
        "Gli agenti bussano alla suite, {A} è al buffet tra duemila persone col piatto pieno e nessuno fa caso. ¦ Terzo giro di lasagne."],
      perde: ["Gli agenti aspettano la nave al prossimo porto: {A} scende con la spazzatura e non può più risalire."],
      ferito: ["La perquisizione in suite va a vuoto, ma in bacheca c'è la foto ricordo col capitano: in mezzo c'è {A}."],
      male: ["Al tavolo del capitano un agente chiede il sale e riconosce {A} che glielo passa: si sbarca in manette."] },
      retata: {
      ok: ["Il blitz notturno corre sul molo, ma la nave ha già salpato e {A} fa ciao dal balcone in accappatoio. ¦ Ci vediamo ai Caraibi.",
        "Di notte i cani salgono a bordo, sentono il buffet di mezzanotte e si scordano la suite di {A}."],
      perde: ["Le torce frugano il ponte delle suite: {A} sbarca di corsa al primo scalo e la crociera è finita."],
      ferito: ["Il blitz trova la cabina vuota e sul tavolino il braccialetto di bordo col nome di {A}."],
      male: ["La nave cambia porto di notte, ma quello nuovo è pieno di volanti: sulla passerella, manette a {A}."] } },
    "Stanza Dietro la Libreria": { tag: "s", perquisizione: {
      ok: ["La polizia guarda la libreria, vede solo enciclopedie, sbadiglia e se ne va: dietro c'è {A}. ¦ Mai aperta una in vita loro.",
        "Un agente sfila un libro e ne tira un altro, mai quello giusto: la parete resta chiusa e {A} respira."],
      perde: ["L'agente prende in prestito il libro che apre la parete: {A} scappa dalla finestra e la stanza è scoperta."],
      ferito: ["La parete tiene, ma sul ripiano c'è un libro della biblioteca mai restituito, con la tessera di {A} dentro."],
      male: ["Sulla libreria piena di polvere c'è un solo libro pulito: l'agente lo tira, la parete si apre e c'è {A}."] },
      retata: {
      ok: ["Di notte i cani grattano la libreria, gli agenti dicono «sono tarli» e il blitz se ne va senza {A}. ¦ Tarli che respirano.",
        "Le torce cercano ovunque, {A} respira piano dietro i romanzi e nessuno trova la porta segreta."],
      perde: ["I cani abbaiano alla parete finché non cede: {A} esce dal lucernario e la stanza segreta non lo è più."],
      ferito: ["Il blitz sente la parete scattare: {A} è già sul tetto, ma ha lasciato lì il diario col nome."],
      male: ["Nel silenzio del blitz la parete cigola da sola e si spalanca: in pigiama, davanti alle torce, c'è {A}."] } },
    "Vecchio Mulino con la Botola": { perquisizione: {
      ok: ["La polizia cerca nel mulino: la botola di {A} è sotto venti sacchi e nessuno ha voglia di spostarli.",
        "Un agente urta un sacco, esce bianco come un fantasma e va a lavarsi: la botola di {A} può aspettare. ¦ Sembrava un bignè."],
      perde: ["Gli agenti spostano i sacchi: {A} esce dal canale della ruota e il mulino, ormai, lo conoscono."],
      ferito: ["La botola resta chiusa, ma le impronte di farina delle scarpe di {A} portano al bar: il barista ricorda."],
      male: ["Sul pavimento bianco le impronte vanno dal frigo alla botola: l'agente la apre e ammanetta {A}."] },
      retata: {
      ok: ["Di notte {A} avvia la macina: col fracasso e la nuvola di farina il cane non sente più odore di niente.",
        "Le torce del blitz illuminano solo sacchi: sotto la botola {A} mangia pane e aspetta che se ne vadano. ¦ Pane, buio e pazienza."],
      perde: ["Il cane raspa sulla botola e {A} scappa dal canale dell'acqua: al mulino non si torna più."],
      ferito: ["Il blitz trova la botola vuota e, sul sacco più alto, l'impronta perfetta di una mano: quella di {A}."],
      male: ["La farina fa starnutire {A} tre volte sotto la botola: il blitz solleva il coperchio con le manette pronte."] } },
    "Passaggi Segreti del Teatro": { perquisizione: {
      ok: ["La polizia entra in teatro durante le prove: {A} sbuca in costume, dice due battute e nessuno sospetta.",
        "Gli agenti salgono sul palco, la botola inghiotte {A} e il regista grida che era previsto dal copione. ¦ Bis!"],
      perde: ["Un agente finisce per sbaglio nel passaggio segreto: {A} esce dalla buca del suggeritore e non rientra più."],
      ferito: ["La polizia non trova {A}, ma in camerino c'è il copione con il suo nome sulla copertina."],
      male: ["{A} scappa nella botola, sbaglia leva e risale al centro del palco: applaude la platea, poi le manette."] },
      retata: {
      ok: ["Di notte i cani fiutano cento costumi usati, non capiscono più niente e il blitz lascia stare {A}. ¦ Troppi odori per un naso solo.",
        "Il blitz accende i riflettori: {A} passa nel cunicolo sotto il palco mentre gli agenti guardano in alto."],
      perde: ["Le torce scovano il passaggio dietro il fondale: {A} esce dai tetti e il teatro resta presidiato."],
      ferito: ["Il blitz trova solo il mantello di scena, con in tasca la ricevuta della lavanderia a nome di {A}."],
      male: ["Di notte la botola cede e {A} cade sul materasso sotto il palco, tra le zampe del cane. Manette."] } },
    "Casa sul Vulcano": { perquisizione: {
      ok: ["La polizia guarda la salita del vulcano, sente una scossetta e va a cercare altrove: {A} brinda in terrazza.",
        "Due agenti arrivano sudati alla casa di {A}, vedono la cenere sul tetto e scendono senza neppure bussare."],
      perde: ["Il commissario fa evacuare il vulcano «per sicurezza» e mette i sigilli: {A} saluta la terrazza calda."],
      ferito: ["La polizia non trova nessuno, ma sulla cenere davanti a casa c'è l'impronta intera della scarpa di {A}."],
      male: ["{A} prende il sole sulla terrazza calda e non sente la jeep: gli agenti salgono con le manette in mano."] },
      retata: {
      ok: ["Di notte il vulcano brontola proprio mentre i cani salgono: la squadra torna giù e {A} si rigira nel letto. ¦ Grazie, montagna.",
        "Il blitz avanza nella cenere fino alle ginocchia, i cani si rifiutano e nessuno arriva alla porta di {A}."],
      perde: ["Le torce arrivano in cima: {A} scende dal sentiero nero sul retro e a quella casa non si torna."],
      ferito: ["Il blitz perquisisce la casa vuota: sul frigo c'è il calendario con i turni e il nome di {A}."],
      male: ["Il vulcano fa un bagliore rosso, illumina a giorno il terrazzo e il blitz vede {A} in mutande: manette."] } },
    "Rifugio Antiaereo sotto la Piazza": { tag: "s", perquisizione: {
      ok: ["La polizia perquisisce tutta la piazza tra le bancarelle, e sotto i loro piedi {A} apre una scatoletta.",
        "Un agente inciampa sul tombino del rifugio, impreca e tira dritto: {A}, là sotto, resta in silenzio. ¦ Zitti come le scatolette."],
      perde: ["Il comune manda gli operai al tombino insieme agli agenti: {A} esce dall'uscita di emergenza e addio rifugio."],
      ferito: ["Il rifugio regge, ma dalla grata si sente {A} ordinare una pizza al telefono, con nome e cognome."],
      male: ["{A} finisce le scorte, sbuca dal tombino in pieno mercato e trova un agente in fila alle olive: manette."] },
      retata: {
      ok: ["Il blitz notturno gira la piazza deserta, i cani annusano il banco del pesce e ignorano il tombino di {A}.",
        "Le torce passano sopra la grata, {A} si gira sulla branda e la squadra va a cercare in centro."],
      perde: ["Il cane si siede sul tombino e non si muove: {A} scappa dal cunicolo vecchio e il rifugio è perduto."],
      ferito: ["Il blitz scende nel rifugio vuoto e trova sulla branda la tessera del supermercato di {A}."],
      male: ["Nel rifugio scatta la vecchia sirena: la piazza si sveglia, il blitz apre il tombino e arresta {A}."] } },
    "Ambasciata di un Paese Minuscolo": { perquisizione: {
      ok: ["La polizia bussa, {A} mostra la bandierina sul portone e gli agenti ricordano che lì non possono entrare.",
        "Gli agenti vogliono perquisire, l'ambasciatore offre tre biscotti e dice no: {A} guarda dalla finestra. ¦ Potenza della diplomazia."],
      perde: ["Il piccolo Paese firma un accordo e apre la porta alla polizia: {A} scappa dal cortile, addio ambasciata."],
      ferito: ["La polizia resta fuori, ma fotografa al balcone {A} che saluta col passaporto in mano. ¦ Nuovo di zecca."],
      male: ["{A} ritira la pizza mezzo passo fuori dal Paese: gli agenti aspettavano solo quello. Manette."] },
      retata: {
      ok: ["Il blitz notturno arriva al cancello, legge la targa dorata e torna in caserma: {A} continua a dormire.",
        "Di notte i cani tirano verso l'ambasciata, ma gli agenti non possono scavalcare e {A} continua a russare. ¦ Immunità da pisolino."],
      perde: ["È la festa nazionale: entrano cuochi, trombe e agenti in borghese. {A} fugge e l'ambasciata è bruciata."],
      ferito: ["Infilato nel cancello il blitz trova il modulo per la cittadinanza, compilato da {A} con nome e cognome."],
      male: ["Nella festa di notte {A} balla fino alla strada, fuori dal confine: la squadra l'aspetta con le manette."] } },
    "Ranch in Patagonia": { perquisizione: {
      ok: ["La polizia telefona al vicino di {A}, a cento chilometri: non vede mai niente, e la pratica si chiude.",
        "Due agenti arrivano al ranch dopo un giorno di viaggio, i lama sputano e loro ripartono senza cercare {A}. ¦ Accoglienza locale."],
      perde: ["Un elicottero trova il ranch: {A} sella un cavallo e scompare nella pampa, lasciando casa e lama."],
      ferito: ["Il vento strappa dallo stendino la maglietta col nome di {A} e la porta dritta alla jeep degli agenti."],
      male: ["{A} vede la jeep da lontano, ha un'ora per scappare, fa la siesta e si sveglia con le manette."] },
      retata: {
      ok: ["Di notte il vento spegne le torce, i cani inseguono un lama e la squadra si perde lontano da {A}.",
        "La pampa è così grande che il blitz circonda il ranch sbagliato. Da lontano {A} vede le luci e ride. ¦ Capita, a cento chilometri."],
      perde: ["I fari del blitz si vedono da venti chilometri: {A} parte a cavallo e il ranch resta agli agenti."],
      ferito: ["Il blitz trova il ranch vuoto, ma la stufa è accesa e sul tavolo c'è una cartolina firmata da {A}."],
      male: ["I lama di notte urlano e sputano intorno a {A} che scappa: le torce puntano lì e scattano le manette."] } },
    "Serra di Fiori": { perquisizione: {
      ok: ["La polizia entra nella serra, il polline scatena una raffica di starnuti e scappano senza vedere {A}. ¦ Allergia alla giustizia.",
        "Gli agenti guardano tra le felci, parte l'annaffiatoio e se ne vanno bagnati: tra le foglie c'è {A}."],
      perde: ["Un agente sposta un vaso, poi tutta la fila: {A} esce dal vetro rotto sul retro e la serra è persa."],
      ferito: ["La polizia non trova nessuno, ma dai vetri appannati salta fuori una scritta fatta col dito: «{A}»."],
      male: ["Il polline fa starnutire {A} proprio mentre l'agente annusa una rosa: si guardano e scattano le manette."] },
      retata: {
      ok: ["Di notte i cani entrano tra i gigli, non sentono altro che profumo e portano il blitz lontano da {A}.",
        "Le torce si riflettono sui vetri e accecano gli agenti: passano oltre senza vedere {A} tra le piante."],
      perde: ["A mezzanotte l'annaffiatoio parte, {A} strilla e il blitz accorre: fuga nel buio e addio serra."],
      ferito: ["Il blitz trova le felci schiacciate a forma di persona e, accanto, l'orologio inciso di {A}."],
      male: ["La serra è di vetro: da fuori il blitz punta le torce e vede {A} accanto alle orchidee. Manette."] } },
    "Negozio di Mobili": { perquisizione: {
      ok: ["La polizia gira per il negozio di mobili, {A} finge di provare il materasso e nessuno guarda due volte. ¦ Lo prende, forse.",
        "Gli agenti si perdono tra le camerette finte, chiedono l'uscita al commesso e non incontrano {A}."],
      perde: ["Un commesso chiede a {A} quale cameretta compra, gli agenti si voltano: fuga tra gli scaffali, addio negozio."],
      ferito: ["La polizia non trova nessuno, ma il commesso ha l'ordine del comò firmato da {A}, con indirizzo."],
      male: ["{A} si chiude in un armadio in esposizione, un agente lo apre per provare le ante: manette."] },
      retata: {
      ok: ["Il negozio di notte è pieno di letti: il blitz ne controlla cento, salta il centunesimo e {A} dorme lì.",
        "I cani puntano verso il reparto peluche, gli agenti frugano orsacchiotti e {A} rimane sotto il piumone. ¦ L'orso non parla."],
      perde: ["Le torce del blitz trovano il letto ancora caldo: {A} scappa dal magazzino e al negozio non torna più."],
      ferito: ["Il blitz trova il letto in esposizione sfatto e il cartellino del prezzo corretto a mano da {A}."],
      male: ["La squadra irrompe e accende le luci del reparto notte: {A} dorme nel letto col prezzo. Scattano le manette."] } },
    "Circo in Viaggio": { tag: "r", perquisizione: {
      ok: ["La polizia cerca al circo: {A} fa un capitombolo col naso rosso e gli agenti, ridendo, tirano dritto. ¦ Sipario.",
        "Gli agenti arrivano al tendone mentre il circo sta partendo: il camion di {A} è già in curva. ¦ Orario perfetto."],
      perde: ["Il direttore vede la polizia e licenzia il clown nuovo: {A} scappa dal retro del tendone, addio circo."],
      ferito: ["La polizia trova il manifesto nuovo: «Stasera fa il clown {A}». La foto è enorme."],
      male: ["{A} fa il clown così bene che chiedono il bis: il trucco cola, gli agenti riconoscono la faccia. Manette."] },
      retata: {
      ok: ["Di notte i cani poliziotto incontrano i barboncini ammaestrati, si mettono a saltare e dimenticano {A}.",
        "Il blitz fruga tra i carrozzoni, ma il circo leva le tende all'alba e {A} parte prima che finiscano."],
      perde: ["Arriva la polizia, l'orchestrina suona fortissimo e {A} sguscia via: al circo non potrà più tornare."],
      ferito: ["Il blitz non trova {A}, ma nella roulotte c'è il parrucchino da clown con lo scontrino a suo nome."],
      male: ["Il cannone del circo fa un botto a mezzanotte, le torce corrono lì e {A} esce dalla canna. Manette."] } },
    "Vecchio Cinema di Paese": { perquisizione: {
      ok: ["La polizia entra in sala durante il film muto: al buio nessuno riconosce la testa di {A} tra le poltrone.",
        "Gli agenti aprono la cabina di proiezione, vedono solo pellicole e non si accorgono di {A} dietro un telo."],
      perde: ["Luci accese in sala, gli agenti controllano fila per fila: {A} scappa da dietro lo schermo, addio cinema."],
      ferito: ["La polizia non trova nessuno, ma sull'ultima poltrona c'è la tessera fedeltà del cinema intestata a {A}."],
      male: ["Davanti al proiettore passa l'ombra di {A} grande come il muro: l'agente alza gli occhi, poi le manette."] },
      retata: {
      ok: ["Di notte il blitz trova il proiettore acceso, si ferma a guardare il finale e {A} se la dorme di sopra. ¦ Niente spoiler al commissario.",
        "Il cane poliziotto si butta sul popcorn sparso per la sala e la squadra non sale mai da {A}. ¦ Servizio interrotto."],
      perde: ["Le torce salgono in cabina: {A} scende dalla grondaia e il vecchio cinema resta sotto controllo."],
      ferito: ["Il blitz trova in cabina un filmino di prova: nell'ultima immagine c'è {A} che saluta."],
      male: ["{A} mastica popcorn nel silenzio del film muto: il blitz segue il rumore e chiude le manette."] } },
    "Officina del Meccanico": { perquisizione: {
      ok: ["La polizia entra in officina, da sotto un'auto spuntano solo gli scarponi di {A} e nessuno chiede nulla.",
        "Con la tuta unta addosso {A} dice all'agente: «Quel nome? Mai sentito». E lui se ne va. ¦ Recitazione da premio."],
      perde: ["Un agente fa abbassare il ponte dell'officina: {A} rotola fuori, scappa e il meccanico chiude la porta."],
      ferito: ["La polizia non riconosce nessuno, ma sul cofano restano le impronte d'olio di tutta la mano di {A}."],
      male: ["Un cliente rivuole l'auto, il ponte sale e sotto spunta {A} con le mani unte: gli agenti hanno le manette."] },
      retata: {
      ok: ["Di notte i cani entrano in officina, la puzza di benzina li confonde e il blitz passa oltre {A}.",
        "Il blitz apre ogni cofano e ogni baule, ma {A} è nella fossa coperta da una tavola di legno."],
      perde: ["Le torce illuminano la fossa: {A} scappa dal lavaggio sul retro e l'officina è ormai nei verbali."],
      ferito: ["Il blitz trova una tuta buttata sul cric, con ricamato il nome di {A}. ¦ Regalo della zia."],
      male: ["{A} urta una chiave inglese nel buio dell'officina: il blitz segue il rumore e chiude le manette."] } },
    "Agriturismo": { perquisizione: {
      ok: ["La polizia chiede di {A} a colazione, ma la padrona offre marmellata e gli agenti dimenticano la domanda. ¦ Era di fichi.",
        "Gli agenti cercano tra gli ospiti, {A} è in mezzo alle pecore col cappello di paglia e passano oltre."],
      perde: ["Un altro ospite scrive agli agenti che {A} ha una valigia sospetta: fuga dal fienile e addio camera."],
      ferito: ["La polizia va via senza trovare {A}, ma sul registro degli ospiti c'è la sua firma per esteso."],
      male: ["{A} lascia una recensione dettagliata con foto del bottino sul letto: arrivano gli agenti con le manette."] },
      retata: {
      ok: ["Di notte le pecore belano tutte insieme ai cani, il blitz non sente più niente e {A} continua a dormire. ¦ Muro di lana.",
        "Il blitz fruga pollaio e dispensa, assaggia la marmellata e non sale mai in camera di {A}."],
      perde: ["Le torce passano di camera in camera: {A} si cala nel frutteto e all'agriturismo non torna più."],
      ferito: ["Il blitz trova il letto vuoto e la prenotazione della colazione: nome di {A} e ora esatta."],
      male: ["Il cane poliziotto segue il profumo di marmellata fino alle dita di {A}. Manette tra le briciole."] } },
    "Casello Ferroviario Abbandonato": { perquisizione: {
      ok: ["Arrivano gli agenti, le sbarre si abbassano e un treno merci lunghissimo li blocca: {A} fa un pisolino.",
        "Gli agenti bussano, {A} innaffia l'orto con un cappellaccio e risponde «qui nessuno, da quarant'anni». ¦ Cappellaccio credibile."],
      perde: ["Gli agenti trovano il letto disfatto: {A} salta sul treno merci che rallenta e il casello resta a loro."],
      ferito: ["Il telefono a manovella squilla durante il controllo: la zia chiede di {A}, e l'agente prende nota."],
      male: ["{A} scappa sui binari, ma il passaggio a livello è chiuso e di là c'è la volante. Manette."] },
      retata: {
      ok: ["Il blitz notturno arriva al casello, passa l'espresso, il fischio copre tutto e {A} resta al buio.",
        "Di notte le sbarre scendono davanti alla colonna di volanti, {A} si gira dall'altra e continua a dormire."],
      perde: ["Le torce circondano il casello: {A} scappa lungo i binari e sotto quel tetto non torna più."],
      ferito: ["Il blitz trova il casello vuoto e nell'orto un cartellino sui pomodori: «Orto di {A}»."],
      male: ["Nel buio {A} urta il telefono a manovella, che chiama il commissariato: il blitz arriva a colpo sicuro."] } },
    "Sala Prove": { tag: "r", perquisizione: {
      ok: ["La polizia apre la porta della sala prove, parte la batteria a tutta forza e richiudono senza vedere {A}. ¦ Rullo di salvezza.",
        "Gli agenti cercano tra gli amplificatori, {A} fa il cantante che mancava e la band fa muro."],
      perde: ["{A} canta così male che il gruppo chiama gli agenti per farsi liberare: fuga e addio sala prove."],
      ferito: ["La polizia non vede nessuno, ma sul muro c'è la scaletta con scritto «voce: {A}»."],
      male: ["{A} canta a occhi chiusi, la polizia entra senza farsi sentire e chiude le manette sul microfono."] },
      retata: {
      ok: ["Di notte il blitz passa davanti alla sala insonorizzata, non sente niente e {A} continua il suo assolo.",
        "I cani fiutano sotto la porta, {A} dà un colpo di piatti e scappano in corridoio con le orecchie basse. ¦ Critica musicale."],
      perde: ["Qualcuno lascia la porta aperta e il rumore arriva in strada: {A} fugge dalla finestra, sala bruciata."],
      ferito: ["Il blitz trova le bacchette ancora calde con le iniziali di {A} incise a mano."],
      male: ["{A} prova l'acuto a mezzanotte senza chiudere la porta: la squadra entra a tempo, manette in mano."] } },
    "Deposito dei Carri di Carnevale": { perquisizione: {
      ok: ["La polizia gira tra i carri, {A} è dentro la testa gigante di cartapesta e la guardano solo in faccia. ¦ Faccia da re.",
        "Un agente urta il carro, piovono coriandoli a secchi e la squadra esce pulendosi senza trovare {A}."],
      perde: ["Gli operai agganciano il carro di {A} per la sfilata davanti agli agenti: fuga tra la folla, addio deposito."],
      ferito: ["La testa di cartapesta resta chiusa, ma {A} lascia l'impronta dei pantaloni nella colla fresca. ¦ Misure prese."],
      male: ["La testa gigante starnutisce in piena perquisizione: l'agente apre lo sportello e arresta {A}."] },
      retata: {
      ok: ["Di notte le torce illuminano facce enormi e ghignanti, gli agenti si spaventano e lasciano perdere {A}.",
        "Il cane poliziotto si incolla a un naso di cartapesta, tutti corrono a staccarlo e {A} dorme tranquillo. ¦ Operazione naso."],
      perde: ["Il blitz buca la testa del re del carnevale: {A} scivola fuori dal retro e quel nascondiglio è finito."],
      ferito: ["La squadra segue una scia di coriandoli dal carro fino al bar dove tutti conoscono {A}."],
      male: ["{A} esce dalla testa di cartapesta per un goccio d'acqua proprio sotto le torce: scattano le manette."] } },
    "Casa di Riposo": { perquisizione: {
      ok: ["La polizia mostra la foto di {A}, ma dieci nonnine giurano: «È gente di famiglia», e gli agenti cedono.",
        "Gli agenti entrano durante la tombola, le nonnine zittiscono tutti e il terno lo segna {A} in santa pace. ¦ Ambo, terno, libertà."],
      perde: ["Una nonnina si arrabbia perché {A} vince a carte e chiama gli agenti: fuga dal giardino, addio stanza."],
      ferito: ["Le nonnine fanno muro, ma una mostra agli agenti la foto della festa: in primo piano c'è {A}."],
      male: ["La nonnina più dura d'orecchio dice all'agente «{A}? È in camera tre!». Arrivano le manette."] },
      retata: {
      ok: ["Di notte la direttrice sgrida il blitz perché sveglia tutti, gli agenti si scusano e {A} resta a letto.",
        "Il blitz controlla i letti, le nonnine hanno messo a {A} una cuffia a fiori e nessuno se ne accorge. ¦ Stava pure bene."],
      perde: ["Le torce entrano in corsia: {A} scappa con la vestaglia di un altro e al ricovero non torna più."],
      ferito: ["Il blitz non trova nessuno, ma sul tabellone del menù c'è scritto «minestrina doppia per {A}»."],
      male: ["Alle sei in punto {A} va per la minestrina e a tavola c'è già il blitz. Manette col brodo."] } },
    "Tenda in Giardino": { perquisizione: {
      ok: ["La polizia vede la tenda, chiede se ci sono bambini, {A} imita un bimbo che russa e se ne vanno. ¦ Talento sprecato.",
        "Il cane del vicino ringhia agli agenti, loro tornano in macchina e nessuno apre la tenda di {A}."],
      perde: ["Un agente tira un picchetto e la tenda crolla: {A} rotola tra i cespugli e scappa, niente più tenda."],
      ferito: ["La polizia trova la tenda vuota, ma dentro c'è il sacco a pelo con l'etichetta col nome di {A}."],
      male: ["La tenda si gonfia a forma di persona sdraiata: l'agente apre la cerniera e scattano le manette per {A}."] },
      retata: {
      ok: ["Di notte {A} spegne la torcia, il blitz scambia la tenda per un telo steso e passa oltre.",
        "Il cane del vicino abbaia a tutta voce, la squadra controlla il vicino e {A} resta nel sacco a pelo. ¦ Il vicino è ancora lì a spiegare."],
      perde: ["Le torce si fermano sulla tenda: {A} sbuca dal retro, scavalca la siepe e la tenda resta lì."],
      ferito: ["Il blitz trova la tenda vuota e la torcia accesa con l'adesivo: «Se trovata, è di {A}»."],
      male: ["{A} fa le ombre cinesi con la torcia: la squadra riconosce un coniglio, poi un profilo. Manette."] } },
    "Cabina per Fototessere": { perquisizione: {
      ok: ["La polizia cerca in stazione, {A} alza i piedi sullo sgabello, la tendina è chiusa e passano oltre.",
        "Un agente scosta la tendina, parte il flash e, mentre strizza gli occhi, {A} sfila via."],
      perde: ["L'agente entra in cabina per una foto e si siede in braccio a {A}: fuga, e la cabina resta sorvegliata."],
      ferito: ["La tendina regge, ma la macchinetta sputa quattro foto di {A} sul vassoio, davanti agli agenti."],
      male: ["Il sacco del bottino spunta sotto la tendina: l'agente tira la stoffa e arresta {A}."] },
      retata: {
      ok: ["Il blitz notturno trova la cabina con la tendina chiusa e la scritta «guasto»: {A} non si muove.",
        "Il cane annusa sotto la tendina, ci trova un panino e trascina il blitz lontano da {A}. ¦ Corruzione al prosciutto."],
      perde: ["Le torce si piantano sulla tendina: {A} scappa dal lato della macchina e la cabina viene sigillata."],
      ferito: ["Il blitz trova la cabina vuota, ma sul ripiano c'è una striscia di foto dove {A} fa la linguaccia."],
      male: ["Nel buio della stazione il flash parte da solo: quattro lampi, il blitz accorre e manette per {A}."] } },
    "Dietro un Cespuglio": { tag: "s", perquisizione: {
      ok: ["Gli agenti parlano proprio davanti al cespuglio, {A} non respira e loro se ne vanno a prendere un caffè. ¦ Macchiato, grazie.",
        "Un cane fa la pipì sul cespuglio di {A}, l'agente si allontana schifato e la perquisizione salta."],
      perde: ["Il giardiniere pota il cespuglio davanti agli agenti: {A} si ritrova allo scoperto, scappa e addio foglie."],
      ferito: ["La polizia passa oltre, ma tra le foglie restano il berretto e la tessera dell'autobus di {A}."],
      male: ["Il giardiniere taglia una fronda, sotto c'è {A} con la mano alzata a salutare: manette dagli agenti."] },
      retata: {
      ok: ["Di notte il cespuglio è solo un cespuglio: le torce scorrono sopra {A} e tirano dritto.",
        "I cani puntano il cespuglio, ma spunta un riccio, il blitz ride e {A} resta dietro le foglie. ¦ Il colpevole aveva gli aculei."],
      perde: ["Il blitz accerchia le siepi: {A} sguscia nel campo accanto e quel cespuglio è ormai bruciato."],
      ferito: ["Il blitz trova solo un nido di foglie schiacciate e una ricevuta della farmacia a nome di {A}."],
      male: ["Partono gli irrigatori, {A} salta su gridando, le torce puntano lì e la squadra chiude le manette."] } },
    "Vetrina di un Negozio": { perquisizione: {
      ok: ["{A} resta immobile in vetrina col cartellino «-50%»: la polizia guarda e passa oltre.",
        "Un agente fissa {A}, in posa da manichino: non batte ciglio, e lui va a cercare in magazzino. ¦ Professionalità."],
      perde: ["Un cliente vuole la giacca di {A}, che fa da manichino: strattoni, fuga in strada e addio vetrina."],
      ferito: ["La polizia non nota il finto manichino, ma un turista fotografa la vetrina e {A} finisce nella foto."],
      male: ["L'agente vuole comprare la giacca in vetrina, la sfila a {A} e sente «ahi». Scattano le manette."] },
      retata: {
      ok: ["Di notte il blitz passa sul marciapiede, vede solo manichini in saldo e {A} tiene la posa fino all'alba. ¦ Saldi di fine carriera.",
        "Il cane poliziotto abbaia al vetro, l'agente dice «sono i manichini» e {A} respira."],
      perde: ["Le torce entrano in vetrina: {A} finge di cadere, rotola nel retrobottega e scappa, negozio bruciato."],
      ferito: ["Il blitz trova il piedistallo vuoto e sotto ci sono le scarpe con dentro il nome di {A}."],
      male: ["La torcia abbaglia {A}, che chiude gli occhi: un manichino che strizza gli occhi finisce in manette."] } },
    "Sala d'Attesa del Dentista": { perquisizione: {
      ok: ["La polizia guarda in sala d'attesa, vede solo teste basse sulle riviste, anche quella di {A}, e se ne va.",
        "Gli agenti sentono il trapano, si stringono la mascella e se ne vanno prima di cercare {A}. ¦ Nessuno è così coraggioso."],
      perde: ["L'igienista riconosce {A} e telefona alla polizia: fuga con la bavetta addosso, addio sala d'attesa."],
      ferito: ["La polizia esce a mani vuote, ma sul bancone c'è la cartella del dentista con nome e indirizzo di {A}."],
      male: ["Il commissario ha mal di denti, si siede proprio accanto a {A} e tira fuori le manette."] },
      retata: {
      ok: ["Il blitz notturno controlla lo studio buio, trova solo riviste del secolo scorso e se ne va senza {A}.",
        "Di notte il cane sente odore di disinfettante, ricorda il veterinario e trascina la squadra lontano da {A}. ¦ Trauma da siringa."],
      perde: ["Le torce passano sotto le sedie: {A} scappa dalla finestrella del bagno e lo studio è ormai segnato."],
      ferito: ["Il blitz trova sulla sedia una rivista con il cruciverba fatto e firmato da {A}."],
      male: ["«Prego, tocca a lei», chiama il poliziotto col camice: {A} si alza per abitudine. Manette."] } },
    "Piscina di Palline": { perquisizione: {
      ok: ["La polizia entra alla festa, {A} è sotto le palline con solo il naso fuori e gli agenti mangiano la torta. ¦ Indagine al cioccolato.",
        "Un bambino dice all'agente che lì c'è un coccodrillo, l'agente ride e non controlla dove sta {A}."],
      perde: ["L'agente si butta tra le palline: {A} esce dallo scivolo, scappa e la piscina ha chiuso per indagini."],
      ferito: ["La polizia va via, ma sul bordo resta il calzino di {A}, col nome scritto dalla mamma."],
      male: ["Una pallina si muove da sola, l'agente la segue col dito e sotto trova il naso di {A}. Manette."] },
      retata: {
      ok: ["Di notte i cani si tuffano tra le palline, giocano come cuccioli e il blitz scorda {A} sul fondo. ¦ Fuori servizio.",
        "Le torce passano sul mare di palline colorate, nessuna si muove e {A} trattiene il fiato finché vanno via."],
      perde: ["Il blitz svuota la piscina: {A} scappa dal parco giochi e tra le palline non torna più."],
      ferito: ["Sul fondo della piscina il blitz pesca la chiave dell'armadietto col nome di {A}."],
      male: ["{A} russa sotto le palline, che saltellano a tempo: la squadra scava con una scopa e scattano le manette."] } },
    "Sotto l'Ombrellone": { perquisizione: {
      ok: ["La polizia cerca {A} in spiaggia, ma ci sono duecento ombrelloni uguali, giornali uguali e occhiali uguali.",
        "Un agente chiede al bagnino di {A}: il bagnino indica un ombrellone, poi un altro, poi torna al lavoro. ¦ Precisione da bagnino."],
      perde: ["Arriva l'alta marea durante i controlli: {A} scappa con le ciabatte in mano e l'ombrellone va al largo."],
      ferito: ["La polizia non riconosce nessuno, ma il bagnino ha il registro degli affitti: ombrellone 112, {A}."],
      male: ["L'agente abbassa il giornale a {A}: è quello di oggi, con la sua foto in prima pagina. Manette."] },
      retata: {
      ok: ["Di notte il blitz trova duecento ombrelloni chiusi, ne apre dieci, si stufa e non arriva a quello di {A}.",
        "Il cane poliziotto scava una buca nella sabbia per un osso e il blitz dimentica il lettino di {A}. ¦ Priorità."],
      perde: ["Le torce setacciano la spiaggia: {A} fugge lungo la riva e quell'ombrellone diventa sorvegliato."],
      ferito: ["Sotto il lettino il blitz trova la tessera dello stabilimento con la foto di {A} in costume."],
      male: ["{A} dorme sul lettino con la sveglia puntata: suona a mezzanotte e il blitz segue il trillo. Manette."] } },
    "Dietro il Cartello Stradale": { tag: "s", perquisizione: {
      ok: ["La polizia cerca lungo la strada, {A} si mette di profilo dietro il cartello e nessuno nota niente.",
        "Gli agenti si fermano al cartello per leggerlo, «lavori in corso», e girano l'auto senza vedere {A}. ¦ Segnaletica alleata."],
      perde: ["Gli operai portano via il cartello mentre gli agenti sono lì: {A} scappa nel fosso, riparo finito."],
      ferito: ["La polizia passa oltre, ma sul cartello resta la sciarpa di {A} impigliata, con l'etichetta col nome."],
      male: ["Un'auto chiede la strada, {A} risponde da dietro il cartello: al volante c'è il commissario. Manette."] },
      retata: {
      ok: ["Di notte i fari del blitz illuminano il cartello, {A} è in ombra dietro il palo e le volanti filano.",
        "Il cane si ferma al palo, fa il suo bisogno e riparte, senza accorgersi delle scarpe di {A} accanto."],
      perde: ["Le torce puntano il cartello: {A} si tuffa nel campo di mais e a quel palo non torna."],
      ferito: ["La pattuglia fotografa il cartello: dietro, illuminato dai lampeggianti, si vede bene il viso di {A}."],
      male: ["Il cartello è stretto, il gomito di {A} sporge e la torcia del blitz ci si ferma sopra. Manette."] } },
    "Casa dell'Ex": { perquisizione: {
      ok: ["La polizia chiede di {A}, l'ex giura «con me ha chiuso» e piange così tanto che gli agenti se ne vanno.",
        "La mamma dell'ex racconta agli agenti tutta la storia d'amore con {A}: dopo un'ora scappano. ¦ Nemmeno il commissario resiste."],
      perde: ["L'ex trova le felpe ancora da restituire, si arrabbia e sbatte fuori {A} davanti agli agenti: fuga."],
      ferito: ["La polizia non trova {A}, ma l'ex mostra i vecchi album di coppia per sfogarsi. ¦ Foto nitide."],
      male: ["Agli agenti l'ex dice «è in bagno, portatevelo via»: la porta si apre e le manette si chiudono su {A}."] },
      retata: {
      ok: ["Di notte la mamma dell'ex apre in vestaglia, sgrida il blitz per il rumore e {A} resta sul divano.",
        "Il blitz cerca in salotto, trova un silenzio gelido tra {A} e l'ex, si imbarazza e va via."],
      perde: ["Le torce entrano in casa: {A} esce dalla finestra della cucina e l'ex cambia serratura per sempre."],
      ferito: ["Il blitz trova la felpa sulla sedia e l'ex dice subito di chi è, con nome e cognome: {A}."],
      male: ["{A} e l'ex litigano sulle felpe così forte che il blitz entra e chiude la lite con le manette."] } },
    "Dentro il Pianoforte": { tag: "r", perquisizione: {
      ok: ["La polizia perquisisce il salone, {A} respira, parte un «do» e l'agente dà la colpa al gatto. ¦ Il gatto non c'è.",
        "Un agente si siede al pianoforte e suona fortissimo una canzoncina: copre il respiro di {A} e se ne va. ¦ Fa pure il bis."],
      perde: ["L'accordatore arriva con gli agenti e apre il coperchio: {A} scappa e il pianoforte non è più un rifugio."],
      ferito: ["La polizia non apre il piano, ma sul leggio trova lo spartito con il nome di {A} scritto in cima."],
      male: ["Un agente preme un tasto, il martelletto colpisce il naso di {A} e il piano dice «ahi». Manette."] },
      retata: {
      ok: ["Nel blitz il cane urta i tasti mentre {A} si muove là dentro: gli agenti danno la colpa solo al cane.",
        "Di notte il piano suona a ogni respiro di {A}: gli agenti lo credono stregato e scappano senza aprirlo."],
      perde: ["Il blitz sente la nota, forza il coperchio e {A} salta fuori dall'altro lato: pianoforte perso."],
      ferito: ["Il blitz non apre il piano, ma tra i tasti trova un braccialetto col nome di {A}."],
      male: ["Il blitz prova due note al piano, un martelletto pizzica {A}, parte uno strillo e scattano le manette."] } },
    "Nel Pollaio": { tag: "r", perquisizione: {
      ok: ["La polizia sente le galline starnazzare, dà un'occhiata e scappa dall'odore prima di vedere {A}.",
        "L'agente chiede uova fresche al contadino, se le porta via e non guarda nella cesta dietro cui c'è {A}. ¦ Sei, a chilometro zero."],
      perde: ["Le galline cacciano {A} a beccate proprio davanti agli agenti: fuga nei campi e addio pollaio."],
      ferito: ["La polizia non trova nessuno, ma sull'uovo più grosso c'è l'impronta del pollice di {A}."],
      male: ["La gallina cova sulla testa di {A} e l'agente si chiede perché il nido abbia gli occhiali. Manette."] },
      retata: {
      ok: ["Di notte nel pollaio scoppia il finimondo, galline ovunque: il blitz si ritira senza {A}. ¦ Tornano pieni di piume.",
        "Il cane poliziotto vede il gallo, si spaventa e tira tutta la squadra lontano da {A}."],
      perde: ["Le torce fanno partire il coro delle galline: {A} scappa dal buco sul retro e il pollaio è perso."],
      ferito: ["Il blitz trova un nido caldo e tra la paglia il portachiavi col nome di {A}."],
      male: ["Il gallo canta nell'orecchio di {A}, parte un urlo, si accendono le torce e scattano le manette."] } },
    "Sotto il Tavolo del Ristorante": { perquisizione: {
      ok: ["La polizia entra a pranzo, {A} è sotto la tovaglia lunga e gli agenti vedono solo scarpe dei clienti.",
        "Un agente chiede di {A}, il cameriere pensa sia un piatto del giorno e risponde «finito». ¦ Finito davvero."],
      perde: ["Il cameriere alza la tovaglia per sparecchiare sotto gli occhi degli agenti: {A} scappa dalla cucina."],
      ferito: ["La polizia controlla la sala, {A} si salva, ma sul tavolo resta lo scontrino della carta con la sua firma."],
      male: ["Cade una polpetta, l'agente si china a raccoglierla e trova {A} con la bocca aperta. Manette."] },
      retata: {
      ok: ["Il blitz notturno trova il ristorante chiuso, sbircia dal vetro e {A} dorme sotto la tovaglia.",
        "Di notte il cane trova le polpette cadute, mangia tutto e riporta la squadra fuori senza cercare {A}. ¦ Indagine digestiva."],
      perde: ["Le torce rovesciano le sedie: {A} fugge dalla cucina e quel tavolo non sarà più un rifugio."],
      ferito: ["Sotto il tavolo il blitz trova il tovagliolo col conto di {A}, con nome e numero di telefono."],
      male: ["{A} rosicchia un grissino nel silenzio della sala: il blitz alza la tovaglia e chiude le manette."] } },
    "Casa sull'Albero": { perquisizione: {
      ok: ["La polizia guarda su, i bambini chiedono la parola d'ordine, gli agenti la sbagliano e {A} resta su. ¦ Era «pernacchia».",
        "{A} ritira la scaletta di corda appena vede le divise: gli agenti guardano in su, sbuffano e se ne vanno."],
      perde: ["Un agente sale sull'albero: {A} si cala dal ramo nel giardino del vicino e quella casetta è persa."],
      ferito: ["La polizia non sale, ma lo scoiattolo lascia cadere la carta d'identità di {A} ai loro piedi."],
      male: ["La scaletta è rimasta giù: l'agente sale con calma e mette le manette a {A} tra le figurine."] },
      retata: {
      ok: ["Di notte le torce frugano il cortile, ma nessuno alza gli occhi e {A} dorme tra i rami.",
        "Il cane abbaia all'albero, gli agenti vedono lo scoiattolo, ridono e portano il blitz altrove, lontano da {A}. ¦ Sospetto con la coda."],
      perde: ["Un'asse scricchiola sotto le torce: {A} si lascia scivolare sul tetto del garage, casetta addio."],
      ferito: ["Il blitz trova la casetta vuota e, inciso sul tronco, «Casetta di {A}»."],
      male: ["Un'asse cede e {A} atterra sul telone in mezzo alla squadra, che ha già le manette pronte."] } },

    // ---------------- LE CARTE IN PIÙ (25 dic 2026: 150 per round) ----------------
    "Ex Commissario in Pensione": { caveau: {
      ok: ["La guardia del caveau saluta l'ex commissario come ai bei tempi e gli apre: {A} esce col bottino.",
        "L'ex commissario sa che le ronde si fermano per il caffè delle tre: {A} svuota il caveau in quei minuti. ¦ Il caffè lo facevano anche ai suoi tempi."],
      scappa: ["Davanti al caveau all'ex commissario torna l'onestà: molla la banda e lascia {A} con la porta chiusa."],
      ferito: ["L'ex commissario spegne l'allarme, ma per abitudine scrive sul registro chi è con lui: {A}."] },
      indagine: {
      ok: ["Il commissario chiede consiglio all'ex commissario, suo maestro, che lo manda a cercare lontano da {A}.",
        "A pranzo col commissario che indaga, l'ex commissario gli corregge il verbale: sparisce il nome di {A}."],
      scappa: ["Il commissario non ci capisce niente: l'ex commissario si sente in colpa, molla {A} e va ad aiutarlo."],
      ferito: ["Il commissario riconosce nel colpo lo stile dell'ex commissario, suo maestro: ora tiene d'occhio {A}. ¦ Allievo molto attento."],
      male: ["L'ex commissario non regge lo sguardo del suo allievo, che ora indaga: confessa e {A} va dentro. ¦ E chiede pure scusa."] } },
    "Imitatrice di Voci": { caveau: {
      ok: ["L'imitatrice telefona alla guardia con la voce del direttore: «Apra il caveau». E {A} entra col carrello.",
        "La guardia sente al citofono la voce di sua madre che la chiama a cena, corre fuori e {A} svuota il caveau."],
      scappa: ["L'imitatrice prova la voce del direttore, una radio la sente e la assume: saluta {A} e va in onda."],
      ferito: ["L'imitatrice sbaglia voce, la guardia si insospettisce e lei, nel panico, chiama {A} per nome."] },
      indagine: {
      ok: ["Con la voce del capo della polizia l'imitatrice ordina al commissario di chiudere il caso su {A}. ¦ Obbedisce.",
        "L'imitatrice chiama il commissario fingendosi un testimone e gli descrive tutt'altra persona: {A} respira."],
      scappa: ["L'imitatrice si fa i complimenti con la voce di un regista, ci crede, parte per fare teatro e molla {A}."],
      ferito: ["L'imitatrice fa il finto testimone, ma le scappa la sua voce vera: il commissario capisce e indaga su {A}."],
      male: ["L'imitatrice prova per gioco la voce di {A} che confessa: il commissario è dietro la porta e scatta l'arresto."] } },
    "Agente Assicurativa della Banca": { caveau: {
      ok: ["L'assicuratrice sfoglia la polizza: l'allarme del caveau è guasto il martedì. Stanotte è martedì e {A} entra.",
        "L'assicuratrice fa firmare alle guardie dieci pagine di moduli: intanto {A} svuota il caveau con calma."],
      scappa: ["L'assicuratrice si ricorda che, se il caveau viene svuotato, i danni li paga lei: saluta {A} e se ne va."],
      ferito: ["L'assicuratrice vuole una firma da chi entra nel caveau, poi lascia lì il foglio: c'è il nome di {A}."] },
      indagine: {
      ok: ["L'assicuratrice convince il commissario che la banca si è derubata da sola: lui lascia stare {A}.",
        "Per continuare l'indagine il commissario deve compilare trenta moduli dell'assicuratrice: lascia stare {A}."],
      scappa: ["L'assicuratrice scopre che per colpa del furto la licenziano: corre a salvare il posto e molla {A}."],
      ferito: ["Sulla polizza dell'assicuratrice il commissario trova un appunto a matita: «chiamare {A}». Ora indaga."],
      male: ["Per non perdere il posto l'assicuratrice dice tutto: il commissario legge i nomi e va a prendere {A}."] } },
    "Astronoma": { caveau: {
      ok: ["L'astronoma aspetta la notte senza luna: fuori è buio pesto e {A} attraversa il cortile fino al caveau.",
        "Dal tetto l'astronoma segue le ronde col telescopio e avvisa via radio: {A} passa tra una e l'altra."],
      scappa: ["Sul tetto della banca l'astronoma vede una cometa, la insegue col telescopio e lascia {A} col caveau chiuso."],
      ferito: ["L'astronoma sceglie la notte buia, ma la luna esce in anticipo: la telecamera vede benissimo il viso di {A}. ¦ Era un errore di calcolo."] },
      indagine: {
      ok: ["L'astronoma mostra al commissario una foto di {A} al telescopio, con data e ora del colpo: alibi perfetto.",
        "L'astronoma convince il commissario che il bagliore visto dai testimoni era una meteora, non la torcia di {A}."],
      scappa: ["L'osservatorio chiama l'astronoma per una stella nuova: parte subito e {A} resta senza chi copre le tracce."],
      ferito: ["Sul tetto della banca resta il copriobiettivo dell'astronoma, con un'etichetta: «prestato da {A}»."],
      male: ["Il commissario chiede all'astronoma chi le reggeva il telescopio sul tetto: lei risponde {A}. Arresto."] } },
    "Sarta Teatrale": { caveau: {
      ok: ["La sarta cuce in una notte tasche segrete per tutti: {A} porta via il bottino sotto il cappotto liscio.",
        "La sarta confeziona una tenda uguale a quella del corridoio: {A} ci si ferma dietro mentre passa la guardia."],
      scappa: ["La sarta vede i sacchi di tela del caveau, li trova bellissimi, se ne riempie uno e saluta {A}. ¦ Ottima stoffa."],
      ferito: ["Nel caveau resta uno spillo della sarta, con un cartellino attaccato: «misure di {A}»."] },
      indagine: {
      ok: ["Il commissario cerca chi si è strappato la giacca in banca, ma la sarta l'ha già ricucita a {A}.",
        "In banca c'è un filo rosso: la sarta ne porta al commissario cento uguali e la pista verso {A} si perde."],
      scappa: ["Il teatro offre alla sarta i costumi di una grande opera: parte in tournée e lascia {A} senza copertura."],
      ferito: ["In banca resta un filo rosso: il commissario risale alla sarta e sul suo quaderno legge il nome di {A}."],
      male: ["La sarta ricama per abitudine il nome di {A} sulla sacca del bottino: il commissario la trova. Cella."] } },
    "Progettista di Caveau": { caveau: {
      ok: ["La progettista ha disegnato quel caveau: sa che dietro un pannello c'è una leva, la tira e {A} entra.",
        "La progettista confessa che il suo caveau ha un solo punto debole: {A} passa proprio da lì."],
      scappa: ["Offesa perché {A} vuole forzare la sua porta, la progettista se ne va: la sua opera non si tocca."],
      ferito: ["La progettista apre il caveau, poi ci lascia la firma per orgoglio: accanto c'è la dedica a {A}."] },
      indagine: {
      ok: ["La progettista spiega al commissario che nessuno può entrare nel suo caveau: lui le crede e lascia stare {A}.",
        "La progettista dà al commissario la pianta sbagliata: lui cerca tracce dove {A} non ha mai messo piede."],
      scappa: ["La banca offre alla progettista un caveau nuovo da disegnare: lei dimentica il colpo e molla {A}."],
      ferito: ["La progettista, fiera, racconta al commissario di aver mostrato il pannello segreto a {A}: ora indaga."],
      male: ["Dicono che il suo caveau si apre come niente: la progettista, offesa, spiega chi è stato e {A} va in cella."] } },
    "Campionessa di Poker": { caveau: {
      ok: ["La campionessa legge la faccia alla guardia e capisce che sta per uscire a fumare: {A} entra nel caveau.",
        "«Siamo la disinfestazione», dice la campionessa senza battere ciglio: la guardia lascia uscire {A}."],
      scappa: ["La guardia del caveau tira fuori un mazzo di carte: la campionessa si siede a giocare e molla {A}."],
      ferito: ["Per distrarre la guardia la campionessa gioca a poker e punta un assegno di {A}, con nome e cognome."] },
      indagine: {
      ok: ["Interrogata, la campionessa bluffa con una faccia di pietra: il commissario crede che {A} non c'entri.",
        "La campionessa legge negli occhi del commissario che non ha prove: tace finché lui lascia stare {A}."],
      scappa: ["Un torneo a Montecarlo comincia stasera: la campionessa parte col primo treno e {A} resta senza di lei."],
      ferito: ["In banca resta il mazzo di carte della campionessa, con lo scontrino: l'ha pagato {A}. La polizia nota."],
      male: ["Il commissario sfida la campionessa: se perde, parla. Perde e {A} finisce in cella. ¦ Aveva un misero tris."] } },
    "Avvocata Imbattibile": { caveau: {
      ok: ["L'avvocata, beccata davanti al caveau, cita venti leggi finché la guardia chiede scusa: {A} passa.",
        "L'avvocata trova che la porta del caveau non ha il cartello «vietato»: entrare è legale e {A} la attraversa."],
      scappa: ["L'avvocata vuole la parcella prima di aprire il caveau, nessuno la paga: se ne va e molla {A}."],
      ferito: ["L'avvocata lascia alla guardia il suo biglietto da visita, con la riga «per conto di {A}». ¦ Fa pubblicità."] },
      indagine: {
      ok: ["L'avvocata parla per sette ore di un cavillo: il commissario, sfinito, archivia il caso di {A}.",
        "Il commissario ha le prove, ma l'avvocata scopre che il mandato ha una data sbagliata: {A} resta a casa."],
      scappa: ["Il commissario offre all'avvocata un posto fisso: accetta e passa dall'altra parte, lasciando {A}."],
      ferito: ["L'avvocata spedisce per sbaglio la sua parcella in questura, con scritto «cliente: {A}, per il colpo»."],
      male: ["L'avvocata non riceve il pagamento e smette di difendere: chiama il commissario e {A} finisce in cella."] } },
    "Esperta di Telecamere": { caveau: {
      ok: ["L'esperta manda sui monitor il video di ieri: per la guardia il caveau è pieno, mentre {A} lo svuota.",
        "L'esperta conta i secondi in cui le telecamere guardano altrove: {A} attraversa il corridoio a passi giusti."],
      scappa: ["L'esperta scopre in un monitor una sua vecchia rivale, se ne va a sfidarla e lascia {A} a metà colpo."],
      ferito: ["L'esperta spegne tutte le telecamere tranne quella dell'uscita, che riprende {A} in pieno viso."] },
      indagine: {
      ok: ["Il commissario guarda ore di filmati: l'esperta li ha montati e al posto di {A} passa un gatto. ¦ Il gatto nega.",
        "L'esperta cancella dai server della banca proprio i secondi in cui passa {A}: il commissario non trova niente."],
      scappa: ["L'esperta nota una telecamera puntata su casa sua, va nel panico, scappa all'estero e molla {A}."],
      ferito: ["L'esperta ha messo sui monitor un video vecchio: il commissario se ne accorge e tiene d'occhio {A}."],
      male: ["L'esperta consegna il filmato sbagliato: il commissario vede {A} che saluta la telecamera. Manette."] } },
    "Scultrice": { caveau: {
      ok: ["La scultrice scambia il lingotto con una copia di gesso: la guardia conta e {A} porta via l'originale.",
        "La scultrice mette alla scrivania una statua del direttore: la guardia non osa entrare e {A} passa."],
      scappa: ["I lingotti ispirano la scultrice: ne porta via metà per fonderli in una statua e molla {A}."],
      ferito: ["La scultrice inganna la guardia con una statua del direttore, ma sotto c'è scritto «ordinata da {A}»."] },
      indagine: {
      ok: ["La scultrice mette alla finestra una statua col viso di {A}: per la polizia quella sera era in casa.",
        "La scultrice cambia il calco di un'impronta preso dal commissario con quello di uno scimpanzé: {A} respira."],
      scappa: ["La scultrice riceve l'ordine di una statua per la piazza: parte per la cava di marmo e molla {A}."],
      ferito: ["In banca resta polvere di gesso: il commissario la segue fino dalla scultrice e lì trova il nome di {A}."],
      male: ["Il commissario saluta alla finestra la statua di {A} e le cade la testa: capito il trucco, arresta."] } },
    "Collezionista d'Arte Miliardaria": { caveau: {
      ok: ["La collezionista entra dalla porta principale come cliente, va alle cassette e riempie la borsa di {A}.",
        "La collezionista chiede della sua cassetta di sicurezza: il direttore apre il caveau e {A} si infila dietro."],
      scappa: ["Nel caveau la collezionista si innamora di un quadro, se lo abbraccia, scappa con quello e molla {A}."],
      ferito: ["La collezionista compra il silenzio del direttore con un assegno, ma sopra c'è il nome di {A}."] },
      indagine: {
      ok: ["La collezionista invita il commissario a un'asta di quadri: lui resta a bocca aperta e scorda {A}.",
        "«Con tutti i miei soldi, perché dovrei rubare?» dice la collezionista, e il commissario lascia stare {A}."],
      scappa: ["A un'asta a Parigi mettono in vendita il quadro dei suoi sogni: la collezionista parte e saluta {A}."],
      ferito: ["In salotto il commissario vede il quadro rubato dal caveau: «Me l'ha regalato {A}», dice la collezionista."],
      male: ["La collezionista, per tenersi il quadro, patteggia col commissario e gli consegna {A}. ¦ Affare fatto."] } },
    "Meteorologa": { caveau: {
      ok: ["La meteorologa aspetta il tuono: a ogni boato {A} dà un colpo alla porta del caveau e nessuno sente.",
        "La meteorologa sceglie la notte di nebbia fitta: le guardie non vedono a un metro e {A} passa col bottino."],
      scappa: ["La meteorologa vede arrivare un temporale mai visto, corre a studiarlo e lascia {A} davanti al caveau."],
      ferito: ["La nebbia si dirada un'ora prima del previsto: la telecamera sul portone riprende {A} col sacco in spalla."] },
      indagine: {
      ok: ["La meteorologa dimostra che quella notte diluviava e le impronte si sono lavate via: niente prove su {A}.",
        "La meteorologa annuncia al commissario un'alluvione: lui corre a mettere sacchi di sabbia e scorda {A}."],
      scappa: ["Licenziata dalla tv per aver sbagliato un temporale, la meteorologa parte per un altro paese e lascia {A}."],
      ferito: ["La meteorologa giura che {A} era in casa per la grandine, ma quella notte era serena: il commissario indaga."],
      male: ["La pioggia prevista non arriva: il commissario segue le orme rimaste nel fango e arresta {A}."] } },
    "Regina del Contrabbando": { caveau: {
      ok: ["La regina del contrabbando entra in banca con una cassa a doppio fondo, e lì sotto {A} infila il bottino.",
        "La regina conosce una vecchia galleria dal molo al caveau: {A} la percorre in barchetta, andata e ritorno."],
      scappa: ["La regina trova nel caveau dell'oro che le dovevano da anni, se lo riprende e saluta {A}."],
      ferito: ["La cassa col doppio fondo passa il portone, ma sul fianco c'è il timbro di spedizione con scritto {A}."] },
      indagine: {
      ok: ["La regina fa salpare di notte tre casse vuote: il commissario corre dietro a quelle e {A} respira.",
        "I pescatori del porto sono amici della regina: tutti giurano al commissario che {A} era a pesca con loro."],
      scappa: ["Al porto un creditore riconosce la regina: lei salpa di corsa e lascia {A} sul molo."],
      ferito: ["Sul molo il commissario trova il registro dei carichi della regina: in cima c'è il nome di {A}."],
      male: ["La regina ha un debito col commissario e lo salda consegnandogli {A}. ¦ Un affare tra vecchi amici."] } },
    "Scrittrice di Gialli": { caveau: {
      ok: ["La scrittrice ha già raccontato questo colpo in un romanzo: sa che la guardia esce a mezzanotte e {A} entra.",
        "La scrittrice recita le battute del suo libro alla guardia, che si mette a leggerlo: {A} svuota il caveau."],
      scappa: ["La scrittrice scopre che il suo colpo vero è migliore del libro, corre a scrivere il seguito e molla {A}."],
      ferito: ["La scrittrice dimentica nel caveau il quaderno con la trama: tra i personaggi c'è {A}, con nome vero."] },
      indagine: {
      ok: ["La scrittrice indica un colpevole da romanzo, il maggiordomo del sindaco: il commissario molla {A}.",
        "La scrittrice sa come ragiona un detective da romanzo: lascia una pista falsa e il commissario scorda {A}."],
      scappa: ["Un editore paga in anticipo il seguito: la scrittrice si chiude a scrivere e molla {A}."],
      ferito: ["Il commissario legge l'ultimo libro della scrittrice, riconosce il colpo e va a bussare da {A}."],
      male: ["La scrittrice vuole un finale con arresto: telefona lei al commissario e gli indica la casa di {A}."] } },
    "Esperto di Codici Segreti": { caveau: {
      ok: ["L'esperto di codici scopre che la combinazione è la data di fondazione della banca: {A} apre il caveau.",
        "L'esperto decifra il foglietto del cassiere sotto il telefono: sono i numeri del caveau, e {A} entra."],
      scappa: ["Nel caveau l'esperto trova una mappa cifrata, sogna un tesoro più grosso, parte e lascia {A}."],
      ferito: ["L'esperto lascia sul muro un messaggio in cifre: il commissario lo risolve e legge «firmato {A}»."] },
      indagine: {
      ok: ["L'esperto traduce al commissario un biglietto cifrato: «i ladri sono già all'estero». E {A} dorme a casa.",
        "L'esperto scrive l'agenda di {A} in cifre: il commissario la sfoglia, non capisce niente e la restituisce."],
      scappa: ["L'esperto riceve un messaggio cifrato che solo lui capisce, scatta in piedi, parte e lascia {A}."],
      ferito: ["Il nipote del commissario risolve il codice dell'esperto in cinque minuti: nel foglio c'è il nome di {A}."],
      male: ["L'esperto scrive in codice sul muro chi ha fatto il colpo, {A} compreso: il commissario lo legge. Cella."] } },
    "Archeologa": { caveau: {
      ok: ["L'archeologa trova un passaggio antico sotto la banca: {A} sbuca direttamente dentro il caveau.",
        "Con un pennellino l'archeologa pulisce una vecchia botola che porta al caveau: {A} scende e prende il bottino."],
      scappa: ["L'archeologa trova nel passaggio un vaso di duemila anni, lo abbraccia, va al museo e molla {A}."],
      ferito: ["L'archeologa etichetta tutto per abitudine: su un cartellino rimasto in galleria c'è il nome di {A}."] },
      indagine: {
      ok: ["L'archeologa convince il commissario che il buco nel pavimento è di epoca romana: {A} non c'entra niente.",
        "L'archeologa fa dichiarare il passaggio sito protetto: nessun poliziotto può cercare tracce di {A} là sotto."],
      scappa: ["Una nuova tomba in Egitto chiama l'archeologa: fa le valigie e lascia {A} a coprire le tracce."],
      ferito: ["L'archeologa mostra al commissario un coccio trovato sotto la banca: sopra c'è l'etichetta di {A}."],
      male: ["L'archeologa vede pietre antiche prese a picconate, si infuria, va dal commissario e {A} finisce in cella."] } },
    "Interprete di Dodici Lingue": { caveau: {
      ok: ["L'interprete parla alla guardia in giapponese finché lei corre a cercare un dizionario: {A} entra.",
        "L'interprete legge le istruzioni della cassaforte, scritte in tedesco, e {A} la apre senza far suonare nulla."],
      scappa: ["Fuori dalla banca un turista perso chiede aiuto in cinese: l'interprete lo accompagna e saluta {A}."],
      ferito: ["L'interprete si confonde e invece di «idraulici» dice «ladri»: la guardia si ricorderà bene di {A}."] },
      indagine: {
      ok: ["Il commissario interroga uno straniero: l'interprete traduce solo «ti piace il gelato?» e {A} respira.",
        "L'interprete confonde il commissario passando da una lingua all'altra: lui ha mal di testa e lascia {A}."],
      scappa: ["Un'ambasciata offre all'interprete un posto da sogno: parte domani e {A} resta senza di lei."],
      ferito: ["L'interprete traduce a modo suo l'alibi di {A}: ne esce una confessione a metà e il commissario indaga."],
      male: ["Il commissario fa tradurre a un altro le parole dell'interprete: erano una confessione, {A} va in cella."] } },
    "Tassista che Conosce Ogni Vicolo": { caveau: {
      ok: ["Il tassista sa che la pattuglia resta ferma tre minuti al semaforo rosso: in quel tempo {A} entra in banca.",
        "Il tassista lascia il tassametro acceso davanti alla banca e racconta barzellette alla guardia: {A} passa."],
      scappa: ["Mentre aspetta davanti alla banca, al tassista capita un cliente per l'aeroporto: parte e molla {A}."],
      ferito: ["Il tassista chiacchiera con la guardia: «Aspetto {A}, che deve fare una cosetta lì dentro»."] },
      indagine: {
      ok: ["Il tassista giura al commissario che {A} a quell'ora era sul suo taxi, e mostra il tassametro.",
        "Il tassista fa salire il commissario e lo porta in giro per ore: intanto {A} butta via le prove."],
      scappa: ["Stanco di domande, il tassista carica un cliente per un viaggio di mille chilometri e lascia {A}."],
      ferito: ["Nella ricevuta del taxi trovata in banca c'è scritto il nome di chi ha pagato: {A}. La polizia la legge."],
      male: ["Il tassista chiacchierone porta in giro il commissario, gli racconta tutto e {A} finisce in questura."] } },
    "Parrucchiera del Centro": { caveau: {
      ok: ["La parrucchiera sa dalla moglie del direttore che lui tiene la chiave sotto il cuscino: {A} apre il caveau.",
        "La parrucchiera mette i bigodini alla guardia e la convince a non muoversi per un'ora: {A} svuota il caveau."],
      scappa: ["La moglie del direttore offre alla parrucchiera un salone in centro: accetta, se ne va e molla {A}."],
      ferito: ["La parrucchiera racconta del colpo a una cliente, facendo il nome di {A}: la voce arriva in questura."] },
      indagine: {
      ok: ["La parrucchiera taglia e tinge i capelli di {A}: il commissario mostra la foto e nessuno riconosce quel viso.",
        "La moglie del commissario, sotto il casco, racconta le sue mosse: la parrucchiera avvisa {A} in tempo."],
      scappa: ["Un concorso di acconciature in un'altra città chiama la parrucchiera: parte coi phon e saluta {A}."],
      ferito: ["Nel caveau resta il pettine della parrucchiera: il commissario chiede in salone e sente il nome di {A}."],
      male: ["La parrucchiera confida tutto alla cliente sotto il casco, moglie del commissario: la sera arrestano {A}."] } },
    "Fioraia della Piazza": { caveau: {
      ok: ["La fioraia consegna un mazzo enorme al direttore, con dentro gli attrezzi: {A} li prende e apre il caveau.",
        "La fioraia riempie l'ingresso di polline: le guardie starnutiscono a occhi chiusi e {A} passa con la borsa."],
      scappa: ["Un matrimonio da cinquecento rose chiama la fioraia: preferisce quello al colpo e lascia {A}."],
      ferito: ["Tra i fiori la fioraia lascia il biglietto della consegna, che dice «da parte di {A}». La guardia lo legge."] },
      indagine: {
      ok: ["La fioraia manda al commissario un mazzo anonimo: lui cerca tutto il giorno chi l'ha mandato e scorda {A}.",
        "La fioraia giura che {A} era da lei a scegliere le rose: ha perfino la ricevuta con l'ora del colpo."],
      scappa: ["Un principe ordina diecimila tulipani per un giardino lontano: la fioraia parte e {A} resta a mani vuote."],
      ferito: ["Il commissario segue i petali dal caveau fino al banco della fioraia, e lì sente il nome di {A}."],
      male: ["La fioraia si intenerisce col commissario che le compra un mazzo e gli spiffera tutto: {A} in questura."] } },
    "Pasticciere": { caveau: {
      ok: ["Il pasticciere porta una torta alle guardie: mentre litigano per la fetta più grossa, {A} svuota il caveau.",
        "Il pasticciere prende lo stampo della chiave nella glassa e {A} apre il caveau con la copia. ¦ Sapeva di fragola."],
      scappa: ["La guardia chiede al pasticciere la torta delle nozze di sua figlia: lui accetta, e lascia {A}."],
      ferito: ["Sulla scatola della torta regalata alle guardie c'è lo scontrino col nome di chi l'ha comprata: {A}."] },
      indagine: {
      ok: ["Il pasticciere mangia davanti al commissario la copia della chiave, fatta di zucchero: niente prove su {A}.",
        "Il pasticciere giura che {A} montava la panna con lui tutta la notte, e il commissario assaggia la prova."],
      scappa: ["Vinta una gara di torte in Francia, il pasticciere parte e lascia {A} con un cannolo e nessun alibi."],
      ferito: ["Le briciole di crostata nel caveau portano il commissario in pasticceria: sul registro c'è {A}."],
      male: ["Zucchero a velo sulle banconote e sulle dita di {A}: il commissario fa due più due e scattano le manette."] } },
    "Infermiera del Turno di Notte": { caveau: {
      ok: ["L'infermiera, sveglissima, tiene d'occhio la guardia e avvisa al momento giusto: {A} entra nel caveau.",
        "La guardia si agita per un rumore, l'infermiera le misura la pressione con calma: {A} intanto passa."],
      scappa: ["Il reparto chiama l'infermiera per un turno urgente: corre in ospedale e lascia {A} davanti al caveau."],
      ferito: ["L'infermiera perde nel caveau il cartellino del turno, con scritto sul retro «chiamare {A}»."] },
      indagine: {
      ok: ["L'infermiera dà a {A} un alibi di ferro: tutta la notte in visita, con firma sul registro del reparto.",
        "L'infermiera parla al commissario con voce dolce finché lui si addolcisce e cancella {A} dai sospetti."],
      scappa: ["Stanca di coprire i guai altrui, l'infermiera torna a fare solo i turni in ospedale e molla {A}."],
      ferito: ["Il commissario controlla il registro del reparto: la firma di {A} è di un colore diverso. Ora indaga."],
      male: ["L'infermiera non sa mentire: il commissario chiede se {A} era in reparto e lei dice di no. Arresto."] } },
    "Giardiniere": { caveau: {
      ok: ["Il giardiniere pota la siepe davanti alla banca e apre un varco: {A} passa dal giardino fino al caveau.",
        "Il giardiniere sposta un vaso gigante davanti alla telecamera del cortile: {A} entra dalla porta dietro."],
      scappa: ["Nel giardino della banca il giardiniere scopre una rosa rarissima, la porta a casa e molla {A}."],
      ferito: ["Il giardiniere semina terra dappertutto: dal cortile al caveau restano le impronte di {A}."] },
      indagine: {
      ok: ["Il giardiniere rastrella via le impronte dall'aiuola: il commissario guarda, non vede orme, e {A} respira.",
        "Il giardiniere pianta fiori sopra gli attrezzi sepolti: il commissario li ammira, non scava, {A} respira."],
      scappa: ["Il castello del conte cerca un capo giardiniere: parte con le forbici e lascia {A} in cerca di alibi."],
      ferito: ["In banca il commissario trova un seme rarissimo: il giardiniere ne ha regalato uno solo, a {A}."],
      male: ["Il commissario pesta le aiuole e il giardiniere, furioso, urla che il colpo è di {A}: arresto tra le petunie."] } },
    "Fotografo di Matrimoni": { caveau: {
      ok: ["Il fotografo ha le foto di tutte le porte della banca, fatte a un matrimonio: {A} sa quale non chiude.",
        "Il fotografo mette le guardie in posa per una foto di gruppo lunghissima: {A} intanto svuota il caveau."],
      scappa: ["La guardia del caveau chiede al fotografo un servizio per le sue nozze: lui accetta e molla {A}."],
      ferito: ["Il flash del fotografo si accende nel buio del caveau e la telecamera fotografa bene il viso di {A}."] },
      indagine: {
      ok: ["Il fotografo ritocca una foto di nozze e ci mette {A} che balla: il commissario ha l'alibi davanti agli occhi.",
        "Il fotografo mostra al commissario le foto di quella sera in piazza: tutti i sospetti ci sono, {A} no."],
      scappa: ["Una coppia di milionari lo ingaggia per tre settimane di nozze: il fotografo parte e lascia {A}."],
      ferito: ["Il commissario guarda le foto di una sposa e in fondo, sul portone della banca, riconosce {A}."],
      male: ["Il fotografo dimentica la macchinetta in banca: il commissario guarda le foto, c'è {A} col bottino. Cella."] } },
    "Farmacista": { caveau: {
      ok: ["La farmacista sa dai suoi scontrini che la guardia esce alle due per le caramelle: {A} entra a quell'ora.",
        "L'insegna verde della farmacista lampeggia davanti alla banca: la guardia guarda lì e {A} passa dal retro."],
      scappa: ["La farmacista scopre che nel caveau ci sono solo banconote false, si offende e pianta {A}."],
      ferito: ["La farmacista, precisa, lascia nel caveau lo scontrino delle pastiglie per la tosse comprate da {A}."] },
      indagine: {
      ok: ["La farmacista ha registrato che alle tre {A} comprava cerotti da lei: il commissario si fida dello scontrino.",
        "La farmacista riordina l'archivio del commissario e intanto fa sparire i fogli che parlano di {A}."],
      scappa: ["Il turno di notte in farmacia non si salta: la farmacista lascia il colpo a metà e saluta {A}."],
      ferito: ["Il commissario trova in banca una bustina della farmacia e chiede chi l'ha comprata: la risposta è {A}."],
      male: ["La farmacista, per fare ordine, porta al commissario la mappa del colpo col nome di {A}: arresto immediato."] } },
    "Portinaia": { caveau: {
      ok: ["La portinaia ha nel suo mazzo una chiave del palazzo della banca: {A} entra dalla porta di servizio.",
        "La portinaia vede le guardie uscire a fare la spesa, fa un fischio dalla finestra e {A} entra nel caveau."],
      scappa: ["Il condominio chiama la portinaia per una lite sull'ascensore: lei corre, e molla {A} a metà colpo."],
      ferito: ["La portinaia racconta al fornaio che stanotte {A} «va in banca tardi»: la voce arriva al commissario."] },
      indagine: {
      ok: ["La portinaia dichiara che {A} era a casa tutta la notte, e il commissario sa che lei non sbaglia mai.",
        "La portinaia sommerge il commissario di pettegolezzi su tutti i vicini: lui si perde e scorda {A}."],
      scappa: ["Un palazzo di lusso offre alla portinaia una guardiola con la poltrona: parte subito e lascia {A}."],
      ferito: ["Il commissario chiede chi è passato: la portinaia tira a indovinare, «forse {A}». Ora indaga."],
      male: ["La portinaia racconta al commissario a che ora {A} usciva di casa con un sacco: scattano le manette."] } },
    "Muratore": { caveau: {
      ok: ["Il muratore tocca il muro del caveau, sente dov'è sottile e lo apre con pochi colpi: {A} passa.",
        "Il muratore apre il muro, passa il bottino a {A} e in un'ora richiude, intonaco compreso."],
      scappa: ["Il muratore vede il muro storto del caveau, si ferma a rifarlo per bene e lascia {A} con il sacco vuoto."],
      ferito: ["Nel cemento ancora fresco resta l'impronta di una scarpa: quella di {A}. La polizia la fotografa."] },
      indagine: {
      ok: ["Il commissario cerca il buco nel muro, ma il muratore l'ha chiuso e ridipinto: niente prove contro {A}.",
        "Il muratore giura al commissario che quel muro è intatto dal 1950: nessun sospetto su {A}."],
      scappa: ["Un cantiere per un grattacielo chiama il muratore: parte con la cazzuola e lascia {A} a cavarsela."],
      ferito: ["Il muratore dimentica in banca la cazzuola con inciso «regalo di {A}»: la polizia la trova."],
      male: ["Il muratore ha inciso nel cemento la sua firma e il nome di {A}: il commissario arresta tutti e due."] } },
    "Attore di Recite di Paese": { caveau: {
      ok: ["L'attore si veste da direttore e ordina alla guardia di aprire il caveau: {A} entra dietro di lui.",
        "L'attore recita una nonna smarrita davanti alla banca: la guardia la accompagna a casa e {A} entra."],
      scappa: ["L'attore sente i passanti applaudire il suo travestimento, resta a fare inchini e lascia {A}."],
      ferito: ["L'attore esagera la parte del direttore, fa l'inchino alla telecamera e grida «Grazie, {A}!»."] },
      indagine: {
      ok: ["L'attore si presenta al commissario come un testimone e gli descrive un ladro tutto diverso da {A}.",
        "L'attore piange così bene per difendere {A} che il commissario chiede scusa e se ne va."],
      scappa: ["Il teatro di città offre all'attore la parte del re: lui parte senza voltarsi e lascia {A}."],
      ferito: ["L'attore fa il direttore davanti al commissario, che conosce quello vero: lo smaschera e cerca {A}."],
      male: ["L'attore vuole l'applauso: racconta sul palco tutto il colpo, con il commissario in prima fila. {A} in cella."] } },
    "Giornalista di Provincia": { caveau: {
      ok: ["Il giornalista intervista la guardia sulla sua vita: lei parla per un'ora e {A} svuota il caveau.",
        "Il giornalista chiede di fotografare il caveau per un articolo: il direttore apre e {A} entra con lui."],
      scappa: ["Il giornalista trova uno scoop più grosso, il sindaco con un'oca al guinzaglio, e molla {A}."],
      ferito: ["Il giornalista segna «{A}» sul taccuino e lo dimentica sul banco della guardia, che lo legge."] },
      indagine: {
      ok: ["Il giornalista scrive che i ladri sono fuggiti in montagna: il commissario li cerca lassù, non da {A}.",
        "Facendo domande al commissario, il giornalista scopre dove cerca e avvisa {A} di stare lontano."],
      scappa: ["Il grande quotidiano della capitale lo assume: il giornalista parte e lascia {A} senza informatore."],
      ferito: ["Il giornalista scrive un articolo di troppo con un dettaglio segreto: il commissario ora cerca {A}."],
      male: ["In prima pagina il giornalista titola «Il colpo di {A}»: il commissario compra una copia e fa l'arresto."] } },
    "Agente Immobiliare": { caveau: {
      ok: ["L'agente immobiliare ha le chiavi dell'alloggio accanto: dalla cantina {A} passa nel caveau.",
        "L'agente immobiliare sa dalle piantine che dietro l'armadio c'è una porta del caveau: {A} la apre."],
      scappa: ["Il direttore chiede all'agente immobiliare di vendergli una villa: ci guadagna di più e lascia {A}."],
      ferito: ["L'agente immobiliare lascia sul davanzale il suo biglietto da visita, con scritto «cliente: {A}»."] },
      indagine: {
      ok: ["L'agente immobiliare porta il commissario a visitare attici per tre giorni: lui si scorda di {A}.",
        "L'agente immobiliare giura che {A} quella sera visitava una casa con lui: ha la firma sul modulo."],
      scappa: ["L'agente immobiliare vende un castello e va a festeggiare ai Caraibi: {A} resta senza piantine."],
      ferito: ["Il commissario trova una piantina della banca con le note dell'agente immobiliare: «per {A}»."],
      male: ["L'agente immobiliare affitta al commissario proprio la stanza col bottino di {A}: scattano le manette."] } },
    "Istruttrice di Yoga": { caveau: {
      ok: ["L'istruttrice di yoga guida la guardia in un respiro profondo a occhi chiusi: {A} passa col sacco.",
        "L'istruttrice si piega come un nodo sotto i raggi dell'allarme, apre il caveau da dentro e {A} entra."],
      scappa: ["Davanti al caveau l'istruttrice capisce che i soldi non danno pace, parte per l'India e molla {A}."],
      ferito: ["A metà colpo l'istruttrice si mette a meditare e canta: la guardia accorre e si segna il nome di {A}."] },
      indagine: {
      ok: ["L'istruttrice fa fare yoga al commissario: rilassatissimo, chiude il fascicolo su {A} e va a dormire.",
        "Il commissario chiede di quella sera: l'istruttrice giura che {A} era al corso, nella posizione del cane."],
      scappa: ["Un ritiro di meditazione di un anno chiama l'istruttrice: parte in silenzio e lascia {A}."],
      ferito: ["Il commissario trova il tappetino di yoga dimenticato nella banca, con sopra il nome di {A}."],
      male: ["L'istruttrice, serena, dice al commissario che la verità libera: il bottino è a casa di {A}. Arresto."] } },
    "Edicolante": { caveau: {
      ok: ["L'edicolante sa dal giornale che il guardiano stanotte è in ferie: {A} entra nel caveau senza incontrarlo.",
        "L'edicolante porta alla guardia il giornale con le figurine: mentre lei le attacca, {A} svuota il caveau."],
      scappa: ["Davanti al caveau l'edicolante ricorda che alle cinque apre il chiosco: se ne va e lascia {A} a metà colpo."],
      ferito: ["L'edicolante dimentica nel caveau il giornale tenuto da parte, col nome di {A} scritto sopra a penna."] },
      indagine: {
      ok: ["Il commissario compra il giornale e l'edicolante giura che a quell'ora {A} era lì a scegliere figurine.",
        "L'edicolante sa prima di tutti dove cercherà il commissario: {A} brucia le prove un'ora prima."],
      scappa: ["Un giornale scopre che l'edicolante sa sempre tutto e offre un posto da cronista: accetta e molla {A}."],
      ferito: ["Chiacchierando col commissario l'edicolante si vanta di un cliente diventato ricco stanotte: {A}. ¦ Ora indagano."],
      male: ["L'edicolante sbandiera la notizia del colpo prima che esca: il commissario si insospettisce e arresta {A}."] } },
    "Allenatore di Calcetto": { caveau: {
      ok: ["L'allenatore disegna il colpo sulla lavagna come uno schema: {A} scatta sulla fascia ed esce col bottino.",
        "La guardia esce a vedere chi fischia in cortile: è l'allenatore. Intanto {A} svuota il caveau."],
      scappa: ["A metà colpo la squadra di calcetto resta senza mister: l'allenatore corre al campo e molla {A} nel caveau."],
      ferito: ["Nel caveau l'allenatore si lascia scappare una fischiata: un passante si affaccia e vede il viso di {A}."] },
      indagine: {
      ok: ["Per il commissario l'allenatore tira fuori il referto della partita: {A} risulta in campo all'ora del colpo.",
        "Il commissario arriva con le domande, l'allenatore lo mette in porta a parare rigori e {A} brucia le prove."],
      scappa: ["Il commissario ha una squadra senza allenatore: il mister accetta la panchina e lascia la banda di {A}."],
      ferito: ["Il commissario trova sulla lavagna dell'allenatore lo schema del colpo, con una freccia e il nome di {A}."],
      male: ["L'allenatore litiga col commissario come con un arbitro e nella foga urla il nome di {A}: dritti in cella."] } },
    "Quello che Legge l'Oroscopo": { caveau: {
      ok: ["L'oroscopo dice di agire alle tre e dieci: è proprio il cambio della guardia, e {A} entra nel caveau. ¦ Grazie, Saturno.",
        "L'amico dell'oroscopo legge che il numero fortunato è il sette: compone 777 e {A} entra nel caveau."],
      scappa: ["L'oroscopo annuncia un grande amore lontano da qui: l'amico che lo legge parte subito e pianta {A}."],
      ferito: ["Le stelle dicono «osate»: l'amico dell'oroscopo accende la luce in banca e un vicino vede {A} alla finestra."] },
      indagine: {
      ok: ["L'amico dell'oroscopo predice guai al commissario se indaga su {A}: il commissario cambia pista.",
        "Mercurio contrario dice di buttare le cose vecchie: l'amico obbedisce e getta le prove contro {A}."],
      scappa: ["Il suo oroscopo dice «cambiate compagnia»: l'amico delle stelle lo prende alla lettera e lascia {A}."],
      ferito: ["L'amico dell'oroscopo dice al commissario che le stelle hanno portato soldi pure a {A}: lui prende nota."],
      male: ["L'oroscopo prometteva una giornata tranquilla: l'amico lascia in giro la mappa e {A} finisce dentro."] } },
    "Quello che Fa Foto al Cibo": { caveau: {
      ok: ["Il fotografo di panini nota nella foto il codice del caveau scritto su un foglietto: {A} entra al volo.",
        "La guardia si ferma a mettere in posa il suo panino per il fotografo: intanto {A} esce col bottino."],
      scappa: ["Il panino davanti al caveau viene così bene che il fotografo corre ad aprire una paninoteca e molla {A}."],
      ferito: ["Il flash sul panino illumina tutto il caveau: la telecamera riprende {A} benissimo. ¦ Il panino pure."] },
      indagine: {
      ok: ["La foto della cena, con data e ora, mostra {A} a tavola durante il colpo: il commissario si arrende.",
        "Il commissario vuole le foto di quella sera: riceve ottocento piatti di pasta e si scorda di {A}."],
      scappa: ["Una rivista di cucina offre al fotografo di panini un giro del mondo: parte e lascia la banda di {A}."],
      ferito: ["Nella foto della carbonara si vede, riflesso nel cucchiaio, il viso di {A} col sacco: il commissario indaga."],
      male: ["Il fotografo pubblica il panino appoggiato sui lingotti: il commissario arriva a casa e arresta {A}."] } },
    "Il Tifoso Sfegatato": { caveau: {
      ok: ["Il tifoso urla «gol!» proprio mentre la porta del caveau cigola: nessuno sente niente e {A} entra.",
        "Le guardie accorrono dal tifoso per sapere il risultato della radio: {A} intanto svuota il caveau."],
      scappa: ["La sua squadra va in finale: il tifoso si avvolge nella sciarpa, corre allo stadio e molla {A}."],
      ferito: ["Rigore sbagliato: il tifoso urla nel caveau, la gente si affaccia e vede {A} uscire col sacco."] },
      indagine: {
      ok: ["Il tifoso racconta al commissario la partita azione per azione: il commissario scappa e scorda {A}.",
        "Il tifoso giura di aver visto la partita con {A} e sa ogni minuto: il commissario gli crede."],
      scappa: ["Il tifoso scopre che il commissario tifa la squadra rivale, si offende e parte in trasferta lasciando {A}."],
      ferito: ["Il commissario trova davanti al caveau la sciarpa del tifoso con ricamato il soprannome di {A}."],
      male: ["Il tifoso canta al commissario il coro nuovo, «{A} ha svuotato la banca»: manette prima del ritornello."] } },
    "L'Influencer in Diretta": { caveau: {
      ok: ["L'influencer fa una diretta davanti alla banca: le guardie corrono a salutare e {A} entra dal retro.",
        "Un seguace che lavorava in banca scrive il codice nei commenti della diretta: {A} apre il caveau."],
      scappa: ["Uno sponsor scrive all'influencer a metà colpo: parte per una crociera e lascia {A} davanti al caveau."],
      ferito: ["L'influencer si dimentica la diretta accesa: tremila persone vedono {A} col sacco. ¦ Tanti cuoricini."] },
      indagine: {
      ok: ["L'influencer spaccia per diretta un vecchio video di {A} in pizzeria: il commissario ci casca.",
        "L'influencer chiede ai seguaci di mandare segnalazioni false: il commissario ne riceve mille e {A} respira."],
      scappa: ["Il commissario convoca l'influencer: per paura di una cella senza campo scappa e lascia {A}."],
      ferito: ["In diretta l'influencer manda un saluto a «{A}, la mia spalla nel colpo»: la polizia prende nota."],
      male: ["L'influencer mostra il bottino nel video «a casa di {A}»: la polizia lo guarda e arriva con le manette."] } },
    "Quello che Inciampa Sempre": { caveau: {
      ok: ["Il socio che inciampa cade col gomito sull'unico pulsante che spegne l'allarme: {A} entra nel caveau.",
        "Il pasticcione inciampa nel filo della telecamera e la stacca: {A} svuota il caveau senza essere in video."],
      scappa: ["Il pasticcione ruzzola fuori dalla banca fin sopra un autobus in partenza: di lui {A} non sa più niente."],
      ferito: ["Il pasticcione inciampa e accende tutte le luci del caveau: dalla strada un passante vede il viso di {A}."] },
      indagine: {
      ok: ["Il socio maldestro inciampa e rovescia il caffè del commissario sulla foto di {A}: ora è solo una macchia.",
        "Davanti al commissario l'imbranato cade tre volte: impossibile credere che abbia fatto un colpo con {A}."],
      scappa: ["Il pasticcione, stufo di rovinare i piani, si iscrive a un corso di danza in un'altra città e molla {A}."],
      ferito: ["Il pasticcione inciampa davanti al commissario e gli sparge ai piedi la mappa, con l'iniziale di {A}."],
      male: ["Il pasticcione ruzzola nell'ufficio del commissario col sacco del bottino in braccio: {A} finisce dentro."] } },
    "Il Nostalgico degli Anni Ottanta": { caveau: {
      ok: ["L'allarme del caveau è del 1985: il nostalgico ricorda ancora il codice di fabbrica e {A} entra.",
        "Il nostalgico offre alla guardia una cassetta coi successi di quando era giovane: balla e {A} passa."],
      scappa: ["Nel caveau il nostalgico trova un walkman nuovo di zecca, si commuove, se lo porta a casa e molla {A}."],
      ferito: ["La giacca fosforescente del nostalgico brilla nel caveau e illumina il viso di {A} per la telecamera."] },
      indagine: {
      ok: ["Il nostalgico mette al commissario i dischi di gioventù: quello si perde nei ricordi e scorda {A}.",
        "Il nostalgico registra canzoni sopra il filmato delle telecamere: il commissario non trova più {A}."],
      scappa: ["Un raduno di vecchi motorini chiama il nostalgico: mette il giubbotto, parte e lascia la banda di {A}."],
      ferito: ["In banca è rimasta una cassetta del nostalgico con scritto «per {A}»: il commissario la fa suonare."],
      male: ["Il nostalgico presta al commissario il walkman: nel nastro c'è il piano del colpo e {A} finisce dentro."] } },
    "Quello che Litiga col Navigatore": { caveau: {
      ok: ["Il navigatore sbaglia e porta l'autista testardo sul retro della banca, dove c'è la porta aperta per {A}.",
        "Il navigatore grida «inversione a U»: la guardia corre in strada a vedere chi è e {A} esce col bottino."],
      scappa: ["L'autista litiga col navigatore e, per dargli torto, tira dritto fino al mare: così pianta {A}."],
      ferito: ["Il navigatore annuncia a tutto volume «siete arrivati a casa di {A}» davanti alla guardia della banca."] },
      indagine: {
      ok: ["Sul navigatore dell'amico litigioso il commissario legge «campo di cavoli»: niente banca, {A} respira.",
        "L'autista litigioso, col commissario dietro, sbaglia strada per ore: si perdono le tracce che portano a {A}."],
      scappa: ["Il navigatore dice «proseguite per mille chilometri» e l'amico testardo, per ripicca, lo fa. Addio {A}."],
      ferito: ["Nello storico del navigatore il commissario legge «banca» e poi «casa di {A}»: ora fa domande."],
      male: ["Seguendo il navigatore, l'amico testardo parcheggia in questura col bottino: manette anche per {A}."] } },
    "Il Superstizioso": { caveau: {
      ok: ["Passa un gatto nero e il superstizioso fa fare il giro largo: la ronda li manca e {A} arriva al caveau.",
        "Il superstizioso butta il sale alle spalle, finisce sul sensore e lo acceca: {A} svuota il caveau."],
      scappa: ["Il colpo cade il 13 e il caveau è il numero 13: il superstizioso gira i tacchi e {A} resta col piano in mano."],
      ferito: ["Per non passare sotto una scala il superstizioso fa passare {A} dritto davanti alla telecamera."] },
      indagine: {
      ok: ["Il commissario ha rotto uno specchio e il superstizioso lo convince a lasciare il caso di {A}: porta male.",
        "Un gatto nero attraversa la strada al commissario: il superstizioso lo ferma e intanto {A} brucia le prove."],
      scappa: ["Il superstizioso sogna che {A} porta sfortuna, controlla il libro dei sogni e non si fa più vedere."],
      ferito: ["Nell'ufficio del commissario resta il cornetto portafortuna del superstizioso, inciso col nome di {A}."],
      male: ["Il commissario arriva con un gatto nero in braccio: il superstizioso crolla e confessa, e {A} va dentro."] } },
    "Quello che Racconta Barzellette": { caveau: {
      ok: ["La guardia ride così tanto alla barzelletta che ha le lacrime agli occhi: {A} le passa accanto col bottino.",
        "Il barzellettiere lascia il finale in sospeso: la guardia ci pensa per ore e {A} apre il caveau."],
      scappa: ["La guardia ride tanto che il barzellettiere si crede un comico, parte per un provino e molla {A}."],
      ferito: ["Il barzellettiere dimentica il finale e chiede aiuto a voce alta: «{A}, come finiva?». La guardia sente."] },
      indagine: {
      ok: ["Il commissario, piegato dal ridere per le barzellette, chiude il fascicolo di {A} e va a raccontarle.",
        "Il barzellettiere risponde solo con battute: il commissario si arrende senza scoprire niente su {A}."],
      scappa: ["Un locale offre al barzellettiere una serata fissa: prende il microfono e lascia la banda di {A}."],
      ferito: ["In una barzelletta il narratore mette una banca, un sacco e {A}: il commissario ride, poi ci ripensa."],
      male: ["La barzelletta sul colpo è così precisa che il commissario smette di ridere e arresta {A}."] } },
    "Quello che Non Decide Mai": { caveau: {
      ok: ["L'indeciso resta un'ora tra due porte: nel frattempo la guardia va a casa e {A} apre quella giusta.",
        "L'indeciso fa la conta per scegliere il filo dell'allarme: esce quello giusto e {A} entra nel caveau."],
      scappa: ["Davanti al caveau l'indeciso non sa se vuole fare il ladro: ci pensa su a casa e non torna più da {A}."],
      ferito: ["L'indeciso ci mette tanto a scegliere la porta che arriva l'alba: il fornaio vede {A} uscire col sacco."] },
      indagine: {
      ok: ["Il commissario chiede se {A} era in banca: l'indeciso dice sì, no, forse. Dopo tre ore il commissario molla.",
        "L'indeciso non sa quale foto indicare: il commissario, stufo, le mette via tutte, anche quella di {A}."],
      scappa: ["L'indeciso non sa se restare nella banda o no, tira una moneta, esce croce e lascia {A}."],
      ferito: ["L'indeciso non sa se buttare la mappa: la lascia sul tavolo e il commissario ci legge il nome di {A}."],
      male: ["L'indeciso ci mette un'ora a scegliere che bugia dire al commissario, poi dice la verità: {A} va dentro."] } },
    "Quello che Dimentica i Nomi": { caveau: {
      ok: ["La guardia chiede chi lo manda: lo smemorato inventa un nome a caso, è quello del direttore, e {A} passa.",
        "Lo smemorato si era segnato il codice del caveau credendolo un nome: lo rilegge e {A} entra."],
      scappa: ["Lo smemorato dimentica anche il nome della banda, segue per sbaglio un'altra e pianta {A} al caveau."],
      ferito: ["Per non sbagliarsi, lo smemorato chiama {A} per nome e cognome davanti al citofono della banca."] },
      indagine: {
      ok: ["Il commissario vuole i nomi dei complici: lo smemorato non ricorda quello di {A} nemmeno volendo.",
        "Lo smemorato chiama {A} ogni volta con un nome diverso: il commissario cerca sei persone che non esistono."],
      scappa: ["Lo smemorato scorda chi è {A}, saluta con un «piacere di conoscerla» e se ne va per la sua strada."],
      ferito: ["Il commissario trova il foglietto dello smemorato coi nomi per non scordarli: il primo è {A}. ¦ Sottolineato."],
      male: ["Lo smemorato mostra al commissario la foto di {A}: «Come si chiama? Abbiamo rubato insieme». Cella."] } },
    "Il Cuoco della Domenica": { caveau: {
      ok: ["Il cuoco porta lasagne alle guardie: si siedono a tavola a fare il bis e {A} svuota il caveau.",
        "L'arrosto del cuoco fa tanto fumo che le guardie scappano a prendere aria: {A} entra nel caveau."],
      scappa: ["Le guardie fanno i complimenti al cuoco, che apre una trattoria davanti alla banca e molla {A}."],
      ferito: ["Il cuoco lascia nel caveau il grembiule con ricamato «Regalo di {A}»: lo trovano le guardie."] },
      indagine: {
      ok: ["Il cuoco invita il commissario a pranzo: mentre quello dorme, le carte contro {A} finiscono nel forno.",
        "Il cuoco brucia tutto in forno, mappa del colpo compresa: il commissario non trova niente contro {A}."],
      scappa: ["Un ristorante offre al cuoco un posto di capo: si allaccia il grembiule e lascia la banda di {A}."],
      ferito: ["Il commissario trova la ricetta del cuoco scritta sul retro della pianta della banca, con su il numero di {A}."],
      male: ["Il cuoco cucina per il commissario usando per tovaglia la mappa del colpo di {A}: scattano le manette."] } },
    "Quello che Compra Tutto Online": { caveau: {
      ok: ["Il fissato degli acquisti fa consegnare in banca un pacco enorme: la guardia va a firmare e {A} entra.",
        "Il compratore ha ordinato online una chiave di ricambio del caveau: arriva in tempo e {A} apre."],
      scappa: ["Arriva la notifica di un pacco a casa: il compratore corre a ritirarlo e pianta {A} davanti al caveau."],
      ferito: ["Nel caveau resta la scatola del trapano del compratore, con l'etichetta: nome e indirizzo di {A}."] },
      indagine: {
      ok: ["Il compratore fa arrivare al commissario cento pacchi: sommerso dal cartone, non trova il fascicolo di {A}.",
        "Il compratore mostra un pacco firmato a casa da {A} durante il colpo: per il commissario è un alibi."],
      scappa: ["Il compratore ordina un biglietto per i tropici in offerta lampo, parte domattina e molla {A}."],
      ferito: ["Il commissario scopre che il compratore ha ordinato tre sacchi per bottino, spediti a {A}: ora indaga."],
      male: ["Il commissario legge nel carrello del compratore «piede di porco, consegna da {A}»: li arresta entrambi."] } },
    "La Zia dei Proverbi": { caveau: {
      ok: ["La zia prende sottobraccio la guardia e le recita proverbi fino in fondo al corridoio: {A} entra nel caveau.",
        "La guardia, sfinita dai proverbi della zia, scappa in cortile a prendere aria: {A} passa."],
      scappa: ["La zia sentenzia che «chi troppo vuole nulla stringe», rimette i ferri in borsa e lascia {A} al caveau."],
      ferito: ["La zia lascia nel caveau la sciarpa che stava sferruzzando, col nome di {A} ricamato a metà."] },
      indagine: {
      ok: ["La zia prende il commissario per il braccio e non smette coi proverbi: lui scappa senza indagare su {A}.",
        "La zia spiega al commissario che «l'apparenza inganna»: lui scarta la foto sospetta, proprio quella di {A}."],
      scappa: ["La zia scopre che è «meglio soli che male accompagnati»: torna alla sua poltrona e lascia {A}."],
      ferito: ["Fra un proverbio e l'altro la zia dice al commissario che {A} ha «le mani bucate»: lui prende nota."],
      male: ["La zia ricorda che «le bugie hanno le gambe corte» e racconta il colpo al commissario: {A} finisce dentro."] } },
    "Quello che Ha Sempre Freddo": { caveau: {
      ok: ["Il freddoloso, coi suoi guanti, apre e prende tutto lui: di {A} nel caveau non resta un'impronta.",
        "La serratura del caveau è gelata: il freddoloso la scalda col fiato, lo sportello si apre e {A} entra."],
      scappa: ["Il caveau è freddo come un frigo: il freddoloso starnutisce, torna a casa sotto il piumone e molla {A}."],
      ferito: ["La sciarpa di tre metri del freddoloso resta chiusa nella porta del caveau, col nome di {A} sull'etichetta."] },
      indagine: {
      ok: ["Il commissario cerca impronte e non ne trova: il freddoloso aveva prestato i guanti a {A}.",
        "Il freddoloso butta le carte del colpo nella stufa per scaldarsi: il commissario non trova niente su {A}."],
      scappa: ["Stufo del freddo, il freddoloso prende il primo volo per un'isola calda e saluta {A} con una cartolina."],
      ferito: ["Il commissario trova fuori dalla banca un guanto del freddoloso, con dentro il biglietto «da {A}»."],
      male: ["Il commissario offre un termosifone per un nome: il freddoloso dice subito {A}, che finisce al fresco."] } },
    "Il Karateka del Mercoledì": { caveau: {
      ok: ["Il karateka urla «kiai!» in cortile: le guardie corrono a vedere chi è e {A} svuota il caveau.",
        "Il karateka fa un inchino così basso che passa sotto il raggio d'allarme: {A} lo imita ed è nel caveau."],
      scappa: ["Il karateka spacca la tavoletta, si fa male alla mano e torna offeso in palestra, mollando {A}."],
      ferito: ["Il karateka urla nel corridoio del caveau il nome di {A} per darsi coraggio: la guardia se lo segna."] },
      indagine: {
      ok: ["Il piano del colpo è scritto su una tavoletta: il karateka la riduce in briciole e {A} respira.",
        "Il karateka mostra al commissario la tessera della palestra, timbrata quella sera anche a nome di {A}."],
      scappa: ["Il karateka vuole la cintura nera e parte per un ritiro in montagna, lasciando {A} senza il suo braccio."],
      ferito: ["Il commissario trova in banca la cintura gialla del karateka, con sopra scritto il numero di {A}."],
      male: ["Il karateka fa la mossa della gru davanti al commissario e gli cade la mappa di {A}: cella per due."] } },
    "Quello che Parla coi Gatti": { caveau: {
      ok: ["L'amico dei gatti lancia croccantini: il guardiano si perde a coccolare dieci mici e {A} entra nel caveau.",
        "L'amico dei gatti manda un micio sui tasti dell'allarme: lo spegne con la zampa e {A} apre il caveau."],
      scappa: ["Un micio miagola fuori dalla banca: l'amico dei gatti lo porta a casa e lascia {A} davanti al caveau."],
      ferito: ["L'amico dei gatti lascia una scia di croccantini dal caveau fino al portone di {A}."] },
      indagine: {
      ok: ["I gatti dell'amico saltano sulla scrivania del commissario e sparpagliano il fascicolo di {A}.",
        "L'amico dei gatti giura di aver passato la notte a cercare un micio con {A}: il commissario ci crede."],
      scappa: ["Il commissario ha sette gatti: l'amico dei gatti va a fare il micio-sitter da lui e molla {A}."],
      ferito: ["In banca il commissario trova peli di gatto rosso, come quello che sta sul balcone di {A}."],
      male: ["L'amico dei gatti confida il colpo a un micio, ma dietro il micio c'è il commissario: {A} finisce dentro."] } },
    "Divisa da Vigile Urbano": { blocco: {
      ok: ["{A}, in divisa da vigile, dirige il traffico al posto di blocco e se ne va con l'ultima auto.",
        "L'agente sbarra la strada, {A} tira fuori il blocchetto delle multe e lui sposta la volante. ¦ Era in doppia fila."],
      perde: ["Nell'ingorgo del blocco {A} sguscia via, ma la giacca da vigile resta su un paraurti: persa."],
      ferito: ["L'agente chiede di che comando è quella divisa: {A} balbetta e scappa. Ora la polizia cerca quel vigile."],
      male: ["Al blocco c'è il capo dei vigili, che non ha mai visto {A} in servizio: scatta l'arresto. ¦ Niente tredicesima."] },
      identikit: {
      ok: ["In tv c'è un vigile che fischia davanti alla banca: tutti guardano il fischietto, nessuno riconosce {A}.",
        "La gente ricorda solo la multa di quel vigile: l'identikit è un blocchetto e nessuno riconosce {A}."],
      perde: ["Con la foto del finto vigile ovunque, {A} infila la divisa in un cassonetto."],
      ferito: ["Un automobilista multato la mattina del colpo porta il verbale in questura: c'è la firma di {A}. Si indaga."],
      male: ["Il vigile di zona vede in tv la sua divisa di ricambio addosso a {A} e avvisa il commissario: arresto."] } },
    "Completo da Maggiordomo": { blocco: {
      ok: ["{A} offre all'agente un tè e dice che la contessa aspetta: lui si inchina e apre il posto di blocco.",
        "L'agente vede guanti bianchi e vassoio d'argento, si sistema la cravatta e lascia passare {A} senza documenti."],
      perde: ["Il tè di {A} si rovescia davanti all'agente: si passa lo stesso, ma il completo macchiato va buttato."],
      ferito: ["Alla domanda «Per quale contessa lavora?» {A} fa un inchino e scappa: ora cercano quel maggiordomo."],
      male: ["Il vassoio di {A} pesa troppo: l'agente alza il coperchio, trova le banconote e arresta chi lo porta."] },
      identikit: {
      ok: ["La foto in tv mostra un maggiordomo che si inchina: si vede solo la testa china e nessuno riconosce {A}.",
        "Il testimone ricorda quanto era gentile il ladro, non che faccia avesse: nessuno riconosce {A}."],
      perde: ["Al telegiornale parlano dei guanti bianchi: {A} brucia il completo nel camino di un amico."],
      ferito: ["Una signora riconosce in tv il maggiordomo che le ha portato la spesa fino in casa: ora cercano {A}. ¦ E senza mancia."],
      male: ["Una contessa riconosce in tv il vassoio rubato dal suo salotto e porta la polizia ad arrestare {A}."] } },
    "Grembiule da Fioraio coi Vasi": { blocco: {
      ok: ["Al blocco {A} tiene un ficus davanti alla faccia: l'agente confronta la foto col fogliame e fa passare.",
        "L'agente è allergico, starnutisce tre volte sui vasi di {A} e con la mano fa segno di andare via subito."],
      perde: ["La terra dei vasi rovina il grembiule: {A} supera il blocco e lo butta nel cassonetto."],
      ferito: ["Un vaso si rompe al blocco: {A} scappa a piedi, ma l'agente ha visto bene quella faccia e ora la cerca."],
      male: ["L'agente vuole comprare il ficus, lo solleva e sotto la terra spunta il bottino: la polizia arresta {A}."] },
      identikit: {
      ok: ["La telecamera della banca ha ripreso solo foglie: il telegiornale cerca un ficus, nessuno riconosce {A}.",
        "Il testimone descrive un mazzo di girasoli con due gambe: dall'identikit nessuno può riconoscere {A}."],
      perde: ["Si parla di un fioraio sporco di terra: {A} lascia grembiule e vasi davanti a un cimitero."],
      ferito: ["Sul vaso rimasto in banca c'è l'etichetta del negozio, col nome di chi l'ha comprato: {A}. Ora indagano."],
      male: ["Una vicina riconosce in tv il ficus rubato dal suo balcone: la polizia va ad arrestare {A}."] } },
    "Tuta da Traslocatore col Divano": { blocco: {
      ok: ["Al blocco {A} porta il divano sulla schiena: l'agente vede solo cuscini e fa passare il mobile.",
        "{A} chiede all'agente di dare una mano col divano: per non sudare, lui fa finta di niente e apre la strada."],
      perde: ["Il divano si incastra fra due volanti: {A} lo molla al blocco con la tuta impigliata e corre."],
      ferito: ["{A} passa col divano in spalla, ma un agente annota il numero sulla tuta: ora la polizia sa chi cercare."],
      male: ["L'agente è stanco, si siede sul divano in mezzo al posto di blocco e sente le monete: {A} finisce in cella."] },
      identikit: {
      ok: ["La foto in tv mostra un divano che esce dalla banca con due scarpe sotto: nessuno può riconoscere {A}.",
        "Il testimone ricorda solo il colore del rivestimento: il commissario cerca un divano verde, non {A}."],
      perde: ["Il divano è in tutte le foto: {A} lo lascia sul marciapiede con la tuta sopra. ¦ Qualcuno se lo porta a casa."],
      ferito: ["Un traslocatore vede in tv quella tuta e ricorda di averla prestata a {A}: la polizia ha un nome."],
      male: ["Le telecamere seguono il divano per sei isolati fino a casa di {A}: la polizia suona e arresta."] } },
    "Completo da Notaio": { blocco: {
      ok: ["{A} legge all'agente un atto di quaranta pagine: al terzo comma lui alza la sbarra e lascia passare.",
        "L'agente vuole i documenti e {A} gliene porge venti, ognuno da timbrare: lui si arrende e fa cenno di passare."],
      perde: ["La volante passa in una pozzanghera: {A} supera il blocco, ma il completo da notaio è fango, da buttare."],
      ferito: ["L'agente chiede al notaio una firma e {A} scrive il vero nome senza pensarci: ora ce l'ha la polizia."],
      male: ["L'agente ha appena comprato casa e sa che il timbro è finto: porta {A} dritto in questura. ¦ Atto concluso."] },
      identikit: {
      ok: ["La tv mostra occhialini e una cartellina piena di timbri: sembra ogni notaio, nessuno riconosce {A}.",
        "I testimoni ricordano solo di essersi addormentati mentre il notaio leggeva: nessuno riconosce {A}."],
      perde: ["La faccia del notaio è su tutti i canali: {A} butta completo e occhialini in un fiume."],
      ferito: ["Sul tavolo della banca è rimasto il biglietto da visita con scritto il nome di {A}: ora la polizia lo cerca."],
      male: ["Il vero notaio vede in tv la sua valigetta in mano a {A} e lo dice al commissario: arresto immediato."] } },
    "Divisa da Guardia Forestale": { blocco: {
      ok: ["{A} avverte che c'è un cinghiale in piazza: gli agenti corrono a chiudere i finestrini e si passa.",
        "L'agente chiede che ci fa un forestale in centro: {A} parla di sentieri finché lui apre il varco."],
      perde: ["Al blocco un camion schizza fango ovunque: {A} passa, ma cappello e divisa vanno buttati."],
      ferito: ["Un agente di montagna fa domande sui sentieri: {A} non sa rispondere e scappa. Ora cercano quella faccia."],
      male: ["Al blocco l'agente sposta le pigne sul sedile, trova il bottino e porta {A} in caserma."] },
      identikit: {
      ok: ["In tv si vede solo un grande cappello verde: la falda copre il viso e nessuno riconosce {A}.",
        "La tv dice che il ladro è un forestale: la gente lo immagina nei boschi e nessuno riconosce {A} in città."],
      perde: ["Un forestale in città salta subito all'occhio: {A} appende cappello e divisa a un albero del parco."],
      ferito: ["Un bambino riconosce in tv chi gli ha spiegato le orme del lupo e dice dove abita: ora cercano {A}."],
      male: ["Al comando forestale nessuno conosce la faccia della foto: il commissario scopre che è {A} e arresta."] } },
    "Divisa da Autista di Limousine": { blocco: {
      ok: ["Al blocco {A} alza il cartello «Onorevole Rossi»: l'agente scatta sull'attenti e libera la strada.",
        "L'agente vede i guanti e il berretto, chiede se dietro c'è qualcuno d'importante e {A} annuisce: via libera."],
      perde: ["Ripartendo dal blocco, la portiera chiude la giacca di {A} e la divisa si strappa a metà: da buttare."],
      ferito: ["L'agente vuole vedere il nome sul cartello: c'è scritto {A} a matita sul retro. Ora la polizia lo sa."],
      male: ["L'agente apre lui la portiera per salutare il passeggero e trova il sacco del bottino: {A} finisce dentro."] },
      identikit: {
      ok: ["Del falso autista si vede solo il berretto, mentre apre una portiera: nessuno riconosce {A}.",
        "La foto del telegiornale inquadra il cartello, non chi lo regge: nessuno riconosce {A}."],
      perde: ["Ormai tutti cercano un autista coi guanti bianchi: {A} getta divisa e cartello in un tombino."],
      ferito: ["Un passeggero rimasto ad aspettare in aeroporto riconosce in tv l'autista mai arrivato: cercano {A}."],
      male: ["Il noleggio limousine vede in tv la divisa mai restituita e dà l'indirizzo di {A}: scatta l'arresto."] } },
    "Camice da Restauratore di Quadri": { blocco: {
      ok: ["{A} avverte che il quadro sotto il telo è fresco: al blocco nessuno osa toccare e si passa.",
        "Puzza di vernice e pennellino in mano: {A} dice che il quadro va al museo, l'agente si tappa il naso e apre."],
      perde: ["La vernice del camice non va più via: passato il blocco, {A} deve buttarlo nel cassonetto."],
      ferito: ["Sotto il telo l'agente vede una tela bianca: {A} scappa tra le auto e ora la polizia cerca quella faccia."],
      male: ["L'agente è appassionato d'arte, chiede di vedere il quadro: sotto il telo c'è il sacco e {A} va in questura."] },
      identikit: {
      ok: ["La foto in tv mostra un camice curvo su un quadro, pennellino davanti al naso: nessuno riconosce {A}.",
        "I testimoni parlano di un odore di vernice e di un camice macchiato: nessuno riconosce {A} dalla puzza."],
      perde: ["Il camice macchiato di rosso e blu è famoso: {A} lo brucia nel forno di un vecchio studio."],
      ferito: ["Un gallerista riconosce in tv il restauratore che gli ha proposto un affare strano: ora la polizia cerca {A}."],
      male: ["Il pennellino rimasto in banca ha le impronte di {A}: il commissario le confronta e scatta l'arresto."] } },
    "Tuta da Idraulico con la Borsa": { blocco: {
      ok: ["Al blocco {A} dice che c'è una perdita urgente: l'agente pensa al suo bagno e apre la strada di corsa.",
        "L'agente ha un rubinetto che perde e chiede un appuntamento: {A} dice «giovedì» e si passa."],
      perde: ["Un tubo scoppia nella borsa davanti all'agente: {A} va oltre, ma la tuta zuppa finisce in un bidone."],
      ferito: ["L'agente si copia il numero del furgoncino per il suo bagno: da lì la polizia risale a {A} e ora indaga."],
      male: ["La borsa degli attrezzi non tintinna: l'agente la apre, è piena di banconote e {A} finisce in manette."] },
      identikit: {
      ok: ["La foto in tv inquadra un idraulico chinato sotto un lavandino della banca: nessuno riconosce {A}.",
        "Il telegiornale mostra una tuta blu e una borsa: ogni condominio ne ha una, nessuno riconosce {A}."],
      perde: ["La polizia interroga ogni idraulico con la borsa: {A} lascia tuta e attrezzi a un rigattiere."],
      ferito: ["Una signora riconosce in tv l'idraulico che non le ha riparato niente e dà il numero: cercano {A}. ¦ E vuole il rimborso."],
      male: ["In banca c'è una chiave inglese col nome di {A} inciso sopra: il commissario arriva con le manette."] } },
    "Divisa da Casellante": { blocco: {
      ok: ["{A}, in divisa da casellante, alza e abbassa la sbarra: gli agenti credono a un casello e si passa.",
        "L'agente chiede i documenti, {A} gli conta il resto in monetine una a una: lui si stufa e fa passare."],
      perde: ["La sbarra ricade sulla giacca da casellante: {A} scappa oltre, ma la divisa resta a stracci."],
      ferito: ["Al blocco {A} porge per sbaglio uno scontrino con l'ora del colpo: la polizia lo tiene e indaga."],
      male: ["L'agente passa dal casello ogni giorno e conosce tutti: {A} è una faccia nuova, scatta l'arresto."] },
      identikit: {
      ok: ["In tv si vede solo un braccio che esce da un casello con lo scontrino: nessuno riconosce {A}.",
        "Gli automobilisti non guardano mai chi dà il resto: dall'identikit del casellante nessuno riconosce {A}."],
      perde: ["Dopo aver visto la propria divisa in tv, {A} la butta nel cestino di un autogrill."],
      ferito: ["Un camionista vede in tv il casellante che gli ha reso il resto sbagliato e ne fa l'identikit: cercano {A}."],
      male: ["In banca restano monetine, proprio quante ne mancano al casello di {A}: il commissario conta e arresta."] } },
    "Completo da Ispettore del Fisco": { blocco: {
      ok: ["{A} chiede all'agente gli scontrini degli ultimi cinque anni: lui chiude la paletta e fa passare.",
        "L'agente legge «Fisco» sulla valigetta di {A}, ricorda una ricevuta mai chiesta e apre il blocco."],
      perde: ["La valigetta si apre al blocco: {A} passa, ma l'inchiostro rovina per sempre il completo."],
      ferito: ["L'agente vuole il numero di matricola per protestare: {A} lo inventa e scappa. Ora cercano quell'ispettore."],
      male: ["L'agente al blocco ha il marito ispettore e capisce subito che il tesserino di {A} è finto: arresto."] },
      identikit: {
      ok: ["In tv c'è la foto di un ispettore con la valigetta: tutti cambiano canale e nessuno riconosce {A}.",
        "Il barista ha visto l'ispettore, ma per paura delle tasse giura di non ricordare: nessuno riconosce {A}."],
      perde: ["Un finto ispettore è su tutti i giornali: {A} affonda completo e valigetta in una fontana."],
      ferito: ["Un negoziante riconosce in tv chi gli ha chiesto gli scontrini e ne ricorda la voce: cercano {A}."],
      male: ["I commercianti si mettono in coda in questura per denunciare l'ispettore: uno sa dove abita {A}. Arresto."] } },
    "Divisa da Guida del Museo": { blocco: {
      ok: ["{A} alza l'ombrellino e venti turisti passano il blocco dietro: l'agente non ne controlla nessuno.",
        "{A} spiega all'agente che il ponte è del 1300: lui litiga sulla data e fa passare pur di chiudere."],
      perde: ["Fra i turisti si passa il blocco, ma uno di loro si tiene la giacca di {A} come ricordo."],
      ferito: ["Un turista fa una foto ricordo con la guida davanti al blocco: la polizia la guarda e cerca {A}."],
      male: ["L'agente fa il professore di storia la sera: alla terza data sbagliata chiede i documenti e arresta {A}."] },
      identikit: {
      ok: ["La tv mostra un ombrellino in mezzo a trenta turisti: la faccia non si vede, nessuno riconosce {A}.",
        "I turisti giurano solo che la guida diceva date sbagliate: dalla loro descrizione nessuno riconosce {A}."],
      perde: ["Chi ha l'ombrellino rosso ora è sospetto: {A} lo abbandona nel portaombrelli di un bar."],
      ferito: ["Un direttore del museo vede in tv la guida e dice che non è dei suoi: ora la polizia cerca {A}."],
      male: ["Un turista manda al commissario il video intero della visita: in primo piano c'è {A}. Manette."] } },
    "Divisa da Bidello": { blocco: {
      ok: ["{A} suona la campanella al blocco: gli agenti si mettono in fila come a scuola e si passa.",
        "Una classe in gita si accoda a {A}, col suo mazzo di chiavi: l'agente fa passare i bambini e chi li guida."],
      perde: ["Di corsa oltre il blocco, il grembiule da bidello di {A} si strappa su un cancello: da buttare."],
      ferito: ["L'agente chiede in quale scuola lavori: {A} scappa con le chiavi in mano e ora cercano quel bidello."],
      male: ["L'agente chiede a {A} in quale scuola lavora: è la sua vecchia scuola e il bidello è un altro. Arresto."] },
      identikit: {
      ok: ["La foto in tv mostra una scopa e un mazzo di chiavi: ogni scuola ha un bidello così e nessuno riconosce {A}.",
        "I bambini intervistati dicono solo che il bidello non li sgridava: nessuno riconosce {A}."],
      perde: ["Grembiule e chiavi finiscono nello scatolone degli oggetti smarriti: {A} non li rivedrà mai."],
      ferito: ["La preside vede in tv il portachiavi della sua scuola e racconta chi l'ha preso: ora cercano {A}."],
      male: ["La campanella lasciata in banca ha il nome di una scuola: il commissario chiede lì e arresta {A}."] } },
    "Completo da Regista col Megafono": { blocco: {
      ok: ["{A} grida «Azione!» col megafono: gli agenti pensano di stare in un set, si mettono in posa e si passa.",
        "L'agente chiede i documenti, {A} gli offre una parte da poliziotto: lui sorride e alza la sbarra."],
      perde: ["Nella confusione del finto set {A} passa, ma megafono e foulard restano in mano a una comparsa."],
      ferito: ["Un agente chiede una parte nel film e aspetta la chiamata; quando capisce il trucco, cerca {A}."],
      male: ["L'agente chiede il permesso per girare in strada: {A} non ce l'ha, la troupe è finta e scatta l'arresto."] },
      identikit: {
      ok: ["La tv manda le immagini del colpo: tutti pensano che sia la scena di un film e nessuno riconosce {A}.",
        "In tv si vedono solo megafono e foulard davanti al viso: nessuno riconosce {A}."],
      perde: ["Ogni regista col foulard viene fermato: {A} lascia megafono e costume in un teatro chiuso."],
      ferito: ["Una comparsa mai pagata riconosce in tv il regista e, per vendetta, dà il suo nome: cercano {A}."],
      male: ["La finta troupe si vanta in tv di aver girato una rapina vera e indica chi urlava: {A} finisce dentro."] } },
    "Tuta da Meccanico dei Box": { blocco: {
      ok: ["Al posto di blocco {A} cambia le gomme alla volante in tre secondi: gli agenti applaudono e lasciano andare.",
        "Con le mani nere di grasso {A} si avvicina all'agente: lui salva la divisa pulita e fa passare di corsa."],
      perde: ["Una pozza d'olio al blocco: {A} scivola oltre, ma la tuta da meccanico è da buttare."],
      ferito: ["L'agente filma il cambio gomme da record: nel video c'è il viso di {A} e la polizia prende nota."],
      male: ["{A} cambia le gomme alla volante e scorda un bullone: la ruota scappa e scatta l'arresto."] },
      identikit: {
      ok: ["Nelle immagini c'è solo un casco da meccanico: con la visiera giù nessuno riconosce {A}.",
        "I testimoni parlano solo di grasso e di una velocità mai vista: nessuno riconosce {A}."],
      perde: ["Gli sponsor della tuta sono in primo piano: {A} la affoga in un fusto d'olio usato."],
      ferito: ["Un meccanico vede in tv il casco graffiato e ricorda di averlo venduto a {A}: ora la polizia cerca."],
      male: ["Sulla tuta inquadrata in tv c'è cucito il nome di {A}: il commissario legge e va ad arrestare."] } },
    "Divisa da Addetto ai Bagagli": { blocco: {
      ok: ["{A} spinge un carrello con quaranta valigie: l'agente guarda la pila, si scoraggia e fa passare.",
        "{A} attacca al bottino l'etichetta «Volo per Oslo»: l'agente lo crede un bagaglio e fa passare."],
      perde: ["Il carrello parte in discesa oltre il blocco, con giacca e berretto sopra: {A} va, la divisa no."],
      ferito: ["L'agente nota il nome vero di {A} su una valigia del carrello: si passa, ma adesso la polizia indaga."],
      male: ["L'agente deve cercare la sua valigia smarrita: apre i sacchi uno per uno, trova il bottino e arresta {A}."] },
      identikit: {
      ok: ["Sullo schermo c'è un carrello di valigie alto due metri: chi lo spinge non si vede, neanche {A}.",
        "I testimoni ricordano il rumore delle ruote del carrello e basta: nessuno riconosce {A}."],
      perde: ["Un facchino col carrello è ricercato ovunque: {A} lascia tutto in un deposito bagagli."],
      ferito: ["Un viaggiatore riconosce in tv chi gli ha perso la valigia e ne descrive il naso: ora cercano {A}."],
      male: ["La valigia che {A} ha portato a casa ha il localizzatore dell'aeroporto: la polizia suona e arresta."] } },
    "Tuta da Elettricista dei Lampioni": { blocco: {
      ok: ["{A} spegne i lampioni dall'alto della scala: al blocco cala il buio e si scivola via.",
        "{A} dalla scala urla all'agente di stare lontano dai cavi: lui fa tre passi indietro e apre il blocco."],
      perde: ["La scala si incastra e la tuta resta appesa a un lampione: {A} scappa in maglietta."],
      ferito: ["Al blocco {A} spegne i lampioni, ma l'agente ha la torcia e vede bene quella faccia: ora la cercano."],
      male: ["Al blocco i lampioni si riaccendono di colpo: sotto la luce spunta il sacco e la polizia arresta {A}."] },
      identikit: {
      ok: ["Le telecamere della banca hanno ripreso solo buio, con le luci spente da {A}: nessuno riconosce quel viso.",
        "In tv si vede una scala contro un lampione e due scarponi in alto: nessuno riconosce {A}."],
      perde: ["Sapendo che cercano un elettricista, {A} abbandona tuta e scala in un cantiere comunale."],
      ferito: ["Un vicino riconosce in tv chi spegneva i lampioni alle tre di notte e dice il nome di {A}: si indaga."],
      male: ["Il Comune vede in tv la tuta e dice di non aver mandato nessuno: il commissario cerca e arresta {A}."] } },
    "Divisa da Bagnino": { blocco: {
      ok: ["In piena città {A} fischia e urla «Tutti fuori dall'acqua!»: l'agente si confonde e apre il passaggio.",
        "{A} si presenta col salvagente e l'abbronzatura: l'agente pensa alle ferie, sospira e fa cenno di andare."],
      perde: ["Il salvagente si aggancia a una transenna: {A} scappa oltre, ma addio costume da bagnino."],
      ferito: ["L'agente chiede dove sia il mare: {A} indica la montagna e scappa. Ora la polizia cerca quel bagnino."],
      male: ["In città il mare non c'è: l'agente solleva il salvagente, gonfio di banconote, e porta {A} in cella."] },
      identikit: {
      ok: ["Davanti al viso, nella foto, c'è un salvagente arancione: nessuno riconosce {A}.",
        "I testimoni ricordano solo il fischietto e l'abbronzatura: mezza città è abbronzata, nessuno riconosce {A}."],
      perde: ["Un bagnino in città dà troppo nell'occhio: {A} lascia il costume in un pedalò abbandonato."],
      ferito: ["Un villeggiante riconosce in tv il bagnino che l'ha sgridato tutta l'estate e dà il nome: cercano {A}."],
      male: ["Lo stabilimento vede in tv il suo salvagente con il logo e porta il commissario da {A}: arresto."] } },
    "Completo da Cavallerizzo": { blocco: {
      ok: ["{A} trova un cavallo davanti al bar, monta in sella e salta la sbarra del blocco: agenti a bocca aperta.",
        "{A} grida che un cavallo sta scappando: l'agente si precipita a fermarlo e lascia il blocco aperto."],
      perde: ["Passato il blocco, un ramo basso si prende il cappello e strappa la giacca di {A}: completo da buttare."],
      ferito: ["L'agente chiede dov'è il cavallo: non c'è, e {A} scappa a piedi, ma un drone riprende tutto."],
      male: ["Il cavallo preso in prestito è della polizia e conosce la strada: riporta in caserma {A}, ancora in sella."] },
      identikit: {
      ok: ["In tv c'è un cappello da fantino calato sugli occhi, come si usa al maneggio: nessuno riconosce {A}.",
        "La gente ricorda solo il cavallo, bellissimo: nessuno saprebbe riconoscere {A}."],
      perde: ["Gli stivali lucidi sono in tutte le foto: {A} li lascia al maneggio con il resto."],
      ferito: ["Un maneggio riconosce in tv il frustino col suo stemma e dice chi l'ha preso: ora cercano {A}."],
      male: ["Il proprietario del cavallo riconosce la sua bestia in tv e la segue fino al garage di {A}: arresto."] } },
    "Costume da Statua Vivente": { blocco: {
      ok: ["Tutto d'argento, {A} si mette immobile su una cassa: gli agenti danno due monete e tolgono il blocco.",
        "La paletta si alza e {A} non muove un dito: l'agente pensa a un monumento e lascia correre."],
      perde: ["L'agente lascia andare la statua, ma al sole la vernice cola e {A} deve buttare il costume."],
      ferito: ["Un passante lancia una moneta e {A} si inchina per abitudine: l'agente vede la faccia e ora la cerca."],
      male: ["Il sole scioglie l'argento, sotto spuntano i vestiti del colpo: l'agente arresta la statua, cioè {A}."] },
      identikit: {
      ok: ["In tv c'è la foto di una statua d'argento: con quella faccia di vernice nessuno riconosce {A}.",
        "Il telegiornale parla di una statua scappata dalla piazza: tutti cercano un monumento, non {A}."],
      perde: ["Gli agenti interrogano ogni statua di piazza: {A} lava via l'argento e getta il costume."],
      ferito: ["Un bambino ha visto la statua grattarsi il naso al bar e la riconosce in tv: ora cercano {A}."],
      male: ["Tracce d'argento portano dalla banca fino al portone di {A}: il commissario le segue e arresta."] } },
    "Completo da Sposo": { blocco: {
      ok: ["{A} dice che il sì è fra cinque minuti: l'agente fa gli auguri e ferma il traffico per far passare.",
        "Coperti di riso, i vestiti di {A} commuovono l'agente: ricorda le sue nozze e non guarda i documenti."],
      perde: ["Un cane corre dietro allo sposo e strappa la coda della giacca: {A} passa, il completo no."],
      ferito: ["L'agente chiede dov'è la sposa: {A} indica un taxi qualunque e scappa. La polizia cerca quella faccia."],
      male: ["Oggi in paese si sposa solo il fratello dell'agente: lo sposo al blocco è finto e {A} va in questura."] },
      identikit: {
      ok: ["La tv mostra un abito da sposo coperto di riso: tutti guardano il bouquet e nessuno riconosce {A}.",
        "Sabato ci sono stati ventisei matrimoni: il commissario li controlla tutti e nessuno riconosce {A}."],
      perde: ["Lo sposo è il più ricercato d'Italia: {A} lascia il vestito sulla panchina davanti a una chiesa."],
      ferito: ["Il sarto dell'abito riconosce in tv la sua cucitura e ricorda il nome di chi lo affittò: cercano {A}."],
      male: ["Il fotografo di nozze manda al commissario la foto di gruppo: {A} c'è col bottino in braccio. Manette."] } },
    "Smoking da Casinò": { blocco: {
      ok: ["In smoking, {A} porge all'agente una fiche da cento per il disturbo: lui rifiuta, ma saluta e apre.",
        "L'agente vede il papillon, pensa a una grossa vincita al casinò e augura buon viaggio a {A}."],
      perde: ["Un caffè si rovescia sulla camicia al blocco: {A} passa, ma lo smoking è da buttare."],
      ferito: ["Una fiche col logo del casinò cade dalla tasca: l'agente la raccoglie e ora cerca {A}."],
      male: ["L'agente chiede quale casinò è aperto a quest'ora: nessuno. Dalle tasche cascano banconote, {A} in cella."] },
      identikit: {
      ok: ["La foto in tv mostra uno smoking tra cento smoking alla festa del casinò: nessuno riconosce {A}.",
        "Dello smoking si ricorda solo il papillon rosso, del viso niente: nessuno riconosce {A}."],
      perde: ["Smoking e fiche sono sulla prima pagina: {A} regala giacca e papillon a un cameriere."],
      ferito: ["Il croupier vede la foto e riconosce chi puntava sempre sul rosso: ne dà il nome, ora cercano {A}."],
      male: ["Il casinò manda alla polizia la tessera socio con la faccia di {A} accanto allo smoking della tv: arresto."] } },
    "Grembiule da Pescivendolo": { blocco: {
      ok: ["Il grembiule di {A} puzza tanto che l'agente, a tre metri di distanza, sventola la paletta: via!",
        "Al blocco {A} offre un polpo gelato all'agente: lui si tira indietro inorridito e libera la strada."],
      perde: ["Tre gatti affamati riducono il grembiule a brandelli: {A} scappa dal blocco senza travestimento."],
      ferito: ["{A} passa il blocco, ma un gatto segue il grembiule fino a casa: un agente segue il gatto e indaga."],
      male: ["L'agente apre la cassa del pesce, scava nel ghiaccio e trova il bottino sotto le sardine: {A} va dentro."] },
      identikit: {
      ok: ["In tv c'è un grembiule con le squame: nessun testimone si è avvicinato abbastanza da riconoscere {A}.",
        "Il commissario chiede al mercato: ci sono dodici pescivendoli uguali e nessuno riconosce {A}."],
      perde: ["La puzza porta la polizia in giro per il mercato: {A} molla il grembiule su un altro banco."],
      ferito: ["Una cliente riconosce in tv chi le ha venduto un branzino vecchio e ne ricorda il nome: cercano {A}."],
      male: ["I cani poliziotto seguono l'odore di pesce fino al salotto di {A}, e dietro entrano le manette."] } },
    "Abito da Cantante d'Opera": { blocco: {
      ok: ["Al blocco {A} lancia un acuto che fa tremare i vetri: l'agente si tappa le orecchie e fa passare.",
        "{A} dice di avere un concerto a teatro fra un'ora: l'agente, commosso, chiede un bis e poi apre."],
      perde: ["La sbarra trattiene il mantello d'opera e lo strappa in due: {A} passa, l'abito resta lì."],
      ferito: ["Dopo l'acuto l'agente vuole un autografo e {A} firma col nome vero: adesso quel nome è in questura."],
      male: ["L'agente è un appassionato di lirica: all'acuto stonato capisce l'imbroglio e arresta {A}."] },
      identikit: {
      ok: ["In tv c'è un mantello nero che copre mezza faccia: sembra l'opera di stasera e nessuno riconosce {A}.",
        "La telecamera coglie un acuto a bocca spalancata: con quella faccia nessuno riconosce {A}."],
      perde: ["Il mantello rosso dell'acuto è in tv: {A} lo lascia dietro le quinte di un teatro."],
      ferito: ["La vicina, che sente i gorgheggi di {A} ogni sera, riconosce in tv la voce e chiama: ora indagano."],
      male: ["Il direttore del coro riconosce in tv il suo mantello: la polizia va ad arrestare {A} alle prove."] } },
    "Cappello da Detective con la Pipa": { blocco: {
      ok: ["{A} estrae la lente e interroga l'agente sul furto: lui risponde a tutto, poi apre il blocco.",
        "L'agente vede pipa e cappello, pensa a un collega in borghese e lascia passare {A} con un cenno."],
      perde: ["Un colpo di vento porta il cappello da detective di {A} in un canale: travestimento perso."],
      ferito: ["L'agente vuole guardare la pipa da vicino e se la tiene: ora la polizia ha le impronte di {A}."],
      male: ["Il commissario in persona è al blocco e chiede a che caso lavori: {A} non sa rispondere e finisce dentro."] },
      identikit: {
      ok: ["Cappello a quadri e pipa riempiono lo schermo: tutti pensano a un investigatore, non a {A}.",
        "Si vede solo il fumo della pipa davanti al viso: nessuno riconosce {A}."],
      perde: ["Il detective del colpo è in tv: {A} lascia cappello e pipa in un negozio dell'usato."],
      ferito: ["Il tabaccaio vede in tv la pipa nuova e ricorda bene chi l'ha comprata: ora cercano {A}."],
      male: ["In banca resta la lente con le impronte di {A}: il commissario la guarda, ringrazia e va ad arrestare."] } },
    "Tuta da Pilota di Go-Kart": { blocco: {
      ok: ["{A} dice che la gara parte fra cinque minuti: l'agente, tifoso, si scansa e sventola la bandierina.",
        "Col casco e i guantini, {A} fa il rombo con la bocca: l'agente pensa a una gara e apre la sbarra."],
      perde: ["Accanto a una marmitta rovente la tuta da pilota si brucia: {A} passa il blocco senza tuta."],
      ferito: ["L'agente chiede al pilota quanto corre il suo kart e {A} non lo sa: si scappa, ma ora cercano quella faccia."],
      male: ["L'agente chiede dov'è il go-kart e {A} indica un autobus in sosta: scatta l'arresto."] },
      identikit: {
      ok: ["La foto in tv è un casco con la visiera scura: nessuno riconosce {A}.",
        "I testimoni parlano solo di una tuta rossa da corsa: al circuito ce ne sono cento, nessuno riconosce {A}."],
      perde: ["La tv parla del pilota in fuga: {A} abbandona tuta e casco nel magazzino di una pista."],
      ferito: ["Il gestore della pista vede in tv il casco col numero 7 e ricorda a chi l'ha noleggiato: cercano {A}."],
      male: ["La tuta della tv ha il numero della licenza cucito dietro: il commissario lo controlla e arresta {A}."] } },
    "Costume da Moschettiere": { blocco: {
      ok: ["{A} fa un inchino fino a terra, piuma compresa: l'agente risponde all'inchino e apre il passaggio.",
        "Con la piuma sul cappello {A} si dichiara in ritardo per la recita della scuola: l'agente fa passare."],
      perde: ["Il mantello finisce nella ruota di un camion: {A} scappa, ma il costume da moschettiere è a pezzi."],
      ferito: ["A {A} cadono i baffetti finti al blocco: l'agente vede quella faccia e adesso la polizia la cerca."],
      male: ["L'agente solleva il mantello cercando la spada di cartone e trova il sacco: {A} finisce dentro."] },
      identikit: {
      ok: ["La tv mostra una piuma e due baffetti: la gente guarda quelli, nessuno riconosce {A}.",
        "Il testimone parla di un moschettiere con un grande inchino: del viso niente, nessuno riconosce {A}."],
      perde: ["Il mantello azzurro è ormai famoso: {A} lo lascia in una sartoria di carnevale."],
      ferito: ["La sarta del costume vede in tv il proprio ricamo e ricorda chi l'ha noleggiato: cercano {A}."],
      male: ["Il noleggio di costumi dà l'indirizzo: il commissario trova {A} coi baffetti ancora incollati e arresta."] } },
    "Costume da Pirata": { blocco: {
      ok: ["Al posto di blocco {A}, da pirata, chiede all'agente di leggere la mappa del tesoro: lui ride e fa passare.",
        "Al blocco tocca a {A}, ma il pappagallo finto casca in un tombino: l'agente si china a salvarlo e si passa."],
      perde: ["L'agente vuole provare la sciabola di cartone e la piega in due: {A} passa, ma butta il costume ormai a pezzi."],
      ferito: ["Al blocco a {A} cade la mappa del tesoro: sopra c'è la X sulla banca. L'agente la raccoglie e ora indaga."],
      male: ["L'agente alza la benda di {A} e la faccia è quella della foto del telegiornale: la serata finisce in questura."] },
      identikit: {
      ok: ["In tv c'è un pirata con benda e baffi disegnati: mezza faccia non si vede e nessuno riconosce {A}.",
        "La gente telefona in commissariato solo per parlare del pappagallo del ladro: nessuno riconosce {A}."],
      perde: ["In tv c'è il pirata della banca: {A} chiude cappello, benda e giacca in un baule e lo regala a un robivecchi."],
      ferito: ["Il noleggiatore di costumi vede in tv il suo pirata e trova la ricevuta: c'è il nome di {A}. Ora indagano."],
      male: ["In tv il pirata ha una benda con le iniziali ricamate: un vicino le riconosce e la polizia va a prendere {A}."] } },
    "Tuta da Paracadutista": { blocco: {
      ok: ["Al blocco: «Cosa c'è nello zaino?». {A}: «Il paracadute, se lo apro lo ripiega lei». E l'agente fa passare.",
        "{A}, in tuta da lancio, dice che il corso parte tra cinque minuti: l'agente alza la sbarra senza controllare."],
      perde: ["Al blocco il paracadute di {A} si apre per sbaglio e copre la volante: si scappa, ma la tuta resta su un palo."],
      ferito: ["Lo zaino di {A} si spalanca davanti all'agente e vola fuori una mazzetta: si scappa, ma ora c'è chi indaga."],
      male: ["L'agente è un paracadutista vero: pesa lo zaino di {A}, sente che dentro non c'è seta ma banconote, e arresta."] },
      identikit: {
      ok: ["La foto in tv mostra casco, occhialoni e tuta: là sotto ci può essere chiunque e nessuno riconosce {A}.",
        "La tv dice che il ladro è fuggito col paracadute: tutti guardano il cielo e nessuno riconosce {A}."],
      perde: ["In tv c'è la tuta arancione della rapina: {A} la taglia a strisce e ne fa stracci per i vetri."],
      ferito: ["La scuola di lancio riconosce in tv la sua tuta: nel registro del noleggio c'è il nome di {A}. Si indaga."],
      male: ["La tv mostra il numero sulla tuta: il noleggio dice chi l'aveva e gli agenti arrestano {A}."] } },
    "Camice da Pittore col Cavalletto": { blocco: {
      ok: ["Al blocco {A} dipinge i poliziotti in posa eroica: l'agente si piace tanto che non controlla niente. ¦ Vuole la cornice.",
        "L'agente si appoggia al quadro fresco di {A}, si riempie la giacca di colore e corre a lavarsi: si passa."],
      perde: ["Un colpo di vento tira la tela in faccia all'agente: {A} passa, ma camice e cavalletto restano sull'asfalto."],
      ferito: ["Al blocco {A} passa regalando un quadretto, firmato col nome vero per abitudine. Ora la polizia ha quel nome."],
      male: ["L'agente apre la cassetta dei colori di {A}: niente tubetti, solo banconote. Scatta l'arresto."] },
      identikit: {
      ok: ["La telecamera ha ripreso un basco e una tela enorme che copre il resto: nessuno riconosce {A}.",
        "L'identikit in tv è un naso macchiato di blu: lavata la faccia, nessuno riconosce {A}."],
      perde: ["In tv cercano il pittore della banca: {A} infila camice, basco e tele nella stufa."],
      ferito: ["Il negozio di belle arti riconosce in tv il suo camice e tira fuori la tessera punti di {A}: ora si indaga."],
      male: ["Un gallerista vede in tv il quadro lasciato in banca, capisce chi l'ha dipinto e la polizia arresta {A}."] } },
    "Completo da Ciclista": { blocco: {
      ok: ["Al blocco arriva il gruppo della domenica: {A} si infila in mezzo a trenta caschi uguali e passa con loro.",
        "{A} dice all'agente che sta facendo il record e non può mettere il piede a terra: lui scansa la paletta."],
      perde: ["Per passare il blocco {A} taglia tra i rovi: la tutina si strappa da cima a fondo e finisce nel fosso."],
      ferito: ["{A} passa il blocco pedalando, ma perde la borraccia piena di banconote arrotolate: adesso la polizia indaga."],
      male: ["Al blocco le scarpette di {A} fanno tic tac e scivolano sul tombino: niente fuga, si finisce sulla volante."] },
      identikit: {
      ok: ["In tv c'è un ladro con casco e occhiali a specchio: la domenica ce ne sono mille così, nessuno riconosce {A}.",
        "La telecamera ha preso solo la schiena curva sul manubrio: dall'identikit nessuno riconosce {A}."],
      perde: ["Il telegiornale mostra la maglia fucsia del ladro: {A} la chiude in un sacco e la butta in discarica."],
      ferito: ["La maglia in tv porta il nome di una squadra di paese: gli iscritti sono dodici, e uno è {A}. Ora indagano."],
      male: ["In tv si legge il numero di gara: con l'elenco degli iscritti la polizia va dritta ad arrestare {A}."] } },
    "Divisa da Bigliettaio del Cinema": { blocco: {
      ok: ["Al blocco {A} regala all'agente due biglietti per stasera: lui guarda l'orario e fa passare di corsa.",
        "L'agente assaggia i popcorn di {A}, ringrazia e fa passare: il bottino è sul fondo del secchiello."],
      perde: ["Al blocco il burro fuso dei popcorn inzuppa giacca e berretto: si passa, ma la divisa di {A} è da buttare."],
      ferito: ["L'agente porge un foglio e {A} lo strappa in due come un biglietto: si scappa, ma ora cercano quella divisa."],
      male: ["L'agente chiede a {A} che film danno stasera: nessuna risposta giusta, e si finisce dentro invece che in sala."] },
      identikit: {
      ok: ["La torcia del bigliettaio ha abbagliato la telecamera: in tv c'è una macchia bianca e nessuno riconosce {A}.",
        "La gente crede che la foto in tv sia la pubblicità di un film di ladri: nessuno riconosce {A}."],
      perde: ["In tv c'è il berretto col nome del cinema: {A} butta tutta la divisa nel cestone dei popcorn avanzati."],
      ferito: ["Il padrone del cinema vede in tv la divisa e conta quelle nell'armadio: ne manca una, l'aveva {A}. Si indaga."],
      male: ["Uno spettatore riconosce in tv chi gli strappa i biglietti ogni sabato: la polizia arresta {A} all'intervallo."] } },
    "Vestito da Gondoliere": { blocco: {
      ok: ["{A} canta una serenata all'agente e alla collega: i due si innamorano e si scordano di controllare.",
        "L'agente parte per Venezia in luna di miele: chiede consigli al gondoliere {A} e fa passare."],
      perde: ["Il vento porta via la paglietta, la maglia resta sul reticolato: {A} supera il blocco senza vestito."],
      ferito: ["Un gondoliere in montagna dà nell'occhio: {A} scappa cantando e ora la polizia sa che voce cercare."],
      male: ["Al blocco l'agente è di Venezia e interroga sui ponti: {A} ne sbaglia tre e si ritrova in questura."] },
      identikit: {
      ok: ["In tv c'è un gondoliere con la paglietta calata: tutti cercano il ladro in laguna e nessuno riconosce {A}.",
        "La gente guarda solo le righe della maglia: tolta quella, nessuno riconosce {A}."],
      perde: ["Con la paglietta della rapina su tutti i canali, {A} spedisce il vestito a un parente lontanissimo."],
      ferito: ["Un turista manda al telegiornale il filmino: il gondoliere che canta ha la voce di {A}. La polizia la studia."],
      male: ["La maestra di canto riconosce in tv l'acuto stonato, dà l'indirizzo e la polizia arresta {A} a lezione."] } },
    "Costume da Pizza": { blocco: {
      ok: ["È ora di cena: davanti alla pizza gigante l'agente ha fame, fa passare {A} e va a mangiare. ¦ Margherita, per la precisione.",
        "{A}, vestito da pizza, dà volantini agli automobilisti: l'agente, stufo, ordina di andare via subito."],
      perde: ["{A} passa il blocco, ma un cane si innamora della fetta e se ne porta via metà: il costume è da buttare."],
      ferito: ["Al blocco un peperone di stoffa si stacca da {A} e dentro c'è una mazzetta: si corre via, ma ora indagano."],
      male: ["L'agente chiede di che pizzeria è: {A} ne inventa una, ma lui in zona le conosce tutte. Cena in cella."] },
      identikit: {
      ok: ["La telecamera della banca ha ripreso una pizza gigante coi buchi per gli occhi: nessuno riconosce {A}.",
        "In tv si discute solo di quanti peperoni avesse il ladro: nessuno riconosce {A}."],
      perde: ["Dopo il telegiornale, {A} taglia la pizza di stoffa a spicchi e la sparge in cinque cassonetti."],
      ferito: ["La pizzeria riconosce in tv il suo costume pubblicitario: era in prestito a {A}. La polizia prende nota."],
      male: ["In tv si legge il numero di telefono sulla pizza: la polizia trova l'indirizzo e arresta {A}."] } },
    "Costume da Squalo": { blocco: {
      ok: ["Al blocco una bambina vede lo squalo e strilla dalla gioia: l'agente, per farla smettere, fa passare {A}.",
        "{A}, da squalo, si accoda alla comitiva dell'acquario: l'agente pensa alla mascotte e fa passare tutti."],
      perde: ["La pinna si incastra nella sbarra del blocco: {A} sfila fuori e scappa, lo squalo resta appeso lì."],
      ferito: ["Al blocco dalla bocca dello squalo di {A} scivola una mazzetta: si scappa, ma l'agente la raccoglie e indaga."],
      male: ["Nel costume stretto {A} fa solo passettini: l'agente arriva camminando e arresta lo squalo."] },
      identikit: {
      ok: ["La telecamera ha ripreso uno squalo con la borsa: di facce neanche l'ombra, nessuno riconosce {A}.",
        "Il telegiornale manda l'immagine con la musichetta da brivido: tutti fissano i denti e nessuno riconosce {A}."],
      perde: ["In tv c'è lo squalo della banca: {A} gli toglie l'imbottitura e lo brucia nel barbecue."],
      ferito: ["Un bambino riconosce in tv lo squalo della sua festa e dice che era {A}: la polizia vuole fare due domande."],
      male: ["In tv si vede la toppa cucita sulla pinna: la sarta ricorda per chi l'ha fatta e gli agenti arrestano {A}."] } },
    "Secchiello in Testa": { blocco: {
      ok: ["L'agente sta per togliere il secchiello a {A}, ma passa una mandria e corre a fermarla: via libera.",
        "{A} spiega che il secchiello è una penitenza tra amici: l'agente ci è passato e saluta. ¦ A lui toccò l'imbuto."],
      perde: ["Al blocco {A} non vede dai due buchi, urta un muretto e il secchiello si spacca: si passa, ma è da buttare."],
      ferito: ["L'agente afferra il secchiello per il manico: {A} si sfila e scappa, ma dentro restano le impronte."],
      male: ["Col secchiello in testa {A} scappa senza vedere niente e si infila dritto nella volante aperta."] },
      identikit: {
      ok: ["In tv c'è un secchiello rosso con due buchi: il commissario non sa che farsene e nessuno riconosce {A}.",
        "La telecamera ha visto solo plastica e un po' di sabbia: nessuno riconosce {A}."],
      perde: ["Dopo il telegiornale, {A} regala il secchiello a un bambino in spiaggia, pieno di sabbia."],
      ferito: ["Sul secchiello in tv c'è un'etichetta del campeggio: il gestore ricorda che era di {A}, e la polizia segna."],
      male: ["In tv si legge il nome scritto a pennarello sul fondo del secchiello: è quello di {A}, e arriva l'arresto."] } },
    "Costume da Cactus": { blocco: {
      ok: ["{A} si ferma immobile tra i vasi di un vivaio accanto al blocco: gli agenti finiscono il turno e se ne vanno.",
        "L'agente vede il cactus che chiede un abbraccio, guarda le spine e preferisce far passare {A} a distanza."],
      perde: ["Una capra di passaggio addenta il cactus di gommapiuma: {A} esce dal costume e scappa, lasciandole il pranzo."],
      ferito: ["Al blocco il cactus starnutisce: {A} scappa saltellando, e ora gli agenti cercano quella voce raffreddata."],
      male: ["L'agente pensa che il cactus starebbe bene in caserma e lo carica sul furgone: dentro c'è {A}, in arresto."] },
      identikit: {
      ok: ["Sul filmato della banca c'è una pianta grassa che cammina: di facce niente, nessuno riconosce {A}.",
        "La tv chiede se qualcuno conosce il cactus: chiamano solo dei vivaisti, nessuno riconosce {A}."],
      perde: ["In tv c'è il cactus ladro: {A} lo pianta in un'aiuola del parco e lo lascia lì."],
      ferito: ["Un amico riconosce in tv il cactus dell'ultimo carnevale e scrive a tutti il nome di {A}: la polizia legge."],
      male: ["In tv il cactus saluta con la mossa tipica di {A}: la portinaia chiama la polizia, che arriva e arresta."] } },
    "Abat-jour in Testa": { blocco: {
      ok: ["{A}, con l'abat-jour in testa, si ferma nella vetrina di un negozio di lampade: gli agenti guardano e passano.",
        "Salta la corrente al posto di blocco: l'agente chiede a {A} di fargli luce, ringrazia e saluta."],
      perde: ["L'agente tira la cordicella per curiosità e il paralume gli resta in mano: {A} scappa al buio e glielo lascia."],
      ferito: ["Al blocco si accende la lampadina e illumina la faccia di {A}: si scappa, ma ora l'agente la ricorda bene."],
      male: ["L'agente nota che la lampada ha le scarpe, tira la cordicella e dice «sorpresa»: {A} finisce in questura."] },
      identikit: {
      ok: ["La telecamera ha ripreso un paralume a fiori che copre fino al mento: nessuno riconosce {A}.",
        "In tv il direttore dice che in banca mancano dei soldi e c'è una lampada in più: nessuno riconosce {A}."],
      perde: ["Con quel paralume su tutti i telegiornali, {A} lo lascia al mercatino dell'usato per due spiccioli."],
      ferito: ["La nonna di un amico riconosce in tv il suo abat-jour e dice a chi l'ha prestato: a {A}. La polizia ascolta."],
      male: ["L'inquilina di sotto riconosce in tv il paralume che vede sempre alla finestra di {A}: scatta l'arresto."] } },
    "Costume da Hot Dog": { blocco: {
      ok: ["C'è la sagra lì accanto: {A}, da hot dog, si mette a vendere panini e gli agenti non sospettano nulla.",
        "Il cane poliziotto punta l'hot dog, l'agente si scusa e porta via il cane: {A} passa senza controlli."],
      perde: ["Il cane poliziotto affamato addenta il wurstel: {A} scappa fuori dal panino e il costume resta al cane."],
      ferito: ["Il cane lecca via la senape dalla faccia di {A}: l'agente fa in tempo a guardarla bene, e ora la cerca."],
      male: ["Il cane poliziotto si siede sul wurstel e non si sposta più: l'agente arriva con calma e arresta {A}."] },
      identikit: {
      ok: ["In tv c'è un hot dog che esce dalla banca: la faccia è coperta di senape, nessuno riconosce {A}.",
        "Il telegiornale lancia l'allarme wurstel: fermano tutti i paninari, ma nessuno riconosce {A}."],
      perde: ["Appena l'hot dog appare in tv, {A} lo taglia a fette e lo chiude in un bidone."],
      ferito: ["Il paninaro della sagra riconosce in tv il costume e ricorda di averlo prestato a {A}: la polizia annota."],
      male: ["In tv l'hot dog balla il balletto di {A}: metà paese telefona e gli agenti bussano per l'arresto."] } },
    "Costume da Zucca": { blocco: {
      ok: ["Al blocco {A}, in costume da zucca, si accuccia al banco dell'ortolano: l'agente tasta, chiede il prezzo e va.",
        "La zucca non entra nella cabina dei controlli: l'agente si stufa di spingere e fa passare {A} così com'è."],
      perde: ["{A} rotola giù per la discesa e semina il blocco, ma la zucca si apre in due contro un palo: da buttare."],
      ferito: ["La zucca rotola oltre il blocco, ma ne esce una banconota dopo l'altra: {A} se la cava e la polizia indaga."],
      male: ["La zucca resta incastrata tra due transenne: gli agenti la stappano e portano {A} in commissariato."] },
      identikit: {
      ok: ["Il filmato mostra una zucca enorme col picciolo: chi ci stia dentro non si capisce, nessuno riconosce {A}.",
        "La tv dice che il ladro festeggiava l'autunno fuori stagione: tra risate e telefonate, nessuno riconosce {A}."],
      perde: ["In tv cercano la zucca: {A} la svuota dell'imbottitura e la butta dal ponte nel cassone dei rifiuti."],
      ferito: ["Il vicino ricorda in tv di aver visto quella zucca stesa ad asciugare sul balcone di {A}: ora indagano."],
      male: ["In tv la zucca si incastra in un portone: la polizia riconosce quello di {A}, suona e arresta."] } },
    "Costume da Ananas": { blocco: {
      ok: ["Al blocco {A}, da ananas, si piazza sul carretto della frutta: l'agente compra due banane e fa passare.",
        "Il ciuffo verde sbuca dal finestrino: l'agente pensa a una festa tropicale, augura buon ballo a {A} e saluta."],
      perde: ["Al blocco un fruttivendolo afferra {A} per il ciuffo per metterlo in cassetta: si scappa, ma senza costume."],
      ferito: ["L'agente chiede dov'è la festa: {A} indica il cimitero e fugge. Ora la polizia cerca quell'ananas bugiardo."],
      male: ["Il ciuffo dell'ananas si impiglia nella sbarra, che si alza e solleva {A}: a terra aspettano due agenti."] },
      identikit: {
      ok: ["In tv si vede un ananas con gli occhiali da sole che esce dalla banca: nessuno riconosce {A}.",
        "L'identikit della polizia è un ciuffo di foglie: potrebbe essere chiunque, nessuno riconosce {A}."],
      perde: ["Il telegiornale cerca un ananas: {A} si toglie il costume e lo lascia tra la frutta del mercato."],
      ferito: ["Il villaggio vacanze riconosce in tv il costume dell'animazione: l'ultimo a ritirarlo è {A}. Si indaga."],
      male: ["Tutta la festa hawaiana riconosce in tv l'ananas che ha vinto il premio: era {A}, e arriva la volante."] } },
    "Costume da Cavallo a Due Posti": { blocco: {
      ok: ["Al blocco {A} guida il cavallo nel maneggio accanto: l'agente ha paura dei cavalli e non si avvicina.",
        "Il cavallo di {A} balla al blocco: il muso va di qua, le gambe dietro di là. L'agente ride e fa passare."],
      perde: ["Le gambe dietro vanno per conto loro e il cavallo si spezza in due: {A} scappa col bottino, il costume no."],
      ferito: ["Il cavallo di {A} supera il blocco al galoppo, ma il bottino perde banconote dalla coda: ora si indaga."],
      male: ["Il muso va a destra, il sedere a sinistra: il cavallo cade ai piedi dell'agente, che arresta {A}."] },
      identikit: {
      ok: ["La telecamera ha ripreso un cavallo che fa un prelievo senza fila: nessuno riconosce {A}. ¦ Lo sportellista chiede un documento a testa.",
        "La tv cerca un cavallo con quattro scarpe da ginnastica: fermano solo fantini, nessuno riconosce {A}."],
      perde: ["Col cavallo in tutti i telegiornali, {A} lo abbandona, muso e coda, in un fienile."],
      ferito: ["Il contadino riconosce in tv il suo cavallo di carnevale e dice a chi l'ha dato: a {A}. La polizia scrive."],
      male: ["Il socio che faceva le gambe dietro resta senza la sua parte, va in tv e fa il nome di {A}: scatta l'arresto."] } },
    "Cartello «Non Sono Io»": { blocco: {
      ok: ["L'agente legge «Non sono io» al collo di {A}, ci pensa su, la fila suona il clacson e lui fa passare.",
        "{A} mostra il cartello: l'agente risponde «nemmeno io», ride della sua battuta e alza la sbarra."],
      perde: ["Piove al blocco e l'inchiostro cola: {A} passa nel parapiglia, ma il cartello è ridotto in poltiglia."],
      ferito: ["L'agente si tiene il cartello come prova e {A} scappa: quella calligrafia ora è in mano alla polizia."],
      male: ["L'agente chiede: «Chi non sei?» e {A} risponde «il rapinatore». Nessuno aveva parlato di rapine: arresto."] },
      identikit: {
      ok: ["In tv c'è un tizio dietro un cartello con scritto «Non sono io»: di facce niente, nessuno riconosce {A}.",
        "La tv ride tanto del cartello che nessuno guarda chi lo porta: nessuno riconosce {A}."],
      perde: ["Visto il cartello in tv, {A} lo fa a pezzi e lo mette nella raccolta della carta."],
      ferito: ["La maestra riconosce in tv quelle lettere storte: a scuola le faceva {A}. La polizia va a informarsi."],
      male: ["In tv girano il cartello: sul retro c'è una bolletta intestata a {A}, e gli agenti arrivano ad arrestare."] } },
    "Costume da Sirena": { blocco: {
      ok: ["{A} si siede sul bordo della fontana accanto al blocco: l'agente fa una foto alla sirena e torna alle auto.",
        "L'agente vede {A} saltellare con la coda, pensa che nessun ladro scapperebbe così e fa passare."],
      perde: ["Saltellando via dal blocco, la coda si strappa sul guardrail: {A} corre via e la sirena resta lì."],
      ferito: ["Dalle conchiglie cade una banconota dopo l'altra: {A} si tuffa nel fiume e scappa, ma ora la polizia indaga."],
      male: ["L'agente intima l'alt: {A} prova a correre con la coda, fa due saltelli e finisce sul sedile della volante."] },
      identikit: {
      ok: ["La telecamera inquadra una coda verde che saltella fuori dalla banca: nessuno riconosce {A}.",
        "In tv parlano di una sirena con le conchiglie: chiamano solo i pescatori, nessuno riconosce {A}."],
      perde: ["Con la sirena su ogni schermo, {A} chiude coda e conchiglie in un sacco e le affida al fiume."],
      ferito: ["La piscina riconosce in tv la coda del corso di nuoto: tra gli iscritti c'è {A}, e la polizia prende la lista."],
      male: ["Il bagnino riconosce in tv la sirena che salta la fila al bar, fa il nome di {A} e la polizia va ad arrestare."] } },
    "Occhiali 3D di Carta": { blocco: {
      ok: ["Al blocco c'è la coda del cinema: {A} tiene gli occhialetti, si mescola agli spettatori e passa con loro.",
        "L'agente si mette gli occhialetti di {A}, si incanta a guardare il mondo storto e fa passare la fila."],
      perde: ["Una folata porta via gli occhialetti di carta al blocco, proprio dopo che l'agente ha detto «vada» a {A}."],
      ferito: ["Con gli occhialetti {A} urta un paletto e scappa, ma perde il biglietto del cinema: lo raccoglie l'agente."],
      male: ["Vedendo tutto storto, {A} scambia la volante per il taxi e si accomoda dietro. L'agente chiude e ringrazia."] },
      identikit: {
      ok: ["La foto in tv è sfocata e si notano solo occhialetti rossi e blu: nessuno riconosce {A}.",
        "L'identikit ha un occhio rosso e uno blu: la gente cerca un marziano e nessuno riconosce {A}."],
      perde: ["In tv gli occhialetti del ladro: {A} straccia i suoi e li getta nel water."],
      ferito: ["La cassiera del cinema ricorda che un solo cliente non ha restituito gli occhialetti: {A}. Ora indagano."],
      male: ["In tv si legge il posto in sala scritto sull'astina: il cinema dà il nome di {A} e parte l'arresto."] } },
    "Costume da Semaforo": { blocco: {
      ok: ["{A}, da semaforo, diventa verde al momento giusto: le auto in coda partono tutte e il blocco salta nel caos.",
        "L'agente scambia {A} per un semaforo vero, ci parcheggia accanto e controlla soltanto le auto."],
      perde: ["La lampadina del costume va in cortocircuito e fa fumo: {A} lo molla al blocco e scappa nella nebbiolina."],
      ferito: ["Il semaforo di {A} diventa verde, ma il bottino cade dalla luce gialla: l'agente lo vede e apre un'indagine."],
      male: ["La lampadina si inceppa sul rosso e {A}, per coerenza, non si muove: l'agente arriva e arresta il semaforo."] },
      identikit: {
      ok: ["Nel filmato c'è un semaforo che attraversa la piazza da solo: di facce nessuna, nessuno riconosce {A}.",
        "In tv dicono che il ladro aveva tre occhi colorati: nessuno riconosce {A}."],
      perde: ["Il telegiornale cerca il semaforo: {A} lo pianta in un incrocio di campagna e lì lo lascia."],
      ferito: ["L'elettricista riconosce in tv il suo lavoro e ricorda chi gli ha pagato le tre lampadine: {A}. Si indaga."],
      male: ["In tv il semaforo lampeggia allo stesso ritmo visto da settimane alla finestra di {A}: arrivano gli agenti."] } },
    "Costume da Robot di Cartone": { blocco: {
      ok: ["{A} risponde solo «bip bop»: l'agente dice che coi robot non si parla e fa passare.",
        "I bambini di una gita circondano il robot per le foto: l'agente non riesce ad avvicinarsi e lascia andare {A}."],
      perde: ["Al blocco comincia a piovere, le scatole si afflosciano: {A} scappa tra gli ombrelli e il robot resta a terra."],
      ferito: ["{A} scappa dal blocco, ma perde la scatola della pancia: c'è l'etichetta col suo indirizzo vecchio. Si indaga."],
      male: ["L'agente chiede al robot i documenti: «bip bop». Chiama il carro attrezzi e {A} viaggia fino alla cella."] },
      identikit: {
      ok: ["In tv un robot di scatoloni esce dalla banca: la testa è chiusa in una scatola e nessuno riconosce {A}.",
        "Il commissario annuncia che cercano un robot: il paese ride e nessuno riconosce {A}. ¦ Il sindaco propone un antivirus."],
      perde: ["In tv c'è il robot ladro: {A} piega le scatole e le mette tutte nel cassone del cartone."],
      ferito: ["Sul robot in tv si legge la marca della lavatrice: il negoziante ricorda che l'ha venduta a {A}. Si indaga."],
      male: ["In tv si vede l'etichetta di spedizione sulla schiena del robot, col nome di {A}: la polizia va ad arrestare."] } },
    "Tappeto Arrotolato Addosso": { blocco: {
      ok: ["Al blocco {A}, nel tappeto, si fa caricare su un furgone già controllato, che riparte subito.",
        "Al blocco, davanti a un negozio, c'è un tappeto in piedi: l'agente passa oltre e dentro c'è {A}."],
      perde: ["Due facchini prendono il tappeto per una consegna: {A} si srotola, scappa e lo lascia a loro."],
      ferito: ["Il tappeto si srotola davanti al blocco: {A} si rialza e corre via, ma l'agente ora ricorda quella faccia."],
      male: ["L'agente vede due piedi che spuntano, solletica una caviglia, il tappeto ride: {A} si ritrova in arresto."] },
      identikit: {
      ok: ["La telecamera mostra un tappeto persiano che cammina via dalla banca: nessuno riconosce {A}.",
        "In tv chiedono chi abbia visto due piedi e un tappeto: i piedi non dicono niente, nessuno riconosce {A}."],
      perde: ["Con quel disegno su tutti i canali, {A} porta il tappeto in discarica."],
      ferito: ["La lavanderia riconosce in tv il tappeto: sul tagliandino c'è il nome di {A}, e la polizia lo copia."],
      male: ["La zia riconosce in tv il tappeto che le manca dal salotto, fa il nome di {A} e scatta l'arresto."] } },
    "Costume da Pacco Regalo": { blocco: {
      ok: ["{A}, da pacco regalo, ha un biglietto «Non aprire fino a Natale»: l'agente rispetta e fa passare.",
        "Il fiocco dice «per il commissario»: l'agente non osa toccare e fa passare {A} con tanto di saluto."],
      perde: ["L'agente non resiste e tira il nastro: la scatola si apre tutta, {A} scappa e il costume resta a pezzi."],
      ferito: ["Il biglietto d'auguri cade al blocco: è firmato da {A}. Il pacco scappa, ma ora la polizia ha il nome. ¦ C'era pure scritto l'indirizzo."],
      male: ["L'agente scuote il pacco, sente fruscio di banconote, lo scarta davanti a tutti: la sorpresa è {A} in arresto."] },
      identikit: {
      ok: ["Il filmato mostra un enorme regalo col fiocco che esce dalla banca: nessuno riconosce {A}.",
        "La tv chiede chi ha mandato il pacco al direttore: la faccia non c'è e nessuno riconosce {A}."],
      perde: ["In tv c'è il pacco ladro: {A} strappa la carta, schiaccia la scatola e la butta."],
      ferito: ["La cartolaia riconosce in tv quella carta a paperelle e ricorda di averne venduti metri a {A}. Si indaga."],
      male: ["Sul fiocco inquadrato in tv c'è il cartellino «Da {A}»: la polizia ringrazia e porta le manette in regalo."] } },
    "Barba di Zucchero Filato": { blocco: {
      ok: ["{A} sfoggia una barba rosa di zucchero: l'agente pensa a un clown diretto alla sagra e fa passare.",
        "Un bambino in auto strilla perché vuole la barba di {A}: l'agente, stordito dal pianto, fa scorrere la fila."],
      perde: ["Arrivano le vespe: {A} si strappa la barba, la lancia via e passa nel fuggi fuggi degli agenti."],
      ferito: ["La barba si scioglie sotto il sole proprio al blocco: {A} scappa, ma l'agente ha visto il mento vero."],
      male: ["L'agente ha fame, stacca un pezzo di barba, poi un altro: sotto c'è la faccia ricercata. {A} va in questura."] },
      identikit: {
      ok: ["L'identikit in tv ha una barba rosa enorme: ma quella si è già sciolta e nessuno riconosce {A}.",
        "La gente telefona per segnalare tutti i nonni con la barba: nessuno riconosce {A}."],
      perde: ["In tv cercano la barba rosa: {A} se la mangia, fino all'ultimo filo."],
      ferito: ["Il venditore di zucchero filato ricorda in tv chi ha chiesto una barba da indossare: {A}. Ora indagano."],
      male: ["In tv la barba lascia scoperti gli occhi: la fornaia riconosce lo sguardo di {A} e arriva l'arresto."] } },
    "Dirigibile Silenzioso": { inseguimento: {
      ok: ["La volante cerca {A} in ogni strada, ma nessuno alza gli occhi verso il dirigibile che se ne va piano. ¦ Nemmeno un piccione.",
        "Il vento spinge il dirigibile oltre il fiume, dove non ci sono ponti: la volante si ferma e {A} saluta. ¦ Con calma, molta calma."],
      perde: ["Il vento porta il dirigibile contro un campanile e lo sgonfia: {A} scende per le scale e lo lascia lì."],
      ferito: ["Sul dirigibile in fuga c'è ancora la scritta «Auguri {A}»: gli agenti leggono il nome e se lo segnano."],
      male: ["Il dirigibile va così piano che la volante lo segue passeggiando e all'atterraggio arresta {A}. ¦ Si sono portati i panini."] } },
    "Auto coi Vetri Neri": { inseguimento: {
      ok: ["La volante insegue {A}, poi si trova davanti tre auto identiche coi vetri neri e segue quella sbagliata.",
        "La volante ferma l'auto coi vetri neri e al volante trova un cane di peluche: {A} è già a piedi da un pezzo."],
      perde: ["La volante riconosce la targa: {A} molla l'auto coi vetri neri in un parcheggio e scappa tra la gente."],
      ferito: ["Al casello {A} abbassa il finestrino nero per pagare e la telecamera fotografa la faccia. ¦ Peccato."],
      male: ["Dai vetri neri {A} non legge il cartello ed entra nel cortile della questura: arresto servito."] } },
    "Barca a Vela da Regata": { inseguimento: {
      ok: ["{A} si infila in una regata: tra cento vele bianche la motovedetta non sa più quale seguire.",
        "Con una folata la barca a vela passa tra gli scogli bassi dove la motovedetta non entra: {A} se ne va."],
      perde: ["Il vento cala di colpo: {A} molla la barca a vela e raggiunge la riva col canotto, prima della polizia."],
      ferito: ["La barca di {A} vince la regata per sbaglio: la foto con la coppa arriva dritta in commissariato."],
      male: ["Il vento si ferma in mezzo al golfo: la motovedetta si accosta con calma e porta {A} in questura."] } },
    "Motovedetta Veloce": { inseguimento: {
      ok: ["La volante frena sul molo col suo faro inutile: la motovedetta di {A} è già una scia bianca all'orizzonte.",
        "Fuori dal porto {A} spegne il faro e lancia la motovedetta nel buio: la polizia non sa da che parte cercare."],
      perde: ["La motovedetta finisce la benzina vicino a una spiaggia: {A} la lascia lì e si mescola ai bagnanti."],
      ferito: ["Uscendo dal porto a tutta velocità la motovedetta inzuppa il capitano del porto, che si ricorda bene di {A}."],
      male: ["Il faro della guardia costiera inquadra la motovedetta senza benzina: {A} passa la notte in guardina."] } },
    "Elicottero del Telegiornale": { inseguimento: {
      ok: ["La polizia vede l'elicottero del telegiornale, pensa che stia riprendendo l'inseguimento e lascia andare {A}.",
        "Dall'elicottero {A} annuncia in diretta un ladro visto allo stadio: tutte le volanti corrono là. ¦ Ascolti record."],
      perde: ["La vera redazione rivuole l'elicottero: {A} atterra dietro un capannone, lo lascia lì e se ne va."],
      ferito: ["La telecamera dell'elicottero resta accesa: al telegiornale va in onda {A} che conta le mazzette."],
      male: ["Il pilota deve tornare allo studio per la diretta delle otto: sul tetto la polizia arresta {A} in diretta."] } },
    "Auto col Fumo dallo Scarico": { inseguimento: {
      ok: ["L'auto di {A} sbuffa una nuvola così nera che la volante frena, e quando si dirada la strada è vuota.",
        "La volante sta dietro, poi il fumo dello scarico le riempie l'abitacolo: si ferma a tossire e {A} svolta."],
      perde: ["Il fumo ora entra anche dentro e non si vede più niente: {A} abbandona l'auto e scappa a piedi."],
      ferito: ["La volante perde l'auto nel fumo, ma la scia nera porta fino al meccanico, che dà il nome di {A}."],
      male: ["Il fumo riempie l'auto e {A} accosta per respirare: la volante si ferma accanto e scatta l'arresto."] } },
    "Autocisterna del Latte": { inseguimento: {
      ok: ["La volante cerca un'auto veloce e supera l'autocisterna del latte: nessuno immagina che dentro ci sia {A}.",
        "L'autocisterna si ferma tra le mucche: la volante pensa al solito giro del latte e lascia stare {A}."],
      perde: ["L'autocisterna si incastra nel cortile di una latteria: {A} la lascia lì e scavalca il recinto."],
      ferito: ["L'autocisterna vuota perde le ultime gocce di latte: la scia porta al garage affittato da {A}."],
      male: ["Un agente bussa sull'autocisterna per chiedere un po' di latte, sente starnutire, apre e arresta {A}."] } },
    "Bisarca Carica d'Auto": { inseguimento: {
      ok: ["La volante supera la bisarca senza guardare in alto: {A} viaggia nell'ultima auto del piano di sopra.",
        "Gli agenti controllano nove delle dieci auto sulla bisarca, poi hanno fame: {A} è nella decima. ¦ Grazie, pranzo."],
      perde: ["La bisarca si pianta sotto un ponte troppo basso: {A} la abbandona lì e scappa per i campi."],
      ferito: ["La bisarca urta il cartello di un ponte basso: una foto del danno mostra bene {A} al volante."],
      male: ["Sulla bisarca l'allarme di un'auto comincia a suonare: è quella con dentro {A}, che scende in manette."] } },
    "Metropolitana Senza Conducente": { inseguimento: {
      ok: ["Gli agenti corrono giù per le scale, ma le porte della metro si chiudono in faccia a loro: {A} parte.",
        "La metro senza conducente parte in orario al secondo: la volante, ferma nel traffico, non arriva mai a {A}."],
      perde: ["La polizia fa bloccare la linea: {A} scende in galleria, lascia la metro e risale da un tombino."],
      ferito: ["La metro porta via {A}, ma le telecamere di ogni vagone registrano la faccia da tre lati."],
      male: ["La centrale comanda la metro a distanza e la fa tornare indietro: sulla banchina la polizia arresta {A}."] } },
    "Moto d'Acqua": { inseguimento: {
      ok: ["La moto d'acqua si infila sotto un ponte basso: la barca della polizia non ci passa e {A} se ne va.",
        "Saltando le onde {A} supera il frangiflutti con la moto d'acqua: la volante sul lungomare resta a guardare."],
      perde: ["La moto d'acqua resta senza benzina al largo: {A} la abbandona e torna a riva a nuoto."],
      ferito: ["La moto d'acqua sfreccia accanto a un pedalò: la famiglia bagnata fotografa {A} e va dagli agenti."],
      male: ["Un'onda butta giù {A} dalla moto d'acqua: la polizia ripesca, offre l'asciugamano e poi arresta. ¦ Bagno compreso."] } },
    "Carro Funebre con le Tendine": { inseguimento: {
      ok: ["La volante vede passare il carro funebre, gli agenti si tolgono il cappello e {A} sfila davanti a loro. ¦ Uno si è pure commosso.",
        "Dietro al carro funebre si accoda un vero corteo: la sirena non osa suonare e {A} si allontana piano. ¦ Commozione generale."],
      perde: ["Il carro funebre arriva per sbaglio davanti alla famiglia che lo aspetta: {A} lo lascia lì e se ne va."],
      ferito: ["Un parente scosta le tendine del carro per un ultimo saluto, vede {A} tra le banconote e chiama la polizia."],
      male: ["Il carro funebre corre a centodieci: la polizia capisce che nessun funerale ha fretta e arresta {A}."] } },
    "Furgone della TV": { inseguimento: {
      ok: ["Gli agenti vedono l'antenna sul tetto, pensano alle riprese e si mettono in posa: {A} passa salutando. ¦ La polizia ha anche sorriso.",
        "Davanti allo stadio ci sono dieci furgoni della TV uguali: la volante non sa in quale cercare {A}."],
      perde: ["L'antenna del furgone si impiglia nei fili del tram: {A} lo lascia appeso lì e se ne va a piedi."],
      ferito: ["La diretta del furgone parte per sbaglio: per dieci secondi tutta la città vede {A} al volante. ¦ Ascolti altissimi."],
      male: ["La diretta parte da sola e inquadra la via dove si trova {A}: la polizia arresta prima della pubblicità."] } },
    "Tuta Alare": { inseguimento: {
      ok: ["La volante frena sotto il palazzo, ma {A} è già un puntino che plana oltre il fiume con la tuta alare.",
        "Con la tuta alare {A} plana fino a un lenzuolo steso, si cambia in cortile ed esce da un altro portone. ¦ Il lenzuolo ringrazia."],
      perde: ["La tuta alare finisce su un filo da bucato e si strappa: {A} la lascia appesa e scappa in ciabatte altrui. ¦ Di due misure più grandi."],
      ferito: ["Planando sopra un matrimonio con la tuta alare, {A} finisce in tutte le foto degli invitati. ¦ Pure in quella di gruppo."],
      male: ["Dalla tuta alare non si sceglie dove atterrare: {A} plana nel cortile della caserma e ci resta, in arresto. ¦ Atterraggio preciso, purtroppo."] } },
    "Volo di Linea col Biglietto Vero": { inseguimento: {
      ok: ["La volante arriva in aeroporto, ma {A} è già al posto 14C: il portellone si chiude e l'aereo parte. ¦ Ha pure chiesto il posto finestrino.",
        "Gli agenti cercano chi scappa di corsa: {A} fa la coda all'imbarco sbadigliando e nessuno ci fa caso."],
      perde: ["Il volo ha tre ore di ritardo e la polizia sta arrivando: {A} butta il biglietto ed esce dalle cucine."],
      ferito: ["Il vicino di posto, un chiacchierone, si fa dire nome e città e li racconta agli agenti: ora cercano {A}. ¦ Mai raccontarsi in volo."],
      male: ["Il volo parte in ritardo: la polizia sale a bordo e porta giù {A} in manette. ¦ Senza rimborso."] } },
    "Zip Line tra i Palazzi": { inseguimento: {
      ok: ["Gli agenti salgono di corsa sei piani, ma con la carrucola {A} è già sul palazzo di fronte. ¦ Loro avevano l'ascensore rotto.",
        "Tre secondi sul cavo e {A} è oltre la strada, mentre la volante deve farsi tutto il giro dei sensi unici."],
      perde: ["La carrucola si blocca a metà tra due tetti: {A} scende da un balcone e lascia la zip line a penzolare."],
      ferito: ["Sul cavo {A} perde una scarpa, che cade sul cofano della volante: dentro c'è il nome, scritto dalla mamma."],
      male: ["La carrucola si inchioda a metà strada: i pompieri fanno scendere {A} dritto in braccio alla polizia. ¦ Consegna in mano, senza mancia."] } },
    "Paracadute dal Tetto": { inseguimento: {
      ok: ["La polizia circonda l'ingresso del palazzo, mentre {A} scende piano sul retro col paracadute e se ne va.",
        "Col paracadute {A} atterra nel mezzo di una sagra, lo stende come tovaglia e si siede a mangiare. ¦ Ottime salsicce."],
      perde: ["Il paracadute si impiglia in un albero: {A} si sgancia, lo lascia tra i rami e corre via. ¦ L'albero non ha intenzione di ridarlo."],
      ferito: ["Il paracadute porta via un pezzo dell'insegna di un fotografo, che esce e scatta un ritratto a {A}. ¦ In omaggio anche la cornice."],
      male: ["Il paracadute si aggancia all'insegna della questura: gli agenti escono, tirano giù {A} e arrestano."] } },
    "Aliscafo": { inseguimento: {
      ok: ["La volante arriva sul molo, ma l'aliscafo è appena partito a tutta velocità: {A} è tra i passeggeri.",
        "Col mare mosso la barca della polizia resta in porto, mentre l'aliscafo di linea porta {A} sull'isola."],
      perde: ["Il mare è grosso e l'aliscafo non parte: {A} molla il posto e scappa dietro la biglietteria."],
      ferito: ["Per prendere l'aliscafo {A} paga con la tessera: la bigliettaia consegna agli agenti nome e cognome. ¦ Con tanto di scontrino."],
      male: ["Per il mare mosso l'aliscafo torna in porto e consegna {A} agli agenti che aspettano sul molo."] } },
    "Furgone degli Arancini": { inseguimento: {
      ok: ["{A} apre lo sportello del furgone, si forma subito la coda in mezzo alla strada e la volante resta bloccata.",
        "I poliziotti affiancano il furgone, sentono il profumo, accostano per due arancini e {A} tira dritto. ¦ Uno al ragù, uno al burro."],
      perde: ["Una pentola d'olio si rovescia nel motore: il furgone si ferma e {A} scappa a piedi col bottino nel sacchetto."],
      ferito: ["{A} semina la volante, ma per strada cade una cassetta di arancini col nome sulla carta: la polizia indaga."],
      male: ["La coda di affamati blocca il furgone: {A} non può ripartire e la polizia arriva con calma ad arrestare."] } },
    "Moto col Sidecar": { inseguimento: {
      ok: ["{A} curva a sinistra in un viottolo largo quanto la moto col sidecar: la volante si ferma all'imbocco.",
        "Col casco, il sacco del bottino sembra un passeggero: la volante cerca un ladro solo e lascia andare {A}."],
      perde: ["Il sidecar si sgancia e la moto resta senza benzina: {A} prende il bottino in braccio e scappa nei campi."],
      ferito: ["La moto di {A} semina la volante, ma in curva si apre il sacco: l'agente vede volare le banconote."],
      male: ["Il sidecar col bottino si stacca e rotola in questura: {A} lo insegue fin dentro e scatta l'arresto."] } },
    "Camper a Noleggio": { inseguimento: {
      ok: ["{A} infila il camper in un campeggio, tira fuori le sedie: la volante passa tra cento camper uguali.",
        "La volante affianca il camper, vede {A} stendere i calzini dal finestrino, pensa alle ferie e si allontana."],
      perde: ["Il camper resta incastrato sotto un ponte basso: {A} salta giù, scappa e saluta pure il deposito."],
      ferito: ["Il camper semina la volante, ma perde per strada il contratto del noleggio col nome di {A}. Ora indagano."],
      male: ["In salita il camper va a passo d'uomo: la volante lo supera, gli taglia la strada e arresta {A}."] } },
    "Pulmino della Scuola": { inseguimento: {
      ok: ["{A} fa uscire il cartello STOP dal fianco del pulmino: la volante deve fermarsi e il pulmino sparisce.",
        "La volante vede un pulmino della scuola, pensa che la rapina non sia roba da bambini e supera {A}."],
      perde: ["Un vigile ferma il pulmino perché è fuori orario: {A} scende dal retro col sacco e si perde nel mercato."],
      ferito: ["{A} semina la volante, ma sul sedile dimentica un quaderno con nome e cognome. Ora si indaga."],
      male: ["Trenta genitori furiosi per il ritardo circondano il pulmino: arriva la polizia e arresta {A}."] } },
    "Decappottabile Gialla": { inseguimento: {
      ok: ["Il vento fa volare banconote dalla decappottabile: il traffico si ferma a raccoglierle e {A} se ne va.",
        "{A} chiude la capote in un vicolo, ci butta sopra un telo grigio e la volante passa cercando il giallo."],
      perde: ["La capote si gonfia come una vela e si strappa: {A} lascia l'auto gialla in mezzo alla piazza e scappa."],
      ferito: ["La decappottabile semina la volante, ma mezza città fotografa il bolide giallo e chi guida: si cerca {A}."],
      male: ["{A} prova a confondere l'auto giallo canarino tra quelle grigie: la volante la trova subito. Arresto."] } },
    "Muletto del Magazzino": { inseguimento: {
      ok: ["{A} col muletto posa un bancale di traverso nel vicolo: la volante si ferma e il muletto se ne va piano.",
        "La volante cerca un'auto in fuga e supera un muletto da lavoro che fa bip bip: a bordo c'è {A}."],
      perde: ["La batteria del muletto finisce in mezzo alla strada: {A} scende, prende il sacco e scappa tra i capannoni."],
      ferito: ["Il muletto lascia indietro la volante, ma {A} scorda sul sedile il cartellino del magazzino: ora indagano."],
      male: ["Il muletto fa bip in retromarcia sotto la finestra del commissariato: escono tutti e {A} finisce dentro."] } },
    "Auto in Riserva": { inseguimento: {
      ok: ["La benzina finisce in cima alla discesa: {A} molla il freno, scende in silenzio e la volante perde la traccia.",
        "La spia è accesa: {A} entra nel distributore self, spegne le luci e la volante sfreccia oltre."],
      perde: ["L'auto dà l'ultimo colpo di tosse e muore: {A} la lascia sul ciglio e scappa per i campi col bottino."],
      ferito: ["{A} semina la volante, poi paga il pieno con la carta a suo nome: la polizia trova lo scontrino e indaga. ¦ Con tanto di raccolta punti."],
      male: ["La spia rossa non scherzava: l'auto si spegne davanti alla volante e {A} passa dal volante alle manette."] } },
    "Mongolfiera Colorata": { inseguimento: {
      ok: ["La mongolfiera sale sopra il raduno: tra cinquanta palloni colorati la volante perde di vista {A}. ¦ Vince pure il premio per il più bello.",
        "Il vento porta la mongolfiera di là dal fiume, la volante resta sulla riva e {A} scende in un campo."],
      perde: ["La mongolfiera si sgonfia su un ciliegio: {A} scende dai rami col bottino e la abbandona lì."],
      ferito: ["La mongolfiera sfugge alla volante, ma un fotografo fa un primo piano a {A} nel cesto: ora indagano."],
      male: ["Il vento gira e riporta la mongolfiera nel cortile della questura: {A} atterra tra gli agenti, in arresto."] } },
    "Furgone del Fioraio": { inseguimento: {
      ok: ["{A} si ferma a un matrimonio e scarica mazzi: la volante vede il fioraio al lavoro e tira dritto.",
        "La volante apre il portellone, trova solo una giungla di gigli, starnutisce e lascia andare {A}."],
      perde: ["Il furgone finisce in panne in mezzo al corteo nuziale: {A} scappa col sacco tra gli invitati e lo lascia lì."],
      ferito: ["Il furgone semina la volante, ma lascia una scia di petali e una bolla di consegna firmata da {A}."],
      male: ["La sposa aspetta i fiori da un'ora e blocca il furgone di {A}: la volante arriva e arresta."] } },
    "Slitta coi Cani": { inseguimento: {
      ok: ["I cani corrono nel bosco innevato: la volante sbanda al primo tornante e {A} si dilegua tra gli abeti.",
        "La volante ha le gomme lisce, i cani no: {A} sale sul passo innevato e la sirena resta a valle."],
      perde: ["I cani fiutano una salsiccia e scappano dietro al macellaio: {A} resta senza slitta e prosegue a piedi."],
      ferito: ["La slitta semina la volante, ma sulla neve restano i solchi fino al canile dove {A} l'ha presa. Si indaga."],
      male: ["I cani sentono la salsiccia del commissario e corrono da lui con tutta la slitta: {A} è in arresto."] } },
    "Autobus a Due Piani": { inseguimento: {
      ok: ["La volante cerca chi scappa, non chi fotografa monumenti: {A} passa al piano di sopra coi turisti. ¦ Ha pure comprato una calamita.",
        "La guida commenta in otto lingue la volante che insegue a vuoto, mentre {A} applaude dal piano di sopra."],
      perde: ["L'autobus resta incastrato sotto un ponte basso: {A} scende coi turisti e lo abbandona lì."],
      ferito: ["Un turista al piano di sopra filma tutto il viaggio e il video, con {A} in primo piano, arriva al commissario."],
      male: ["La guida chiede al microfono un applauso per chi ha il sacco di soldi: la polizia arresta {A} tra i battimani. ¦ Applausi in otto lingue."] } },
    "Bici Elettrica": { inseguimento: {
      ok: ["{A} si butta contromano in un vicolo con la bici elettrica: la volante non ci può entrare e rinuncia.",
        "Sulla salita gli agenti scesi a piedi boccheggiano, mentre {A} va su senza fatica con la bici elettrica. ¦ Uno chiede un passaggio."],
      perde: ["La batteria muore in mezzo alla salita: {A} molla la bici elettrica contro un muro e corre via."],
      ferito: ["Per ricaricare la bici {A} usa la presa di un bar: il barista si ricorda la faccia e la racconta agli agenti. ¦ Ha pure ordinato un cappuccino."],
      male: ["La batteria si spegne a due metri dalla volante: l'agente arresta {A} senza neanche correre."] } },
    "Auto Prestata dal Vicino": { inseguimento: {
      ok: ["La volante guarda dentro l'auto, vede seggiolino e adesivi di famiglia e lascia passare {A}. ¦ Ha fatto ciao anche l'agente.",
        "La polizia cerca un bolide e non guarda nemmeno l'utilitaria del vicino, con dentro {A} e il seggiolino."],
      perde: ["Il vicino chiama disperato rivolendo l'auto col pieno: {A} la lascia sotto casa sua e prosegue a piedi. ¦ Senza fare benzina."],
      ferito: ["Il vicino vede la sua auto inseguita in TV e dice agli agenti a chi l'aveva prestata: a {A}."],
      male: ["Il vicino, rimasto a piedi, denuncia il furto: la polizia suona a casa di {A} e scatta l'arresto."] } },
    "Vaporetto": { inseguimento: {
      ok: ["La sirena della volante urla sulla riva, ma l'acqua è in mezzo: {A} se ne va col vaporetto, piano piano.",
        "Sul vaporetto pieno zeppo {A} è una testa tra cento: gli agenti alla fermata non sanno chi far scendere."],
      perde: ["Gli agenti aspettano alla fermata: {A} salta su un pontile prima dell'arrivo e lascia il vaporetto."],
      ferito: ["Il vaporetto va così lento che un agente dalla riva fa in tempo a fare uno schizzo del viso di {A}. ¦ Un capolavoro."],
      male: ["Il vaporetto si ferma a ogni pontile: la polizia va avanti a piedi, sale alla quinta fermata e arresta {A}. ¦ Ha pure timbrato il biglietto."] } },
    "Furgone del Pescivendolo": { inseguimento: {
      ok: ["La volante ferma il furgone del pesce, l'agente apre, annusa e richiude subito: {A} è dietro il ghiaccio. ¦ Indagine durata un secondo.",
        "Al mercato ci sono venti furgoni del pesce identici: la polizia, stordita dalla puzza, perde quello di {A}."],
      perde: ["Tutti i gatti del porto saltano sul furgone e non lo mollano: {A} lo lascia a loro e scappa a piedi. ¦ Sono in quaranta."],
      ferito: ["Il ghiaccio che cola lascia una scia che porta al banco del pescivendolo, che fa il nome di {A}."],
      male: ["Un gatto si mette a miagolare sul retro del furgone: l'agente apre per farlo uscire e arresta {A}."] } },
    "Betoniera": { inseguimento: {
      ok: ["La betoniera di {A} si mette in mezzo alla strada stretta: la volante non passa e può solo suonare. ¦ Suona da un quarto d'ora.",
        "{A} entra con la betoniera in un cantiere pieno di betoniere: la volante non sa più quale inseguire."],
      perde: ["Il tamburo smette di girare e il cemento fa presa: {A} lascia la betoniera diventata un sasso e corre via. ¦ Ora è un monumento."],
      ferito: ["La betoniera perde cemento, {A} scende e ci mette i piedi: gli agenti fanno il calco delle scarpe."],
      male: ["La betoniera va a passo d'uomo: un agente sale sul predellino, suona il fischietto e arresta {A}. ¦ È salito senza nemmeno sudare."] } },
    "Struzzo": { inseguimento: {
      ok: ["Lo struzzo taglia per i campi a tutta velocità con {A} in groppa: la volante resta indietro.",
        "Lo struzzo infila la testa in un vaso dentro un cortile: {A} si ferma con lui e la volante passa oltre."],
      perde: ["Seminata la volante, lo struzzo vede l'aperta campagna e se ne va per conto suo: {A} torna a piedi."],
      ferito: ["Lo struzzo scappa dalla volante attraverso un matrimonio: nel filmino degli sposi c'è {A} in groppa."],
      male: ["Inseguito dalla volante, lo struzzo decide di correre dritto nel cortile della questura: {A} finisce dentro."] } },
    "Cavallo a Dondolo": { inseguimento: {
      ok: ["La discesa è ripida e il cavallo a dondolo ci scivola come una slitta: {A} lascia la volante nel traffico.",
        "{A} dondola sul cavallo nella vetrina dei giocattoli: sembra una pubblicità e la volante passa."],
      perde: ["Il cavallo a dondolo parte giù per le scale, finisce in una fontana e galleggia via: {A} scappa a piedi."],
      ferito: ["La volante passa oltre, ma un bambino fotografa {A} che dondola sul cavallo: la foto gira in paese."],
      male: ["Per quanto {A} spinga, il cavallo di legno non avanza di un passo: è l'arresto più facile dell'anno."] } },
    "Palla Salterina Gigante": { inseguimento: {
      ok: ["Boing dopo boing, la palla salterina porta {A} oltre muretti e giardini: la volante deve fare il giro.",
        "La palla salterina rimbalza dentro un cortile pieno di palloncini: la volante non trova più {A}."],
      perde: ["Saltando su un cancello appuntito la palla salterina si buca e si affloscia: {A} scappa di corsa."],
      ferito: ["La palla salterina rimbalza fino al secondo piano: la signora affacciata riconoscerà di sicuro {A}."],
      male: ["La palla salterina non si può sterzare: rimbalzo dopo rimbalzo, {A} atterra dentro la volante aperta."] } },
    "Tavola da Surf": { inseguimento: {
      ok: ["Arriva un'onda perfetta: {A} ci sale con la tavola e la volante resta sulla spiaggia a guardare.",
        "In aeroporto {A} salta con la tavola sul nastro dei bagagli, esce dall'altra parte e semina la volante."],
      perde: ["La volante arriva al molo e {A} scappa a nuoto, mentre un'onda si porta via la tavola da surf."],
      ferito: ["{A} surfa giù per la scalinata e semina la volante, ma sulla tavola c'è il nome e un turista lo legge."],
      male: ["Il mare è piatto come un tavolo: {A} rema fino a riva, dove la polizia aspetta con le manette. ¦ E un asciugamano."] } },
    "Sci Senza Neve": { inseguimento: {
      ok: ["Con gli sci sull'erba bagnata {A} fila giù per il pendio dove la volante non può entrare.",
        "Gli sci scendono per le scalinate del centro tra le scintille: la volante frena in cima e {A} va."],
      perde: ["Un bastone si incastra in un tombino e gli sci si sfilano: restano lì, mentre {A} scappa in calzini."],
      ferito: ["Le scintille degli sci sull'asfalto fanno voltare tutta la piazza: un passante fotografa {A}."],
      male: ["In salita gli sci non vanno: {A} li incrocia e resta lì, mentre la polizia arriva a passo d'uomo e arresta."] } },
    "Carrello dei Bagagli": { inseguimento: {
      ok: ["In stazione {A} spinge il carrello tra cento carrelli uguali: i poliziotti non sanno quale inseguire.",
        "La ruota storta tira a sinistra e il carrello di {A} svolta in un vicolo un attimo prima della volante."],
      perde: ["La volante è vicina: {A} molla il carrello dei bagagli e salta sul tram. ¦ Addio anche alla monetina."],
      ferito: ["Per sbloccare il carrello {A} ha usato il portachiavi con l'indirizzo, e l'ha lasciato lì in vista."],
      male: ["La ruota storta fa girare il carrello in tondo fino davanti alla volante: {A} finisce dritto in questura."] } },
    "Scopa da Strega": { inseguimento: {
      ok: ["La volante arriva a sirene spiegate: {A} si mette a spazzare il marciapiede con la scopa e la fa passare.",
        "Rincorsa ridicola, scopa tra le gambe e {A} si infila in un corteo di maschere: la volante perde la strada."],
      perde: ["{A} tenta il decollo dalla scalinata, la scopa si spezza in due e finisce nel cassonetto. Si va a piedi."],
      ferito: ["{A} spazza il marciapiede così male, mentre passa la volante, che una vecchietta si ricorda il viso."],
      male: ["{A} prova a decollare con la scopa davanti agli agenti: la rincorsa finisce in braccio a uno di loro."] } },
    "Sedia a Dondolo": { inseguimento: {
      ok: ["La volante frena davanti a una veranda: {A} dondola con la coperta sulle ginocchia e gli agenti ripartono.",
        "La sedia a dondolo scivola fino a un gruppo di pensionati in veranda: la polizia non cerca {A} lì."],
      perde: ["La volante torna indietro: {A} balza dalla sedia a dondolo e scappa, lasciandola sulla veranda."],
      ferito: ["La volante passa, ma la padrona di casa trova {A} sulla sua sedia a dondolo e lo racconta a tutti."],
      male: ["{A} si mette a dondolare in mezzo al marciapiede: gli agenti riconoscono il sacco sotto la coperta. Arresto."] } },
    "Bici Senza Sella": { inseguimento: {
      ok: ["Pedalando in piedi come in volata, {A} si infila nel mercato e la volante resta tra le cassette.",
        "Senza sella non ci si può riposare: {A} pedala in piedi come una furia e la volante non tiene il passo."],
      perde: ["La catena salta proprio al bivio: {A} molla la bici senza sella in un fosso e scappa per i campi."],
      ferito: ["La volante perde {A} nei vicoli, ma un passante non scorda chi pedalava in piedi su una bici senza sella."],
      male: ["{A} per abitudine si siede, ma la sella non c'è: l'urlo richiama gli agenti e scatta l'arresto."] } },
    "Pattini da Ghiaccio": { inseguimento: {
      ok: ["La volante si ferma al bordo della pista: {A} vola sul ghiaccio ed esce dalla parte opposta.",
        "Coi pattini sull'asfalto {A} cammina come le papere del parco, in mezzo a loro: la volante passa oltre."],
      perde: ["Sul ghiaccio va benissimo, sull'asfalto no: {A} sfila i pattini e li abbandona per correre in calzini."],
      ferito: ["{A} semina la volante sulla pista, ma nella foto ricordo dei pattinatori c'è il viso in primo piano."],
      male: ["Sull'asfalto {A} avanza a passettini sulle lame: gli agenti raggiungono a piedi e mettono le manette."] } },
    "Canotto a Paperella": { inseguimento: {
      ok: ["{A} rema con le mani tra le paperelle gonfiabili del lido: dalla riva i poliziotti non distinguono quale.",
        "La corrente del fiume spinge la paperella sotto il ponte: la volante gira a vuoto e {A} va."],
      perde: ["La paperella sbatte su un ramo, fa pssss e si sgonfia: {A} nuota a riva e la abbandona lì."],
      ferito: ["Il canotto giallo si vede a un chilometro: un bagnante fotografa {A} che rema con le mani."],
      male: ["La paperella si sgonfia in mezzo al lago e {A} annaspa fino al motoscafo della polizia: si va in questura."] } },
    "Scala Mobile al Contrario": { inseguimento: {
      ok: ["{A} scappa contromano sulla scala mobile: l'agente cerca un'altra scala e intanto perde le tracce.",
        "{A} corre contromano e resta sempre a metà scala: l'agente pensa a una pubblicità e passa oltre."],
      perde: ["La scala mobile si blocca di colpo e viene chiusa per guasto: {A} la lascia e scappa dall'uscita."],
      ferito: ["{A} corre sul posto sulla scala mobile: l'agente non arriva, ma la telecamera del negozio riprende il viso."],
      male: ["{A} corre a perdifiato sulla scala al contrario e resta lì: l'agente aspetta comodo in fondo e arresta."] } },
    "Mucca": { inseguimento: {
      ok: ["Con la polizia dietro, {A} attraversa il paese in groppa alla mucca: nessuno ferma una mucca.",
        "La volante passa e la mucca si infila in una mandria col suo campanaccio: di {A} nessuna traccia."],
      perde: ["La mucca trova un prato fresco e si ferma a brucare, irremovibile: {A} la saluta e scappa a piedi."],
      ferito: ["La mucca muggisce davanti alla volante: il contadino accorre e guarda bene in faccia {A}."],
      male: ["La mucca si ferma in mezzo alla strada a ruminare: gli agenti aspettano con calma e arrestano {A}."] } },
    "Funicolare Ferma": { inseguimento: {
      ok: ["La funicolare parte all'improvviso, proprio mentre la volante arriva in basso: {A} è già in cima.",
        "Gli agenti vedono la funicolare ferma e passano oltre: {A} ci si accuccia dentro e poi se ne va."],
      perde: ["La funicolare si blocca a metà e la chiudono per riparazioni: {A} scende a piedi e non torna più."],
      ferito: ["La funicolare parte, ma il bigliettaio si ricorda bene il viso di {A} che pagava con banconote nuove."],
      male: ["{A} aspetta la funicolare che non parte, e al posto del vagone arrivano gli agenti: si va in questura."] } },
    "Auto Telecomandata": { inseguimento: {
      ok: ["{A} lancia giù per la strada l'auto telecomandata col sacco finto: la volante insegue quella.",
        "L'auto telecomandata sfreccia tra i tavolini e gli agenti le corrono dietro: {A} se ne va con calma."],
      perde: ["L'auto telecomandata si infila sotto un camion che parte: {A} resta col telecomando e scappa a piedi."],
      ferito: ["Le pile finiscono: l'auto si ferma davanti alla volante e sopra c'è scritto col pennarello il nome di {A}."],
      male: ["L'auto telecomandata fa il giro e torna ai piedi di {A}, con la volante dietro: si va in questura."] } },
    "Tappeto Volante Finto": { inseguimento: {
      ok: ["Sul pavimento lucido del centro commerciale il tappeto finto scivola come una slitta: {A} semina l'agente.",
        "Al mercato {A} si siede sul tappeto finto accanto a un venditore di tappeti: la volante passa oltre."],
      perde: ["Le frange si incastrano nella porta girevole e il tappeto si disfa tutto: {A} scappa a gambe levate."],
      ferito: ["Il tappeto non vola, scivola: {A} passa davanti a una coppia di turisti che scatta una foto."],
      male: ["{A} si siede sul tappeto e dice «vola!»: non si muove, e la volante offre un passaggio in questura."] } },
    "Tacchi Alti": { inseguimento: {
      ok: ["Con i tacchi alti e un bel passo da signora, {A} passa accanto alla volante: nessuno sospetta niente.",
        "La polizia cerca qualcuno che corre: {A} cammina elegante sui tacchi, tic tac, fino a casa."],
      perde: ["Un tacco si incastra nel tombino e si stacca: {A} butta le scarpe e scappa a piedi nudi."],
      ferito: ["Il tic tac dei tacchi nel vicolo richiama un vicino alla finestra, che vede {A} in faccia."],
      male: ["Sui sampietrini coi tacchi {A} fa tre passi e traballa: l'agente arriva camminando e scatta l'arresto."] } },
    "Villa sul Lago": { perquisizione: {
      ok: ["La polizia suona al cancello, il giardiniere giura che in villa non c'è nessuno e {A} continua il pisolino. ¦ Il giardiniere vuole la mancia.",
        "La polizia entra dal viale, ma dietro le siepi altissime non vede {A} che legge sul pontile."],
      perde: ["Gli agenti suonano alla villa sul lago: {A} scappa col motoscafo e la casa ormai è sotto sorveglianza."],
      ferito: ["Il giardiniere, interrogato al cancello della villa, dice che {A} paga sempre in contanti nuovi di zecca."],
      male: ["La polizia chiede le chiavi al giardiniere, che apre volentieri: trovano {A} in vasca da bagno e l'arrestano. ¦ Con la paperella."] },
      retata: {
      ok: ["Le torce girano sul cancello chiuso della villa: i cani annusano il giardiniere e il suo concime, non {A}.",
        "Nel blitz notturno {A} spegne le luci e scivola in barca in mezzo al lago: le torce non arrivano fin lì."],
      perde: ["Coi cani nel giardino della villa, {A} fugge in motoscafo e lascia il rifugio alla polizia per sempre."],
      ferito: ["La telecamera del cancello registra anche di notte: la polizia ora ha il viso di {A} in fuga sul lago."],
      male: ["{A} corre al motoscafo nel buio, ma è già pieno di agenti: la notte si chiude in questura. ¦ Senza pigiama."] } },
    "Casa Galleggiante sui Canali": { perquisizione: {
      ok: ["La polizia va al molo e trova solo un'anatra: {A} ha già spostato la casa galleggiante tre ponti più in là. ¦ L'anatra non parla.",
        "Gli agenti controllano tutte le barche del canale, ma la casa di {A} odora di muffa e passano oltre. ¦ Che aria."],
      perde: ["La casa galleggiante imbarca acqua e l'agente chiama i soccorsi: {A} sgattaiola via e la lascia lì."],
      ferito: ["Le anatre che {A} nutre ogni mattina seguono la casa ovunque: gli agenti si segnano il percorso. ¦ Mai dare da mangiare alle spie."],
      male: ["Sul palo dell'ormeggio c'è una targhetta col nome: la polizia segue la corda, trova la casa e arresta {A}."] },
      retata: {
      ok: ["Di notte {A} molla l'ormeggio: quando arrivano le torce la casa galleggiante è già dietro la curva del canale.",
        "I cani poliziotto arrivano sul canale, si fermano davanti all'acqua e abbaiano alle anatre: {A} dorme."],
      perde: ["Le torce illuminano la casa sul canale: {A} salta sull'argine e l'abbandona alla polizia."],
      ferito: ["Spostando la casa nel buio {A} urta una barca: il padrone sveglio annota il nome scritto sulla prua."],
      male: ["La casa galleggiante si incastra sotto un ponte basso: gli agenti salgono con le torce e portano via {A}."] } },
    "Torre dell'Orologio": { perquisizione: {
      ok: ["Gli agenti salgono le scale della torre, ma nessuno pensa di guardare dietro il quadrante, dove si trova {A}.",
        "Gli agenti interrogano il custode, ma dodici rintocchi li assordano: se ne vanno e {A} resta lassù."],
      perde: ["L'orologio si ferma perché {A} dorme tra gli ingranaggi: arriva gente a ripararlo e la torre va lasciata."],
      ferito: ["Dietro il quadrante {A} si appoggia alle lancette, l'orologio impazzisce e un vigile guarda su e annota. ¦ Il sindaco vuole spiegazioni."],
      male: ["I piccioni volano via tutti insieme dal quadrante: un agente guarda, sale e arresta {A} tra gli ingranaggi."] },
      retata: {
      ok: ["Il cane poliziotto arriva ai piedi della torre, trova mille piccioni e si distrae: {A} dorme lassù. ¦ Cane contro mille piccioni: pareggio.",
        "Le torce frugano la piazza mentre {A}, dietro il quadrante illuminato, resta immobile come una lancetta. ¦ Fa persino tic tac."],
      perde: ["Il blitz entra nella torre: {A} si cala con la corda delle campane e non potrà tornarci più."],
      ferito: ["Per spiare il blitz {A} si affaccia dal quadrante e la torcia di un agente coglie il viso per un attimo."],
      male: ["{A} starnutisce tra gli ingranaggi proprio quando la campana tace: gli agenti salgono e arrestano. ¦ Salute."] } },
    "Caveau di una Banca Fallita": { perquisizione: {
      ok: ["La polizia passa davanti alla banca fallita e tira dritto: chi cercherebbe {A} proprio in un caveau vuoto? ¦ Ragionamento da laureato.",
        "Un agente entra nella banca fallita, vede solo ragnatele e se ne va: {A} è dietro la porta blindata."],
      perde: ["Gli ex impiegati vengono a riprendere i mobili: {A} esce di corsa e il caveau diventa inutilizzabile."],
      ferito: ["Sulla polvere del corridoio restano le impronte fresche di {A}: l'agente le fotografa una per una."],
      male: ["La porta blindata si chiude alle spalle di {A}: per uscire tocca chiamare la polizia, che poi arresta."] },
      retata: {
      ok: ["La porta del caveau è spessa mezzo metro: i cani non sentono niente e {A} passa la notte al sicuro.",
        "Di notte le torce illuminano polvere intatta davanti al caveau: la squadra va altrove e {A} respira."],
      perde: ["Il blitz forza l'ingresso della banca: {A} esce dal condotto dell'aria e al caveau non torna più."],
      ferito: ["Fuggendo dal caveau nel buio {A} lascia la giacca col biglietto della lavanderia in tasca."],
      male: ["I cani fiutano le banconote attraverso il condotto: la polizia apre il caveau e trova {A} col sacco."] } },
    "Osservatorio Astronomico": { perquisizione: {
      ok: ["Dalla cupola {A} punta il telescopio sulla strada, vede arrivare gli agenti e scende dall'altro versante.",
        "Arrivano insieme agenti e scolaresca: {A} fa da guida all'osservatorio e spiega Saturno anche alla polizia. ¦ Gli agenti prendono appunti."],
      perde: ["Il telescopio inquadra tre volanti in salita: {A} scappa dal retro e l'osservatorio ormai è segnato."],
      ferito: ["Un bambino in gita disegna chi ha visto nella cupola: il ritratto di {A} finisce appeso in questura."],
      male: ["Guardando le stelle {A} non guarda la strada: gli agenti entrano in cupola col mandato di arresto. ¦ Saturno era bellissimo."] },
      retata: {
      ok: ["In cima al colle le torce si vedono da lontano: {A} fa in tempo a finire la cena e a scivolare nel bosco.",
        "Gli agenti entrano di notte, ma {A} apre la cupola e il freddo è tale che rimandano la ricerca."],
      perde: ["Di notte la polizia sale in cima al colle: {A} scende dal pendio ripido e all'osservatorio non torna."],
      ferito: ["Per vedere chi sale di notte, {A} accende il riflettore della cupola: mezza valle vede la sua sagoma."],
      male: ["La nebbia copre il colle e il telescopio non vede niente: gli agenti arrivano in cupola e arrestano {A}."] } },
    "Masseria tra gli Ulivi": { perquisizione: {
      ok: ["La volante gira per ore tra muretti a secco identici e non trova la masseria: {A} sta facendo la merenda. ¦ Pane e pomodoro, grazie.",
        "L'agente bussa alla masseria, riceve pane e olio e tanti racconti sugli ulivi: se ne va senza cercare {A}. ¦ Ha chiesto anche il bis."],
      perde: ["La volante trova la strada bianca giusta: {A} scappa tra gli ulivi e alla masseria non può più tornare."],
      ferito: ["Il contadino vicino racconta agli agenti che in masseria c'è gente nuova e descrive {A} per filo e per segno."],
      male: ["Arriva la polizia e attorno ci sono chilometri di niente: {A} non ha dove correre e finisce in manette."] },
      retata: {
      ok: ["Il frinire delle cicale copre ogni rumore: i poliziotti si perdono tra gli ulivi e {A} resta al buio.",
        "I cani fiutano solo l'olio nel frantoio e si leccano i baffi: la squadra di notte riparte senza {A}. ¦ Sono tornati unti."],
      perde: ["Il blitz circonda la masseria: {A} scavalca tre muretti a secco e lascia il rifugio per sempre."],
      ferito: ["Scappando al buio tra gli ulivi {A} perde il portafoglio contro un muretto: lo trova il maresciallo."],
      male: ["In aperta campagna le torce vedono tutto: dietro l'unico ulivo c'è {A}, che finisce in camera di sicurezza."] } },
    "Città Sotterranea": { perquisizione: {
      ok: ["La polizia scende nei cunicoli tutti uguali, gira in tondo e risale dalla stessa scala: {A} è al sicuro. ¦ Tre volte lo stesso sasso.",
        "Gli agenti si accodano per sbaglio a un gruppo di turisti: la guida li porta all'uscita, lontano da {A}. ¦ Hanno pagato il biglietto."],
      perde: ["La polizia compra la mappa dei cunicoli in edicola: {A} scappa da un tombino e il rifugio è bruciato."],
      ferito: ["{A} chiede la strada a una guida dei cunicoli, che poco dopo descrive quella faccia agli agenti."],
      male: ["Persa la mappa, {A} gira per i cunicoli e sbuca in mezzo agli agenti all'ingresso: arresto immediato."] },
      retata: {
      ok: ["Nei cunicoli l'eco fa sembrare i passi di {A} ovunque: la squadra di notte non sa dove andare.",
        "I cani poliziotto seguono dieci piste in dieci gallerie e tornano dal loro padrone, lontano da {A}."],
      perde: ["Il blitz riempie i cunicoli di torce: {A} esce da un pozzo nell'orto di una signora e non torna più."],
      ferito: ["{A} grida «di qua!» per sbaglio nell'eco: un agente riconosce l'accento e prende appunti."],
      male: ["I cunicoli sono tutti uguali e {A} scappa in tondo: al terzo giro sbatte contro gli agenti, che arrestano."] } },
    "Palafitta nella Laguna": { perquisizione: {
      ok: ["La barca della polizia si pianta nel fango per la bassa marea: alla palafitta di {A} non ci arriva nessuno.",
        "Gli agenti guardano col binocolo, vedono solo fenicotteri tra le canne e non si accorgono di {A}. ¦ Il binocolo era rosa."],
      perde: ["Una barca della polizia attracca tra le canne: {A} scappa in canotto e la palafitta è ormai nota."],
      ferito: ["Un agente in barca nota il bucato tra le canne e fotografa la palafitta e {A} che stende i panni."],
      male: ["La marea alza la barca della polizia fino alla porta della palafitta: la prossima casa di {A} è il carcere."] },
      retata: {
      ok: ["Nel buio le barche della polizia si incagliano tra le canne e tornano indietro: {A} resta nella palafitta.",
        "Il cane poliziotto sul gommone soffre il mal di mare e la squadra di notte rinuncia: {A} sorride. ¦ Il verbale è finito in acqua."],
      perde: ["Le torce si avvicinano sull'acqua: {A} si tuffa tra le canne e alla palafitta non mette più piede."],
      ferito: ["{A} accende una lampada di notte in mezzo alla laguna: un pescatore la vede e la segnala agli agenti."],
      male: ["I fenicotteri si alzano in volo quando {A} scende dalla scaletta: le torce si girano e scatta l'arresto."] } },
    "Casa nel Bosco con l'Ingresso Segreto": { perquisizione: {
      ok: ["Gli agenti passano tre volte accanto al tronco cavo senza sapere che è la porta di casa di {A}. ¦ Uno ci si è pure appoggiato.",
        "La polizia interroga un raccoglitore di funghi, che non svela mai i suoi posti: {A} resta introvabile."],
      perde: ["Un agente infila la testa nel tronco per curiosità: {A} esce dal retro e il segreto è saltato."],
      ferito: ["{A} esce a raccogliere funghi proprio mentre passa la forestale, che descrive il volto alla polizia."],
      male: ["Il fumo del camino esce dal tronco cavo: un agente infila la testa, trova {A} e dichiara l'arresto."] },
      retata: {
      ok: ["I cani poliziotto fiutano un branco di cinghiali e partono dall'altra parte del bosco, lontano da {A}.",
        "Di notte le torce illuminano cento tronchi identici: la squadra non sa qual è la porta di {A} e rinuncia. ¦ I cani ne hanno annusati quaranta."],
      perde: ["Il blitz trova il tronco cavo: {A} striscia fuori da un'altra uscita e il rifugio è perduto."],
      ferito: ["Nella fuga di notte il maglione di {A} resta appeso a un rovo, con l'etichetta del nome bene in vista."],
      male: ["Un cinghiale entra nel tronco cavo e {A} scappa fuori in pigiama dritto tra le braccia degli agenti. ¦ Il cinghiale resta e occupa il letto."] } },
    "Nave Rompighiaccio": { perquisizione: {
      ok: ["La polizia corre sul molo, ma la rompighiaccio di {A} è già tra i ghiacci, dove nessuna nave la segue.",
        "Gli agenti bussano alla stiva, sentono la sirena della nave e si coprono le orecchie: {A} resta a bordo. ¦ La sirena non fa sconti."],
      perde: ["Nave ferma in porto per lavori, arriva la polizia: {A} scende dall'altra parte e dice addio alla nave."],
      ferito: ["Partendo, la sirena della nave fa affacciare tutto il porto: in molti vedono {A} sul ponte."],
      male: ["La rompighiaccio apre un varco nel ghiaccio, la guardia costiera le va dietro comoda e arresta {A}."] },
      retata: {
      ok: ["Gli agenti salgono di notte sul ghiaccio, ma a trenta sotto zero tornano in caserma senza trovare {A}.",
        "La nave di {A} passa nel ghiaccio e il varco si richiude: le barche del blitz restano fuori."],
      perde: ["Il blitz sale sulla nave ferma nel porto: {A} scappa sul ghiaccio e non può più risalire a bordo."],
      ferito: ["Le torce inquadrano il ponte per un attimo: la divisa da marinaio di {A} porta il nome sul petto."],
      male: ["La nave si incastra nel ghiaccio più duro e non si muove: la squadra la raggiunge a piedi e arresta {A}."] } },
    "Deposito del Museo": { perquisizione: {
      ok: ["La polizia apre qualche cassa del museo, trova solo vasi antichi e si stufa: {A} è nella numero 734. ¦ Fra i vasi etruschi.",
        "{A} si mette in posa tra le statue: un agente le conta, ne trova una di troppo e alza le spalle. ¦ La cultura non è il suo forte."],
      perde: ["Il museo decide di spostare le casse in mostra: {A} scappa dal montacarichi e non può più tornare."],
      ferito: ["{A} fa la statua nel museo, ma si gratta il naso: il custode descrive quella faccia agli agenti."],
      male: ["Un agente legge su una cassa «aprire con cautela», apre con cautela e dentro trova {A}. In arresto."] },
      retata: {
      ok: ["Di notte le torce passano su mille casse tutte uguali: gli agenti non sanno quale aprire e {A} se la cava.",
        "La squadra urta un'armatura al buio, suona l'allarme e tutti pensano a un falso: {A} non si muove e la scampa."],
      perde: ["Il blitz comincia ad aprire le casse una a una: {A} esce dalla finestra e al deposito non ci torna."],
      ferito: ["Scappando al buio {A} posa la mano sul registro del museo e ci lascia un'impronta perfetta."],
      male: ["La squadra conta le statue, ce n'è una di troppo e sta respirando: {A} scende dal piedistallo in arresto. ¦ Opera d'arte, poi opera di polizia."] } },
    "Cantina di Champagne": { perquisizione: {
      ok: ["Gli agenti percorrono chilometri di bottiglie al buio, si stancano e risalgono: {A} è tre corridoi più in là. ¦ Con un tappo nel naso.",
        "Salta un tappo, l'agente pensa a un tubo scoppiato e corre su a chiudere l'acqua: {A} resta tra le botti."],
      perde: ["Il padrone della cantina deve sbarrare tutto per l'inventario: {A} esce dal retro e il rifugio è chiuso."],
      ferito: ["{A} lascia le impronte sulla polvere delle bottiglie: l'agente le fotografa tutte, una per bottiglia."],
      male: ["Saltano i tappi uno dopo l'altro come una banda: la polizia segue il rumore e arresta {A}. ¦ Brindisi alla legge."] },
      retata: {
      ok: ["Il cane poliziotto entra in cantina, starnutisce per la polvere e non fiuta più niente: {A} dorme.",
        "La squadra accende le torce tra chilometri di bottiglie tutte uguali e, confusa, esce senza {A}."],
      perde: ["Il blitz blocca l'uscita principale: {A} risale dal montacarichi dei tappi e la cantina è persa."],
      ferito: ["Fuggendo nel buio {A} fa saltare un tappo sulla lampada: un agente intravede il viso nel lampo."],
      male: ["Al buio {A} inciampa in una cassa di bottiglie: il frastuono chiama gli agenti e si va in caserma."] } },
    "Casa coi Muri Girevoli": { perquisizione: {
      ok: ["Un agente tocca il muro, che ruota e mostra uno sgabuzzino vuoto: la stanza di {A} è dalla parte opposta.",
        "La polizia cerca in tutte le stanze: {A} preme il bottone e il salotto diventa un bagno vuoto. ¦ Con lo spazzolino in più."],
      perde: ["Un agente scopre il pulsante dei muri: {A} esce dalla finestra e la casa non serve più a niente."],
      ferito: ["Il muro gira troppo presto e mostra {A} in pigiama per un secondo: un agente si segna la faccia."],
      male: ["Il pulsante si blocca a metà giro: il muro resta aperto e la polizia arresta {A} senza cercare."] },
      retata: {
      ok: ["Il cane fiuta il muro, ma la stanza ruota e si ritrova davanti al frigo: {A} è dall'altra parte. ¦ Il cane ha scelto il salame.",
        "La squadra di notte conta le porte due volte e i conti non tornano: se ne va, lasciando {A} in pace."],
      perde: ["Il blitz sfonda il muro girevole: {A} scappa dal soffitto e la casa resta alla polizia."],
      ferito: ["La casa si mette a ruotare da sola di notte: dalla finestra illuminata i vicini vedono bene {A}."],
      male: ["Il muro gira per sbaglio proprio davanti alle torce: {A} appare in pigiama e finisce sulla volante."] } },
    "Baia Segreta tra gli Scogli": { perquisizione: {
      ok: ["La polizia arriva sugli scogli con l'alta marea, non vede nessun passaggio e se ne va: {A} è nella baia.",
        "Gli agenti cercano dall'alto, ma vedono solo una barchetta di pescatori: dentro c'è {A} con la canna. ¦ Ha preso due orate."],
      perde: ["Con la bassa marea arrivano anche gli agenti: {A} rema al largo e la baia segreta non è più segreta."],
      ferito: ["Un granchio pizzica {A}, che strilla: un agente sul sentiero sente e annota la voce tra gli scogli."],
      male: ["La marea sale e chiude l'unico passaggio: la polizia arriva in gommone e {A} può solo alzare le mani."] },
      retata: {
      ok: ["Di notte la squadra aspetta la bassa marea, ma si addormenta sulla sabbia: {A} passa piano in barchetta. ¦ Sognavano le ferie.",
        "I cani poliziotto si fermano davanti ai granchi e non vogliono scendere: la squadra rinuncia a {A}. ¦ Cinque granchi, zero cani."],
      perde: ["Le torce entrano dal passaggio: {A} si allontana a nuoto e alla baia non potrà più tornare."],
      ferito: ["Fuggendo nel buio {A} lascia un'orma perfetta sulla sabbia: un agente la fotografa e misura il piede."],
      male: ["Le barche della polizia chiudono l'entrata della baia con la marea bassa: {A} esce e finisce in arresto."] } },
    "Fiordo in Norvegia": { perquisizione: {
      ok: ["La polizia scopre che il traghetto per il fiordo passa una volta a settimana e rimanda: {A} beve la tisana. ¦ Il caso può aspettare giovedì.",
        "Gli agenti arrivano al fiordo, restano incantati dall'aurora e ripartono senza neanche cercare {A}. ¦ Uno ha chiesto il trasferimento."],
      perde: ["Il traghetto porta due agenti fino al fiordo: {A} scappa in slitta e la baracca resta a loro."],
      ferito: ["{A} compra il pane nell'unico negozio: il fornaio parla di un volto nuovo e la voce arriva alla polizia."],
      male: ["Nel silenzio del fiordo si sente {A} russare: la polizia segue l'eco e bussa con l'ordine di arresto. ¦ Bel risveglio."] },
      retata: {
      ok: ["Gli agenti arrivano di notte in camicia, gelano in dieci minuti e tornano sul traghetto senza {A}. ¦ Il maglione è importante.",
        "Nel silenzio assoluto {A} sente il traghetto da lontano e si infila nel capanno delle slitte in tempo."],
      perde: ["Le torce compaiono nel buio: {A} fugge sulla neve e al fiordo non potrà più rimettere piede."],
      ferito: ["L'aurora illumina tutto a giorno: un agente intravede {A} che corre tra le casette e prende nota."],
      male: ["Il traghetto passa una volta a settimana e {A} non ha dove andare: arresto comodo, senza correre."] } },
    "Treno di Lusso che Non Si Ferma Mai": { perquisizione: {
      ok: ["La polizia aspetta alla stazione, ma il treno di lusso passa senza fermarsi: {A} fa ciao dal finestrino.",
        "Un agente di confine chiede di {A}: il cameriere risponde che il passeggero in cuccetta non va disturbato. ¦ Servizio a cinque stelle."],
      perde: ["Il treno che non si ferma mai si ferma: agenti a ogni porta, {A} salta dal finestrino e non ci torna più."],
      ferito: ["Al confine il cameriere serve la colazione e dice il nome di {A} a voce alta davanti a un doganiere."],
      male: ["Il treno cambia binario e entra nel deposito della polizia: per {A} il capolinea è il carcere."] },
      retata: {
      ok: ["Di notte la squadra sale alla frontiera, ma il treno cambia paese prima che arrivi da {A}. ¦ Ora il caso è di un altro.",
        "Le torce passano nei corridoi: {A} si nasconde sotto la tovaglia del vagone ristorante e nessuno guarda. ¦ Sotto si mangia anche bene."],
      perde: ["Il blitz sale sul treno in corsa dal vagone postale: {A} scende al passaggio a livello e non risale."],
      ferito: ["Il blitz passa di notte e {A} esce in vestaglia dalla cuccetta: un agente ricorda faccia e iniziali."],
      male: ["La squadra blocca tutti i vagoni e il cameriere indica la cuccetta: {A} scende in vestaglia tra due agenti."] } },
    "Stazione in Fondo al Mare": { perquisizione: {
      ok: ["La polizia vuole scendere, ma il suo sottomarino è in officina: {A} intanto guarda i pesci. ¦ I pesci ricambiano.",
        "Un agente in scafandro bussa all'oblò, non sente nessuna risposta e risale: {A} è dietro la tendina. ¦ Il palombaro non ha occhiali."],
      perde: ["Gli agenti noleggiano un sottomarino: {A} risale in capsula e la stazione in fondo al mare è persa."],
      ferito: ["Le bollicine di {A} che cucina arrivano in superficie: un pescatore le segnala alla capitaneria. ¦ Era minestrone."],
      male: ["Il sottomarino della polizia si attacca alla porta della stazione: per {A} non c'è uscita, manette."] },
      retata: {
      ok: ["Di notte l'acqua è nera e gli scafandri non trovano l'ingresso: la squadra risale senza {A}.",
        "La squadra bussa dall'oblò, ma {A} spegne la luce: sembra un relitto abbandonato e gli agenti risalgono."],
      perde: ["Il blitz forza il portello della stazione: {A} scappa con la capsula di emergenza e non torna più."],
      ferito: ["Durante il blitz un palombaro illumina l'oblò: dietro il vetro si vede benissimo il viso di {A}."],
      male: ["La capsula di fuga di {A} riemerge accanto alla barca della polizia: si passa dallo scafandro al carcere. ¦ Cambio di divisa."] } },
    "Vecchia Scuola Chiusa": { perquisizione: {
      ok: ["La campanella suona mentre entrano gli agenti: si mettono a cercare il guasto e si scordano di {A}.",
        "L'agente apre il registro, legge i voti di trent'anni fa e si commuove: se ne va senza salire da {A}. ¦ C'era il suo cinque."],
      perde: ["La polizia vuole controllare la scuola aula per aula: {A} esce dalla palestra e lì non può più tornare."],
      ferito: ["Gli agenti trovano sulla lavagna il conto del bottino firmato {A}, che intanto è già in cortile. ¦ Pure il risultato era sbagliato."],
      male: ["Il poliziotto fa l'appello per scherzo, {A} risponde «presente!» per abitudine e finisce in questura. ¦ Unica volta che ha risposto."] },
      retata: {
      ok: ["I cani entrano di notte nella scuola, trovano un panino del secolo scorso in un banco e scordano {A}. ¦ Un reperto da museo.",
        "A mezzanotte suona la campanella, il quartiere si affaccia e il blitz salta: {A} torna a dormire."],
      perde: ["Le torce si accendono nel corridoio: {A} scappa dalla finestra del bidello e a scuola non può più tornare."],
      ferito: ["Nel blitz le torce frugano le aule: {A} scappa, ma dimentica nel banco la tessera col nome."],
      male: ["{A} inciampa nel filo della campanella a mezzanotte: la squadra accorre e scatta l'arresto. ¦ Fine lezioni."] } },
    "Palestra di Arrampicata": { perquisizione: {
      ok: ["La polizia guarda negli spogliatoi e sotto i materassi, ma nessuno alza gli occhi su {A} in cima alla parete. ¦ Il soffitto non lo guarda mai nessuno.",
        "La faccia di {A}, bianca di magnesite, sembra quella di un istruttore: l'agente saluta e se ne va."],
      perde: ["Un agente si mette l'imbrago per salire a controllare: {A} passa dal lucernario e la palestra è persa. ¦ Uscita di sicurezza, piano alto."],
      ferito: ["Mentre gli agenti frugano in palestra, a {A} cade una banconota dalla parete: ora sanno chi cercare."],
      male: ["Le braccia cedono e {A} piomba sul materasso, ai piedi del commissario: scatta l'arresto. ¦ Voto alla caduta: dieci."] },
      retata: {
      ok: ["Le torce della squadra frugano tra corde e materassi, ma {A} resta in alto, fuori dalla luce.",
        "I cani fiutano la magnesite, starnutiscono a raffica e scappano fuori: la squadra li segue e lascia stare {A}. ¦ Allergia di servizio."],
      perde: ["Gli agenti decidono di passare la notte in palestra: {A} scivola giù dal retro e lì non torna più."],
      ferito: ["Nel blitz {A} scappa dal tetto, ma l'impronta bianca di magnesite sulla porta resta alla polizia."],
      male: ["La torcia trova due scarpette in cima alla parete, gli agenti aspettano sotto e {A} scende in manette."] } },
    "Biblioteca di Quartiere": { perquisizione: {
      ok: ["I poliziotti gridano il nome di {A}, ma la bibliotecaria severa li caccia fuori per il rumore. ¦ Regola numero uno: silenzio.",
        "Dietro un'enciclopedia aperta {A} sembra uno studente qualunque: gli agenti passano in punta di piedi."],
      perde: ["La polizia vuole spostare tutti gli scaffali: {A} esce con due romanzi e in biblioteca non torna. ¦ Li restituirà con calma."],
      ferito: ["La bibliotecaria dà agli agenti la scheda dei libri di {A} in ritardo: ora hanno nome e indirizzo. ¦ La multa arriva a parte."],
      male: ["Il telefono di {A} squilla in sala lettura: gli agenti seguono la suoneria e scatta l'arresto. ¦ Ed era una pubblicità."] },
      retata: {
      ok: ["I cani del blitz abbaiano in biblioteca: la bibliotecaria, in vestaglia, li caccia via e {A} può respirare. ¦ Nessuno discute con la vestaglia.",
        "Le torce passano tra gli scaffali: {A} trattiene il fiato dietro i dizionari, così fitti che non filtra luce. ¦ Finalmente il vocabolario serve."],
      perde: ["Durante il blitz crolla lo scaffale che copre {A}, che scappa nel buio: quel rifugio non c'è più."],
      ferito: ["Scappando dal blitz {A} perde un segnalibro fatto con una fascetta della banca: ci sono le impronte."],
      male: ["{A} starnutisce per la polvere nel silenzio della notte: arriva subito la torcia e si va in caserma."] } },
    "Lavanderia del Palazzo": { perquisizione: {
      ok: ["Gli agenti entrano in lavanderia, il vapore appanna gli occhiali a tutti e {A} passa accanto a loro. ¦ Visibilità: zuppa.",
        "La signora del terzo piano sgrida i poliziotti che toccano le sue lenzuola: scappano e {A} resta lì dietro. ¦ Il bucato è sacro."],
      perde: ["Il commissario vuole controllare ogni stenditoio: {A} sguscia in cortile e deve cambiare palazzo."],
      ferito: ["La polizia trova nella lavatrice i vestiti del colpo con l'etichetta del nome: ora cercano {A}."],
      male: ["Il poliziotto tira giù un lenzuolo per asciugarsi le mani e dietro c'è {A}: dritti in questura."] },
      retata: {
      ok: ["I cani poliziotto si tuffano tra i calzini spaiati, ne rubano uno a testa e scappano, ignorando {A}. ¦ Ora sono spaiati per sempre.",
        "Le lenzuola stese fanno cento ombre: gli agenti non trovano quella giusta e lasciano stare {A}."],
      perde: ["Il blitz finisce coi sigilli sulla lavanderia: {A} esce dalla grata e lì non ci torna più."],
      ferito: ["{A} scappa dal blitz, ma gli agenti trovano tra i panni la tessera del bucato con il nome."],
      male: ["La lavatrice accanto a cui dorme {A} suona a fine giro: le torce si girano e scatta l'arresto."] } },
    "Casa Cantoniera": { perquisizione: {
      ok: ["La volante passa sulla statale davanti alla casa rossa, così dimenticata che nessuno pensa di bussare a {A}.",
        "Gli agenti arrivano alla cantoniera, passa un treno, il rumore copre tutto e loro ripartono senza sentire {A}. ¦ Un treno puntuale, per una volta."],
      perde: ["Il commissario decide di aprire tutte le case rosse della statale: {A} parte a piedi lungo il binario."],
      ferito: ["Il fumo della stufa di {A} si vede dalla statale: gli agenti arrivano tardi, ma trovano le impronte."],
      male: ["{A} saluta per cortesia la volante dalla finestra della cantoniera abbandonata: arresto immediato."] },
      retata: {
      ok: ["Il blitz sbaglia casa rossa: gli agenti ne circondano un'altra più avanti, e {A} dorme tranquillamente.",
        "I cani sentono solo odore di stufa e di castagne: si accucciano al caldo e la squadra se ne va senza {A}. ¦ Cani con le priorità."],
      perde: ["Le torce circondano la cantoniera: {A} salta dalla finestra sul retro e il rifugio è perso."],
      ferito: ["Scappando al buio dal blitz, {A} lascia sul tavolo un biglietto del treno: la polizia ha una pista."],
      male: ["Il treno di mezzanotte illumina {A} alla finestra: gli agenti vanno a colpo sicuro, addio libertà."] } },
    "Campeggio Fuori Stagione": { perquisizione: {
      ok: ["Il guardiano, mezzo addormentato, giura agli agenti che di {A} non ha visto neanche l'ombra.",
        "Un agente scivola nel fango tra le piazzole, cade per la terza volta e smette di cercare {A}."],
      perde: ["Sveglio di colpo, il guardiano vuole il documento: {A} fila via lasciando la tenda e tutto il campeggio."],
      ferito: ["Il guardiano sfoglia il registro davanti agli agenti: c'è la firma di {A} col nome vero."],
      male: ["Sotto la doccia gelata {A} lancia un urlo, gli agenti corrono e trovano chi cercavano. ¦ Con lo shampoo."] },
      retata: {
      ok: ["Il blitz deve aprire cinquanta roulotte: alla trentesima vuota gli agenti si stufano e {A} dorme ancora. ¦ Il mestiere ha i suoi limiti.",
        "I cani del blitz trovano la scorta di salsicce del guardiano: la retata finisce lì e {A} non si muove. ¦ Operazione conclusa a tavola."],
      perde: ["Le torce setacciano le piazzole: {A} scappa in pigiama e tenda e campeggio restano alla polizia."],
      ferito: ["{A} scappa di notte lasciando appeso un asciugamano con le iniziali: la polizia sa chi era."],
      male: ["La tenda di {A} è l'unica con la luce accesa: gli agenti la aprono e la vacanza finisce in questura."] } },
    "Centro Commerciale di Notte": { perquisizione: {
      ok: ["Tra i manichini del negozio {A} si mette in posa con un braccio alzato: la polizia tira dritto.",
        "Gli agenti che cercano {A} vengono distratti dai saldi: escono con due borse a testa e nessun ladro. ¦ Il secondo pezzo era a metà prezzo."],
      perde: ["La polizia fa fermare scale mobili e negozi: {A} esce dal magazzino e il nascondiglio è bruciato."],
      ferito: ["La telecamera del reparto letti riprende {A} che prova i materassi: ora la polizia ha il video."],
      male: ["La scala mobile porta {A} dritto in braccio al commissario, che ha la volante parcheggiata fuori. ¦ Servizio di consegna."] },
      retata: {
      ok: ["Il blitz notturno parte, ma la musichetta infinita confonde i cani, che girano in tondo e perdono {A}. ¦ Sempre la stessa canzone da ore.",
        "Le torce passano sui letti in mostra: {A} russa sotto un piumone col cartellino e sembra un manichino. ¦ Il manichino più rumoroso del reparto."],
      perde: ["La squadra blocca il centro commerciale per la notte: {A} striscia fuori dai rifiuti e non torna."],
      ferito: ["Scappando dalle torce {A} apre una porta con la carta fedeltà e la lascia lì: sopra c'è il nome."],
      male: ["Al buio {A} urta le pentole in vendita: il fracasso guida gli agenti, e addio libertà."] } },
    "Acquario Comunale": { perquisizione: {
      ok: ["L'acquario è blu e scuro: gli agenti guardano solo gli squali e passano davanti a {A} senza vederlo.",
        "La foca indica {A}, ma il bigliettaio spiega che fa così per avere il pesce e la polizia ci crede. ¦ Testimone poco credibile."],
      perde: ["Il commissario vuole controllare anche dietro le vasche: {A} si mischia a una gita e non torna più."],
      ferito: ["Il bigliettaio racconta alla polizia di un biglietto pagato con una banconota della banca: era di {A}."],
      male: ["La foca si gira verso {A} e applaude: il commissario segue lo sguardo e tira fuori le manette."] },
      retata: {
      ok: ["Gli agenti entrano di notte, le vasche riflettono le torce ovunque e nel bagliore non trovano {A}.",
        "Il cane poliziotto vede un polpo che gli fa ciao, abbaia solo a lui per un'ora e nessuno cerca {A}. ¦ Il polpo ha continuato a salutare."],
      perde: ["La squadra resta a presidiare l'acquario tutta la notte: {A} esce col camion del pesce e addio foche."],
      ferito: ["{A} scappa dal blitz bagnando il pavimento: le impronte delle scarpe finiscono nel fascicolo."],
      male: ["La foca, sveglia per il blitz, abbaia come un allarme accanto a {A}: gli agenti ringraziano e arrestano."] } },
    "Stabilimento Balneare Chiuso": { perquisizione: {
      ok: ["Il vento tira sabbia in faccia agli agenti, che rinunciano a metà spiaggia senza arrivare a {A}.",
        "La polizia conta le sdraio impilate ma non guarda in mezzo: {A} sta lì dentro come una piadina. ¦ Con un po' di sabbia dentro."],
      perde: ["Gli agenti smontano le cabine una a una: {A} corre via sulla battigia e di cabine non ne resta nessuna."],
      ferito: ["Sulla sabbia restano orme dalla cabina al mare: la polizia prende le misure del piede di {A}."],
      male: ["La pila di sdraio crolla mentre passa la pattuglia: in mezzo c'è {A}, che finisce in commissariato. ¦ Sdraio: zero, giustizia: uno."] },
      retata: {
      ok: ["La squadra scambia gli ombrelloni chiusi per persone, li circonda tutti e scorda {A}. ¦ Nessun ombrellone ha parlato.",
        "Il capo pattuglia perde il cappello nel vento, tutti lo inseguono lungo la spiaggia e {A} resta lì."],
      perde: ["I cani scavano ovunque tra le cabine: {A} fugge in pedalò e lo stabilimento non è più sicuro."],
      ferito: ["Scappando dalle torce, {A} lascia una ciabatta col numero della cabina prenotata a proprio nome."],
      male: ["Il cancello dello stabilimento cigola nella notte, le torce si girano e {A} sale sulla volante."] } },
    "Maneggio": { perquisizione: {
      ok: ["Il cavallo mostra i denti all'agente che apre il box dietro cui sta {A}: l'agente richiude e passa oltre. ¦ Coi cavalli non si discute.",
        "Con stivali, forcone e paglia nei capelli, {A} sembra lo stalliere: gli agenti chiedono indicazioni e vanno. ¦ Con tanto di mancia."],
      perde: ["La polizia vuole svuotare il fienile: {A} salta la staccionata a piedi e al maneggio non torna."],
      ferito: ["Gli agenti trovano una mazzetta nella mangiatoia: {A} non c'è più, ma le impronte sulle banconote sì."],
      male: ["L'agente vede il cavallo sputare il cappello di {A}, apre il box e scatta l'arresto."] },
      retata: {
      ok: ["I cani entrano di notte nelle stalle, il cavallo sbuffa loro sul muso e scappano senza fiutare {A}. ¦ Il cavallo odia i cani.",
        "Le torce svegliano i cavalli, che nitriscono tutti insieme: la squadra si ritira e {A} resta nella paglia."],
      perde: ["La squadra presidia il maneggio fino all'alba: {A} esce dal retro e il box resta ai cavalli."],
      ferito: ["Nel blitz {A} fugge lasciando gli stivali con il nome scritto dentro. ¦ La mamma lo aveva detto."],
      male: ["{A} pesta un rastrello nella stalla buia: il manico sbatte, le torce arrivano e finisce in questura. ¦ Il rastrello colpisce sempre."] } },
    "Cantiere Navale": { perquisizione: {
      ok: ["Gli agenti chiedono di {A}, ma i martelli coprono le domande: nessuno risponde e loro tornano in auto.",
        "Con tuta e maschera {A} vernicia lo scafo insieme agli operai: la polizia passa e non distingue nessuno. ¦ E il lavoro è venuto bene."],
      perde: ["La polizia sale sulla nave in costruzione: {A} scende dalla scaletta di servizio e la nave resta a loro."],
      ferito: ["{A} scappa lasciando sulla fiancata appena verniciata l'impronta di una mano: la polizia la fotografa."],
      male: ["La vernice fresca incolla {A} alla paratia: il commissario aspetta che si asciughi e poi arresta. ¦ C'era scritto «vernice fresca»."] },
      retata: {
      ok: ["I cani entrano di notte nel cantiere, ma la vernice fresca copre ogni odore: di {A} non fiutano niente.",
        "Dentro lo scafo le travi fanno cento ombre e gli agenti non capiscono quale sia {A}."],
      perde: ["Lo scafo viene circondato nel buio: {A} si cala dall'altro lato e nel cantiere non si può più tornare."],
      ferito: ["Al blitz {A} corre via, ma le scarpe sporche di vernice lasciano orme fino a casa."],
      male: ["Un martello cade nello scafo e rimbomba: le torce puntano {A}, che passa la notte in caserma."] } },
    "Negozio di Antiquariato": { perquisizione: {
      ok: ["Gli agenti aprono tre armadi, leggono il prezzo sul quarto e hanno paura di rovinarlo: dentro c'è {A}. ¦ Il cartellino diceva «antico».",
        "{A} si infila in un'armatura medievale: un agente fa il saluto militare per scherzo e passa oltre. ¦ Riposo, cavaliere."],
      perde: ["L'antiquario vende l'armadio dove sta {A}: lo caricano sotto gli occhi della polizia e addio rifugio."],
      ferito: ["L'armatura di {A} perde un guanto davanti agli agenti, e dentro il guanto ci sono le impronte."],
      male: ["Il commissario controlla il prezzo del grande armadio, apre le ante e trova {A}: dritti in questura. ¦ Non era in vendita."] },
      retata: {
      ok: ["Mentre gli agenti frugano il negozio suonano cento orologi insieme: escono mezzi sordi e {A} resta. ¦ Nessuno segnava l'ora giusta.",
        "Le torce si fermano sulle armature allineate: i poliziotti si inquietano e se ne vanno senza guardare {A}. ¦ Una ha pure cigolato."],
      perde: ["La squadra sigilla il negozio per la notte: {A} esce dalla botola della cantina e non torna."],
      ferito: ["{A} scappa al buio e perde lo scontrino dell'antiquario con sopra il proprio nome."],
      male: ["Al primo passo l'armatura di {A} cigola: il cane abbaia e gli agenti sollevano la visiera. Arresto."] } },
    "Tipografia": { perquisizione: {
      ok: ["Le macchine fanno un tale baccano che l'agente urla, non sente risposta e se ne va prima di vedere {A}.",
        "Con le mani nere d'inchiostro {A} finge di stampare volantini: la polizia si scansa per non macchiarsi. ¦ La divisa era appena lavata."],
      perde: ["La polizia vuole fermare le macchine e controllare i rotoli: {A} esce dal cortile e addio tipografia."],
      ferito: ["Sui volantini freschi di stampa rimane l'impronta di {A}: gli agenti se ne portano via un pacco."],
      male: ["Il rotolo in cui sta {A} finisce nella macchina, che si blocca: gli agenti lo scartano e arrestano."] },
      retata: {
      ok: ["La squadra entra di notte, inciampa nei rotoli di carta, si aggroviglia tutta e {A} se la ride in fondo. ¦ Sembravano mummie in servizio.",
        "I cani annusano l'inchiostro e cominciano a starnutire a catena: gli agenti li portano via senza {A}."],
      perde: ["Gli agenti mettono i sigilli alle macchine: {A} passa dalla grata del magazzino e lì non torna più."],
      ferito: ["Scappando al buio, {A} lascia sul pavimento orme nere d'inchiostro che portano dritte al suo quartiere."],
      male: ["La rotativa si accende nella notte: le torce corrono al rumore e trovano {A} al pulsante. Questura."] } },
    "Studio del Pittore": { perquisizione: {
      ok: ["L'agente cerca {A} e trova un modello immobile con un lenzuolo addosso: chiede scusa e se ne va.",
        "Gli agenti guardano le tele una a una, sbadigliano davanti a quella astratta e saltano quella che copre {A}. ¦ L'arte moderna li stanca."],
      perde: ["Il commissario si appassiona ai quadri e viene ogni giorno: {A} scappa dalla finestra, addio studio."],
      ferito: ["Il pittore ha appena ritratto {A}: il commissario vede il quadro e ora sa che faccia cercare."],
      male: ["Una tela si muove e tinge di blu il naso del commissario: dietro c'è {A}, che va in questura. ¦ Se l'è tenuto blu fino a sera."] },
      retata: {
      ok: ["La squadra di notte vede decine di ritratti che la fissano, ha i brividi e lascia stare {A}.",
        "Le torce illuminano {A} immobile in posa con un mazzo di fiori: la squadra pensa a una statua e passa."],
      perde: ["La polizia smonta le tele con le torce in bocca: {A} fugge dal tetto e lo studio è perso."],
      ferito: ["{A} scappa dal blitz calpestando una tavolozza: le orme colorate si seguono fino in strada."],
      male: ["Il cane poliziotto lecca la vernice fresca, poi la caviglia di {A} dietro la tela: arrivano le manette."] } },
    "Luna Park Chiuso": { perquisizione: {
      ok: ["Nella casa degli specchi gli agenti vedono venti {A}, sbattono contro i vetri e rinunciano.",
        "Gli agenti cercano {A}, ma il trenino vuoto parte per sbaglio e passano la mattina a rincorrere quello."],
      perde: ["Spento il quadro elettrico, gli agenti frugano ogni giostra: {A} scavalca il muro e non torna."],
      ferito: ["La giostra dei cavalli si accende mentre passa {A}: un passante filma tutto e il video va in caserma."],
      male: ["{A} scappa sul trenino, che però gira in tondo e torna davanti al commissario: fine corsa in caserma. ¦ Biglietto di sola andata."] },
      retata: {
      ok: ["A mezzanotte le giostre si accendono da sole, abbagliano la squadra e {A} sparisce nel caos.",
        "I cani seguono l'odore dello zucchero filato fino a un carretto vuoto: la retata si ferma lì, lontano da {A}."],
      perde: ["Le torce setacciano le giostre: {A} scappa dal tunnel dell'amore e quel posto ormai è bruciato."],
      ferito: ["Nella fuga notturna {A} lascia il biglietto della ruota panoramica con la data: la polizia prende nota."],
      male: ["Il carillon della giostra parte nel buio: le torce arrivano e {A} passa la notte in questura."] } },
    "Panificio di Notte": { perquisizione: {
      ok: ["Agli agenti arriva focaccia calda dal fornaio: mangiano e si dimenticano di cercare {A}.",
        "Con il cappello bianco {A} impasta accanto al fornaio: gli agenti vedono due fornai e se ne vanno."],
      perde: ["La polizia vuole spostare i sacchi di farina uno a uno: {A} scappa dal retro e il forno è perso."],
      ferito: ["Nella farina sul pavimento resta l'impronta delle scarpe di {A}, che il commissario misura con calma."],
      male: ["{A} starnutisce in mezzo alla farina: si alza una nuvola bianca e il commissario arresta chi c'è sotto."] },
      retata: {
      ok: ["I cani entrano di notte, fiutano il forno acceso e vanno solo verso i cornetti, lasciando in pace {A}. ¦ Il dovere può aspettare.",
        "Il fornaio scuote i sacchi e le torce del blitz si perdono nella nuvola di farina: {A} non si vede."],
      perde: ["Il blitz sveglia il quartiere intero: {A} fugge tra i banchi e al panificio non si torna più."],
      ferito: ["{A} scappa dal blitz lasciando un grembiule con dentro il portafoglio: ora gli agenti hanno il nome."],
      male: ["Alle tre il fornaio urla che c'è qualcuno sui sacchi: la squadra porta {A} in caserma."] } },
    "Dentro un Pupazzo di Neve": { perquisizione: {
      ok: ["I poliziotti chiedono di {A} a un pupazzo di neve e ridono: il pupazzo resta zitto e loro vanno.",
        "Due bambini mettono la sciarpa al pupazzo davanti agli agenti, che passano oltre senza sospettare di {A}. ¦ Meno male: faceva freddo."],
      perde: ["Il sole scioglie il pupazzo a metà controllo: {A} scappa grondando acqua e di neve non ne resta."],
      ferito: ["Un agente scatta una foto al pupazzo e nota due occhi veri dietro al carbone: sono di {A}. ¦ Il carbone non sbatte le palpebre."],
      male: ["Il pupazzo starnutisce davanti al commissario e perde la carota: sotto c'è {A}, che va in caserma."] },
      retata: {
      ok: ["Di notte la squadra corre nel cortile, urta il pupazzo, si scusa al buio e tira dritto senza {A}. ¦ La buona educazione anche al buio.",
        "I cani fiutano il pupazzo, sentono solo neve e fanno la pipì altrove: {A} resiste al freddo. ¦ Per fortuna."],
      perde: ["Un cane del blitz morde la carota e il pupazzo crolla: {A} si dà alla fuga e il rifugio è andato."],
      ferito: ["Scappando dalle torce, {A} lascia nella neve il cappellino col nome della squadra di calcetto."],
      male: ["Le torce illuminano un pupazzo che batte i denti dal freddo: {A} esce dalla neve e va in questura."] } },
    "Cestone dei Panni Sporchi": { perquisizione: {
      ok: ["L'agente solleva il coperchio del cestone, sente i calzini e richiude di scatto: {A} si salva. ¦ Nessun agente è pagato abbastanza.",
        "Il poliziotto vede due occhi di {A} tra i panni sporchi, si convince di aver sognato e se ne va."],
      perde: ["La polizia rovescia i cestoni di casa: {A} salta fuori, corre in strada e quel rifugio è bruciato."],
      ferito: ["{A} scappa dal cestone con un calzino rosso in testa: un vicino nota la faccia e la descrive."],
      male: ["La nonna rovescia il cestone per fare il bucato davanti al commissario: esce {A}, che va in questura."] },
      retata: {
      ok: ["Il cane del blitz infila il muso nel cestone, ci ripensa per la puzza e scappa: {A} respira piano. ¦ Anche il cane ha dei limiti.",
        "La squadra al buio butta le giacche bagnate nel cestone per non inciampare e copre per bene {A}. ¦ Un piumone gratis."],
      perde: ["Il cestone finisce in caserma come prova: {A} salta fuori per strada e addio nascondiglio."],
      ferito: ["Scappando di notte, {A} trascina un lenzuolo col nome ricamato: la polizia lo raccoglie."],
      male: ["Uno starnuto fa saltare il coperchio in piena notte: la torcia punta {A}, che dorme in caserma."] } },
    "Sotto il Tappeto": { perquisizione: {
      ok: ["Gli agenti vedono un bozzo nel salotto, pensano al gatto di casa e girano intorno a {A} per non svegliarlo. ¦ La casa non ha un gatto.",
        "La padrona di casa urla che il tappeto è persiano: nessun agente osa toccarlo e {A} resta sotto. ¦ Guai a lasciare l'impronta."],
      perde: ["Il tappeto parte per la lavanderia proprio oggi: {A} scappa dalla porta e il rifugio non c'è più."],
      ferito: ["Il poliziotto inciampa nel bozzo: {A} scappa, ma lui ha visto bene la faccia e prende appunti."],
      male: ["L'agente passa l'aspirapolvere sul bozzo, il bozzo tossisce e salta fuori {A}, che finisce in questura. ¦ Aveva pulito troppo bene."] },
      retata: {
      ok: ["Un agente inciampa sul tappeto nel buio, dà la colpa al collega e nessuno scopre {A}.",
        "Il cane del blitz si accoccola sopra il bozzo caldo, gli agenti lo lasciano dormire e {A} non fiata."],
      perde: ["La squadra arrotola il tappeto per portarlo in caserma: {A} scivola fuori e scappa senza niente."],
      ferito: ["Sfuggendo alle torce, {A} lascia sotto il tappeto il cellulare con la foto di famiglia."],
      male: ["La polvere fa tossire il bozzo proprio sotto la torcia: {A} finisce la nottata in commissariato."] } },
    "Dentro la Fontana": { perquisizione: {
      ok: ["{A} sta in mezzo alla fontana con la bocca che spruzza: gli agenti ammirano la statua e passano oltre. ¦ Qualcuno ha chiesto chi fosse l'autore.",
        "I turisti lanciano monetine addosso alla nuova statua: la polizia si mette in fila e non cerca più {A}."],
      perde: ["Il comune svuota la fontana per cercare la refurtiva: {A} scappa e lì dentro non ci si nasconde più."],
      ferito: ["Un turista fotografa la statua che strizza l'occhio e porta la foto in caserma: era {A}."],
      male: ["I pesci rossi fanno solletico, la statua ride in mezzo alla piazza e gli agenti arrestano {A}. ¦ Le statue serie non soffrono il solletico."] },
      retata: {
      ok: ["Le torce del blitz illuminano una statua gocciolante e nessuno la guarda due volte: {A} resta lì.",
        "Il cane poliziotto si tuffa dietro un pesce rosso, la squadra lo ripesca ridendo e scorda {A}."],
      perde: ["Gli agenti di guardia accendono i riflettori sulla fontana: {A} scappa e non ci si può più tornare."],
      ferito: ["Fradicie, le orme di {A} vanno dalla fontana fino al portone di casa: la polizia le segue al mattino."],
      male: ["La torcia vede la statua che trema dal freddo: il capo pattuglia tende la mano e {A} sale in volante."] } },
    "Dietro una Statua": { perquisizione: {
      ok: ["Gli agenti contano tre braccia sulla statua, pensano all'arte moderna e non cercano {A} lì dietro. ¦ E uno ha pure applaudito.",
        "Una comitiva di turisti circonda la statua per le foto: la polizia non riesce a passare e rinuncia a {A}."],
      perde: ["Il comune copre la statua per restaurarla: {A} scivola via e dietro non ci si può più stare."],
      ferito: ["Un turista fotografa la statua e nella foto spunta la testa di {A}: la foto finisce in caserma."],
      male: ["Un piccione becca la testa di {A}, che agita le braccia: il commissario vede la statua muoversi e arresta."] },
      retata: {
      ok: ["La torcia illumina la statua, l'agente vede un'ombra in più e conclude che è la sua: {A} resta lì. ¦ Buonanotte, ombra.",
        "Il cane del blitz fa la pipì sul piedistallo e riparte: nessuno guarda la schiena della statua dove c'è {A}. ¦ Anche le statue hanno un retro."],
      perde: ["La squadra presidia la piazza tutta la notte: {A} se ne va a passettini e la statua non serve più."],
      ferito: ["Scappando al buio {A} perde una scarpa ai piedi della statua: la polizia la mette in busta."],
      male: ["Un faro del blitz gira sulla piazza e disegna un'ombra con due teste: la squadra arresta {A}. ¦ Una era di troppo."] } },
    "Carrello del Supermercato": { perquisizione: {
      ok: ["La polizia cerca {A} tra le corsie, ma nessuno fruga nel carrello col cartello «tre per due». ¦ Sotto c'era la sorpresa.",
        "Una signora spinge il carrello di {A} fino al parcheggio e la pattuglia le fa largo, pensando alla spesa. ¦ La spesa degli altri non si tocca."],
      perde: ["La cassiera vuole la monetina indietro e ribalta tutto: {A} scappa e il carrello resta al negozio."],
      ferito: ["Alla cassa il lettore suona sulla tessera punti di {A}: il nome finisce dritto alla polizia."],
      male: ["Un agente vuole fare la spesa col carrello, lo trova pesante, scava tra le offerte e arresta {A}. ¦ Prezzo di listino: la libertà."] },
      retata: {
      ok: ["Nel parcheggio di notte le torce passano su cento carrelli uguali: quello di {A} si confonde col mucchio. ¦ Parcheggio anonimo.",
        "Il cane del blitz scappa con le salsicce in offerta, la squadra lo insegue e lascia il carrello di {A}."],
      perde: ["Durante il blitz il carrello rotola giù per la rampa: {A} salta fuori e addio nascondiglio."],
      ferito: ["Il carrello di {A} cigola via dal blitz e perde il portachiavi col nome: un agente lo raccoglie."],
      male: ["La ruota storta fa girare il carrello in tondo davanti alle torce: {A} finisce la corsa in volante."] } },
    "Cabina della Spiaggia": { perquisizione: {
      ok: ["Gli agenti aprono una cabina sì e una no, sbagliano il conto e saltano proprio quella di {A}.",
        "Alla porta della cabina {A} risponde «occupato, mi cambio!» e gli agenti vanno avanti."],
      perde: ["Le chiavi di tutte le cabine finiscono sequestrate: {A} esce dal retro e lì non entra più."],
      ferito: ["Davanti alla cabina resta il costume di {A} col nome cucito dentro: la polizia lo raccoglie."],
      male: ["Il vento sbatte la porta davanti al commissario: dentro c'è {A} in mutande, e si va in questura. ¦ Foto segnaletica indimenticabile."] },
      retata: {
      ok: ["Con le torce le cabine sembrano tutte uguali: gli agenti aprono la stessa tre volte e saltano {A}. ¦ Sempre vuota, sempre stupiti.",
        "I cani scavano la sabbia davanti alle porte, trovano un secchiello e fanno festa, lasciando stare {A}. ¦ Il reperto più importante della notte."],
      perde: ["La squadra abbatte le porte vecchie per guardare meglio: {A} fugge in spiaggia e la cabina non c'è più."],
      ferito: ["{A} scappa di notte lasciando in cabina la chiave con la targhetta: il numero è nel registro."],
      male: ["La porta cigola nel silenzio della spiaggia: le torce la aprono in un attimo e {A} va in caserma."] } },
    "Aiuola Spartitraffico": { perquisizione: {
      ok: ["La volante fa tre giri di rotatoria cercando {A}, ma guarda solo le uscite e mai le margherite. ¦ Le margherite ringraziano.",
        "In mezzo all'aiuola {A} resta immobile come un cespuglio: la polizia la attraversa senza farci caso."],
      perde: ["Arriva il giardiniere col tosaerba: {A} deve scappare e l'aiuola, ormai rasata, non protegge più."],
      ferito: ["Un automobilista col telefono filma un cespuglio che si gratta: la polizia riconosce la faccia di {A}."],
      male: ["Il commissario è fermo al semaforo, guarda l'aiuola, riconosce {A} e scende con le chiavi delle manette. ¦ Il semaforo è durato abbastanza."] },
      retata: {
      ok: ["Il blitz circonda le case intorno alla rotatoria, mentre {A} dorme beatamente in mezzo al verde.",
        "I cani non vogliono attraversare la strada di notte: la squadra li segue altrove e l'aiuola di {A} si salva."],
      perde: ["Il comune accende i nuovi lampioni della rotatoria: nell'aiuola ormai si vede tutto e {A} scappa via."],
      ferito: ["Fuggendo dalle torce {A} lascia tra le margherite la carta d'identità: ora gli agenti hanno il nome."],
      male: ["I fari delle volanti girano intorno alla rotatoria e illuminano {A} in piedi fra i fiori: arresto."] } },
    "Dietro la Lavagna": { perquisizione: {
      ok: ["Sotto la lavagna spuntano due scarpe, ma l'agente si ricorda della sua maestra e non osa guardare {A}. ¦ Trauma delle elementari.",
        "La lavagna è piena di problemi di matematica: gli agenti la evitano per paura, e {A} passa la verifica. ¦ Le frazioni fanno paura a tutti."],
      perde: ["Il bidello porta via la lavagna con le rotelle: da dietro compare {A}, che deve darsela a gambe."],
      ferito: ["Un agente legge sulla lavagna «{A} era qui» col gesso: non trova nessuno, ma prende nota."],
      male: ["Il commissario interroga in classe, la polvere di gesso fa starnutire {A}: fine della lezione, in questura. ¦ Voto: insufficiente."] },
      retata: {
      ok: ["Di notte le torce vedono due scarpe sotto la lavagna, gli agenti le credono dimenticate e {A} resta lì.",
        "Il cane del blitz sbuffa sul gesso, tossisce e trascina tutti fuori dall'aula, lontano da {A}."],
      perde: ["La squadra usa la lavagna come prova e la porta via: {A} corre fuori e il rifugio non c'è più."],
      ferito: ["Nella fuga notturna {A} striscia contro la lavagna e si porta addosso il gesso: lascia orme bianche."],
      male: ["Il gesso stride nel buio: la torcia trova due scarpe che tremano e {A} finisce in questura."] } },
    "Frigorifero Spento": { perquisizione: {
      ok: ["L'agente apre il frigo per uno spuntino, vede una maglia vecchia e richiude: non si accorge di {A}. ¦ Di commestibile, niente.",
        "La porta del frigo si apre da sola davanti agli agenti: pensano che sia rotto e non guardano dove sta {A}."],
      perde: ["Il frigo finisce in discarica il giorno della visita: {A} salta fuori e il nascondiglio non esiste più."],
      ferito: ["La calamita del viaggio di nozze cade dal frigo: la polizia la studia e risale al nome di {A}."],
      male: ["Lo sportello si apre in faccia al commissario: tra i ripiani c'è {A} col cappotto. Questura."] },
      retata: {
      ok: ["La squadra scende in cantina al buio, vede un frigo spento, pensa al solito catorcio e {A} respira. ¦ In cantina ce ne sono a decine.",
        "Il cane fiuta la porta del frigo, sente solo vecchio formaggio e si gira schifato: {A} resta lì. ¦ Stagionatura eccessiva."],
      perde: ["Il blitz sequestra il frigo e lo carica sul furgone: {A} scivola fuori prima del viaggio."],
      ferito: ["Scappando al buio dalla cantina, {A} lascia tra i ripiani un biglietto con il suo numero di casa."],
      male: ["Nel buio della cantina il frigo cigola: tre torce si accendono e {A} finisce in guardina."] } },
    "Sotto il Palco del Concerto": { perquisizione: {
      ok: ["La polizia chiede di {A} ai tecnici del palco, ma il rimbombo copre le parole: rispondono di no a caso. ¦ Nessuno aveva capito la domanda.",
        "Gli agenti guardano sotto il palco, partono i coriandoli in faccia e rinunciano senza aver visto {A}."],
      perde: ["I tecnici smontano il palco proprio durante i controlli: {A} scappa dietro le transenne e addio rifugio."],
      ferito: ["{A} scappa dal palco coperto di coriandoli, che lasciano una scia colorata fino a casa sua."],
      male: ["Il microfono porta in piazza il russare di {A}: gli agenti seguono il suono e arrivano le manette."] },
      retata: {
      ok: ["I cani entrano di notte sotto il palco, partono le prove audio e scappano: {A} resta tra i cavi. ¦ Il rock non piace ai cani.",
        "Le torce si perdono tra i tralicci del palco, fanno giochi di luce e la squadra balla invece di cercare {A}. ¦ Il commissario ha fatto pure il trenino."],
      perde: ["Il palco diventa scena del crimine: {A} esce dal retro e non può più tornare."],
      ferito: ["Nella fuga notturna, {A} perde il braccialetto del concerto col suo codice: la polizia lo legge."],
      male: ["Sotto il palco parte la prova luci in piena notte: un faro centra {A}, che va dritto in guardina."] } },
    "Costume della Mascotte": { perquisizione: {
      ok: ["La polizia cerca {A} allo stadio, ma la mascotte fa la danza della squadra e gli agenti ballano con lei. ¦ Il commissario conosce tutti i passi.",
        "Un agente chiede una foto col volpone: {A} posa, fa il pollice su, e l'agente se ne va contento. ¦ La foto è appesa in commissariato."],
      perde: ["Il caldo nel costume è troppo: {A} lo abbandona in spogliatoio e scappa, e la mascotte resta lì."],
      ferito: ["Il volpone saluta gli agenti con la mano e mostra il tatuaggio di {A} sul polso: ne prendono nota."],
      male: ["{A} si toglie la testa di volpe per respirare davanti al commissario: dritti in caserma."] },
      retata: {
      ok: ["Il blitz vede una volpe gigante che dorme sul divano, pensa a un peluche e non sveglia {A}. ¦ Un peluche che russa.",
        "I cani abbaiano alla coda del volpone e la addentano per gioco: gli agenti li richiamano e scordano {A}."],
      perde: ["Un cane strappa la coda al costume: {A} scappa in mutande e la mascotte ormai è da buttare."],
      ferito: ["Scappando di notte, {A} lascia la testa di volpe con dentro l'abbonamento allo stadio col nome."],
      male: ["Una torcia illumina un volpone che si gratta il naso: sotto la testa c'è {A}, che va in caserma."] } },
    "Ascensore a Vetri": { perquisizione: {
      ok: ["Gli agenti salgono le scale mentre l'ascensore scende: {A} si sdraia sul fondo e nessuno lo vede. ¦ Sul fondo il vetro non arriva.",
        "Un turista schiaccia tutti i pulsanti: l'ascensore va su e giù e gli agenti si stufano di aspettare {A}."],
      perde: ["Il portiere blocca l'ascensore per i controlli: {A} scappa da un'uscita di piano e lì non torna."],
      ferito: ["Salendo nell'ascensore di vetro {A} saluta per sbaglio il commissario, che ora ricorda la faccia."],
      male: ["L'ascensore si ferma al piano terra davanti a sei poliziotti, che aprono e portano via {A}. ¦ Piano terra, fine corsa."] },
      retata: {
      ok: ["Gli agenti corrono su per le scale mentre {A} scende in ascensore: arrivati in cima sudati, rinunciano.",
        "A luci spente l'ascensore fermo tra due piani sembra vuoto: le torce puntano altrove, {A} la scampa."],
      perde: ["Gli agenti fanno staccare la corrente al palazzo: {A} esce dal tetto dell'ascensore, che resta fermo lì."],
      ferito: ["Fuggendo dall'ascensore, {A} lascia sui vetri la forma delle mani: la polizia prende le impronte."],
      male: ["Una torcia illumina l'ascensore di vetro: {A} si vede benissimo e finisce in questura."] } },
    "Barile di Legno": { perquisizione: {
      ok: ["Il cantiniere giura che il barile è pieno di vino buono: l'agente non osa aprirlo e {A} la scampa.",
        "La polizia bussa sul barile, sente un rumore strano, pensa che il vino fermenti e lascia stare {A}."],
      perde: ["Proprio oggi il barile viene venduto: {A} scappa mentre lo caricano sul camion."],
      ferito: ["Il barile rotola in strada davanti agli agenti: {A} fugge, ma perde la tessera col nome."],
      male: ["Il tappo salta, dal buco spunta il naso di {A} e il commissario porta il barile in questura. ¦ Il naso non era d'annata."] },
      retata: {
      ok: ["I cani entrano di notte in cantina, l'odore di vino copre tutto e nessuno fiuta {A} nel barile.",
        "Le torce passano su cinquanta barili tutti uguali: gli agenti ne aprono due, poi salgono senza {A}. ¦ La sete ha vinto sull'indagine."],
      perde: ["La squadra rompe il barile per cercare il bottino: {A} salta fuori di corsa e restano solo i pezzi."],
      ferito: ["Al blitz {A} scappa lasciando nel barile un fazzoletto con le iniziali: la polizia lo raccoglie."],
      male: ["Nella notte il barile rotola fino agli stivali del commissario: dentro c'è {A}, che va in guardina."] } },
    "Nave dei Pirati del Parco Giochi": { perquisizione: {
      ok: ["I bambini della nave ordinano agli agenti di camminare sull'asse: la polizia ride, scende e scorda {A}. ¦ Ordini sono ordini.",
        "{A} mette la bandana e gioca ai pirati coi bimbi: gli agenti vedono un genitore e se ne vanno. ¦ Nessuno disturba un genitore che gioca."],
      perde: ["Il comune chiude la nave per sicurezza: {A} scende dallo scivolo e il rifugio non c'è più."],
      ferito: ["Un bambino grida «il pirata {A} è qui!»: la fuga riesce, ma adesso gli agenti hanno il nome."],
      male: ["Il commissario segue i bambini fino al «prigioniero del tesoro»: è {A}, che finisce in caserma."] },
      retata: {
      ok: ["Gli agenti salgono sulla nave al buio, scivolano giù dallo scivolo uno dopo l'altro e non trovano {A}. ¦ Collaudo completato.",
        "La bandiera dei pirati sventola nel buio: i cani abbaiano solo a quella e nessuno bada a {A} sotto."],
      perde: ["Il blitz svuota il parco giochi: {A} scappa dallo scivolo e la nave finisce sotto sequestro."],
      ferito: ["{A} scappa dalla nave e lascia sul ponte la benda da pirata con il nome scritto dalla maestra."],
      male: ["{A} urta la campana della nave nel buio: rintocca forte e gli agenti arrivano di corsa ad arrestare."] } },
    "Sotto il Banco del Mercato": { perquisizione: {
      ok: ["Il venditore urla «pomodori!» così forte che gli agenti scappano senza cercare {A} sotto il banco. ¦ Con l'offerta del giorno.",
        "La polizia solleva la tovaglia, trova cassette di pomodori e non si accorge che dietro c'è {A}."],
      perde: ["Il mercato chiude e il banco se ne va sul camion: {A} scende al volo e il nascondiglio va via."],
      ferito: ["La bilancia segna un peso strano: {A} scappa, ma il venditore descrive la faccia agli agenti."],
      male: ["Il commissario compra pomodori, sotto il banco afferra una caviglia: era di {A}, che va in questura."] },
      retata: {
      ok: ["I cani poliziotto si tuffano tra le cassette marce e sono troppo presi dall'odore per annusare {A}.",
        "La squadra inciampa nei pomodori, scivola in fila e si ritira: {A} resta sotto il banco a guardare."],
      perde: ["Gli agenti smontano tutti i banchi della piazza: {A} fugge tra le cassette e il rifugio non c'è più."],
      ferito: ["Fuggendo al buio, {A} pesta i pomodori: le scarpe rosse finiscono nel rapporto."],
      male: ["La torcia vede due piedi dietro la tovaglia: {A} esce a mani alzate e sale in volante."] } },
    "In Fila alle Poste": { perquisizione: {
      ok: ["La polizia cerca {A} alle poste, ma in fila nessuno alza gli occhi: tutti guardano il numerino. ¦ È la legge non scritta delle poste.",
        "Gli agenti fanno per passare davanti a tutti: la fila insorge e li rimanda indietro, lontano da {A}. ¦ «C'è la coda!»"],
      perde: ["Chiamano il numero di {A} mentre la polizia guarda lo sportello: tocca scappare e addio posto."],
      ferito: ["{A} se ne va, ma il numerino ha l'orario: la polizia trova il video con la faccia allo sportello."],
      male: ["Dopo due ore chiamano {A} ad alta voce col nome intero: il commissario in fila si volta e arresta. ¦ Aveva il numero dopo."] },
      retata: {
      ok: ["In piena notte il blitz trova gente che dorme in coda alle poste e non vuole svegliare {A}.",
        "I cani annusano la fila notturna, si addormentano pure loro dalla noia e {A} avanza di un posto. ¦ Il posto avanzato vale oro."],
      perde: ["Per ordine degli agenti la coda si scioglie: {A} scappa e il posto, preso in tre ore, va perso."],
      ferito: ["Scappando dal blitz nella coda notturna, {A} perde il modulo compilato: c'è scritto tutto."],
      male: ["Il totem chiama ad alta voce il numero di {A}: le torce si voltano e si finisce in commissariato."] } }
  },

  // ---------------- quando il posto è vuoto (la Mente che ha mollato, il travestimento strappato, a piedi, senza nascondiglio) ----------------
  senza: {
    caveau: {
      ok: ["Senza la Mente {A} trova il manuale del caveau in un cassetto: la prima combinazione è quella giusta.",
        "{A} prova la data di nascita del direttore, scritta su un biglietto vicino al telefono: il caveau si apre. ¦ Che fantasia.",
        "Il caveau è vecchio e {A} lo apre con un cacciavite e tanta pazienza: nessun allarme, nessun testimone.",
        "{A} aspetta il cambio di turno e apre il caveau mentre le guardie sono alla macchinetta del caffè.",
        "La porta del caveau è socchiusa per le pulizie: {A} saluta, entra ed esce con un sacco in più."],
      ferito: ["Nel caveau {A} appoggia la mano sul vetro per sbaglio: l'impronta resterà lì fino a domani.",
        "La telecamera del caveau si riaccende un secondo prima dell'uscita e inquadra bene la faccia di {A}.",
        "{A} dimentica un guanto sul bancone del caveau: sul polsino c'è ricamato il nome. ¦ Un regalo della nonna.",
        "Fatto il colpo, {A} lascia un bigliettino «grazie» per la banca: la calligrafia è subito riconoscibile.",
        "{A} firma il registro delle visite per educazione. Il commissario apprezza la bella grafia."]
    },
    indagine: {
      ok: ["Senza la Mente {A} cancella le tracce con un panno e candeggina: il commissario trova solo odore di pulito.",
        "{A} si costruisce un alibi al cinema: biglietto, scontrino dei popcorn e foto col cassiere sono perfetti.",
        "Il commissario cerca prove, ma {A} ha pulito ogni angolo e rifatto il letto. ¦ Sembra la casa di una nonna.",
        "{A} manda il commissario sulla pista di un pensionato con la stessa giacca: indizio sbagliato.",
        "{A} porta i pasticcini in commissariato e chiede come va l'indagine. ¦ Va malissimo, per fortuna.",
        "Il commissario bussa per due domande: {A} ne fa venti a lui, e la visita finisce lì."],
      ferito: ["Il commissario trova per terra un biglietto della metro: dietro c'è scritto il numero di telefono di {A}.",
        "{A} cancella tutte le impronte tranne una: quella sul bicchiere dell'acqua, ora al laboratorio.",
        "Un vicino racconta che di notte {A} usciva con un borsone: ora la polizia ha un testimone.",
        "{A} dimentica di cancellare la cronologia del telefono: c'è scritto «come aprire un caveau». ¦ Con tanto di punto interrogativo.",
        "Nella tasca di una giacca in lavanderia c'è la pianta della banca: la ricevuta porta il nome di {A}.",
        "Il commissario interroga il pappagallo dei vicini, che ripete due parole: «caveau» e {A}."],
      male: ["Il commissario mette insieme le tracce, sorride e invita {A} a sedersi: manette alla fine del caffè.",
        "Senza una mente che pianifichi, l'alibi di {A} regge dieci minuti: il commissario lo smonta con una domanda.",
        "L'alibi di {A} è un film, ma quella sera il cinema era chiuso: il commissario sorride e scattano le manette.",
        "L'impronta di una scarpa nel fango del giardino porta dritta a {A}: il commissario prepara le manette.",
        "Il commissario fa finta di andarsene, poi si gira: «Un'ultima domanda». Per {A} è davvero l'ultima.",
        "{A} ha un alibi per ogni ora della notte, tranne quella giusta. Manette.",
        "{A} butta via la prova nel cestino sotto casa. È il cestino che il commissario stava guardando."]
    },
    blocco: {
      ok: ["{A} arriva al blocco col grembiule da panettiere e la borsa del pane: vedono un fattorino in ritardo.",
        "Con il traffico fermo al blocco, {A} chiede a un poliziotto la strada per il mare. ¦ Lui gliela spiega.",
        "{A} si accoda a una comitiva di turisti: i poliziotti controllano il primo e il resto del gruppo passa.",
        "{A} finge una telefonata e si allontana con il telefono incollato all'orecchio: nessuno ferma chi parla così.",
        "{A} offre caffè caldo a tutto il posto di blocco: i bicchieri tornano indietro, i documenti nessuno li chiede.",
        "Al blocco comincia a diluviare: gli agenti restano in macchina e {A} passa sotto un ombrello."],
      ferito: ["Al blocco il poliziotto chiede i documenti, ma {A} finge di cercarli: il volto è già nella foto di servizio.",
        "{A} supera il blocco a viso scoperto: un agente guarda due secondi di troppo e prende appunti.",
        "Un poliziotto scatta una foto al posto di blocco: sullo sfondo, nitido, si riconosce {A}.",
        "Al blocco {A} dà un nome falso: l'agente lo scrive sul registro con tanto di descrizione.",
        "L'agente chiede a {A} di sorridere per una foto ricordo del turno: la foto finisce in bacheca.",
        "{A} passa il blocco, ma lascia cadere la tessera della biblioteca: ora la polizia ha un nome."],
      male: ["Al blocco nessun travestimento copre {A}: il poliziotto confronta la foto e scattano le manette.",
        "{A} cerca di nascondersi tra le auto del blocco, ma il cane poliziotto abbaia e fa strada alle manette.",
        "Il capo del blocco ha buona memoria per le facce: guarda {A}, sorride e prende le manette dal cruscotto.",
        "{A} si fa strada tra le auto in coda: per i poliziotti è una scorciatoia sospetta e arrivano le manette.",
        "{A} saluta l'agente con troppo entusiasmo: borsa aperta, bottino in vista, manette.",
        "Il cane del blocco si siede davanti a {A} e non si sposta più. Gli agenti capiscono: manette.",
        "{A} fischietta passando il blocco. È la sigla dell'allarme della banca: manette."]
    },
    identikit: {
      ok: ["Il telegiornale mostra un identikit così vago che somiglia a mezza città: nessuno guarda {A}.",
        "In tv appare una foto sfocata del colpo: {A} si guarda allo specchio e non si riconosce nemmeno.",
        "La telecamera ha ripreso solo il cappuccio di {A}: l'identikit è una felpa grigia, come ne portano in tremila.",
        "{A} guarda il telegiornale sul divano: l'identikit mostra una persona più alta e con i baffi.",
        "Il disegnatore della polizia ha avuto una brutta giornata: l'identikit di {A} sembra una patata.",
        "In tv l'identikit va in onda durante la finale: nessuno lo guarda e {A} cena in pace."],
      ferito: ["Il telegiornale mostra uno zaino con una toppa riconoscibile: è di {A} e le telefonate alla polizia sono tre.",
        "Un telespettatore chiama in diretta: ha visto {A} al bar e ricorda la giacca. ¦ Voleva il premio in denaro.",
        "L'identikit è sbagliato in tutto tranne gli occhiali: ora la polizia guarda tutti quelli che somigliano a {A}.",
        "Un negoziante riconosce il cappotto venduto a {A} la settimana scorsa e chiama il numero in sovrimpressione.",
        "Una vecchia compagna di classe vede l'identikit e tira fuori l'annuario: a pagina dodici c'è {A}.",
        "Al telegiornale si vede il passo di chi scappa: il barista dice che cammina così solo {A}."],
      male: ["Il telegiornale mostra una foto nitida di {A}: dopo cinque minuti la volante è sotto casa. Manette.",
        "Il commissario mette l'identikit accanto a {A} al bar: la somiglianza è perfetta e scattano le manette.",
        "{A} vede la propria foto in tv a casa di un amico, che telefona subito alla polizia. ¦ Che amici.",
        "Il volto di {A} è al telegiornale: il giornalaio, che ce l'ha davanti all'edicola, chiama la polizia. Manette.",
        "L'identikit finisce sul cartone del latte: a colazione tutto il condominio riconosce {A}. Manette.",
        "La foto passa sul maxischermo dello stadio. Sotto il maxischermo c'è {A} col panino. Manette.",
        "Il ritratto è così riuscito che {A} si ferma ad ammirarlo in vetrina. Alle spalle, la volante."]
    },
    inseguimento: {
      ok: ["{A} corre dietro un camion in manovra e svolta in un cortile: la volante, che non entra, frena alla cieca.",
        "La sirena si avvicina e {A} entra in un negozio, compra una sciarpa e ne esce con l'aria da cliente.",
        "{A} si infila in un parco pieno di runner: la volante cerca uno che scappa e ne vede cento che corrono.",
        "{A} sale sul primo autobus e si siede in fondo: la volante lo sorpassa. ¦ Biglietto vidimato.",
        "{A} si siede al tavolino di un bar e apre un giornale: la volante sfreccia via a sirene accese.",
        "Passa un corteo con la banda: {A} si mette in coda al trombone e la volante perde il conto."],
      ferito: ["{A} scavalca una recinzione e perde il portafoglio: un passante lo raccoglie e lo porta al commissariato.",
        "Un negoziante vede {A} correre e dà alla polizia una descrizione completa: persino il colore dei lacci.",
        "{A} corre sotto una telecamera di quartiere: l'immagine è nitida e il commissario la fa stampare.",
        "Una signora al balcone urla «è lì!» e indica {A} alla volante: tutta la via sa chi cercare.",
        "Nella corsa {A} perde una scarpa: la polizia la fa provare a mezza città. ¦ Come nelle favole.",
        "{A} salta su un bus turistico: la foto ricordo del giro finisce dritta sul tavolo del commissario."],
      male: ["{A} corre bene, ma la volante conosce il quartiere e aspetta in fondo al vicolo con le manette.",
        "A piedi {A} non ha scampo: il cane poliziotto trova la pista e il commissario arriva con le manette.",
        "{A} imbocca un vicolo che sembra la salvezza, ma è il retro della questura: il commissario apre la porta.",
        "Il fiatone arriva prima della sirena: {A} si ferma a respirare davanti alla volante e scattano le manette.",
        "{A} chiede un passaggio alla prima auto che si ferma. Ha il lampeggiante spento, ma ce l'ha: manette.",
        "A piedi {A} prende la scala mobile nel verso sbagliato: in cima gli agenti aspettano senza fretta.",
        "Il sacco del bottino ha un buco: la volante segue le monete e in fondo alla fila trova {A}."]
    },
    perquisizione: {
      ok: ["La polizia bussa e {A} apre in pigiama con un'aria assonnata: il poliziotto si scusa e passa alla porta dopo.",
        "Bussano alla porta mentre {A} è al supermercato: il poliziotto lascia un biglietto e se ne va.",
        "{A} nasconde il bottino nella lavatrice, tra i panni: la polizia guarda sotto il letto, ma non nel cestello.",
        "{A} finge un trasloco con scatoloni ovunque: i poliziotti aprono i primi tre, pieni di libri, e passano oltre.",
        "{A} apre la porta con un bambolotto in braccio: «Si è appena addormentato». Gli agenti escono piano piano.",
        "La polizia bussa durante il pranzo della domenica: {A} riempie i piatti e nessuno apre un cassetto."],
      ferito: ["La polizia non trova niente, ma sul tavolo c'è un biglietto della banca con il nome di {A}.",
        "Niente bottino, ma una scarpa con la polvere del caveau: la polizia nota che combacia con quella di {A}.",
        "Il vicino di casa dice alla polizia che di notte {A} esce con un borsone e rientra all'alba.",
        "Nella spazzatura di {A} c'è un sacchetto con le istruzioni di un trapano: il poliziotto le prende come prova.",
        "Gli agenti non trovano il bottino, ma il salvadanaio di {A} contiene lingotti piccoli piccoli: prendono nota.",
        "Un agente si siede sul divano e sente frusciare. {A} parla di foglie secche: lui lo scrive nel verbale."],
      male: ["{A} tiene il bottino sul tavolo come centrotavola: il poliziotto lo nota entrando e le manette scattano.",
        "La polizia perquisisce e trova una borsa piena di banconote sotto il letto di {A}: la prova è fatta.",
        "Senza nascondiglio il bottino sta nell'armadio di {A}: il cane poliziotto lo trova prima che la porta si apra.",
        "Il poliziotto apre il frigorifero e trova, tra le uova, una mazzetta di banconote: per {A} la cena è finita.",
        "Il bottino è nel forno. L'agente ha freddo e chiede a {A} di accenderlo. ¦ Banconote gratinate.",
        "{A} giura di non avere niente da nascondere, poi il lampadario cede sotto il peso dei sacchi. Manette.",
        "L'agente chiede un bicchiere d'acqua: {A} apre la credenza sbagliata e cadono le mazzette. Manette."]
    },
    retata: {
      ok: ["{A} spegne le luci quando bussano le torce e resta in silenzio sul divano: i poliziotti passano oltre.",
        "Il blitz parte dal palazzo accanto: {A} dorme e l'abbaiare del cane poliziotto è un rumore dei vicini.",
        "Durante il blitz {A} esce in pigiama tra i vicini in strada: i poliziotti cercano una fuga, non una vestaglia.",
        "I poliziotti irrompono nello scantinato sbagliato di un altro palazzo: {A} dorme e si sveglia a sirene finite.",
        "Il blitz suona al campanello sbagliato: risponde il vicino del terzo piano. {A} ascolta dal quinto.",
        "Alle torce {A} risponde col citofono: «Pizza non ne ho ordinata». La squadra va a chiedere al civico dopo."],
      ferito: ["Il cane poliziotto abbaia davanti alla porta di {A}: nessuno entra, ma ora la polizia osserva quell'indirizzo.",
        "Durante il blitz un poliziotto fotografa l'ingresso del palazzo: nello specchio c'è il riflesso di {A}.",
        "Le torce passano sul volto di {A} che dorme sul divano: un agente ricorda quel viso.",
        "Il blitz non trova niente, ma lascia un verbale con il nome di {A} sotto la voce «sospettati».",
        "Una torcia passa sulla cassetta delle lettere: il cognome di {A} finisce nel verbale.",
        "Il blitz va a vuoto, ma il cane poliziotto porta via una pantofola di {A} come ricordo."],
      male: ["Il cane poliziotto punta dritto al divano: sotto i cuscini c'è il bottino e sopra c'è {A}. Manette.",
        "I poliziotti sfondano la porta del retro proprio dove {A} cerca di uscire con la borsa: sorrisi e manette.",
        "La torcia illumina {A} che scende le scale con il sacco dei rifiuti pieno di banconote: manette.",
        "Il blitz arriva alle quattro: {A} guarda il telefono mentre le luci blu lampeggiano e scattano le manette.",
        "{A} esce dalla finestra con le lenzuola annodate e atterra tra le braccia della squadra. Manette.",
        "Le torce si spengono, {A} tira un sospiro di sollievo. Troppo forte: si riaccendono tutte. Manette.",
        "Il cane poliziotto porta alla squadra una banconota, poi un'altra: la fila finisce sotto il letto di {A}."]
    }
  },

  // ---------------- le frasi di riserva: quando un oggetto ha già detto tutte le sue in questo racconto (così niente si ripete uguale) ----------------
  ancora: {
    caveau: { ok: ["Il colpo fila liscio: {A} esce dal caveau senza lasciare nemmeno un'impronta."],
      ferito: ["Il colpo riesce, ma nel vetro della porta resta il riflesso di {A}."] },
    indagine: { ok: ["Il commissario rilegge gli appunti e torna al punto di partenza: su {A} non c'è una riga.",
        "La pista è fredda, il caffè pure: il commissario lascia stare {A} e va a casa."],
      ferito: ["Il commissario sottolinea un nome sul taccuino, due volte: è quello di {A}.",
        "Un dettaglio non torna, e il commissario attacca la foto di {A} alla lavagna."] },
    blocco: { ok: ["Stessi agenti, stesso saluto: ormai {A} al blocco è di casa.",
        "L'agente ha già visto {A} passare e non ha voglia di ricominciare: avanti."],
      ferito: ["Al blocco {A} passa, ma un agente rilegge il registro e segna una crocetta.",
        "La telecamera del casello riprende {A} da vicino: la foto è fin troppo buona."] },
    identikit: { ok: ["Al telegiornale la notizia dura dieci secondi: nessuno fa in tempo a pensare a {A}.",
        "In tv parlano del colpo, poi del meteo: di {A} non si ricorda nessuno."],
      ferito: ["Il nuovo identikit è più preciso del vecchio: ora somiglia davvero a {A}.",
        "Un testimone telefona al telegiornale e descrive {A} fino alle scarpe."] },
    inseguimento: { ok: ["La volante perde {A} nello stesso punto dell'altra volta. ¦ È un punto sfortunato.",
        "{A} conosce ogni scorciatoia, la volante no: la sirena si spegne in lontananza."],
      ferito: ["{A} semina la volante, ma un passante filma tutta la scena dal balcone.",
        "La volante resta indietro, ma l'agente ha visto bene {A} col binocolo."] },
    perquisizione: { ok: ["Gli agenti sono già stati qui: guardano dove hanno già guardato e {A} resta al sicuro.",
        "La polizia controlla in fretta, è quasi ora di cena: di {A} non trova traccia."],
      ferito: ["La polizia non trova {A}, ma trova una tazza di caffè tiepida: qualcuno c'è, e lo scrive nel verbale.",
        "Un agente raccoglie un bottone da terra: è della giacca di {A}."] },
    retata: { ok: ["Il blitz fa un gran baccano e non trova niente: {A} non si sveglia nemmeno.",
        "Le torce girano, i cani sbadigliano: anche stanotte {A} dorme in pace."],
      ferito: ["Il blitz va via a mani vuote, ma una torcia ha illuminato {A} per un secondo.",
        "Un cane si ferma a guardare verso {A}. L'agente non capisce, però prende nota del posto."] }
  },

  // ---------------- il finale (alba: l'ultima persona libera; elicottero: più d'una libera, un biglietto solo) ----------------
  finale: {
    alba: ["All'alba {A} è l'unica persona libera: amaca, noce di cocco e un'isola intera da godere in pace. ¦ Il commissario manda una cartolina.",
      "{A} apre un chiosco di gelati sull'isola con il bottino: il primo cliente paga con le conchiglie.",
      "Il sole sorge sulla spiaggia e {A} conta le monete: il bottino pesa meno della sabbia che ha nelle tasche.",
      "{A} spedisce una cartolina al commissario: «Qui il mare è bellissimo, la banca un po' meno».",
        "{A} compra la palma più alta dell'isola e ci appende l'amaca: la vista è libera, come chi ci dorme.",
        "Il commissario chiude il fascicolo con un sospiro. Dall'altra parte del mondo {A} apre un cocco. ¦ Rumore simile.",
        "{A} manda un mazzo di fiori alla banca: «Grazie di tutto». Il mittente non c'è. ¦ I fiori sono pagati, stavolta.",
        "Al bar dei ladri c'è una sedia vuota e una targhetta: «Qui sedeva {A}. L'ha fatta franca».",
        "Il giornale titola «Bottino svanito nel nulla». {A} lo usa per coprirsi dal sole.",
        "Sull'isola tutti salutano {A} per nome. Un nome diverso ogni settimana. ¦ Meglio così.",
        "{A} impara a pescare, a cucinare e a non rispondere al telefono. Il bottino basta per tutte e tre le cose.",
        "Un aereo lascia una scia bianca sopra la spiaggia. {A} alza il bicchiere: non manca nessuna banconota."],
    elicottero: ["Un solo biglietto per l'isola lontana: parte {A} con il sorriso e il bottino. A terra, a salutare: {B}.",
      "L'ultimo elicottero ha un solo posto libero e lo prende {A}. Sul prato, con la mano alzata: {B}.",
        "Resta un posto sul motoscafo e lo prende {A}, col bottino sulle ginocchia. Sul molo, col fazzoletto: {B}."]
  },

  // ---------------- 🍻✈️ gli eventi rari: {A} e {B} sono due persone ----------------
  // incontro = 🍻 il bar dei ladri: {A} ha le cose migliori, {B} prova a soffiargliene una (ruba e guai per posto: la cosa passa a {B}; guai = la
  // Mente scarsa di {A} combina il guaio; difende: il nascondiglio o la Mente di {A}, o la fortuna; allea: per stanotte si coprono a vicenda).
  // duello = ✈️ l'ultimo volo: {A} e {B} gli ultimi due, un posto solo (corsa = all'aeroporto, col mezzo o senza; scaletta = il controllo al
  // gate, col travestimento o senza; prima = {A} era arrivato per primo, dopo = {B} era arrivato prima ma al controllo fermano {B})
  eventi: {
    incontro: {
      intro: ["Nel bar dei ladri {A} e {B} alzano gli occhi dal bicchiere nello stesso momento: si guardano senza sbattere le palpebre.",
        "Al bancone del bar dei ladri {A} ordina un succo e {B} fa lo stesso: sorrisi tesi e occhi sulle borse.",
        "Il barista del bar dei ladri spegne la musica: {A} e {B} si riconoscono al primo sguardo.",
        "La porta del bar dei ladri si apre e {A} incontra {B}: un lungo silenzio e un tavolo con due sedie.",
        "{A} e {B} si ritrovano al tavolo accanto nel bar dei ladri: gli sguardi vanno di sbieco alle borse.",
        "Al bar dei ladri c'è un solo tavolo libero: {A} e {B} lo prendono insieme, ognuno con la borsa tra i piedi.",
        "Al bar dei ladri {A} racconta il colpo un po' troppo forte. Dal tavolo accanto {B} ascolta ogni parola.",
        "{A} entra nel bar dei ladri per un panino. {B} ha già mangiato, ma la borsa sul tavolo mette appetito."],
      ruba: {
        mente: ["{B} offre un caffè alla Mente di {A} e una parte in più del bottino: a fine caffè la Mente cambia banda.",
          "{B} sussurra un piano migliore alla Mente di {A}: la Mente prende appunti, si alza e va a sedersi con {B}.",
          "Alla Mente di {A} piace la proposta di {B}: un contratto scritto su un tovagliolo e una stretta di mano.",
        "{B} mostra alla Mente di {A} un piano con le figure a colori: la Mente si commuove e cambia tavolo.",
        "{B} fa i complimenti giusti alla Mente di {A}. Nessuno glieli faceva da anni: la banda è cambiata."],
        travestimento: ["{B} si fa prestare il travestimento di {A} «per una foto» ed esce dal retro: ora è suo.",
          "{B} scambia la borsa del travestimento di {A} con una identica piena di stracci: il travestimento ora è suo.",
          "{B} propone una scommessa e la vince: premio, il travestimento di {A}, da indossare subito.",
        "{B} esce dal bagno del bar col travestimento di {A} addosso. Sta così bene che nessuno dice niente."],
        fuga: ["{B} chiede di vedere le chiavi del mezzo di {A} per curiosità: un attimo dopo le chiavi sono in tasca a {B}.",
          "{B} offre di tenere d'occhio il mezzo mentre {A} ordina da bere: quando torna, il mezzo è già partito con {B}.",
          "{B} paga da bere a tutto il bar e vince il mezzo di {A} a una partita di carte: lo scambio è regolare.",
        "{A} lascia il mezzo in doppia fila davanti al bar. {B} si offre di spostarlo, e lo sposta davvero tanto."],
        nascondiglio: ["{B} scopre l'indirizzo del nascondiglio di {A} da una cartolina lasciata sul bancone e va a prenderne possesso.",
          "{B} convince il proprietario del nascondiglio di {A} che è tutto in regola e si fa dare le chiavi.",
          "Il nascondiglio di {A} passa a {B} con una stretta di mano e un'aria innocente. ¦ Il contratto era a voce.",
        "{B} chiede a {A} un posto tranquillo per una notte. Al mattino il posto è occupato, e la serratura è nuova."]
      },
      guai: {
        mente: ["La Mente scarsa di {A} si lascia sfuggire il piano con {B} dopo un bicchiere: ora la Mente lavora per {B}.",
          "La Mente di {A} sbaglia tavolo, si siede con {B} e comincia a pianificare: il piano ora è di {B}."],
        travestimento: ["La Mente di {A} presta il travestimento a {B} per una foto ricordo: il travestimento resta a {B}.",
          "La Mente di {A} scambia le borse al guardaroba: il travestimento finisce nella borsa di {B}."],
        fuga: ["La Mente di {A} firma per sbaglio un foglio che cede il mezzo a {B}: sembrava un autografo.",
          "La Mente di {A} presta le chiavi del mezzo a {B} per sistemare la radio: {B} parte e saluta."],
        nascondiglio: ["La Mente di {A} dice a {B} l'indirizzo del nascondiglio credendo a un quiz a premi: ora il posto è di {B}.",
          "La Mente di {A} lascia la mappa del nascondiglio sul tavolo di {B}: due minuti dopo {B} è già dentro."]
      },
      difende: {
        nascondiglio: ["{B} chiede di vedere le cose di {A}, ma sono al sicuro nel nascondiglio: al bar non c'è niente da portare via.",
          "{B} fruga nella borsa di {A} e trova solo panini: il bottino e il resto stanno nel nascondiglio, lontano.",
          "{B} prova a sbirciare nelle tasche di {A}: il prezioso è nel nascondiglio e le tasche hanno solo un fazzoletto.",
        "{B} segue {A} con lo sguardo fino alla porta, ma il nascondiglio non è scritto da nessuna parte. ¦ Nemmeno sul tovagliolo."],
        mente: ["{B} prova un trucco vecchio, ma la Mente di {A} lo riconosce al volo e sorride: niente passa di mano.",
          "{B} finge di inciampare nel tavolo per distrarre il bar: la Mente di {A} capisce il gioco e controlla ogni cosa.",
          "{B} chiede a {A} di tenere una borsa: la Mente fiuta la trappola e rifiuta con cortesia.",
        "{B} propone un brindisi per fare confusione. La Mente di {A} brinda ad acqua e conta le borse: ci sono tutte.",
        "La Mente di {A} ha già previsto la mossa di {B}: sul tavolo c'è una borsa finta, piena di sale."],
        fortuna: ["Una volante si ferma davanti al bar dei ladri: {A} e {B} escono da uscite diverse, ognuno con le sue cose.",
          "Un poliziotto entra a prendere il caffè e il bar si svuota: {A} e {B} se ne vanno ognuno per la sua strada.",
          "Salta la luce in tutto il bar: quando torna, {A} e {B} hanno ancora le proprie cose e un gran mal di testa.",
        "{B} prende la borsa sbagliata: dentro ci sono i panni della barista. {A} si tiene la sua, e anche una risata.",
        "{B} allunga la mano proprio quando il gatto del bar salta sul tavolo: {A} si gira e riprende la borsa."]
      },
      allea: ["{A} e {B} brindano nel bar dei ladri: stanotte si coprono a vicenda, domani si vedrà.",
        "{B} avvisa del posto di blocco e {A} ricambia indicando un vicolo sicuro: patto fatto con una stretta di mano.",
        "{A} e {B} scrivono un patto sul tovagliolo: stanotte si coprono a vicenda. Il barista fa da testimone.",
        "{A} e {B} si scambiano i numeri: stanotte, se suona un campanello, ci si avvisa a vicenda.",
        "Al bar dei ladri {A} e {B} decidono che la polizia è un nemico più grosso: stanotte stanno dalla stessa parte.",
        "Il conto lo paga {A}, la mancia {B}: per stanotte la società è fondata.",
        "{A} e {B} scoprono di avere lo stesso commissario alle calcagna: stanotte si dividono la guardia."]
    },
    duello: {
      intro: ["Il tabellone dice: ultimo volo, un solo posto. {A} e {B} lo leggono insieme e partono di corsa.",
        "Un biglietto, due aspiranti: {A} e {B} filano verso l'aeroporto.",
        "Una voce dice «ultima chiamata, un posto»: {A} e {B} si guardano e corrono verso l'aeroporto.",
        "Un solo posto sull'ultimo volo per l'isola lontana: {A} e {B} lasciano il tavolo e si fiondano al gate.",
        "Un aereo scalda i motori, un sedile libero: {A} e {B} hanno visto lo stesso annuncio.",
        "Sciopero dei voli, ne parte uno solo e c'è un solo sedile. {A} e {B} corrono con le borse in spalla.",
        "L'ultimo biglietto per l'isola è al banco 7. {A} e {B} arrivano da due ingressi opposti della città."],
      corsa: {
        con: ["Il mezzo di {A} arriva all'aeroporto con cinque minuti di vantaggio: {B} è ancora per strada.",
          "Con il mezzo giusto {A} evita la coda e arriva al terminal quando {B} è ancora nel traffico.",
          "Il mezzo di {A} fa il suo dovere: il gate è già raggiunto quando {B} imbocca la tangenziale.",
        "Il mezzo di {A} trova la strada libera fino alle partenze. {B} trova una fila che non finisce più.",
        "{A} lascia il mezzo davanti alle partenze senza nemmeno parcheggiare. {B} cerca ancora l'uscita giusta."],
        senza: ["A piedi {A} scorge un camion di passaggio e sale al volo fino all'aeroporto: {B} arriva dopo.",
          "{A} sale sull'autobus giusto e scende al terminal con un minuto di vantaggio su {B}.",
          "{A} taglia per i giardini correndo tra i passanti e arriva al terminal con il fiatone, mentre {B} è ancora al semaforo.",
        "{A} si aggrappa al trenino dei bagagli e arriva al banco. {B} segue i cartelli, che portano al parcheggio.",
        "{A} trova un taxi con un autista che ama le sfide. {B} al terminal arriva dopo, e di parecchio."]
      },
      scaletta: {
        prima: {
          con: ["Al gate il controllore guarda il passaporto e il travestimento di {A} gli sembra perfetto: si sale mentre {B} arriva col fiatone.",
            "Il travestimento di {A} convince il metal detector e il poliziotto: l'aereo parte e {B} arriva al banco a porte chiuse.",
            "Con il travestimento addosso {A} passa il controllo come se andasse in vacanza: {B} arriva quando la scaletta è alzata.",
        "L'agente al gate saluta il travestimento di {A} e non guarda oltre: la porta si chiude davanti a {B}.",
        "Nel travestimento {A} non sbaglia una battuta e il controllo finisce subito. {B} vede l'aereo dalla vetrata."],
          senza: ["{A} passa il controllo con un sorriso e un passaporto fortunato: {B} arriva quando la porta è già chiusa.",
            "Il metal detector non suona per {A}, che sale sull'aereo: {B} arriva ancora senza fiato.",
        "Il controllore ha finito il turno e timbra senza guardare: {A} sale, {B} trova la luce spenta.",
        "{A} si mescola a una squadra di pallavolo in partenza. {B} arriva quando l'ultima borsa è già a bordo."]
        },
        dopo: {
          con: ["Al controllo fermano {B} per una valigia sospetta: col travestimento {A} passa senza un sospiro e sale a bordo.",
            "Il poliziotto ferma {B} per un'impronta già registrata: {A} cammina dietro, con il travestimento, e passa.",
            "La polizia ferma {B} al metal detector: {A} aspetta in coda, col travestimento addosso, e supera il cancello.",
        "Nella borsa di {B} suona la sveglia rubata alla banca. Dietro, col travestimento, {A} passa e non si volta.",
        "{B} litiga col controllore per una bottiglietta d'acqua: {A} passa accanto, travestimento perfetto, e sale."],
          senza: ["Al gate fermano {B} per un documento scaduto: {A} passa per un soffio, senza travestimento e con il fiato corto.",
            "La polizia ferma {B} e {A} approfitta della confusione: passa il controllo e sale a bordo prima della chiusura.",
        "{B} è al gate, ma il biglietto è nell'altra giacca. {A} arriva col suo in mano e prende il posto.",
        "Chiamano «l'ultimo passeggero» e {B} alza la mano sbagliata: quella col bottino. {A} sale al suo posto."]
        }
      },
      fine: ["L'aereo decolla con {A} al finestrino: {B} resta al gate e la polizia arriva con il caffè e le manette.",
        "Mentre l'aereo sale tra le nuvole, {A} brinda con un succo: sulla pista {B} saluta e un agente prende appunti.",
        "{A} guarda dal finestrino la città che si allontana: al gate la polizia raggiunge {B} con le manette e un sorriso.",
        "L'aereo di {A} diventa un puntino. {B} chiede quando parte il prossimo, e risponde un agente.",
        "{A} chiede il posto finestrino e due noccioline. {B}, giù in sala d'attesa, ha due agenti accanto.",
        "L'aereo buca le nuvole con {A} a bordo. {B} fa cadere la borsa, e la borsa si apre davanti alla polizia.",
        "A terra {B} racconta ogni cosa al commissario. In cielo {A} abbassa lo schienale e chiude gli occhi."]
    }
  }
};

// ---------------- IL MONDO della rapina per il motore e il disegno del racconto (js/asta-zombie.js: vedi il mondo dello zombie) ----------------
window.SG_ASTA_MONDI = window.SG_ASTA_MONDI || {};
window.SG_ASTA_MONDI.rapina = {
  id: "rapina",
  posti: ["mente", "travestimento", "fuga", "nascondiglio"],   // nell'ordine dei 4 round del tema
  emergenze: {
    caveau: { posto: "mente", nome: "Il colpo", e: "🔐" },
    indagine: { posto: "mente", nome: "L'indagine", e: "🕵️" },
    blocco: { posto: "travestimento", nome: "Il posto di blocco", e: "🚧" },
    identikit: { posto: "travestimento", nome: "L'identikit", e: "📺" },
    inseguimento: { posto: "fuga", nome: "L'inseguimento", e: "🚓" },
    perquisizione: { posto: "nascondiglio", nome: "La perquisizione", e: "🚪" },
    retata: { posto: "nascondiglio", nome: "La retata", e: "🔦" }
  },
  primo: ["caveau"], notte: ["inseguimento", "retata", "indagine"], giorno: ["blocco", "identikit", "perquisizione"], diNotte: true,
  pesante: "inseguimento", cura: "identikit",
  inc: { arma: "nascondiglio", comp: "mente" },
  duello: { tipo: "volo", nome: "L'ultimo volo", e: "✈️", corsa: "fuga", scaletta: "travestimento" },
  N: {"ok":{"A":0.9,"B":0.62,"C":0.34,"":0.3},"male":{"A":0.02,"B":0.1,"C":0.22,"":0.34},"ferito":0.1,"sale":0.035,"pesante":0.08,"rumore":2,"attSceso":0.5,"pesoBase":0.5,"pesoForza":0.08,"pesoAtt":0.45,"quanti":0.85,"grazia":2,"maledetta":1,"graziaPochi":3,"quantiDopo":0.8,"chiude":0.65,"libero":0.25,"folla":8,"saleFolla":0.047,"peso":{"pochi":{"mente":1.6,"travestimento":0.49,"fuga":1.33,"nascondiglio":0.97},"medi":{"mente":1.5,"travestimento":0.64,"fuga":0.93,"nascondiglio":1.12},"tanti":{"mente":1.25,"travestimento":0.54,"fuga":1.41,"nascondiglio":1.04}},"fasi":10,"eventi":{"incontro":0.34,"incDa":1,"incGiorni":1,"allea":0.2,"ruba":0.7,"difArma":0.06,"difComp":{"A":0.12,"B":0.06,"C":-0.12},"alleaOk":0.15,"alleaMale":0.06,"elicottero":0.4,"elDa":2,"elSpan":4,"vantaggio":1}},
  testi: {
    posto: { mente: "🧠 Mente", travestimento: "🎭 Travestimento", fuga: "🚗 Fuga", nascondiglio: "🏚️ Nascondiglio" },
    spiega: { caveau: "La notte del colpo: le menti aprono il caveau.", indagine: "Il commissario mette insieme gli indizi: tocca alle menti.",
      blocco: "Posto di blocco all'uscita della città: tocca ai travestimenti.", identikit: "Le facce al telegiornale: tocca ai travestimenti.",
      inseguimento: "Una volante accende la sirena: tocca ai mezzi.", perquisizione: "La polizia bussa porta a porta: tocca ai nascondigli.",
      retata: "Blitz di notte con le torce: tocca ai nascondigli.", volo: "Un posto solo sull'ultimo volo: decidono la fuga e il travestimento." },
    ok: "✅ {n} la passa liscia", cura: "🎭 Nessuno cerca più {n}", male: "🚔 {n} finisce dentro", ferito: "🔎 Ora cercano {n}", scappa: "🏃 La Mente molla la banda",
    perde: { mente: "❌ {n} resta senza Mente", travestimento: "❌ {n} resta senza travestimento", fuga: "❌ {n} resta a piedi", nascondiglio: "❌ {n} resta senza nascondiglio" },
    fuori: "🚔", feritoIcona: "🔎", vivi: ["🦹", "in fuga"], alba: "🌴 Il giorno dopo", vince: "🏆 {n} la fa franca!",
    att: "👀 Si fa notare: ", coppia: "🤝 Stanotte in coppia con ", incontro: "🍻 Il bar dei ladri", allea: "🤝 Patto tra ladri: stanotte si coprono",
    sale: "✈️ {n} si imbarca", senza: { fuga: "A piedi", travestimento: "Senza travestimento" },
    classifica: { vince: "🌴 La fa franca", terra: "🧳 Resta a terra", fuori: "🚔 Dentro · " },
    chi: "🏦 Chi la fa franca?", aCheSiamo: "🏦 il racconto: chi la fa franca?",
    maledetta: "attira la polizia"
  },
  frasi: window.SG_ASTA_RAPINA
};
