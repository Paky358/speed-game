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
        male: ["L'agente alza la maschera: sotto non c'è la nobiltà ma una faccia ricercata. Carnevale finito, manette per {A}."]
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
          "{A} piega il monopattino elettrico e lo infila sotto il braccio: per la volante è solo una passeggiata in centro."],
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
          "Tra i ragazzi della pista di pattinaggio {A} si confonde nel gruppo: la volante vede solo gruppi di sconosciuti."],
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
      } }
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
  N: {"ok":{"A":0.9,"B":0.62,"C":0.34,"":0.3},"male":{"A":0.02,"B":0.1,"C":0.22,"":0.34},"ferito":0.1,"sale":0.035,"pesante":0.08,"rumore":2,"attSceso":0.5,"pesoBase":0.5,"pesoForza":0.08,"pesoAtt":0.45,"quanti":0.85,"grazia":2,"maledetta":1,"graziaPochi":3,"quantiDopo":0.8,"chiude":0.65,"libero":0.25,"folla":8,"saleFolla":0.047,"peso":{"pochi":{"mente":1.37,"travestimento":0.52,"fuga":1.23,"nascondiglio":1.14},"medi":{"mente":1.38,"travestimento":0.66,"fuga":0.99,"nascondiglio":1.11},"tanti":{"mente":1.28,"travestimento":0.53,"fuga":1.46,"nascondiglio":1.01}},"tracce":{"lascia":{"C":0.7},"max":4,"perProva":2,"ok":0.13,"male":0.12},"fasi":10,"eventi":{"incontro":0.34,"incDa":1,"incGiorni":1,"allea":0.2,"ruba":0.7,"difArma":0.06,"difComp":{"A":0.12,"B":0.06,"C":-0.12},"alleaOk":0.15,"alleaMale":0.06,"elicottero":0.4,"elDa":2,"elSpan":4,"vantaggio":1}},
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

// 👣📌 LE TRACCE (23 dic 2026, l'idea del proprietario): per ogni bronzo la traccia che può lasciare, poi i modi in cui torna a galla in una prova
// di un altro tipo. Devono andare bene per ogni prova e per ogni esito: dicono di chi è la colpa, MAI com'è finita.
window.SG_ASTA_RAPINA.tracce = {
  "Il Cugino che Formatta i PC": ["Il computer della banca si riaccende e saluta: «Bentornato, cugino di {A}».","Un tecnico riaccende il computer della banca: c'è ancora scritto «cugino di {A}».","Il cugino ha lasciato alla banca il biglietto da visita. Con il numero di {A}."],
  "Quello col Computer del Novantotto": ["Il vecchio computer ha stampato tutto il piano, e la stampante non si ferma più.","La stampante ha finito: l'ultima pagina, con il nome di {A}, è in mano alla polizia.","Un esperto ha aperto il vecchio computer: la parola d'ordine era «{A}»."],
  "Il Complottista del Bar": ["Il complottista lascia sul bancone una mappa piena di frecce rosse. Una porta a {A}.","La mappa del complottista è appesa in commissariato. Per una volta una freccia è giusta: {A}.","Al bar il complottista ha raccontato tutto. Stavolta c'è chi gli ha creduto, e cerca {A}."],
  "La Cartomante di Quartiere": ["La cartomante dimentica una carta sul posto. Dietro c'è scritto a chi l'ha letta.","Un agente gira la carta della cartomante: dietro c'è scritto «Per {A}, auguri».","La cartomante ha predetto a un cliente dove passerà {A}. Il cliente era un commissario."],
  "Il Nipote Gamer": ["Il nipote trasmetteva in diretta la sua partita. Con il microfono acceso.","La diretta del nipote gamer gira ancora: a metà si sente chiamare {A} per nome.","Il nipote gamer ha messo il punteggio in classifica: in cima c'è {A}, con data e ora."],
  "La Maestra delle Elementari": ["La maestra mette un voto al colpo e lo scrive sul registro.","È saltato fuori il registro della maestra: «{A}, condotta da migliorare».","La maestra ha convocato i genitori di {A}. La lettera è arrivata alla polizia."],
  "Quello che Odia i Fogli di Calcolo": ["I conti li ha fatti a penna su un tovagliolo, e il tovagliolo è rimasto lì.","Il tovagliolo dei conti è stato ritrovato: «Parte di {A}», sottolineato due volte.","Senza un foglio di calcolo i conti non tornano: manca una ricevuta, e l'ha la polizia. È di {A}."],
  "Il Vicino Ficcanaso": ["Il vicino ficcanaso si segna tutto su un quaderno. Tutto, anche gli orari.","Il quaderno del vicino ficcanaso è arrivato in commissariato. {A} occupa quattro pagine.","Il vicino ficcanaso l'ha detto solo alla portinaia. Ora lo sa il quartiere, e cercano {A}."],
  "Quello che Parla Troppo": ["Quello che parla troppo ha fatto amicizia con un tassista molto curioso.","Quello che parla troppo ha raccontato i giri di {A} a un tassista. Il tassista a un agente.","Una radio locale manda in onda quello che parla troppo. A un certo punto saluta {A}."],
  "Il Mago delle Feste": ["Il mago lascia cadere un mazzo di carte: sono tutte uguali, col suo numero.","Dal cappello del mago delle feste è uscita una foto di gruppo. In prima fila c'è {A}.","Il mago delle feste fa riapparire tutto, prima o poi. Oggi tocca all'indirizzo di {A}."],
  "Quello delle Slide Assurde": ["La presentazione del piano resta sul proiettore. Sono novanta pagine.","La polizia è arrivata alla pagina ottantanove delle slide: «Ringraziamenti: {A}».","Una slide mostra il percorso di {A} con le freccine animate. La polizia l'ha vista due volte."],
  "Il Fotocopista Distratto": ["Il fotocopista ha dimenticato l'originale sotto il coperchio.","Sotto il coperchio della fotocopiatrice c'era ancora il documento di {A}.","Il fotocopista voleva una copia del piano e ne ha fatte cento. Una è in mano a un agente: parla di {A}."],
  "Quello che Perde le Chiavi": ["Quando se ne va tintinna meno di prima: qualcosa è rimasto per terra.","Hanno trovato le chiavi perse. Sul portachiavi c'è una targhetta: «{A}».","All'ufficio oggetti smarriti c'è un mazzo di chiavi con l'indirizzo di {A}."],
  "Il Sonnellone in Riunione": ["Il sonnellone parla nel sonno, e fa i nomi.","Il sonnellone si è addormentato in autobus e ha parlato di {A} per sei fermate.","Il cuscino del sonnellone è rimasto in banca, con un'etichetta: «prestato da {A}»."],
  "Quello che Lascia le Impronte Ovunque": ["Sul vetro della banca resta un'impronta perfetta, quasi una firma.","Il laboratorio ha finito di contare le impronte: portano tutte da {A}.","Un'impronta era anche sul biglietto da visita di {A}. La polizia ce l'ha."],
  "Il Cugino che Posta Tutto sui Social": ["Il cugino ha pubblicato una foto e ha segnato il posto. E gli amici.","La foto del cugino ha superato i mille «mi piace». Uno è del commissario, che riconosce {A}.","Il cugino ha taggato {A} con un cuoricino. La polizia segue il cuoricino."],
  "Quello che Sbaglia Sempre Strada": ["Ha chiesto indicazioni a sette passanti, uno più gentile dell'altro.","I sette passanti si ricordano tutto: la strada, l'ora e il nome di {A}.","Quello che sbaglia strada ha chiesto un'informazione proprio in commissariato. Per conto di {A}."],
  "Il Sonnambulo": ["Il sonnambulo ha camminato fino al parco, e una ciabatta è rimasta indietro.","Un agente segue le ciabatte del sonnambulo, una ogni isolato. Vanno verso {A}.","Il sonnambulo è tornato in banca dormendo e ha chiesto di {A} allo sportello."],
  "Quello che Ride nei Momenti Sbagliati": ["L'eco di quella risata è rimasta su una registrazione.","La risata a sproposito è sul nastro. Subito dopo una voce dice: «{A}, fallo smettere».","Un agente racconta una barzelletta triste e qualcuno ride. Ora sanno chi sta con {A}."],
  "Quello che Firma col Suo Nome": ["Prima di andare via firma anche il registro delle visite.","Il registro delle visite ha una firma chiarissima. Accanto: «In compagnia di {A}».","È arrivata una raccomandata firmata col nome vero. Il mittente ha messo anche {A}."],
  "Occhiali col Naso Finto": ["Il naso finto perde un baffo, che resta attaccato a un documento.","Il baffo del naso finto è finito in laboratorio. Il negozio ricorda chi l'ha comprato: {A}.","Il giornalaio si ricorda quel naso. E si ricorda anche chi c'era sotto: {A}."],
  "Costume da Banana Gigante": ["Il video della banana gigante gira già su tutti i telefoni.","Il video della banana ha un milione di visite. Al secondo dodici si vede la faccia di {A}.","Una buccia gialla di gommapiuma segna la strada fatta da {A}. La polizia non scivola."],
  "Lenzuolo da Fantasma": ["Sull'orlo del lenzuolo c'è un'etichetta della lavanderia.","La lavanderia ha riconosciuto il lenzuolo del fantasma: è sul conto di {A}.","Un acchiappafantasmi della domenica ha visto il lenzuolo senza niente sotto. Sotto c'era {A}."],
  "Calza di Nylon in Testa": ["L'altra calza è rimasta sola, e in giro c'è un paio da completare.","La polizia ha trovato l'altra calza. Il paio è completo, e porta a {A}.","Una commessa ricorda chi ha comprato una calza sola: {A}, con molta fretta."],
  "Costume da Pollo Gigante": ["Per terra restano tre piume gialle. Poi quattro. Poi cinque.","La polizia segue le piume del pollo gigante. L'ultima è molto vicina a {A}.","Una rosticceria ha appeso la foto del pollo gigante. Sotto c'è scritto: «Grazie, {A}»."],
  "Baffi Disegnati col Pennarello": ["Il pennarello non va via con l'acqua. E nemmeno col sapone.","Il pennarello era indelebile: l'ombra dei baffi è ancora lì, e cercano proprio quella. {A} si copre.","Il tappo del pennarello è stato ritrovato, con un nome sul cappuccio: {A}."],
  "Scatolone con i Buchi per gli Occhi": ["Sullo scatolone c'è ancora l'etichetta della spedizione.","L'etichetta dello scatolone è leggibile: «Destinatario: {A}. Fragile».","Un corriere giura di aver visto un pacco salutare. L'indirizzo era quello di {A}."],
  "Costume da Dinosauro Gonfiabile": ["Le impronte del dinosauro sono grandi e molto riconoscibili.","Un professore studia le impronte del dinosauro e conclude: «Specie rara, un esemplare: {A}».","La pompa del dinosauro è rimasta indietro, con lo scontrino. Lo scontrino è di {A}."],
  "Pigiama Intero con le Orecchie": ["Una signora si affeziona al pigiama e scatta una foto ricordo.","La foto del pigiama con le orecchie è sul frigo di una signora. Sua figlia è agente e cerca {A}.","Un'orecchia del pigiama si è staccata. Dentro c'è l'etichetta col nome: {A}."],
  "Sacchetto del Pane in Testa": ["Dietro resta una scia di briciole, lunga e dritta.","Le briciole del sacchetto portano a {A}. I piccioni non hanno fatto in tempo.","Il fornaio riconosce il suo sacchetto e ricorda chi l'ha preso: {A}, due rosette e tanta fretta."],
  "Costume da Supereroe Fatto in Casa": ["Un bambino ha chiesto l'autografo, e l'autografo è vero.","Il bambino mostra a tutti l'autografo del supereroe. C'è scritto {A}, con la stellina.","A una casa manca una tovaglia, e il mantello aveva gli stessi fiori. La casa è quella di {A}."],
  "Occhiali da Sole a Forma di Cuore": ["Una vetrina ha riflesso due cuori, e sotto un sorriso.","Una telecamera ha ripreso i due cuori nella vetrina. Sotto, il sorriso è quello di {A}.","È arrivato un biglietto d'amore per gli occhiali a cuore. Sulla busta c'è scritto {A}."],
  "Cappello da Cowboy con gli Speroni": ["Gli speroni hanno lasciato due righe sull'asfalto.","Le due righe degli speroni attraversano la città. In fondo c'è {A}.","Uno sceriffo in pensione ha riconosciuto il cappello e telefona: «Quello è {A}»."],
  "Vestito da Clown con le Scarpe Giganti": ["Le scarpe giganti hanno pestato una pozzanghera: orme misura sessantadue.","Alla radio si parla di un numero sessantadue in fuga. Porta il nome di {A}.","Il naso rosso è rotolato fino a un agente. Dentro c'è un'etichetta: «{A}»."],
  "Maschera di Carnevale con le Piume": ["Una piuma viola resta impigliata in un cancello.","La piuma viola viene da un negozio solo. E il negozio ricorda {A}.","Qualcuno ha votato la maschera con le piume come la più bella. Ora cercano {A} per il premio."],
  "Costume da Albero di Natale": ["Le lucine lampeggiano ancora, e si vedono da lontano.","Una pallina dell'albero ha riflesso tutto. Ingrandita, mostra {A}.","Il vicinato segnala un albero di Natale fuori stagione. La descrizione corrisponde a {A}."],
  "Tutù Rosa da Ballerina": ["Un pezzetto di tulle rosa resta attaccato a una siepe.","La scuola di danza riconosce il tulle e apre il registro: {A}, terza fila.","Un maestro di ballo ha visto la piroetta e cerca {A} per il saggio. Lo dice anche alla polizia."],
  "Parrucca Arcobaleno Fosforescente": ["Un capello verde fosforescente resta sul bancone. Al buio si vede benissimo.","I capelli fosforescenti brillano a uno a uno. L'ultimo brilla molto vicino a {A}.","Un satellite ha visto l'arcobaleno senza la pioggia. Le coordinate sono quelle di {A}."],
  "Barba di Schiuma da Barba": ["Una goccia di schiuma cade e disegna una freccia.","Le gocce di schiuma si sono asciugate, ma il profumo di menta porta ancora a {A}.","Un barbiere ha raccontato di una barba che si scioglieva. Sotto ha riconosciuto {A}."],
  "Elmo da Vichingo con le Corna": ["Una delle corna ha graffiato un muro, ad altezza di vichingo.","Il graffio delle corna è fresco, e un archeologo sa dove porta: da {A}.","Il museo chiede indietro l'elmo. Sul modulo del prestito c'è la firma di {A}."],
  "Bici col Cestino": ["Dal cestino è volato via il biglietto dei fiori.","Il biglietto dei fiori è stato ritrovato: «Con affetto, {A}».","Un campanello di bici ha svegliato una signora. Dal balcone ha visto bene {A}."],
  "Monopattino Scarico": ["L'applicazione del monopattino ha registrato tutto il giro.","Il noleggio ha mandato la multa per il monopattino, con la mappa. È intestata a {A}.","Il monopattino si è ricaricato e ha inviato un messaggio: «{A}, com'è andato il viaggio?»."],
  "Triciclo da Bambini": ["Un bambino ha visto il suo triciclo passare, e ha buona memoria.","Il bambino del triciclo ha fatto un disegno: ci sono una ruota, il sole e {A}. Somiglia molto.","Sul triciclo era attaccato un adesivo con il nome della scuola. La scuola conosce {A}."],
  "Carriola Arrugginita": ["La carriola ha lasciato una riga di ruggine lungo la strada.","La riga di ruggine della carriola gira tre angoli e arriva da {A}.","Un giardiniere rivuole la sua carriola. Sa anche chi l'ha presa: {A}."],
  "Slitta senza Neve": ["Sull'asfalto restano due graffi lunghi e paralleli.","Un vigile segue i due graffi della slitta. È la prima multa per slitta, ed è per {A}.","I graffi della slitta vanno dritti verso {A}. Le renne non c'entrano."],
  "Macchinina a Pedali": ["La macchinina ha una targa di cartone, e si legge bene.","La targa di cartone è stata letta: «{A} 1». Non è una targa difficile da cercare.","Il parco giochi ha registrato un sorpasso in curva. Al volante c'era {A}."],
  "Carrello della Spesa": ["Nel carrello c'era ancora la moneta, e una tessera punti.","La tessera punti del carrello è stata letta: {A}, millecinquecento punti e una padella in arrivo.","Il supermercato rivuole il carrello. Le telecamere mostrano {A}, corsia dei surgelati."],
  "Passeggino Vuoto": ["Una signora voleva vedere il bambino, e non ha visto nessun bambino.","La signora del passeggino ha raccontato tutto: niente bambino, e una faccia. Quella di {A}.","Dal passeggino è caduto un sonaglio. Dentro c'è uno scontrino di {A}."],
  "Segway Rotto": ["Un gruppo di turisti ha fotografato tutto, come sempre.","Nelle foto dei turisti c'è il monumento e, dietro, {A} che spinge un due ruote.","La guida turistica fa l'appello e manca una persona. La descrizione è quella di {A}."],
  "Hoverboard Scarico": ["L'hoverboard fa un «bip» ogni dieci minuti. Batteria scarica, ma non del tutto.","Un agente ha riconosciuto il «bip» dell'hoverboard. Viene dalla parte di {A}.","La garanzia dell'hoverboard era compilata bene: nome, cognome e indirizzo di {A}."],
  "Zattera di Fortuna": ["Un pezzo di corda e due assi vanno via con la corrente.","Le assi della zattera sono arrivate a valle. Sopra c'è scritto «Proprietà di {A}».","Un pescatore ha pescato un pezzo di zattera e una scarpa. La scarpa è di {A}."],
  "Trattorino da Giardino": ["Dietro al trattorino resta una striscia d'erba tagliata perfetta.","La striscia d'erba tagliata attraversa mezza provincia. In fondo c'è {A}.","Un vicino vuole prenotare il taglio del prato e chiede in giro di {A}. Anche a un agente."],
  "Pattini a Rotelle": ["Una rotellina si stacca e rotola via per conto suo.","La rotellina è arrivata fin sotto una volante. Il negozio di pattini fa il nome di {A}.","I pattini hanno firmato il marciapiede con due curve. Un istruttore riconosce lo stile di {A}."],
  "Monociclo da Circo": ["Il pubblico ha applaudito forte, e qualcuno ha chiesto il nome.","Un circo offre un lavoro a chi guidava il monociclo. Sul manifesto c'è la faccia di {A}.","Una sola riga di gomma sull'asfalto: solo un monociclo la lascia. E solo {A} ne ha uno."],
  "Gondola Bucata": ["La gondola perde acqua, e un cappello di paglia galleggia via.","Hanno ripescato il cappello di paglia. Dentro c'è cucito un nome: {A}.","Un gondoliere vero ha sentito cantare molto male. Ricorda la voce di {A}."],
  "Asino Testardo": ["Per terra restano impronte di zoccoli, una ogni metro.","Le impronte dell'asino vanno tutte da una parte. Dalla parte di {A}.","L'asino testardo è tornato alla stalla e guarda fisso una strada. È quella di {A}."],
  "Navetta dell'Aeroporto in Ritardo": ["L'autista della navetta tiene un elenco dei passeggeri. In ordine alfabetico.","La navetta consegna l'elenco dei passeggeri, in ritardo. C'è anche {A}, posto finestrino.","All'ufficio bagagli c'è una valigia della navetta. L'etichetta dice {A}."],
  "Ascensore Bloccato": ["Nell'ascensore qualcuno aveva premuto anche l'allarme.","Il tecnico dell'ascensore ha ascoltato l'allarme registrato: una voce dice «Sono {A}».","Lo specchio dell'ascensore è pieno di ditate. La polizia le confronta con quelle di {A}."],
  "Tandem in Salita": ["Il posto dietro del tandem è vuoto, e tutti si chiedono chi manca.","Un ciclista racconta di un tandem con una persona sola. Descrive bene {A}.","Il negozio rivuole il tandem. Il contratto ha due righe, e una è firmata {A}."],
  "Mongolfiera Sgonfia": ["Un sacchetto di sabbia è caduto in un cortile.","Sul sacchetto di sabbia della mongolfiera c'è un'etichetta: «Volo di {A}».","Un contadino ha un telo a righe sul granaio e una domanda. La fa alla polizia, su {A}."],
  "Casa dei Tuoi Genitori": ["La mamma ha preparato lasagne per dodici, e ne ha regalate a tutto il palazzo.","La mamma ha mostrato l'album delle foto a un signore gentile. Il signore è un agente, e ora conosce {A}.","La mamma ha telefonato in commissariato: «{A} ha dimenticato la sciarpa»."],
  "Sotto un Ponte": ["Sotto il ponte resta un cartone piegato troppo bene.","Il cane del ponte riporta a tutti le cose smarrite. Oggi un agente riceve il guanto di {A}.","Sul pilone del ponte c'è una scritta fresca: «Qui ha dormito {A}». Con la data."],
  "Dentro l'Armadio": ["Nell'armadio resta un odore di naftalina che non passa.","Il cane poliziotto conosce l'odore di naftalina. E oggi l'ha sentito su {A}.","Nella tasca di un cappotto dell'armadio c'era un biglietto dell'autobus. L'aveva preso {A}."],
  "Cabina Telefonica": ["Sull'elenco della cabina è rimasto un numero cerchiato a penna.","La polizia ha chiamato il numero cerchiato in cabina. Ha risposto la zia di {A}.","La cabina telefonica ha tenuto l'ultima telefonata. La voce è quella di {A}."],
  "Dietro il Divano": ["Dietro il divano restano due briciole e un telecomando.","Sul telecomando ritrovato dietro il divano ci sono le dita di {A}.","Il gatto di casa fissa ancora dietro al divano. Il padrone si insospettisce e fa il nome di {A}."],
  "Nel Bagagliaio dell'Auto": ["Nel bagagliaio è rimasto un bottone.","Il bottone del bagagliaio è una prova. Alla giacca di {A} ne manca uno uguale.","Il meccanico ha trovato un cuscino nel bagagliaio, con le iniziali. Sono quelle di {A}."],
  "Sopra un Albero": ["Dall'albero cade una pigna. Ma quello non è un pino.","Un guardaparco ha notato un ramo piegato di fresco. Attaccato c'è un filo della maglia di {A}.","Un birdwatcher ha fotografato un uccello molto grande. Ingrandito, è {A}."],
  "Nel Bidone della Spazzatura": ["L'odore resta addosso, e non è leggero.","Il vento cambia direzione e un agente alza il naso: conosce quel bidone. E cerca {A}.","Il netturbino ha trovato un documento nel bidone. È di {A}, e sa un po' di pesce."],
  "Castello Gonfiabile": ["I bambini del castello raccontano a tutti di un salto altissimo.","Un bambino del castello ha indicato {A} col dito. I bambini non sbagliano mai.","Il signore dei gonfiabili ha un biglietto non pagato: una persona adulta, {A}."],
  "Sotto il Letto": ["Sotto il letto resta un calzino spaiato.","Il calzino spaiato ha trovato il suo gemello: ce l'ha {A}.","Chi dorme in quel letto ha sentito uno starnuto. Alla polizia lo rifà uguale: è {A}."],
  "Nella Cuccia del Cane": ["Il cane della cuccia si è affezionato molto.","Il cane della cuccia scappa di casa per ritrovare {A}. Dietro c'è un agente col guinzaglio.","Sulla ciotola del cane qualcuno ha scritto «torno presto». La calligrafia è di {A}."],
  "Roulotte in Campeggio": ["Il campeggio organizza la tombola, e serve un nome sul cartellino.","Il campeggio annuncia il premio della tombola: un prosciutto per {A}. Lo sentono tutti.","Il registro del campeggio è in ordine: piazzola nove, {A}, due notti."],
  "Capanno del Vicino": ["Nel capanno manca un rastrello, e il vicino li conta ogni domenica.","È domenica di conti: al vicino manca un rastrello. Accusa {A}.","Nel capanno il vicino ha trovato un panino a metà. Conosce una sola persona che lo mangia così: {A}."],
  "In Mezzo alla Piazza": ["Un pittore di strada stava dipingendo proprio la piazza.","Il quadro della piazza è in vetrina. Sulla panchina si riconosce {A}, molto somigliante.","I pensionati della piazza hanno visto tutto. Descrivono {A} meglio di una fototessera."],
  "Spogliatoio della Palestra": ["L'armadietto numero sette è rimasto chiuso.","L'armadietto numero sette è stato aperto: dentro c'è la tessera della palestra di {A}.","L'istruttrice ricorda un accappatoio fermo per ore. Dentro c'era {A}."],
  "Davanti alla Caserma (per Sbaglio)": ["La telecamera della caserma funziona benissimo. È una caserma.","Qualcuno ha finalmente guardato i video della caserma. {A} saluta pure.","Un piantone si è ricordato di quella persona alla fermata. L'autobus lì non passa: era {A}."],
  "Sagra di Paese Affollata": ["Alla cassa della sagra gridano i nomi per le ordinazioni.","L'altoparlante della sagra chiama ancora: «{A}, salsicce pronte!». Lo sente anche una pattuglia.","La sagra ha appeso le foto della serata. {A} ha la bocca piena, ma si riconosce."],
  "Dietro la Tenda della Doccia": ["Sulla tenda della doccia è rimasta la sagoma di una mano.","La mano sulla tenda della doccia ha cinque dita e un nome: {A}.","L'idraulico ha sentito cantare nella doccia. La canzone la conosce solo {A}."],
  "Bagno dell'Autogrill": ["Sul foglio delle pulizie c'è un'ora in cui la porta non si è mai aperta.","La signora del bagno ha buona memoria e un piattino. Ricorda {A}: niente mancia.","Sulla porta del terzo bagno c'è scritto un numero. Risponde {A}."],
  "Cassonetto dei Vestiti Usati": ["Dal cassonetto si esce con una giacca che non è la propria.","La giacca del cassonetto era di un commissario, che la rivuole. Ora l'ha addosso {A}.","Nel cassonetto giallo è rimasto un portafoglio. La foto è quella di {A}."]
};
