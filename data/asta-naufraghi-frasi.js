/* =========================================================
   🏝️ L'ASTA · I NAUFRAGHI · il mondo e le frasi del racconto (24 dic 2026, il proprietario: «mi piacciono tutti e 4 i round»).
   SPENTO: il file non sta in js/elenco-giochi.js finché il proprietario non ha letto le storie. Lo stesso motore e lo stesso disegno dello
   zombie (js/asta-zombie.js, js/asta-zombie-vista.js): qui il MONDO (SG_ASTA_MONDI.naufraghi) e le FRASI (SG_ASTA_NAUFRAGHI). Le carte: data/asta-naufraghi.js.
   LA STORIA: naufraghi in ciabatte sulla stessa isola; 🧳 cosa hai salvato, 🛖 il riparo, 🧑‍🤝‍🧑 il compagno, 🗺️ il piano per andarsene. Il primo giorno è
   sempre 🌊 lo sbarco (la cosa salvata), poi 🥥 dispensa vuota, 🌀 tempesta, 🌙 notte nella giungla, 🤒 malanno, 🗿 gli abitanti, 🚢 una nave, 🛶 la fuga.
   Chi esce non muore: RESTA SULL'ISOLA PER SEMPRE. Al posto della ferita un ACCIACCO, che un buon compagno cura. Chi vince torna a casa GRAZIE AL
   SUO PIANO: ogni piano ha il suo «finale» (il lieto fine sta nel racconto, mai sulla carta). Eventi rari: 🐚 vicini di spiaggia e ⛵ un posto solo.
   LE REGOLE (guida intera: D:\\SG-asta-prove\\naufraghi\\frasi\\GUIDA.md; docs/giochi/asta.md): ogni oggetto, anche il più scarso, ha il suo momento bello e
   credibile; nessuno si fa male sul serio; gli abitanti dell'isola sono i più furbi di tutti, mai macchiette; {A} mai maschile né femminile.
   tag: r = si fa notare. Ogni frase è «fatto ¦ battuta».
   ========================================================= */
window.SG_ASTA_NAUFRAGHI = {
  ogg: {
    // ---------------- 🧳 COSA HAI SALVATO ----------------
    "Cassetta degli Attrezzi": { tag: "",
      sbarco: {
        ok: ["{A} tira fuori il metro e misura la spiaggia appena arriva: ventidue metri. «Ci sta il divano.»",
          "La cassetta sbarca intera: in un'ora {A} monta un appendiabiti su una palma. Ora si sente a casa. ¦ Quasi."],
        perde: ["{A} posa la cassetta sul bagnasciuga per contare le viti. La marea conta più in fretta e se la porta."],
        ferito: ["{A} scarica la cassetta di corsa e la chiave inglese sceglie l'alluce. Ora cammina sul tallone."]
      },
      fame: {
        ok: ["Col martello e un chiodo {A} apre un cocco così bene che il villaggio chiede se monta pure i rubinetti.",
          "{A} ripara il secchio di una nonna del villaggio e incassa frittelle di banana per tre."],
        perde: ["{A} baratta la cassetta con un casco di banane: il villaggio finalmente ha un cacciavite. Affare fatto."],
        ferito: ["{A} sega il ramo dei fichi stando a cavalcioni sul ramo. Fichi presi, fondoschiena a fisarmonica."],
        male: ["Al villaggio {A} aggiusta un tavolo, poi una porta, poi un nonno che cigola. La fila arriva al mare. ¦ Ciao, nave."]
      } },
    "Coltellino Multiuso": { tag: "",
      sbarco: {
        ok: ["{A} apre il coltellino e usa, in ordine, lama, cavatappi e forbicine: in un'ora il campo è pronto.",
          "Con la pinzetta del coltellino {A} toglie una spina al granchio del posto. Vicino di casa conquistato."],
        perde: ["{A} mostra tutte le funzioni a un gabbiano. Il gabbiano sceglie la più lucida e decolla col resto."],
        ferito: ["{A} prova il seghetto, poi la lima, poi il punteruolo sul pollice: ora ha un dito fasciato di foglie."]
      },
      fame: {
        ok: ["Il coltellino ha un apriscatole: {A} trova una latta di pesche sulla spiaggia e finalmente la apre.",
          "{A} intaglia un cucchiaio e lo scambia con la nonna: in cambio zuppa di granchio fino a sazietà."],
        perde: ["Il coltellino scivola nella pentola del banchetto comune e {A} lo saluta: ormai cuoce con la zuppa."],
        ferito: ["{A} sbuccia il mango guardando il tramonto: taglietto sul pollice, urla da opera lirica."],
        male: ["{A} intaglia una sedia per la nonna: ora ne vogliono una tutti, e le capanne sono trecento. ¦ Ciao, casa."]
      } },
    "Accendino Antivento": { tag: "",
      sbarco: {
        ok: ["La prima sera {A} accende il falò al primo colpo, col vento contro. Un tucano fischia come allo stadio.",
          "{A} scalda l'acqua del mare in una conchiglia e si fa il pediluvio. La vacanza ricomincia da qui."],
        perde: ["{A} sventola l'accendino davanti a un pellicano per vantarsi. Il pellicano ringrazia e se lo ingoia."],
        ferito: ["{A} avvicina l'accendino per vedere se funziona. Funziona: un sopracciglio è già un ricordo."]
      },
      fame: {
        ok: ["Con l'accendino {A} arrostisce banane sulla brace: il profumo fa arrivare anche il capo villaggio col piatto.",
          "Fuoco acceso, pesce alla griglia: {A} serve cena con tovaglia di foglie e nessuno si lamenta del servizio."],
        perde: ["{A} lo presta agli abitanti per la torta del centenario. La nonna lo infila nel grembiule: perso."],
        ferito: ["{A} soffia sul fuoco con tutta la forza e riceve la cenere in faccia. Ora tossisce a ritmo."],
        male: ["{A} diventa l'unica persona che accende i fuochi del villaggio. Contratto a vita: l'isola è casa."]
      } },
    "Canna da Pesca": { tag: "",
      sbarco: {
        ok: ["Con la canna {A} ripesca dal mare la propria valigia, una sedia e il cappello di un turista.",
          "{A} lancia la lenza sulla palma e tira giù il primo cocco della vacanza, senza muoversi dall'ombra."],
        perde: ["Un pesce enorme abbocca alla canna di {A} e si porta via canna, lenza e pensieri."],
        ferito: ["{A} lancia con troppo stile e l'amo pizzica il fondoschiena: per oggi si mangia in piedi."]
      },
      fame: {
        ok: ["{A} aspetta un'ora, poi il galleggiante sparisce: sull'amo c'è un tonno che fa mezzo villaggio.",
          "La pazienza paga: {A} tira su una cassa di aranciata della nave, ancora chiusa. Pranzo frizzante."],
        perde: ["{A} presta la canna al pescatore del villaggio «un minuto». Torna col pesce, mai con la canna."],
        ferito: ["Sette ore sotto il sole a guardare il galleggiante: {A} ha le spalle al vapore."],
        male: ["{A} scopre il punto di pesca migliore dell'arcipelago e, per non dirlo a nessuno, non lo molla mai più."]
      } },
    "Corda da Alpinismo": { tag: "",
      sbarco: {
        ok: ["{A} lancia la corda e pesca valigie, ciabatte e una sdraio col telo sopra: posto già occupato.",
          "Con la corda {A} fa un'altalena sulla palma più alta della spiaggia. Dopo un naufragio ci vuole."],
        perde: ["Un'onda afferra un capo della corda e {A} l'altro. Braccio di ferro col mare: vince il mare."],
        ferito: ["{A} si arrampica sulla palma per guardare il panorama e scivola giù: palmi delle mani a fuoco."]
      },
      fame: {
        ok: ["{A} si lega alla palma e sale a scatti come un bruco: scende con due caschi di datteri.",
          "Lazo al volo, e il cesto di manghi galleggiante arriva a riva. {A} finge di averlo fatto sempre."],
        perde: ["{A} perde al tiro alla fune col capo villaggio: pranzo per tutti, ma la corda se la tiene lui."],
        ferito: ["{A} strattona un cocco con la corda: il cocco scende dritto sul ginocchio, che ora è un melone."],
        male: ["{A} scala la scogliera, trova un frutteto con vista tramonto e ritira la corda: si resta."]
      } },
    "Telo della Vela Maestra": { tag: "",
      sbarco: {
        ok: ["{A} stende la vela fra due palme: salotto da duecento metri quadri, vista mare compresa.",
          "La vela si gonfia e porta {A} a riva in piedi su una cassa, in grande stile."],
        perde: ["Una raffica prende la vela e il telo parte da solo per un giro del mondo. {A} lo saluta."],
        ferito: ["{A} avvolge il telo troppo stretto e resta mummia per un'ora: ora ha le braccia piene di crampi."]
      },
      fame: {
        ok: ["La vela fa da tovaglia: tutto il villaggio ci posa un piatto e {A} li assaggia tutti.",
          "{A} raccoglie nella vela la pioggia del pomeriggio: acqua fresca per una settimana."],
        perde: ["La comunità adocchia il telo per il tendone delle feste: {A} lo cede per un banchetto."],
        ferito: ["{A} tira il telo pieno d'acqua con tutte le forze: un colpo della strega da manuale."],
        male: ["{A} monta col telo un tendone da circo: il villaggio compra l'abbonamento per duecento stagioni. ¦ Si va in scena!"]
      } },
    "Zaino da Esploratore": { tag: "",
      sbarco: {
        ok: ["Dallo zaino di {A} spunta un paio di calzini asciutti: sulla spiaggia parte la festa.",
          "{A} arriva a riva con lo zaino in testa senza bagnarlo, e lo apre come una valigia di lusso."],
        perde: ["{A} appoggia lo zaino per guardarsi intorno. La risacca se lo porta in esplorazione senza avvisare."],
        ferito: ["Lo zaino pesa quanto un frigo: {A} lo porta fino alla spiaggia e la schiena chiede le ferie."]
      },
      fame: {
        ok: ["In fondo allo zaino c'è una barretta del volo, schiacciata: {A} la divide in sei giorni di banchetti.",
          "{A} riempie lo zaino di mango camminando nella giungla. Torna a passo da mulo, ma con la cena per tutti."],
        perde: ["Un cinghiale infila il muso nello zaino di {A} per la merenda e se ne va indossandolo, da scolaro."],
        ferito: ["{A} assaggia la frutta raccolta senza guardare: dentro c'era un'ape. Labbro da pesce palla."],
        male: ["{A} parte con lo zaino per cercare cibo, trova la valle dei frutti e manda a dire: «Spedite il cuscino»."]
      } },
    "Valigetta del Pronto Soccorso": { tag: "",
      sbarco: {
        ok: ["{A} mette un cerotto a stella a un granchio ammaccato: ora ha un amico che fa la guardia.",
          "{A} apre la valigetta e mette un cerotto a un granchio: in cambio, visita guidata dell'isola."],
        perde: ["Un'ondata strappa la valigetta: i cerotti fanno il bagno uno per uno, lontano da {A}."],
        ferito: ["{A} prova il laccio emostatico per curiosità: ora il braccio sembra un salsicciotto."]
      },
      fame: {
        ok: ["{A} medica il ginocchio di un bambino del villaggio: la mamma ringrazia con un arrosto intero.",
          "Sciroppo per la tosse al capo villaggio: in cambio, pane fresco a domicilio per {A}."],
        perde: ["La dottoressa del villaggio adocchia la valigetta: {A} la scambia per dieci cene, niente resto."],
        ferito: ["{A} scambia le pastiglie del kit per mentine: erano lassative. Giornata tutta di corsa."],
        male: ["{A} diventa la guardia medica dell'isola: con tutti quei ginocchi sbucciati, chi trova il tempo di partire?"]
      } },
    "Filtro per l'Acqua": { tag: "",
      sbarco: {
        ok: ["{A} beve il primo bicchiere dal ruscello filtrato e fa la faccia da sommelier: «Ottima annata».",
          "Il filtro trasforma l'acqua marrone del pantano in acqua da hotel. {A} chiede pure la fettina di limone."],
        perde: ["{A} lava il filtro nel fiume e una trota lo scambia per un'esca di design. Se lo porta in tana."],
        ferito: ["{A} succhia il filtro con tanta foga che ora ha un cerchio perfetto intorno alla bocca."]
      },
      fame: {
        ok: ["Gli abitanti hanno sete e la pompa è rotta: {A} filtra un secchio e incassa focacce calde.",
          "{A} filtra l'acqua dello stagno e ci fa il brodo di pesce più limpido dell'arcipelago."],
        perde: ["{A} lo scambia con una nonna per un tegame di lasagne di taro. Il filtro resta nella sua cucina."],
        ferito: ["Il filtro ha un buco e {A} non lo sa: beve due litri di stagno. La pancia suona come una banda."],
        male: ["{A} apre il chiosco dell'acqua più buona dell'isola: la fila non finisce mai, e addio partenza."]
      } },
    "Fornello da Campo": { tag: "",
      sbarco: {
        ok: ["{A} accende il fornello sulla riva e prepara il primo caffè dell'isola. Civiltà salva.",
          "Col fornello {A} asciuga le ciabatte di mezza spiaggia: un servizio che nessuno si aspettava."],
        perde: ["La bombola rotola giù dal molo con un bloop: {A} la saluta col cucchiaino."],
        ferito: ["{A} soffia sulla fiamma per vedere se c'è: c'era. Ora ha una frangia nuova, molto corta."]
      },
      fame: {
        ok: ["Frittata di uova di gallina selvatica: {A} la gira con un polso da chef e l'isola si alza in piedi.",
          "{A} fa bollire i granchi con foglie profumate: il capo villaggio arriva col tovagliolo già al collo."],
        perde: ["Il cuoco del villaggio si porta via il fornello e paga {A} con due chili di riso."],
        ferito: ["{A} assaggia il brodo dal mestolo bollente: fino a lunedì la lingua non sente niente."],
        male: ["{A} apre la trattoria della spiaggia: prenotazioni fino al 2040. Impossibile partire, si resta."]
      } },
    "Baule del Cuoco": { tag: "",
      sbarco: {
        ok: ["Il baule galleggia: {A} ci sale a cavalcioni e rema fino a riva col mestolo.",
          "Appena a riva, {A} apre il baule e apparecchia per tre: il primo giorno si fa l'aperitivo."],
        perde: ["Il baule, lasciato troppo vicino all'acqua, riparte per la crociera da solo. {A} lo saluta col cucchiaio."],
        ferito: ["{A} apre il baule e il coperchio si richiude sul dito, che ora ha il diametro di una salsiccia."]
      },
      fame: {
        ok: ["Sale, pepe e un cappello da chef: {A} trasforma due granchi e un cocco in un menù di cinque portate.",
          "{A} apre il baule e cucina un brodetto così profumato che il villaggio porta pane e sedie."],
        perde: ["Il cuoco del villaggio si innamora del baule: {A} glielo cede per una cena coi fiocchi. ¦ Con bis."],
        ferito: ["{A} assaggia il peperoncino del cuoco, tutto il barattolino. La lingua prende ferie per una settimana."],
        male: ["La cucina di {A} è così buona che di notte il villaggio nasconde tutte le barche. ¦ E pure i remi."]
      } },
    "Ascia da Boscaiolo": { tag: "",
      sbarco: {
        ok: ["Con due colpi di ascia {A} fa una panchina di palma, la prima dell'isola: ci si siede e si respira.",
          "{A} taglia legna tutto il giorno: il falò è così grande che le lucertole si mettono la crema solare."],
        perde: ["L'ascia si conficca in una radice e non esce più: {A} la lascia lì, come una spada nella roccia."],
        ferito: ["{A} spacca un tronco con la posa da manifesto: il tronco regge, la schiena no."]
      },
      fame: {
        ok: ["Un colpo netto e la noce di cocco si apre in due scodelle perfette: {A} apparecchia.",
          "{A} spacca legna per il forno della nonna e incassa una focaccia calda per ogni ciocco."],
        perde: ["Il capo villaggio confisca l'ascia «per il bene degli alberi». Offre un pranzo di scuse a {A}."],
        ferito: ["{A} colpisce il cocco, che salta dritto in fronte: spunta un bernoccolo da unicorno."],
        male: ["{A} fa una casa sull'albero, poi la terrazza, poi il bagno. A un bagno così non si dice addio."]
      } },
    "Maschera e Pinne": { tag: "",
      sbarco: {
        ok: ["{A} arriva in pinne e maschera e fa cinquanta metri di spiaggia a passi di papera: ola dei bambini.",
          "Con la maschera {A} scopre che sotto la baia c'è un intero reef di lettini gonfiabili. Ne prende uno."],
        perde: ["{A} posa pinne e maschera per camminare: la marea prende una pinna, e il resto la segue per solidarietà."],
        ferito: ["Camminare in pinne sugli scogli è un'arte che {A} non possiede: ginocchia sbucciate da ricreazione."]
      },
      fame: {
        ok: ["{A} si tuffa e riemerge con le mani piene di conchiglie e un polpo aggrappato come guida turistica.",
          "In fondo al mare {A} trova una cassa di ananas sciroppato della crociera. Dessert per tutti."],
        perde: ["Una tartaruga si innamora della maschera di {A}: la infila e se ne va, trascinandosi dietro le pinne."],
        ferito: ["{A} si immerge con la maschera storta, beve mezza baia e starnutisce sale fino a domani."],
        male: ["Sott'acqua {A} trova un giardino di corallo e si mette a portarci i turisti. In città? Mai più."]
      } },
    "Radiolina a Manovella": { tag: "r",
      sbarco: {
        ok: ["{A} gira la manovella e prende una radio di liscio: l'isola intera balla il primo giorno.",
          "{A} gira la manovella e parte un liscio: una capra si alza, vuole ballare e vuole pure guidare."],
        perde: ["{A} gira la manovella con troppa foga: la molla salta, i pezzi volano in mare uno a uno."],
        ferito: ["Due ore di manovella per un notiziario e {A} ha un bicipite grosso come un pompelmo."]
      },
      fame: {
        ok: ["Alla radio danno la ricetta della nonna: {A} la esegue con un cocco e due gamberi. Capolavoro.",
          "Il villaggio vuole sentire la finale: {A} gira la manovella e riceve un pranzo per ogni tempo."],
        perde: ["Il nonno del villaggio si innamora del programma di liscio e tiene la radio. {A} ha una torta."],
        ferito: ["{A} gira la manovella tutta la mattina senza colazione: mano addormentata fino a cena."],
        male: ["{A} racconta al villaggio le notizie della radiolina, inventandone di migliori: contratto a vita."]
      } },
    "Pannello Solare": { tag: "",
      sbarco: {
        ok: ["{A} sbarca col pannello e lo stende al sole come un asciugamano: il posto in spiaggia è preso.",
          "{A} si sdraia all'ombra del pannello: tre lucertole fanno la fila per il posto accanto."],
        perde: ["Il vento prende il pannello come un aquilone. {A} lo guarda volare verso l'isola di qualcun altro."],
        ferito: ["{A} si specchia nel pannello a mezzogiorno per sistemarsi i capelli: la fronte diventa una piadina."]
      },
      fame: {
        ok: ["Il pannello sotto il sole diventa una piastra: {A} ci cuoce banane a rondelle, croccanti.",
          "Gli abitanti mettono in carica il mangianastri per il ballo del sabato: {A} incassa focacce."],
        perde: ["{A} cede il pannello al capo villaggio per un mese di pesce: ora ricarica il suo frullatore."],
        ferito: ["{A} sposta il pannello che scotta come una teglia e ora ha le dita a forma di hot dog."],
        male: ["{A} attacca al pannello un ventilatore pescato in mare e apre l'unico bar fresco dell'isola. ¦ Chiusura: mai."]
      } },
    "Manuale di Sopravvivenza": { tag: "",
      sbarco: {
        ok: ["Capitolo uno: {A} costruisce un tetto di foglie in dieci minuti. Il manuale è fiero.",
          "{A} legge ad alta voce «mantenere la calma» e la mantiene. Anche i gabbiani si siedono."],
        perde: ["{A} usa il manuale per accendere il fuoco, partendo dal capitolo sul fuoco. Fine del manuale."],
        ferito: ["Il manuale dice di strofinare due bastoni: {A} strofina per tre ore e ha le mani a vescica."]
      },
      fame: {
        ok: ["Pagina 40, trappola per gamberi: {A} la monta e al tramonto c'è la fila di gamberi.",
          "{A} confronta le bacche col disegno per un'ora, poi le fa assaggiare prima al manuale. Cena salva."],
        perde: ["Il maestro del villaggio prende il manuale per la scuola: {A} riceve un cesto di frutta."],
        ferito: ["{A} scambia il capitolo sulle bacche buone con quello delle cattive: pancia in rivolta."],
        male: ["{A} applica il manuale così bene che ha orto e galline: il capitolo «tornare a casa» fa da sottopentola."]
      } },
    "Binocolo del Capitano": { tag: "",
      sbarco: {
        ok: ["Dalla riva {A} punta il binocolo e trova la spiaggia più comoda: ombra, brezza e zero vicini di ombrellone.",
          "Col binocolo {A} vede la ciabatta destra a duecento metri. La recupera. Coppia riunita."],
        perde: ["{A} appoggia il binocolo sullo scoglio e una fregata se lo mette al collo. Promossa lei."],
        ferito: ["{A} guarda il sole col binocolo per controllare l'ora. Ora vede palline verdi ovunque."]
      },
      fame: {
        ok: ["{A} becca col binocolo un pappagallo che nasconde i fichi in un buco: dispensa scoperta, lui furibondo.",
          "{A} vede col binocolo una nonna che tira la pasta e si presenta giusto in tempo per il pranzo."],
        perde: ["Un bambino del villaggio si innamora del binocolo: {A} lo lascia in cambio di un sacco di arance."],
        ferito: ["Cammina col binocolo agli occhi per cercare frutta e finisce in un cespuglio spinoso: {A} è puntaspilli."],
        male: ["{A} vede col binocolo una baia segreta piena di frutta e acqua dolce. Si trasferisce lì. Per sempre."]
      } },
    "Rete da Pesca": { tag: "",
      sbarco: {
        ok: ["{A} appende la rete tra due palme e ci russa dentro. I pesci, saputo che è in ferie, fanno festa.",
          "Con la rete {A} salva dal mare una cassa intera di bibite. Le cose si mettono bene."],
        perde: ["La marea porta via la rete con dentro un'alga, due ciabatte e la pazienza di {A}."],
        ferito: ["{A} si impiglia nella rete per un'ora e si libera con i segni a quadretti sulle gambe."]
      },
      fame: {
        ok: ["{A} tira su la rete così piena di sardine che il villaggio arriva col pane prima ancora dell'invito.",
          "{A} pesca un bel pesce e un pescatore del villaggio insegna la ricetta del brodetto della nonna."],
        perde: ["Il villaggio ha la rete rotta e compra quella di {A} per una settimana di pranzi."],
        ferito: ["{A} tira la rete piena come un bue: la schiena dice «basta così» in tutte le lingue."],
        male: ["{A} entra nella squadra dei pescatori e riceve la maglia col nome. La nave? Quel giorno si pesca."]
      } },
    "Borraccia Termica": { tag: "",
      sbarco: {
        ok: ["{A} apre la borraccia sulla spiaggia: dentro c'è ancora il ghiaccio del bar della nave. Brindisi.",
          "La borraccia galleggia dritta come una boa e {A} la segue fino alla spiaggia più fresca."],
        perde: ["{A} appoggia la borraccia sullo scoglio: tre salti, un tuffo, ed è del mare."],
        ferito: ["{A} dà un sorso alla borraccia credendola fresca: dentro bolle ancora il brodo del buffet. Lingua lessa."]
      },
      fame: {
        ok: ["{A} riempie la borraccia di succo di cocco fresco: il capo villaggio scambia un sorso con un pranzo.",
          "Nella borraccia c'è ancora la cioccolata calda della nave: {A} fa colazione da re, vista mare."],
        perde: ["Le formiche portano in processione la borraccia zuccherata: {A} si toglie il cappello e le lascia passare."],
        ferito: ["{A} scuote la borraccia per controllare se c'è qualcosa: il tappo salta dritto sul naso."],
        male: ["{A} trova una sorgente gelata in montagna e ne diventa custode: da lassù non scende più."]
      } },
    "Torcia Subacquea": { tag: "",
      sbarco: {
        ok: ["Sott'acqua, la torcia di {A} trova le scarpe perse di mezza crociera. Spiaggia in festa.",
          "La sera {A} fa le ombre cinesi sulla scogliera: una scimmia esige di sapere come finisce il coniglio."],
        perde: ["Un polpo abbraccia la torcia accesa di {A} e se la porta sul fondo: finalmente ha la luce in casa."],
        ferito: ["{A} guarda dentro la torcia per vedere se è accesa: era accesa. Ora vede cerchi gialli."]
      },
      fame: {
        ok: ["Di notte i granchi vengono alla luce: {A} ne conta quaranta e ne cucina quattro, con riguardo.",
          "{A} illumina il reef e un'aragosta, credendosi sul palco, si presenta a cena da sola."],
        perde: ["Il pescatore del villaggio vuole la torcia per la notte: {A} la cede per un tonno intero."],
        ferito: ["{A} si tuffa di notte con la torcia in bocca e ritorna con la mandibola che cigola."],
        male: ["{A} scopre sul fondo un giardino di luci e ne diventa custode: a casa non torna più."]
      } },
    "Sacco di Riso": { tag: "",
      sbarco: {
        ok: ["Il sacco fa da salvagente e da cuscino: {A} si sveglia in spiaggia dopo un sonnellino magnifico.",
          "{A} arriva a riva abbracciando il riso come un parente. Al primo sole il sacco fa da poltrona."],
        perde: ["Il sacco si apre in mare e diventa la cena di tutti i pesci della baia. {A} guarda il banchetto."],
        ferito: ["{A} porta il sacco sulla schiena fino alla capanna: la schiena resta piegata a punto di domanda."]
      },
      fame: {
        ok: ["Riso al cocco, riso al mango, riso con riso: {A} sfama mezza isola e diventa celebrità.",
          "{A} offre una manciata di riso a un gallo smarrito: il gallo ricambia con un nido pieno di uova."],
        perde: ["Il sacco finisce in cucina al villaggio per la festa del raccolto: {A} mangia bene, ma il riso è andato."],
        ferito: ["{A} assaggia il riso crudo dalla fame: la pancia si gonfia come un palloncino da festa."],
        male: ["{A} semina due chicchi per scherzo e nasce una risaia da curare ogni mattina, per sempre. ¦ Addio, traghetto."]
      } },
    "Pentola d'Acciaio": { tag: "",
      sbarco: {
        ok: ["{A} arriva a riva spingendo la pentola piena di bagagli: il primo bollito di valigie della storia.",
          "{A} batte il mestolo sulla pentola: tre anatre si mettono in fila per il rancio. ¦ Disciplinate."],
        perde: ["Un'onda riempie la pentola e la porta giù: {A} vede il coperchio fare ciao."],
        ferito: ["{A} usa la pentola come cappello a mezzogiorno: in un quarto d'ora ha la testa lessa."]
      },
      fame: {
        ok: ["{A} mette tutto quello che trova nella pentola: la zuppa dell'isola esce un capolavoro.",
          "Nella pentola di {A} ci sta la cena di venti abitanti, che portano sedie, pane e storie."],
        perde: ["La pentola finisce al villaggio per la sagra del cocco e {A} ne torna con un pranzo, senza pentola."],
        ferito: ["{A} afferra la pentola dal fuoco con le mani nude: ora ha due guanti di aloe."],
        male: ["{A} porta la pentola alla mensa del villaggio: coda ogni giorno, e il mestolo non si può lasciare. Mai."]
      } },
    "Bussola da Marinaio": { tag: "",
      sbarco: {
        ok: ["Dal canotto {A} segue l'ago della bussola e approda nell'unica spiaggia con l'ombra già pronta. ¦ Nord: relax.",
          "A riva tutti girano in tondo; {A} apre la bussola, punta a est e trova una sorgente prima di pranzo."],
        perde: ["Mentre {A} scende dal canotto, la bussola scivola in acqua e affonda puntando il nord fino all'ultimo."],
        ferito: ["{A} sbarca senza staccare gli occhi dall'ago e prende in piena fronte l'unica palma della spiaggia."]
      },
      fame: {
        ok: ["Dispensa vuota: {A} segue la bussola nella giungla e sbuca in un bananeto che nessuno aveva visto.",
          "{A} baratta una lezione di bussola con un abitante dell'isola: in cambio, un cesto di frutta e frittelle."],
        perde: ["{A} cede la bussola a un pescatore per tre pesci: cena ottima, ma adesso il nord ce l'ha lui."],
        ferito: ["Dispensa vuota: {A} segue l'ago senza mai girare, attraversa le ortiche e torna con le gambe a pois."],
        male: ["La bussola porta {A} in una valle piena di manghi: da lì la sirena della nave non si sente. Si resta."]
      } },
    "Zanzariera": { tag: "",
      sbarco: {
        ok: ["{A} usa la zanzariera come rete e raccoglie dal mare ciabatte, costumi e un materassino ancora gonfio.",
          "La prima sera le zanzare arrivano in massa: {A} è dietro la zanzariera e saluta con la manina."],
        perde: ["Un colpo di vento gonfia la zanzariera di {A} come un paracadute e se la porta oltre la collina."],
        ferito: ["{A} scende a riva con la zanzariera in testa, non vede il gradino di roccia e torna con un ginocchio viola."]
      },
      fame: {
        ok: ["Niente da mangiare: {A} cala la zanzariera in laguna e la tira su piena di gamberetti.",
          "{A} presta la zanzariera al villaggio per coprire le torte dalle mosche. Paga: una fetta di ognuna."],
        perde: ["{A} scambia la zanzariera con un piatto di riso al cocco. Stanotte le zanzare ringraziano."],
        ferito: ["{A} infila una mano fuori dalla zanzariera per prendere un fico: in un secondo è un guantone di punture."],
        male: ["La zanzariera piace al villaggio come velo da sposa: {A} apre l'atelier e ha nozze prenotate fino al 2040."]
      } },
    "Sacco a Pelo": { tag: "",
      sbarco: {
        ok: ["{A} gonfia d'aria il sacco a pelo, ci sale a cavallo e arriva a riva senza fare una bracciata.",
          "Sulla spiaggia tira un vento gelido e tutti tremano: {A} si infila nel sacco a pelo e dorme al caldo."],
        perde: ["Il sacco a pelo di {A}, steso ad asciugare, scivola giù dallo scoglio e parte con la marea."],
        ferito: ["{A} prova a camminare dentro il sacco a pelo per non sporcarsi i piedi: tre passi e un naso sbucciato."]
      },
      fame: {
        ok: ["{A} sale sotto il banano col sacco a pelo spalancato e scuote il tronco: la colazione ci cade dentro.",
          "Il capo villaggio ha un ospite e niente letto: {A} presta il sacco a pelo e guadagna pranzo e cena."],
        perde: ["{A} baratta il sacco a pelo per un casco di banane: buonissime, ma la sera non coprono niente."],
        ferito: ["Per fame {A} sogna un panino, morde la cerniera del sacco a pelo e resta col labbro a canotto."],
        male: ["{A} scopre che chi dorme non sente la fame: si chiude nel sacco a pelo e la nave chiama a vuoto."]
      } },
    "Semi per l'Orto": { tag: "",
      sbarco: {
        ok: ["{A} mostra le bustine di semi a una signora del villaggio: lei in cambio offre tetto, zappa e zuppa.",
          "{A} pianta subito un seme di zucchina: un pescatore si intenerisce e regala un annaffiatoio."],
        perde: ["{A} apre le bustine al vento per contare i semi. Il vento li conta meglio e se li tiene tutti."],
        ferito: ["Per piantare subito i semi {A} zappa con le mani tutto il giorno: la schiena resta piegata a virgola."]
      },
      fame: {
        ok: ["Dispensa vuota, ma i semi di ravanello di {A} sono già spuntati: a cena c'è l'insalata.",
          "{A} semina il basilico: il profumo attira un pescatore che porta il pesce in cambio di qualche foglia."],
        perde: ["Un pappagallo scambia le bustine di semi di {A} per l'aperitivo e non ne avanza neanche uno."],
        ferito: ["{A} assaggia il peperoncino appena cresciuto per vedere se è maturo: la lingua fuma per un pezzo."],
        male: ["I pomodori spuntati da quei semi bevono due volte al giorno: {A} resta, chi li bagna sennò?"]
      } },
    "Cassa di Acqua Minerale": { tag: "",
      sbarco: {
        ok: ["La cassa di acqua galleggia e {A} ci si aggrappa fino a riva: salvagente e aperitivo insieme.",
          "Tutti a terra con la gola secca: {A} offre da bere e in due minuti ha un materasso e tre nuovi amici."],
        perde: ["{A} appoggia la cassa sul bagnasciuga per riprendere fiato e un'onda se la riporta in alto mare."],
        ferito: ["{A} vuole portare tutta la cassa su per la duna: all'arrivo le braccia toccano le ginocchia."]
      },
      fame: {
        ok: ["{A} scambia mezza cassa di frizzante col villaggio, che non ha mai visto le bollicine: arriva un banchetto.",
          "La pancia brontola: {A} beve due bottiglie di fila, canta un rutto intonato e un pescatore regala un pesce."],
        perde: ["{A} baratta l'intera cassa d'acqua per un vassoio di lasagne di taro. Erano buone, e adesso che sete."],
        ferito: ["{A} scuote la frizzante per fare scena: il tappo parte e lascia un bernoccolo sul sopracciglio."],
        male: ["Il villaggio paga un pesce per ogni bottiglia: {A} si mette a cercare la sorgente e di partire non parla più."]
      } },
    "Giubbotto di Salvataggio": { tag: "",
      sbarco: {
        ok: ["{A} approda col giubbotto a pancia in su, mani dietro la nuca, come in vasca da bagno.",
          "Il giubbotto ha il fischietto: {A} soffia una volta e un delfino fa da guida fino alla spiaggia più bella."],
        perde: ["{A} stende il giubbotto ad asciugare e un pellicano ci costruisce sopra il nido."],
        ferito: ["{A} gonfia il giubbotto mentre è ancora sugli scogli: rimbalza, rotola e si graffia tutte le gambe."]
      },
      fame: {
        ok: ["Col giubbotto {A} va a galla fino al banco di ostriche al largo e torna con la pancia piena.",
          "Un bambino del villaggio impara a nuotare col giubbotto di {A}: per ringraziare, la mamma fa il pane."],
        perde: ["{A} dà il giubbotto a un pescatore in cambio della cena: lui è così contento che ci mangia dentro."],
        ferito: ["{A} galleggia ore a cercare pesci col giubbotto: le spalle restano fuori e diventano due pomodori."],
        male: ["Il villaggio cerca qualcuno per la torretta: {A} si presenta col giubbotto e firma un contratto a vita."]
      } },
    "Impermeabile da Marinaio": { tag: "",
      sbarco: {
        ok: ["Acquazzone allo sbarco: {A} chiude l'impermeabile e mette piede a riva senza una goccia addosso.",
          "{A} allarga l'impermeabile al vento e il canotto, con quella vela gialla, arriva a riva prima di tutti."],
        perde: ["Il vento soffia dentro l'impermeabile appeso a un ramo: parte a braccia aperte, e a {A} resta un bottone."],
        ferito: ["{A} tiene l'impermeabile chiuso sotto il sole a picco: a riva suda tutto e ha la faccia color lampone."]
      },
      fame: {
        ok: ["{A} riempie le tasche dell'impermeabile di cocco, datteri e una noce gigante: spesa fatta in un giro.",
          "Di notte piove: {A} raccoglie l'acqua nel cappuccio dell'impermeabile e al mattino offre da bere a tutti."],
        perde: ["{A} baratta l'impermeabile con un sacco di patate dolci. Il capo villaggio lo sfoggia al sole a mezzogiorno."],
        ferito: ["Nella tasca {A} dimentica un mango di tre giorni: lo mangia e la pancia suona la sirena della nave."],
        male: ["Il cappuccio giallo convince il villaggio che {A} sappia quando piove: ora c'è la fila ogni mattina."]
      } },
    "Lente d'Ingrandimento": { tag: "",
      sbarco: {
        ok: ["Prima sera senza fiammiferi: {A} punta la lente sul sole al tramonto e la spiaggia ha il suo falò.",
          "Con la lente {A} legge la scritta sotto il sedile del canotto: «Emergenza». C'erano tenda e biscotti!"],
        perde: ["Un gabbiano scambia il luccichio della lente di {A} per un pesce e se la porta nel nido."],
        ferito: ["{A} si addormenta in spiaggia con la lente sulla pancia: al risveglio c'è un tondo rosso perfetto."]
      },
      fame: {
        ok: ["{A} arrostisce una banana col raggio di sole della lente: viene tale profumo che il villaggio paga per il bis.",
          "Con la lente {A} scova le briciole di un biscotto, le segue e arriva al deposito dei cocchi maturi."],
        perde: ["{A} baratta la lente col nonnetto del villaggio per un pesce alla brace: lui ci legge il giornale del 1998."],
        ferito: ["{A} guarda da vicino un bacello piccante con la lente e lo tocca col naso: starnuti fino a notte."],
        male: ["La lente rivela insetti mai visti: {A} apre un museo di formiche e delle navi non vuole più sapere."]
      } },
    "Cassa di Arance": { tag: "",
      sbarco: {
        ok: ["{A} rovescia le arance in mare, ci si stende sopra come su un tappeto galleggiante e approda con la spremuta.",
          "Il villaggio non ha mai visto un'arancia: {A} ne regala una e riceve un tetto con veranda."],
        perde: ["La cassa di {A} si apre sugli scogli: le arance partono rotolando verso il mare in fila indiana."],
        ferito: ["{A} giocola con le arance per festeggiare lo sbarco e una torna giù dritta nell'occhio: cerchio viola."]
      },
      fame: {
        ok: ["Dispensa vuota? {A} siede sulla cassa e distribuisce spicchi: il mattino è salvo e l'umore pure.",
          "{A} fa la spremuta coi piedi, la chiama ricetta di famiglia e il villaggio la paga con una grigliata."],
        perde: ["Le scimmie credono che le arance siano il loro regalo di compleanno: a {A} restano le bucce."],
        ferito: ["{A} mangia dodici arance di fila per non farle andare a male: la pancia chiede ferie."],
        male: ["{A} pianta i semi delle arance e promette di restare finché non fanno frutto. Ci vogliono sette anni."]
      } },
    "Generatore a Benzina": { tag: "r",
      sbarco: {
        ok: ["{A} lega il canotto al generatore acceso, che vibra come un motorino e spinge tutto fino a riva.",
          "Il generatore parte al primo strappo: {A} accende una lampadina e il villaggio viene a fare la fila."],
        perde: ["{A} molla il generatore sul canotto per scendere prima: il canotto riparte e il motore va con lui."],
        ferito: ["{A} tira la cordicella del generatore con troppa foga: il gomito dà forfait e si gratta solo a sinistra."]
      },
      fame: {
        ok: ["{A} attacca al generatore un frullatore trovato nel relitto: cocco frullato per mezza spiaggia.",
          "Il rombo del generatore fa scappare i pesci dritti nella rete stesa dal villaggio: a {A} un terzo del bottino."],
        perde: ["{A} cede il generatore al capo villaggio per una cena con dieci portate. La luce gli serviva per il bingo."],
        ferito: ["{A} cucina una frittella sul motore caldo del generatore: buonissima, ma le dita sono fritte anche loro."],
        male: ["Senza il generatore di {A} alla festa non si balla: il villaggio manda via ogni nave che si avvicina."]
      } },
    "Sacco di Patate": { tag: "",
      sbarco: {
        ok: ["La nave va giù, ma il sacco di patate galleggia: {A} ci si siede sopra e arriva a riva remando coi piedi.",
          "Allo sbarco {A} apre il sacco e regala una patata a testa: in un minuto ha quattro amici nuovi."],
        perde: ["Il sacco di {A} si scuce sul canotto e le patate saltano in mare una dopo l'altra."],
        ferito: ["{A} scende dal canotto col sacco in spalla e la schiena si piega come una sedia a sdraio."]
      },
      fame: {
        ok: ["Dispensa vuota: {A} mette le patate sotto la cenere calda e a cena mezza spiaggia fa la fila.",
          "{A} taglia le patate a fettine, le frigge sul sasso rovente e il villaggio paga in pesce fresco."],
        perde: ["{A} scambia il sacco intero con un piatto di gnocchi già pronti: finiti gli gnocchi, finite le patate."],
        ferito: ["Per la fame {A} morde una patata cruda grossa come una scarpa e resta con la pancia gonfia."],
        male: ["{A} pianta le patate e spuntano a centinaia: c'è un campo da zappare e nessuno può partire."]
      } },
    "Cassa di Chiodi": { tag: "",
      sbarco: {
        ok: ["Allo sbarco {A} pianta due chiodi in un tronco e appende le ciabatte: la casa ha già l'attaccapanni.",
          "Il villaggio non ha mai visto un chiodo: {A} scende a riva, ne mostra uno e riceve una capanna."],
        perde: ["Un'ondata strappa la cassa di chiodi a {A} sulla riva e la trascina sul fondo, pesante com'è."],
        ferito: ["{A} si siede di botto sulla cassa di chiodi: uno sporge, e punge proprio lì dietro."]
      },
      fame: {
        ok: ["La pancia brontola: {A} inchioda una rete di rami, la mette in laguna e la tira su con tre pesci.",
          "{A} ripara il tetto del forno del villaggio con due chiodi: per ringraziare sfornano pane a volontà."],
        perde: ["{A} cede la cassa al falegname del villaggio per una torta di cocco: i chiodi restano da lui."],
        ferito: ["{A} batte un chiodo per aprire un cocco, sbaglia mira e il pollice diventa una melanzana."],
        male: ["Tutto il villaggio vuole mensole nuove: {A} ha chiodi e lavoro per dieci anni e disdice il ritorno."]
      } },
    "Amaca da Viaggio": { tag: "",
      sbarco: {
        ok: ["{A} lega l'amaca fra due palme appena a riva e fa il primo pisolino della vacanza, lontano dai sassi.",
          "Dal canotto {A} stende l'amaca come una rete e ci raccoglie dentro le valigie che galleggiano."],
        perde: ["Il vento gonfia l'amaca appesa male da {A}: vola sul mare come un aquilone e non torna."],
        ferito: ["Allo sbarco {A} sale sull'amaca di slancio, si ribalta e batte il naso sulla sabbia dura."]
      },
      fame: {
        ok: ["Zero provviste: {A} cala l'amaca in mare come una rete e la tira su piena di sardine.",
          "{A} stende l'amaca sotto il banano e scuote il tronco: la colazione ci cade dentro senza un graffio."],
        perde: ["Il capo del villaggio cerca un posto per dormire: {A} gli dà l'amaca in cambio di un arrosto."],
        ferito: ["{A} si allunga dall'amaca per afferrare un mango, l'amaca gira e la spalla ci resta sotto."],
        male: ["{A} si dondola sull'amaca e ci sta così bene che lascia ripartire la nave e resta sull'isola."]
      } },
    "Telone Impermeabile": { tag: "",
      sbarco: {
        ok: ["Piove allo sbarco: {A} apre il telone e sotto si infila tutta la scialuppa, con gratitudine.",
          "{A} stende il telone sulla sabbia rovente e tutti attraversano la spiaggia senza scottarsi i piedi."],
        perde: ["{A} usa il telone per coprire i bagagli e una raffica lo porta in cima al vulcano."],
        ferito: ["Sbarcando {A} inciampa nel telone lungo come un tappeto e si sbuccia tutti e due i gomiti."]
      },
      fame: {
        ok: ["Non c'è niente da bere: {A} raccoglie la pioggia nel telone e riempie tutte le zucche dell'isola.",
          "Il villaggio ha la festa sotto il diluvio: {A} fa da tetto col telone e si mangia tutto il buffet."],
        perde: ["{A} dà il telone ai pescatori per coprire le barche: paga un cesto di pesce, il telone resta lì."],
        ferito: ["{A} tira giù il telone pieno d'acqua per bere e la secchiata arriva tutta in testa: raffreddore."],
        male: ["{A} monta col telone un cinema all'aperto e il pubblico chiede repliche ogni sera: non si parte più."]
      } },
    "Coppia di Walkie-Talkie": { tag: "r",
      sbarco: {
        ok: ["{A} lancia un walkie-talkie alla scialuppa dietro: «A destra c'è sabbia!». Arrivano tutti senza scogli.",
          "{A} appende un walkie-talkie a una palma e dice «Benvenuti»: il villaggio corre a sentire e porta frutta."],
        perde: ["Un walkie-talkie di {A} scivola in mare e l'altro continua a fare solo glu glu."],
        ferito: ["{A} urla nel walkie-talkie tutto il tragitto verso riva e arriva con la voce da rana."]
      },
      fame: {
        ok: ["{A} nasconde un walkie-talkie nel banano: la scimmia sente una voce, scappa e molla il casco.",
          "{A} prende le ordinazioni del villaggio col walkie-talkie e con le consegne si paga pranzo e cena."],
        perde: ["I due walkie-talkie di {A} finiscono le pile al primo «pronto»: diventano due mattoncini muti."],
        ferito: ["{A} corre nella giungla seguendo il «mi ricevi?» dell'altro apparecchio e si graffia tutte le gambe."],
        male: ["Il villaggio assume {A} come centralino dell'isola: c'è sempre una chiamata e si rinuncia al ritorno."]
      } },
    "Carta Nautica": { tag: "",
      sbarco: {
        ok: ["Dal canotto {A} legge la carta, evita la scogliera e approda nella baia con l'acqua dolce.",
          "{A} stende la carta sulla sabbia e trova segnato un pozzo: in mezz'ora tutti bevono."],
        perde: ["{A} piega la carta per farne un cappello: al quinto giro si strappa in mille coriandoli."],
        ferito: ["{A} cammina sulla spiaggia col naso nella carta e va a sbattere contro un tronco: bernoccolo."]
      },
      fame: {
        ok: ["La cambusa è deserta: {A} trova sulla carta una secca piena di vongole e torna col secchio colmo.",
          "Un pescatore non ha mai visto la sua isola disegnata: {A} gliela mostra e riceve il pesce del giorno."],
        perde: ["{A} usa la carta per incartare il pesce alla brace: buonissimo, ma la rotta si è sciolta nell'olio."],
        ferito: ["{A} segue sulla carta un frutteto, taglia per la palude e torna con venti punture di zanzara."],
        male: ["Sulla carta c'è una X: {A} si mette a scavare per cercarla e la nave non aspetta chi scava."]
      } },
    "Termos di Minestrone": { tag: "",
      sbarco: {
        ok: ["Arrivati a riva tutti battono i denti: {A} apre il termos e il minestrone ancora caldo rimette in piedi.",
          "Sulla spiaggia {A} stappa il termos, il profumo di casa arriva al villaggio e portano il pane."],
        perde: ["{A} lascia il termos al sole sugli scogli: il tappo parte come un razzo e il minestrone si sparge ovunque."],
        ferito: ["{A} beve il minestrone appena sbarcati, ancora bollente: la lingua sventola fuori per un'ora."]
      },
      fame: {
        ok: ["Non resta una briciola: {A} allunga il minestrone con acqua e verdure dell'isola e ci mangiano in dieci.",
          "Al banchetto il capo assaggia il minestrone di {A}, chiede la ricetta e paga con un cosciotto."],
        perde: ["{A} finisce il minestrone e lascia il termos aperto: un granchio ci entra, chiude e se ne va."],
        ferito: ["{A} apre il termos dopo tre giorni di sole: il minestrone ha le bollicine e la pancia pure."],
        male: ["Il villaggio scopre il minestrone e apre una mensa: {A} cucina a pranzo e cena, niente viaggio."]
      } },
    "Secchio con la Corda": { tag: "",
      sbarco: {
        ok: ["La scialuppa imbarca acqua: {A} svuota a secchiate e tutti toccano riva con le valigie salve.",
          "Appena a riva {A} cala il secchio in un vecchio pozzo dietro la spiaggia e tira su acqua fresca."],
        perde: ["{A} riempie il secchio di sabbia fino all'orlo per le valigie: il fondo si stacca di colpo."],
        ferito: ["Allo sbarco {A} fa girare il secchio per la corda, come un lazo, e se lo prende sul mento."]
      },
      fame: {
        ok: ["Ora di pranzo, piatti vuoti: {A} cala il secchio dallo scoglio e lo tira su con dentro un polpo distratto.",
          "La signora del pozzo ha la schiena a pezzi: {A} tira su l'acqua col secchio e incassa una torta."],
        perde: ["La corda di {A} si sfilaccia sul bordo del pozzo e il secchio resta laggiù, irraggiungibile."],
        ferito: ["{A} tira su il secchio pieno di cocchi e la corda scorre veloce: palmi delle mani in fiamme."],
        male: ["{A} trova sul fondo del pozzo acqua frizzante naturale: si mette a imbottigliarla e resta lì."]
      } },
    "Arco da Tiro a Segno": { tag: "",
      sbarco: {
        ok: ["La corrente spinge via il canotto: {A} lancia a riva una freccia con lo spago e un pescatore ci tira tutti.",
          "{A} salta a terra, infilza al primo colpo un cocco sulla palma e il villaggio applaude dal molo."],
        perde: ["{A} mostra l'arco a un pellicano, che lo prende nel becco e se lo porta nel suo nido."],
        ferito: ["Sbarcando {A} tende l'arco per scena, la corda schiocca sul braccio e lascia una riga viola."]
      },
      fame: {
        ok: ["Fame da lupi: {A} scocca una freccia nel casco di banane e il casco cade tutto intero.",
          "Al torneo del villaggio si vince un banchetto: {A} fa tre centri con l'arco e si porta a casa l'arrosto."],
        perde: ["{A} mira a un cocco altissimo e tira la corda troppo forte: l'arco si spacca in due."],
        ferito: ["{A} tira al frutto più alto, la freccia rimbalza sul ramo e il frutto atterra sulla testa."],
        male: ["{A} dà lezioni di arco ai bambini del villaggio: gli allievi aumentano ogni giorno e non si parte più."]
      } },
    "Sestante": { tag: "",
      sbarco: {
        ok: ["Dal canotto {A} punta il sestante sul sole, indica a sinistra e tocca terra proprio davanti alla sorgente.",
          "{A} sbarca guardando nel sestante e il villaggio, convinto di avere davanti uno scienziato, offre la cena."],
        perde: ["{A} usa il sestante per spaccare una noce di cocco: la noce resta intera, il sestante no."],
        ferito: ["{A} guarda il sole troppo a lungo nel sestante e per tutto il giorno vede palline verdi."]
      },
      fame: {
        ok: ["La frutta è finita: {A} calcola col sestante l'ora della bassa marea e raccoglie cozze a secchi.",
          "Il pescatore vuole sapere quando arrivano i tonni: {A} lo calcola col sestante e riceve il primo pescato."],
        perde: ["{A} lascia il sestante a mezzogiorno sul sasso: le lenti si crepano e non misura più niente."],
        ferito: ["{A} cammina all'indietro per misurare una palma col sestante e si siede in un cactus."],
        male: ["{A} calcola che l'isola non è su nessuna mappa, decide di battezzarla e resta a scriverne la guida."]
      } },
    "Casco con la Lampada": { tag: "",
      sbarco: {
        ok: ["Si sbarca di notte: {A} accende la lampada del casco e guida il canotto tra gli scogli fino alla sabbia.",
          "Allo sbarco un cocco cade dritto in testa: il casco di {A} fa «toc» e il cocco si apre a metà."],
        perde: ["{A} si china e il casco con la lampada resta incastrato fra due rami: da lì non si stacca più."],
        ferito: ["Sbarco al buio: la lampada del casco di {A} si spegne e il ginocchio trova uno scoglio."]
      },
      fame: {
        ok: ["Dispensa vuota: di notte {A} accende la lampada sull'acqua e i pesci salgono dritti nel retino.",
          "Col casco acceso {A} entra in una grotta buia e scopre vecchi barattoli di marmellata."],
        perde: ["La lampada del casco di {A} frigge, fa una scintilla e si spegne per sempre."],
        ferito: ["{A} accende la lampada di sera per cenare e le falene arrivano tutte dritte in faccia."],
        male: ["In grotta {A} scopre pietre che brillano e apre le visite guidate: c'è fila fino a Natale."]
      } },
    "Cassa di Pasta": { tag: "",
      sbarco: {
        ok: ["{A} si siede sulla cassa di pasta nel canotto: arriva a riva con la cena asciutta e tutti fanno festa.",
          "Appena a terra {A} mostra un pacco di spaghetti: il villaggio ha già il sugo e offre tetto e tavolo."],
        perde: ["La cassa di {A} si sfonda allo sbarco e i gabbiani fanno sparire ogni singolo spaghetto."],
        ferito: ["{A} porta la cassa di pasta sulla testa fino a riva: ora il collo pende di lato."]
      },
      fame: {
        ok: ["La pancia brontola: {A} cuoce le penne nell'acqua di mare, già salata, e sfama mezza spiaggia.",
          "{A} insegna al villaggio la carbonara con le uova locali: standing ovation e pranzo pagato a vita."],
        perde: ["{A} dimentica la pasta aperta sotto la pioggia: la mattina dopo è un unico mattone di colla."],
        ferito: ["{A} scola la pasta in una foglia di banano bucata e l'acqua bollente arriva sui piedi."],
        male: ["{A} cucina una pasta così buona che il villaggio apre una trattoria con un solo cuoco: non si parte più."]
      } },
    "Canotto di Salvataggio": { tag: "",
      sbarco: {
        ok: ["{A} arriva a riva sul canotto senza bagnarsi un piede e lo capovolge: ecco il primo tetto.",
          "{A} riempie il canotto di valigie e ombrelloni e lo spinge a riva: nessuno perde il bagaglio."],
        perde: ["{A} trascina il canotto sugli scogli appuntiti: un lungo sibilo e resta solo una frittata di gomma."],
        ferito: ["Il canotto si ribalta a due metri da riva e {A} beve mezzo oceano: singhiozzo fino a sera."]
      },
      fame: {
        ok: ["Niente da mangiare: {A} rema col canotto fino al relitto e torna con una cassa di biscotti.",
          "Il villaggio ha un mercato sull'isolotto di fronte: {A} fa da traghetto col canotto e si paga in frutta."],
        perde: ["{A} accende il fuoco troppo vicino al canotto: la gomma si scioglie e addio gite al largo."],
        ferito: ["{A} rema sotto il sole a cercare pesci e torna con la nuca color peperone."],
        male: ["Col canotto {A} scopre una spiaggia con la sorgente calda, ci si trasferisce e al ritorno non pensa più."]
      } },
    "Scarponi da Montagna": { tag: "",
      sbarco: {
        ok: ["Il fondale è pieno di ricci: {A} scende con gli scarponi e porta a riva tutti, uno per volta.",
          "Sabbia rovente allo sbarco: con gli scarponi {A} corre avanti e si prende l'ombra migliore."],
        perde: ["{A} lascia gli scarponi ad asciugare sulla spiaggia: un granchio si trasferisce dentro e non li molla."],
        ferito: ["{A} nuota fino a riva con gli scarponi ai piedi e le gambe non si muovono più per i crampi."]
      },
      fame: {
        ok: ["La cambusa è deserta: {A} scala la collina con gli scarponi e torna con un sacco di mango maturi.",
          "Il villaggio deve pestare la manioca: {A} ci balla sopra con gli scarponi puliti e cena gratis."],
        perde: ["{A} mette gli scarponi vicino al fuoco: le suole si sciolgono e da domani si va in giro scalzi."],
        ferito: ["{A} marcia tutto il giorno in cerca di frutta con gli scarponi bagnati: vesciche grandi come olive."],
        male: ["In cima al monte {A} trova una valle col clima perfetto e da lassù non si scende più."]
      } },
    "Batteria della Scialuppa": { tag: "",
      sbarco: {
        ok: ["La scialuppa si ferma a metà strada: {A} attacca la batteria al motorino e si arriva a riva in gloria.",
          "Sbarco al buio: {A} collega un faretto alla batteria e il villaggio arriva a scaricare le valigie."],
        perde: ["{A} lascia la batteria al sole sul canotto: si gonfia, sbuffa fumo e non dà più un filo di corrente."],
        ferito: ["{A} porta la batteria in braccio fino a riva: pesa come un nonno e le braccia cadono giù."]
      },
      fame: {
        ok: ["Non resta una briciola: {A} attacca un frullatore alla batteria e serve cocco frappè a tutta la spiaggia.",
          "Il villaggio vuole la musica per la festa: {A} dà corrente alle casse e si porta via il buffet."],
        perde: ["{A} dimentica il faretto acceso tutta la notte: al mattino la batteria è completamente scarica."],
        ferito: ["{A} tocca i due poli insieme per accendere il fuoco: i capelli restano dritti e il dito fuma."],
        male: ["{A} accende l'unica lampadina dell'isola: il villaggio nomina un guardiano della luce e non si parte più."]
      } },
    "Griglia da Barbecue": { tag: "",
      sbarco: {
        ok: ["{A} usa la griglia capovolta come zattera per le valigie e le spinge a riva a nuoto.",
          "Appena a terra {A} monta la griglia: il villaggio sente profumo di grigliata e arriva con le sedie."],
        perde: ["{A} lascia la griglia a riva e la salsedine la riduce in una notte a un mucchio di ruggine."],
        ferito: ["{A} sbarca abbracciando la griglia e una gamba di ferro atterra proprio sul piede."]
      },
      fame: {
        ok: ["Ora di pranzo, piatti vuoti: {A} mette sulla griglia banane e cozze raccolte lì davanti ed è festa.",
          "Con la griglia accesa {A} cucina il pesce del villaggio e si tiene i bocconi migliori."],
        perde: ["{A} mette sulla griglia un fuoco enorme: le sbarre si piegano e le banane finiscono nella cenere."],
        ferito: ["{A} gira le banane con le dita sulla griglia rovente: ora ha le righe sui polpastrelli."],
        male: ["{A} griglia così bene che il villaggio offre una casa con giardino: chi torna in città?"]
      } },
    "Coperta di Lana": { tag: "",
      sbarco: {
        ok: ["La sera dello sbarco fa freddo: con la coperta {A} scalda tre naufraghi e riceve in cambio le scarpe.",
          "Il canotto ha un buco: la coperta di lana lo tappa, {A} ci preme sopra e si arriva a riva."],
        perde: ["La coperta di {A} è stesa su un ramo: un caprone ci si infila e scappa via."],
        ferito: ["Sbarco a quaranta gradi e {A} si avvolge nella coperta di lana: bollicine rosse ovunque."]
      },
      fame: {
        ok: ["Niente da mangiare: stesa la coperta sotto il fico, {A} scuote i rami e raccoglie la cena.",
          "La nonna del villaggio ha il mal di schiena: la coperta di {A} la guarisce e arrivano i dolci."],
        perde: ["{A} stende la coperta troppo vicino al falò: resta un fazzoletto bruciacchiato."],
        ferito: ["{A} va a cercare frutta con la lana in testa a mezzogiorno e torna con un colpo di caldo."],
        male: ["La coperta è così morbida che {A} dorme tutto il giorno e le navi passano senza vedere nessuno."]
      } },
    "Valigia di un Altro Passeggero": { tag: "",
      sbarco: {
        ok: ["{A} apre la valigia di un altro e indossa la vestaglia a fiori: ora le scimmie danno del lei.",
          "Nella valigia ci sono un telo mare e due cuscini: {A} monta il salotto sulla sabbia."],
        perde: ["Il proprietario della valigia arriva a nuoto, ringrazia {A} e se la riprende, calzini compresi."],
        ferito: ["{A} prova le scarpe col tacco trovate in valigia sulla sabbia molle: caviglia fuori servizio."]
      },
      fame: {
        ok: ["Sotto i calzini c'è una scorta di torroncini: il proprietario era goloso e {A} ringrazia.",
          "{A} indossa lo smoking trovato in valigia: il villaggio pensa a un ispettore e offre il pranzo."],
        perde: ["{A} baratta tutta la valigia con un tacchino arrosto: adesso è la valigia di un altro ancora."],
        ferito: ["In valigia c'è un barattolino senza etichetta che {A} assaggia: era crema per i piedi. Nausea."],
        male: ["Nella valigia ci sono scarpe da tango: {A} apre una scuola e ha il calendario pieno per quarant'anni."]
      } },
    "Ombrello": { tag: "",
      sbarco: {
        ok: ["{A} apre l'ombrello e plana sulla riva come Mary Poppins, senza un capello fuori posto.",
          "{A} pianta l'ombrello nella sabbia: subito sotto ci sono una capra e un paguro che litigano per il posto."],
        perde: ["Il vento gira l'ombrello a tazza e lo porta in cielo: {A} lo guarda diventare un puntino."],
        ferito: ["{A} apre l'ombrello di scatto a due centimetri dal naso. Il naso non gradisce."]
      },
      fame: {
        ok: ["Ombrello rovesciato sotto la palma: {A} scuote il tronco e raccoglie datteri a secchiate.",
          "{A} presta l'ombrellino alla nonna che va al mercato: in cambio pesce fritto da asporto."],
        perde: ["Il capo villaggio si innamora dell'ombrello come scettro: {A} lo baratta per un maialetto."],
        ferito: ["{A} usa l'ombrello come arpione per i datteri: punta, scivola, ginocchio sbucciato."],
        male: ["{A} noleggia l'unico ombrello della spiaggia: ci sono già trecento prenotati. ¦ Impossibile partire."]
      } },
    "Cassa di Fagioli in Scatola": { tag: "",
      sbarco: {
        ok: ["{A} monta le scatolette a piramide sulla spiaggia: per la prima notte è il monumento dell'isola.",
          "La cassa galleggia bene: {A} ci arriva a riva a cavalcioni e la apre come un tesoro."],
        perde: ["La cassa di {A} si spacca sugli scogli e i barattoli affondano uno a uno, con gran dignità."],
        ferito: ["{A} apre la scatoletta coi denti: ora fischia le esse e il pappagallo risponde a tono."]
      },
      fame: {
        ok: ["Fagioli scaldati al sole: {A} ne fa un banchetto e il capo villaggio chiede il bis con la mano sul cuore.",
          "{A} fa dei bonghi coi barattoli vuoti e li scambia al villaggio per pane caldo."],
        perde: ["{A} regala tutta la cassa alla sagra del villaggio: applausi, e non avanza neanche una scatoletta."],
        ferito: ["Quattro scatole in una sera: la pancia di {A} si gonfia come un canotto e brontola tutta la notte."],
        male: ["La pentolata di fagioli di {A} diventa festa nazionale e va rifatta ogni domenica: si resta."]
      } },
    "Materassino Gonfiabile": { tag: "",
      sbarco: {
        ok: ["{A} arriva a riva sul materassino come una star in piscina, con la ciabatta a prua.",
          "Il materassino diventa il divano dell'isola: {A} ci si appisola e il tramonto aspetta."],
        perde: ["Un riccio bacia il materassino: fiiiiu, e {A} lo guarda schizzare via sgonfio tra le onde."],
        ferito: ["{A} gonfia il materassino in un fiato solo: testa leggera e guance da scoiattolo."]
      },
      fame: {
        ok: ["Nessun pesce sospetta di un materassino: {A} allunga la mano al largo e porta a casa la cena.",
          "{A} carica il materassino di noci di cocco e lo trascina a riva come un camion."],
        perde: ["I bambini del villaggio vogliono il materassino come scivolo: {A} lo cede per una merenda gigante."],
        ferito: ["{A} si addormenta sul materassino al largo: un lato bianco, l'altro color gambero."],
        male: ["Il materassino porta {A} in una laguna di manghi e lì si sgonfia: missione compiuta. Si resta."]
      } },
    "Chitarra": { tag: "r",
      sbarco: {
        ok: ["{A} arriva a riva con la chitarra in alto e attacca un accordo: un'iguana chiede subito la sua canzone.",
          "La prima sera {A} suona sulla spiaggia: un delfino salta a tempo. Il naufragio pare quasi una vacanza."],
        perde: ["Un'onda strappa la chitarra a {A} e la porta al largo, mentre suona da sola un ultimo do."],
        ferito: ["{A} suona tre ore di fila per tirare su il morale: i polpastrelli ora sono polpette."]
      },
      fame: {
        ok: ["{A} canta una serenata sotto la capanna della nonna: piovono pane, formaggio e un polpettone.",
          "Una ninna nanna di {A} addormenta il pappagallo guardiano del fico: frutta per tutta la settimana."],
        perde: ["Il comitato feste confisca a {A} la chitarra per la sagra: in cambio arrosto, restituzione mai."],
        ferito: ["Una corda salta in mezzo alla canzone e frusta {A} sul naso: ora c'è una riga rossa da pirata."],
        male: ["Il villaggio si innamora delle canzoni di {A}: serenata ogni domenica, prenotata fino ai 90 anni."]
      } },
    "Lenzuola della Cabina": { tag: "",
      sbarco: {
        ok: ["{A} fa delle lenzuola una tenda a righe, con la targhetta «Cabina 312» all'ingresso.",
          "{A} annoda le lenzuola e scende dagli scogli come in un film di evasione. ¦ Evasione dal nulla."],
        perde: ["Una raffica porta via le lenzuola: {A} le guarda volare in formazione col gabbiano."],
        ferito: ["{A} si avvolge nel lenzuolo come un involtino e ci suda dentro fino a sera: sfogo ovunque."]
      },
      fame: {
        ok: ["{A} usa il lenzuolo come setaccio nella pozza: esce fuori una frittura di gamberetti.",
          "{A} presta le lenzuola come strascico a una sposa: tornano con sopra tre piani di torta."],
        perde: ["Le nonne si prendono le lenzuola per farne tovaglie: {A} mangia a sbafo, ma non le rivede."],
        ferito: ["{A} annoda il lenzuolo a sacco, lo riempie di mango e lo porta in salita: collo di legno."],
        male: ["{A} apre la lavanderia del villaggio e il capo consegna i calzini dal 1987. ¦ Arrivederci, casa."]
      } },
    "Specchio del Bagno": { tag: "",
      sbarco: {
        ok: ["{A} si guarda allo specchio appena arriva a riva: capelli pieni di alghe, ma che aria da avventura.",
          "Con lo specchio {A} fa luce riflessa dentro la grotta e scopre un divano di foglie già pronto."],
        perde: ["Un pappagallo si innamora del suo riflesso e scappa con lo specchio di {A}. Sono molto felici."],
        ferito: ["{A} si ammira nello specchio a mezzogiorno: il riflesso brucia e il naso diventa un faro."]
      },
      fame: {
        ok: ["{A} manda un lampo agli abitanti sulla collina: capiscono «ho fame» e mandano giù un cesto.",
          "Una scimmia si incanta allo specchio di {A} e si fa le facce, mentre le sfilano il casco di banane."],
        perde: ["La nonna si guarda, dice «finalmente mi vedo» e paga {A} in frittate. Lo specchio resta da lei."],
        ferito: ["{A} cammina guardandosi allo specchio e trova una radice: bernoccolo, ammirato subito da vicino."],
        male: ["{A} apre con quello specchio il primo parrucchiere dell'isola: primo buco libero in agenda, nel 2070."]
      } },
    "Macchina Fotografica": { tag: "",
      sbarco: {
        ok: ["{A} fotografa l'isola, ingrandisce uno scatto e dietro un cespuglio scopre un'amaca che nessuno aveva visto.",
          "Il flash spaventa una zanzara e illumina la grotta: {A} ci trova un letto di foglie pronto."],
        perde: ["Una gazza marina vede l'obiettivo, lo scambia per un tesoro e porta via tutta la macchina di {A}."],
        ferito: ["{A} indietreggia per inquadrare il tramonto e si siede sul cactus, con la posa giusta."]
      },
      fame: {
        ok: ["Il capo villaggio vuole il ritratto ufficiale: {A} scatta e si porta a casa un banchetto.",
          "Con lo zoom {A} trova il nido delle uova fresche, in cima alla collina."],
        perde: ["La suocera del capo adora le foto e sequestra la macchina: a {A} restano tre pranzi."],
        ferito: ["{A} si sdraia tra le ortiche per fotografare un fiore: adesso la pelle è tutta a pois."],
        male: ["{A} fotografa i matrimoni del villaggio: agenda piena fino alla pensione. A casa vedranno le foto."]
      } },
    "Scatola del Cucito": { tag: "",
      sbarco: {
        ok: ["{A} cuce le ciabatte rotte con filo rosso: sono le più alla moda della spiaggia.",
          "Con ago e filo {A} rattoppa un salvagente e ne fa un'amaca: fischia a ogni dondolio e concilia il sonno."],
        perde: ["La scatola di {A} si rovescia in acqua: i bottoni nuotano via come un banco di sardine."],
        ferito: ["{A} si siede sul puntaspilli dimenticato nella sabbia: in piedi per tutto il giorno."]
      },
      fame: {
        ok: ["{A} rattoppa la vela del pescatore del villaggio e torna con un tonno sotto braccio.",
          "Con filo e ago {A} fa un retino di calze e pesca gamberetti dalla pozza. Fritto misto in riva."],
        perde: ["La sarta del villaggio prende a {A} la scatola «per tre minuti». Dopo tre pranzi è ancora lì."],
        ferito: ["{A} cuce tenendo l'ago in bocca e si punge il labbro: per due giorni parla come un pesce."],
        male: ["{A} cuce il vestito della sposa del villaggio: dodici altre spose si mettono in fila. L'isola è casa."]
      } },
    "Crema Solare": { tag: "",
      sbarco: {
        ok: ["{A} si spalma la crema e prende il sole tutto il giorno: pelle da pubblicità, nessuna scottatura.",
          "{A} spalma la crema a un maialino rosso come un'aragosta: lui ringrazia mostrando un ruscello."],
        perde: ["Il tubetto finisce in mare e galleggia verso l'alto mare. {A} lo vede partire profumato."],
        ferito: ["{A} si mette la crema a chiazze, lasciando fuori le orecchie: due ciliegie mature."]
      },
      fame: {
        ok: ["Il villaggio ha la pelle cotta: {A} vende un dito di crema a testa e torna con un banchetto.",
          "{A} spalma crema sulle spalle del capo villaggio, che sospira e apparecchia per due."],
        perde: ["La nonna più vanitosa del villaggio si tiene il tubetto e ripaga {A} con tre torte di riso."],
        ferito: ["{A} confonde il tubetto con la maionese sul pane: mal di pancia al cocco."],
        male: ["{A} apre la spa solare del villaggio: tra una crema di cocco e l'altra, le navi diventano un rumore."]
      } },
    "Tavola da Surf": { tag: "",
      sbarco: {
        ok: ["{A} arriva a riva surfando l'ultima onda del naufragio, in piedi, con applauso dei pellicani.",
          "La tavola piantata nella sabbia fa da porta di casa: {A} ci incide «Si prega di bussare»."],
        perde: ["Un'onda ruba la tavola a {A} e se la porta a fare surf per conto suo."],
        ferito: ["{A} si alza sulla tavola nella risacca e cade di pancia: ora è color bistecca."]
      },
      fame: {
        ok: ["Dalla tavola {A} avvista il banco di acciughe e ne porta a riva un secchio pieno.",
          "{A} usa la tavola come vassoio per portare frutta agli abitanti: mancia in torta di cocco."],
        perde: ["Il villaggio scopre il surf: {A} baratta la tavola per un maialino arrosto e non la rivede più."],
        ferito: ["{A} porta la tavola in testa col vento forte e una raffica la fa girare: collo da civetta."],
        male: ["{A} apre la scuola di surf del villaggio: venti allievi e un diploma d'alga. La nave può aspettare."]
      } },
    "Fischietto": { tag: "r",
      sbarco: {
        ok: ["{A} fischia e tutta la spiaggia si mette in fila: nasce la prima riunione di condominio.",
          "Al fischio di {A} un branco di delfini si volta e indica la spiaggia più comoda."],
        perde: ["{A} fischia con tanto fiato che il fischietto vola via di bocca e finisce in mare."],
        ferito: ["{A} fischia tutto il giorno: le guance fanno male come dopo il dentista."]
      },
      fame: {
        ok: ["Al fischio di {A} le capre del villaggio si mettono in fila per due: latte fresco, turno prenotato.",
          "{A} arbitra la partita del villaggio e viene pagato in polpette, anche per i supplementari."],
        perde: ["Il capo vuole il fischietto per arbitrare il torneo: {A} ottiene una cena e un cartellino giallo di foglia."],
        ferito: ["{A} fischia accanto a un alveare. Le api non amano la musica: naso doppio."],
        male: ["{A} fischia così bene che diventa l'arbitro dell'isola. Il recupero è al minuto ottocento e non finisce."]
      } },
    "Mazzo di Carte": { tag: "",
      sbarco: {
        ok: ["Sulla spiaggia {A} fa un solitario per calmarsi: un tasso guarda da dietro e sbuffa a ogni errore.",
          "{A} fa un castello di carte su una roccia e il vento, per rispetto, smette di soffiare."],
        perde: ["Il vento sparge il mazzo per tutta la spiaggia: {A} recupera solo il due di picche."],
        ferito: ["{A} mescola le carte con troppo stile: dieci dita, dieci taglietti."]
      },
      fame: {
        ok: ["{A} insegna la briscola agli abitanti e vince un banchetto di pesce, con rivincita a pranzo.",
          "{A} fa sparire un asso davanti al bambino del villaggio, che per rivederlo porta un casco di banane."],
        perde: ["Il capo villaggio perde a scopa contro {A} e sequestra il mazzo «per indagini»."],
        ferito: ["Partita a rubamazzo con un nonno: manata sul tavolo così forte che {A} ha il polso gonfio."],
        male: ["Il torneo di briscola del villaggio dura anni e {A} è in finale. Chi lascia una finale? Si resta."]
      } },
    "Pallone da Spiaggia": { tag: "",
      sbarco: {
        ok: ["{A} arriva a riva abbracciando il pallone, che galleggia meglio di un salvagente.",
          "La prima partita è contro i pellicani: {A} perde ai rigori, perché il loro portiere ha il gozzo."],
        perde: ["Un calcio troppo forte e il pallone di {A} sorvola la barriera corallina. Addio."],
        ferito: ["{A} si tuffa di testa sul pallone e trova il palo di palma: bernoccolo da campionato."]
      },
      fame: {
        ok: ["Un tiro al volo e il mango scende dal ramo più alto: {A} festeggia come ai Mondiali.",
          "{A} insegna palla avvelenata ai bambini del villaggio: per premio, frittelle a volontà."],
        perde: ["Il villaggio vuole il pallone per la finale: {A} lo vende per un arrosto intero."],
        ferito: ["Rovesciata sulla sabbia dura per prendere una noce: {A} ha la schiena a fisarmonica."],
        male: ["{A} porta la fascia del villaggio e giura di restare fino alla prima vittoria. Stanno zero a quarantuno."]
      } },
    "Scatola di Biscotti": { tag: "",
      sbarco: {
        ok: ["{A} arriva a riva con la latta in testa: biscotti asciutti, merenda di benvenuto.",
          "Sulla spiaggia {A} offre un biscotto a un gabbiano, che resta a fare la guardia per tutto il giorno."],
        perde: ["La latta di {A} rotola in acqua e salpa verso l'orizzonte con tutti i frollini a bordo."],
        ferito: ["{A} assaggia un biscotto pieno di mare: lingua di carta vetrata per tutto il giorno."]
      },
      fame: {
        ok: ["{A} scova sul fondo un biscotto al cioccolato e lo mangia al tramonto: felicità piena.",
          "Un bambino del villaggio scambia due frollini di {A} con sei mango e una ricetta segreta."],
        perde: ["Le formiche entrano in fila nella latta e se la portano via, biscotti compresi. {A} le lascia andare."],
        ferito: ["{A} morde un frollino diventato sasso: un dente fa sciopero e chiede il dentista."],
        male: ["La nonna vuole la ricetta dei biscotti: {A} si ritrova con le chiavi del forno e il turno all'alba."]
      } },
    "Divisa da Cameriere": { tag: "",
      sbarco: {
        ok: ["{A} arriva a riva in divisa perfetta e apparecchia la spiaggia con foglie piegate a ventaglio.",
          "Con il vassoio a lato e il papillon al collo, {A} trasforma il primo cocco in un aperitivo."],
        perde: ["La giacca si asciuga su un ramo e un gabbiano se la porta via: ora il cameriere è lui. {A} ordina."],
        ferito: ["In divisa nera sotto il sole di mezzogiorno {A} suda fino ai calzini: colpo di calore leggero."]
      },
      fame: {
        ok: ["Il villaggio ha un matrimonio senza camerieri: {A} serve e torna con la torta intera.",
          "{A} saluta il capo villaggio con un inchino da sala: «Il solito?» e arriva un piatto fumante."],
        perde: ["Il nipote del capo si innamora della giacca: {A} la cede per un capretto arrosto."],
        ferito: ["{A} corre col vassoio sulla sabbia e prende una buca: caviglia a gelatina."],
        male: ["{A} trova lavoro al ristorante del villaggio: il primo giorno libero è segnato per il 2091."]
      } },
    "Racchette da Tennis": { tag: "",
      sbarco: {
        ok: ["{A} mette le racchette ai piedi come ciaspole e cammina sulla sabbia molle senza affondare.",
          "Il primo pomeriggio {A} palleggia con un cocco e un pappagallo arbitro: nasce il Roland Cocco."],
        perde: ["{A} le pianta nella sabbia per segnare il posto: la marea decide che il posto è suo."],
        ferito: ["{A} schiaccia un cocco con la racchetta: il cocco resta intero, il gomito diventa da tennista."]
      },
      fame: {
        ok: ["Con la racchetta {A} intercetta al volo un pesce volante. Punto, partita e cena.",
          "{A} colpisce i rami con la racchetta e raccoglie fichi nella maglietta: smash da campione."],
        perde: ["Il prof di ginnastica del villaggio requisisce a {A} le racchette per il torneo. Paga in riso."],
        ferito: ["Uno smash a una mosca e {A} si colpisce la fronte: stampo a quadratini, perfetto."],
        male: ["{A} apre la scuola di tennis del villaggio: la prima allieva è la nonna e vuole vincere Wimbledon. ¦ Addio, casa."]
      } },
    "Lampada a Olio": { tag: "",
      sbarco: {
        ok: ["La sera {A} accende la lampada: la spiaggia sembra una trattoria e un pellicano chiede il menù.",
          "Con la lampada {A} esplora la grotta e trova marmellata della nave: colazione sistemata."],
        perde: ["La lampada scivola dallo scoglio e spegne la sua carriera in mare. {A} la saluta al buio."],
        ferito: ["{A} tocca il vetro caldo per vedere se è caldo: era caldo. Vescica a forma di cuore."]
      },
      fame: {
        ok: ["Con la lampada di notte {A} trova il sentiero dei mango maturi e ne fa scorta.",
          "{A} illumina la cena del villaggio e si prende il posto d'onore accanto alla pentola."],
        perde: ["Il capo villaggio la vuole per l'altare del comitato feste: {A} la scambia per una grigliata."],
        ferito: ["{A} annusa l'olio per capire se è buono da mangiare: nausea da lucerna."],
        male: ["{A} accende la lampada e inizia una storia a puntate: il villaggio ne vuole mille. ¦ Il finale non arriva."]
      } },
    "Secchiello e Paletta": { tag: "",
      sbarco: {
        ok: ["{A} costruisce un castello di sabbia col secchiello: è la prima casa dell'isola, con ponte levatoio.",
          "Il secchiello raccoglie conchiglie, ciabatte e occhiali persi. {A} arreda la spiaggia in un'ora."],
        perde: ["Due granchi prendono a {A} paletta e secchiello e vanno a costruire un condominio altrove."],
        ferito: ["{A} scava con tanto entusiasmo che si riempie le unghie di sabbia e le spalle di bruciature."]
      },
      fame: {
        ok: ["Paletta in mano, {A} scava dove sputano le vongole: un secchiello pieno, spaghetti al mare.",
          "{A} riempie il secchiello di more lungo il sentiero e torna con la bocca viola e la pancia piena."],
        perde: ["{A} cede il secchiello al bimbo del capo villaggio per una torta intera: affare tra adulti."],
        ferito: ["{A} scava per cercare acqua dolce e trova un riccio di terra: pungiglioni sul palmo."],
        male: ["{A} vince la gara di castelli e ora ogni famiglia ne vuole uno col garage. ¦ Cantiere a vita."]
      } },
    "Barattolo di Miele": { tag: "",
      sbarco: {
        ok: ["{A} arriva a riva stringendo il miele e se ne spalma un dito: la vita è subito più dolce.",
          "Col miele {A} attira le farfalle: sono così tante che fanno da ombrellone al primo pranzo."],
        perde: ["Il barattolo scivola dalle mani unte e rotola dritto in mare. Il mare si addolcisce, {A} no."],
        ferito: ["{A} mangia il miele e un'ape arriva per reclamarlo: puntura sulla punta del naso."]
      },
      fame: {
        ok: ["Miele sul cocco, miele sulla banana: {A} apre la merenda più ricca dell'arcipelago.",
          "{A} scambia un cucchiaino di miele con la nonna: in cambio focacce per tutta la settimana."],
        perde: ["Un procione infila la zampa, poi la testa, nel miele di {A} e scappa col barattolo per cappello."],
        ferito: ["{A} si mangia mezzo barattolo in cinque minuti: la pancia fa rumori da caverna."],
        male: ["{A} segue le api fino al loro bosco, assaggia il miele e manda a dire che casa può aspettare in eterno."]
      } },
    "Stivali di Gomma": { tag: "",
      sbarco: {
        ok: ["{A} sbarca negli stivali gialli senza bagnarsi le calze. Record dell'isola.",
          "Con gli stivali {A} salva un paguro dal fango delle mangrovie: il paguro indica il posto più asciutto."],
        perde: ["Uno stivale resta nel fango, l'altro lo segue: {A} rimane in calzini."],
        ferito: ["{A} tiene gli stivali tutto il giorno al caldo: piedi cotti in salsa di gomma."]
      },
      fame: {
        ok: ["{A} usa uno stivale come secchio per le vongole e torna con la cena: profumo di gomma a parte.",
          "Con gli stivali {A} aiuta nella risaia del villaggio e torna con un sacco di riso e complimenti."],
        perde: ["Il contadino del villaggio si innamora degli stivali: {A} li cede per un maialino arrosto."],
        ferito: ["{A} salta in una pozza con gli stivali, fiducia totale: era alta fino al collo. Raffreddore."],
        male: ["{A} pianta un orto nel fango, poi un altro: la terra chiama, le navi no. Si resta."]
      } },
    "Scacchiera": { tag: "",
      sbarco: {
        ok: ["{A} apre la scacchiera sulla sabbia e una vecchia tartaruga si mette a guardare la mossa.",
          "La scacchiera chiusa diventa il tavolino di {A}: il primo giorno si pranza con eleganza."],
        perde: ["La risacca porta via scacchiera e pezzi: {A} salva solo un pedone, che ci resta malissimo."],
        ferito: ["{A} pensa a una mossa per due ore al sole: la testa è calda come una piastra."]
      },
      fame: {
        ok: ["Il capo villaggio perde a scacchi e paga con un banchetto. {A} dà scacco anche al dolce.",
          "{A} incide una scacchiera per i nonni del villaggio: in cambio uova fresche ogni mattina."],
        perde: ["I nonni del villaggio si tengono la scacchiera di {A} e in cambio lasciano un pranzo al giorno."],
        ferito: ["{A} mangia un alfiere di legno per sbaglio, pensando fosse un dattero: mal di pancia da torre."],
        male: ["La nonna medita la terza mossa da un mese e {A} ha giurato di non alzarsi. ¦ La nave può andare."]
      } },
    "Megafono dell'Animatore": { tag: "r",
      sbarco: {
        ok: ["{A} grida «Buongiorno isola!» nel megafono: l'eco risponde e i pappagalli si mettono in fila.",
          "Col megafono {A} chiama i bagagli dispersi per nome: ne tornano tre, con la marea."],
        perde: ["Un'onda strappa il megafono a {A} mentre urla l'aquagym: ora la fanno le balene."],
        ferito: ["{A} fa animazione per cinque ore filate: la voce se n'è andata, resta un fischio."]
      },
      fame: {
        ok: ["{A} chiama la tombola col megafono e il villaggio impazzisce: paga in cesti di frutta.",
          "Col megafono {A} chiama i pescatori al volo: ognuno porta un pesce per lo spettacolo."],
        perde: ["Le nonne del villaggio sequestrano il megafono a {A} per chiamare i nipoti a cena: a vita."],
        ferito: ["{A} urla a squarciagola che vuole una pizza: nessuna pizza, gola di carta vetrata."],
        male: ["{A} porta l'animazione al villaggio col megafono: balli di gruppo alle sei, ferie mai. Addio navi."]
      } },
    "Carrello dei Bagagli": { tag: "r",
      sbarco: {
        ok: ["{A} si siede sul carrello, scende a razzo dalla scialuppa e frena davanti alla palma migliore.",
          "Il carrello rotola sulla sabbia carico di valigie altrui: {A} ha un guardaroba nuovo di zecca."],
        perde: ["Sulla discesa il carrello di {A} prende velocità, saluta tutti e finisce in mare con un gran tuffo."],
        ferito: ["{A} spinge il carrello senza guardare, inciampa nella ruota e saltella su un piede solo."]
      },
      fame: {
        ok: ["{A} va per la giungla col carrello e torna con una montagna di cocchi: scorta per una settimana.",
          "Il villaggio deve portare le ceste al mercato: {A} le spinge col carrello e la paga è in pesce."],
        perde: ["{A} scambia il carrello per una pentola di stufato: ora i bambini ci fanno le corse in salita."],
        ferito: ["{A} spinge il carrello pieno di frutta in salita e la schiena decide di restare a novanta gradi."],
        male: ["{A} mette un tendone sul carrello e vende granite in giro per l'isola: il giro non finisce mai."]
      } },
    "Moka": { tag: "",
      sbarco: {
        ok: ["{A} scalda la moka su un sasso: il profumo arriva al villaggio e spunta un comitato di benvenuto.",
          "{A} sbatte la moka col cucchiaino a mo' di campanella e tutti i naufraghi si mettono in fila, ordinati."],
        perde: ["La moka di {A} rotola giù dal canotto e va a fondo borbottando, come se fosse già pronta."],
        ferito: ["{A} apre la moka appena tolta dal sasso rovente: le dita diventano cinque salsicciotti."]
      },
      fame: {
        ok: ["Niente colazione: {A} fa il caffè coi chicchi di un cespuglio e il villaggio accorre con le brioche.",
          "{A} fa bollire nella moka un'erba profumata e la serve come tisana: il pescatore ricambia col tonno."],
        perde: ["{A} baratta la moka con un piatto di gnocchi di taro: il capo villaggio la mette in vetrina."],
        ferito: ["{A} beve una moka di chicchi verdi a stomaco vuoto e vibra tutto il pomeriggio come un frullino."],
        male: ["Il caffè di {A} è così buono che il villaggio fa la fila all'alba: nasce un bar, e chi parte più?"]
      } },
    "Cappello di Paglia": { tag: "",
      sbarco: {
        ok: ["{A} usa il cappello come secchiello, svuota il canotto a tempo di record e tocca terra senza bagnarsi.",
          "Sole a picco sulla spiaggia: {A} cala la tesa sugli occhi e si sistema a riposare come in un resort."],
        perde: ["Il cappello di {A} vola via, plana sulla laguna come un disco e una tartaruga ci sale a bordo."],
        ferito: ["Il cappello ripara la testa di {A}, ma non le braccia: a riva sono rosse fino al gomito."]
      },
      fame: {
        ok: ["{A} passa sotto i banani col cappello rovesciato e lo riempie di frutta fino all'orlo.",
          "Una signora del villaggio adora il cappello: {A} glielo presta per la foto e riceve una torta di zucca intera."],
        perde: ["{A} scambia il cappello di paglia con un piatto di polenta: la capra del villaggio si mangia il cappello."],
        ferito: ["{A} dà il cappello per un pesce, resta a testa nuda e a mezzogiorno vede due isole."],
        male: ["{A} intreccia cappelli per tutto il villaggio: ordini per un anno, e la nave riparte a mani vuote."]
      } },
    "Vassoio d'Argento": { tag: "",
      sbarco: {
        ok: ["{A} si sdraia sul vassoio d'argento e scivola a riva come un antipasto di lusso.",
          "{A} fa lampeggiare il vassoio al sole: il villaggio vede il segnale e manda una barca a prendere i bagagli."],
        perde: ["Il vassoio di {A} scivola giù dal canotto e va a fondo lucidissimo."],
        ferito: ["{A} si specchia nel vassoio a mezzogiorno e si abbrustolisce il mento come un crostino."]
      },
      fame: {
        ok: ["{A} si presenta al villaggio col vassoio vuoto e un gran sorriso: torna con una piramide di spiedini.",
          "{A} usa il vassoio come piastra sul sasso rovente: le focaccine del villaggio escono perfette."],
        perde: ["Il capo villaggio adora il vassoio e lo vuole per il tè: {A} lo cede per un piatto di riso."],
        ferito: ["{A} impila troppe ciotole di brodo sul vassoio e inciampa: ciabatte piene e piedi lessati."],
        male: ["Alle feste del villaggio nessuno serve come {A} col vassoio: tre matrimoni al giorno, e chi parte?"]
      } },
    "Scopa": { tag: "",
      sbarco: {
        ok: ["{A} spazza via dalla spiaggia alghe e gusci e in cinque minuti ha il posto più pulito dell'isola.",
          "Un serpentello si avvicina al canotto; {A} allunga la scopa e lo accompagna gentilmente altrove."],
        perde: ["{A} usa la scopa come remo: la corrente se la prende e la porta a spazzare un altro oceano."],
        ferito: ["{A} spazza con tanta foga che il manico torna indietro sul naso: ora sembra un clown."]
      },
      fame: {
        ok: ["{A} batte il ramo del mango con la scopa: piovono frutti maturi e c'è pure il bis.",
          "La nonna del villaggio vede {A} spazzare così bene che offre pranzo per tutta la settimana."],
        perde: ["{A} baratta la scopa con un cartoccio di pesce fritto: ora la usa la nonna per scacciare i turisti."],
        ferito: ["{A} stacca un cocco col manico, ma il cocco sceglie proprio il piede: saltelli per tutto il pranzo."],
        male: ["{A} spazza il mercato per un piatto di riso: il villaggio è così contento che firma un contratto a vita."]
      } },
    "Prosciutto Intero": { tag: "",
      sbarco: {
        ok: ["{A} sbarca col prosciutto in spalla come un neonato: i gabbiani fanno largo davanti a tanta autorità.",
          "Tutti a riva a mani vuote; {A} affetta il prosciutto e ha subito amici, coperte e posto al fuoco."],
        perde: ["Un grosso cane del villaggio annusa il prosciutto di {A} e corre via trascinandolo nella giungla."],
        ferito: ["{A} si butta in mare per salvare il prosciutto e torna con un riccio nel sedere. Il salume sta bene."]
      },
      fame: {
        ok: ["La dispensa è vuota, ma il prosciutto no: {A} affetta, serve e l'isola intera si calma.",
          "Il villaggio non ha mai assaggiato il prosciutto: {A} scambia tre fette per un banchetto di pesce e frutta."],
        perde: ["{A} lascia il prosciutto sotto una palma per un minuto: torna e trova un cinghiale sdraiato e pieno."],
        ferito: ["Per precauzione {A} si fa fuori mezzo prosciutto: sete da cammello e pancia a mongolfiera."],
        male: ["Con l'osso del prosciutto in insegna nasce la salumeria di {A}: clienti in coda e nave ignorata."]
      } },
    "Tanica Vuota": { tag: "",
      sbarco: {
        ok: ["{A} si tiene alla tanica vuota, che galleggia come un sogno, e arriva a riva senza muovere un braccio.",
          "{A} batte la tanica come un tamburo: il villaggio accorre a vedere il concerto e porta da bere."],
        perde: ["La tanica scappa di mano a {A} e se ne va saltellando sulle onde, leggera com'è."],
        ferito: ["{A} infila un dito nel collo della tanica e il dito non esce più: a cena si mangia con una mano sola."]
      },
      fame: {
        ok: ["{A} riempie la tanica alla cascata e al villaggio, a secco da ore, la pagano con un pranzo.",
          "{A} taglia la tanica in due e ha una pentola e un cestino: la zuppa è salva."],
        perde: ["{A} baratta la tanica con un pesce alla griglia: il pescatore ci mette dentro le esche."],
        ferito: ["{A} riempie la tanica fino all'orlo e la porta su per la collina: ora ha un braccio più lungo dell'altro."],
        male: ["{A} organizza il trasporto dell'acqua al villaggio con la tanica: ora ha un posto fisso e le ferie mai."]
      } },
    "Racchettoni da Spiaggia": { tag: "",
      sbarco: {
        ok: ["{A} rema coi due racchettoni come con due pagaie e tocca terra prima delle altre scialuppe.",
          "Appena a riva un cocco cade dalla palma: {A} lo ribatte col racchettone prima che colpisca qualcuno."],
        perde: ["{A} usa i racchettoni per scavare una buca sulla spiaggia: tutti e due si spezzano al manico."],
        ferito: ["{A} scende a riva palleggiando e la pallina rimbalza sull'occhio: cerchio nero."]
      },
      fame: {
        ok: ["La frutta è finita: {A} lancia la pallina fra i rami, la ribatte e fa piovere fichi.",
          "I bambini del villaggio vogliono giocare: {A} organizza il torneo e il premio è una crostata."],
        perde: ["{A} tira l'ultima pallina troppo forte nella giungla: senza palline i racchettoni non servono più."],
        ferito: ["{A} tira uno smash a una noce di cocco: la noce non si muove, il polso sì."],
        male: ["Il torneo di racchettoni dell'isola dura tutta l'estate e {A} è in finale: la nave può aspettare."]
      } },
    "Barattolo di Marmellata": { tag: "",
      sbarco: {
        ok: ["Allo sbarco tutti hanno mal di mare: {A} passa il cucchiaino di marmellata e torna il sorriso.",
          "Un pappagallo blocca la spiaggia: {A} gli offre un goccio di marmellata e lui fa da guida."],
        perde: ["{A} apre il barattolo sul canotto, il sole lo cuoce e la marmellata diventa una pietra immangiabile."],
        ferito: ["{A} infila la mano nel barattolo sul canotto, non la sfila più e scende a riva con un dito gonfio."]
      },
      fame: {
        ok: ["Dispensa vuota: {A} spalma marmellata su una foglia e ci acchiappa gamberi per un brodo.",
          "Un vecchio pescatore non mangia dolce da anni: {A} gli offre un cucchiaio e riceve un pollo."],
        perde: ["Le api scoprono il barattolo aperto di {A}: si fanno avanti in massa e se lo tengono."],
        ferito: ["{A} mangia tutta la marmellata d'un fiato: mal di pancia e baffi appiccicosi per due giorni."],
        male: ["{A} impara a fare la marmellata di mango, il villaggio ordina mille vasetti e il ritorno salta."]
      } },
    "Tenda a Fiori della Cabina": { tag: "",
      sbarco: {
        ok: ["{A} annoda la tenda a fiori a due remi: fa da vela e il canotto arriva a riva in fretta.",
          "Sole sulla spiaggia: {A} stende la tenda fiorita e ha il primo ombrellone col buon gusto."],
        perde: ["Un colpo di vento strappa la tenda di {A} e la porta a svolazzare sopra il vulcano."],
        ferito: ["Sulla riva {A} indossa la tenda come una gonna, inciampa nell'orlo e si sbuccia un ginocchio."]
      },
      fame: {
        ok: ["La pancia brontola: {A} usa la tenda come rete e tira su gamberetti fra i fiori stampati.",
          "La sposa del villaggio cerca un velo a fiori: {A} presta la tenda e siede al pranzo di nozze."],
        perde: ["{A} usa la tenda per spegnere una scintilla del falò: resta un colabrodo di fiori bruciati."],
        ferito: ["{A} stende la tenda sotto il fico, ci si siede sopra e scopre un formicaio nel modo più duro."],
        male: ["{A} cuce vestiti a fiori per tutta l'isola: gli ordini sono tanti e la nave riparte a metà di un orlo."]
      } },
    "Sci d'Acqua": { tag: "",
      sbarco: {
        ok: ["{A} lega una cima alla scialuppa e arriva a riva sugli sci, salutando come in pubblicità.",
          "Sulla riva piena di ricci {A} usa gli sci come passerella e tutti scendono senza pestare i ricci."],
        perde: ["{A} pianta gli sci nella sabbia per segnare il posto: la marea li copre e non si trovano più."],
        ferito: ["{A} scende dal canotto con gli sci ai piedi, fa un passo sulla sabbia e va lungo sul naso."]
      },
      fame: {
        ok: ["Fame nera: {A} allunga uno sci fino al ramo alto e fa cadere un casco di banane.",
          "Il fornaio del villaggio cerca una pala per il forno: {A} presta uno sci e torna col pane."],
        perde: ["{A} usa uno sci come leva sotto un masso: un «crac» e restano solo quattro pezzi."],
        ferito: ["Per prendere i pesci al largo {A} si fa trainare sugli sci dal canotto: spanciata tremenda."],
        male: ["{A} insegna sci d'acqua al villaggio dietro le canoe: la scuola è piena fino all'anno prossimo."]
      } },
    "Cassa di Gazzosa": { tag: "",
      sbarco: {
        ok: ["{A} si aggrappa alla cassa di gazzosa che galleggia e approda cantando, con le bollicine intorno.",
          "Allo sbarco fa un caldo tremendo: {A} stappa gazzose per tutti e riceve un posto sotto la palma."],
        perde: ["{A} lascia la cassa di gazzosa al sole: i tappi saltano uno dopo l'altro e resta solo il vetro."],
        ferito: ["{A} scuote una gazzosa per festeggiare lo sbarco: il tappo torna indietro sul naso."]
      },
      fame: {
        ok: ["Piatti vuoti: {A} scambia due gazzose col villaggio, che non sa cosa siano, per un arrosto.",
          "{A} fa la gara di rutti col capo villaggio, la vince e si porta a casa un cesto di frutta."],
        perde: ["{A} trasporta la cassa correndo e inciampa: tutte le bottiglie frizzano nella sabbia."],
        ferito: ["{A} beve sei gazzose per non sentire la fame: pancia a tamburo e singhiozzo."],
        male: ["{A} scopre come fare la gazzosa con la frutta dell'isola e mette su la fabbrica: di partire non parla."]
      } },
    "Proiettore del Cinema di Bordo": { tag: "",
      sbarco: {
        ok: ["Il proiettore ha una pila di riserva: di notte {A} lo punta sulla riva e il canotto evita gli scogli.",
          "La prima sera {A} proietta un cartone su un lenzuolo: il villaggio porta cuscini e offre un tetto."],
        perde: ["{A} posa il proiettore nella sabbia: i granelli entrano dentro e la ventola si ferma per sempre."],
        ferito: ["{A} sbarca guardando dentro la lente accesa e per un'ora vede solo un grande pallino bianco."]
      },
      fame: {
        ok: ["Fame da lupi: {A} fa cinema al villaggio e il biglietto si paga in banane e focacce.",
          "{A} proietta un pesce gigante sulla parete: il vero pesce, curioso, salta a riva."],
        perde: ["{A} fa tre film di fila senza pause: la lampadina fa «puf» e il cinema chiude."],
        ferito: ["{A} porta il proiettore pesante fino al villaggio per un pranzo: arrivo con la spalla bloccata."],
        male: ["Il villaggio chiede un film ogni sera e {A} inventa il doppiaggio dal vivo: troppo lavoro per partire."]
      } },
    "Campana della Nave": { tag: "r",
      sbarco: {
        ok: ["Nella nebbia {A} suona la campana: il villaggio risponde dal molo e guida il canotto fino a riva.",
          "Allo sbarco {A} fa «din don» e tutti i naufraghi si ritrovano sulla stessa spiaggia."],
        perde: ["{A} fa suonare la campana troppo forte allo sbarco: si crepa e da allora fa solo «toc»."],
        ferito: ["{A} infila la testa nella campana per ripararsi dal sole, un sasso la colpisce e le orecchie fischiano."]
      },
      fame: {
        ok: ["Dispensa vuota: {A} suona l'ora di pranzo e il villaggio, abituato, esce con la pentola.",
          "Il guardiano del villaggio cerca un allarme contro le scimmie: {A} presta la campana e cena da lui."],
        perde: ["Il batacchio si stacca mentre {A} chiama a pranzo: ora la campana è solo un grosso vaso muto."],
        ferito: ["{A} trascina la campana nella giungla in cerca di frutta e il batacchio centra in pieno lo stinco."],
        male: ["La campana di {A} ora batte le ore dell'isola: non resta un minuto per andarsene."]
      } },
    "Ventaglio di Seta": { tag: "",
      sbarco: {
        ok: ["Il capitano del canotto sviene per il caldo: {A} lo sventola, lui riprende e li porta a riva.",
          "A terra {A} si sventola con eleganza: le signore del villaggio invitano a prendere il fresco."],
        perde: ["Un soffio di vento strappa il ventaglio di mano a {A} e lo fa volare come una farfalla."],
        ferito: ["{A} sbarca sventolandosi così forte che il polso si gonfia come un panino."]
      },
      fame: {
        ok: ["Nello stomaco un concerto: {A} sventola la brace per la cena del villaggio e si guadagna un piatto.",
          "Il sindaco del villaggio soffre il caldo a pranzo: {A} lo sventola e mangia al posto d'onore."],
        perde: ["{A} sventola la brace con troppa foga: la seta prende fuoco e il ventaglio è cenere."],
        ferito: ["{A} usa il ventaglio per cacciare le api e rubare il miele: tre punture sul collo."],
        male: ["Il villaggio paga {A} in gelati per sventolare chi fa la siesta: un posto da non lasciare più."]
      } },
    "Telecomando della Tv": { tag: "",
      sbarco: {
        ok: ["{A} punta il telecomando contro il tramonto e finge di alzare il volume. Il mare sembra obbedire.",
          "{A} nuota fino a riva con un braccio solo: l'altro tiene asciutto il telecomando. Di tv, nessuna."],
        perde: ["Un gabbiano scambia il telecomando di {A} per un pesce a righe e lo porta al nido."],
        ferito: ["{A} batte il telecomando sul palmo per farlo ripartire, per abitudine: mano viola."]
      },
      fame: {
        ok: ["{A} preme «rosso» davanti al capo villaggio: lui crede sia un oggetto sacro e offre la cena.",
          "Col telecomando lanciato come un boomerang {A} stacca un mango. Primo canale: frutta."],
        perde: ["{A} dà il telecomando a un bimbo che gioca «alla tv»: in cambio due pesci e un applauso."],
        ferito: ["{A} cerca di mangiare i tasti colorati dalla fame: sembravano caramelle. Lingua blu."],
        male: ["{A} fa la tv per il villaggio cambiando canale a voce: un successone, mille puntate. Si resta."]
      } },
    "Phon": { tag: "",
      sbarco: {
        ok: ["{A} mima col phon la piega a una capra: lei si specchia, si piace e indica la spiaggia migliore.",
          "{A} punta il phon scarico contro un varano prepotente: lui alza le zampe e consegna il territorio."],
        perde: ["Il phon cade in mare e galleggia come una papera. {A} lo guarda allontanarsi con stile."],
        ferito: ["{A} finge la piega per abitudine e il phon centra la fronte: bernoccolo, niente piega."]
      },
      fame: {
        ok: ["{A} soffia a bocca dentro il phon come un flauto: la scimmia balla e lascia cadere le banane.",
          "Una signora del villaggio chiede la piega col phon spento: {A} la mima e riceve una crostata."],
        perde: ["La parrucchiera del villaggio lo appende come trofeo: a {A} offre una cena di pesce."],
        ferito: ["{A} sbatte il phon sul cocco per aprirlo e centra il dito: ora è grosso il doppio."],
        male: ["{A} apre il salone dell'isola: pieghe con la brezza e la nonna prenotata ogni venerdì, finché campa."]
      } },
    "Ciabatta Sinistra": { tag: "",
      sbarco: {
        ok: ["{A} arriva a riva con una ciabatta sola e la mette sul piede giusto: quello sinistro.",
          "La ciabatta galleggia da sola e guida {A} fino alla riva, come un cane da salvataggio di gomma."],
        perde: ["La ciabatta di {A} si sfila e parte in cerca della destra, ovunque sia. Che coppia."],
        ferito: ["Con una ciabatta sola {A} saltella sulla sabbia rovente: l'altro piede è cotto a puntino."]
      },
      fame: {
        ok: ["La ciabatta vola, colpisce il ramo giusto e fa cadere i manghi: la nonna di {A} sarebbe fiera.",
          "{A} serve le more al villaggio su una ciabatta, da vero ristorante: in cambio, pane caldo."],
        perde: ["Un granchio grosso prende la ciabatta di {A} per un letto a una piazza e ci trasloca."],
        ferito: ["{A} tira la ciabatta a un cocco, il cocco risponde e la ciabatta torna sul naso."],
        male: ["La ciabatta diventa reliquia del villaggio e la custodia tocca a {A}: turni a vita, si resta."]
      } },
    "Smoking della Serata di Gala": { tag: "",
      sbarco: {
        ok: ["{A} arriva a riva in smoking e chiede a una tartaruga se è il taxi per il ricevimento. Lei fa di sì.",
          "In giacca da gala {A} fa un inchino al villaggio: il posto all'ombra è assicurato."],
        perde: ["{A} si toglie la giacca per il bagno e un'onda elegante la indossa e se ne va."],
        ferito: ["In smoking a quaranta gradi {A} cuoce a fuoco lento: svenimento in grande stile."]
      },
      fame: {
        ok: ["Il villaggio prende {A} per un'autorità in visita di Stato: cena di gala in suo onore.",
          "Il papillon dello smoking incanta un gallo, che porta {A} al suo nido: frittata di gala."],
        perde: ["La figlia del capo villaggio vuole la giacca di {A} per le nozze: affare fatto per un maialino."],
        ferito: ["In scarpe di vernice sugli scogli {A} scivola: un fianco color melanzana."],
        male: ["In smoking {A} fa da testimone a ogni matrimonio: la lista d'attesa arriva ai nipoti dei nipoti."]
      } },
    "Ferro da Stiro": { tag: "",
      sbarco: {
        ok: ["{A} scalda il ferro sul falò, lo avvolge in una foglia e lo infila nel letto: la prima notte è calda.",
          "Il ferro scaldato al sole stira la camicia zuppa di {A}: elegante fin dal naufragio."],
        perde: ["Il ferro affonda come un sasso appena tocca l'acqua. {A} lo guarda scendere con rispetto."],
        ferito: ["Il ferro scivola e centra l'alluce di {A}: ora il dito è grosso e lucido come un peperone."]
      },
      fame: {
        ok: ["Ferro rovente sulle pietre: {A} stira le focaccine di taro, sottili e perfette.",
          "Il villaggio vuole le tovaglie stirate per la festa: {A} viene pagato a porzioni di arrosto."],
        perde: ["La nonna porta a casa il ferro di {A}, lo chiama «Signore delle Pieghe» e lo mette sul comodino."],
        ferito: ["{A} controlla se è caldo col dito. Lo è: un triangolo perfetto sulla punta."],
        male: ["{A} apre la stireria del villaggio e il capo porta le sue tovaglie: sono trentamila. ¦ Addio, ferie e casa."]
      } },
    "Cuscino da Viaggio": { tag: "",
      sbarco: {
        ok: ["Il cuscino a ferro di cavallo fa da salvagente: {A} arriva a riva sonnecchiando.",
          "{A} si mette il cuscino al collo e dorme sulla sabbia come in business class."],
        perde: ["{A} lascia il cuscino sulla sabbia e una tartaruga se lo infila sul collo e parte per le vacanze."],
        ferito: ["{A} dorme con il cuscino al contrario: il mento in su per tutta la notte, collo bloccato."]
      },
      fame: {
        ok: ["{A} lancia il cuscino sul ramo dei fichi: scende il fico, scende la cena.",
          "La nonna prova il cuscino, sospira beata e cucina un banchetto intero per {A}."],
        perde: ["Il capo villaggio lo sperimenta in riunione e dorme per due giorni: {A} torna senza cuscino."],
        ferito: ["{A} mangia un fico a pancia in su sul cuscino: boccone di traverso e tosse fino a sera."],
        male: ["{A} scopre sotto il baobab la siesta perfetta e decide di farne un mestiere. ¦ Orario continuato, a vita."]
      } },
    "Papillon": { tag: "",
      sbarco: {
        ok: ["{A} sbarca col papillon al collo: gli abitanti pensano a un ospite d'onore e stendono la stuoia.",
          "Il papillon rosso sventola sulla palma: la spiaggia di {A} è la più riconoscibile dell'isola."],
        perde: ["Un pappagallo ruba il papillon di {A} e va al galà dei pappagalli, elegantissimo."],
        ferito: ["{A} stringe il papillon un filo troppo: faccia color melanzana e voce da oca."]
      },
      fame: {
        ok: ["Con il papillon {A} fa da sommelier di acqua di cocco al villaggio: mancia in pane caldo.",
          "Una gallina si innamora del papillon: segue {A} ovunque e paga la corte in uova fresche."],
        perde: ["Il nonno del villaggio lo mette per il ballo liscio: {A} lo lascia in cambio di lasagne."],
        ferito: ["{A} si china sulla pentola col papillon: nodo nel sugo, sugo sul mento, lingua scottata."],
        male: ["Col papillon il villaggio affida a {A} ogni festa: ce n'è una al giorno. Si resta."]
      } },
    "Cartolina Mai Spedita": { tag: "",
      sbarco: {
        ok: ["{A} guarda la cartolina con l'amaca, trova l'amaca vera e si mette in posa: «Saluti da qui!».",
          "{A} confronta la cartolina con la spiaggia vera: vince la spiaggia, e di parecchio."],
        perde: ["Il vento prende la cartolina di {A} e la spedisce, finalmente, verso casa."],
        ferito: ["{A} legge la cartolina al sole fino a ripetere il testo: cotta la nuca."]
      },
      fame: {
        ok: ["{A} mostra la cartolina al postino in canoa: lui si commuove e divide il suo panino.",
          "Sul retro c'è la ricetta della zia: {A} la cucina col villaggio e conquista tutti."],
        perde: ["Il capo villaggio la incornicia al municipio e in cambio offre a {A} una cena."],
        ferito: ["{A} si taglia il pollice sul bordo della cartolina. Piccola ferita, grandissimo dramma."],
        male: ["{A} scrive «Sto benissimo, non aspettatemi» e spedisce. Per una volta dice il vero: si resta."]
      } },
    "Pigiama di Flanella": { tag: "",
      sbarco: {
        ok: ["{A} arriva a riva, infila il pigiama e dà la buonanotte ai gabbiani. Sono le due del pomeriggio.",
          "{A} stende il pigiama su due rami: ombra a righe per il pranzo, molto casalinga."],
        perde: ["Il vento gonfia il pigiama di {A} steso ad asciugare e lo porta via come un fantasma a righe."],
        ferito: ["In flanella a quaranta gradi {A} suda a fontanella: sudamina dal collo alle caviglie."]
      },
      fame: {
        ok: ["{A} lega le maniche del pigiama e ne fa una sacca: piena di frutti raccolti, peso da re.",
          "{A} sfila in pigiama per il villaggio: la flanella qui è da sovrani. Arrivano tre focacce."],
        perde: ["Il nonno del villaggio prova il pigiama di {A}, dice «mai stato così comodo» e non se lo toglie più."],
        ferito: ["{A} schiaccia un pisolino sul formicaio: le formiche entrano nel pigiama, pizzichi ovunque."],
        male: ["{A} organizza un pigiama party e il villaggio lo rende obbligatorio ogni sera. ¦ Nessuno esce più."]
      } },
    "Spazzolino Elettrico": { tag: "",
      sbarco: {
        ok: ["{A} si lava i denti al mare con lo spazzolino ancora carico: il primo giorno sa di menta.",
          "Il ronzio dello spazzolino spaventa le zanzare: {A} passa la notte senza una puntura."],
        perde: ["Lo spazzolino cade in mare vibrando e scappa a nuoto, felice. {A} guarda il solco."],
        ferito: ["{A} lo usa senza dentifricio, con la sabbia: gengive in carta vetrata."]
      },
      fame: {
        ok: ["Con la vibrazione {A} fa uscire i vermetti dalla sabbia e pesca una cena da applausi.",
          "{A} lucida al nonno del villaggio i denti pieni di fichi e incassa un cesto intero."],
        perde: ["Il capo villaggio lo scambia per una bacchetta del potere: a {A} lascia un arrosto."],
        ferito: ["{A} forza un'ostrica col manico: l'ostrica resta chiusa, il pollice diventa una polpetta."],
        male: ["{A} apre lo studio dentistico dell'isola con un solo spazzolino: la fila arriva al molo. ¦ Turni a vita."]
      } },
    "Chiave della Cabina": { tag: "",
      sbarco: {
        ok: ["Con la chiave {A} apre un baule arrivato a riva: dentro c'è l'intera biancheria della suite.",
          "{A} mette al collo il portachiavi a forma d'ancora: il villaggio crede che comandi la nave e offre tutto."],
        perde: ["{A} saluta la nave sventolando la chiave e la chiave vola in mare. Tanto la cabina è già affondata."],
        ferito: ["{A} stringe la chiave per tutto lo sbarco: nel palmo resta stampata la sagoma, e brucia."]
      },
      fame: {
        ok: ["Il mare porta a riva il frigobar: {A} gira la chiave e trova olive, grissini e cioccolatini.",
          "{A} apre con la chiave la latta di biscotti che nessuno riusciva a schiodare: merenda per tutti."],
        perde: ["Un bambino scambia la chiave per un panino alla banana: {A} accetta senza pensarci."],
        ferito: ["{A} apre un barattolo di cetrioli a forza con la chiave e si taglia appena il pollice: drammi e cerotto."],
        male: ["La chiave apre la dispensa della nave, arenata più in là: {A} trasloca tra le scatolette e ci resta."]
      } },
    "Cuffie Senza Telefono": { tag: "",
      sbarco: {
        ok: ["{A} mette le cuffie mute: le lamentele degli altri spariscono e in un'ora il riparo è in piedi.",
          "Col filo delle cuffie {A} lega le valigie tra loro e le trascina a riva tutte in una volta."],
        perde: ["Le cuffie si impigliano in un ramo di mangrovia mentre {A} salta giù: restano lì ad ascoltare il mare."],
        ferito: ["{A} inciampa nel filo delle cuffie sulla scaletta e atterra di faccia nella sabbia: granelli nei denti."]
      },
      fame: {
        ok: ["Con le cuffie in testa {A} non sente lo stomaco e raccoglie conchiglie piene di ostriche, canticchiando.",
          "Un ragazzo del villaggio vuole le cuffie di {A} come cappello alla moda: paga con una torta intera."],
        perde: ["{A} cede le cuffie a un abitante per un cestino di frutta: ora le porta lui anche per dormire."],
        ferito: ["{A} pesca col filo delle cuffie legato al dito: abbocca un bestione e il dito diventa viola."],
        male: ["{A} cerca i cocchi con le cuffie in testa: la nave suona tre volte, ma lì dentro c'è un silenzio bellissimo."]
      } },
    "Cubo Rompicapo": { tag: "",
      sbarco: {
        ok: ["{A} finisce il cubo proprio toccando terra: il villaggio grida al genio e offre il posto migliore.",
          "{A} lancia il cubo colorato sulla sabbia come un segnaposto e nessuno osa occupare quel pezzo di spiaggia."],
        perde: ["Il cubo scappa di mano a {A} e prende il largo, coi colori ancora tutti mischiati."],
        ferito: ["{A} scende girando il cubo e non vede arrivare l'onda: schiaffone d'acqua in pieno viso."]
      },
      fame: {
        ok: ["Il capo villaggio non riesce a fare il cubo: {A} lo risolve in cambio di pranzo e cena.",
          "Per non pensare alla fame {A} gira il cubo; alzando gli occhi soddisfatti vede una palma di datteri."],
        perde: ["{A} baratta il cubo per un pesce; il pescatore stacca gli adesivi e lo dichiara risolto."],
        ferito: ["{A} gira il cubo per tre ore a pancia vuota: ora ha i crampi e le dita restano storte."],
        male: ["{A} giura di non partire senza finire il cubo. La nave passa tre volte: manca sempre un quadratino rosso."]
      } },
    "Bigodini": { tag: "",
      sbarco: {
        ok: ["{A} scende a riva coi bigodini in testa e il villaggio porta subito un asciugamano: che distinzione.",
          "{A} mette i bigodini sotto il canotto a mo' di rulli e lo spinge all'asciutto senza sudare."],
        perde: ["Un pappagallo prende i bigodini uno alla volta dalla testa di {A} e ci arreda il nido."],
        ferito: ["{A} si arriccia i capelli sotto il sole col bigodino di metallo: la fronte fa una riga rossa."]
      },
      fame: {
        ok: ["La signora del villaggio vuole i ricci per la festa: {A} fa la messa in piega e incassa un pollo arrosto.",
          "{A} infila i bigodini in un filo e li cala in acqua: i gamberi ci entrano dentro credendoli tane."],
        perde: ["{A} baratta i bigodini per un piatto di cozze: ora la signora del villaggio non li toglie più."],
        ferito: ["A cena non c'è niente e {A} va a letto coi bigodini in testa: al mattino il collo gira solo a destra."],
        male: ["{A} fa i ricci a tutto il villaggio: prenotazioni per due anni e nessuna voglia di andarsene."]
      } },
    "Menu del Ristorante": { tag: "",
      sbarco: {
        ok: ["Col menu plastificato {A} sgombra la sabbia a palettate: letto pronto prima del tramonto.",
          "{A} legge il menu a voce alta: il villaggio fiuta una cucina stellata e offre una capanna."],
        perde: ["Appena a riva {A} apre il menu e una raffica se lo prende: volano al largo primi, dolci e coperto."],
        ferito: ["{A} sventola il menu per farsi aria e prende il naso in pieno con l'angolo plastificato."]
      },
      fame: {
        ok: ["{A} legge ad alta voce «tagliatelle al cinghiale»: il villaggio si commuove e cucina qualcosa di simile.",
          "La cuoca del villaggio cerca idee nuove: {A} recita il menu e la paga è un piatto di ogni portata."],
        perde: ["{A} regala il menu al ristorante del villaggio in cambio di un primo: ora ci sono scritti i loro prezzi."],
        ferito: ["{A} legge il menu a pancia vuota, sbava sul dolce e si morde la lingua: tre ore di «ahi»."],
        male: ["{A} prende il turno di sera al ristorante del villaggio: la nave suona, ma i tavoli sono pieni."]
      } },
    "Tacchi a Spillo": { tag: "",
      sbarco: {
        ok: ["{A} usa i tacchi come picchetti per il telo nella sabbia e il riparo regge a meraviglia.",
          "Coi tacchi, {A} svetta sulla spiaggia: il villaggio si avvicina ammirato e porta asciugamani."],
        perde: ["Un tacco si incastra nello scoglio: {A} tira, tira, poi rinuncia e lascia le scarpe ai ricci di mare."],
        ferito: ["{A} scende dal canotto coi tacchi, affonda nella sabbia e la caviglia gonfia come una zucca."]
      },
      fame: {
        ok: ["{A} pianta i tacchi nel tronco, sale come un boscaiolo e stacca i datteri più alti dell'isola.",
          "La signora del villaggio vuole provare i tacchi alla festa: {A} li presta per una teglia di lasagne."],
        perde: ["{A} scambia i tacchi per un pranzo intero: il capo villaggio ci balla il tango e non li molla più."],
        ferito: ["{A} va a caccia di funghi coi tacchi e sprofonda in una buca fangosa: ginocchio in ferie."],
        male: ["{A} fa lezioni di portamento al villaggio: la prima sfilata dell'isola ha successo e nessuno parte."]
      } },
    "Bilancia Pesapersone": { tag: "",
      sbarco: {
        ok: ["{A} mette la bilancia davanti al riparo: il villaggio ci sale, ride e offre da bere per il divertimento.",
          "Sbarcando, {A} usa la bilancia come sgabello e arriva alle noci di cocco senza saltare."],
        perde: ["La bilancia di {A} scivola in mare, segna per un attimo il peso di un pesce e sparisce."],
        ferito: ["{A} scende sulla spiaggia con la bilancia in mano e se la fa cadere sul piede: dito gonfio e viola."]
      },
      fame: {
        ok: ["Il villaggio al mercato litiga sui pesi: {A} porta la bilancia e riceve una cesta come compenso.",
          "{A} pesa i cocchi per scegliere il più pieno: ne beve l'acqua fino all'ultima goccia."],
        perde: ["{A} baratta la bilancia con un piatto di riso: il capo villaggio la nasconde subito sotto il letto."],
        ferito: ["{A} si pesa a pancia vuota, legge tre chili in meno e salta di gioia sotto un ramo basso: bernoccolo."],
        male: ["{A} mette la bilancia al mercato e chiede un fico a pesata: affari così buoni che non si parte più."]
      } },
    "Dentiera di Scorta": { tag: "",
      sbarco: {
        ok: ["{A} fa schioccare la dentiera in mano come una pinza: il grosso granchio della spiaggia se ne va offeso.",
          "{A} mette la dentiera su un cocco e le dà la voce: i bambini del villaggio ridono e portano la merenda."],
        perde: ["Un'onda sfila la dentiera dal taschino di {A} e se la porta a ridere in fondo al mare."],
        ferito: ["{A} si siede sulla dentiera scendendo dal canotto e il morso lascia il segno dove non batte il sole."]
      },
      fame: {
        ok: ["{A} usa la dentiera come rompinoci: esce un mucchio di mandorle e la cena è fatta.",
          "Il nonnetto del villaggio non riesce a masticare: {A} presta la dentiera per un piatto di stufato."],
        perde: ["{A} scambia la dentiera di scorta per un pranzo: l'anziano del villaggio sorride a trentadue denti."],
        ferito: ["{A} tenta di aprire una conchiglia con la dentiera, scivola e si pizzica il labbro: a ciambella."],
        male: ["{A} apre uno studio dentistico con quell'unica dentiera: la fila fa il giro dell'isola."]
      } },
    "Cartello «Non Disturbare»": { tag: "",
      sbarco: {
        ok: ["{A} appende il cartello a una palma: il villaggio, educato com'è, lascia la spiaggia migliore e la colazione.",
          "Un varano avanza verso il riparo; {A} alza il cartello come un vigile e il varano torna indietro."],
        perde: ["{A} usa il cartello come paletta per scavare, il cordino si spezza e la marea se lo porta via."],
        ferito: ["{A} si mette il cartello al collo per non parlare con nessuno: sul petto resta il rettangolo bianco."]
      },
      fame: {
        ok: ["{A} appende il cartello al banco del pesce: il cuoco, per farlo togliere, offre il pranzo.",
          "Un abitante non dorme per colpa dei galli: {A} presta il cartello e riceve un paniere di uova."],
        perde: ["{A} baratta il cartello col comitato feste del villaggio per un piatto di salsicce di pesce."],
        ferito: ["Per la fame {A} si fa aria col cartello con troppa foga: sulla fronte resta una riga rossa."],
        male: ["{A} appende il cartello all'amaca e non si sveglia più per nessuna nave: felice così, sull'isola."]
      } },
    "Sveglia Rotta": { tag: "",
      sbarco: {
        ok: ["La sveglia rotta di {A} trilla sul canotto: il villaggio la sente e viene incontro con le canoe.",
          "La sveglia rotta di {A} squilla: la scimmia che stava per rubare le valigie scappa a gambe levate."],
        perde: ["{A} scuote la sveglia per farla andare: la molla schizza fuori e le lancette si staccano tutte."],
        ferito: ["La sveglia suona in tasca allo sbarco e {A} salta dal canotto di botto: ginocchio sbucciato."]
      },
      fame: {
        ok: ["La sveglia squilla nella giungla: la scimmia si spaventa e molla il casco di banane in braccio a {A}.",
          "Il fornaio del villaggio dorme troppo: {A} lascia la sveglia che suona a caso e incassa il primo pane."],
        perde: ["{A} prova a riparare la sveglia con un sasso: ora ci sono ingranaggi ovunque e nessun trillo."],
        ferito: ["{A} si addormenta a pancia vuota, la sveglia squilla e il salto lascia un bernoccolo."],
        male: ["{A} regola la sveglia rotta per la nave: trilla con un giorno di ritardo e al largo non c'è più nessuno."]
      } },
    "Modellino della Nave": { tag: "",
      sbarco: {
        ok: ["{A} mostra il modellino al pescatore: lui capisce che c'è un naufragio e viene con due barche.",
          "A riva tutti hanno il muso: {A} fa galleggiare il modellino, «La nave è salva!», e si ride."],
        perde: ["{A} si siede per sbaglio sul modellino della nave: restano due stecchini e un fumaiolo."],
        ferito: ["{A} guada verso riva fissando il modellino per non bagnarlo e inciampa in un tronco: naso gonfio."]
      },
      fame: {
        ok: ["Il nipote del capo villaggio adora il modellino: {A} glielo presta un'ora e riceve un arrosto.",
          "Ora di pranzo, piatti vuoti: {A} fa navigare il modellino con un amo a rimorchio e tira su una sogliola."],
        perde: ["Un pesce grosso ingoia il modellino in acqua e in mano a {A} c'è solo lo spago."],
        ferito: ["{A} morde il fumaiolo del modellino scambiandolo per un biscotto: un dente scheggiato."],
        male: ["{A} intaglia modellini e il villaggio ne ordina una flotta: c'è troppo lavoro per salire sulla nave vera."]
      } },
    "Carta Fedeltà del Supermercato": { tag: "",
      sbarco: {
        ok: ["Il canotto perde acqua da un taglietto: {A} infila la carta come toppa e si tocca riva.",
          "Il villaggio non ha mai visto una carta che brilla: {A} la mostra e riceve accoglienza da vip."],
        perde: ["La carta fedeltà di {A} scivola dal portafoglio e naviga via leggera."],
        ferito: ["{A} sguazza verso riva con la carta fra i denti, inciampa e ci lascia un taglietto sul labbro."]
      },
      fame: {
        ok: ["La frutta è finita: con la carta {A} raschia il miele dal fondo di un vecchio barattolo e fa merenda.",
          "Il capo villaggio vuole provare uno sconto: {A} passa la carta su un sasso, «bip», e mangia gratis."],
        perde: ["{A} usa la carta per aprire un'ostrica: la carta si spezza, l'ostrica resta chiusa."],
        ferito: ["{A} usa la carta per grattare le squame del pesce e si graffia tre nocche."],
        male: ["{A} apre il primo supermercato dell'isola con la tessera a punti: il negozio non ha giorni liberi."]
      } },
    "Parrucca Bionda": { tag: "",
      sbarco: {
        ok: ["{A} sventola la parrucca bionda dal canotto: il villaggio vede qualcosa di luccicante e viene in aiuto.",
          "Sole a picco allo sbarco: {A} si mette la parrucca e la pelle della testa è al sicuro."],
        perde: ["Un gabbiano scambia la parrucca di {A} per un nido e se la porta in cima alla scogliera."],
        ferito: ["{A} sbarca con la parrucca calata sugli occhi e finisce contro una palma: bernoccolo."]
      },
      fame: {
        ok: ["Manca il pranzo: {A} si mette la parrucca, canta al villaggio come in un teatro e piovono focacce.",
          "Una capra del villaggio si innamora della parrucca e segue {A} ovunque: latte fresco per tutti."],
        perde: ["{A} si avvicina al falò con la parrucca: una fiammata e la chioma bionda diventa un ciuffo nero."],
        ferito: ["{A} tiene la parrucca anche a pranzo sotto il sole e la testa suda: colpo di caldo."],
        male: ["{A} finisce in scena al villaggio con la parrucca: tournée su tutta l'isola, addio traghetto."]
      } },
    "Calzino Spaiato": { tag: "",
      sbarco: {
        ok: ["Il canotto ha un buco: {A} ci infila il calzino, tiene l'aria e si arriva a riva.",
          "Il sole brucia allo sbarco: {A} bagna il calzino, se lo mette sulla testa e resiste."],
        perde: ["{A} stende il calzino vicino al falò per asciugarlo: resta solo l'elastico."],
        ferito: ["{A} scende a riva con un piede nudo e uno nel calzino: quello nudo trova il riccio."]
      },
      fame: {
        ok: ["La frutta è finita: {A} usa il calzino per filtrare il succo di cocco e offre un frullato liscio.",
          "La nonna del villaggio cerca un sacchetto per il tè: {A} lava il calzino, lo presta e cena."],
        perde: ["Un cane del villaggio ruba il calzino di {A}, lo sotterra e non dice dove."],
        ferito: ["{A} riempie il calzino di sassi per tirare giù i mango e se lo prende sul ginocchio."],
        male: ["{A} parte alla ricerca del calzino gemello nella giungla e la nave non aspetta calzini."]
      } },

    // ---------------- 🛖 IL RIPARO ----------------
    "Grotta sulla Spiaggia": { tag: "",
      tempesta: {
        ok: ["Fuori il mare urla e la grotta risponde più forte: la tempesta, offesa dall'eco, gira al largo. {A} applaude.",
          "Nella grotta {A} trova una sporgenza fatta a poltrona e guarda i fulmini come al cinema. ¦ Posto in galleria."],
        perde: ["L'alta marea riempie la grotta fino al soffitto e non se ne va più. {A} esce con le ciabatte in mano."],
        ferito: ["Un tuono rimbomba nella grotta, {A} salta in piedi e il soffitto regala un bernoccolo a punta."],
        male: ["Un cunicolo della grotta porta {A} a una spiaggetta segreta e perfetta. Di uscirne non se ne parla."]
      },
      notte: {
        ok: ["Un cinghiale si affaccia nella grotta, {A} fa «Buuu» e l'eco diventa un branco. Il cinghiale si scusa.",
          "Le gocce dal soffitto suonano una ninna nanna a tre note: {A} dorme dieci ore e si sveglia col sorriso."],
        perde: ["I pipistrelli tornano all'alba, contano i posti e reclamano la grotta. {A} cede le chiavi che non ha."],
        ferito: ["Per tutta la notte una goccia centra la fronte di {A}: al mattino c'è un cerchietto rosso preciso."],
        male: ["Nel buio della grotta {A} perde il conto dei giorni, poi degli anni. Gli abitanti portano la spesa lì."]
      } },
    "Casa sulla Palma": { tag: "",
      tempesta: {
        ok: ["La casa oscilla col tronco e {A} si tiene al tavolo avvitato: sotto la spiaggia è un lago, sopra un nido.",
          "Su in alto l'acqua non arriva: {A} stende i calzini alla finestra mentre sotto nuotano tutti."],
        perde: ["La palma si spezza a metà e la casa scende come un ascensore, pezzo dopo pezzo. {A} esce dal soffitto."],
        ferito: ["Il vento scuote la casa e {A} batte la fronte sul ramo che passa in salotto: bernoccolo."],
        male: ["Dalla palma {A} vede una baia con cascata e vicini gentili. Tira su la scala e trasloca lì, cuscino e tutto."]
      },
      notte: {
        ok: ["Il varano sta sotto a guardare in su con invidia: {A} ha ritirato la scala e gli augura la buonanotte.",
          "Un'iguana bussa dal ramo accanto: {A} le offre un cuscino e lei, commossa, fa la guardia."],
        perde: ["Il tucano adotta la casa come nido, ci porta rametti e uova. {A} scende e non torna."],
        ferito: ["{A} dorme con la finestra aperta al vento dei rami: al mattino ha la voce di un sassofono rotto."],
        male: ["Il villaggio affida a {A} la vedetta: casa sulla palma, stipendio in manghi e nessuna scadenza."]
      } },
    "Vecchio Faro": { tag: "r",
      tempesta: {
        ok: ["{A} chiude la porta del faro e la tempesta può solo girarci intorno: cento scalini più su non si bagna.",
          "La lampada spenta del faro è un salotto rotondo: {A} si siede lì e dà i voti alle onde."],
        perde: ["Un fulmine centra la cima del faro, che si sgretola come un biscotto. {A} era già in fondo alle scale."],
        ferito: ["Il vento sbatte la porta del faro proprio sul sedere di {A}: per sedersi ora serve un cuscino."],
        male: ["Passata la tempesta, {A} mette le tendine al faro e il proprio nome sulla cassetta della posta."]
      },
      notte: {
        ok: ["Un granchio sale il primo scalino del faro, guarda gli altri novantanove e torna giù. {A} dorme in cima.",
          "Sulla scala a chiocciola ogni passo rimbomba: il tasso intruso crede a un esercito e scappa. {A} ride."],
        perde: ["I gabbiani votano: il faro è loro. {A} trova il trasloco già fatto, con le ciabatte sul prato."],
        ferito: ["Cento scalini al buio per cercare il bagno: al mattino le ginocchia di {A} scricchiolano come il faro."],
        male: ["{A} scrive sulla porta del faro «orario continuato» e rifiuta ogni passaggio in barca: è in servizio."]
      } },
    "Relitto del Galeone": { tag: "",
      tempesta: {
        ok: ["Il galeone ha visto cento tempeste: {A} gli dice «pensaci tu» e va a russare nella stiva.",
          "{A} si mette il cappello da capitano trovato in coperta e la tempesta, per rispetto, cambia rotta."],
        perde: ["La marea sfila il galeone dalla sabbia e lo porta via a vele a brandelli. {A} agita il fazzoletto."],
        ferito: ["{A} scuote una vecchia tenda del galeone e la polvere di tre secoli regala starnuti a cannonate."],
        male: ["Cercando un angolo asciutto, {A} trova la cambusa piena di marmellata e apre il ristorante del relitto."]
      },
      notte: {
        ok: ["Un pappagallo vecchissimo urla «All'arrembaggio!» e il cinghiale scappa giù dalla passerella. {A} ride.",
          "{A} dorme nell'amaca dei marinai, dondolando nella pancia del galeone come un salame in cantina."],
        perde: ["Gli abitanti portano il galeone al museo del villaggio con le corde. {A} ha cinque minuti per uscire."],
        ferito: ["Il pavimento del galeone è inclinato: {A} rotola fino al cannone arrugginito e si fa un livido."],
        male: ["{A} trova la mappa del tesoro e scava di giorno e di notte. Si parte solo col tesoro, cioè mai."]
      } },
    "Capanna su Palafitte": { tag: "",
      tempesta: {
        ok: ["L'acqua passa sotto la capanna senza bussare. {A} pesca dalla finestra con i piedi asciutti.",
          "Le palafitte ondeggiano col vento e la capanna culla {A} come una nonna: tempesta dormita per intero."],
        perde: ["Un'onda porta via le gambe alla capanna, che parte come una zattera. {A} saluta con lo spazzolino."],
        ferito: ["La capanna si inclina e {A} scivola fino al muro opposto col naso avanti: ora il naso è a patata."],
        male: ["L'onda porta la capanna in mezzo alla laguna, dove l'acqua è turchese. {A} mette l'ancora e non torna."]
      },
      notte: {
        ok: ["Le capre arrivano in fila, guardano le palafitte lisce e rinunciano. {A} augura la buonanotte dall'alto.",
          "Il pappagallo bussa alla finestra della capanna: {A} insegna «Occupato» e nessun altro ospite osa entrare."],
        perde: ["Di notte un tasso usa un palo come grattaschiena finché la capanna va giù. {A} atterra su una foglia."],
        ferito: ["Nel buio {A} esce dalla porta dimenticando le palafitte: due metri di volo e una caviglia a melanzana."],
        male: ["La marea lascia la capanna in mezzo a una laguna turchese. {A} la guarda e disdice il resto del mondo."]
      } },
    "Stiva della Nave Arenata": { tag: "",
      tempesta: {
        ok: ["La stiva è tutta ferro: fuori il diluvio batte come un tamburo e {A} dorme tra le casse senza una goccia.",
          "Con le casse {A} si costruisce un piccolo fortino nella stiva e la tempesta non trova la porta."],
        perde: ["La pioggia allaga la stiva e la nave, riempita, affonda nella sabbia. {A} salva solo il cuscino."],
        ferito: ["Una cassa scivola e trova il piede di {A}: ora il piede è il doppio dell'altro."],
        male: ["{A} apre una cassa e ci trova duecento ciabatte e un biliardino: il resto della vita è sistemato."]
      },
      notte: {
        ok: ["Un grosso rospo entra nella stiva, gracida, si sente rimbombare e scappa: {A} ringrazia il ferro.",
          "{A} si chiude in una cassa con scritto «FRAGILE»: perfino le scimmie girano al largo. ¦ Maneggiare piano."],
        perde: ["I topi di bordo si presentano in delegazione e la stiva è loro per anzianità. {A} trasloca."],
        ferito: ["{A} dorme sopra un sacco di bulloni: al mattino la schiena è piena di bollini, come un domino."],
        male: ["L'inventario della stiva è di diecimila pezzi: {A} lo conta uno per uno e non lo finisce mai."]
      } },
    "Rovine di un Tempio": { tag: "",
      tempesta: {
        ok: ["Le mura del tempio hanno visto mille tempeste: questa è la milleunesima e {A} sbadiglia tra due colonne.",
          "Dalla bocca di una statua esce un getto di pioggia: {A} ci fa la doccia con lo shampoo della nave."],
        perde: ["Il vento butta giù le colonne una dopo l'altra, come birilli. {A} raccoglie le ciabatte e cambia indirizzo."],
        ferito: ["Un capitello si stacca e sfiora la testa di {A}, quel tanto che basta per un bernoccolo da museo."],
        male: ["Riparandosi nel tempio, {A} trova la sala del trono. Si siede, ci sta benissimo e non si alza più."]
      },
      notte: {
        ok: ["Un'iguana entra nel tempio, vede la statua col suo stesso muso e resta lì a venerarla. {A} dorme in pace.",
          "Sull'altare di pietra, ancora tiepido di sole, {A} dorme come su un termosifone di lusso."],
        perde: ["Di notte una radice sposta un masso e il tempio si chiude per inventario. {A} è fuori in pigiama."],
        ferito: ["Sul pavimento di pietra {A} dorme su un mosaico e si sveglia con un pesciolino stampato sulla guancia."],
        male: ["Le statue hanno un posto vuoto: {A} prova la posa per scherzo, gli abitanti portano offerte. Resta così."]
      } },
    "Bungalow del Resort Mai Aperto": { tag: "",
      tempesta: {
        ok: ["Le finestre del bungalow hanno ancora il pluriball: {A} passa tutta la tempesta a scoppiare le bolle.",
          "Durante il diluvio {A} si mette l'accappatoio del resort e chiama la reception. Nessuno risponde. ¦ Perfetto."],
        perde: ["Il tetto di finto paglia se ne va in blocco, poi le pareti di cartongesso. {A} salva la saponetta."],
        ferito: ["La porta scorrevole chiude sulle dita di {A}: niente applausi per un po'."],
        male: ["Il resort decide di aprire proprio ora e nomina {A} alla direzione. ¦ Cravatta di foglie, firma a vita."]
      },
      notte: {
        ok: ["Un coati apre il minibar, lo trova vuoto, protesta col nulla e se ne va. {A} dorme.",
          "{A} appende la zanzariera del resort sul letto matrimoniale: notte a cinque stelle, zero punture."],
        perde: ["I granchi fanno il check-in in massa e il bungalow è al completo. {A} dorme sulla spiaggia."],
        ferito: ["Il materasso è ancora nel cellofan e {A} suda tutta la notte: al mattino brilla come un'oliva."],
        male: ["C'è il buono «una settimana omaggio» nel cassetto: {A} lo usa e il resort ha perso il conto delle settimane."]
      } },
    "Tenda da Spedizione": { tag: "",
      tempesta: {
        ok: ["La tenda di {A} non si muove di un dito: dentro si gioca a carte mentre fuori volano i cocchi.",
          "Il vento solleva la tenda, {A} tiene la cerniera e la riporta a terra come un aquilone obbediente. ¦ Brava tenda."],
        perde: ["La tenda prende il vento, si gonfia e decolla verso l'orizzonte. {A} resta a guardare col materassino."],
        ferito: ["{A} pianta i picchetti sotto la pioggia e centra il pollice col sasso: ora fa l'autostop anche da fermo."],
        male: ["La tempesta porta {A} con tutta la tenda in una valle di manghi. La cerniera non si apre più: ottimo."]
      },
      notte: {
        ok: ["Un'iguana studia la cerniera per un'ora, poi si arrende e va a dormire altrove. {A} ringrazia la tenda.",
          "Con la tenda chiusa le zanzare restano fuori a bussare sulla rete: {A} saluta con la manina e dorme."],
        perde: ["Un granchio taglia i tiranti uno per volta: al mattino la tenda di {A} è uno straccio da pavimento."],
        ferito: ["Una sola zanzara entra in tenda con {A} e chiude i conti: ventisette punture, tutte sui piedi."],
        male: ["Nella tenda c'è il manuale: {A} decide di finire la spedizione e disegna mappe per il resto della vita."]
      } },
    "Stazione Meteo Abbandonata": { tag: "",
      tempesta: {
        ok: ["La stazione suona l'allarme: {A} sbarra le imposte, si fa la tisana e aspetta la tempesta in ciabatte.",
          "La banderuola gira come matta: {A} annuncia dal portico «oggi piove» e per una volta ci prende."],
        perde: ["Il vento stacca il tetto della stazione con tutti gli strumenti e li porta in mare. {A} resta."],
        ferito: ["La banderuola si stacca e atterra sul sedere di {A}: per sedersi serve un cuscino."],
        male: ["La stazione ha il registro delle piogge: {A} giura di compilarlo fino all'ultima goccia del mondo."]
      },
      notte: {
        ok: ["Il pluviometro suona a ogni goccia: la capra curiosa lo scambia per un allarme e lascia {A} in pace.",
          "{A} dorme nel sacco a pelo della stazione sotto il barometro, che segna bel tempo fino all'alba."],
        perde: ["I pipistrelli trovano l'antenna perfetta per appendersi e sfrattano {A} a colpi di ali."],
        ferito: ["L'antenna fischia col vento tutta la notte e {A} non chiude occhio: al mattino due occhiaie da panda."],
        male: ["Il villaggio chiede le previsioni ogni mattina: {A} diventa il meteo ufficiale. Domani piove, quindi si resta."]
      } },
    "Casa del Vecchio Guardiano": { tag: "",
      tempesta: {
        ok: ["Il vecchio guardiano aveva imposte, catenacci e una lista appesa: {A} la segue e non entra una goccia.",
          "In cantina c'è la poltrona del guardiano con la coperta: {A} ci affonda e della tempesta sente solo il rumore."],
        perde: ["Il tetto saluta, poi le pareti: della casa resta lo zerbino con scritto «Benvenuti». {A} se lo porta via."],
        ferito: ["Un'imposta sbatte e {A} va a chiuderla proprio quando torna: il naso adesso è largo due dita."],
        male: ["Aggiustando il tetto, {A} ci prende gusto: poi l'orto, poi il recinto, e alla nave risponde «ripassi»."]
      },
      notte: {
        ok: ["La pendola suona mezzanotte: la capra entrata in cucina da {A} si ricorda che è tardi e va a casa.",
          "Nel cassetto ci sono la zanzariera e la cuffia del guardiano: {A} dorme di gusto, col pizzo in testa."],
        perde: ["Il vero guardiano torna dalle ferie in canoa, con due valigie. {A} esce dalla finestra in accappatoio."],
        ferito: ["Il letto del guardiano è corto di mezzo metro: {A} si sveglia con il collo a forma di punto di domanda."],
        male: ["{A} firma il registro del guardiano sotto l'ultima riga: posto assegnato. La nave può andare."]
      } },
    "Container Spiaggiato": { tag: "",
      tempesta: {
        ok: ["Il container è un blocco di ferro: la tempesta lo prende a schiaffi e {A} dentro legge in pace.",
          "Con la porta socchiusa {A} guarda il diluvio dal container come da un balcone, con le ciabatte asciutte."],
        perde: ["La marea alza il container come un barattolo e lo porta via. {A} stava stendendo i panni sugli scogli."],
        ferito: ["Nel container la grandine suona come cento tamburi: {A} esce con le orecchie che fischiano."],
        male: ["Nel container arrivato dal mare c'è un intero negozio di cuscini: {A} non ha più motivo di andare altrove."]
      },
      notte: {
        ok: ["Il cinghiale sbatte sul ferro, fa BONG e se ne va con la testa che gira. {A} dorme.",
          "Con il portellone chiuso, le zanzare restano fuori a lamentarsi: {A} fa la nanna nel ferro tiepido."],
        perde: ["Una famiglia di paguri reclama il container come casa nuova e presenta una marea di firme. {A} cede."],
        ferito: ["Il ferro del container tiene tutto il sole del giorno: {A} si sveglia color gambero."],
        male: ["{A} dipinge il container di giallo, ci taglia una finestra e pianta i fiori. Indirizzo definitivo."]
      } },
    "Aereo da Turismo nella Giungla": { tag: "",
      tempesta: {
        ok: ["Chiuso il portellone, {A} allaccia la cintura: per la tempesta è solo un po' di turbolenza. ¦ Si accomodi.",
          "Sul tetto dell'aereo tamburella la pioggia e {A}, in prima classe, reclina il sedile con grande dignità."],
        perde: ["Il fiume in piena si porta via l'aereo, che per la prima volta da anni viaggia. {A} scende in tempo."],
        ferito: ["L'aereo urta un ramo e il mento di {A} finisce sul tavolino del sedile: ora mastica solo da un lato."],
        male: ["L'aereo scivola in una radura con cascata privata. {A} annuncia: «Siamo atterrati» e non riparte mai più."]
      },
      notte: {
        ok: ["Le zanzare bussano all'oblò tutta la notte. {A} abbassa la tendina e si gode il volo immobile.",
          "{A} tira la leva dello scivolo: si gonfia di colpo e il varano curioso scappa fino al vulcano."],
        perde: ["Le scimmie staccano ali, ruote e sedili: dell'aereo di {A} avanza solo la rivista di bordo."],
        ferito: ["Dormire sul sedile centrale regala a {A} un torcicollo da volo intercontinentale, senza il volo."],
        male: ["{A} dorme ai comandi dell'aereo e si sveglia «comandante»: nessuna barca è degna. Si resta in cabina."]
      } },
    "Fortino dei Pirati": { tag: "",
      tempesta: {
        ok: ["Le mura del fortino hanno fermato cannonate: figurati la pioggia. Lì {A} gioca a solitario.",
          "Sul fortino {A} alza la bandiera fatta con una maglietta e la tempesta, confusa, cambia strada."],
        perde: ["L'onda si mangia il fortino, muro dopo muro, e lascia solo la bandiera. {A} la porta via con sé."],
        ferito: ["La porta del fortino si chiude di colpo e trova il mignolo di {A}: ballo su una gamba sola."],
        male: ["Nel fortino c'è il forziere pieno di tappi: {A} decide di contarli, diventa capo dei pirati e resta."]
      },
      notte: {
        ok: ["{A} carica il cannone con un cocco marcio: parte uno sbuffo di puzza e il varano sparisce.",
          "Dietro le mura spesse {A} dorme con la marea fuori e il sogno dentro: il fortino non si muove."],
        perde: ["I pirati veri, nonni in pensione, tornano per la rimpatriata. {A} deve liberare il fortino."],
        ferito: ["Il ponte levatoio cade nel sonno e prende il piede di {A}: ora sbuffa a ogni passo."],
        male: ["Il fortino ha un cartello «Cercasi guardiano»: {A} firma e il contratto non ha scadenza."]
      } },
    "Cabina del Comandante": { tag: "",
      tempesta: {
        ok: ["La cabina ha i mobili avvitati al pavimento: tutto balla tranne loro, e {A} si aggrappa felice alla scrivania.",
          "{A} infila la vestaglia del comandante, guarda dall'oblò e ordina alla tempesta di smettere. Smette."],
        perde: ["Un'onda enorme riprende la cabina e la riporta in mare senza chiedere. {A} saluta col berretto in mano."],
        ferito: ["Il baule del comandante scivola per la cabina e trova l'unico ostacolo: gli stinchi di {A}."],
        male: ["Nel cassetto c'è il regolamento: il comandante resta per ultimo. {A} prende sul serio e non se ne va più."]
      },
      notte: {
        ok: ["Un tacchino entra senza permesso, {A} mette il berretto da comandante e il tacchino fa il saluto e sparisce.",
          "Il letto del comandante ha le sponde: la marea sale, ma {A} dorme come in una barchetta di velluto."],
        perde: ["Il pappagallo di bordo si presenta col diritto di anzianità: la cabina è sua e {A} passa al corridoio."],
        ferito: ["Nel buio {A} si alza di scatto sotto la lampada di ottone: suono di campana e bernoccolo."],
        male: ["Il villaggio vede il berretto e affida a {A} porto, canoe e multe. Con quel lavoro non ci si muove."]
      } },
    "Capanna di Tronchi": { tag: "",
      tempesta: {
        ok: ["Il vento sbatte sui tronchi a incastro e rimbalza indietro. {A} si gusta un frullato di banane.",
          "Nella capanna {A} tappa le fessure col muschio e da fuori la tempesta non entra neanche con lo spiffero."],
        perde: ["Un fiume di pioggia sfila i tronchi, che partono a galla uno per uno. {A} resta col pavimento."],
        ferito: ["Un tronco del tetto si allenta e regala a {A} una castagna sulla zucca."],
        male: ["{A} continua ad aggiungere stanze di tronchi: salotto, veranda, soppalco. E da lì non si sposta più."]
      },
      notte: {
        ok: ["Un pipistrello urta i legnetti appesi alla porta, fanno un baccano e scappa. {A} continua a dormire.",
          "La porta di tronco è pesante: la capra spinge, spinge e alla fine se ne va belando. {A} russa."],
        perde: ["Un castoro di passaggio nota l'ottimo legno e smonta la capanna asse per asse. {A} resta a bocca aperta."],
        ferito: ["{A} dorme sul pavimento di tronchi tondi: al mattino ha la schiena come una scala."],
        male: ["Il boscaiolo del villaggio prende {A} in bottega: tronchi da incastrare per tutta l'isola, a vita."]
      } },
    "Laboratorio del Naturalista": { tag: "",
      tempesta: {
        ok: ["Il laboratorio ha doppi vetri e scaffali fissi: {A} guarda la tempesta mentre classifica conchiglie.",
          "{A} dorme sotto il tavolone del naturalista con una rana da barometro: quando tace, ha smesso di piovere."],
        perde: ["La tempesta porta via il laboratorio con tutte le farfalle di carta. {A} salva la lente d'ingrandimento."],
        ferito: ["Un barattolo di sabbia si rovescia sulla testa di {A}: granelli nelle orecchie per tre giorni."],
        male: ["Nel laboratorio {A} scopre un coleottero mai visto e non lo lascia finché non dice la prima parola."]
      },
      notte: {
        ok: ["Un'iguana trova la lente, si vede enorme e scappa a gambe levate. {A} dorme.",
          "Con le boccette di essenze {A} profuma le finestre e le zanzare cambiano isola. Notte perfetta."],
        perde: ["I paguri scambiano le conchiglie da collezione per case libere. Svuotato il laboratorio, {A} esce."],
        ferito: ["La lente al collo resta sotto {A} tutta la notte: al mattino un cerchio perfetto sulla pancia."],
        male: ["Gli abitanti portano ogni animale da classificare: {A} apre uno studio scientifico senza fine."]
      } },
    "Yacht Incagliato": { tag: "",
      tempesta: {
        ok: ["La sabbia tiene lo yacht immobile e {A} guarda la tempesta dalla vasca idromassaggio spenta.",
          "Nello yacht c'è una cabina foderata di cuscini: {A} rimbalza morbido da uno all'altro e ci prende gusto."],
        perde: ["La tempesta disincaglia lo yacht, che parte da solo per la crociera. {A} resta sul molo con l'accappatoio."],
        ferito: ["Sul ponte bagnato {A} fa dieci metri di pattinaggio e finisce contro la campana col ginocchio."],
        male: ["Lo yacht si sposta in una baia chiusa, con sdraio e tramonto. {A} non avvisa nessuno. ¦ Mai più."]
      },
      notte: {
        ok: ["Un varano trova lo specchio del salone e passa la notte a farsi i complimenti. La cabina di {A} è salva.",
          "Lo yacht è storto e la marea si ferma in fondo al salone: {A} dorme in cima, col suo acquario privato."],
        perde: ["Il comitato feste sale dalla passerella con le trombette: lo yacht ora è la discoteca. {A} scende in pigiama."],
        ferito: ["Lo yacht è storto e {A} rotola giù dal letto quattro volte: al mattino ha la schiena a zigzag."],
        male: ["{A} stappa un succo sul ponte di prua, guarda la luna e dichiara: «La vacanza comincia adesso». E non finisce."]
      } },
    "Sottomarino in Secca": { tag: "",
      tempesta: {
        ok: ["L'onda gigante passa sopra il sottomarino e {A}, col portello chiuso, sente appena un solletico.",
          "Mentre fuori diluvia, {A} guarda dal periscopio gli ombrelli di foglie che volano. ¦ Cinema asciutto."],
        perde: ["La mareggiata disincaglia il sottomarino, che riparte per il largo da solo. {A} era fuori a fare pipì."],
        ferito: ["Il sottomarino rolla nella burrasca e {A} prova con la fronte quanto sono bassi i tubi: bernoccolo."],
        male: ["La tempesta spinge il sottomarino in una laguna piena di pesci colorati: {A} fissa l'oblò e non esce più."]
      },
      notte: {
        ok: ["Un varano gratta sul portello: {A} fa «ping» nel tubo delle comunicazioni e lui scappa a zampe larghe.",
          "Nella cuccetta del sottomarino niente zanzare e niente marea: {A} dorme con l'oblò per acquario."],
        perde: ["{A} gira nel sonno la valvola sbagliata: il sottomarino si riempie d'acqua e bisogna traslocare."],
        ferito: ["{A} dorme nella cuccetta lunga un metro e mezzo: al mattino cammina a forma di elle."],
        male: ["Frugando di notte {A} trova il berretto del capitano e diecimila scatole di biscotti. Rotta: restare."]
      } },
    "Rifugio della Forestale": { tag: "",
      tempesta: {
        ok: ["La radio a manovella del rifugio annuncia burrasca: {A} porta dentro la legna e accende la stufa in tempo.",
          "Fuori cadono i rami, dentro il rifugio {A} trova la scatola del tè e un plaid a quadri. ¦ Baita tropicale."],
        perde: ["Un albero enorme si sdraia sul rifugio e lo apre in due come una noce. {A} era in veranda."],
        ferito: ["{A} corre a chiudere la legnaia sotto il diluvio, scivola sul gradino e ora ha l'osso sacro blu."],
        male: ["Nell'armadio del rifugio c'è la divisa da guardaboschi su misura: dopo la pioggia {A} inizia il turno."]
      },
      notte: {
        ok: ["Un istrice gratta alla porta: {A} legge sul manuale della forestale «battere due pentole». Funziona.",
          "Una scimmietta zuppa bussa al rifugio: {A} le dà un asciughino e si addormentano insieme davanti alla stufa."],
        perde: ["Una famiglia di tassi entra dalla botola e si prende rifugio, stufa e coperte. {A} dorme fuori."],
        ferito: ["Nel buio {A} cerca la torcia e infila la mano in una trappola per topi: dito a salsicciotto."],
        male: ["La mattina arriva l'elenco dei sentieri da segnare: {A} parte col barattolo di vernice e sparisce felice."]
      } },
    "Caverna Dietro la Cascata": { tag: "",
      tempesta: {
        ok: ["La tempesta non trova l'ingresso: {A} è dietro la cascata e la sente sfogarsi contro l'acqua.",
          "Dietro la tenda d'acqua un fulmine accende tutta la caverna: {A} batte le mani e chiede il bis."],
        perde: ["Con la pioggia la cascata diventa un fiume in piena e allaga la caverna. {A} esce a nuoto col cuscino."],
        ferito: ["{A} mette fuori il naso per vedere il temporale e la cascata risponde con un ceffone: orecchio tappato."],
        male: ["Cercando un angolo asciutto, {A} sbuca in una valletta segreta di manghi: di lì le navi non si vedono."]
      },
      notte: {
        ok: ["Un'iguana arriva alla cascata, non ha voglia di farsi la doccia e torna indietro: {A} dorme in pace.",
          "Le lucciole entrano nella caverna e {A} le guarda disegnare sulla roccia finché gli occhi si chiudono."],
        perde: ["I pipistrelli tornano a casa: la caverna è loro dal Settecento. {A} deve uscire sotto la cascata."],
        ferito: ["Il rumore dell'acqua fa effetto: {A} si alza dieci volte per la pipì e scivola all'undicesima. Ginocchio."],
        male: ["Dietro la cascata si dorme così bene che {A} si sveglia quando le navi sono già passate tutte."]
      } },
    "Casa Galleggiante": { tag: "",
      tempesta: {
        ok: ["L'acqua sale e la casa galleggiante sale con lei: {A} non si accorge di niente e finisce il cruciverba.",
          "Le onde fanno dondolare la cucina e {A} gira il sugo di cocco muovendo solo la pentola. ¦ Si mescola solo."],
        perde: ["La corda dell'ormeggio si spezza e la casa parte per il largo. {A} fa in tempo a saltare sul molo."],
        ferito: ["La casa rolla, l'anta della dispensa parte e {A} la riceve sul naso: ora è color peperone."],
        male: ["La burrasca porta la casa in una baia di delfini: {A} butta l'ancora, stende il bucato e non riparte più."]
      },
      notte: {
        ok: ["La marea sale di notte e {A} se ne frega: la casa sale pure lei, e il letto resta dov'era.",
          "Una foca mette il muso sul terrazzino: {A} le canta una ninna nanna e si addormentano insieme."],
        perde: ["I pellicani scambiano il tetto per un parcheggio: troppi, la casa si inclina e affonda. {A} nuota a riva."],
        ferito: ["Un'onda notturna fa rotolare {A} giù dal letto fino alla stufa spenta: livido a forma di manopola."],
        male: ["La corrente porta la casa piano piano nel mercato galleggiante del villaggio: {A} vende frittelle da lì."]
      } },
    "Hangar degli Idrovolanti": { tag: "",
      tempesta: {
        ok: ["{A} tira il portone dell'hangar e il ciclone resta fuori: dentro si può pure giocare a bocce.",
          "Con una vecchia manica a vento a mo' di sacco a pelo, {A} ascolta il diluvio sul tetto di lamiera."],
        perde: ["Il tetto dell'hangar decolla prima di qualsiasi aereo. {A} lo guarda sparire oltre le palme."],
        ferito: ["Il portone scorrevole dell'hangar parte col vento e {A} lo para col sedere: seduta impossibile."],
        male: ["Al riparo dalla burrasca {A} inizia a montare un'elica: ci vorranno anni e non ha nessuna fretta."]
      },
      notte: {
        ok: ["Un pellicano ficcanaso entra nell'hangar: {A} fa girare a mano un'elica e la folata lo rimanda al mare.",
          "Nel sedile imbottito di un idrovolante, col tettuccio chiuso, {A} dorme lontano da zanzare e marea."],
        perde: ["Mille rondini tornano dal viaggio e riprendono l'hangar. A {A} resta una piuma per ricordo."],
        ferito: ["Camminando al buio tra gli aerei, {A} sbatte la fronte contro un'ala: la riga resta lì per giorni."],
        male: ["Gli abitanti usano l'hangar per il ballo del sabato e {A} tiene il guardaroba. Sabato dopo sabato."]
      } },
    "Base Scientifica": { tag: "",
      tempesta: {
        ok: ["Il barometro della base avvisa in tempo: {A} chiude le serrande d'acciaio e guarda la bufera dal vetro.",
          "La base scientifica sta su pali alti: l'onda passa sotto e {A} continua il suo puzzle."],
        perde: ["Il vento strappa la base dai pali e la fa volare nella laguna. {A} scende la scaletta appena in tempo."],
        ferito: ["Al buio, nella base, {A} scambia per tè una bustina di colorante: la lingua diventa blu."],
        male: ["La pioggia porta in base una rana mai vista: {A} vuole studiarla e il ritorno può aspettare."]
      },
      notte: {
        ok: ["Un cinghiale si avvicina: {A} fa partire la sirena a manovella della base e lui sparisce nel buio.",
          "Con la zanzariera della base attorno al letto, {A} sente le zanzare protestare e dorme beatamente."],
        perde: ["{A} esce a fare pipì e la porta della base si blocca: è chiusa per sempre e tocca trovarsi un altro tetto."],
        ferito: ["{A} si addormenta sul microscopio della base: al mattino ha un anello rosso intorno all'occhio."],
        male: ["Frugando nella base {A} trova il diario di una ricerca a metà sulle tartarughe e decide di finirla."]
      } },
    "Casa di Pietra del Pastore": { tag: "",
      tempesta: {
        ok: ["Il vento prova a soffiare via la casa di pietra, ma non si muove un sasso: {A} mescola la minestra.",
          "{A} si stringe in casa del pastore con sei pecore zuppe: caldo, lana e nessuna goccia."],
        perde: ["Una frana di fango travolge la casa del pastore, che ora è un mucchio di sassi. {A} era fuori."],
        ferito: ["Il temporale spaventa il montone, che in casa dà una testata a {A}: coscia viola."],
        male: ["Dopo la pioggia il gregge si affeziona a {A} e bela disperato a ogni passo: partire è impossibile."]
      },
      notte: {
        ok: ["Il cane del pastore si sveglia, abbaia al cinghiale e lo accompagna fuori. {A} si gira dall'altra parte.",
          "Il focolare della casa di pietra tiene lontane zanzare e freddo: {A} dorme su tre pelli morbide."],
        perde: ["Il pastore rientra di notte con le valigie e rivuole la casa. {A} lascia il letto ancora caldo."],
        ferito: ["La porta della casa è bassissima: {A} esce al buio e ci lascia il segno sulla fronte."],
        male: ["In cantina ci sono cento forme di formaggio: {A} giura di restare finché non sono finite tutte."]
      } },
    "Traghetto in Secca": { tag: "",
      tempesta: {
        ok: ["Le onde battono lo scafo, ma il traghetto incagliato non si smuove: {A} beve tè al bar di bordo.",
          "{A} si chiude nel salone del traghetto e balla alla musica del jukebox a manovella mentre fuori diluvia."],
        perde: ["L'onda grossa solleva il traghetto e se lo prende il largo. {A} agita la mano sulla spiaggia."],
        ferito: ["Il traghetto si inclina, il carrello del bar parte e investe lo stinco di {A}: si zoppica."],
        male: ["La tempesta porta il traghetto in una baia così bella che {A} butta l'ancora e non riparte."]
      },
      notte: {
        ok: ["La marea sale, ma sul ponte alto del traghetto {A} dorme sulla sdraio e non si accorge di niente.",
          "Scimmie curiose salgono a bordo: {A} suona la sirena a mano del traghetto e tutte saltano giù."],
        perde: ["Di notte la marea disincaglia il traghetto, che parte vuoto. {A} era a lavarsi i denti sulla spiaggia."],
        ferito: ["{A} dorme sulle poltrone del traghetto col bracciolo nel fianco: stamattina si cammina storti."],
        male: ["In cabina c'è il cappello da comandante, a {A} sta a pennello: un comandante non lascia la sua nave."]
      } },
    "Bunker Antitempesta": { tag: "",
      tempesta: {
        ok: ["Il bunker è fatto apposta: fuori il finimondo, dentro {A} fa i solitari e beve succo di cocco.",
          "{A} chiude il portellone del bunker proprio mentre arriva l'onda: dentro non entra una goccia."],
        perde: ["L'acqua entra dalla presa d'aria e riempie il bunker fino al tappo. {A} esce con la ciambella."],
        ferito: ["Il portellone pesante del bunker si richiude sulle dita di {A}: dita a salsicciotto."],
        male: ["Nel bunker {A} si sente così al sicuro che del cielo aperto non si fida più: resta lì sotto per sempre."]
      },
      notte: {
        ok: ["Le rane fanno un concerto tutta la notte: dietro la porta d'acciaio del bunker {A} non sente niente.",
          "Lì sotto niente zanzare, niente scimmie: {A} dorme quattordici ore e si sveglia con la faccia fresca."],
        perde: ["La porta del bunker si incastra con la chiave dentro: {A} resta fuori e deve dormire sotto le palme."],
        ferito: ["{A} dorme sul pavimento di ferro del bunker: la mattina cammina come un robot arrugginito."],
        male: ["{A} dorme nel bunker così bene che di giorno esce solo per la spesa: l'isola ha un abitante in più."]
      } },
    "Amaca tra Due Palme": { tag: "",
      tempesta: {
        ok: ["{A} si arrotola nell'amaca come un involtino: il vento la fa girare, ma la pioggia rimbalza fuori.",
          "L'amaca dondola così bene che {A} scambia la tempesta per un massaggio e chiede il bis."],
        perde: ["Una raffica fa da fionda e l'amaca parte verso il vulcano. {A} la segue con lo sguardo dalla spiaggia."],
        ferito: ["L'amaca fa sette giri su se stessa con {A} dentro: stampati sulla pelle restano i quadretti della rete."],
        male: ["La tempesta porta amaca e palme su un isolotto grande quanto un letto. {A} si sdraia: non serve altro."]
      },
      notte: {
        ok: ["Una civetta si posa sulla corda dell'amaca e fa la guardia. {A} dorme con la sveglia già inclusa.",
          "Nell'amaca {A} è fuori portata di marea e zanzare basse: il mare passa sotto e chiede scusa."],
        perde: ["Due pappagalli disfano i nodi con pazienza da orologiai: l'amaca di {A} ora è il loro nido."],
        ferito: ["{A} si gira nell'amaca troppo di fretta e fa la frittata sulla sabbia: naso scorticato."],
        male: ["L'amaca è così comoda che {A} decide di scendere «tra cinque minuti». Sono passati undici anni."]
      } },
    "Scialuppa Rovesciata": { tag: "",
      tempesta: {
        ok: ["Sotto la scialuppa capovolta {A} sta con le gambe distese e l'acqua scorre di lato: un guscio perfetto.",
          "La scialuppa fa da ombrello gigante e {A} ci invita sotto pure le capre, una alla volta, col numerino."],
        perde: ["La marea raddrizza la scialuppa e la porta via a remi fermi. {A} agita il remo rimasto."],
        ferito: ["La scialuppa si abbassa di colpo e acchiappa il ginocchio di {A}: passo da pirata."],
        male: ["Rovesciata la scialuppa, {A} la trasforma in bar sulla spiaggia: gli abitanti arrivano e non va più via."]
      },
      notte: {
        ok: ["Un granchio si infila sotto, {A} batte il remo sullo scafo e lui schizza fuori col rimbombo nel guscio.",
          "La scialuppa tiene fuori zanzare e vento: {A} fa la nanna con una fessura per la luna."],
        perde: ["I granchi sollevano la scialuppa tutti insieme e la portano al mare. {A} resta a dormire sotto le stelle."],
        ferito: ["Sotto lo scafo {A} si gira di scatto, dà una testata al legno e vede le stelle da dentro."],
        male: ["Gli abitanti eleggono la scialuppa sede del circolo, con {A} presidente a vita."]
      } },
    "Tettoia di Foglie": { tag: "",
      tempesta: {
        ok: ["{A} intreccia l'ultima foglia un attimo prima del diluvio: lì sotto c'è un quadrato asciutto perfetto.",
          "La pioggia scivola dalle foglie dritta in un cocco vuoto: {A} ha il tetto e pure da bere."],
        perde: ["Alla prima raffica la tettoia si spettina e se ne va, foglia per foglia. {A} saluta l'ultima."],
        ferito: ["La tettoia crolla in testa a {A} con tutta la pioggia raccolta: raffreddore e starnuti a raffica."],
        male: ["Sotto la tettoia {A} incontra una tartaruga che aspetta che spiova. Aspettano insieme, da allora."]
      },
      notte: {
        ok: ["La tettoia di {A} fruscia a ogni soffio: il varano vede un mostro d'erba e gira al largo.",
          "Sotto la tettoia {A} appende foglie profumate e le zanzare, disgustate, vanno a dormire altrove."],
        perde: ["Un bruco affamato mangia il tetto di {A} tutta la notte: restano gli stecchi e un bruco enorme."],
        ferito: ["Un granchio cade dal tetto di foglie e pizzica il naso di {A} con tutte e due le chele."],
        male: ["{A} continua a migliorare la tettoia: poi veranda, poi portico, poi cucina. A casa non ci pensa più."]
      } },
    "Capanna di Bambù": { tag: "",
      tempesta: {
        ok: ["Il bambù si piega e non si spezza: la capanna balla il liscio e dentro {A} batte il tempo.",
          "Con un bambù cavo come grondaia, {A} raccoglie l'acqua nel cocco: doccia pronta per domani."],
        perde: ["Le canne si sfilano una per volta col vento, come stuzzicadenti. {A} rimane con la porta in mano."],
        ferito: ["Una canna di bambù si piega e torna indietro dritta sul naso di {A}: naso a pomodoro."],
        male: ["Il bambù cresce e chiude la capanna in un bosco fresco. {A} non cerca l'uscita: si sta troppo bene."]
      },
      notte: {
        ok: ["Un coati si arrampica sul bambù, sente «toc toc» da tutte le parti e scende. {A} non si gira nemmeno.",
          "Il vento nel bambù fa una ninna nanna: {A} dorme fino a mezzogiorno come un panda."],
        perde: ["La capra del villaggio assaggia una canna, poi tutte. {A} guarda la casa sparire a morsi."],
        ferito: ["Le formiche entrano dalle fessure e marciano su {A}: al mattino un pizzicotto per ogni dito."],
        male: ["{A} impara a fare mobili di bambù, gli abitanti ordinano il catalogo e il laboratorio non chiude mai."]
      } },
    "Casotto delle Barche": { tag: "",
      tempesta: {
        ok: ["Nel casotto {A} si infila sotto una barca rovesciata: tetto doppio e tempesta lasciata fuori.",
          "{A} rema a secco nel casotto per passare il tempo: finita la tempesta ha due braccia da campione."],
        perde: ["Il casotto si scoperchia e le barche partono in fila, col casotto in coda. {A} resta col salvagente."],
        ferito: ["Un remo cade dal gancio e prende {A} sulla spalla: ora saluta solo col gomito."],
        male: ["Nel casotto {A} trova una barchetta, la battezza e passa la vita a verniciarla senza metterla in acqua."]
      },
      notte: {
        ok: ["Un tasso infila il muso nel casotto, vede il retino appeso e ci ripensa. {A} dorme senza una piega.",
          "La marea sale, la barchetta del casotto si solleva e {A} dorme come in una culla."],
        perde: ["La marea notturna porta fuori il casotto intero, con la porta chiusa a chiave. {A} dormiva fuori."],
        ferito: ["{A} dorme sul fondo di una barca con gli scalmi sulle costole: al mattino ha le righe come un tostato."],
        male: ["Il casotto diventa noleggio barche per gli abitanti: {A} sta alla cassa, in ferie mai, partenze mai."]
      } },
    "Tronco Cavo": { tag: "",
      tempesta: {
        ok: ["{A} si infila nel tronco come una matita nell'astuccio: la tempesta urla e dentro c'è profumo di legno.",
          "Nel tronco {A} chiude l'entrata con una foglia grande e la pioggia scorre via fuori."],
        perde: ["Il fiume in piena si prende il tronco, che parte per il mare come un gommone. {A} si lancia sulla riva."],
        ferito: ["{A} si incastra nel tronco e per uscirne servono in due: adesso ha la forma di una sardina."],
        male: ["In fondo al tronco c'è un passaggio per un boschetto di frutta segreto. {A} non lo dice a nessuno e resta."]
      },
      notte: {
        ok: ["Un geco entra nel tronco, {A} gli fa «sciò» e lui cambia parete, poi isola.",
          "Il tronco è stretto e caldo come un sacco a pelo: {A} dorme senza muovere un dito."],
        perde: ["Uno scoiattolo tropicale rivendica il tronco con tutte le sue noci. {A} esce col permesso scaduto."],
        ferito: ["{A} dorme nel tronco a forma di graffetta: per alzarsi ci vuole l'aiuto del granchio."],
        male: ["Dentro il tronco {A} trova una stanza, poi un'altra, poi il terrazzino: trasloco fatto, per la vita."]
      } },
    "Cabina del Bagnino": { tag: "",
      tempesta: {
        ok: ["Dalla cabina alta {A} fischia alla tempesta di restare al largo. Lei, per abitudine, obbedisce.",
          "{A} si chiude in cabina col salvagente a ciambella intorno alla pancia: se arriva l'acqua, si galleggia."],
        perde: ["L'onda fa surf con la cabina e la porta al largo, col fischietto appeso. {A} agita le ciabatte."],
        ferito: ["La scaletta bagnata della cabina fa scivolare {A}: un livido per ogni gradino."],
        male: ["Sulla sedia alta {A} si sente così bene che prende servizio. Turno senza fine su spiaggia senza bagnanti."]
      },
      notte: {
        ok: ["Un varano tenta la scaletta, {A} dà un fischio secco e il bagnante abusivo torna giù a testa bassa.",
          "La scimmia sale di notte: {A} le infila il salvagente fino alle braccia e lei torna giù a ciambella."],
        perde: ["Le tartarughe usano la scaletta come grattaschiena e la cabina viene giù. {A} raccoglie solo il fischietto."],
        ferito: ["{A} si addormenta col fischietto in bocca e ogni respiro fischia: al mattino ha le orecchie che suonano."],
        male: ["Gli abitanti mandano i bambini a nuoto solo con {A}: in tre giorni è un lavoro, e non ha ferie."]
      } },
    "Chiosco delle Bibite": { tag: "r",
      tempesta: {
        ok: ["{A} abbassa la serranda del chiosco e si siede sugli sgabelli: la tempesta bussa, ma siamo chiusi.",
          "Il chiosco ha le casse di bottigliette vuote: {A} le mette sotto la grondaia e fa scorta."],
        perde: ["Il vento prende il chiosco con tutti i cartelloni e lo scarica in mare. {A} salva il cavatappi."],
        ferito: ["La serranda casca sul piede di {A} come un sipario: lo spettacolo è «Zoppo per un giorno»."],
        male: ["{A} riapre il chiosco, la fila di abitanti arriva fino al mare e il turno non finisce mai."]
      },
      notte: {
        ok: ["Un paguro si mette al bancone e ordina da bere. {A} non risponde e lui, offeso, se ne va.",
          "Dietro il bancone {A} dorme su un sacco di tovagliolini: una nuvola, con la serranda chiusa."],
        perde: ["Le formiche attirate dallo zucchero vecchio si portano via il chiosco a pezzetti. {A} resta con lo sgabello."],
        ferito: ["{A} dorme sullo sgabello girevole e fa la trottola tutta la notte: al mattino ha la nausea."],
        male: ["Il capo villaggio dà a {A} la licenza del chiosco «per sempre». E per sempre è lungo, specie qui."]
      } },
    "Terrazza sugli Scogli": { tag: "",
      tempesta: {
        ok: ["La terrazza ha il muretto e il tendone: {A} guarda i cavalloni schiantarsi sotto senza prendere una goccia.",
          "Sugli scogli {A} fa una tenda con la tovaglia e il vento non riesce a scalfire il terrazzino."],
        perde: ["Un'ondata spacca lo scoglio e la terrazza scivola in mare, ombrellone compreso. {A} salva la sedia."],
        ferito: ["Uno spruzzo d'onda sorprende {A} sulla terrazza: starnuti fino a domani."],
        male: ["Il tramonto dalla terrazza è così bello che {A} passa gli anni a commentarlo, gomito sul muretto."]
      },
      notte: {
        ok: ["Le scimmie tentano la scalata, {A} fa colare acqua saponata sullo scoglio e tornano giù in scivolata.",
          "{A} dorme sulla roccia liscia e tiepida come su una stufa: la marea resta tre metri sotto."],
        perde: ["I gabbiani fanno assemblea sulla terrazza, votano lo sfratto e {A} non ha diritto di parola."],
        ferito: ["La roccia è tutta punte: {A} dorme come su uno spazzolone e si alza a pois."],
        male: ["Il faro non c'è, ma c'è {A}: i pescatori chiedono un segnale ogni sera. Lavoro a vita sugli scogli."]
      } },
    "Tenda Fatta con la Vela": { tag: "",
      tempesta: {
        ok: ["La vela ha già visto di peggio: {A} la tende bassa, il vento ci scivola sopra e sotto si sta asciutti.",
          "{A} piega la vela a grondaia: la tempesta riempie il secchio e al mattino c'è la doccia per tutti."],
        perde: ["La vela si ricorda di essere una vela, si gonfia e parte per l'orizzonte senza {A} a bordo."],
        ferito: ["La vela sbatte come un lenzuolo steso e schiaffeggia {A}: guancia rossa a forma di cucitura."],
        male: ["La vela si gonfia e porta {A} in volo fino a un ruscello segreto. Le navi, da lì, non si vedono neanche."]
      },
      notte: {
        ok: ["La vela bianca si gonfia al buio: il cinghiale vede un fantasma e corre ancora adesso. {A} russa.",
          "{A} si avvolge nella vela come un salame e le zanzare non trovano neanche un centimetro."],
        perde: ["In cinquemila, le formiche scambiano la vela di {A} per una tovaglia e la portano alla festa."],
        ferito: ["{A} inciampa in una corda della vela nel buio: atterraggio a faccia in giù e baffi di sabbia."],
        male: ["Sotto la vela {A} dipinge un nome sulla stoffa e apre una scuola di vela senza barche. Contratto eterno."]
      } },
    "Cerchio di Valigie": { tag: "",
      tempesta: {
        ok: ["{A} impila le valigie a muro e il vento ci sbatte: nessuna si apre, è il miracolo delle cerniere.",
          "Nel cerchio di valigie {A} tira su un telo: un igloo con etichette di Tokyo, Oslo e Cuneo. Non entra goccia."],
        perde: ["Il vento apre una valigia dopo l'altra e il fortino vola via a calzini. {A} resta con un beauty."],
        ferito: ["Una valigia rigida piomba sull'alluce di {A}: ora ha il dito a melanzana."],
        male: ["In una valigia c'è il guardaroba di una diva: {A} si veste da gala ogni sera e decide di restare."]
      },
      notte: {
        ok: ["Il cinghiale fiuta le valigie, apre quella delle calze sporche e scappa dall'odore. {A} dorme.",
          "Le valigie fanno da muro a prova di marea: {A} si sdraia sul più morbido dei bagagli."],
        perde: ["I paguri scoprono le cerniere e aprono tutto, pezzo per pezzo. Al mattino {A} ha un solo calzino."],
        ferito: ["{A} dorme con una maniglia sotto il fianco: al mattino ce l'ha stampata, pronta da aprire."],
        male: ["Arrivano in canoa a ritirare le valigie: {A} apre il deposito bagagli e non può lasciare il banco."]
      } },
    "Torretta d'Avvistamento": { tag: "",
      tempesta: {
        ok: ["Il vento fischia nella torretta, ma i quattro pali tengono: {A} fa il conto dei fulmini dall'alto.",
          "Dalla torretta {A} vede arrivare la tempesta con mezz'ora di anticipo e fa in tempo a fare uno spuntino."],
        perde: ["Il vento piega la torretta fino a terra e la lascia lì a pezzi. {A} scende senza fare un gradino."],
        ferito: ["La torretta oscilla come un metronomo: {A} scende verde in faccia e con lo stomaco capovolto."],
        male: ["Dall'alto {A} scorge una laguna perfetta, scende, ci va e non lascia detto a nessuno dov'è."]
      },
      notte: {
        ok: ["Un gufo si posa sulla torretta, {A} lo guarda col cannocchiale e lui, intimidito, se ne va.",
          "In cima alla torretta le zanzare non arrivano: soffrono di vertigini. {A} dorme con le stelle."],
        perde: ["Un albatro fa il nido sulla torretta, con uova e tutto. Sfratto esecutivo per {A}."],
        ferito: ["{A} si sporge nel sonno e scende dalla torretta senza scale: polso gonfio come un bombolone."],
        male: ["Dall'alto si vede tutta l'isola: {A} diventa la sentinella del villaggio, con pensione e nessun ritorno."]
      } },
    "Capanno dei Pescatori": { tag: "",
      tempesta: {
        ok: ["Le reti appese fermano cocchi e rami volanti: {A} aspetta la fine su una cassetta, in pace.",
          "Il capanno puzza di pesce così forte che perfino la tempesta fa il giro largo. {A} ci ride sopra."],
        perde: ["La tempesta getta la rete sul capanno e lo pesca tutto intero. {A} rimane a guardare il tetto che parte."],
        ferito: ["Un galleggiante di vetro cade dalla trave sul piede di {A}: ora zoppica con ritmo."],
        male: ["Aspettando che spiova, {A} impara a rammendare le reti: assunzione immediata, sede di lavoro l'isola."]
      },
      notte: {
        ok: ["Un gatto del porto entra cercando pesce: il capanno di {A} ha solo l'odore, e il gatto va a casa.",
          "Sul mucchio di reti {A} dorme come in un materasso ad acqua, senza l'acqua. Un sogno asciutto."],
        perde: ["I pellicani reclamano il capanno per motivi di profumo. {A} esce con la molletta sul naso."],
        ferito: ["{A} si gira nel sonno e resta nella rete come un tonno: al mattino ha i quadretti sulla pancia."],
        male: ["I pescatori arrivano all'alba e {A} si unisce. Un giorno, poi l'altro: la pesca non ha fine e nemmeno l'isola."]
      } },
    "Cupola di Rami": { tag: "",
      tempesta: {
        ok: ["La cupola tonda non offre appigli al vento: la tempesta ci scivola sopra e {A} sente solo un fruscio.",
          "I rami intrecciati si stringono sotto la pioggia e la cupola diventa impermeabile: {A} è una tartaruga felice."],
        perde: ["La cupola rotola come una palla giù dalla collina e sparisce. {A} si ritrova all'aria aperta."],
        ferito: ["Un ramo si sfila e punzecchia {A} sul fondoschiena: per un po' si mangia in piedi."],
        male: ["La cupola rotola con {A} fino a una valle di frutta matura. Di risalire non si parla più."]
      },
      notte: {
        ok: ["Un paguro cerca l'ingresso della cupola di {A}, al terzo giro sbadiglia e rinuncia.",
          "Dentro la cupola {A} accende le lucciole a manciate, libere e luminose: la giungla pare un salotto."],
        perde: ["Una tartaruga gigante scambia la cupola per il cugino e la abbraccia, piano. {A} esce da un buco."],
        ferito: ["Di notte un ramo storto finisce nel naso di {A} a ogni respiro: starnuti fino all'alba."],
        male: ["La cupola viene così bene che il comitato feste ordina a {A} tutte le altre. Lavoro a vita."]
      } },
    "Muretto a Secco": { tag: "",
      tempesta: {
        ok: ["{A} si accuccia dietro il muretto, al riparo: il vento passa sopra e neppure una ciocca si muove.",
          "Il muretto fa da diga: fuori è un fiume, dentro {A} ha il pediluvio gratis e tre anatre ospiti."],
        perde: ["Le pietre si staccano a una a una finché resta un mucchietto. {A} si tiene la più bella come ricordo."],
        ferito: ["Un sasso del muretto sceglie il mignolo di {A}: segue ballo su un piede, con urla di accompagnamento."],
        male: ["{A} aggiunge una pietra al giorno: il muretto diventa un giardino, poi una casa. Di partire non si parla."]
      },
      notte: {
        ok: ["Un riccio prova a scalare il muretto, rotola giù tre volte e se ne va fischiettando. {A} applaude.",
          "Il sole ha scaldato le pietre e {A} ci si appoggia come su una stufa. Notte serena."],
        perde: ["La marea scava sotto e il muretto si sdraia piano piano sulla sabbia. {A} si sveglia senza muro."],
        ferito: ["Dormendo con la testa sul muretto, {A} si sveglia con il collo a punto interrogativo."],
        male: ["Il muretto è il confine del villaggio: {A} diventa la guardia e il turno non ha mai fine."]
      } },
    "Cucina di Bordo": { tag: "",
      tempesta: {
        ok: ["La cucina ha il tavolo avvitato: {A} frigge banane mentre fuori volano le palme.",
          "{A} si mette sotto la cappa, il vento fischia nel tubo come un bollitore e viene voglia di tisana."],
        perde: ["L'onda entra dall'oblò, si porta via pentole e cucina intera. {A} salva il mestolo."],
        ferito: ["Un coperchio cade sul piede di {A} con un gong: ora zoppica a tempo."],
        male: ["Nella dispensa c'è farina per dieci anni: {A} apre una pizzeria di bordo, e il forno non si spegne."]
      },
      notte: {
        ok: ["Il tacchino selvatico entra in cucina, {A} batte due coperchi come una banda e lui scappa senza cenare.",
          "La cucina è piccola e chiusa: le zanzare restano fuori e {A} dorme tra pentole tiepide."],
        perde: ["I granchi scoprono il tagliere e la dispensa e la cucina è loro: {A} trasloca col grembiule."],
        ferito: ["{A} dorme sul tavolo di metallo: al mattino starnuti a raffica e naso da ghiacciolo."],
        male: ["Il capo villaggio assaggia la zuppa e nomina {A} chef ufficiale. Il menu non finisce mai."]
      } },
    "Pontile di Legno": { tag: "",
      tempesta: {
        ok: ["Arriva la burrasca: sotto il pontile {A} trova una nicchia tra i pali e guarda le onde passare di lato.",
          "Le onde saltano sulle assi: {A} si lega al palo più grosso col costume di ricambio e tiene duro cantando."],
        perde: ["La mareggiata smonta il pontile asse dopo asse e le porta via in fila indiana. {A} resta a riva."],
        ferito: ["Un'ondata scavalca il pontile e fa scivolare {A}: una scheggia va a sistemarsi dove non batte il sole."],
        male: ["Dopo la burrasca c'è la fila di canoe da legare: i nodi di {A} piacciono così tanto che il posto è fisso."]
      },
      notte: {
        ok: ["La marea sale e lambisce il pontile: {A}, in punta, lascia i piedi a penzolare e i pesciolini fanno pedicure.",
          "Sul pontile tira una brezza che le zanzare non reggono: {A} dorme con le onde sotto la schiena."],
        perde: ["I leoni marini salgono a dormire sul pontile, uno sull'altro, e il legno cede. {A} torna a nuoto."],
        ferito: ["{A} si gira nel sonno sul pontile stretto e fa il tuffo di pancia: rosso dal mento alle ginocchia."],
        male: ["All'alba {A} butta una lenza dal pontile, poi un'altra: pescare è così bello che le navi passano invano."]
      } },
    "Paracadute tra i Rami": { tag: "",
      tempesta: {
        ok: ["La pioggia scivola sulla seta del paracadute teso tra i rami: sotto, {A} ha un tetto a spicchi colorati.",
          "{A} tira le corde e il paracadute diventa un bozzolo: la tempesta lo culla e dentro si ronfa."],
        perde: ["Il vento gonfia il paracadute, strappa i rami e se ne va per i cieli. {A} resta col naso in su."],
        ferito: ["Una folata attorciglia le corde alle caviglie di {A}: mezz'ora a testa in giù, faccia paonazza."],
        male: ["La tempesta porta paracadute e {A} dall'altra parte dell'isola, sopra un giardino di frutta. Lì si resta."]
      },
      notte: {
        ok: ["Un tasso curioso passa sotto: {A} scuote la seta, lui crede a un fantasma enorme e se la fila.",
          "Tra due rami il paracadute fa da amaca e zanzariera insieme: {A} dorme lontano da tutto quello che striscia."],
        perde: ["I pappagalli sfilacciano le corde per farsi il nido: {A} si sveglia per terra e senza tetto."],
        ferito: ["Un nodo cede nel buio e {A} scende dal ramo senza preavviso: coccige in sciopero."],
        male: ["Il villaggio vuole un tendone per le feste: {A} porta la seta e diventa l'anima di ogni serata."]
      } },
    "Pozzo Asciutto": { tag: "",
      tempesta: {
        ok: ["Il vento porta via tutto, ma in fondo al pozzo {A} non sente neanche un soffio, col coperchio sopra.",
          "{A} scende nel pozzo con la scala e laggiù, senza un goccio, lascia passare la bufera."],
        perde: ["La pioggia riempie il pozzo fino all'orlo: ora serve a fare il bagno e basta. {A} trasloca."],
        ferito: ["Il secchio del pozzo, sballottato dal vento, centra la testa di {A}: bernoccolo tondo."],
        male: ["La pioggia riempie il pozzo d'acqua buonissima: {A} apre un chiosco sul bordo e la fila non finisce."]
      },
      notte: {
        ok: ["Di notte comincia a piovere: {A} chiude il coperchio del pozzo con la carrucola e dentro non piove.",
          "Sul fondo asciutto fa fresco e le zanzare non scendono: {A} dorme con le stelle in un cerchio."],
        perde: ["Di notte frana un pezzo di muro e il pozzo si riempie di sassi. {A} esce appena in tempo."],
        ferito: ["Al buio {A} non vede che alla scala del pozzo manca un piolo: caviglia come un palloncino."],
        male: ["In fondo al pozzo {A} scopre una grotta con la cascata, ci fa il bagno e non risale più."]
      } },
    "Elicottero Senza Pale": { tag: "",
      tempesta: {
        ok: ["{A} chiude il portellone dell'elicottero: la pioggia scivola sul vetro e sui sedili non entra niente.",
          "Senza pale non lo prende il vento: {A} si mette le cuffie e finge di pilotare, ben al riparo."],
        perde: ["La mareggiata solleva la carcassa dell'elicottero e la porta al largo. {A} era fuori."],
        ferito: ["Il portellone sbatte nel vento e prende {A} in pieno sul ginocchio: si zoppica."],
        male: ["La tempesta spinge l'elicottero in una radura di fiori: {A} mette fuori le sedie e ci va ad abitare."]
      },
      notte: {
        ok: ["Il buio è pesto: {A} accende le luci di bordo dell'elicottero e dorme serenamente.",
          "Con i portelli chiusi niente zanzare: {A} dorme sul sedile reclinato con la cuffia sulle orecchie."],
        perde: ["Di notte gli abitanti smontano l'elicottero per fare pentole. {A} si sveglia in mezzo ai bulloni."],
        ferito: ["{A} dorme sul sedile con la leva nelle costole: stamattina non si può ridere."],
        male: ["{A} fa finta di pilotare l'elicottero e si diverte così tanto che dal sedile non scende più."]
      } },
    "Ombrellone a Strisce": { tag: "",
      tempesta: {
        ok: ["{A} punta l'ombrellone contro il vento come uno scudo: la pioggia si sfoga sulle strisce e non passa.",
          "{A} fa girare l'ombrellone a strisce come una trottola: la pioggia schizza tutta sulle scimmie curiose."],
        perde: ["L'ombrellone decolla a elica, sempre più in alto, e diventa un puntino a strisce. {A} saluta."],
        ferito: ["Una raffica chiude di colpo l'ombrellone sulle dita di {A}: ora le dita sono salsicce."],
        male: ["Il vento porta l'ombrellone e {A} fino a una caletta di cristallo. La nave chiama, ma c'è la pennichella."]
      },
      notte: {
        ok: ["Un pipistrello arriva nel buio, {A} apre l'ombrellone di scatto e lui inverte la rotta a mezz'aria.",
          "{A} apre l'ombrellone e sotto arriva un riccio coi brividi: lui fa la guardia, si dorme in pace."],
        perde: ["Un granchione scava sotto il palo di {A} e prende il largo al timone dell'ombrellone."],
        ferito: ["Il palo si abbassa piano nel sonno e la stoffa a strisce stampa sulla schiena di {A} un tramonto rosso."],
        male: ["Gli abitanti chiedono di affittare l'ombra. {A} apre il lido delle strisce e non chiude mai più."]
      } },
    "Castello di Sabbia": { tag: "",
      tempesta: {
        ok: ["La tempesta allaga tutto, ma il castello ha il fossato: l'acqua si ferma lì e {A} dorme nel torrione.",
          "Durante la bufera un paguro bussa al castello: {A} lo ospita, e lui tappa la crepa col proprio guscio."],
        perde: ["L'onda arriva, assaggia il castello e lo sbriciola tutto in un colpo. {A} salva solo la bandierina."],
        ferito: ["Il torrione si sfalda sulla testa di {A}: sabbia nelle orecchie e un fischio per due giorni."],
        male: ["Il castello diventa così bello che gli abitanti ne fanno un museo, con {A} come custode a vita."]
      },
      notte: {
        ok: ["Un varano mette una zampa nel fossato, fa «splash» e torna indietro offeso. {A} alza il ponte levatoio.",
          "Sul materasso di sabbia tiepida {A} dorme come in una reggia, col ponte levatoio alzato."],
        perde: ["Un granchio dichiara guerra, scava le fondamenta e alle prime luci il castello di {A} è una collina."],
        ferito: ["La sabbia entra dappertutto: al mattino {A} scricchiola a ogni passo."],
        male: ["{A} mette una corona di alghe, fa decreti di conchiglie dal torrione e non lascia il trono mai più."]
      } },
    "Lettino da Spiaggia": { tag: "",
      tempesta: {
        ok: ["{A} rovescia il lettino e ci si infila sotto: la tempesta sbatte sul fondo come su un tettuccio di macchina.",
          "Il lettino galleggia sulla pozzanghera gigante e {A} passa la tempesta a pagaiare con le mani, sghignazzando."],
        perde: ["Un'onda si porta il lettino al largo, con i suoi tre scatti di schienale. {A} resta in piedi."],
        ferito: ["Lo schienale del lettino scatta chiudendosi su {A} come un tramezzino: collo di legno."],
        male: ["Il lettino galleggia fino a un isolotto di sabbia bianca: {A} abbassa lo schienale e disdice il ritorno."]
      },
      notte: {
        ok: ["Un granchio sale sul lettino, {A} gli offre metà posto e lui, commosso, fa la guardia fino all'alba.",
          "Il lettino è alto quanto basta: la marea passa sotto e {A} non muove nemmeno un alluce."],
        perde: ["La capra prova il lettino di {A}, poi se lo mangia doga per doga e se ne va soddisfatta."],
        ferito: ["Sul lettino {A} dorme a pancia in su con la luna piena: al mattino le tre doghe sono stampate sulla pancia."],
        male: ["{A} si sdraia «solo un minuto», lo schienale fa click all'ultimo scatto e da lì non ci si alza più."]
      } },
    "Telo da Mare": { tag: "",
      tempesta: {
        ok: ["{A} si avvolge nel telo come un bozzolo: la pioggia scivola sul tessuto a ombrelloni e dentro si sta caldi.",
          "Il telo legato a quattro rami fa un tetto a punta: {A} guarda i lampi dal cono."],
        perde: ["Una raffica sfila il telo, che parte volando come un tappeto magico senza passeggero. {A} saluta."],
        ferito: ["Il telo bagnato sbatte e lascia il suo segno sulla coscia di {A}: rossa come un peperone."],
        male: ["Il telo si gonfia e trascina {A} fino a una fonte fresca. Si stende un attimo: l'attimo ha già la barba."]
      },
      notte: {
        ok: ["La capra carica, {A} scuote il telo come un torero e lei infila il nulla e va oltre.",
          "Il telo è lungo abbastanza da coprire tutto: {A} dorme con fuori solo il naso e le zanzare perdono."],
        perde: ["Una capra freddolosa si avvolge nel telo e se ne va in vestaglia. {A} non ha cuore di richiederlo."],
        ferito: ["{A} dorme sul telo steso sopra un formicaio: al mattino fa il ballo del pizzicotto."],
        male: ["Il telo steso diventa il bancone di una bottega sulla spiaggia: {A} fa affari e l'isola non la lascia."]
      } },
    "Palma Solitaria": { tag: "",
      tempesta: {
        ok: ["{A} abbraccia la palma e insieme si piegano fino a terra, si rialzano e restano in piedi: che coppia.",
          "La palma fa ombrello con le foglie larghe e {A}, rannicchiandosi contro il tronco, resta a secco."],
        perde: ["Il fulmine sceglie la palma, che diventa un bastone nero. {A} stava lavandosi i denti al ruscello."],
        ferito: ["Un cocco si stacca e prende la testa di {A} di striscio: un bernoccolo gemello del cocco."],
        male: ["La palma si piega e lancia {A} tra le amache degli abitanti. C'è posto, c'è frutta: a casa non torna più."]
      },
      notte: {
        ok: ["Un'iguana vuole il posto di {A}: riceve in cambio la cima della palma, con vista, e accetta.",
          "Ai piedi della palma {A} si fa un letto di foglie e il tacchino selvatico fa la guardia in punta di zampe."],
        perde: ["I cocchi cadono uno dopo l'altro fino all'ultimo, poi la palma secca. {A} cerca un altro indirizzo."],
        ferito: ["Contro il tronco ruvido {A} dorme di schiena: al mattino la schiena è una grattugia."],
        male: ["La palma è una sola e {A} le si affeziona: le dà un nome, le parla di sera e a partire non ci pensa."]
      } },
    "Tenda della Doccia": { tag: "",
      tempesta: {
        ok: ["{A} si chiude dentro la tenda come in un tubo: la pioggia scorre sugli anelli e fuori fa la doccia gratis.",
          "Appesa a due rami, la tenda scivola di pioggia e sotto {A} canta come sotto la sua, a casa."],
        perde: ["Il vento sfila la tenda dagli anelli e quella vola via come un fantasma a fiori. {A} saluta."],
        ferito: ["La tenda si incolla a {A} e gira come una trottola: ne esce con un torcicollo da doccia."],
        male: ["La tenda parte come un paracadute e posa {A} in una pozza termale. Uscire? Mai più."]
      },
      notte: {
        ok: ["La scimmia tira la tenda, {A} urla «Occupato!» e lei, educata, chiede scusa e se ne va.",
          "La tenda con le paperelle tiene le zanzare fuori: {A} dorme come in una bolla di sapone."],
        perde: ["Le formiche portano via la tenda un anello alla volta. All'alba il villaggio guarda {A} che dorme."],
        ferito: ["{A} si sveglia con la tenda avvinghiata alle gambe e cade a tappeto: un ginocchio viola."],
        male: ["La tenda diventa sipario del teatro del villaggio e {A} cura i cambi di scena. Repliche infinite."]
      } },
    "Canotto": { tag: "",
      tempesta: {
        ok: ["{A} si mette il canotto in testa rovesciato: tetto, ombrello e salvagente in un colpo solo.",
          "Il canotto galleggia sull'acqua che sale e {A} ci sta sopra in poltrona, pagaiando con la ciabatta."],
        perde: ["Una raffica strappa il canotto e lo manda rimbalzando sulle onde fino all'orizzonte. {A} saluta."],
        ferito: ["Il canotto rimbalza in faccia a {A} con il suono di un tamburo: labbro a canotto."],
        male: ["Il canotto porta {A} su una laguna piena di fichi. Il remo resta a riva e ci cresce sopra il basilico."]
      },
      notte: {
        ok: ["Il cinghiale tocca col muso il canotto di {A}, sente «PFFF» e scappa come da una sirena.",
          "Il canotto fa da materasso: la marea lo solleva e {A} fa la nanna dondolando."],
        perde: ["Una famiglia di granchi pizzica a turno il canotto di {A}: al mattino è una frittella di gomma."],
        ferito: ["La gomma calda si incolla alla schiena di {A}: al risveglio, una ceretta gratis."],
        male: ["{A} dà al canotto un nome da barca, ci pianta una bandierina e ci prende la residenza. Per sempre."]
      } },
    "Guscio di Tartaruga Gigante": { tag: "",
      tempesta: {
        ok: ["{A} si infila nel guscio, ritira pure i piedi e la tempesta rimbalza: nessuna tartaruga ha mai fatto meglio.",
          "Il guscio scivola sulla sabbia bagnata come uno slittino e {A} fa il giro della spiaggia urlando di gioia."],
        perde: ["L'onda si riporta il guscio in mare, come se la proprietaria avesse chiamato. {A} saluta."],
        ferito: ["Il guscio si capovolge con {A} dentro, che resta a gambe all'aria per un'ora: mal di testa."],
        male: ["Il guscio rotola fino a una colonia di tartarughe, che adottano {A}. Di partire non si parla."]
      },
      notte: {
        ok: ["Il paguro trova il guscio, ci gira intorno, bussa due volte e va via. {A} non risponde per educazione.",
          "Il guscio è tondo e liscio: le zanzare non trovano dove posarsi e {A} dorme come un uovo."],
        perde: ["Una tartaruga grandissima riconosce la casa della zia e la sfila a {A}, ringraziando."],
        ferito: ["Il guscio è stretto in punta: {A} si sveglia a forma di virgola e ci mette un po' a tornare punto."],
        male: ["Nel guscio {A} impara la calma delle tartarughe: partire con tutta quella fretta? Meglio restare."]
      } },
    "Cespuglio": { tag: "",
      tempesta: {
        ok: ["{A} si infila nel cuore del cespuglio e le foglie fanno il lavoro: fuori il diluvio, dentro un nido.",
          "Il cespuglio si piega sopra {A} come una coperta e la pioggia scivola via di ramo in ramo."],
        perde: ["La tempesta sradica il cespuglio, che rotola via come una palla di fieno. {A} resta allo scoperto."],
        ferito: ["Una bacca cade dritta nell'occhio di {A}: ora fa l'occhiolino a tutti."],
        male: ["Dentro il cespuglio c'è un passaggio per un boschetto di mango segreto. {A} non lo lascia più."]
      },
      notte: {
        ok: ["Il tasso annusa il cespuglio, {A} fruscia come una bestia enorme e quello se la dà a zampe.",
          "{A} sparisce tra le foglie: il cinghiale passa, annusa e chiede informazioni a un altro cespuglio."],
        perde: ["Una tartaruga golosa mangia il cespuglio di {A} foglia dopo foglia: resta solo un rametto."],
        ferito: ["Il cespuglio ha le spine: {A} si sveglia con i buchi di uno scolapasta."],
        male: ["{A} pota il cespuglio a salotto, poi fa la camera, poi il bagno: alla nave dice di non aspettare."]
      } },
    "Cuccia del Cane di Bordo": { tag: "",
      tempesta: {
        ok: ["{A} si piega nella cuccia: solo i piedi fuori, ma la pioggia resta tutta sul tetto a punta.",
          "Nella cuccia c'è ancora la copertina del cane: {A} la mette e guarda la tempesta col muso fuori."],
        perde: ["La marea porta via la cuccia con la targhetta «Fido». {A} resta a zampe asciutte, quasi."],
        ferito: ["{A} si incastra nell'ingresso della cuccia e tira, tira: ora ha le spalle a tettoia."],
        male: ["La cuccia galleggia fino a una famiglia di pescatori, che adotta {A}. C'è già il nome sulla ciotola."]
      },
      notte: {
        ok: ["Il cane di bordo torna di notte, fa la cuccia doppia con {A} e abbaia pure alla luna.",
          "La cuccia è piccola ma calda: {A} dorme in un gomitolo con l'osso di gomma per cuscino."],
        perde: ["Il cane di bordo si ripresenta, reclama la cuccia e si sdraia. {A} dorme sul prato."],
        ferito: ["{A} dorme nella cuccia a forma di origami e si raddrizza solo a ora di pranzo."],
        male: ["Al villaggio {A} riceve grattini e ciotole di frutta: vita da cani, e di navi non vuole più sentir parlare."]
      } },
    "Botte Vuota": { tag: "",
      tempesta: {
        ok: ["{A} entra nella botte, chiude il coperchio e la tempesta può rotolarla quanto vuole: dentro è tutto asciutto.",
          "La botte galleggia e {A} ci sta dentro con la testa fuori come un periscopio, fischiettando."],
        perde: ["La botte rotola giù dalla scogliera fino in mare. {A} stava cercando il coperchio."],
        ferito: ["La botte rotola con {A} dentro per tutta la spiaggia: cammina a zigzag per un giorno intero."],
        male: ["La botte approda sull'altra riva, nel paese con la festa fissa. {A} scende e non la richiude più."]
      },
      notte: {
        ok: ["Un paguro grosso sbircia nella botte di {A}, sente la propria eco e torna nella conchiglia.",
          "La botte chiusa è a prova di zanzare: {A} dorme alla grande con un buchino per il naso."],
        perde: ["Un varano fa rotolare la botte come un giocattolo e la porta nel bosco. {A} resta con il coperchio."],
        ferito: ["{A} dorme nella botte come un gomitolo: si raddrizza solo a mezzogiorno, con un gran dolore."],
        male: ["{A} si affeziona al profumo del legno, mette una porta nella botte e non cambia casa per tutta la vita."]
      } },
    "Buca nella Sabbia": { tag: "",
      tempesta: {
        ok: ["Il vento fischia sopra la buca senza scendere: {A} tira una foglia sopra, come il coperchio di una pentola.",
          "La pioggia riempie la buca e {A} ci sta a mollo con l'acqua tiepida: idromassaggio a costo zero."],
        perde: ["Un'onda passa e spiana tutto come un foglio: della buca di {A} non resta neanche il bordo."],
        ferito: ["La sabbia bagnata frana e seppellisce {A} fino al mento: esce con un'irritazione ovunque."],
        male: ["Scavando più giù per ripararsi, {A} trova una sorgente fresca e apre il lido. La paletta non si ferma."]
      },
      notte: {
        ok: ["Una tartarughina sbaglia strada e cade nella buca: {A} la porta al mare e la mamma viene a ringraziare.",
          "Un varano passa a un palmo dal naso e non vede niente: {A} è in buca, con la sabbia fino agli occhi."],
        perde: ["La marea sale di notte e riempie la buca con pesciolini e alghe. {A} la lascia agli inquilini."],
        ferito: ["{A} dorme in buca con la testa fuori: le pulci di sabbia organizzano una cena sul collo."],
        male: ["La buca è così comoda che {A} ci aggiunge scalini, mensole e un salotto. Traslocare sarebbe un peccato."]
      } },
    "Materasso Bagnato": { tag: "",
      tempesta: {
        ok: ["{A} si mette il materasso sopra la testa: è già zuppo, la pioggia non ha niente da aggiungere.",
          "L'acqua sale e il materasso, a sorpresa, galleggia: {A} ci sta sopra a pancia in su fino al sereno."],
        perde: ["Il materasso, gonfio come una spugna, viene preso dall'onda e affonda con un glu glu. {A} resta a riva."],
        ferito: ["Il vento ribalta il materasso zuppo su {A}: mezza tonnellata di spugna, collo di traverso."],
        male: ["Il temporale porta il materasso, con {A} sopra, su una spiaggia all'ombra: non ci si alza più, è troppo bello."]
      },
      notte: {
        ok: ["Un tapiro sale sul bordo del materasso, sente «squish», si schifa e se ne va. {A} continua a dormire.",
          "Fa un caldo da forno e il materasso zuppo di {A} è l'unico letto fresco dell'isola. ¦ Aria condizionata."],
        perde: ["Le rane scoprono il materasso, ci depositano le uova e fanno la culla comune. {A} rinuncia."],
        ferito: ["Tutta la notte sull'umido: {A} si sveglia con il raffreddore e la voce da paperella."],
        male: ["Al mattino sul materasso di {A} è spuntato un prato: innaffiarlo diventa lo scopo della vita."]
      } },
    "Foglia di Banano": { tag: "",
      tempesta: {
        ok: ["{A} tiene la foglia di banano sopra la testa come un ombrellone: le gocce scivolano via ai lati.",
          "Il temporale allaga il sentiero: {A} usa la foglia di banano come slittino fino a una grotta. ¦ Bob tropicale."],
        perde: ["Il vento strappa la foglia di mano e la fa volteggiare sul mare come un tappeto volante. {A} la saluta."],
        ferito: ["La foglia ripara solo la testa: {A} passa il temporale col fondoschiena fuori e prende il raffreddore."],
        male: ["La foglia plana su un bananeto immenso: {A} le corre dietro, vede tutto quel ben di Dio e ci resta."]
      },
      notte: {
        ok: ["{A} sventola la foglia tutta la notte contro le zanzare, finché si arrendono e vanno al villaggio.",
          "{A} si arrotola nella foglia come un involtino e sfugge a marea, moscerini e curiosi. ¦ Al cartoccio."],
        perde: ["Un bruco gigante di passaggio si mangia la coperta di foglia, piano piano, e a {A} resta il gambo."],
        ferito: ["La foglia era già casa di un millepiedi: il solletico notturno lascia {A} con la pelle a puntini."],
        male: ["Gli abitanti scambiano l'involtino di foglia con dentro {A} per un piatto tipico, ridono e offrono casa."]
      } },
    "Mucchio di Alghe": { tag: "",
      tempesta: {
        ok: ["{A} si seppellisce nel mucchio di alghe fino al collo: il vento ci passa sopra senza spostare un capello.",
          "Con le alghe lunghe {A} intreccia un mantello: l'acqua scivola via e sotto non passa una goccia."],
        perde: ["L'onda si riprende le alghe, tutte, fino all'ultima. {A} resta sulla sabbia liscia."],
        ferito: ["Tra le alghe c'è un piccolo granchio offeso che pizzica il sedere di {A} in pieno temporale."],
        male: ["La tempesta porta alghe buonissime: il villaggio le vuole in cucina e {A} diventa chef."]
      },
      notte: {
        ok: ["Una scimmia fruga nel mucchio di alghe in cerca di banane, sente la puzza e se ne va. {A} dorme ancora.",
          "Le alghe tiepide fanno da piumone: {A} si addormenta subito e le zanzare non si avvicinano."],
        perde: ["Gli abitanti raccolgono le alghe per l'orto mentre {A} russa: addio letto di alghe."],
        ferito: ["Le alghe pizzicano: al mattino {A} ha bolle rosse dalla testa ai piedi."],
        male: ["La nonna del villaggio scopre che le alghe fanno bella la pelle: {A} resta a fare maschere a tutte."]
      } },

    // ---------------- 🧑‍🤝‍🧑 IL COMPAGNO ----------------
    "Capitana di Lungo Corso": { tag: "",
      malanno: {
        ok: ["La capitana guarda la lingua di {A}: «Mal di cocco. Ne ho visti a Panama.» Brodo, fischietto, guarito tutto.",
          "Col colpo di sole {A} scambia un tronco per la nave. La capitana fischia l'imbarco e porta tutto all'ombra."],
        scappa: ["La capitana vede una piroga senza comandante e non resiste: saluta {A} con la mano al berretto e parte."],
        ferito: ["La capitana cura il riccio con un nodo marinaro: la spina esce, l'alluce di {A} diventa una melanzana."],
        male: ["La capitana prescrive a {A} riposo assoluto «fino a nuovo ordine». L'ordine è ancora in mare col timbro."]
      },
      indigeni: {
        ok: ["Il capo villaggio chiede chi comanda. La capitana indica {A}, fiera: e al villaggio portano la sedia buona.",
          "Gara di nodi col nonno del villaggio: la capitana vince e regala a {A} il premio, un cesto di manghi."],
        scappa: ["La flotta di canoe del villaggio cerca un ammiraglio. La capitana accetta e a {A} manda una cartolina."],
        ferito: ["La capitana insegna il saluto di bordo agli abitanti: {A} lo fa così forte che resta un bernoccolo."],
        male: ["La capitana iscrive tutto l'equipaggio tra i residenti e nella fretta ci mette anche {A}. A penna."]
      } },
    "Pescatore dell'Arcipelago": { tag: "",
      malanno: {
        ok: ["Il pescatore strofina un'alga sulla puntura di medusa: «Trucco di mio nonno.» {A} torna in spiaggia.",
          "Il pescatore cuoce un brodo di granchio così forte che {A} scatta in piedi e chiede dov'è l'incendio."],
        scappa: ["Il pescatore vede un banco di tonni, afferra la lenza e sparisce a remi. A {A} lascia l'odore."],
        ferito: ["Il pescatore toglie il riccio con l'amo e tira troppo: l'alluce di {A} ora abbocca da una parte."],
        male: ["Il pescatore insegna a {A}: «Prendi un pesce e poi parti». Il pesce non abbocca. La canna mette le radici."]
      },
      indigeni: {
        ok: ["Il capo ha una rete tutta bucata: il pescatore la ricuce in un'ora e {A} ha il pesce migliore.",
          "Il pescatore racconta del pesce grosso così. Il nonno del villaggio ne racconta uno di più: {A} giudica."],
        scappa: ["La flotta del villaggio vuole un capitano di lenza. Il pescatore sale sulla canoa e non guarda {A}."],
        ferito: ["Il pescatore regala al capo un polpo vivo, che si attacca alla faccia di {A}. Cinque ventose."],
        male: ["Il pescatore promette al capo che {A} rammenderà le reti. Ne arriva sempre un'altra, e un'altra ancora."]
      } },
    "Medico di Bordo": { tag: "",
      malanno: {
        ok: ["Il medico ausculta la pancia di {A} con una conchiglia: «Sono i sette cocchi.» Tisana e passa tutto.",
          "Il medico spalma aloe su {A} raccontando casi molto peggiori. Al decimo la pelle guarisce per pudore."],
        scappa: ["Il medico sente che al villaggio c'è l'influenza e corre col camice. {A} resta con lo sciroppo."],
        ferito: ["Il medico cura il riccio con un impacco di alghe: il piede di {A} guarisce, ma ora puzza di frittura."],
        male: ["Il medico diagnostica a {A} un grave «mal di voglia di tornare» e consiglia l'isola a vita. Funziona."]
      },
      indigeni: {
        ok: ["Il medico misura la pressione al capo villaggio e la trova perfetta. Il capo, felice, regala a {A} un'amaca.",
          "Nonna del villaggio col mal di schiena: il medico la raddrizza e a {A} arrivano frittelle per un mese."],
        scappa: ["Il villaggio offre al medico una capanna con targa e sala d'attesa. {A} ora deve prendere il numero."],
        ferito: ["Il medico mostra la puntura di {A} come caso di studio: ventotto dita la toccano e diventa un melone."],
        male: ["Il medico certifica che {A} non può viaggiare per mare. Il villaggio timbra il foglio: residenza eterna."]
      } },
    "Capo Scout": { tag: "r",
      malanno: {
        ok: ["Il capo scout fa la fasciatura da manuale col fazzolettone: {A} si sente in un film e guarisce.",
          "«Niente paura!» Il capo scout canta la canzone del cerotto: la febbre di {A} scappa per il ritmo."],
        scappa: ["Il capo scout vede un nodo mai visto su un albero e lo segue lungo la liana. Addio, {A}."],
        ferito: ["Il capo scout prova la barella di bambù con {A} sopra: discesa libera e gomito sbucciato."],
        male: ["Il capo scout annuncia il campo estivo «fino a tutti i distintivi». Sono 400. {A} resta."]
      },
      indigeni: {
        ok: ["Il capo scout saluta il capo villaggio con tre dita e onore: il villaggio adotta il saluto, e {A} mangia.",
          "Gara di fuochi: il capo scout accende con due legnetti e a {A} tocca la prima salsiccia di platano."],
        scappa: ["I ragazzini del villaggio vogliono un reparto scout. Il capo scout parte col fischietto, senza {A}."],
        ferito: ["Il capo scout mostra la tenda perfetta usando {A} come picchetto: a martellate, testa a bernoccolo."],
        male: ["Il capo scout promette sull'onore che {A} aiuterà il villaggio finché c'è una vecchietta da far attraversare."]
      } },
    "Botanica Tropicale": { tag: "",
      malanno: {
        ok: ["La botanica sfrega una foglia rara sulle punture di {A}: il prurito sparisce e il profumo è di torta.",
          "La botanica scopre quale frutto ha tradito la pancia di {A} e trova il rimedio sull'albero accanto."],
        scappa: ["La botanica trova un'orchidea mai vista, le si siede accanto e non si muove più. Saluta {A} senza girarsi."],
        ferito: ["La botanica applica una foglia «miracolosa» sul naso di {A}: non era quella. Ora il naso è a lampadina."],
        male: ["La botanica convince {A} a far crescere un orto. I pomodori vanno seguiti: sono anni e anni d'isola."]
      },
      indigeni: {
        ok: ["La botanica riconosce la pianta della nonna del capo e la chiama col nome latino. {A} mangia al posto d'onore.",
          "Il villaggio ha le palme tristi: la botanica le guarisce in un pomeriggio e a {A} portano un banchetto."],
        scappa: ["Il comitato del verde offre alla botanica la direzione dell'aiuola centrale. Addio {A}, c'è da potare."],
        ferito: ["La botanica porge a {A} il frutto della pace del capo: era un peperoncino. Bocca a lanterna."],
        male: ["La botanica fa piantare a {A} una palma da accudire fino al primo dattero: cent'anni. ¦ Auguri."]
      } },
    "Cuoco di Bordo": { tag: "",
      malanno: {
        ok: ["Il cuoco prepara un brodino di conchiglie e la pancia di {A}, dopo il primo cucchiaio, fa le fusa.",
          "Scottatura? Il cuoco spalma su {A} la sua crema al cetriolo: rinfresca, e si può pure leccare."],
        scappa: ["Il cuoco trova un forno di pietra abbandonato: ci mette il grembiule e si scorda di {A}."],
        ferito: ["Il cuoco cura il raffreddore di {A} col peperoncino. Il naso cola come un rubinetto rotto."],
        male: ["Il cuoco cucina a {A} il piatto della nonna, perfetto. Dopo un piatto così a casa non si torna."]
      },
      indigeni: {
        ok: ["Il cuoco fa assaggiare al capo il risotto di cocco: il capo chiede la ricetta e a {A} l'amaca.",
          "La nonna sfida il cuoco a colpi di salsa: pareggio e doppia porzione per {A}."],
        scappa: ["Il villaggio gli offre la cucina delle feste. Il cuoco prende il mestolo e saluta {A} dalla finestra."],
        ferito: ["Il cuoco porge a {A} da assaggiare la salsa del capo: fuoco vivo. Lingua a ventaglio."],
        male: ["Il cuoco promette al comitato che {A} pelerà le patate dolci. Il mucchio si vede dalle navi."]
      } },
    "Guida della Giungla": { tag: "",
      malanno: {
        ok: ["La guida porta {A} a una pozza fresca che conosce solo lei: il colpo di sole se ne va a nuoto.",
          "La guida tira fuori il riccio con una spina di palma, mentre racconta di un tapiro. {A} non sente niente."],
        scappa: ["La guida dice «torno subito, sento un sentiero nuovo». Lascia a {A} il machete di cartone e sparisce."],
        ferito: ["La guida porta {A} a cercare erbe curative per mezza giungla: niente erbe, due vesciche."],
        male: ["La guida porta {A} a una cascata con amaca e banane. «E per tornare a casa?» «Sei già a casa.»"]
      },
      indigeni: {
        ok: ["La guida parla col capo come con un vicino e ottiene una mappa del villaggio e due pasti per {A}.",
          "Al torneo di orientamento la guida vince a occhi chiusi e {A} alza il premio: una zucca d'oro."],
        scappa: ["Il capo propone alla guida di accompagnare i turisti del villaggio, a stipendio. {A} resta senza mappa."],
        ferito: ["La guida porta {A} al villaggio per una scorciatoia di ortiche: arrivano grattandosi a tempo."],
        male: ["La guida porta {A} a cena per un sentiero segreto. Indietro non si trova più: il dolce lo servono lì da anni."]
      } },
    "Nostromo": { tag: "r",
      malanno: {
        ok: ["Il nostromo urla al mal di testa: «Fuori dalla nave!» Il dolore obbedisce e {A} sta bene.",
          "Il nostromo fa una tazza di tè con le sue mani enormi, delicatissimo. {A} si rimette in piedi."],
        scappa: ["Il nostromo vede un pontile storto, si rimbocca le maniche e non molla più la cima. Addio, {A}."],
        ferito: ["Il nostromo massaggia la schiena di {A} come se issasse l'ancora. Ora cigola."],
        male: ["Il nostromo ordina: «Riposo a terra finché lo dico io.» Non lo dice mai. {A} resta sull'isola."]
      },
      indigeni: {
        ok: ["Gara di voce col capo del villaggio: il nostromo fa cadere tre cocchi e a {A} va il premio.",
          "Il villaggio fatica a tirare su la canoa: il nostromo dà il ritmo, la canoa vola e {A} è a cena."],
        scappa: ["Il capo gli affida la sirena delle feste. Il nostromo dice «agli ordini» e molla {A}."],
        ferito: ["Il nostromo grida «Attenti!» vicino all'orecchio di {A}: fischio nelle orecchie fino a domani."],
        male: ["Il nostromo arruola {A} nella ciurma del villaggio, a vita. Lo urla così forte che nessuno dice di no."]
      } },
    "Esperta di Stelle": { tag: "",
      malanno: {
        ok: ["{A} non dorme per la febbre? L'esperta racconta le costellazioni una a una: russa al Grande Carro.",
          "L'esperta calcola che il sole se ne va tra un'ora, stende un telo e {A} si salva dal colpo di calore."],
        scappa: ["L'esperta vede una stella cadente dietro la collina e va a cercare il pezzo. A {A} resta il telo."],
        ferito: ["L'esperta fa guardare il cielo a {A} per tre ore contro il mal di pancia. Ora c'è il torcicollo."],
        male: ["«Saturno consiglia di restare», dice l'esperta. {A} non ha voglia di contraddire Saturno: isola a vita."]
      },
      indigeni: {
        ok: ["L'esperta promette al capo un'eclissi giovedì. Arriva pure in orario: a {A} tocca il posto d'onore.",
          "La nonna astronoma del villaggio sfida l'esperta: finisce in pareggio e a {A} tocca la torta di stelle."],
        scappa: ["Il villaggio ha un osservatorio di bambù. L'esperta chiede le chiavi e {A} non la rivede più di giorno."],
        ferito: ["Il capo vuole la prova: l'esperta mette {A} a fare la Luna in girotondo. Giramenti fino a domani."],
        male: ["L'esperta legge nelle stelle del capo che {A} porta fortuna. Il capo non lascia partire la fortuna."]
      } },
    "Pilota di Idrovolanti": { tag: "",
      malanno: {
        ok: ["Il pilota racconta a {A} i suoi atterraggi peggiori: tra una risata e l'altra il mal di pancia vola via.",
          "Il pilota porta acqua di fonte in una valigetta di cabina: atterraggio perfetto sulla febbre di {A}."],
        scappa: ["Il pilota sente un motore lontano, fa l'occhiolino a {A} e corre alla spiaggia opposta. Sparito."],
        ferito: ["Il pilota cura il colpo di sole di {A} facendo girare l'amaca come un'elica: passa il sole, arriva la nausea."],
        male: ["Il pilota guarda il cielo, poi il cocktail, poi dice a {A}: «Volo annullato. Tutti. Per sempre.»"]
      },
      indigeni: {
        ok: ["Il pilota piega un aeroplano di palma che atterra nella minestra del capo. Lui applaude e invita {A}.",
          "Il capo ha paura di volare: il pilota lo rassicura con un caffè. Il capo regala a {A} un'amaca."],
        scappa: ["Il villaggio ha un idrovolante rotto da anni. Il pilota lo abbraccia e non pensa più a {A}."],
        ferito: ["Il pilota spiega la virata usando le braccia di {A} come ali: spalla incriccata fino a domani."],
        male: ["Il pilota annuncia al capo che senza idrovolante si sta benissimo e mette {A} nella lista dei residenti."]
      } },
    "Carpentiere Navale": { tag: "",
      malanno: {
        ok: ["Il carpentiere fa a {A} una sdraio su misura con ombrellone: due ore lì e il colpo di sole è archiviato.",
          "Il carpentiere misura il riccio col metro, fa due conti e con una pinzetta di conchiglia libera {A}."],
        scappa: ["Il carpentiere vede una piroga con una crepa: «Ci penso io.» Ci pensa ancora. A {A} restano i trucioli."],
        ferito: ["Il carpentiere fascia la caviglia di {A} con assi e chiodi piccoli. Regge benissimo, non si piega più."],
        male: ["Il carpentiere costruisce per {A} una veranda «mentre guarisci». È così bella che la nave torna a vuoto."]
      },
      indigeni: {
        ok: ["Il tavolo del capo zoppica da vent'anni: il carpentiere lo aggiusta e {A} siede a capotavola.",
          "Il carpentiere scolpisce una capra così vera che quella vera le fa la corte. A {A} va il premio di manghi."],
        scappa: ["Il villaggio vuole rifare il pontile: il carpentiere chiede dove firmare. {A} resta a guardare la sega."],
        ferito: ["Il carpentiere offre una sedia al capo con {A} come prova di collaudo. Crolla: coccige in vacanza."],
        male: ["Il carpentiere promette al villaggio di finire il tetto di tutti. Come aiutante c'è {A}. ¦ Lavori eterni."]
      } },
    "Nuotatrice Olimpionica": { tag: "",
      malanno: {
        ok: ["La nuotatrice porta {A} in acqua fino alla vita e il colpo di sole resta a riva. Bracciate e via.",
          "La nuotatrice fa il massaggio da spogliatoio sui crampi di {A}: tre respiri e si torna in acqua."],
        scappa: ["La nuotatrice vede una boa lontana, dice «torno in 58 secondi» e nuota oltre l'orizzonte, ciao {A}."],
        ferito: ["La nuotatrice fa fare a {A} venti vasche in laguna per il mal di pancia: braccia di gelatina."],
        male: ["La nuotatrice convince {A} ad allenarsi ogni giorno in quella laguna. Con quell'acqua chi torna?"]
      },
      indigeni: {
        ok: ["Gara di nuoto con il villaggio: la nuotatrice lascia vincere il nonno del capo e {A} ha il pranzo.",
          "La nuotatrice insegna ai bambini del villaggio a fare i tuffi. Le mamme riempiono il piatto di {A}."],
        scappa: ["Il villaggio la nomina allenatrice nazionale. La nuotatrice accetta col cuffietto. Addio, {A}."],
        ferito: ["La nuotatrice schizza il capo con un tuffo e l'onda investe {A}: acqua nel naso per tre ore."],
        male: ["La nuotatrice perde col nonno e promette lezioni a vita. {A} porta gli asciugamani: non si parte più."]
      } },
    "Ingegnera Edile": { tag: "",
      malanno: {
        ok: ["L'ingegnera fa i calcoli e scopre che {A} ha preso troppo sole: costruisce una tettoia e il male passa.",
          "Mal di pancia: l'ingegnera apre un canale fino alla sorgente fresca e {A} beve fino a rinascere."],
        scappa: ["L'ingegnera vede il ponte di liane del villaggio, inorridisce e va a rifarlo. {A} non la rivede."],
        ferito: ["L'ingegnera costruisce a {A} un letto a leva per farsi fresco. La leva parte, il naso arriva primo."],
        male: ["Per curare {A} l'ingegnera tira su un centro benessere di bambù. Nessuno vuole più uscirne. Mai."]
      },
      indigeni: {
        ok: ["Il capo mostra la diga delle tartarughe: l'ingegnera la sistema e {A} riceve un posto fisso al buffet.",
          "L'ingegnera presenta il progetto di una sauna di sassi. Il comitato feste applaude, {A} firma l'autografo."],
        scappa: ["Il villaggio le affida il nuovo quartiere sul mare. L'ingegnera dice «un mese» e parte. {A} ci crede."],
        ferito: ["L'ingegnera fa provare a {A} l'altalena nuova del villaggio: volo nel cespuglio e sedere a puntini."],
        male: ["Il piano urbanistico dell'ingegnera mette in piazza una casa per {A}, con tende e chiavi. ¦ Trasloco fatto."]
      } },
    "Apneista": { tag: "",
      malanno: {
        ok: ["L'apneista insegna a {A} a respirare piano: la febbre si annoia e se ne va con un sospiro.",
          "L'apneista torna dal fondo con un'alga fresca in fronte a {A}: odore di sushi, ma la febbre se ne va."],
        scappa: ["L'apneista va giù a vedere un forziere. Risale dall'altra parte dell'isola, senza {A}."],
        ferito: ["L'apneista cura il singhiozzo di {A} con un minuto di apnea: passa il singhiozzo, gira la testa."],
        male: ["L'apneista porta {A} a vedere il corallo. Riemergono solo per dire alla nave di non aspettare."]
      },
      indigeni: {
        ok: ["L'apneista recupera sul fondo la dentiera del nonno del capo: eroe del villaggio, e {A} cena.",
          "Gara di fiato col capo: l'apneista vince per cinque minuti buoni. {A} incassa il premio di manghi."],
        scappa: ["Il villaggio lo nomina pescatore di perle ufficiale. L'apneista sorride, va giù e saluta {A}."],
        ferito: ["L'apneista risale di colpo sotto l'amaca di {A} e la ribalta: capocciata sul cocco."],
        male: ["L'apneista scommette col capo che {A} impara ad andare in apnea. Il corso dura una vita."]
      } },
    "Veterinaria di Animali Esotici": { tag: "",
      malanno: {
        ok: ["La veterinaria cura {A} come un tapiro: acqua, frutta e carezze sulla testa. Funziona benissimo.",
          "Puntura di insetto: la veterinaria riconosce la bestiola, chiede scusa a nome suo e guarisce {A}."],
        scappa: ["La veterinaria vede una tartaruga con la tosse e la accompagna a casa. Non torna più da {A}."],
        ferito: ["La veterinaria mette a {A} il cono di foglie per non grattare la scottatura: collo irritato e naso storto."],
        male: ["La veterinaria mette {A} in quarantena: si esce quando ha visitato ogni animale dell'isola."]
      },
      indigeni: {
        ok: ["La capra del capo zoppica: la veterinaria la guarisce e il villaggio offre a {A} un banchetto.",
          "La veterinaria cura la gola al pappagallo del capo, che a cena strilla «{A} ospite d'onore!»."],
        scappa: ["Il villaggio le offre capanna e ambulatorio per bestie. La veterinaria va, {A} saluta con la manina."],
        ferito: ["La veterinaria fa conoscere a {A} il maialino del capo: il maialino ricambia con un morsetto."],
        male: ["La veterinaria dice al capo che {A} sa mungere. Il capo ha trecento capre: contratto a vita."]
      } },
    "Ex Naufrago": { tag: "",
      malanno: {
        ok: ["L'ex naufrago guarda {A}: «Il sole ti ha cotto. Io l'ho fatto due volte.» Fango fresco e passa.",
          "Con una ciabatta e una conchiglia l'ex naufrago estrae il riccio. «Imparato nel 2009.» {A} cammina."],
        scappa: ["L'ex naufrago vede un'isola più bella all'orizzonte. «Questa è già vista.» E si butta, salutando {A}."],
        ferito: ["L'ex naufrago cura il mal di pancia con la cura del 2011: tre ore a testa in giù. {A} vede il mondo storto."],
        male: ["L'ex naufrago confessa che non è mai voluto tornare. Poi spiega perché, e convince anche {A}. ¦ Addio, casa."]
      },
      indigeni: {
        ok: ["Gli abitanti riconoscono l'ex naufrago: «Ancora qui?» Gli devono un favore e lo girano a {A}: cena gratis.",
          "L'ex naufrago conosce la nonna del capo: un complimento sul suo pesce, e {A} è a tavola."],
        scappa: ["L'ex naufrago si ricorda di avere una ex capanna e una ex fidanzata al villaggio. Ci torna. Ciao {A}."],
        ferito: ["L'ex naufrago mostra a {A} come si entra al villaggio: la porta l'hanno spostata. Craniata."],
        male: ["L'ex naufrago nomina {A} erede: capanna, ciabatta di famiglia e il turno di guardare l'orizzonte."]
      } },
    "Geologa": { tag: "",
      malanno: {
        ok: ["La geologa trova argilla rosa, la spalma sulle punture di {A} e il prurito diventa solo un ricordo.",
          "La geologa dà a {A} un sasso fresco del torrente da tenere sulla fronte: la febbre crolla a valle."],
        scappa: ["La geologa sente il vulcano tossire, si illumina e va a chiedergli come sta. {A} resta a piedi."],
        ferito: ["La geologa mette a {A} un cataplasma di fango vulcanico: il mal di testa passa, resta la maschera."],
        male: ["La geologa scopre che l'isola va verso casa di un dito l'anno. {A} si siede e aspetta l'arrivo."]
      },
      indigeni: {
        ok: ["Il capo cerca da anni l'acqua dolce: la geologa indica un punto, sgorga, e {A} fa un bagno.",
          "La geologa dà un nome al sasso preferito della nonna: la nonna piange e offre a {A} la torta."],
        scappa: ["Il villaggio le chiede di studiare la montagna. La geologa parte con martelletto, niente saluti a {A}."],
        ferito: ["La geologa lancia a {A} un sasso da far vedere al capo: preso al volo, dito a salsiccia."],
        male: ["La geologa dichiara al capo che {A} è un reperto raro e non si può spostare. Il capo è d'accordo."]
      } },
    "Meteorologo": { tag: "",
      malanno: {
        ok: ["Il meteorologo prevede nuvole alle 14 precise, sposta {A} lì sotto e il colpo di sole si arrende.",
          "«Vento fresco tra cinque minuti», dice il meteorologo. Arriva davvero, e il mal di testa di {A} vola via."],
        scappa: ["Il meteorologo vede una nuvola mai vista e la insegue oltre la collina. {A} resta senza previsioni."],
        ferito: ["Il meteorologo dice «niente sole». Sole a picco. La schiena di {A} si mette a strisce da zebra."],
        male: ["Il meteorologo dice a {A}: «Qui sole tutto l'anno, a casa piove». La valigia finisce sotto il letto."]
      },
      indigeni: {
        ok: ["Il meteorologo indovina la pioggia per la festa: il capo gli stringe la mano e a {A} riempiono il piatto.",
          "Il villaggio sta per stendere i panni: il meteorologo urla «no!» e salva il bucato. {A} è ospite d'onore."],
        scappa: ["Il comitato feste lo vuole come annunciatore fisso. Il meteorologo firma e lascia a {A} l'ombrello."],
        ferito: ["Il meteorologo garantisce a {A} zero pioggia alla cerimonia. Diluvio: raffreddore con starnuto doppio."],
        male: ["Il capo offre a {A} il posto di aiutante meteo, a vita. Previsione: sole, qui, con nessuna nave in vista."]
      } },
    "Delfino": { tag: "r",
      malanno: {
        ok: ["Il delfino schizza acqua fresca su {A} a ripetizione finché il colpo di sole si arrende ridendo.",
          "Il delfino arriva col pesce in bocca, lo porge a {A} e fa il salto: tanto allegro che il male passa."],
        scappa: ["Il delfino vede il suo branco, fa tre salti di saluto verso {A} e sparisce nel blu."],
        ferito: ["Il delfino offre a {A} un passaggio sulla pinna, poi frena di colpo: tuffo di faccia, naso blu."],
        male: ["Il delfino porta {A} in una baia segreta con tutti i comfort. Nessuno troverà mai la baia."]
      },
      indigeni: {
        ok: ["Il capo adora i delfini: questo fa la capriola e {A} riceve un posto a tavola e applausi.",
          "Il delfino raccoglie il cappello del nonno caduto in mare. Gran festa, con {A} in prima fila."],
        scappa: ["Il villaggio gli mette una piscina di scogli e una palla. Il delfino ci si trasferisce. Ciao {A}."],
        ferito: ["Il delfino colpisce la palla del torneo con un colpo di coda: finisce dritta sulla pancia di {A}."],
        male: ["Il delfino assume {A} come allenatore di salti. Contratto firmato con la pinna: non si recede."]
      } },
    "Radioamatore": { tag: "",
      malanno: {
        ok: ["Con la febbre {A} non dorme: il radioamatore fa il bollettino del mare in cuffia, e arriva il sonno. ¦ Passo.",
          "Scottatura: il radioamatore becca in radio un medico in pensione, che consiglia il cocco. {A} guarisce."],
        scappa: ["Il radioamatore capta un segnale solo in cima al monte: prende antenna e panino e saluta {A}: «Chiudo.»"],
        ferito: ["Contro il mal di testa il radioamatore batte in Morse sulla fronte di {A}: resta un bozzo a puntini."],
        male: ["Il radioamatore mette {A} in quarantena: si parte solo se la radio risponde. E la radio non risponde mai."]
      },
      indigeni: {
        ok: ["La radio del capo è muta: il radioamatore la ripara, parte la musica e {A} balla con tutto il villaggio.",
          "Al torneo di bocce del villaggio il radioamatore fa la radiocronaca: a {A} tocca il posto in prima fila."],
        scappa: ["Il radioamatore diventa lo speaker del villaggio: ormai {A} lo sente solo dagli altoparlanti."],
        ferito: ["Per farsi bello col capo, il radioamatore tira l'antenna tra due capanne: {A} ci inciampa, botta sul naso."],
        male: ["Il radioamatore annuncia in diretta che {A} resta per sempre. Qui la radio ha sempre ragione."]
      } },
    "Meccanica di Motori Marini": { tag: "",
      malanno: {
        ok: ["La meccanica controlla {A} come un motore: «Sei in riserva.» Acqua, ombra e il colpo di sole se ne va.",
          "Riccio nel piede: la meccanica sfila le spine con le pinze da candele, piano piano, e {A} torna a correre."],
        scappa: ["La meccanica sente tossire un motorino in lontananza, molla le bende di {A} e sparisce dietro il rumore."],
        ferito: ["La meccanica stringe la fasciatura di {A} come un bullone: la caviglia ora è grossa e lucida."],
        male: ["La meccanica smonta la scialuppa per far passare la noia a {A}. Avanzano troppi pezzi: si resta sull'isola."]
      },
      indigeni: {
        ok: ["Il mulino a mano del villaggio è bloccato: la meccanica lo sblocca con un colpo secco. Cena offerta a {A}.",
          "Il capo mostra il fuoribordo di famiglia, muto da anni: lei lo fa partire e {A} fa il giro d'onore in barca."],
        scappa: ["Il capo offre alla meccanica un'officina con l'insegna: lei accetta e a {A} lascia solo uno straccio unto."],
        ferito: ["La meccanica fa provare a {A} il ventilatore del villaggio: la manovella scatta indietro, proprio sul polso."],
        male: ["La meccanica promette al villaggio revisione a tutte le barche, con {A} a reggere la chiave. ¦ Sono 90."]
      } },
    "Infermiera Caposala": { tag: "",
      malanno: {
        ok: ["Scottatura: la caposala stende foglie di banana su {A} a orari precisi. Alle cinque la pelle è nuova.",
          "La caposala sente il mal di pancia di {A} e ordina: «Brodino e niente cocco.» Obbedisce anche la pancia."],
        scappa: ["Al villaggio c'è un'epidemia di singhiozzo: la caposala corre col grembiule e {A} resta senza cure."],
        ferito: ["La caposala fa a {A} una puntura sul sedere con una spina di palma: adesso sedersi è impossibile."],
        male: ["La caposala scrive: «{A} resta sull'isola fino alla visita di controllo.» La visita non arriva mai."]
      },
      indigeni: {
        ok: ["Il capo si è preso una scheggia: la caposala la toglie con voce da reparto. Il capo invita {A} a cena.",
          "Gli abitanti fanno una fila per la pressione: la caposala dà i numeretti e {A} incassa un cesto di frutta."],
        scappa: ["Il villaggio le affida l'ambulatorio con campanello. Lei mette il cartello «torno subito» e non torna da {A}."],
        ferito: ["La caposala mostra al villaggio come si fascia, usando {A}: tutto il rotolo, e le braccia formicolano."],
        male: ["La caposala chiede al capo di tenere d'occhio {A}. Il capo lo fa sul serio: di partire non se ne parla più."]
      } },
    "Contadina di Montagna": { tag: "",
      malanno: {
        ok: ["Contro la febbre la contadina infila fette di patata nei calzini di {A}. La febbre, stupita, scende.",
          "Pancia in subbuglio: la contadina prepara la sua tisana di erbe amare e {A} guarisce per non berne un'altra."],
        scappa: ["La contadina scopre una valle fresca che pare casa sua: saluta {A} col cappello e va a fare formaggi."],
        ferito: ["Per il colpo di sole la contadina versa un secchio d'acqua su {A} e le scappa pure il secchio: bernoccolo."],
        male: ["La contadina dice che per la tosse serve aria buona per tutta la vita. E {A} si sistema sull'isola."]
      },
      indigeni: {
        ok: ["Le capre del villaggio scappano tutte: la contadina le richiama con un fischio e a {A} regalano il latte.",
          "La contadina assaggia il formaggio del capo: «Manca sale.» Ha ragione, e {A} si siede al tavolo degli anziani."],
        scappa: ["Gli abitanti le affidano l'orto comune. La contadina afferra la zappa e, salutato {A}, non la posa più."],
        ferito: ["La contadina sfida il capo a chi porta più legna, caricando pure {A} di fascine: schiena a ponte."],
        male: ["La contadina promette al capo che {A} aiuterà al raccolto. Qui si raccoglie tutto l'anno. ¦ Per la vita."]
      } },
    "Skipper di Regate": { tag: "",
      malanno: {
        ok: ["La skipper monta una vela sopra {A} e la sposta per fare sempre ombra: il mal di testa passa.",
          "Pancia sottosopra: la skipper fa dondolare l'amaca al ritmo giusto e a {A} passa persino il mal di mare."],
        scappa: ["La skipper vede una vela all'orizzonte, sente odore di regata e nuota verso il largo. Ciao, {A}."],
        ferito: ["La skipper grida «Vira!» mentre cura {A}: l'amaca fa il giro completo e resta un bernoccolo."],
        male: ["La skipper vieta a {A} di salpare col raffreddore se c'è vento. Qui il vento non smette mai: si resta."]
      },
      indigeni: {
        ok: ["Il villaggio lancia la regata delle canoe: la skipper vince di un soffio e {A} brinda col succo del vincitore.",
          "Il capo si vanta della sua vela: la skipper la sistema con due nodi e a {A} arriva l'invito alla grigliata."],
        scappa: ["Il capo cerca una timoniera per il campionato tra isole. La skipper salta sulla canoa senza salutare {A}."],
        ferito: ["La skipper mostra al capo una manovra usando {A} come palo della vela: la spalla resta indolenzita."],
        male: ["La skipper scommette che, se perde la regata, {A} lava le canoe. Arriva seconda: sono trecento."]
      } },
    "Alpinista": { tag: "",
      malanno: {
        ok: ["Col colpo di sole, l'alpinista cala {A} con la corda nella grotta fresca: un sonnellino e si risale.",
          "L'alpinista porta giù dalla vetta una foglia umida e la posa sulla puntura di {A}: gonfiore sparito."],
        scappa: ["Una parete mai salita! L'alpinista pianta a metà la cura di {A}, attacca la roccia e non scende più."],
        ferito: ["L'alpinista cura il torcicollo di {A} tirando la testa con una corda: ora guarda di lato come un gabbiano."],
        male: ["L'alpinista porta {A} a prendere aria in cima. Il panorama è tale che non si scende più, neanche per la nave."]
      },
      indigeni: {
        ok: ["Il gatto del capo è sulla palma più alta: l'alpinista lo recupera e a {A} offrono il pranzo migliore.",
          "Torneo di arrampicata al villaggio: l'alpinista tocca il cocco in cima e {A} incassa il premio, una stuoia."],
        scappa: ["Il villaggio vuole una guida per i picnic in montagna. L'alpinista parte in testa alla fila: addio, {A}."],
        ferito: ["Il capo prova la cordata con l'alpinista e tira come un mulo: in mezzo c'è {A}, con le anche che cigolano."],
        male: ["L'alpinista giura al capo che {A} porterà i suoi zaini in ogni scalata. Le cime qui sono quaranta."]
      } },
    "Inventore": { tag: "",
      malanno: {
        ok: ["L'inventore costruisce per la febbre di {A} un ventaglio a pedali fatto di foglie. Funziona, stranamente.",
          "Riccio nel piede: l'inventore monta una leva con un cucchiaio e una molletta. Spina fuori, {A} balla."],
        scappa: ["L'inventore ha un'idea per volare con le noci di cocco e corre a provarla. {A} sente solo il tonfo lontano."],
        ferito: ["La macchina antizanzare dell'inventore le scaccia tutte verso {A}: punture a forma di costellazione."],
        male: ["Contro il mal di mare l'inventore smonta l'unica barca. Niente più nausea, e {A} non parte più."]
      },
      indigeni: {
        ok: ["Il capo ha caldo: l'inventore monta un ventilatore mosso da una capra. Il capo offre la cena a {A}.",
          "L'inventore regala al villaggio uno sbucciacocco a catapulta che centra il secchio. A {A} applausi e frutta."],
        scappa: ["Gli abitanti offrono all'inventore un capanno pieno di conchiglie: lui ci si chiude e {A} bussa invano."],
        ferito: ["L'inventore mostra al capo il solletico-meccanico su {A}: mezz'ora di risate e costole indolenzite."],
        male: ["L'inventore vende al capo un rubinetto di bambù garantito a vita: a ripararlo dovrà restare {A}."]
      } },
    "Erborista": { tag: "",
      malanno: {
        ok: ["L'erborista pesta una radice verde e la spalma sulla scottatura di {A}: rossore via, profumo di menta.",
          "L'erborista annusa tre foglie, sceglie quella per la pancia di {A} e subito torna l'appetito."],
        scappa: ["L'erborista sente profumo di una radice rara oltre il fiume, prende il cestino e saluta {A} di spalle."],
        ferito: ["La tisana calmante dell'erborista era troppo calmante: {A} si addormenta sul riccio. Sedere a spilli."],
        male: ["L'erborista guarisce {A} con un infuso che toglie la voglia di partire. Funziona fin troppo bene."]
      },
      indigeni: {
        ok: ["Il capo ha il singhiozzo da martedì: l'erborista glielo ferma con un rametto. Alla festa c'è posto per {A}.",
          "L'erborista scambia ricette con la nonna del villaggio e porta a {A} una borsa di biscotti alle erbe."],
        scappa: ["Il villaggio le regala l'angolo delle spezie al mercato. L'erborista apre i barattoli e scorda {A}."],
        ferito: ["L'erborista offre al capo la sua tisana, ma prima la fa assaggiare a {A}: lingua verde e starnuti."],
        male: ["L'erborista promette al capo che sarà {A} ad assaggiare tutte le sue pozioni. Contratto senza scadenza."]
      } },
    "Soccorritore in Elicottero": { tag: "",
      malanno: {
        ok: ["Riccio nel piede: il soccorritore fa un recupero da manuale, {A} in spalla fino al ruscello, e via le spine.",
          "Testa in fiamme: il soccorritore mima le pale dell'elicottero per fare aria, e {A} ride fino a riprendersi."],
        scappa: ["Un elicottero passa basso: il soccorritore si aggancia al volo per abitudine e lascia {A} a bocca aperta."],
        ferito: ["Il soccorritore prova il recupero con la liana su {A}: un giro di troppo e la nausea resta fino a sera."],
        male: ["Per un taglietto al dito il soccorritore decide che {A} non si può trasportare. Regolamento: si resta qui."]
      },
      indigeni: {
        ok: ["Il nonno del capo resta incastrato sul tetto: il soccorritore lo cala con la corda e {A} cena gratis.",
          "Arriva la pioggia: il soccorritore mette in salvo il banchetto del capo e a {A} tocca il piatto più pieno."],
        scappa: ["Il villaggio vuole un capo della protezione civile. Il soccorritore si mette il casco e abbandona {A}."],
        ferito: ["Il soccorritore mostra ai bambini un salvataggio usando {A}: tira la corda troppo forte, botta sulla palma."],
        male: ["Il soccorritore fa al capo il piano di emergenza: {A} è la sentinella fissa sulla torre. Turno infinito."]
      } },
    "Speleologa": { tag: "",
      malanno: {
        ok: ["Per il colpo di sole: la speleologa porta {A} in una grotta fresca e al buio. Un pisolino e la testa è nuova.",
          "Spine di riccio nel piede: la speleologa accende la torcia sul casco, vede ogni spina e le sfila tutte a {A}."],
        scappa: ["Cercando muschio per la scottatura di {A}, la speleologa trova un cunicolo mai visto, entra e non esce più."],
        ferito: ["La speleologa porta {A} col mal di pancia in grotta: si batte la testa su una stalattite. Bernoccolo."],
        male: ["La speleologa porta {A} in grotta per la scottatura e perde la strada: quando escono, la nave è già partita."]
      },
      indigeni: {
        ok: ["Il capo ha perso la dentiera in una fessura: la speleologa si cala, la recupera e {A} è ospite d'onore.",
          "Gli abitanti sfidano gli ospiti a nascondino nelle grotte: la speleologa li scova tutti e {A} vince il dolce."],
        scappa: ["Gli abitanti mostrano alla speleologa una grotta con l'eco a sette voci: ci va a vivere e non saluta {A}."],
        ferito: ["La speleologa lega {A} a una corda per la visita guidata col capo: cunicolo stretto, gomiti tutti sbucciati."],
        male: ["La speleologa promette al villaggio di disegnare tutte le grotte, con {A} a reggere la torcia. Sono novecento."]
      } },
    "Guardacoste in Pensione": { tag: "",
      malanno: {
        ok: ["Mal di pancia da cocco: il guardacoste ordina «Riposo a terra!» e prepara un brodino. {A} guarisce.",
          "Testa che bolle: il guardacoste stende la vecchia divisa a tettoia e fa vento col berretto. {A} rinasce."],
        scappa: ["Il guardacoste vede un canotto alla deriva, lascia {A} con la febbre, lo insegue a nuoto e non torna più."],
        ferito: ["Per la scottatura di {A} il guardacoste fa impacchi di alghe gelide: ora c'è pure il raffreddore."],
        male: ["Per il mal di testa il guardacoste vieta a {A} le barche finché non dà il via lui. Il via non arriva mai."]
      },
      indigeni: {
        ok: ["Il guardacoste insegna agli abitanti i nodi marinari: loro legano meglio le amache e a {A} ne regalano una.",
          "La canoa del capo si è incagliata: il guardacoste dirige la manovra col fischietto e il capo sfama {A}."],
        scappa: ["Al villaggio serve un capitano del porto: il guardacoste accetta subito e non saluta nemmeno {A}."],
        ferito: ["Il guardacoste mostra al capo come si lancia il salvagente: l'anello di sughero centra il naso di {A}."],
        male: ["Il guardacoste multa la canoa del capo. Il capo, offeso, ritira tutti i remi: {A} non ha più come partire."]
      } },
    "Chirurga": { tag: "",
      malanno: {
        ok: ["Scheggia nel pollice: la chirurga la toglie con una spina di pesce prima che {A} finisca di strillare.",
          "Indigestione di cocco: la chirurga tasta la pancia, prescrive una passeggiata e {A} torna come prima."],
        scappa: ["La chirurga dice che il raffreddore non si opera, va al villaggio a cercare pazienti veri e lascia lì {A}."],
        ferito: ["La chirurga toglie il riccio dal piede di {A} e benda così tanto che ora si cammina a papera."],
        male: ["Dopo il mal di schiena la chirurga prescrive a {A} «niente viaggi, mai». Firma e timbro di conchiglia."]
      },
      indigeni: {
        ok: ["La nonna del villaggio ha l'unghia incarnita: la chirurga la sistema e {A} riceve un cesto di frittelle.",
          "La rete da pesca del capo è strappata: la chirurga la ricuce a punti perfetti e {A} mangia pesce al banchetto."],
        scappa: ["Il capo dà alla chirurga una capanna-ambulatorio con vista. Lei si trasferisce e molla {A} in sala d'attesa."],
        ferito: ["La chirurga mostra agli abitanti una fasciatura usando {A}: un'ora immobili e il braccio si addormenta."],
        male: ["La chirurga promette al capo che {A} le farà da assistente a vita. Il capo lo scrive sulla pietra."]
      } },
    "Falegname": { tag: "",
      malanno: {
        ok: ["Caviglia storta: il falegname intaglia una stampella su misura e {A} torna a saltellare fino al mare.",
          "Colpo di sole: il falegname pialla quattro tavole, monta un ombrellone di legno e {A} si rimette in piedi."],
        scappa: ["Mentre {A} ha il mal di pancia, il falegname fiuta un tronco di legno pregiato e se ne va col tronco."],
        ferito: ["Contro il mal di schiena il falegname fa a {A} un letto di assi durissime: ora duole anche il sedere."],
        male: ["Per la febbre il falegname costruisce a {A} una villetta con veranda. È così comoda che addio navi."]
      },
      indigeni: {
        ok: ["Il tavolo del villaggio zoppica da anni: il falegname ci mette una zeppa e a {A} spetta il capotavola.",
          "Il falegname intaglia una trottola per i bambini del villaggio: i genitori portano a {A} pesce e frutta."],
        scappa: ["Gli abitanti mostrano al falegname la loro segheria a pedali. Lui chiede di restare e lascia {A} coi trucioli."],
        ferito: ["Il falegname fa provare al capo la sedia nuova. Prima la prova {A}: crolla, e il fondoschiena si ammacca."],
        male: ["Il falegname incolla la sedia del capo e dice a {A} di tenerla ferma finché asciuga. La colla ci mette anni."]
      } },
    "Vigile del Fuoco": { tag: "r",
      malanno: {
        ok: ["Scottatura da sole: il vigile del fuoco innaffia {A} con una canna di bambù finché il rossore se ne va.",
          "Febbre alta: il vigile del fuoco si carica {A} in spalla fino al ruscello fresco, e la febbre scende."],
        scappa: ["Mentre {A} ha il mal di pancia, il vigile vede fumo dietro la collina, urla «Arrivo!» e non torna."],
        ferito: ["Il vigile del fuoco spegne il mal di testa: secchiata a tutta forza e nell'orecchio di {A} resta il mare."],
        male: ["Il vigile giura che con la tosse {A} non può viaggiare e sbarra il sentiero della spiaggia col nastro."]
      },
      indigeni: {
        ok: ["Il pentolino del capo va a fuoco: il vigile lo copre con una foglia bagnata e a {A} offrono il bis.",
          "Il gattino del villaggio è sul tetto di paglia: il vigile lo tira giù e {A} si becca metà degli applausi."],
        scappa: ["Il villaggio gli regala un elmo di cocco e un campanone. Il vigile fonda la caserma e saluta {A} suonando."],
        ferito: ["Il vigile insegna al capo a scendere dal palo in fretta, con {A} come allievo: mani tutte scorticate."],
        male: ["Il vigile proibisce ogni fiamma, anche il falò dei segnali di {A}. La nave passa al buio e tira dritto."]
      } },
    "Elettricista": { tag: "",
      malanno: {
        ok: ["Pancia sottosopra: l'elettricista misura {A} col tester, sentenzia «cocco in eccesso» e la dieta funziona.",
          "Piede pieno di spine: l'elettricista usa le sue pinzette isolate e a {A} non resta nemmeno una spina."],
        scappa: ["L'elettricista vede un lampo, vuole metterlo in un barattolo e gli corre dietro, lasciando {A} con l'impacco."],
        ferito: ["Per il colpo di sole l'elettricista lega a {A} un ventilatore a manovella sulla testa: capelli annodati."],
        male: ["L'elettricista lega {A} al letto col nastro isolante, contro la febbre. Il nastro non viene più via."]
      },
      indigeni: {
        ok: ["Il capo ha un vecchio carillon muto: l'elettricista riattacca un filo e {A} apre le danze col capo.",
          "Gli abitanti vogliono luce alla festa: l'elettricista mette le lucciole nei barattoli e {A} ha un premio."],
        scappa: ["Gli abitanti hanno una ruota ad acqua da collegare. L'elettricista si illumina e molla {A} senza un ciao."],
        ferito: ["L'elettricista mostra al villaggio la scossa dell'anguilla usando {A}: capelli dritti per tutto il pranzo."],
        male: ["L'elettricista promette al capo la corrente entro il mese e lascia {A} in pegno. Di corrente non ce n'è."]
      } },
    "Cartografa": { tag: "",
      malanno: {
        ok: ["Pancia sottosopra: la cartografa segue la mappa fino alla menta, fa una tisana e {A} guarisce.",
          "Testa che bolle: la cartografa porta {A} nell'unico punto dell'isola con ombra e venticello. Passa tutto."],
        scappa: ["La cartografa scopre che all'isola manca un pezzo sulla mappa: lascia la tisana di {A} e va a disegnarlo."],
        ferito: ["Cercando l'aloe per la scottatura, la cartografa porta {A} tra le ortiche: ora prude anche dietro."],
        male: ["La cartografa porta {A} dal guaritore tenendo la mappa al contrario: finiscono in una valle senza mare."]
      },
      indigeni: {
        ok: ["La cartografa disegna la prima mappa del villaggio con le case di tutti: a {A} regalano un pranzo.",
          "Due famiglie litigano per un confine: la cartografa misura a passi, fa pace e {A} assaggia due torte."],
        scappa: ["Il capo le chiede la mappa di tutto l'arcipelago. La cartografa sale in canoa con le matite, senza {A}."],
        ferito: ["La cartografa porta {A} e il capo a vedere il panorama per la scorciatoia: rovi fino alle ginocchia."],
        male: ["La cartografa cancella l'isola dalle mappe per far contento il capo. Nessuna nave verrà a cercare {A}."]
      } },
    "Cane da Salvataggio": { tag: "r",
      malanno: {
        ok: ["Con la febbre {A} trema: il cane si sdraia accanto come una coperta calda e al mattino è tutto passato.",
          "Testa che bolle: il cane corre al mare, torna fradicio e si scrolla addosso a {A}. Fresco e guarito."],
        scappa: ["Mentre {A} ha il mal di pancia, il cane sente fischiare un pastore del villaggio e va con le sue pecore."],
        ferito: ["Il cane cura il riccio nel piede di {A} a leccate, poi tira la gamba per gioco: ginocchio slogato."],
        male: ["Il cane decide che con quella tosse non si parte: a ogni tentativo riporta {A} a riva per il colletto."]
      },
      indigeni: {
        ok: ["Il nipotino del capo ha perso una ciabatta: il cane la fiuta e la famiglia offre la merenda a {A}.",
          "Il cane fa capriole davanti al capo: il capo ride fino alle lacrime e offre a {A} l'arrosto di pesce."],
        scappa: ["Il capo offre un divano, una ciotola e una cagnolina. Il cane ci pensa un attimo e saluta {A} con la coda."],
        ferito: ["Il cane crede che {A} al ballo del villaggio sia in pericolo e tira via per la manica: lividi sul braccio."],
        male: ["Il cane sotterra la pergamena del capo col permesso di partenza. Il capo non la riscrive: {A} resta."]
      } },
    "Fabbro": { tag: "",
      malanno: {
        ok: ["Spina di riccio nel tallone: il fabbro forgia pinze sottilissime sul falò e libera il piede di {A}.",
          "Colpo di sole: il fabbro batte una latta, ne fa un cappello a tesa larga e la testa di {A} si raffredda."],
        scappa: ["Il fabbro lascia {A} col mal di pancia: ha trovato un'ancora arrugginita e la trascina via felice."],
        ferito: ["Contro il mal di schiena il fabbro dà a {A} una pacca da fabbro: ora fa male pure la spalla."],
        male: ["Per la febbre il fabbro fa a {A} un letto in ferro battuto con le molle. Comodissimo: addio voglia di partire."]
      },
      indigeni: {
        ok: ["La pentola grande del villaggio è bucata: il fabbro la rattoppa e la prima zuppa tocca a {A}.",
          "Gli abitanti portano ami storti: il fabbro li raddrizza uno a uno e {A} guadagna una grigliata di pesce."],
        scappa: ["Il capo mostra al fabbro un relitto pieno di ferro. Il fabbro ci pianta la forgia e saluta {A} col martello."],
        ferito: ["Il fabbro mostra al capo come si raffredda il ferro rovente: la nuvola di vapore arrossa la faccia di {A}."],
        male: ["Il fabbro incatena la canoa del capo per provare la catena nuova e perde la chiave. Il capo trattiene {A}."]
      } },
    "Campionessa di Canottaggio": { tag: "",
      malanno: {
        ok: ["Febbre alta: la canottiera rema con {A} fino alla baia fresca, e tra brezza e spruzzi la febbre passa.",
          "Mal di schiena: la canottiera fa fare a {A} venti vogate a secco, lente, e la schiena si sblocca."],
        scappa: ["La canottiera sente che il villaggio si allena per la gara: molla la borsa del ghiaccio di {A} e va."],
        ferito: ["La canottiera cura il mal di pancia di {A} con «un giro leggero»: tre ore di remi, vesciche alle mani."],
        male: ["La canottiera dice che col raffreddore {A} non deve avvicinarsi all'acqua. Niente barche: non si parte più."]
      },
      indigeni: {
        ok: ["Gli abitanti organizzano la gara di canoe: la canottiera vince di tre lunghezze e {A} alza la coppa di cocco.",
          "La canoa del postino è in ritardo: la canottiera la traina al molo e a {A} arriva un invito a cena."],
        scappa: ["Il capo offre alla canottiera il ruolo di allenatrice. Lei soffia nel fischietto e lascia {A} sul molo."],
        ferito: ["La canottiera fa provare a {A} la canoa del capo: un colpo di remo e il bernoccolo è servito."],
        male: ["La canottiera batte il capo di due minuti. Offeso, lui ritira le canoe: {A} non ha più come andarsene."]
      } },
    "Boscaiola": { tag: "",
      malanno: {
        ok: ["Scottatura: la boscaiola pianta tre foglie giganti attorno a {A} e l'ombra fa guarire la pelle.",
          "Raffreddore: la boscaiola accende un bel fuoco con la sua legna e prepara un brodo. {A} smette di starnutire."],
        scappa: ["La boscaiola sente crollare un albero lontano: prende l'ascia, va a vedere e {A} resta con la borsa fredda."],
        ferito: ["Per il colpo di sole la boscaiola fa ombra a {A} con una palma intera: un cocco cade sul ginocchio."],
        male: ["La boscaiola cura la tosse di {A} con una capanna nel bosco, così fitto che dal mare nessuno la vede."]
      },
      indigeni: {
        ok: ["Il capo ha finito la legna per la festa: la boscaiola ne spacca una catasta e {A} mangia in prima fila.",
          "Torneo di tronchi al villaggio: la boscaiola batte tutti e il premio, un prosciutto di cocco, va a {A}."],
        scappa: ["Gli abitanti le affidano il bosco sacro. La boscaiola abbraccia un tronco e dimentica {A} sulla spiaggia."],
        ferito: ["La boscaiola mostra al capo il lancio del ceppo: atterra sul piede di {A}, che ora zoppica."],
        male: ["La boscaiola taglia per sbaglio l'albero preferito del capo. In cambio {A} resta finché ricresce."]
      } },
    "Dentista": { tag: "",
      malanno: {
        ok: ["Mal di denti: il dentista toglie un semino incastrato e {A} torna a masticare cocco come prima.",
          "Febbre: il dentista racconta a {A} tutti i suoi congressi. Sonno di dodici ore, e la febbre è passata."],
        scappa: ["Il dentista guarda la scottatura di {A}, dice «non è in bocca» e va a cercare denti al villaggio."],
        ferito: ["Col riccio nel piede, {A} viene fatto sdraiare dal dentista «e apra bene»: resta la mascella bloccata."],
        male: ["Il dentista fissa a {A} il controllo del mal di denti tra sei mesi, qui. E di controllo in controllo si resta."]
      },
      indigeni: {
        ok: ["Il capo ha un dente che balla: il dentista lo leva con un filo di liana e a {A} regalano il banchetto.",
          "Il dentista insegna ai bambini a usare il bastoncino per i denti: le mamme ringraziano {A} con un dolce."],
        scappa: ["Il villaggio mastica canna da zucchero tutto il giorno. Il dentista vede l'affare e apre studio senza {A}."],
        ferito: ["Il dentista mostra al capo la pulizia su {A} con sabbia fine: gengive in fiamme fino a domani."],
        male: ["Il dentista cava al capo il dente sbagliato. Il capo sequestra le canoe e anche {A} resta a terra."]
      } },
    "Farmacista": { tag: "",
      malanno: {
        ok: ["Mal di pancia: il farmacista trova nel taschino l'ultima bustina di fermenti e {A} torna come nuovo.",
          "Zanzare: il farmacista pesta foglie in un guscio di cocco, spalma la pomata e {A} smette di grattarsi."],
        scappa: ["Mentre {A} ha la febbre, il farmacista mette il cartello «torno alle tre» e va a cercare erbe. Non torna."],
        ferito: ["Contro la scottatura il farmacista dà a {A} uno sciroppo alle erbe: ora c'è anche il singhiozzo."],
        male: ["Il farmacista legge sul foglietto del mal di testa «evitare le navi» e proibisce a {A} di partire. Per sempre."]
      },
      indigeni: {
        ok: ["La nonna del villaggio ha il mal di testa: il farmacista le misura una tisana e {A} riceve frittelle calde.",
          "Il capo ha il prurito da tre lune: il farmacista lo calma con l'aloe e a corte c'è posto per {A}."],
        scappa: ["Il villaggio gli lascia una capanna piena di barattoli da etichettare. Il farmacista ci sparisce senza {A}."],
        ferito: ["Il farmacista prova sul braccio di {A} la crema da regalare al capo: viene fuori un'eruzione a pois."],
        male: ["La pozione del farmacista fa cadere i capelli al capo: finché non ricrescono, {A} non può partire."]
      } },
    "Istruttrice di Sopravvivenza": { tag: "",
      malanno: {
        ok: ["Pancia sottosopra: l'istruttrice fa bere a {A} acqua di cocco filtrata nella maglietta. Funziona subito.",
          "Scottatura: l'istruttrice impasta fango fresco, ci ricopre {A} come una torta e la pelle ringrazia."],
        scappa: ["L'istruttrice lascia {A} con la febbre «così impari ad arrangiarti» e va a vivere da sola nella giungla."],
        ferito: ["L'istruttrice cura il riccio nel piede di {A} col metodo estremo: acqua bollente. Ora il piede è lesso."],
        male: ["Per la tosse l'istruttrice iscrive {A} a un corso di dieci anni. Lezione uno: «Di qui non si parte»."]
      },
      indigeni: {
        ok: ["Il capo sfida l'istruttrice ad accendere il fuoco: pareggio con risate, e {A} mangia con loro.",
          "Gli abitanti chiedono di riconoscere le bacche buone: l'istruttrice ne indovina venti e {A} fa merenda."],
        scappa: ["Gli abitanti sanno tutto meglio di lei. L'istruttrice si iscrive alla loro scuola e saluta {A} col quaderno."],
        ferito: ["L'istruttrice mostra al villaggio la trappola a cappio: scatta e appende {A} per una caviglia."],
        male: ["L'istruttrice giura al capo che a {A} bastano le bacche. Il capo decide che la canoa per casa non serve più."]
      } },
    "Ranger del Parco": { tag: "",
      malanno: {
        ok: ["Punture: il ranger riconosce l'insetto, indica la foglia giusta e il prurito di {A} sparisce in un attimo.",
          "Per il colpo di sole: il ranger ferma {A} sotto il suo ombrello naturale, un baobab, con borraccia e riposo."],
        scappa: ["Il ranger molla il mal di pancia di {A}: ha sentito un uccello rarissimo e lo segue col binocolo."],
        ferito: ["Il ranger cura la scottatura di {A} col divieto di toccare l'erba. Cade sul sentiero e si sbuccia."],
        male: ["Il ranger dichiara {A}, col suo raffreddore, specie protetta. Da un'area protetta non si porta via niente."]
      },
      indigeni: {
        ok: ["Un tucano ruba il cappello al capo: il ranger lo convince con una banana e a pranzo c'è un posto per {A}.",
          "Gli abitanti litigano con un pellicano sul molo: il ranger lo sposta con garbo e {A} riceve il pesce migliore."],
        scappa: ["Il villaggio gli dà la foresta intera e un fischietto. Il ranger firma e sparisce tra gli alberi, senza {A}."],
        ferito: ["Il ranger mostra al capo come calmare un pappagallo, sul dito di {A}: beccata e cerotto."],
        male: ["Il ranger multa il capo per la fiaccola nel bosco. Il capo blocca il porto e {A} non ha più un traghetto."]
      } },
    "Animatore del Villaggio Turistico": { tag: "r",
      malanno: {
        ok: ["{A} ha il mal di pancia e l'animatore propone il ballo del cocco: a furia di saltare, passa.",
          "L'animatore fa il karaoke di una ninna nanna con megafono di bambù: {A} dorme e si sveglia in forma."],
        scappa: ["Sente tamburi dall'altra parte dell'isola: «Festa!» E l'animatore parte di corsa, salutando {A} col megafono."],
        ferito: ["L'animatore cura la scottatura di {A} con l'acquagym: si brucia anche la parte che si era salvata."],
        male: ["L'animatore iscrive {A} a «Vacanza Infinita»: acquagym alle nove, per tutta la vita."]
      },
      indigeni: {
        ok: ["L'animatore trasforma l'ispezione del capo in un gioco aperitivo. Il capo ride e {A} ottiene l'amaca vip.",
          "Torneo di tiro al cocco: l'animatore urla così bene che la squadra di {A} vince per incoraggiamento."],
        scappa: ["Il villaggio ha un comitato feste senza presentatore: l'animatore salta sul palco. Addio, {A}."],
        ferito: ["L'animatore tira {A} nel trenino col villaggio intero. Il trenino fa una curva secca: caviglia storta."],
        male: ["L'animatore annuncia che {A} è il premio della lotteria del villaggio. La nonna vince. Si resta."]
      } },
    "Bagnino": { tag: "r",
      malanno: {
        ok: ["Il bagnino fischia al colpo di sole, apre l'ombrellone rosso su {A} e il malanno esce dall'acqua.",
          "Il bagnino fa correre {A} al rallentatore fino all'ombra: entrata scenica, febbre sconfitta."],
        scappa: ["Il bagnino vede qualcuno che saluta dall'isola di fronte e si butta. {A} resta sull'asciugamano."],
        ferito: ["Il bagnino fa la manovra di soccorso sul crampo di {A} tirando troppo: gamba più lunga di un dito."],
        male: ["Il bagnino mette a {A} il divieto di balneazione a vita. Senza bagno non si raggiunge la nave."]
      },
      indigeni: {
        ok: ["Il bagnino fa la gara di petto in fuori col capo: pareggio e rispetto, e {A} ha la cena.",
          "Il bagnino salva il pentolino della nonna portato via dall'onda. La nonna paga {A} in polpette."],
        scappa: ["Il villaggio vuole un bagnino in spiaggia: stipendio in cocco. Accetta e non guarda più {A}."],
        ferito: ["Il bagnino lancia il salvagente al capo e prende {A} in pieno: ciambella sull'occhio."],
        male: ["Il bagnino promette al villaggio che {A} farà il secondo turno di torretta. Il cambio non è mai nato."]
      } },
    "Cameriere di Crociera": { tag: "",
      malanno: {
        ok: ["Il cameriere porta un cocco su una foglia: «Il suo rimedio, con cannuccia.» {A} guarisce in prima classe.",
          "Il cameriere sventaglia {A} con due foglie di banano senza mai smettere: la febbre si arrende per noia."],
        scappa: ["Il cameriere sente la campanella del pranzo al villaggio, chiede scusa a {A} e va a servire al tavolo 12."],
        ferito: ["Il cameriere porta la medicina correndo col vassoio: inciampa e {A} ha un bernoccolo a cocco."],
        male: ["Il cameriere serve a {A} il menù «soggiorno per sempre». Il conto non arriva mai e la partenza neppure."]
      },
      indigeni: {
        ok: ["Il cameriere serve il capo villaggio con tale classe che il capo chiede il bis e invita {A} al banchetto.",
          "La nonna del villaggio vuole il tè alle cinque: il cameriere c'è. {A} riceve la mancia in banane."],
        scappa: ["Il ristorante del villaggio cerca un maître: il cameriere si sistema il papillon e lascia {A} a tavola."],
        ferito: ["Il cameriere versa la zuppa bollente del capo vicino al piede di {A}: un'isoletta rossa sull'alluce."],
        male: ["Il cameriere dice al capo che {A} mangia sempre lì. Il villaggio apparecchia un posto a vita."]
      } },
    "Maestro di Ballo": { tag: "",
      malanno: {
        ok: ["Il maestro di ballo fa fare a {A} un valzer lentissimo: la pancia si assesta al terzo giro.",
          "Il maestro di ballo massaggia la caviglia di {A} a ritmo di tango: olé, si cammina."],
        scappa: ["Il maestro sente la musica del villaggio, mette le mani a coppa e si allontana danzando da {A}."],
        ferito: ["Il maestro di ballo cura il mal di schiena con un casqué. {A} rimane nel casqué."],
        male: ["Il maestro di ballo dice che {A} parte solo dopo il passo base. Sono due piedi sinistri. ¦ Mai."]
      },
      indigeni: {
        ok: ["Il maestro invita a ballare la nonna del capo: lei arrossisce e {A} riceve il piatto doppio.",
          "Alla festa il maestro inventa il ballo del tacchino: tutto il villaggio lo copia, e {A} è la stella."],
        scappa: ["Il villaggio lo nomina maestro delle feste di luna piena. Lui fa l'inchino, {A} non lo rivede."],
        ferito: ["Il maestro di ballo fa volteggiare {A} davanti al capo: volteggio largo, atterraggio nei cactus."],
        male: ["Il maestro di ballo mette {A} in coppia con la zia del capo. La zia non ha più mollato la presa."]
      } },
    "Mago da Crociera": { tag: "",
      malanno: {
        ok: ["Il mago fa sparire il riccio dal piede di {A} distraendo con una moneta di conchiglia. Magia vera: pinzette.",
          "«Guarda qui!» Il mago tira fuori menta dall'orecchio, ne fa una tisana e il mal di pancia di {A} sparisce."],
        scappa: ["Il mago prova il numero «me ne vado» e stavolta riesce. A {A} resta il cappello, vuoto."],
        ferito: ["Il mago avvolge {A} in una foglia gigante per il numero dell'uomo sparito: esce col collo storto."],
        male: ["Il mago fa sparire la nostalgia di casa di {A}. Il trucco riesce troppo bene: «Casa? Quale casa?»"]
      },
      indigeni: {
        ok: ["Il mago trova un uovo dietro l'orecchio del capo. Il capo lo cucina e invita {A} a colazione.",
          "La nonna del villaggio svela ogni trucco del mago e lui resta muto. {A} ride tanto che vince le frittelle."],
        scappa: ["Il villaggio ha una sala spettacoli e nessun mago. Lui si inchina e lascia {A} col mazzo di carte."],
        ferito: ["Il mago chiede un volontario per il coniglio nel cappello: esce un tacchino. Naso di {A} beccato."],
        male: ["Il mago fa sparire la barca venuta per {A}. La seconda parte del trucco non l'ha mai imparata."]
      } },
    "Suora in Vacanza": { tag: "",
      malanno: {
        ok: ["La suora prega un attimo, poi tira fuori il termometro e una tisana vera. {A} guarisce subito.",
          "La suora ha cerotti per tutto il convento nella borsa: incerotta {A} con ordine e il male passa."],
        scappa: ["La suora vede il villaggio senza catechismo, si sistema il velo e va. A {A} lascia un santino."],
        ferito: ["La suora cura il mal di gola di {A} con un rosario in ginocchio sui ciottoli: ginocchia a polpette."],
        male: ["La suora fa voto: {A} resta sull'isola finché lei finisce il rosario. Lo ricomincia sempre."]
      },
      indigeni: {
        ok: ["La suora gioca a calcio coi ragazzini del villaggio e fa tre gol di ginocchio. A {A} offrono il gelato.",
          "La suora insegna al capo a fare la crostata. Il capo piange e a {A} tocca la fetta grande."],
        scappa: ["Il villaggio le chiede di fondare un coro. La suora va in prima fila e non torna più da {A}."],
        ferito: ["La suora dà a {A} la campana del villaggio da suonare: la corda tira su, braccio allungato."],
        male: ["La suora promette al capo che {A} curerà l'orto per sempre. Una promessa di suora non si discute."]
      } },
    "Cane di Bordo": { tag: "r",
      malanno: {
        ok: ["Il cane lecca la fronte di {A} fino alla guarigione e poi ringhia al sole.",
          "Il cane scava una buca fresca all'ombra e la regala a {A}: tre ore là dentro e sparisce il male."],
        scappa: ["Il cane fiuta una grigliata dall'altra parte dell'isola e corre. {A} rimane con il guinzaglio."],
        ferito: ["Il cane porta a {A} il rimedio suo: un pesce di tre giorni. Ora c'è anche la nausea."],
        male: ["Il cane seppellisce le scarpe di {A} e non ricorda dove. Si scava, spunta un orto, e chi lo molla più?"]
      },
      indigeni: {
        ok: ["Il cane fa la «zampa» al capo, che non l'aveva mai vista. A {A} arrivano due costine.",
          "Il cane ritrova la pantofola persa dalla nonna del capo: festa grande, e {A} fa il pieno."],
        scappa: ["I bambini del villaggio lo coccolano in quattordici. Il cane trasloca e abbaia a {A} come a un estraneo."],
        ferito: ["Il cane ruba il cosciotto del capo e scappa tra le gambe di {A}: capitombolo davanti a tutti."],
        male: ["Il cane fa la pipì sulla statua del villaggio. Per pagare il danno, {A} lucida la statua a vita."]
      } },
    "Parrucchiera": { tag: "",
      malanno: {
        ok: ["La parrucchiera fa a {A} un impacco fresco di aloe in testa e sparisce il colpo di sole, con piega.",
          "La parrucchiera racconta i pettegolezzi dell'isola: {A} ride tanto che il mal di pancia se ne va."],
        scappa: ["La parrucchiera trova al villaggio venti teste senza taglio. Saluta {A} con le forbici in alto."],
        ferito: ["La parrucchiera cura le punture di {A} con la lacca. Adesso prude in posa e non si spettina."],
        male: ["La parrucchiera mette in posa i capelli di {A}: «Venti minuti». È passata la nave, poi un anno."]
      },
      indigeni: {
        ok: ["La parrucchiera fa al capo una cresta col cocco: è la sua serata. {A} balla accanto a lui.",
          "La nonna del villaggio voleva la permanente da anni: la ottiene e {A} riceve la sua torta segreta."],
        scappa: ["Il villaggio le regala una capanna con specchio. La parrucchiera apre il salone e non riceve {A}."],
        ferito: ["La parrucchiera usa {A} per mostrare al capo il taglio a scodella: orecchio pizzicato, rosso come un pomodoro."],
        male: ["La parrucchiera iscrive la testa di {A} al catalogo del villaggio. Una piega a settimana, a vita."]
      } },
    "Cantante da Pianobar": { tag: "r",
      malanno: {
        ok: ["Il cantante dedica un lento a {A}, piano piano, e il mal di testa si addormenta.",
          "Il cantante improvvisa un concerto: la febbre di {A} scappa al primo acuto per paura del bis."],
        scappa: ["Il cantante sente un applauso lontano e lo insegue col microfono di bambù. Addio {A}."],
        ferito: ["Il cantante fa un acuto vicino all'orecchio di {A} per scacciare il singhiozzo: orecchio che ronza."],
        male: ["Il cantante compone per {A} la canzone «Resta qui». La canta tanto che alla fine funziona."]
      },
      indigeni: {
        ok: ["Il cantante fa «Sapore di mare» e il capo conosce le parole. Coro e cena offerta a {A}.",
          "La nonna del villaggio chiede una dedica: il cantante la fa arrossire, e {A} ha le frittelle."],
        scappa: ["Il villaggio offre al cantante il palco del sabato. Lui resta lì e {A} scappa dopo il primo bis."],
        ferito: ["Il cantante invita {A} a fare il coro davanti al capo: voce finita e gola di carta vetrata."],
        male: ["Il cantante firma per una tournée sull'isola e mette {A} come tecnico del suono. A vita."]
      } },
    "Personal Trainer": { tag: "",
      malanno: {
        ok: ["Il trainer dice: «La febbre si suda!» Una corsetta col passo leggero e {A} torna in forma.",
          "Il trainer massaggia il polpaccio crampato di {A} contando fino a dieci. Al dieci è tutto finito."],
        scappa: ["Il trainer vede il capo villaggio con la pancetta: missione. Parte col fischietto e lascia {A} in pace."],
        ferito: ["Il trainer cura il mal di pancia di {A} con cento addominali. Ora la pancia fa male e pure ride."],
        male: ["Il trainer dice a {A}: «Si parte quando fai una trazione». La prima è prevista tra trent'anni."]
      },
      indigeni: {
        ok: ["Il trainer sfida il nonno del villaggio a flessioni: perde con onore e il nonno invita {A} a pranzo.",
          "Torneo dei tronchi: il trainer urla «forza!» e la squadra di {A} solleva il premio, un maialino di pietra."],
        scappa: ["Il villaggio vuole una palestra di sassi: il trainer corre a scegliere i pesi e molla {A} sul divano."],
        ferito: ["Il trainer fa fare a {A} la danza del capo a squat. Cosce in legno e scale vietate."],
        male: ["Il trainer iscrive {A} alla maratona del villaggio, che non ha traguardo. La nave aspetta un po', poi va."]
      } },
    "Hostess": { tag: "",
      malanno: {
        ok: ["L'hostess fa la dimostrazione di sicurezza con le mani e {A} ride: mal di pancia in uscita.",
          "L'hostess porta a {A} un bicchiere d'acqua di fonte con un fazzoletto caldo: servizio e guarigione."],
        scappa: ["L'hostess sente chiamare il volo per il villaggio, indica le uscite, ne usa una e non torna da {A}."],
        ferito: ["L'hostess allaccia {A} all'amaca come al sedile, troppo stretto: segno della cintura sulla pancia."],
        male: ["L'hostess annuncia a {A}: «Siamo in ritardo di circa per sempre.» Si resta, con l'aperitivo."]
      },
      indigeni: {
        ok: ["L'hostess accoglie il capo come in prima classe: sorriso, posto finestrino, e a {A} l'amaca.",
          "La nonna del villaggio brontola sul servizio e l'hostess la calma. {A} si gode il dolce."],
        scappa: ["Il villaggio le affida l'accoglienza turisti. L'hostess mette il foulard e saluta {A} dal banco."],
        ferito: ["L'hostess passa col carrello delle banane del capo e sbatte contro {A}: gomito fulminato."],
        male: ["L'hostess registra {A} sul modulo del villaggio come passeggero in transito eterno."]
      } },
    "Scimmia Cappuccina": { tag: "r",
      malanno: {
        ok: ["La scimmia cerca pidocchi inesistenti sulla testa di {A} con tanto amore che il mal di testa passa.",
          "La scimmia ruba un cocco freddo e lo posa sulla fronte di {A}: febbre finita, cocco finito, tutto bene."],
        scappa: ["La scimmia vede un cugino su una palma e se ne va. A {A} lascia un nocciolo per ricordo."],
        ferito: ["La scimmia toglie il riccio dal piede di {A} a morsetti. Via il riccio, restano i morsetti."],
        male: ["La scimmia nasconde il biglietto del ritorno di {A} in un tronco. Poi lo dimentica. Isola a vita."]
      },
      indigeni: {
        ok: ["La scimmia fa il saluto perfetto al capo, inchino e tutto. Il capo ride e {A} ha una cena.",
          "Il capo perde il cappello: la scimmia lo riporta. Grande festa e {A} siede sul trono per un'ora."],
        scappa: ["La scimmia trova lavoro al bar del villaggio e a {A} non fa nemmeno lo sconto."],
        ferito: ["La scimmia tira le trecce della nonna del capo: la ciabatta della nonna sbaglia mira e arriva a {A}."],
        male: ["La scimmia firma il regolamento del villaggio con la zampa a nome di {A}: residenza eterna."]
      } },
    "Pizzaiolo": { tag: "",
      malanno: {
        ok: ["Il pizzaiolo mette sulla fronte di {A} un impasto fresco: la febbre lievita e se ne va.",
          "Il pizzaiolo fa per {A} una margherita di cocco e basilico selvatico: un morso e si sta bene."],
        scappa: ["Il pizzaiolo trova un forno di pietra che non si spegne mai. Ciao {A}, l'impasto chiama."],
        ferito: ["Il pizzaiolo lancia il disco di pasta per tirare su il morale: atterra in faccia a {A}."],
        male: ["Il pizzaiolo sforna la pizza della vita per {A}. Con una pizza così a casa non ha senso tornare."]
      },
      indigeni: {
        ok: ["Il capo non ha mai visto una pizza: il pizzaiolo gliela fa e a {A} regalano una capanna.",
          "La nonna sfida il pizzaiolo a fare la pasta: lui vince di un punto e {A} mangia per due."],
        scappa: ["Il villaggio apre la sua prima pizzeria: il pizzaiolo ci va e a {A} lascia la mezza margherita."],
        ferito: ["Il pizzaiolo passa a {A} la pala del forno, bollente dalla parte sbagliata: palmo a focaccia."],
        male: ["Il pizzaiolo assume {A} come fattorino in canoa. Consegne ogni sera, da qui all'eternità."]
      } },
    "Maestra d'Asilo": { tag: "",
      malanno: {
        ok: ["La maestra dà un bacino sulla bua e canta una filastrocca: {A} guarisce senza spiegarsi come.",
          "La maestra fa a {A} il cerotto a forma di stella e il bicchierino di succo. Guarigione da asilo."],
        scappa: ["La maestra trova al villaggio venti bambini senza maestra. Saluta {A} con la manina e non si volta più."],
        ferito: ["La maestra fa fare a {A} il girotondo per distrarre il mal di testa: nausea a cerchi."],
        male: ["La maestra mette {A} a riposino: ci si alza quando lo dice lei. Lei è andata in pensione."]
      },
      indigeni: {
        ok: ["Il capo litiga con lo zio: la maestra li fa fare pace con la manina, e {A} ha la torta.",
          "La maestra mette il capo in fila a lavarsi le mani: lui obbedisce zitto, poi premia {A} con la cena."],
        scappa: ["La maestra scopre l'asilo nella giungla, si infila il grembiule e dà a {A} un disegno d'addio."],
        ferito: ["La maestra fa giocare tutti a rubabandiera: {A} corre e prende il palo in piena fronte."],
        male: ["La maestra mette {A} in castigo finché non sa allacciare le liane. Mai imparato: sull'isola per sempre."]
      } },
    "Coppia in Viaggio di Nozze": { tag: "",
      malanno: {
        ok: ["La coppia cura {A} tra un bacio e l'altro: lui fa il brodo, lei l'impacco. Il male scappa per imbarazzo.",
          "Il kit della luna di miele ha il doposole. La coppia lo spalma su {A}, «amore, anche a te»."],
        scappa: ["La coppia trova una spiaggia privata con due amache. «Solo due, {A}.» E spariscono per sempre."],
        ferito: ["La coppia litiga sulla cura giusta e tira {A} da due parti. Ora la spalla è più lunga."],
        male: ["La coppia vuole un testimone sempre disponibile e inchioda il nome di {A} su una capanna. ¦ A vita."]
      },
      indigeni: {
        ok: ["Gli abitanti vanno matti per gli sposi: festa in onore della coppia e {A} mangia in prima fila.",
          "La coppia racconta come si è conosciuta. La nonna del capo piange e dà a {A} il dolce dei giorni buoni."],
        scappa: ["Il villaggio offre alla coppia una capanna nuziale con vista. Si chiudono dentro. Ciao, {A}."],
        ferito: ["La coppia fa lanciare il bouquet al villaggio: finisce in faccia a {A}. Naso tra le spine."],
        male: ["La coppia si sposa al villaggio e {A} fa da testimone: qui le feste durano undici anni. ¦ Rinnovabili."]
      } },
    "Sarta": { tag: "",
      malanno: {
        ok: ["La sarta cuce in due minuti un cappello di foglie su misura per {A}: il colpo di sole fila via.",
          "La sarta cava la spina di riccio dal piede di {A} e già che c'è fa l'orlo ai pantaloni."],
        scappa: ["La sarta trova un telaio abbandonato nella giungla. Due passaggi e si dimentica di {A}."],
        ferito: ["La sarta rammenda la camicia addosso a {A} mentre parla: un punto di troppo, sul sedere."],
        male: ["La sarta promette a {A} l'abito per il rientro a casa. Lo cuce, lo scuce, lo cuce: non si parte mai."]
      },
      indigeni: {
        ok: ["La sarta sistema l'abito della nonna del capo per la festa: la nonna gira come una ragazza, {A} brinda.",
          "Il capo ha i pantaloni strappati: la sarta li ricuce e a {A} tocca il pranzo ufficiale."],
        scappa: ["Il villaggio ha mille orli da fare. La sarta apre la bottega in piazza e non richiama {A}."],
        ferito: ["La sarta usa {A} come manichino per l'abito del capo, spilli compresi. Puntaspilli umano."],
        male: ["La sarta cuce a {A} la divisa del villaggio. Chi la indossa, per regolamento, non parte."]
      } },
    "Barista del Ponte Sei": { tag: "",
      malanno: {
        ok: ["Colpo di sole: il barista shakera acqua di cocco e menta e {A} si riprende alla terza sorsata. ¦ Senza ombrellino.",
          "{A} ha la pancia in rivolta: il barista serve limonata calda e ascolta le lamentele finché tutto passa."],
        scappa: ["Sulla spiaggia accanto c'è un tronco da bancone: il barista ci corre con lo shaker. {A} resta a secco."],
        ferito: ["Il barista cura il mal di gola di {A} con un frullato di zenzero. Troppo zenzero: la voce è da trombetta."],
        male: ["Il barista apre il conto a {A}: finché non si paga non si parte. Si paga in conchiglie, e sono tante."]
      },
      indigeni: {
        ok: ["Il capo arriva furioso: il barista gli serve un cocktail di frutta, lui si calma e abbraccia {A}.",
          "Festa al villaggio: il barista fa volare due noci di cocco e le riprende. Gli abitanti premiano {A}."],
        scappa: ["Il comitato feste gli offre il bancone del sabato sera. Il barista si annoda il grembiule e lascia {A}."],
        ferito: ["Il barista fa il numero del tappo volante davanti al capo: il tappo di cocco becca la fronte di {A}."],
        male: ["Il barista fa credito a tutto il villaggio e mette {A} a riscuotere. Non pagherà mai nessuno: si resta."]
      } },
    "Idraulico": { tag: "",
      malanno: {
        ok: ["Colpo di sole? L'idraulico devia il ruscello con due canne e {A} si rimette sotto la doccia nuova.",
          "L'idraulico ausculta la pancia di {A} con un tubo, dice «è solo aria» e in un attimo si sgonfia."],
        scappa: ["L'idraulico sente una perdita in un punto lontano della giungla: «Passo domani.» {A} aspetta ancora."],
        ferito: ["L'idraulico libera il naso chiuso di {A} con la ventosa: si respira, ma il naso resta tondo e rosso."],
        male: ["L'idraulico prepara il preventivo per curare {A}: restare sull'isola dieci anni a reggergli i tubi."]
      },
      indigeni: {
        ok: ["La fontana del villaggio non sputa: l'idraulico soffia in un tubo, parte lo zampillo e {A} è ospite d'onore.",
          "Il secchio del capo perde: l'idraulico lo tappa con la resina e a {A} arriva una frittata."],
        scappa: ["Il villaggio vuole le docce calde al sole. L'idraulico prende i tubi di bambù e saluta {A} col pollice."],
        ferito: ["L'idraulico collauda la nuova doccia con sotto {A}: getto gelato dritto nell'orecchio. Si sente a metà."],
        male: ["L'idraulico allaga l'orto del capo: ormai è una risaia e {A} la coltiva. Tre raccolti l'anno."]
      } },
    "Asino": { tag: "r",
      malanno: {
        ok: ["Piede nel riccio: l'asino si inginocchia, prende {A} in groppa e trotta alla sua pozza segreta.",
          "L'asino raglia in faccia a {A} con il colpo di sole: lo spavento è tale che la testa si snebbia."],
        scappa: ["L'asino fiuta un campo di carote selvatiche oltre la collina e trotta via senza voltarsi da {A}."],
        ferito: ["Col mal di pancia {A} si fa portare al trotto dall'asino: a ogni buca un singhiozzo nuovo."],
        male: ["L'asino si impunta e non vuole andare alla spiaggia delle barche: {A} ci rinuncia e resta sull'isola."]
      },
      indigeni: {
        ok: ["Gli abitanti fanno la gara di testardaggine: l'asino non si muove per due ore, vince, e {A} ritira il premio.",
          "L'asino porta in paese le ceste della festa senza rovesciarne una: il capo mette {A} a capotavola."],
        scappa: ["Il villaggio gli dà una stalla con nome sulla porta. L'asino entra, raglia un saluto a {A} e resta lì."],
        ferito: ["L'asino saluta il capo scalciando e il secchio pieno vola in testa a {A}: bernoccolo tondo."],
        male: ["L'asino mangia il cappello di paglia del capo: {A} promette di intrecciargliene uno all'anno. Per la vita."]
      } },
    "Giardiniere": { tag: "",
      malanno: {
        ok: ["Scottatura: il giardiniere apre una foglia di aloe, spalma il gel fresco e {A} torna di un colore normale.",
          "Pancia sottosopra: il giardiniere coltiva da giorni un po' di menta. Tisana calda e {A} sta bene."],
        scappa: ["Il giardiniere vede un fiore grande come un ombrello, lascia il termometro di {A} e va ad annaffiarlo."],
        ferito: ["Il giardiniere cura il raffreddore di {A} con un mazzo di fiori: parte un'allergia coi fiocchi."],
        male: ["Il giardiniere pianta un seme e dice a {A}: «Il raffreddore passa col primo frutto». È una palma: vent'anni."]
      },
      indigeni: {
        ok: ["L'orto del capo è pieno di bruchi: il giardiniere li trasloca e {A} riceve la prima cesta di verdura.",
          "Il giardiniere intreccia una corona di fiori per la nonna: lei sorride e riempie il piatto di {A}."],
        scappa: ["Il villaggio gli affida il parco comunale. Il giardiniere prende le cesoie e non si volta verso {A}."],
        ferito: ["Il giardiniere pota la siepe del capo mentre {A} regge i rami: un taglietto... e una spina nel dito."],
        male: ["Il giardiniere taglia il fiore del capo, unico al mondo. Per risarcire, {A} annaffia fino alla pensione."]
      } },
    "Traslocatore": { tag: "",
      malanno: {
        ok: ["Per il colpo di sole il traslocatore porta {A} all'ombra in braccio, come si porta una lavatrice.",
          "Caviglia storta: il traslocatore costruisce una portantina di canne e {A} riposa finché passa."],
        scappa: ["Il traslocatore lascia il mal di pancia di {A}: al villaggio stanno spostando una casa e pagano in pesce."],
        ferito: ["Il traslocatore solleva {A} per curare il mal di schiena e urta lo stipite: bernoccolo nuovo."],
        male: ["Il traslocatore imballa {A} nelle foglie contro la febbre e scrive «fragile, non spedire»."]
      },
      indigeni: {
        ok: ["La statua del capo è al posto sbagliato da anni: il traslocatore la sposta e {A} ha il posto d'onore.",
          "Il traslocatore porta in spalla il tavolone della festa: il villaggio ringrazia {A} con un doppio piatto."],
        scappa: ["Il capo decide di spostare tutto il villaggio di dieci metri. Il traslocatore resta, {A} si arrangi."],
        ferito: ["Il traslocatore dice a {A} «tieni tu quest'angolo» del tavolo del capo: schiena a pezzi."],
        male: ["Il traslocatore fa cadere il vaso di famiglia del capo. Fino a che non è ripagato, {A} resta lì."]
      } },
    "Insegnante di Surf": { tag: "",
      malanno: {
        ok: ["Per il colpo di sole: l'insegnante di surf stende {A} sulla tavola nell'acqua bassa e la frescura fa il resto.",
          "Mal di pancia: l'insegnante di surf fa remare {A} a pancia sulla tavola: massaggio gratis, dolore sparito."],
        scappa: ["L'insegnante di surf vede l'onda della vita, lascia la medicina di {A} sul bagnasciuga e non torna."],
        ferito: ["L'insegnante di surf cura il raffreddore di {A} con un bagno tra le onde: tavola sul naso."],
        male: ["Per la febbre l'insegnante di surf aspetta con {A} l'onda giusta per partire. Il mare resta piatto."]
      },
      indigeni: {
        ok: ["L'insegnante di surf fa stare il capo in piedi sulla tavola per tre secondi: festa e invito per {A}.",
          "Gli abitanti fanno una gara tra le onde: l'insegnante vince e il pesce del premio finisce nel piatto di {A}."],
        scappa: ["Il villaggio le offre una baia privata con onde perfette. L'insegnante parte sulla tavola, senza {A}."],
        ferito: ["L'insegnante di surf mostra al capo la virata usando {A} come tavola: costole doloranti."],
        male: ["L'insegnante di surf porta il capo tra le onde con la zattera di {A}: si sfascia al primo cavallone."]
      } },
    "Muratore": { tag: "",
      malanno: {
        ok: ["Testa che bolle: il muratore tira su un muretto d'ombra in mezz'ora e {A} si riprende con la brezza.",
          "Scottatura: il muratore impasta argilla fresca, la spalma con la cazzuola e il bruciore di {A} sparisce."],
        scappa: ["Il muratore scopre che al villaggio un ponte si paga in cocchi: molla il ghiaccio di {A} e va al cantiere."],
        ferito: ["Il muratore mette a {A} un gesso di fango per la caviglia: secca troppo e il piede formicola."],
        male: ["Il muratore costruisce attorno a {A}, contro il raffreddore, una stanza. Ha dimenticato la porta."]
      },
      indigeni: {
        ok: ["Il forno del villaggio è crollato: il muratore lo rifà e la prima focaccia calda tocca a {A}.",
          "Il muro della capanna del capo pende: il muratore lo raddrizza col filo a piombo e {A} pranza con lui."],
        scappa: ["Il capo vuole una torre di pietra con vista. Il muratore sale sul primo sasso e di {A} non si ricorda."],
        ferito: ["Il muratore fa passare a {A} i sassi per il muro del capo: l'ultimo cade sul piede."],
        male: ["Il muratore mura per sbaglio la porta della nonna: finché lei non perdona, {A} fa il manovale. Cioè sempre."]
      } },
    "Il Turista in Ciabatte": { tag: "",
      malanno: {
        ok: ["Il turista pesta il riccio per errore e gli fa da cuscino con le ciabatte: {A} cammina sereno.",
          "Il turista cede a {A} le ciabatte e saltella scalzo sulla sabbia bollente: dal ridere passa ogni male."],
        scappa: ["Il turista parte in ciabatte a cercare un bar aperto. Ancora lo cerca. A {A} resta una ciabatta."],
        ferito: ["Il turista sventaglia {A} con una ciabatta, ma la mira è vaga. Due schiaffi sul naso."],
        male: ["Il turista convince {A}: «Qui si sta in ciabatte sempre». E per questo l'isola diventa casa."]
      },
      indigeni: {
        ok: ["Il turista si toglie le ciabatte sulla soglia: il capo si commuove per il garbo e invita {A} al buffet.",
          "Al torneo di lancio della ciabatta il turista è un campione: {A} vince un salame di cocco."],
        scappa: ["Il turista scopre che al villaggio le ciabatte sono obbligatorie e gratis. Trasloca senza {A}."],
        ferito: ["Il turista scivola in ciabatte davanti al capo e travolge {A}: capocciata condivisa."],
        male: ["Il turista chiede al capo il «pacchetto vacanza permanente» per due. Uno è {A}."]
      } },
    "La Suocera": { tag: "r",
      malanno: {
        ok: ["La suocera dice: «Te l'avevo detto!», poi fa il brodo con la sua ricetta. {A} si rialza di scatto.",
          "La suocera mette a {A} la canottiera di lana col sole a picco: il raffreddore fugge per caldo."],
        scappa: ["La suocera scopre che al villaggio non c'è nessuno da criticare: va. {A} respira."],
        ferito: ["La suocera spalma sulla scottatura di {A} il suo unguento di cipolla. Profumo da soffritto."],
        male: ["La suocera annuncia che resta finché {A} non mangia bene. Mangiare bene, per lei, è impossibile."]
      },
      indigeni: {
        ok: ["La suocera critica la cucina del capo così bene che il capo prende appunti e a {A} va il bis.",
          "La nonna del villaggio e la suocera si scoprono gemelle di lamentele: pace e torta per {A}."],
        scappa: ["Il capo la nomina ministro del «non va bene». La suocera accetta. {A} saluta col cuore leggero."],
        ferito: ["La suocera spinge {A} davanti al capo a fare bella figura: ginocchiata nel tavolo di pietra."],
        male: ["La suocera promette al capo che {A} entra in famiglia. Il capo ha quaranta nipoti e nessuna fretta: si resta."]
      } },
    "Il Cugino al Primo Viaggio": { tag: "",
      malanno: {
        ok: ["Il cugino legge su un volantino «impacco di sale» e lo fa: per puro caso funziona, e {A} guarisce.",
          "Il cugino piange tanto per il riccio che {A} scoppia a ridere e la spina salta fuori da sola."],
        scappa: ["Il cugino scopre al villaggio le frittelle gratis e non torna più. Manda a {A} un saluto a voce."],
        ferito: ["Il cugino fa a {A} un massaggio visto in tv: risultato, camminata di lato come un granchio."],
        male: ["Il cugino scrive a casa che {A} resta sull'isola. Non ha chiesto, ma la mamma ha già affittato la stanza."]
      },
      indigeni: {
        ok: ["Il cugino fa le domande più sciocche della storia e il capo si diverte tanto da invitare {A}.",
          "Il cugino non conosce le regole e vince al gioco delle noci per fortuna sfacciata. A {A} il premio."],
        scappa: ["Il cugino si innamora della figlia del fornaio del villaggio. {A} non lo recupera: è pane fresco."],
        ferito: ["Il cugino chiede alla nonna quanti anni ha. La ciabatta della nonna colpisce {A} per errore."],
        male: ["Il cugino promette al capo che {A} farà da mangiare alla festa di ogni anno. Ogni anno. Qui."]
      } },
    "Il Granchio": { tag: "",
      malanno: {
        ok: ["Il granchio afferra il riccio con la chela e lo stacca dal piede di {A} con un click da chirurgo.",
          "Il granchio fa da ventaglio a {A} con le chele per un'ora intera. Poi pretende il cambio."],
        scappa: ["Il granchio trova una buca con vista mare e vicini simpatici. Saluta {A} con una chela."],
        ferito: ["Il granchio «massaggia» il collo di {A} con le chele: lividi a forma di pinzetta."],
        male: ["Il granchio insegna a {A} a camminare di lato. Di lato non si arriva mai alla nave."]
      },
      indigeni: {
        ok: ["Il granchio alza le chele davanti al capo: nel villaggio è il saluto dei nobili, e {A} pranza.",
          "Il granchio vince la corsa dei granchi del villaggio. La coppa di cocco va a {A}."],
        scappa: ["Il villaggio lo nomina mascotte, con sgabello di corallo. Il granchio non scende più, ciao {A}."],
        ferito: ["Il granchio pizzica il calcagno del capo, il capo salta e atterra sul piede di {A}."],
        male: ["Il granchio taglia la cima a ogni barca che viene per {A}. Lo fa apposta: isola per sempre."]
      } },
    "La Signora della Cabina Dodici": { tag: "r",
      malanno: {
        ok: ["La signora della dodici tira fuori dalla borsetta caramelle per tutti i mali: {A} succhia e guarisce.",
          "«Mettiti la maglietta della salute!» La signora insiste, {A} obbedisce e il raffreddore si ritira."],
        scappa: ["La signora della dodici sente che il villaggio gioca a tombola. Scatta in ciabatte, addio {A}."],
        ferito: ["La signora cura la febbre di {A} con un pediluvio bollente. Ora piedi rossi come aragoste."],
        male: ["La signora sequestra le scarpe a {A}: «Con quest'aria non si viaggia». E qui l'aria è sempre quella."]
      },
      indigeni: {
        ok: ["La signora si lamenta del servizio e il capo, stupito, porta a {A} l'amaca migliore per scusarsi.",
          "La signora sfida la nonna del villaggio a briscola e vince. Il premio è una torta, metà a {A}."],
        scappa: ["La signora diventa presidente del comitato feste, con la borsetta sul tavolo. A {A} non risponde più."],
        ferito: ["La signora mostra le foto di 34 nipoti al capo e usa {A} come tavolino sotto il sole: schiena ad aragosta."],
        male: ["La signora dice al capo che {A} è suo nipote e abita qui. Nessuno osa smentire la signora."]
      } },
    "Il Bambino col Secchiello": { tag: "",
      malanno: {
        ok: ["Il bambino rovescia un secchiello d'acqua in testa a {A}: la febbre si spegne come un falò.",
          "Il bambino chiede «fa male?» cento volte e soffia sulla bua. {A} guarisce per sfinimento."],
        scappa: ["Il bambino trova un gruppo che fa castelli di sabbia fino al cielo. Corre e lascia a {A} la paletta."],
        ferito: ["Il bambino seppellisce {A} nella sabbia per «curare»: resta la forma e un raffreddore."],
        male: ["Il bambino scrive sulla sabbia che {A} è suo e resta. La marea non riesce a cancellarlo."]
      },
      indigeni: {
        ok: ["Il bambino fa amicizia coi piccoli del villaggio in un secondo: il capo porta a {A} la merenda.",
          "Il bambino chiede al capo se la corona gli pizzica. Sì, da anni: finalmente la toglie e offre la cena ad {A}."],
        scappa: ["Il bambino entra nella squadra di calcio a piedi nudi del villaggio. Non ha tempo per {A}."],
        ferito: ["Il bambino lancia la palla di sabbia al capo e {A} si mette in mezzo: occhio granuloso."],
        male: ["Il bambino nomina {A} cavallino ufficiale del villaggio. Alle navi si risponde «sto trottando»."]
      } },
    "Il Pappagallo del Capitano": { tag: "r",
      malanno: {
        ok: ["Il pappagallo ripete le istruzioni del capitano: «Acqua, ombra, riposo!» {A} le segue e torna in forma.",
          "Il pappagallo imita la voce della mamma: «Bevi!» {A} beve un cocco intero e il male passa."],
        scappa: ["Il pappagallo sente un fischio dalla giungla, risponde e vola via. A {A} resta una piuma."],
        ferito: ["Il pappagallo cura il riccio col becco: toglie la spina e un pezzetto di alluce di {A}."],
        male: ["Il pappagallo grida «Resto qui!» con la voce di {A}. Il villaggio lo registra: residenza fatta."]
      },
      indigeni: {
        ok: ["Il pappagallo recita a memoria il regolamento del villaggio. Il capo è colpito e {A} pranza.",
          "Il pappagallo fa i complimenti alla nonna in dialetto: {A} riceve due porzioni e un bacio."],
        scappa: ["Gli abitanti hanno una pappagallina molto simpatica. Il pappagallo resta a fare coppia. Ciao {A}."],
        ferito: ["Il pappagallo dice al capo una parolaccia del capitano. La noce di cocco vola e sfiora {A}. Bernoccolo."],
        male: ["Il pappagallo annuncia al villaggio: «{A} paga da bere a tutti!» Il debito dura una vita intera."]
      } },
    "Il Signore in Accappatoio": { tag: "",
      malanno: {
        ok: ["Il signore in accappatoio mette a {A} il suo asciugamano fresco in testa: «Spa.» Ed è guarigione.",
          "Il signore presta a {A} le ciabattine dell'hotel: il piede gonfio si sente a cinque stelle e passa."],
        scappa: ["Il signore trova una sorgente calda, si immerge in accappatoio e non esce più. Ciao {A}."],
        ferito: ["Il signore fa a {A} l'impacco di alghe «da centro benessere»: pelle verde e prurito."],
        male: ["Il signore convince {A} a fare il check-out domani. Qui domani non è ancora arrivato."]
      },
      indigeni: {
        ok: ["Gli abitanti credono che l'accappatoio sia un abito reale. Il signore annuisce, e {A} ha il banchetto.",
          "Il signore chiede al capo la piscina e gliela indicano: lui ci galleggia felice e {A} incassa il pranzo."],
        scappa: ["Il capo gli offre il posto di custode della sauna di sassi. Accappatoio stretto, addio {A}."],
        ferito: ["Il signore inciampa nella cintura dell'accappatoio e travolge {A} davanti al capo: ginocchio gonfio."],
        male: ["Il signore chiede un soggiorno extra per due: lui e {A}. Il villaggio lo registra a vita."]
      } },
    "Il Gabbiano": { tag: "",
      malanno: {
        ok: ["Il gabbiano fa ombra su {A} con le ali aperte finché il sole va giù. Nessuno glielo aveva chiesto.",
          "Il gabbiano ruba un ghiacciolo da una nave di passaggio e lo lascia cadere sul bernoccolo di {A}."],
        scappa: ["Il gabbiano vede un peschereccio pieno di sardine. Saluta {A} con un verso e non si volta."],
        ferito: ["Il gabbiano becca il riccio nel piede di {A} credendolo merenda. Riccio via, buco sì."],
        male: ["Il gabbiano porta via il passaporto di {A} e ci fa il nido. Senza documenti si resta."]
      },
      indigeni: {
        ok: ["Il gabbiano ruba il cappello al capo, poi lo posa sulla testa di {A}: il villaggio applaude.",
          "La nonna del villaggio offre pane al gabbiano, che ringrazia con un pesce. {A} cucina e tutti contenti."],
        scappa: ["Il gabbiano trova il palo dei sogni davanti al mercato del pesce e non scende più. {A} saluta."],
        ferito: ["Il gabbiano lascia un ricordino sul capo e {A} ride: per punizione ora lava piatti, mani a prugna."],
        male: ["Il gabbiano ruba sardine e lascia il conto a {A}: al mercato del pesce si lavora fino a saldare. Sempre."]
      } },
    "L'Influencer di Viaggi": { tag: "r",
      malanno: {
        ok: ["L'influencer spalma a {A} la crema sponsorizzata, con filtro. Senza filtro funziona lo stesso.",
          "L'influencer prova davanti alla telecamera ogni rimedio sulla pancia di {A}: il terzo funziona davvero."],
        scappa: ["L'influencer trova una cascata perfetta per le foto e ci si trasferisce. {A} resta fuori dall'inquadratura."],
        ferito: ["L'influencer chiede a {A} di rifare la smorfia del riccio venti volte. Ora fa male anche la faccia."],
        male: ["L'influencer rifà venti volte l'addio di {A} all'isola: al ventunesimo la nave è un puntino. Buona, questa!"]
      },
      indigeni: {
        ok: ["L'influencer fa un video alla nonna che cucina: la nonna è la stella e {A} mangia tutto il set.",
          "Il capo vuole più turisti gentili: l'influencer promette e regala a {A} il posto in prima fila."],
        scappa: ["Il villaggio nomina l'influencer ufficio stampa, con capanna e specchio. {A} non entra più nelle foto."],
        ferito: ["L'influencer spinge {A} indietro per inquadrare il tempio delle noci. Scalino, sedere, lividi."],
        male: ["L'influencer filma la sfida «{A} vive qui un anno». La telecamera non si spegne: l'anno non finisce più."]
      } },
    "Il Nonno in Crociera": { tag: "",
      malanno: {
        ok: ["Il nonno tira fuori la pomata che usa dal 1968 e unge {A} dalla testa ai piedi: guarigione.",
          "Il nonno racconta a {A} tutti i suoi mali dal 1970: in confronto il mal di pancia sparisce."],
        scappa: ["Il nonno scopre il circolo delle bocce del villaggio. Si siede e dice a {A}: «Vai tu.»"],
        ferito: ["Il nonno fa i gargarismi di acqua di mare a {A} per il mal di gola: ora ha la voce da orco."],
        male: ["Il nonno fa firmare a {A} un abbonamento all'isola per risparmiare. Si risparmia: non si parte."]
      },
      indigeni: {
        ok: ["Il nonno e il nonno del villaggio scoprono di avere gli stessi acciacchi: amici, e {A} a tavola.",
          "Il nonno batte il capo a carte coi fagioli. Il capo ride e regala a {A} una cesta di frutta."],
        scappa: ["La nonna del capo gli fa gli occhi dolci. Il nonno si sistema il ciuffo e non rivede più {A}."],
        ferito: ["Il nonno agita il bastone per spiegare una cosa: la punta finisce sul naso di {A}."],
        male: ["Il nonno si gioca a carte col capo una vita di {A}. Perde, e qui i debiti di gioco sono sacri."]
      } },
    "La Noce di Cocco con la Faccia": { tag: "",
      malanno: {
        ok: ["{A} ha la febbre e la Noce di Cocco con la Faccia resta in silenzio accanto. Ascoltare aiuta: passa.",
          "{A} brucia di febbre: la noce di cocco, fresca d'ombra, si lascia abbracciare come una borsa del ghiaccio."],
        scappa: ["La noce di cocco rotola giù per la collina, con la faccia che dice «addio». {A} non la riprende."],
        ferito: ["La noce cade di testa su {A} per dare un abbraccio. Bernoccolo gemello, con faccia."],
        male: ["{A} parla solo con la noce di cocco da settimane. La noce suggerisce di restare. Accettato."]
      },
      indigeni: {
        ok: ["Gli abitanti credono che la noce sia un ambasciatore e le fanno onori. {A} mangia col suo seguito.",
          "La nonna vede nella noce la faccia del suo vecchio maestro, scoppia a ridere e dà a {A} la torta."],
        scappa: ["La noce di cocco viene eletta al consiglio di villaggio. Posto fisso sul tavolo: {A} resta senza."],
        ferito: ["La noce viene usata come palla al torneo. {A} la difende con lo stinco: ora fa il livido tondo."],
        male: ["La noce di cocco, muta, vota in assemblea per {A} residente. Unanimità. Fine della partenza."]
      } },
    "Il Mozzo al Primo Giorno": { tag: "",
      malanno: {
        ok: ["Il mozzo legge il manuale al capitolo «mal di cocco», sbaglia pagina e il rimedio funziona. {A} sta bene.",
          "Il mozzo pulisce tutta la zona intorno a {A}, con zelo: aria buona, la febbre se ne va."],
        scappa: ["Al fischio del capo villaggio il mozzo scatta sull'attenti e marcia via. {A} urla «Riposo!», invano."],
        ferito: ["Il mozzo butta addosso a {A} il secchio per rinfrescare, pieno di alghe. Sedere sul viscido."],
        male: ["Il mozzo, per sbaglio, slega l'unica barca venuta per {A}. «Scusa tanto.» La barca non torna."]
      },
      indigeni: {
        ok: ["Il mozzo lucida la canoa del capo finché ci si specchia: il capo lo adora e {A} mangia.",
          "Il mozzo esegue ogni ordine della nonna del villaggio, che lo adotta e dà a {A} la merenda."],
        scappa: ["Il villaggio gli affida il timone della canoa ufficiale: promozione! Il mozzo saluta {A} con fierezza."],
        ferito: ["Il mozzo rovescia il catino sotto i piedi di {A} davanti a tutti: scivolata e sedere viola."],
        male: ["Il mozzo rompe la statuetta del capo e dice che c'entra {A}. Ora si paga lavorando, a vita."]
      } },
    "La Capra": { tag: "r",
      malanno: {
        ok: ["La capra mangia il calzino puzzolente di {A}, unica causa del mal di testa. Guarigione istantanea.",
          "La capra si piazza tra il sole e {A} e non si sposta per tre ore. Ombra con belato: perfetta."],
        scappa: ["La capra vede un orto recintato e non resiste. {A} sente solo un belato lontanissimo, felice."],
        ferito: ["La capra lecca la scottatura di {A} con la lingua ruvida. Adesso è scottatura con peeling."],
        male: ["La capra mangia il biglietto di ritorno di {A} e pure il foglio per chiederne un altro. Si resta."]
      },
      indigeni: {
        ok: ["La capra mangia il modulo dei reclami contro i naufraghi: il capo, senza carte, invita {A} a pranzo.",
          "Il capo ha l'erba alta in piazza: la capra la pareggia in un'ora e a {A} tocca il minestrone."],
        scappa: ["Il capo nomina la capra giardiniera ufficiale, con ciotola. A {A} non resta neanche un corno."],
        ferito: ["La capra punta il capo, {A} si mette in mezzo e fa da scudo: il sedere prende la forma di due corna."],
        male: ["La capra mangia il visto di uscita davanti al comitato. Il comitato dice: «Allora resta, {A}»."]
      } },
    "Il Bradipo": { tag: "",
      malanno: {
        ok: ["Il bradipo abbraccia {A} e non si muove per sei ore: il riposo forzato guarisce tutto.",
          "Il bradipo mastica una foglia, la passa a {A} con calma infinita. Sarà lenta, ma fa effetto."],
        scappa: ["Il bradipo dà le dimissioni. Ci mette un giorno intero ad andarsene e {A} si distrae proprio alla fine."],
        ferito: ["Il bradipo si addormenta sul braccio di {A}. Il braccio resta addormentato fino a domani."],
        male: ["Il bradipo convince {A} che non c'è fretta di niente. Passano gli anni, le navi, tutto."]
      },
      indigeni: {
        ok: ["Il capo adora la calma del bradipo: lo mette in assemblea e a {A} arriva la cena.",
          "Gara di lentezza del villaggio: il bradipo vince ancora prima di partire. Il premio va a {A}."],
        scappa: ["Il villaggio gli dà il ramo d'onore in sala riunioni. {A} saluta, il bradipo risponderà domani."],
        ferito: ["Il bradipo si aggrappa alla schiena di {A} per andare dal capo: tre ore di fardello, gobba."],
        male: ["Il bradipo firma la residenza per sé e per {A}, lentissimo. Quando finisce, di navi non ce ne sono più."]
      } },
    "Il Gatto della Nave": { tag: "",
      malanno: {
        ok: ["Il gatto si acciambella sulla pancia di {A} e fa le fusa finché il mal di cocco si addormenta.",
          "Il gatto porta un granchio vivo «per la convalescenza»: {A} salta in piedi, guarigione completa."],
        scappa: ["Il gatto trova una pescheria del villaggio. Ha già il suo cuscino. {A} è un ricordo sfocato."],
        ferito: ["Il gatto fa le unghie sul piede malato di {A}, con tanto affetto e tanti graffi."],
        male: ["Il gatto dorme sul passaporto di {A}. Nessuno osa svegliarlo, e la nave salpa senza passeggeri."]
      },
      indigeni: {
        ok: ["Il gatto salta in braccio al capo e il capo si scioglie. {A} si prende la cena e l'amaca.",
          "Il gatto caccia un topo dalla dispensa della nonna: per lui il pesce, per {A} la lasagna di cocco."],
        scappa: ["Il gatto assaggia il latte della nonna, ci pensa mezzo secondo e non riconosce più {A}. Trasloco fatto."],
        ferito: ["Il gatto rovescia il vaso del capo e guarda {A}. Scopa in mano, pulisce fino a schiena bloccata."],
        male: ["Il gatto promette al capo, a nome di {A}, un pesce al giorno a vita. Il capo ha già fatto il calendario."]
      } },
    "Il Vicino di Ombrellone": { tag: "",
      malanno: {
        ok: ["Il vicino di ombrellone apre la borsa frigo e posa l'ultimo ghiacciolo in fronte a {A}: rinascita.",
          "Il vicino dà a {A} la sua crema solare e tre consigli non richiesti. Il secondo funziona."],
        scappa: ["Il vicino vede un posto al sole migliore, pianta l'ombrellone là e non torna. A {A} resta l'ombra di prima."],
        ferito: ["Il vicino pianta l'ombrellone per proteggere {A} dal sole e il palo atterra sull'alluce."],
        male: ["Il vicino di ombrellone chiede a {A} di tenergli il posto «un attimo». Il posto è ancora tenuto benissimo."]
      },
      indigeni: {
        ok: ["Il vicino presta la sdraio al capo, mai visto una roba così comoda: a {A} spetta l'amaca d'onore.",
          "Il vicino racconta del traffico di agosto finché il capo scappa e lascia a {A} il buffet intero."],
        scappa: ["Il capo gli dà una piazzola fissa vista mare. Il vicino pianta il paletto e saluta {A}."],
        ferito: ["Il vicino gonfia il materassino del capo e scoppia vicino a {A}: orecchio a campana."],
        male: ["Il vicino firma col capo un contratto per due ombrelloni fissi: il secondo è di {A}. A vita."]
      } },
    "La Zia che Sa Tutto": { tag: "r",
      malanno: {
        ok: ["La zia vede {A} con la febbre: «Lo dicevo, a piedi scalzi!» Calzettoni di foglie, e la febbre si arrende.",
          "Puntura di ape: la zia tira fuori dalla borsetta l'aceto salvato dal naufragio. Non si discute: {A} guarisce."],
        scappa: ["La zia scopre che al villaggio nessuno sa come si fa il sugo. Parte in missione e lascia {A} col mestolo."],
        ferito: ["La zia cura il raffreddore di {A} con suffumigi sulla pentola bollente: naso rosso come un peperone."],
        male: ["La zia sentenzia a {A}: «Con quella tosse non si viaggia.» Passata la tosse, ne trova un'altra. Si resta."]
      },
      indigeni: {
        ok: ["La zia dice alla cuoca del capo che nel riso manca il limone. Ha ragione, e {A} riceve il posto d'onore.",
          "Il capo espone il regolamento: la zia lo conosce già, meglio di lui. Gli abitanti portano a {A} dolcetti."],
        scappa: ["La zia entra nel circolo delle comari del villaggio: tra tanti pettegolezzi nuovi, di {A} si scorda."],
        ferito: ["La zia sistema il colletto a {A} davanti al capo con un pizzicotto sul collo che lascia il segno."],
        male: ["La zia promette al capo che {A} troverà moglie o marito a tutti i suoi nipoti. Sono sessanta."]
      } },
    "La Gallina": { tag: "r",
      malanno: {
        ok: ["{A} ha la febbre: la gallina si accovaccia sulla fronte come su un uovo. Scotta lei, e la febbre passa.",
          "Mal di pancia: la gallina depone un uovo fresco proprio nella mano di {A}. Frittatina, e tutto passa."],
        scappa: ["La gallina sente cantare un gallo dal pollaio del villaggio, si liscia le piume e pianta {A} lì."],
        ferito: ["La gallina scambia una puntura sul naso di {A} per un chicco di mais e ci becca tre volte."],
        male: ["La gallina cova un sasso sulla pancia di {A}: finché non si schiude non si parte. Non si schiuderà mai."]
      },
      indigeni: {
        ok: ["Il capo viene a controllare: la gallina gli depone un uovo nel cappello. Lui ride, a {A} offre la cena.",
          "Gara di razzolamento al villaggio: la gallina scova la collana persa dalla nonna e {A} ha un premio."],
        scappa: ["Gli abitanti le costruiscono un pollaio con tettuccio. La gallina ci entra e a {A} non dà più retta."],
        ferito: ["La gallina svolazza sulla tavola del capo e {A} si tuffa a prenderla: brodo sulle ginocchia."],
        male: ["La gallina ruba la perla del capo e la nasconde. {A} giura di restare a cercarla: non salta più fuori."]
      } },
    "La Tartaruga": { tag: "",
      malanno: {
        ok: ["Colpo di sole: la tartaruga si piazza accanto alla testa di {A} e col guscio fa un piccolo parasole.",
          "Riccio nel piede: {A} segue pianissimo la tartaruga fino al torrente, e la spina esce da sola."],
        scappa: ["La tartaruga va a deporre le uova all'altro capo dell'isola. Per salutare {A} ci mette mezz'ora."],
        ferito: ["{A} ha sonno da febbre e usa la tartaruga da cuscino. Lei parte piano, la testa scivola: bernoccolo."],
        male: ["La tartaruga insegna a {A} a prendere il mal di pancia con calma. Tanta calma che la partenza salta."]
      },
      indigeni: {
        ok: ["Gli abitanti fanno il torneo di corsa al rallentatore: la tartaruga stravince e {A} incassa il premio.",
          "Invito a cena dal capo centenario, che rispetta solo gli anziani: tartaruga a capotavola, e {A} mangia."],
        scappa: ["Il villaggio vuole la tartaruga come monumento in piazza. Lei si addormenta lì, e {A} rientra senza."],
        ferito: ["{A} promette al capo i trucchi della tartaruga: aspetta un'ora sotto il sole e si scotta la schiena."],
        male: ["La tartaruga mangia il fiore più raro del capo, lentissima. {A} promette di ripiantarlo: ci vogliono 30 anni."]
      } },
    "L'Adolescente Annoiato": { tag: "",
      malanno: {
        ok: ["{A} sta male per il sole: l'adolescente sbuffa, porta acqua e una foglia enorme. «Non dirlo a nessuno.»",
          "Mal di pancia: l'adolescente dice a {A} di respirare come nei video. Spiegato malissimo, funziona benissimo."],
        scappa: ["Gira voce che in cima il telefono prende: l'adolescente molla {A} col suo malanno, sale e non torna più."],
        ferito: ["L'adolescente spruzza sulla puntura di {A} la lacca, l'unica cosa che ha in tasca. Ora brucia doppio."],
        male: ["L'adolescente spiega a {A} che partire è da vecchi: tre giorni di discussione, e alla fine si resta."]
      },
      indigeni: {
        ok: ["Gli abitanti vogliono un ballo: l'adolescente fa una coreografia svogliata, piace a tutti, cena per {A}.",
          "Il capo gli chiede di spiegare i telefoni: lui disegna sulla sabbia, il capo ride e offre a {A} il pesce."],
        scappa: ["I ragazzi del villaggio hanno una gang di surfisti. L'adolescente si illumina e scorda pure il nome di {A}."],
        ferito: ["L'adolescente, per noia, dà calci allo sgabello di {A} al pranzo del capo: caduta sul sedere."],
        male: ["L'adolescente risponde «boh» al capo, che capisce «sì»: {A} dovrà dirigere l'asilo del villaggio per sempre."]
      } },
    "Il Passeggero Raffreddato": { tag: "r",
      malanno: {
        ok: ["Il passeggero ha le tasche piene di pasticche per la gola: ne dà una a {A} e il mal di gola evapora.",
          "Influenza: il passeggero cura {A} con brodo e un'ora di lamenti suoi. Pur di non sentirlo si guarisce."],
        scappa: ["Il passeggero sente che al villaggio c'è un bagno di vapore e corre a starnutirci dentro. Ciao, {A}."],
        ferito: ["Il passeggero mette l'aloe sulla scottatura di {A} e ci starnutisce sopra: adesso c'è pure il raffreddore."],
        male: ["Il passeggero dichiara contagiosa tutta la spiaggia: quarantena infinita per {A}, lui compreso."]
      },
      indigeni: {
        ok: ["Uno starnuto del passeggero spegne le torce al momento giusto: il capo, incantato, regala a {A} la torta.",
          "Il passeggero e il nonno del capo, raffreddati tutti e due, si scambiano fazzoletti. Amicizia e zuppa per {A}."],
        scappa: ["Il guaritore vuole studiare il suo raffreddore: il passeggero accetta e saluta {A} soffiandosi il naso."],
        ferito: ["Il passeggero starnutisce nella salsa piccante del capo, che schizza negli occhi di {A}. Lacrimoni."],
        male: ["Il passeggero contagia tutto il villaggio: {A} resta a fare brodo finché guariscono. Non guariscono mai."]
      } },
    "Il Signore che Russa": { tag: "r",
      malanno: {
        ok: ["Il signore russa accanto a {A} con la febbre: la vibrazione fa un massaggio e la febbre se ne va.",
          "Colpo di sole: a ogni russata del signore parte un soffio d'aria fresca. {A} ci si mette davanti e guarisce."],
        scappa: ["Il signore trova una grotta con l'eco perfetta, ci si addormenta e nessuno lo convince a tornare da {A}."],
        ferito: ["{A} ha il mal di testa e il signore russa a un palmo di distanza: adesso fischiano le orecchie."],
        male: ["Il signore dorme sopra il piede malato di {A}, che per non svegliarlo resta immobile. La nave non aspetta."]
      },
      indigeni: {
        ok: ["Il capo viene a lamentarsi: il signore russa a tempo di musica. Ingaggiato per la festa, e pranzo per {A}.",
          "Il villaggio non si sveglia all'alba: ci pensa il signore, che russa fortissimo. Premio a {A}."],
        scappa: ["Il villaggio lo assume come sirena notturna contro i cinghiali: dorme lì e a {A} non risponde più."],
        ferito: ["Il signore si appisola sul tavolo del capo, il tavolo si ribalta e la brocca centra il piede di {A}."],
        male: ["Il signore russa nel discorso del capo, che ricomincia da zero: {A} deve ascoltarlo tutto. Dura anni."]
      } },
    "Il Maiale": { tag: "",
      malanno: {
        ok: ["Scottatura: il maiale mostra a {A} la sua pozza di fango. Un bagno insieme e la pelle torna di velluto.",
          "{A} non riesce a scaldarsi con i brividi: il maiale si sdraia contro e fa da borsa dell'acqua calda."],
        scappa: ["Il maiale scova un albero di frutti caduti, si siede sotto e non alza più il muso verso {A}."],
        ferito: ["Il maiale cerca la puntura di {A} col grugno, con troppo entusiasmo: livido sulla coscia a forma di naso."],
        male: ["Il maiale scava per trovare un rimedio a {A} e scopre una sorgente di fango: da lì nessuno si muove più."]
      },
      indigeni: {
        ok: ["Il maiale annusa la giungla e trova i tartufi per il banchetto del capo. {A} mangia al tavolo dei grandi.",
          "Il capo viene a trovarlo: il maiale si siede a comando come un cane e {A} si guadagna una stuoia nuova."],
        scappa: ["Il villaggio lo arruola come cercatore di funghi con fiocco rosso. Il maiale accetta e ignora {A}."],
        ferito: ["Il maiale fa il giro d'onore sotto il tavolo del capo, proprio tra le gambe di {A}: capitombolo."],
        male: ["Il maiale si innamora della scrofa del capo: {A} fa da testimone e, per usanza, non può più partire."]
      } },
    "Quello delle Barzellette": { tag: "r",
      malanno: {
        ok: ["Mal di pancia: il barzellettiere attacca quella dei due cocchi e {A}, dal ridere, si sblocca.",
          "Febbre: il barzellettiere parla finché {A} si addormenta per difesa. Sei ore di sonno, e passa."],
        scappa: ["Quello delle barzellette scopre i pappagalli, pubblico che ripete tutto. Di {A} non si ricorda più."],
        ferito: ["{A} ha la schiena a fuoco e quello delle barzellette non smette: ogni risata è una frustata."],
        male: ["Il barzellettiere lascia la barzelletta a metà. {A} resta sull'isola per sentire come finisce."]
      },
      indigeni: {
        ok: ["Il capo ha la faccia seria: il barzellettiere parte con la capra al bar, e il capo invita {A} a cena.",
          "Quella sulla suocera fa piegare tutte le mamme del villaggio. Gli abitanti portano a {A} un sacco di frutta."],
        scappa: ["Il villaggio lo vuole come animatore del sabato. Il barzellettiere sale sul palco di bambù e lascia {A}."],
        ferito: ["Il barzellettiere mima per il capo la barzelletta della porta e {A} fa la porta: naso a patatina."],
        male: ["Il barzellettiere offende il cappello del capo: per rimediare {A} deve ascoltare 4.000 barzellette sue."]
      } },
    "La Signora del Burraco": { tag: "",
      malanno: {
        ok: ["Mal di testa: la signora apre il mazzo, {A} gioca, vince la prima mano e il dolore è sparito.",
          "La signora, con gli occhiali sulla punta del naso, spalma l'aloe sulla scottatura di {A} dettando le regole."],
        scappa: ["La signora scopre che al villaggio si gioca fino all'alba, si siede e non si gira più verso {A}."],
        ferito: ["La signora fa battere le carte a {A} per distrarre dalla febbre, per sei ore: crampo al polso."],
        male: ["Alla signora manca il quarto: {A} impara il burraco per curarsi e non si alza più dal tavolo."]
      },
      indigeni: {
        ok: ["Torneo di carte di foglia al villaggio: la signora fa burraco pulito e {A} porta a casa un cesto di pesce.",
          "Il capo vuole imparare: la signora gli fa lezione, lo lascia vincere una volta e a {A} arriva il dessert."],
        scappa: ["Le comari del villaggio le offrono il posto fisso del martedì. La signora accetta e dice addio a {A}."],
        ferito: ["La signora sbatte il mazzo sul tavolo del capo e le dita di {A} erano proprio lì sotto."],
        male: ["La signora mette in palio {A} e perde la partita col capo. «Era per scherzo», dice. Il capo non scherza."]
      } },
    "Il Signore col Metal Detector": { tag: "",
      malanno: {
        ok: ["Conchiglia rotta sotto il piede: il detector fa bip, il signore trova la scheggia e {A} torna a correre.",
          "Febbre alta: il signore segue il bip, dissotterra un thermos pieno d'acqua fresca e a {A} passa."],
        scappa: ["Il detector suona forte oltre il fiume: il signore lascia il mal di testa di {A} e va a scavare."],
        ferito: ["Il signore cerca la causa del mal di pancia col detector e lo sbatte sullo stomaco di {A}. Peggio."],
        male: ["Il signore scava attorno a {A} per il raffreddore, cercando monete. Il buco è così fondo che ci si resta."]
      },
      indigeni: {
        ok: ["La nonna ha perso l'anello nella sabbia: il detector suona, l'anello torna e lei cucina per {A}.",
          "Il signore trova al capo il cucchiaio preferito, sparito da anni: festa grande e {A} mangia con quello."],
        scappa: ["Il capo gli parla di un tesoro di tappi di latta. Il signore parte col detector e lascia {A} qui."],
        ferito: ["Il signore mostra il detector al capo passandolo sopra {A}: al bip, il capo scava e pesta un piede."],
        male: ["Il signore scava e tira fuori la cassetta segreta del capo. Il capo si offende: {A} resta a riempire la buca."]
      } },
    "Il Fissato del Karaoke": { tag: "r",
      malanno: {
        ok: ["Testa che martella: il fissato del karaoke giura silenzio e, miracolo, tace. {A} guarisce.",
          "Per la febbre: il fissato canta così piano la ninna nanna che {A} si addormenta e si sveglia senza febbre."],
        scappa: ["Il fissato del karaoke sente che al villaggio c'è un microfono di bambù e molla {A} col mal di pancia."],
        ferito: ["Contro la scottatura il fissato del karaoke canta a un palmo da {A}: la pelle brucia, l'orecchio fischia."],
        male: ["Il fissato canta per il raffreddore di {A} giorno e notte: la nave di passaggio sente e cambia rotta."]
      },
      indigeni: {
        ok: ["Il fissato del karaoke perde la sfida di canto con la nonna con grande sportività: lei sfama {A}.",
          "Gli abitanti hanno una sagra senza presentatore: il fissato tiene il microfono di bambù e {A} mangia gratis."],
        scappa: ["Il capo gli affida le serate del sabato e di tutti gli altri giorni. Il fissato resta, {A} respira."],
        ferito: ["Il fissato costringe {A} a un duetto davanti al capo: nota altissima e la gola se ne va."],
        male: ["Il fissato canta al capo usando il corno dei soccorsi di {A} come microfono e lo rompe. Nessuno sentirà."]
      } },
    "La Mamma Ansiosa": { tag: "",
      malanno: {
        ok: ["Febbre alta: la mamma ansiosa mette la mano sulla fronte, poi zuppa e copertina di foglie. {A} guarisce.",
          "Pancia sottosopra: la mamma ansiosa scalda un sasso al sole, lo avvolge in una foglia e a {A} passa il dolore."],
        scappa: ["Un bimbo gira senza cappello: la mamma ansiosa lo rincorre e lascia {A} col raffreddore."],
        ferito: ["La mamma ansiosa copre la scottatura di {A} con tre maglioni «per non prendere aria»: ora si bolle."],
        male: ["La mamma ansiosa vieta a {A} di partire col mal di gola: «Sul mare c'è corrente!». Decisione finale."]
      },
      indigeni: {
        ok: ["Le due mamme del brodo, l'ansiosa e la nonna, fanno amicizia: a {A} arrivano due porzioni.",
          "La mamma ansiosa pulisce il viso al capo col fazzoletto e un po' di saliva: commosso, lui sfama {A}."],
        scappa: ["Quaranta bambini da imboccare! La mamma ansiosa prende il cucchiaio e di {A} non si ricorda."],
        ferito: ["Al ballo del capo {A} suda un po': la mamma ansiosa tira via per un braccio e la spalla fa crac."],
        male: ["La mamma ansiosa fa giurare al capo: senza giacca {A} non parte. Sull'isola di giacche non ce n'è."]
      } },
    "Quello Sempre a Dieta": { tag: "",
      malanno: {
        ok: ["Mal di pancia: quello a dieta dà a {A} solo brodo e due foglie di insalata. La pancia si sgonfia.",
          "Testa che bolle: quello a dieta porta la sua bottiglia d'acqua «a sorsi contati» e {A} si riprende."],
        scappa: ["Quello a dieta sente profumo di banane fritte al villaggio, molla la borsa del ghiaccio di {A} e va."],
        ferito: ["Quello a dieta mette {A} a dieta anche per la scottatura: per la fame arriva un capogiro."],
        male: ["Quello a dieta dice che per il mal di testa {A} deve dimagrire prima di salire in barca. E pesa sempre uguale."]
      },
      indigeni: {
        ok: ["Il capo offre un banchetto enorme: quello a dieta rinuncia al suo piatto e lo passa a {A}.",
          "Gli abitanti fanno la corsa dei cocchi: quello a dieta vince e il premio, tutto dolci, lo cede a {A}."],
        scappa: ["Il villaggio ha una cuoca bravissima. Quello a dieta molla la dieta e resta in cucina, senza {A}."],
        ferito: ["Quello a dieta dà a {A} un assaggio della sua barretta di alghe davanti al capo: nausea."],
        male: ["Quello a dieta rifiuta il dolce della nonna. Offesa del secolo: il capo tiene {A} a lavare i piatti."]
      } },
    "I Gemelli Dispettosi": { tag: "",
      malanno: {
        ok: ["Febbre alta: i gemelli litigano per chi fa il dottore, uno porta acqua, l'altro foglie fresche. {A} guarisce.",
          "Piede pieno di spine: i gemelli fanno il solletico all'altro piede e mentre {A} ride le spine sono fuori."],
        scappa: ["I gemelli si annoiano del mal di pancia di {A}, scappano a fare scherzi al villaggio e non tornano."],
        ferito: ["I gemelli disegnano baffi sulla scottatura di {A} con un rametto: brucia il doppio."],
        male: ["I gemelli nascondono le ciabatte di {A}, raffreddore compreso. Senza ciabatte il capitano non imbarca."]
      },
      indigeni: {
        ok: ["Il capo vede due gemelli identici, ride per un'ora giocando a «chi è chi» e offre il pranzo a {A}.",
          "I gemelli fanno da eco al capo nel discorso: il villaggio si sganascia e {A} si gode il pranzo."],
        scappa: ["La nonna li adotta perché uno solo le sembrava poco. I gemelli restano a merenda, senza {A}."],
        ferito: ["I gemelli legano tra loro le ciabatte di {A} davanti al capo: capitombolo e naso ammaccato."],
        male: ["I gemelli intagliano patate col timbro del capo per gioco: lui incolpa {A} e strappa il permesso di partire."]
      } },
    "Il Signore del Cruciverba": { tag: "",
      malanno: {
        ok: ["Per la febbre: il signore del cruciverba fa definizioni a {A}, che per indovinarle si scorda di stare male.",
          "Pancia sottosopra: il signore del cruciverba trova «digiuno», sette lettere. {A} lo pratica e sta meglio."],
        scappa: ["Il signore cerca una parola di nove lettere, va a chiederla agli abitanti e lascia {A} col colpo di sole."],
        ferito: ["Il signore scrive sulla scottatura di {A} le parole crociate: la matita gratta da matti."],
        male: ["Il signore non lascia partire {A} col raffreddore finché manca l'ultima parola. Manca da anni."]
      },
      indigeni: {
        ok: ["Il capo adora gli indovinelli: il signore ne inventa uno sul cocco, il capo ride e invita {A}.",
          "La nonna sa tutte le parole del cruciverba: il signore le fa i complimenti e lei serve la zuppa a {A}."],
        scappa: ["Gli abitanti hanno un muro di enigmi mai risolti. Il signore si siede lì davanti e scorda {A}."],
        ferito: ["Il signore lancia la matita in aria per «trovato!» davanti al capo: ricade sul naso di {A}."],
        male: ["Il signore corregge la grammatica al capo. Il capo mette {A} a copiare il regolamento, tutte le 900 pagine."]
      } },
    "Il Fidanzato Geloso": { tag: "",
      malanno: {
        ok: ["Per il colpo di sole: il fidanzato geloso fa ombra lui stesso, per non far guardare {A} a nessuno. Guarisce.",
          "Riccio nel piede: geloso perfino del riccio, il fidanzato strappa via ogni spina e {A} torna a correre."],
        scappa: ["Il fidanzato geloso vede {A} sorridere al dottore del villaggio, si offende e parte su un tronco."],
        ferito: ["Il geloso non vuole che la foglia fresca tocchi {A}: sulla scottatura mette sabbia, e brucia il doppio."],
        male: ["Il fidanzato geloso nasconde {A}, col raffreddore, dietro la cascata: nessun marinaio deve vedere quel viso."]
      },
      indigeni: {
        ok: ["Il capo fa i complimenti a {A}: il geloso, per non sfigurare, cucina un arrosto di pesce da applausi.",
          "Il fidanzato geloso sfida il capo a braccio di ferro, perde con onore e il capo invita {A} a cena."],
        scappa: ["Il geloso conosce una bella guardiana del villaggio, cambia idea su tutto e resta lì, senza {A}."],
        ferito: ["Il geloso, al ballo del capo, fa girare {A} sempre più veloce per controllare tutti: la spalla fa crac."],
        male: ["Il geloso dice al capo che il porto è pieno di bei marinai e che {A} non ci va. Il capo approva."]
      } },

    // ---------------- 🗺️ IL PIANO PER ANDARSENE ----------------
    "Zattera con la Vela": { tag: "",
      nave: {
        ok: ["{A} issa la vela a fiori: la nave suona due volte e il capitano grida che ripassa a vederla. ¦ Fiori approvati.",
          "{A} rema in cerchio con la zattera finché tutto il ponte applaude: ora qualcuno sa che quell'isola è abitata."],
        perde: ["La vela prende un colpo di vento e parte da sola verso la nave. Sulla riva resta {A} con la corda in mano."],
        ferito: ["L'albero della vela fa un giro a sorpresa e saluta la nave con la fronte di {A}. Bernoccolo da marinaio."],
        male: ["La zattera fa un ottimo riparo dal sole: {A} ci monta un ombrellone e la nave non interessa più a nessuno."]
      },
      fuga: {
        ok: ["{A} prova la zattera fino alla barriera corallina e ritorno: galleggia, gira e si fa pure fotografare.",
          "La vela si gonfia alla prima prova: {A} fa il giro della baia e un delfino fa da istruttore. Promozione."],
        perde: ["La zattera molla i nodi uno alla volta: {A} torna a riva a nuoto con un solo tronco sotto braccio."],
        ferito: ["{A} tira la cima della vela con troppo entusiasmo: ora le mani hanno le righe del marinaio."],
        male: ["La vela porta {A} fino a un isolotto con l'amaca già montata. Chi l'ha messa? Non importa: si resta."]
      },
      finale: ["La zattera di {A} entra in porto durante la festa patronale: il sindaco, commosso, paga il treno per casa.",
        "Un traghetto di pensionati vede la vela a fiori e accosta: {A} torna a casa vincendo a tombola."] },
    "Razzo di Segnalazione": { tag: "r",
      nave: {
        ok: ["{A} spara il razzo: una stella rossa sopra la nave e il capitano suona la sirena. «Visto!»",
          "Il razzo di {A} fa un fischio e una giravolta: tutto il ponte esce in accappatoio a guardare. Segnati."],
        perde: ["Il razzo parte di lato, finisce in mare e fa le bollicine. Era l'unico: {A} applaude lo stesso."],
        ferito: ["{A} lancia il razzo controvento e il fumo torna tutto in faccia: tosse rossa fino a sera."],
        male: ["Il razzo è così bello che il villaggio nomina {A} responsabile delle feste, con contratto a vita."]
      },
      fuga: {
        ok: ["{A} stende il razzo ad asciugare sull'asciugamano, al sole: domani è in gran forma e abbronzato.",
          "{A} fa una prova con la scintilla: un piccolo botto che basta a far voltare un pescatore al largo."],
        perde: ["Il razzo di {A} prende l'umido e fa solo «pfff»: ora è un ottimo portamatite."],
        ferito: ["{A} tiene il razzo troppo vicino: ora ha un sopracciglio solo, ma molto espressivo."],
        male: ["{A} si incanta sul cielo rosso e decide che è il tramonto più bello della vita. Resta per rivederlo."]
      },
      finale: ["Il razzo scoppia sopra una crociera a mezzanotte: brindano, poi vanno a vedere e {A} torna a casa con loro.",
        "Un pullman del mare pieno di tifosi scambia la scia per un fumogeno: accosta e {A} torna a casa tra i cori."] },
    "Motoscafo da Riparare": { tag: "r",
      nave: {
        ok: ["{A} tira la cordicella: il motore scoppietta così forte che la nave risponde con la sirena e rallenta.",
          "Il motore è muto, ma {A} lucida lo scafo così tanto che dalla nave si mettono gli occhiali da sole e suonano."],
        perde: ["La marea si prende il motoscafo mentre {A} cerca la chiave inglese. Buon viaggio, senza passeggeri."],
        ferito: ["La cordicella del motore torna indietro a frustata: ora {A} ha il polso gonfio come un bombolone."],
        male: ["{A} lucida il motoscafo così bene che giura: in acqua, mai. E senza quello a casa non ci si va."]
      },
      fuga: {
        ok: ["Il motore fa «brum» per la prima volta: tre secondi di gloria e {A} balla sul ponte. Domani ne fa quattro.",
          "{A} sistema l'elica col manico di un mestolo: il motoscafo gira in tondo, ma gira. È un grande passo."],
        perde: ["Il motoscafo perde il motore in acqua, con un bel «plop». {A} resta con un bellissimo sedile da spiaggia."],
        ferito: ["{A} infila la testa nel vano motore e ne esce con la faccia nera e un raffreddore da olio."],
        male: ["{A} trasforma il motoscafo in divano sulla spiaggia: ci si sta troppo bene. Ripartire? Mai più."]
      },
      finale: ["Il motore parte al primo colpo: {A} vola tra le onde, attracca al porto e chiede un cappuccino. A casa!",
        "Il motoscafo tossisce fino alla rotta dei traghetti e si spegne. Il comandante carica {A}: «Si va a casa»."] },
    "Radio Trasmittente": { tag: "",
      nave: {
        ok: ["{A} gracchia «SOS» nella radio e una voce risponde: «Qui la nave, ripetete tra i crrr». Visti!",
          "La radio di {A} capta il karaoke del ponte: basta cantare il ritornello e il capitano chiede chi è."],
        perde: ["La radio di {A} si blocca su una stazione di liscio: niente più segnali, si balla e basta."],
        ferito: ["{A} appoggia l'orecchio alla radio e parte una scarica: fischio nelle orecchie tutto il pomeriggio."],
        male: ["La radio capta le ricette della nonna di un villaggio: {A} prende appunti e non parte mai più."]
      },
      fuga: {
        ok: ["{A} allunga l'antenna con una liana e il segnale sale: dall'altra parte qualcuno dice «Ti sento».",
          "{A} trova il canale giusto: una voce di guardacoste annota le coordinate e promette una lancia."],
        perde: ["Un'onda bagna la radio di {A}: ora dice solo «glu glu». Fine delle trasmissioni."],
        ferito: ["{A} gira la manopola fino a spellarsi il pollice: cerotto di foglia e ronzio nell'orecchio."],
        male: ["{A} apre una radio libera dell'isola, con la sigla e gli sponsor. Gli ascoltatori sono granchi fedeli."]
      },
      finale: ["La radio becca un taxi del mare: {A} detta l'indirizzo di casa e parte il tassametro. ¦ Si torna.",
        "La capitaneria gracchia «Resta lì»: arriva un gommone con un termos di brodo e {A} è a casa per cena."] },
    "Idrovolante da Rimettere in Moto": { tag: "r",
      nave: {
        ok: ["{A} fa girare l'elica a mano: la nave sente il rombo e il comandante saluta col cappello. Torna domattina.",
          "{A} dà un calcio al motore: una nuvola nera sale al cielo e tre binocoli puntano sull'isola."],
        perde: ["{A} accende il motore, l'idrovolante parte senza pilota e raggiunge la nave. Loro contenti, noi un po' meno."],
        ferito: ["L'elica dà un colpetto al didietro di {A}: per tre giorni si mangia in piedi."],
        male: ["{A} usa l'ala dell'idrovolante come tettoia per guardare la nave. Ombra perfetta: nessuno si alza più."]
      },
      fuga: {
        ok: ["L'idrovolante corre sull'acqua e si stacca di due dita: {A} ride così forte che scappano i gabbiani.",
          "{A} trova il pezzo mancante nel nido di un pappagallo e lo scambia con un bottone. Il motore fa le fusa."],
        perde: ["L'idrovolante affonda con eleganza nella laguna: ora è casa di duecento pesciolini e {A} saluta."],
        ferito: ["{A} soffia nel tubo del carburante per liberarlo: sapore di benzina fino a cena e pancia in rivolta."],
        male: ["L'idrovolante diventa il bar della spiaggia, con la cabina come cassa. {A} non stacca più: resta lì."]
      },
      finale: ["{A} decolla al terzo colpo, saluta il villaggio dall'alto e atterra nel campetto dietro casa.",
        "L'idrovolante regge giusto il tempo di atterrare in un lago di città: {A} scende e prende il tram."] },
    "Grande Falò sulla Scogliera": { tag: "r",
      nave: {
        ok: ["{A} alimenta il falò con foglie secche: fumo alto come un palazzo e la nave suona due volte.",
          "Il falò di {A} si vede dalla cabina del comandante, che scende in pigiama col binocolo. Segnato."],
        perde: ["Un'ondata gigante spegne il falò e si porta via tutta la legna. Il fuoco è perso, {A} fa la doccia."],
        ferito: ["{A} soffia sul fuoco con troppa energia: ciglia arricciate e naso color brace."],
        male: ["Il falò è perfetto per le grigliate: {A} invita il villaggio e rinvia la partenza a dopo cena. Ogni cena."]
      },
      fuga: {
        ok: ["{A} accatasta la legna a torre e il fuoco sale al primo colpo: la scogliera è un faro.",
          "{A} fa la prova del falò: un peschereccio rallenta e chiede a che ora è la grigliata. ¦ Segnati!"],
        perde: ["Una nuvoletta piove apposta sul falò, lo riduce in fumo, e se ne va. {A} le grida «Vergogna!»."],
        ferito: ["{A} porta la legna sulla scogliera a braccia piene: schiena a forma di virgola."],
        male: ["Il villaggio arriva coi marshmallow di cocco e nomina {A} custode del fuoco a vita. Niente partenze."]
      },
      finale: ["Il guardiano di un parco marino vede il falò, viene a fare la multa e riporta {A} a casa per pagarla.",
        "Un capitano vede il bagliore, pensa a una festa e accosta per unirsi. Riparte con {A} a bordo."] },
    "SOS con le Pietre": { tag: "",
      nave: {
        ok: ["{A} finisce la seconda S e un aereo fa un giro doppio: dal finestrino spunta un pollice alzato.",
          "La nave vede le pietre bianche di {A} e risponde con un SOS di asciugamani stesi: «Visto, ripassiamo»."],
        perde: ["Gli abitanti si prendono le pietre per il muretto del comitato feste. Di SOS resta solo una S, a {A}."],
        ferito: ["{A} solleva la pietra più grossa con la schiena dritta. La schiena dritta, però, è finita lì."],
        male: ["La nave legge «SOS», poi {A} aggiunge un cuore e un sole: pensano a un resort e tirano dritto per sempre."]
      },
      fuga: {
        ok: ["{A} cambia le pietre in frecce verso la spiaggia: un pescatore le segue e arriva a fare due chiacchiere.",
          "L'SOS è così grande che un pilota di linea lo fotografa: {A} ha già la sua pagina sul giornale di bordo."],
        perde: ["L'alta marea rimescola le pietre in «SO'» e basta. L'SOS non si fa più, {A} invece si fa un bagno."],
        ferito: ["{A} si siede su una pietra nera a mezzogiorno: ora cammina come un cowboy."],
        male: ["{A} allinea le pietre così bene che diventa un giardino zen. Chi guarda il cielo? Qui si medita per sempre."]
      },
      finale: ["Un satellite fotografa l'SOS di {A}: due giorni dopo un elicottero atterra proprio sulla prima S. A casa!",
        "Un geologo in crociera nota le pietre dal ponte: «Qualcuno le ha messe!». E {A} torna a casa gratis."] },
    "Canoa a Bilanciere": { tag: "",
      nave: {
        ok: ["{A} pagaia fino alla scia della nave: il mozzo lancia un ciao e un biscotto. Ora sanno.",
          "La canoa di {A} fa un'onda che lava solo il capitano: lui si asciuga e annota il nome del colpevole."],
        perde: ["Il bilanciere si stacca e la canoa si ribalta: {A} rientra a nuoto e la canoa continua da sola."],
        ferito: ["{A} pagaia così forte da fare un nodo ai muscoli del braccio. Ora saluta a scatti."],
        male: ["La canoa di {A} imbocca un fiume e sbuca in una valle bellissima. La pagaia diventa attaccapanni."]
      },
      fuga: {
        ok: ["{A} stringe il bilanciere con una liana: la canoa smette di girare in tondo. In baia è un evento.",
          "La canoa passa le onde grosse al primo colpo: {A} alza la pagaia e i delfini fanno da scorta."],
        perde: ["La canoa di {A} si incaglia sul corallo e si spacca in due: ecco due tavoli da picnic."],
        ferito: ["{A} si siede sul bilanciere per riposare: si gira, e il sedere va a mollo sui ricci."],
        male: ["Il villaggio vede {A} pagaiare e offre un posto in squadra. Si gioca ogni venerdì: chi può mancare?"]
      },
      finale: ["La canoa porta {A} fino a un peschereccio: cassette di pesce, un tè caldo e sbarco sotto casa.",
        "Una famiglia in barca scambia {A} per una guida: paga la visita con un passaggio fino a casa."] },
    "Telefono Satellitare": { tag: "",
      nave: {
        ok: ["Il telefono prende una tacca: {A} grida «Nave a destra!» e una voce risponde «Passiamo domani».",
          "{A} chiama la nave: risponde il cuoco, che annota la posizione sul menù. La nave ora sa dove guardare."],
        perde: ["Il telefono cade dalla scogliera mentre {A} cerca il segnale migliore. Era il suo ultimo «pronto»."],
        ferito: ["{A} tiene il telefono alto per un'ora: il braccio ora è lungo, stanco e fermo come un cartello."],
        male: ["Sul satellite risponde un call center. {A} fa la carta fedeltà, ascolta la musichetta e non riaggancia più."]
      },
      fuga: {
        ok: ["La batteria segna una tacca: {A} manda un messaggio con le coordinate e riceve un «ricevuto». Festa!",
          "{A} trova il segnale in cima alla collina, ma solo su un piede: «Vi cerchiamo!». La posa si tiene."],
        perde: ["Un pappagallo ruba il telefono a {A}, chiama i parenti e finisce la batteria. Addio chiamate."],
        ferito: ["{A} parla mezz'ora col sole in testa: ora ha il segno del telefono bianco sulla guancia."],
        male: ["{A} chiama la pizzeria: consegnano in canoa. Con la pizza a domicilio, l'isola non si lascia più."]
      },
      finale: ["{A} detta le coordinate alla zia, che chiama tutti: arrivano tre barche di parenti. Si torna a casa.",
        "La voce dice «Arriviamo» e arriva davvero: tre tecnici in gommone, moduli da firmare e {A} torna a casa."] },
    "Accordo coi Pescatori del Villaggio": { tag: "",
      nave: {
        ok: ["Il pescatore fischia verso la nave con due dita: il capitano risponde, {A} paga con una storia.",
          "{A} convince i pescatori a sventolare le reti tutti insieme: la nave nota la coreografia."],
        perde: ["I pescatori cambiano idea dopo un sogno di pesci parlanti: niente accordo, {A} beve l'ultimo tè."],
        ferito: ["{A} firma l'accordo stringendo la mano al più forte del porto: dita a fisarmonica."],
        male: ["I pescatori offrono a {A} la barca con turni d'uscita: la prima rete piena e addio partenza."]
      },
      fuga: {
        ok: ["I pescatori promettono a {A} un passaggio al mercato grande al prossimo mare buono.",
          "{A} impara a rammendare una rete: il capobarca è contento e mette una mappa sul tavolo."],
        perde: ["La barca dei pescatori va a una festa e {A} non è nella lista. Il patto si scioglie con un brindisi d'acqua."],
        ferito: ["{A} scarica le cassette di pesce e si porta a casa la schiena a ponte e un odore eterno."],
        male: ["La suocera del capo pescatore adotta {A} e il matrimonio di gruppo è la settimana dopo. Si resta."]
      },
      finale: ["I pescatori mantengono la parola e portano {A} al porto grande, con una cassa di pesce come regalo.",
        "La flotta del villaggio scorta {A} fino alla costa: sirene, fazzoletti e il portone di casa."] },
    "Riaccendere il Faro": { tag: "r",
      nave: {
        ok: ["{A} gira il faro puntandolo sulla nave: il capitano risponde con tre lampi e rallenta. Segno fatto.",
          "{A} fa lampeggiare «aiuto» e la nave risponde con la sirena: domani mandano una lancia."],
        perde: ["La lampada del faro fa «pop» proprio mentre la nave passa. Il faro torna a fare il mobile, e {A} saluta."],
        ferito: ["{A} fissa la lampada per controllare che funzioni. Funziona: per due ore vede solo cerchi verdi."],
        male: ["{A} si innamora del faro e ci fa il turno di notte: le navi ringraziano per la luce e tirano dritto."]
      },
      fuga: {
        ok: ["{A} pulisce il vetro del faro con la maglietta: di sera si vede fino all'isola vicina, che risponde.",
          "{A} fa la prova generale: un fascio di luce perfetto e il villaggio intero esce a ballarci sotto."],
        perde: ["La scala del faro cede un gradino alla volta. Il faro resta lassù, irraggiungibile, e {A} giù, sano."],
        ferito: ["{A} sale trecento scalini di corsa per accendere in tempo: le ginocchia chiedono le ferie."],
        male: ["{A} sistema il faro, ci mette il divano e la radio. Lì sopra si sta da re: nessuna nave è invitata."]
      },
      finale: ["Il faro acceso richiama una nave che non doveva passare: il capitano scende, {A} sale. Destinazione: casa.",
        "La guardia costiera: «Quel faro è spento dal 1960!». Vanno a vedere e {A} torna in città con loro."] },
    "Mappa delle Correnti": { tag: "",
      nave: {
        ok: ["{A} studia la mappa e accende un fumo nel punto esatto: la nave ci passa sopra e saluta.",
          "La nave arriva seguendo la corrente di {A}: il comandante guarda la mappa e prende nota del punto."],
        perde: ["Un pappagallo ritaglia il centro della mappa di {A}: ora le correnti non vanno da nessuna parte."],
        ferito: ["{A} legge la mappa al sole con un occhio chiuso: ora guarda il mondo di traverso."],
        male: ["La mappa indica una baia segreta piena di manghi: {A} la segue e non ne esce mai più."]
      },
      fuga: {
        ok: ["{A} butta un cocco in acqua e la mappa ha ragione: la corrente lo porta verso il porto.",
          "{A} gira la mappa e sul retro trova la rotta buona, tratteggiata, con scritto «di qua, fidati»."],
        perde: ["La mappa fa un volo e si incastra in cima a un baobab: {A} saluta il piano dalle radici."],
        ferito: ["{A} tiene la mappa troppo vicina al naso e inciampa in una radice: ginocchio tondo."],
        male: ["{A} si mette a disegnare mappe dell'isola con un righello di bambù. Chi parte prima di finire?"]
      },
      finale: ["La mappa porta {A} a un banco di pesca: i pescatori di un altro paese offrono il passaggio fino a casa.",
        "{A} segue la mappa fino a un faro abitato: il guardiano offre il telefono e la mattina si torna a casa."] },
    "Mongolfiera di Lenzuola": { tag: "",
      nave: {
        ok: ["{A} gonfia il lenzuolo a metà: dalla nave vedono un fantasma a righe e virano per curiosare.",
          "{A} manda su il pallone di lenzuola con un saluto ricamato: il capitano risponde sventolando la tovaglia."],
        perde: ["La mongolfiera parte senza cestino e senza {A}: la sua ultima rotta è un bucato nel cielo."],
        ferito: ["{A} attizza il fuoco sotto il lenzuolo e si scotta le sopracciglia: ora ha la faccia sorpresa a vita."],
        male: ["{A} vola fin sopra la valle più bella dell'isola, sbadiglia, atterra e rifà il letto con la mongolfiera."]
      },
      fuga: {
        ok: ["La mongolfiera di {A} si alza di due metri: il villaggio fa subito la fila per un giro.",
          "Le lenzuola cucite reggono: {A} fa la prova legata alla palma e vede la terraferma per la prima volta."],
        perde: ["Un gabbiano curioso becca la mongolfiera di {A}: fischio lungo, atterraggio morbido, ed è una tovaglia."],
        ferito: ["{A} cuce il lenzuolo di notte, al buio: ora l'ago ha una collezione di dita."],
        male: ["La mongolfiera si posa sul villaggio e la usano per il circo. {A} fa i numeri ogni sera: non parte più."]
      },
      finale: ["Una nave di curiosi insegue il lenzuolo volante, lo raccoglie con {A} dentro e rientra: si torna a casa.",
        "La mongolfiera scende sul ponte di una nave con un matrimonio: applausi, torta, e {A} torna a casa."] },
    "Catamarano di Barili": { tag: "",
      nave: {
        ok: ["{A} rema col catamarano fino alla scia: la nave suona e il cuoco grida che i barili li riconosce.",
          "Il catamarano di {A} rimbomba come una batteria: la nave sente il «bum bum» e vira per curiosità."],
        perde: ["I barili si slegano uno alla volta e prendono strade diverse. A {A} resta la corda, bellissima."],
        ferito: ["{A} rotola un barile sul piede: ora cammina col passo del pinguino."],
        male: ["{A} apre un barile, ci trova marmellata di guava e resta a fare colazione per il resto della vita."]
      },
      fuga: {
        ok: ["I barili tengono il mare come due paperelle: {A} fa un giro di baia e saluta la riva da lontano.",
          "{A} stringe le funi e monta un ombrellone: catamarano comodo, pronto per il mare buono."],
        perde: ["Un barile si apre in mare e la zattera diventa una botte sola: il viaggio è annullato, {A} torna a nuoto."],
        ferito: ["{A} si infila in un barile per controllare le crepe e non ne esce senza strizzarsi i fianchi."],
        male: ["Il catamarano arriva a un isolotto con un solo abitante, gentile e solitario: {A} resta a fargli compagnia."]
      },
      finale: ["Un mercantile nota i barili, li vuole e carica tutto, {A} compreso: consegna al porto di casa.",
        "Un cantiniere in barca riconosce i suoi barili, li rimorchia con {A} sopra e paga il treno fino a casa."] },
    "Boa col Segnale": { tag: "",
      nave: {
        ok: ["{A} lancia la boa: «bip, bip, bip» e la nave si ferma a chiedere chi parla così. Segnalato il punto.",
          "La boa di {A} lampeggia così a tempo che sul ponte ballano: il dj di bordo chiede di rifare il giro domani."],
        perde: ["Un leone marino adotta la boa come cuscino e la porta via. Il segnale si sposta, {A} no."],
        ferito: ["{A} spinge la boa al largo, controcorrente: la spalla fa «clac» e da allora saluta solo con la sinistra."],
        male: ["La boa fa «bip» tutta la notte: {A} si affeziona al ritmo, ci dorme accanto e della partenza non parla più."]
      },
      fuga: {
        ok: ["{A} sistema l'antennina con una forcina: la boa risponde con un bip allegro, qualcuno ascolta.",
          "La boa di {A} galleggia e suona perfetta: un pescatore la riconosce e porta la notizia in porto."],
        perde: ["La boa di {A} prende la corrente e va a segnalare con grande impegno il mare aperto ai pesci."],
        ferito: ["{A} si siede sulla boa per provarla: la boa si gira, e il sedere resta blu di vernice e freddo."],
        male: ["{A} scopre che il «bip» fa impazzire i gamberi: apre un'attività di pesca facile e resta."]
      },
      finale: ["Il segnale arriva a una nave di ricercatori: seguono i bip fino a {A} e offrono un passaggio fino a casa.",
        "La boa di {A} approda in porto col bigliettino: il guardacoste parte subito e si torna a casa."] },
    "Rotta delle Navi da Crociera": { tag: "",
      nave: {
        ok: ["{A} si piazza sulla rotta delle crociere: il capitano vede il saluto e promette una sosta al ritorno.",
          "Passa la crociera e {A} parte con la ola, un braccio dopo l'altro: il ponte la continua. Visti!"],
        perde: ["La compagnia cambia rotta per il prezzo del carburante: di qui non passa più nessuno. {A} lo scopre tardi."],
        ferito: ["{A} aspetta la nave sotto il sole di mezzogiorno: ora ha il collo color bistecca."],
        male: ["La nave passa e lancia il buffet avanzato: {A} scopre che succede ogni giovedì e non si fa più salvare."]
      },
      fuga: {
        ok: ["{A} segna sulla sabbia gli orari di passaggio: ora sa che la prossima è di quelle buone.",
          "Una scialuppa di crociera fa un giro di prova e saluta {A} con una fetta di torta: ci si rivede."],
        perde: ["Le navi passano dietro l'isola: il punto di avvistamento di {A} non serve più a nessuno."],
        ferito: ["{A} corre dietro la nave sulla spiaggia e prende un riccio con l'alluce."],
        male: ["L'animatore della crociera scrittura {A} per lo spettacolo sull'isola: la nave riparte, il palco no."]
      },
      finale: ["La crociera si ferma per un bagno di mezzanotte e {A} sale a bordo col pigiama: casa in cinque giorni.",
        "Il capitano sulla rotta riconosce il nome di {A} dal manifesto dei dispersi: virata e ritorno a casa."] },
    "Localizzatore del Capitano": { tag: "",
      nave: {
        ok: ["Il localizzatore lampeggia verde: {A} lo alza verso la nave e il ponte risponde «ricevuto, a domani!».",
          "{A} trova il tasto giusto e la nave riceve un punto sulla mappa con scritto «qui c'è fame di casa»."],
        perde: ["Un granchio scippa il localizzatore a {A} e se lo porta nella tana. Il segnale è sotto la sabbia."],
        ferito: ["{A} preme il tasto rosso senza leggere: la sirena parte nell'orecchio e il fischio resta fino a cena."],
        male: ["Il localizzatore segna «Hawaii». {A} si convince, si mette la ghirlanda e non si muove più."]
      },
      fuga: {
        ok: ["{A} risparmia la batteria: la luce resta fissa e, in qualche ufficio, qualcuno la guarda.",
          "{A} lega il localizzatore al pappagallo più alto: il segnale va fortissimo e il pappagallo pure."],
        perde: ["Il localizzatore di {A} sospira «fine batteria». Ora è un fermacarte molto serio."],
        ferito: ["{A} rincorre il segnale migliore tra le rocce e torna con un ginocchio grande come un melone."],
        male: ["{A} guarda sul display il puntino di casa propria, poi l'amaca. Spegne tutto: il puntino può aspettare."]
      },
      finale: ["Il puntino lampeggia in capitaneria: «Ma è il localizzatore del capitano!». Elicottero, e {A} è a casa.",
        "Il capitano segue il segnale per riprendersi l'aggeggio: ci trova pure {A} e offre il ritorno."] },
    "Barca a Remi": { tag: "",
      nave: {
        ok: ["{A} rema fino a mezzo miglio dalla nave e sventola il remo: il timoniere risponde con la mano.",
          "{A} rema così storto che la nave si ferma per capire dove va. Un marinaio grida: «L'altro remo!»."],
        perde: ["Un remo scivola e va per la sua strada: con uno solo la barca fa il girotondo, e {A} la abbandona."],
        ferito: ["{A} rema due ore e ora ha le mani come due prugne secche."],
        male: ["La barca si arena su una spiaggia con una capanna già pronta: {A} si siede e non si alza più."]
      },
      fuga: {
        ok: ["{A} rema cantando a squarciagola: la barca fila dritta, forse per arrivare prima alla fine della canzone.",
          "{A} tura il buco con la resina: la barca non beve più e fa un giro di collaudo fino alla barriera."],
        perde: ["La barca si rompe sugli scogli e diventa una bella panca con due posti. {A} occupa il primo."],
        ferito: ["{A} si dà il remo sull'alluce al primo colpo: urlo che sveglia i pappagalli."],
        male: ["{A} porta a spasso i turisti nella laguna, con tariffa in cocco: l'attività va troppo bene per partire."]
      },
      finale: ["{A} rema in mezzo a una gara di pesca: chi vince, di ottimo umore, offre un panino e il ritorno a casa.",
        "La barca di {A} urta uno yacht: il padrone scende furioso, poi si commuove e riporta tutti a casa."] },
    "Specchio per i Segnali": { tag: "",
      nave: {
        ok: ["{A} spara il sole negli occhi del capitano, che si arrabbia e viene a vedere. Missione riuscita.",
          "Tre lampi, tre risposte: la nave usa il suo specchio e {A} capisce che hanno capito. Domani tornano."],
        perde: ["Una gazza si innamora dello specchio e lo porta sul nido per truccarsi. {A} saluta il riflesso."],
        ferito: ["{A} controlla lo specchio puntandoselo in faccia: ora ha il naso color peperone."],
        male: ["{A} si guarda nello specchio, ammira quell'abbronzatura e decide che qui si sta benissimo."]
      },
      fuga: {
        ok: ["{A} lucida lo specchio con la manica: ora si vede da un'isola all'altra, e l'altra risponde.",
          "La prova riesce: lo specchio di {A} abbaglia un pescatore lontano, che urla «Spegni, sto pranzando!»."],
        perde: ["Lo specchio di {A} scivola sugli scogli e va in mille pezzi: ci esce una collanina di conchiglie."],
        ferito: ["{A} insegue un raggio per tutta la spiaggia senza guardare a terra: spina nel tallone."],
        male: ["Un abitante chiede lo specchio per farsi la barba. La fila arriva al mare: {A} apre bottega da barbiere."]
      },
      finale: ["Il lampo di {A} finisce nel binocolo di una guida di uccelli rari: arriva in barca e si torna a casa insieme.",
        "Un velista nota uno sbrilluccichio: «Sarà un tesoro». Trova {A}, resta un po' deluso e porta tutti a casa."] },
    "Deltaplano di Bambù": { tag: "",
      nave: {
        ok: ["{A} plana sopra la nave col deltaplano: il capitano alza gli occhi e il cuoco fa volare il cappello.",
          "{A} sfiora le antenne della nave col deltaplano e ruba l'attenzione al buffet. Mai successo a nessuno."],
        perde: ["Una folata si porta via il deltaplano senza pilota: {A} resta a terra a guardare i suoi ex bambù."],
        ferito: ["{A} atterra di faccia su una duna: ha la sabbia nelle sopracciglia e il naso schiacciato."],
        male: ["{A} vola sopra il villaggio e trova la terrazza più bella che esista: atterra e si registra."]
      },
      fuga: {
        ok: ["{A} plana dalla collina fino alla spiaggia in perfetto stile: il collaudo è passato.",
          "{A} rattoppa le ali con foglie di banano: pronto per un volo lungo, il vento fa i complimenti."],
        perde: ["Il deltaplano di {A} si spacca con un «crac» secco: ora fa da tettoia alla cucina."],
        ferito: ["{A} si impiglia nella liana al decollo: polsi a braccialetto per tutta la sera."],
        male: ["{A} apre una scuola di volo sull'isola, e le lezioni sono prenotate fino a Pasqua dell'anno prossimo."]
      },
      finale: ["Dal peschereccio vedono un uccello enorme cadere in mare: è {A}, che asciuga le ali e torna a casa con loro.",
        "Il deltaplano atterra sulla piscina di una crociera: applausi, accappatoio e {A} resta a bordo fino a casa."] },
    "Gommone a Motore": { tag: "",
      nave: {
        ok: ["Passa una nave: {A} le taglia la scia col gommone, e il cuoco dal ponte grida che avvisa il capitano.",
          "Col gommone a tutto gas, {A} disegna un cerchio di schiuma davanti alla prua: dal ponte scatta la foto. ¦ Ora esistiamo."],
        perde: ["Il gommone non era legato: parte verso la nave senza nessuno a bordo, e {A} agita le braccia a riva."],
        ferito: ["Al fischio della nave {A} dà gas, salta sull'onda e ricade sul tubolare: coccige in sciopero."],
        male: ["Dal ponte salutano il gommone come una gita organizzata. {A} ricambia: la nave va e l'isola diventa casa."]
      },
      fuga: {
        ok: ["Il motore parte al terzo strappo: {A} supera la barriera, gira la boa e torna. La via di fuga c'è.",
          "Prima di partire {A} controlla la benzina col bastone: basta per due isole. Si parte appena cala il vento."],
        perde: ["Il gommone trova lo spuntone di corallo, fa «pssss» e diventa il telo mare più grande di {A}."],
        ferito: ["{A} gonfia a fiato il tubo floscio del gommone: alla fine gira la testa e si cammina di traverso."],
        male: ["{A} fa il giro di prova e scopre una baia con l'acqua calda: getta l'ancora e ci prende la residenza."]
      },
      finale: ["Il gommone di {A} arriva sputacchiando al porto turistico: il benzinaio fa il pieno e si va dritti a casa.",
        "La Capitaneria ferma il gommone per eccesso di ciabatte: scorta fino in città e {A} rivede il divano."] },
    "Moto d'Acqua": { tag: "r",
      nave: {
        ok: ["La nave passa e {A} le sfreccia accanto in moto d'acqua: un bambino insiste finché il comandante guarda.",
          "Impennata sull'onda davanti alla nave: {A} strappa un «ooooh» a tutto il ponte, che segna la posizione."],
        perde: ["Su un'onda la moto d'acqua scarica {A} e prosegue senza pilota fino alla nave: se la tengono i mozzi."],
        ferito: ["{A} insegue la nave in moto a bocca aperta: tre moscerini, mezzo litro di mare e una tosse da foca."],
        male: ["Che curve, che schizzi: {A} si dimentica della nave e passa il resto della vita a fare giri nella baia."]
      },
      fuga: {
        ok: ["{A} asciuga la candela della moto sul sasso caldo e il motore ruggisce: domani si punta al largo.",
          "Giro di prova in moto d'acqua: {A} trova il canale tra gli scogli e lo segna con due boe di cocco."],
        perde: ["La moto d'acqua ingoia un'alga lunga come una sciarpa, tossisce e va a dormire sul fondo davanti a {A}."],
        ferito: ["La moto di prova scatta prima del previsto e {A} fa un tuffo di pancia: ombelico rosso semaforo."],
        male: ["Il villaggio prenota un giro in moto, poi un altro: {A} ha l'agenda piena e la partenza salta."]
      },
      finale: ["La moto d'acqua sbuca in una spiaggia affollata: il bagnino fischia e {A} è a due fermate da casa.",
        "Con l'ultima goccia di benzina {A} si aggancia a un traghetto e si fa trainare fino in città."] },
    "Elicottero dei Turisti": { tag: "r",
      nave: {
        ok: ["Mentre passa la nave, {A} fa segno all'elicottero del tour: il pilota avvisa il capitano via radio.",
          "I turisti in elicottero filmano {A} che sbraccia verso la nave: il video stasera lo vede tutta la crociera."],
        perde: ["Il pilota preferisce le balene alla spiaggia, cambia giro turistico e l'elicottero non passa più da {A}."],
        ferito: ["Le pale dell'elicottero alzano la sabbia: {A} ne mangia un piatto e strizza gli occhi fino a sera."],
        male: ["I turisti scambiano {A} per una comparsa della gita: foto, applauso e via, nessuno torna indietro."]
      },
      fuga: {
        ok: ["L'elicottero si posa per la sosta bagno: {A} strappa al pilota la promessa di un posto al prossimo giro.",
          "{A} spiana la spiaggia e traccia una grande H con le alghe: il pilota approva col pollice dal finestrino."],
        perde: ["Atterrando, l'elicottero becca un nido di vespe: il pilota giura di non tornare mai e {A} saluta il tour."],
        ferito: ["{A} si aggrappa al pattino mentre decolla e molla dopo un metro: caviglia a polpetta."],
        male: ["Il pilota si ferma per un tuffo e {A} gli fa da guida: l'affare va così bene che casa può aspettare."]
      },
      finale: ["Sull'elicottero si libera un posto per un turista col mal d'aria: {A} sale al volo e atterra in città.",
        "Il pilota conta i posti, uno è di troppo: fa scendere {A} proprio sotto casa. ¦ Tour finito."] },
    "Nave Cargo delle Banane": { tag: "",
      nave: {
        ok: ["{A} sbuccia una banana e la sventola: il mozzo del cargo, fiero del suo carico, la riconosce e saluta.",
          "Passa il cargo giallo e {A} scrive AIUTO con le bucce sulla sabbia: il comandante rallenta e annota."],
        perde: ["Il cargo cambia frutta e si dà ai cocomeri su un'altra rotta: {A} resta a sbucciare ricordi."],
        ferito: ["Dal cargo lanciano un casco di banane in regalo e {A} lo prende di testa: bitorzolo da campione."],
        male: ["Il cargo scarica per sbaglio tre quintali di banane: {A} apre una frullateria e di ripartire non parla più."]
      },
      fuga: {
        ok: ["{A} impara a memoria l'orario del cargo dalle bucce in mare: passa al tramonto, vicinissimo agli scogli.",
          "Pagaiata di prova fino alla rotta del cargo: {A} lascia un messaggio su una boa e il mozzo lo pesca."],
        perde: ["Le banane maturano tutte in un colpo, il cargo inverte la rotta di corsa e {A} perde il passaggio."],
        ferito: ["{A} mangia venti banane per avere la forza di nuotare fino al cargo: pancia a tamburo, si va piano."],
        male: ["Il capitano cerca qualcuno che curi un bananeto sull'isola: {A} firma e ci fa la casa in mezzo."]
      },
      finale: ["Il cargo accosta per fare acqua: {A} si accomoda tra le casse gialle e sbarca nel porto di città.",
        "Al mozzo del cargo serve chi conti le banane: {A} conta fino al porto di casa, poi scende col premio."] },
    "Galeone da Rimettere a Galla": { tag: "",
      nave: {
        ok: ["{A} issa sul galeone insabbiato una bandiera di lenzuola: dalla nave guardano col binocolo e rispondono.",
          "{A} spara foglie secche dal cannone del galeone: la nave si ferma a chiedere che cosa fosse quel «puf»."],
        perde: ["{A} scuote l'albero per farsi vedere dalla nave: il galeone si sbriciola in un mucchio di legna."],
        ferito: ["Sul ponte marcio del galeone {A} sfonda un'asse fino al ginocchio: coscia piena di schegge."],
        male: ["La nave passa e {A} è nel baule del pirata a provare cappelli. Vita da capitano: casa addio."]
      },
      fuga: {
        ok: ["{A} tappa i buchi del galeone con resina e calzini: la marea lo solleva di una spanna. Si muove!",
          "Con le funi e due palme come argano, {A} tira su l'albero di poppa: il galeone ha l'aria di una nave vera."],
        perde: ["Il galeone galleggia per un minuto glorioso e poi si siede sul fondo, senza portarsi via {A}."],
        ferito: ["{A} gira il timone del galeone, che è durissimo: polso slogato e faccia da lupo di mare."],
        male: ["{A} trova in cabina un letto a baldacchino col diario del pirata: partenza annullata, si dorme qui."]
      },
      finale: ["Il galeone entra in porto cigolando: un museo compra il relitto e {A} torna a casa con la mancia.",
        "La troupe di un film pirata vede il galeone, lo filma tutto e per ringraziare riporta {A} a casa."] },
    "Sommergibile da Riparare": { tag: "",
      nave: {
        ok: ["Passa una nave: {A} alza il periscopio del sommergibile, ci lega un calzino rosso e dal ponte rispondono.",
          "{A} soffia nel tubo acustico del sommergibile: il muggito arriva alla nave, che rallenta per capire."],
        perde: ["{A} si immerge per sbucare davanti alla nave, ma il portello si stacca: il sommergibile resta sul fondo."],
        ferito: ["La nave passa e {A} scatta su per la scaletta del sommergibile: testata sul portello, bernoccolo enorme."],
        male: ["Sott'acqua {A} si incanta davanti a mille pesci: quando riemerge, la nave è un puntino lontano."]
      },
      fuga: {
        ok: ["{A} tappa l'ultimo buco del sommergibile con la gomma delle ciabatte: prima immersione riuscita.",
          "Il motore del sommergibile parte al quinto giro di manovella: {A} fa il giro della baia senza bagnarsi."],
        perde: ["{A} dimentica il portello aperto per far entrare aria: entra il mare e il sommergibile va giù."],
        ferito: ["{A} pedala per far girare l'elica del sommergibile: crampo al polpaccio e camminata da fenicottero."],
        male: ["{A} scopre che il sommergibile tiene le bibite fresche: ci si siede accanto e di partire non parla più."]
      },
      finale: ["Il sommergibile di {A} riemerge nel porto di città, in mezzo ai pedalò: applausi e taxi per casa.",
        "Riparato l'ultimo bullone, {A} naviga sott'acqua fino al molo di casa e suona il campanello col periscopio."] },
    "Windsurf a Due Posti": { tag: "",
      nave: {
        ok: ["{A} si alza sul windsurf e fa sbattere la vela rossa: il marinaio di vedetta la vede e avvisa il comando.",
          "Col windsurf {A} si affianca alla nave e grida il nome dell'isola: l'ufficiale se lo scrive sul braccio."],
        perde: ["Una raffica strappa il windsurf dalle mani di {A}: la tavola vola in mare aperto e non torna più."],
        ferito: ["Passa la nave e l'albero del windsurf gira di colpo: l'orecchio di {A} diventa viola."],
        male: ["{A} impara a volare sulle onde col windsurf: fermarsi per la nave rovinerebbe il divertimento. Si resta."]
      },
      fuga: {
        ok: ["{A} cuce la vela del windsurf con le alghe: regge tutto il giro della barriera. Domani si va al largo.",
          "Prova col windsurf: {A} scopre la corrente che porta al mare aperto e la segna con una boa di cocco."],
        perde: ["La tavola del windsurf urta uno scoglio e si spacca in due: {A} torna a nuoto con un pezzo per braccio."],
        ferito: ["{A} tiene la vela del windsurf contro vento per un'ora: braccia molli come spaghetti cotti."],
        male: ["Il secondo posto del windsurf va a ruba: {A} fa lezioni al villaggio e l'agenda è piena fino a Natale."]
      },
      finale: ["Il windsurf di {A} arriva a una spiaggia piena di turisti: il bagnino chiede il biglietto. Civiltà!",
        "Col pescatore sul secondo posto a indicare la strada, {A} arriva col windsurf sotto il faro del suo paese."] },
    "Peschereccio di Passaggio": { tag: "",
      nave: {
        ok: ["{A} fischia a un peschereccio, che suona la campana e corre dietro alla nave per avvisarla.",
          "{A} sventola dal peschereccio una rete di sardine: la nave fischia e promette di dirlo in porto."],
        perde: ["Il peschereccio vede un banco di tonni e parte a razzo: {A} guarda da terra la nave che sfila."],
        ferito: ["{A} afferra la fune del peschereccio per inseguire la nave: la corda scorre tra le dita e brucia le mani."],
        male: ["I pescatori offrono pesce fritto a {A} mentre passa la nave: nessuno si alza da tavola, e addio nave."]
      },
      fuga: {
        ok: ["Il capitano del peschereccio accetta di portare {A} in cambio di aiuto con le reti: si parte col bel tempo.",
          "{A} rammenda le reti tutto il mattino: il capitano del peschereccio promette un posto a bordo."],
        perde: ["{A} sbaglia e libera tutto il pescato: il capitano del peschereccio se ne va offeso e non torna."],
        ferito: ["Sul peschereccio {A} tira su le reti: un granchio pizzica il pollice e non molla."],
        male: ["Il capitano cerca un socio che venda pesce a riva: {A} apre il banco sull'isola e sposta casa lì."]
      },
      finale: ["Il peschereccio attracca al mercato: {A} scende tra le cassette e prende il bus, profumando di sardina.",
        "Finita la stagione, il peschereccio porta {A} al porto di casa con una cassetta di acciughe in regalo."] },
    "Barca dei Sub": { tag: "",
      nave: {
        ok: ["{A} chiede ai sub il razzo di segnalazione: sale rosso sopra la nave e il comandante risponde col clacson.",
          "I sub riemergono proprio sotto la nave reggendo un cartello scritto da {A}: dal ponte lo fotografano."],
        perde: ["La barca dei sub riparte per inseguire una tartaruga gigante: {A} la vede sparire dietro il capo."],
        ferito: ["{A} corre verso i sub con le pinne ai piedi per indicare la nave: inciampa e finisce di faccia nella sabbia."],
        male: ["{A} prova la maschera dei sub: sotto ci sono coralli stupendi e, quando riemerge, la nave è già passata."]
      },
      fuga: {
        ok: ["{A} ripesca un'ancora persa dai sub: per ringraziare segnano l'isola sulla mappa e promettono di tornare.",
          "{A} impara a gonfiare le bombole sulla barca dei sub: il capogruppo promette un posto a bordo."],
        perde: ["{A} lancia la cintura di piombo sul gommone dei sub e lo buca: offesi, se ne vanno per sempre."],
        ferito: ["La maschera dei sub è troppo stretta: a {A} resta il segno ovale in faccia, tipo panda."],
        male: ["I sub cercano qualcuno che faccia la guida ai coralli: {A} accetta, muta addosso, e rimane sull'isola."]
      },
      finale: ["La barca dei sub rientra in porto con {A} tra le bombole, in una muta di tre taglie più grande.",
        "I sub tornano in città per ricaricare le bombole: {A} sale con loro e scende sotto casa."] },
    "Messaggio in Codice Morse": { tag: "",
      nave: {
        ok: ["{A} batte SOS in Morse con un coperchio al sole: il lampo colpisce la nave e rispondono con la lampada.",
          "La sera {A} fischia in Morse verso la nave: un vecchio marinaio capisce e risponde a colpi di sirena."],
        perde: ["{A} sbaglia un punto e una linea: la nave capisce «tutto bene», saluta e se ne va. Codice bocciato."],
        ferito: ["{A} batte il Morse sul tronco per farsi sentire dalla nave: a forza di colpi ha le nocche viola."],
        male: ["La nave risponde in Morse «allora restate pure»: {A} ci pensa su e decide che è un buon consiglio."]
      },
      fuga: {
        ok: ["{A} allena il Morse tutta la mattina e stavolta il faro lontano risponde: ora sanno che c'è qualcuno.",
          "Con due bastoni {A} manda il Morse all'isola vicina: arriva la risposta con l'orario del primo battello."],
        perde: ["Il libretto del codice Morse cade nel fuoco: {A} ricorda solo la E, e con la sola E non si va lontano."],
        ferito: ["{A} fa lampi in Morse con uno specchietto e si acceca da sé: per un'ora vede macchie verdi."],
        male: ["Sull'isola rispondono al Morse solo i picchi: {A} chiacchiera con loro tutto il giorno, e la nave va."]
      },
      finale: ["Un radioamatore in pensione sente il Morse di {A}, chiama la guardia costiera e arriva un motoscafo.",
        "Il capitano decifra il Morse, «venitemi a prendere»: gira la nave e {A} sbarca dove abita."] },
    "Nave Scuola dei Marinai": { tag: "r",
      nave: {
        ok: ["{A} sale sul pennone della nave scuola e suona il fischietto: la nave di passaggio risponde a bandierine.",
          "Gli allievi fanno il saluto in fila con {A} sul ponte della nave scuola: la nave di passaggio risponde."],
        perde: ["La nave scuola ha l'esame alle undici: issa le vele e se ne va mentre {A} sta ancora facendo il primo nodo."],
        ferito: ["{A} prova il nodo marinaro per chiamare la nave e si lega la mano alla ringhiera: polso gonfio."],
        male: ["{A} lucida la campana della nave scuola finché ci si specchia: intanto la nave di passaggio è sparita."]
      },
      fuga: {
        ok: ["{A} supera l'esame di nodi sulla nave scuola: il comandante promette una branda per il ritorno.",
          "Gli allievi fanno manovra di prova con {A} al timone: la nave scuola gira attorno all'isola senza urtare."],
        perde: ["{A} molla la corda sbagliata dell'ancora: la nave scuola va alla deriva e non ripassa più."],
        ferito: ["Sul sartiame della nave scuola {A} si arrampica a gran velocità: vertigini e gambe di budino."],
        male: ["{A} si allena coi nodi della nave scuola e ne fa un'amaca: ci sta così comodamente che la nave salpa."]
      },
      finale: ["La nave scuola rientra con {A} a bordo, medaglia di mozzo onorario al collo, e attracca sotto il balcone.",
        "Il comandante anticipa il rientro per la festa del porto: {A} sbarca tra banda, bandierine e mamma."] },
    "Yacht del Milionario": { tag: "",
      nave: {
        ok: ["{A} chiede al milionario di sparare i fuochi d'artificio dallo yacht: la nave si gira a guardare.",
          "Lo yacht suona la tromba d'oro a comando di {A}: la nave risponde col clacson e promette di ripassare."],
        perde: ["{A} rovescia il succo sul divano bianco dello yacht: il milionario salpa offeso e non si vede più."],
        ferito: ["{A} corre sul ponte lucido dello yacht per salutare la nave: scivola e atterra sul gomito."],
        male: ["Sullo yacht c'è la vasca con le bollicine: {A} ci si addormenta e la nave passa senza un saluto."]
      },
      fuga: {
        ok: ["{A} ride a tutte le barzellette del milionario, che lo invita a bordo per il giro verso il porto.",
          "Lo yacht fa la prova motori con {A} che pulisce l'elica: il capitano promette partenza col bel tempo."],
        perde: ["Il milionario si compra un'isola più bella e se ne va con lo yacht: a {A} resta solo un tovagliolo."],
        ferito: ["{A} prova il trampolino dello yacht e fa una panciata: pancia rossa come un'aragosta."],
        male: ["{A} scopre il guardaroba dello yacht, infila una vestaglia e va a oziare in spiaggia: lo yacht salpa."]
      },
      finale: ["Lo yacht molla gli ormeggi e {A} rientra in città in poltrona, con un cocktail di frutta in mano.",
        "Il milionario ha nostalgia del suo barbiere: fa rotta verso casa e lascia {A} sotto il portone."] },
    "Hovercraft dei Soccorsi": { tag: "r",
      nave: {
        ok: ["{A} grida aiuto nel megafono dell'hovercraft e la nave risponde: «Vi abbiamo sentito, avvisiamo tutti!».",
          "L'hovercraft gira in tondo sulla spiaggia con {A} che sbraccia: la sabbia che vola fa rallentare la nave."],
        perde: ["L'hovercraft si sgonfia come un canotto sullo scoglio a punta: {A} resta a guardare la nave andar via."],
        ferito: ["{A} si mette davanti alla ventola dell'hovercraft per chiamare la nave: chioma sparata e raffreddore."],
        male: ["I soccorritori vedono {A} col cocktail in mano, pensano a una vacanza e l'hovercraft va altrove."]
      },
      fuga: {
        ok: ["{A} rattoppa la gonna dell'hovercraft con la tenda: si solleva e fila sull'acqua per un giro di prova.",
          "L'equipaggio insegna a {A} la leva dell'hovercraft: primo giro intorno all'isola senza investire nessuno."],
        perde: ["{A} tira la leva sbagliata: l'hovercraft parte da solo, risale la giungla e sparisce tra le palme."],
        ferito: ["La ventola dell'hovercraft solleva una nuvola di sabbia: {A} ne ha negli occhi fino a domani."],
        male: ["{A} scopre con l'hovercraft una spiaggia rosa bellissima: ci pianta la tenda e delle navi non si cura più."]
      },
      finale: ["L'hovercraft scivola fin sulla piazza del porto con {A} a bordo: un vigile fa la multa. Che bello, casa!",
        "I soccorritori finiscono il turno e riportano {A} in città, sirena accesa e sandali bagnati."] },
    "Aliante da Rimontare": { tag: "",
      nave: {
        ok: ["{A} fa brillare la coda dell'aliante al sole sul tetto: la nave vede il lampo e rallenta per capire.",
          "Sull'ala dell'aliante, issata come un cartello, {A} scrive AIUTO col carbone: dal ponte leggono e salutano."],
        perde: ["Il vento della nave solleva l'aliante mezzo montato e lo porta in mare: {A} resta con la vite in mano."],
        ferito: ["{A} avvita l'ala dell'aliante con la nave all'orizzonte: la fretta finisce in un dito schiacciato."],
        male: ["{A} usa l'ala dell'aliante come tettoia: ombra così buona che la nave passa e nessuno si alza."]
      },
      fuga: {
        ok: ["{A} rimonta l'ultimo pezzo dell'aliante e lo prova dalla duna: vola venti metri. Domani si parte.",
          "{A} studia il vento dal promontorio e trova la corrente giusta per l'aliante: atterra morbido in sabbia."],
        perde: ["{A} monta l'ala dell'aliante al contrario: tuffo in mare, e dell'aliante restano solo pezzi galleggianti."],
        ferito: ["Volo di prova in aliante: {A} atterra nel cespuglio di more e sembra un puntaspilli."],
        male: ["Dall'alto {A} vede una valle piena di frutta: atterra lì, smonta l'aliante e ci fa la casetta."]
      },
      finale: ["L'aliante di {A} plana sull'autostrada vicino casa: un camionista offre subito un passaggio.",
        "Con la corrente calda l'aliante supera il mare: {A} atterra nel campo sportivo del paese."] },
    "Nave Oceanografica": { tag: "",
      nave: {
        ok: ["{A} indica un delfino agli studiosi della nave oceanografica: loro avvisano via radio la nave di passaggio.",
          "Gli scienziati puntano il sonar verso la nave e {A} parla al microfono: il comandante risponde."],
        perde: ["La nave oceanografica insegue una balena rara e se ne va senza {A}, che resta a salutare dalla riva."],
        ferito: ["{A} si sporge dalla ringhiera per salutare la nave: lo spruzzo arriva in faccia e brucia il naso."],
        male: ["Gli studiosi mettono {A} sotto esame come caso di adattamento all'isola: la ricerca non finisce mai."]
      },
      fuga: {
        ok: ["{A} aiuta a misurare l'acqua e il capo della spedizione ricambia: c'è un posto a bordo per il ritorno.",
          "{A} porta conchiglie rare alla nave oceanografica: in cambio gli studiosi promettono un passaggio."],
        perde: ["{A} rovescia il caffè sul computer di bordo: si spegne tutto e la nave va lontano a ripararsi."],
        ferito: ["{A} tocca la medusa nel secchio dei campioni per vedere se è viva: mano gonfia a palloncino."],
        male: ["La nave porta a riva un cucciolo di tartaruga: {A} si affeziona e non ha cuore di lasciare l'isola."]
      },
      finale: ["Finita la ricerca, la nave oceanografica torna in porto con {A} e tre secchi d'acqua da studiare.",
        "La scoperta di un pesce nuovo richiama la tv: {A} sbarca con gli scienziati e torna a casa da star."] },
    "Scialuppa della Nave": { tag: "",
      nave: {
        ok: ["{A} rema con la scialuppa verso la nave e alza il remo con una maglietta: dal ponte fanno ciao.",
          "Dalla scialuppa {A} spara l'ultimo razzo trovato sotto il sedile: la nave rallenta e gira la prua."],
        perde: ["La scialuppa imbarca acqua sotto gli occhi della nave e affonda: {A} torna a nuoto con un remo."],
        ferito: ["{A} rema forsennato verso la nave: vesciche sulle mani grandi come ciliegie."],
        male: ["{A} rema nella direzione sbagliata, approda in una caletta con l'amaca e decide che basta così."]
      },
      fuga: {
        ok: ["{A} riempie la scialuppa di cocchi e acqua: la prova di galleggiamento va bene, si parte presto.",
          "{A} tappa i buchi della scialuppa con la resina: stavolta non entra una goccia."],
        perde: ["Una marea notturna porta via la scialuppa non legata: {A} la vede sparire all'orizzonte."],
        ferito: ["{A} spinge in acqua la scialuppa a schiena curva: scrocc, e la schiena resta a punto interrogativo."],
        male: ["La scialuppa rovesciata diventa il più bel tetto dell'isola: {A} ci abita sotto e addio partenza."]
      },
      finale: ["La scialuppa di {A} finisce sulla rotta dei pescherecci: uno la traina fino al porto e si rientra.",
        "Remando e cantando, {A} arriva a un faro abitato: il guardiano offre il caffè e la corriera per casa."] },
    "Aquilone con la Scritta «Aiuto»": { tag: "",
      nave: {
        ok: ["L'aquilone di {A} svetta sopra la nave con un «AIUTO» enorme: il mozzo fa ciao e corre dal capitano.",
          "{A} fa fare all'aquilone il giro della morte: sul ponte urlano «bis!» e la nave rallenta per vederlo."],
        perde: ["Il filo si spezza e l'aquilone parte verso il mare aperto. A {A} resta in mano il rocchetto."],
        ferito: ["{A} corre all'indietro per farlo salire e si siede di schianto su un cactus. Lunga sera in piedi."],
        male: ["{A} fa volare l'aquilone, la nave passa e pazienza: ha trovato la passione della vita e resta sull'isola."]
      },
      fuga: {
        ok: ["L'aquilone fa vento perfetto: {A} lo porta così in alto che lo vedono dall'isola di fronte.",
          "{A} dipinge «AIUTO» ancora più grosso con il succo di mirtillo: la prova generale è un successo."],
        perde: ["Una gazza fa il nido nell'aquilone e depone le uova: {A} glielo lascia, con gli auguri."],
        ferito: ["Il filo dell'aquilone si arrotola attorno alle dita di {A}: ora ha mani a righe come un salame."],
        male: ["L'aquilone di {A} vince il torneo del villaggio: scuola di volo aperta, con allievi fino a marzo."]
      },
      finale: ["Due sposi in idrovolante leggono «AIUTO», pensano a un augurio, poi capiscono: {A} torna a casa con loro.",
        "L'aquilone finisce sul radar di un porto: «Che razza di aereo è?». Vanno a vedere e {A} torna a casa."] },
    "Costruire un Ponte": { tag: "",
      nave: {
        ok: ["{A} arriva col ponte di canne fino allo scoglio più al largo: la nave vede la passerella e rallenta.",
          "Il ponte di {A} regge due passi verso il mare e una bandiera: il capitano scrive «cantiere sull'isola»."],
        perde: ["Il ponte crolla asse dopo asse, con molta dignità. {A} raccoglie l'ultima tavola e ci si siede."],
        ferito: ["{A} si dà una martellata sul dito con un sasso: pollice grosso come un fico."],
        male: ["Il ponte si ferma a metà, in mezzo al mare: {A} ci mette sedia, canna da pesca e cassetta delle lettere."]
      },
      fuga: {
        ok: ["{A} pianta il quinto palo: il capo del villaggio collauda il ponte e fa avanti e indietro per sfizio.",
          "{A} intreccia le liane a regola d'arte: il ponte ondeggia ma porta un bel pezzo avanti."],
        perde: ["La marea si porta via le fondamenta: il ponte se ne va al largo e {A} fa ciao con la mano."],
        ferito: ["{A} misura la distanza a passi e a fine giornata la schiena chiede l'aiuto di un geometra."],
        male: ["Il villaggio fa del ponte il mercato del sabato e dà a {A} la bancarella migliore. ¦ Vale più di casa."]
      },
      finale: ["Il ponte arriva allo scoglio dove attracca il traghetto: {A} sale con le ciabatte e va a casa.",
        "Un ingegnere in crociera vede il ponte, si commuove e offre a {A} un passaggio fino al porto di casa."] },
    "Addestrare i Piccioni": { tag: "",
      nave: {
        ok: ["Il piccione di {A} plana sul ponte e firma il cappello del capitano: tutti guardano verso l'isola.",
          "{A} manda il piccione col biglietto: il marinaio lo legge, fa la carezza e rimanda un cracker e un «ok»."],
        perde: ["Il piccione vede il buffet della nave e non torna più, con tutti i colleghi dietro. {A} resta col becchime."],
        ferito: ["{A} insegna ai piccioni a decollare imitandoli: il collo ora fa solo «gru gru» in avanti."],
        male: ["I piccioni si affezionano a {A} e portano regali ogni mattina: chi lascia una colonia così devota?"]
      },
      fuga: {
        ok: ["Il piccione torna al fischio di {A}: primo successo, premio un chicco di riso e un inchino.",
          "{A} fa il giro dell'isola con i piccioni in formazione: uno sa già puntare il porto. Ci siamo."],
        perde: ["I piccioni fondano un sindacato e scioperano: volano solo per gli affari loro. {A} firma la resa."],
        ferito: ["Un piccione atterra sulla testa di {A} con le unghie fuori: piccolo scalpo di graffi."],
        male: ["{A} addestra i piccioni così bene che al villaggio li vogliono per le consegne: posto fisso sull'isola."]
      },
      finale: ["Il piccione di {A} bussa in capitaneria col biglietto al collo: parte la lancia e si torna a casa.",
        "Il piccione becca la finestra di mamma: lei capisce tutto, e per cena {A} è a casa."] },
    "Segnali di Fumo": { tag: "",
      nave: {
        ok: ["{A} manda tre nuvolette tonde: la nave le conta e risponde con tre colpi di sirena.",
          "Il fumo di {A} fa un cuore nel cielo: la nave vira e la capitana chiede a tutti chi sia il suo spasimante."],
        perde: ["{A} agita la coperta così tanto che il fuoco si spegne e le ultime braci finiscono in mare. Niente fumo."],
        ferito: ["{A} respira il fumo dalla parte sbagliata: tosse che fa eco sull'isola di fronte."],
        male: ["Il villaggio legge il fumo come un invito a cena: arrivano in trenta, ogni sera. {A} è ai fornelli."]
      },
      fuga: {
        ok: ["{A} studia i tipi di foglia: fumo bianco, denso, da manuale. Il prossimo avviso si vedrà bene.",
          "{A} fa la prova con due coperte e scrive mezza parola: un pescatore risponde con un fischietto."],
        perde: ["Il vento si porta il fumo nella giungla: si affumicano solo le banane, e {A} mette via la coperta."],
        ferito: ["{A} si scotta il naso mettendoci la testa sopra: ora si riconosce anche di notte."],
        male: ["Il fumo profuma così bene che un intero villaggio di pipe e tè apre lì sotto: {A} non se ne va più."]
      },
      finale: ["La guardia forestale arriva in motoscafo con l'idrante, spegne tutto e riporta {A} a casa.",
        "Un aereo scambia la nuvola per un segnale di SOS e chiama i soccorsi: {A} è a casa entro sera."] },
    "Bandiera sulla Palma": { tag: "",
      nave: {
        ok: ["{A} sventola la bandiera dalla palma: la nave suona due volte e promette di ripassare.",
          "La bandiera di {A} è di mutande a pois: il capitano punta il binocolo e prende nota."],
        perde: ["La bandiera di {A} vola via al primo soffio, atterra su una tartaruga e parte al largo."],
        ferito: ["{A} si arrampica sulla palma e scende scivolando sul tronco: pancia a strisce tutta la settimana."],
        male: ["{A} fissa la bandiera, si siede sotto l'ombra e proclama la Repubblica della Palma. La nave non conta."]
      },
      fuga: {
        ok: ["{A} issa la bandiera sulla palma più alta: da una barca lontana qualcuno fa il saluto militare.",
          "La bandiera resiste al vento di prova: {A} fa l'alzabandiera col fischietto e due pappagalli sull'attenti."],
        perde: ["Una scimmia si innamora della stoffa, se la mette come mantello e sparisce. {A} saluta il mantello."],
        ferito: ["{A} inchioda la bandiera con un cocco come martello: ora il pollice è viola e gigante."],
        male: ["La bandiera attira il villaggio, che chiede a {A} di fare il portabandiera fisso. Divisa compresa."]
      },
      finale: ["Un elicottero vede la bandiera e scende: «Chi ha messo il bucato lassù?». {A} sale e torna a casa.",
        "Un comandante riconosce i colori della squadra di casa sua: ferma la nave e porta {A} fino al molo."] },
    "A Nuoto da uno Scoglio all'Altro": { tag: "",
      nave: {
        ok: ["{A} nuota fino allo scoglio più vicino alla rotta e saluta con una mano: la nave risponde.",
          "{A} fa la stella a galla sulla rotta: il capitano rallenta, chiede «Tutto bene?» e prende nota."],
        perde: ["La corrente si mangia lo scoglio di mezzo: senza tappa il percorso non esiste più. {A} torna indietro."],
        ferito: ["{A} nuota a stile libero un'ora e ora le spalle sono grosse come meloni gonfi."],
        male: ["{A} raggiunge uno scoglio con spiaggetta privata e albero di fichi. Le navi, da lì, sono solo panorama."]
      },
      fuga: {
        ok: ["{A} trova una tappa nuova a metà strada: ora la traversata si fa in tre comodi tratti.",
          "{A} fa le bracciate col ritmo di un delfino: arriva allo scoglio grande e torna col sorriso."],
        perde: ["La marea copre lo scoglio di arrivo: il piano non ha più un posto dove mettere i piedi, {A} si asciuga."],
        ferito: ["{A} si siede sullo scoglio per riprendere fiato: il riccio che c'era lì si presenta subito."],
        male: ["{A} si affeziona a uno scoglio a forma di poltrona e lo arreda: non si sposta più."]
      },
      finale: ["Un bagnino in pedalò vede nuotare troppo al largo, fischia, sgrida e riporta {A} fino a casa.",
        "Un traghetto di linea ripesca {A} al quarto scoglio: tè caldo e discesa al porto di casa."] },
    "Tronco Scavato": { tag: "",
      nave: {
        ok: ["{A} rema nel tronco fino a farsi vedere: il timoniere fa ciao e promette che al ritorno si ferma.",
          "Il tronco di {A} saltella tra le onde come un tappo: il mozzo corre a chiamare il capitano."],
        perde: ["Il tronco si gira a pancia in giù e scivola via: a {A} rimane in mano un bellissimo remo."],
        ferito: ["{A} scava il tronco con un sasso per ore e finisce con le dita a forma di cucchiaio."],
        male: ["Il tronco fa un'ottima culla: {A} si addormenta dentro con un cuscino di foglie e la nave non lo sveglia."]
      },
      fuga: {
        ok: ["Il tronco galleggia dritto: {A} fa tre giri di laguna senza bagnare i pantaloni. Collaudo superato.",
          "{A} intaglia una prua a testa di pesce: ora il tronco punta dritto al largo, serio e fiero."],
        perde: ["Il tronco si spacca in due con un «crac» da falegname: {A} ora ha due belle panche da spiaggia."],
        ferito: ["{A} rema controcorrente per provarlo: le braccia ora chiedono un mese di ferie."],
        male: ["{A} trasforma il tronco in fioriera coi fiori più belli dell'isola. Partire? Chi li annaffia poi?"]
      },
      finale: ["Un pescatore vede {A} a cavalcioni di un tronco che fa ciao: rimorchia tutto quanto fino a casa.",
        "Un falegname in crociera vede il tronco di {A}: «Che maestria!». Lo compra e paga il ritorno a casa."] },
    "Surf fino alla Terraferma": { tag: "",
      nave: {
        ok: ["{A} cavalca un'onda davanti alla nave: il ponte alza palette coi voti e chiede una seconda manche.",
          "{A} surfa la scia della nave, saluta con una mano e il mozzo grida «A presto!»."],
        perde: ["Un'onda si mangia la tavola in un solo boccone: {A} rientra a nuoto e ciao surf."],
        ferito: ["{A} cade di pancia dalla tavola: l'ombelico ha il disegno di un'onda."],
        male: ["{A} trova l'onda perfetta e decide di aspettare la gemella. La nave suona: «Zitti, arriva!»."]
      },
      fuga: {
        ok: ["{A} resta in piedi sulla tavola per dieci secondi: un record e una promessa per il mare grosso.",
          "{A} leviga la tavola con la sabbia: ora scivola che è una meraviglia, il prossimo giro è buono."],
        perde: ["La tavola di {A} si spezza in due: ora sono due belle mensole, e il surf è un ricordo."],
        ferito: ["{A} salta sulla tavola con slancio e finisce sulle caviglie a X."],
        male: ["{A} apre la prima scuola di surf dell'isola, con maestri granchi: agenda piena fino all'anno che viene."]
      },
      finale: ["Il campione di surf in allenamento al largo vede {A} su un'asse, fa i complimenti e offre il ritorno a casa.",
        "Una barca di fotografi insegue {A} sull'onda per la copertina, poi paga il viaggio di ritorno a casa."] },
    "Aspettare la Bassa Marea": { tag: "",
      nave: {
        ok: ["La marea si ritira fino al banco di sabbia vicino alla rotta: {A} saluta la nave a piedi asciutti.",
          "Spunta una secca enorme: {A} ci disegna frecce lunghissime e dalla nave arriva un grazie."],
        perde: ["La marea risale troppo in fretta e si porta via il banco di sabbia. {A} torna a riva a nuoto."],
        ferito: ["{A} aspetta la marea su uno scoglio a punte: il sedere ora ha lo stampo delle cozze."],
        male: ["{A} si siede ad aspettare la marea, poi il tramonto, poi la primavera. Sta benissimo così."]
      },
      fuga: {
        ok: ["{A} segna gli orari della marea su una conchiglia: ora ha una tabella precisa come un treno.",
          "La marea scopre una strada di sabbia: {A} va all'isolotto in ciabatte e non le bagna nemmeno."],
        perde: ["La secca sparisce sotto la marea: {A} cerca l'ufficio reclami del mare. È chiuso."],
        ferito: ["{A} cammina a piedi nudi nella secca e pesta un riccio pigro: tallone a puntaspilli."],
        male: ["La marea scopre la piscina naturale più bella del mondo: {A} ci entra e non ne esce più."]
      },
      finale: ["I cercatori di vongole, al largo per la bassa marea, trovano {A} sulla secca e offrono il ritorno a casa.",
        "Sulla secca {A} trova un barcone di gitanti incagliato: una spinta tutti insieme e si va a casa."] },
    "Pedalò": { tag: "",
      nave: {
        ok: ["{A} pedala con un asciugamano sventolante: la nave rallenta e il capitano chiede se va forte.",
          "Il pedalò di {A} gira in cerchi così strani che la nave si avvicina per capire: la posizione è segnata."],
        perde: ["Il pedalò di {A} si slega e va a pedalare al largo senza nessuno sopra. Resta un salvagente."],
        ferito: ["{A} pedala due ore senza fermarsi: le gambe ora camminano da sole, a ritmo di giro."],
        male: ["Il pedalò ha un tettuccio perfetto: {A} ci fa la siesta, le navi passano tutte e il pedalò diventa indirizzo."]
      },
      fuga: {
        ok: ["{A} pedala fino alla boa e ritorno: il pedalò regge e un delfino chiede di fare un giro.",
          "{A} olia la catena con olio di cocco: ora il pedalò fila come un treno e profuma di spiaggia."],
        perde: ["Un pedale si stacca e affonda: il pedalò fa solo giri su sé stesso e {A} ci rinuncia con un inchino."],
        ferito: ["{A} pedala in salita contro un'onda: crampo al polpaccio grande come una melanzana."],
        male: ["{A} apre il noleggio di pedalò per il villaggio: prenotazioni fino a Natale, mai una partenza."]
      },
      finale: ["{A} pedala col vento in poppa fino alla spiaggia di un hotel: cameriere, asciugamano e volo per casa.",
        "Una nave di turisti vede il pedalò in mezzo al mare: «Serve aiuto!». {A} sale e il viaggio finisce a casa."] },
    "Fuochi d'Artificio Fatti in Casa": { tag: "r",
      nave: {
        ok: ["{A} accende la miccia: un fiore rosa nel cielo e la nave risponde con un suono di tromba. Visti!",
          "Il razzo di {A} fa «puff» e poi una fontana verde: il capitano la scambia per festa e viene a curiosare."],
        perde: ["Il barattolo di polveri prende pioggia e diventa gelatina: {A} saluta lo spettacolo annullato."],
        ferito: ["Il petardo parte un attimo prima: {A} ha le sopracciglia bruciacchiate e l'aria sempre stupita."],
        male: ["I fuochi sono così belli che il villaggio vuole il bis ogni sabato: {A} ha l'agenda piena a vita."]
      },
      fuga: {
        ok: ["{A} prova con un solo cocco pieno di faville: la luce si vede fino all'orizzonte. Funziona!",
          "{A} mette a punto la miccia e il villaggio intero esce in pigiama ad applaudire la prova."],
        perde: ["Le faville di {A} partono tutte insieme in un solo botto stupendo. Razzi finiti."],
        ferito: ["{A} si allontana troppo tardi e ha il didietro di fumo: oggi si sta in piedi."],
        male: ["{A} apre una scuola di fuochi per il comitato feste: l'agenda è piena e la partenza va in fumo."]
      },
      finale: ["I fuochi scoppiano sopra una crociera: il comandante li prende per un invito e {A} torna a casa.",
        "I fuochi durano tre sere: un capitano viene a protestare e, pur di farli smettere, porta {A} a casa."] },
    "Zattera di Bottiglie": { tag: "",
      nave: {
        ok: ["La zattera tintinna sotto la nave: «Passa il gelataio?». Il capitano si affaccia e saluta {A}.",
          "{A} rema tra mille riflessi: la nave vede il luccichio e devia per dare un'occhiata."],
        perde: ["Un tappo salta, poi cento: la zattera si sgonfia piano e {A} rientra a nuoto con un tappo in mano."],
        ferito: ["{A} taglia il polpastrello col collo di una bottiglia: cerotto di foglia e tanto orgoglio."],
        male: ["La zattera è così comoda che {A} ci mette il salotto, in mezzo alla laguna. Di remare non se ne parla."]
      },
      fuga: {
        ok: ["{A} avvita i tappi uno per uno: collaudo senza una goccia dentro. Capolavoro.",
          "{A} aggiunge una fila di bottiglie e la zattera tiene un altro passeggero immaginario. Pronta."],
        perde: ["La zattera finisce in una corrente e va da sola verso il riciclo del mondo. {A} saluta."],
        ferito: ["{A} annoda liane fino a sera: a cena le dita sono uncini e il cocco si beve coi polsi."],
        male: ["{A} scambia bottiglie col villaggio e apre il banco del riciclo: nessuna voglia di partire."]
      },
      finale: ["Un netturbino del mare viene a ritirare tutte quelle bottiglie, trova {A} a bordo e il giro finisce a casa.",
        "Un peschereccio scambia il tintinnio per una campana e si avvicina: {A} torna a casa."] },
    "Arca di Valigie": { tag: "",
      nave: {
        ok: ["L'arca di valigie di {A} galleggia vicino alla nave: il comandante vede il suo bagaglio e si ferma.",
          "{A} fa sbandierare i calzini dall'arca: il ponte riconosce la valigia rosa e prende nota."],
        perde: ["Il mare si prende la valigia più grossa e l'arca si sgonfia tutta: {A} recupera un pantaloncino."],
        ferito: ["{A} chiude la cerniera dell'ultima valigia saltandoci sopra: la caviglia ora è un salame."],
        male: ["{A} apre le valigie, ci trova pigiama, cuscino e libri. Ora ha una camera completa: chi parte?"]
      },
      fuga: {
        ok: ["L'arca di valigie regge il peso di {A} e di un sacco di cocchi: collaudo con tanto di bottiglia.",
          "{A} lega le valigie con le cinture: la barca è brutta, ma fa un giro di baia senza perdere un calzino."],
        perde: ["Le scimmie aprono le cerniere di {A} in piena notte: l'arca si smonta e sfilano in camicie a fiori."],
        ferito: ["{A} trascina le valigie fino al mare e la schiena fa «ahi» a ogni rotella."],
        male: ["{A} apre il deposito bagagli dell'isola: ha clienti fissi e una targhetta d'oro. Non si muove più."]
      },
      finale: ["Un doganiere avvista l'arca e sale a bordo a controllare: scopre {A} e riporta tutti, valigie comprese.",
        "Un cargo scambia l'arca di valigie per merce smarrita e la issa a bordo: dentro c'è {A}, che torna a casa."] },
    "Vela di Magliette": { tag: "",
      nave: {
        ok: ["La vela di magliette sventola e la nave la scambia per una festa: tre suoni di sirena per {A}.",
          "{A} issa una vela di magliette con la scritta del concerto del 2019: il capitano la riconosce e saluta."],
        perde: ["Una folata stacca la maglietta più grande, poi le altre: la vela si spoglia, {A} raccoglie un calzino."],
        ferito: ["{A} annoda le maniche con troppa forza e ora ha i polsi a fiocco."],
        male: ["{A} decora la vela e la trova talmente bella che la appende come quadro e non parte più."]
      },
      fuga: {
        ok: ["La vela di {A} si gonfia al primo soffio: la zattera fa un bel tratto, con ciuffo nel vento.",
          "{A} cuce un'ultima maglietta e il vento applaude: la vela è grande il doppio."],
        perde: ["Le scimmie si mettono le magliette a una a una: la vela ora ha gambe. {A} saluta."],
        ferito: ["{A} si punge con un ago di pino ogni tre magliette: le dita sono tutte un puntino."],
        male: ["{A} inaugura una boutique di magliette per il villaggio: ordini fino alla prossima estate."]
      },
      finale: ["Una barca di campeggiatori scambia la vela per un bucato smarrito, accosta e riporta {A} a casa.",
        "La band in gita riconosce la maglietta del suo concerto: accosta e {A} torna a casa in tournée."] },
    "Aspettare la Regata Annuale": { tag: "",
      nave: {
        ok: ["{A} saluta la regata con un cocco in alto: il primo skipper giura che ripassa al ritorno.",
          "La regata legge i cartelli di {A}: l'ultima barca rallenta e lancia a riva un numero di telefono in bottiglia."],
        perde: ["La regata cambia percorso per colpa di un gabbiano sulla boa e non passerà più. {A} saluta il calendario."],
        ferito: ["{A} fa il tifo così forte che resta senza voce: ora parla solo a fischi di naso."],
        male: ["La regata premia il tifo di {A} con un posto fisso in prima fila, tutti gli anni, vita natural durante."]
      },
      fuga: {
        ok: ["{A} prende nota di ogni vela che passa: scopre che la regata gira proprio davanti alla spiaggia.",
          "{A} prepara il tavolo dei rifornimenti con acqua di cocco: i velisti lo vedono dalla barca. Applausi."],
        perde: ["La regata viene annullata per bonaccia e gli organizzatori si danno alle bocce. {A} si rassegna."],
        ferito: ["{A} si mette in piedi al sole per non perdere il passaggio: colpo di calore con le stelline."],
        male: ["La regata si ferma a mangiare sull'isola, {A} fa da chef e ogni anno cucina per loro. Niente ritorno."]
      },
      finale: ["Lo skipper ultimo in classifica imbarca {A} per fare peso: vince la regata e porta tutti a casa.",
        "La regata passa e {A} salta a bordo al volo: tre giorni di virate, coppa di latta e ritorno a casa."] },
    "Segnali con la Torcia": { tag: "",
      nave: {
        ok: ["{A} accende la torcia tre volte: la nave risponde con tre lampi. Messaggio ricevuto!",
          "{A} disegna un otto di luce nel buio e il capitano si affaccia in vestaglia: punto segnato."],
        perde: ["La torcia si spegne con un «clic»: pile finite, e il negozio più vicino è a tre oceani. {A} sbadiglia."],
        ferito: ["{A} si punta la torcia in faccia per controllare: ora vede cerchi verdi per un'ora."],
        male: ["{A} usa la torcia per le ombre cinesi e il villaggio paga lo spettacolo ogni sera. Carriera fatta."]
      },
      fuga: {
        ok: ["{A} trova un pezzo di specchio e la luce raddoppia: si vede fino all'orizzonte.",
          "{A} fa la prova di notte: un faro di un'altra isola risponde. C'è qualcuno!"],
        perde: ["Un pipistrello si innamora della torcia e la porta nella grotta. {A} va a letto a tentoni."],
        ferito: ["{A} fa i segnali fino all'alba: occhiaie a mandorla e braccio addormentato."],
        male: ["{A} scopre la grotta dei glow-worm con la torcia: è così bella che non ne esce più."]
      },
      finale: ["La guardia costiera risponde con il faro: un gommone nella notte e {A} è a casa per colazione.",
        "Un pilota segna quella lucina sul diario: la mattina dopo arriva un idrovolante e {A} torna a casa."] },
    "Corda fino all'Altra Isola": { tag: "",
      nave: {
        ok: ["{A} tira la corda fino al largo, proprio sotto la prua: la nave si ferma a chiedere cosa sia.",
          "La corda di {A} fa da stendino in mezzo al mare: il capitano vede i calzini e prende nota."],
        perde: ["Un polpo scambia la corda per una festa e la arrotola in tana. A {A} resta in mano un palmo."],
        ferito: ["{A} lancia la corda con troppa foga: spalla in sciopero fino a sera."],
        male: ["{A} scopre che dalla corda si va e si viene e apre il servizio funivia del villaggio. Orario pieno."]
      },
      fuga: {
        ok: ["{A} trova il nodo giusto e la corda arriva allo scoglio di mezzo: metà strada fatta.",
          "{A} fa la prova appendendo un cocco: scorre fino all'altra isola e qualcuno lo restituisce. C'è gente!"],
        perde: ["La corda si consuma sugli scogli e si spezza: di liane lunghe così non ce ne sono più, {A} fa nodi."],
        ferito: ["{A} si aggrappa alla corda senza guanti e ora ha due palmi rosso aragosta."],
        male: ["La corda arriva alle terme dell'altra isola: {A} si immerge fino al mento e ci resta per sempre."]
      },
      finale: ["Il guardiano dell'isola col porto trova {A} a penzoloni sulla corda, ride e paga il traghetto per casa.",
        "La corda di {A} blocca un'elica: il capitano protesta, poi offre il passaggio fino a casa."] },
    "Passaggio da una Balena": { tag: "",
      nave: {
        ok: ["La balena schizza davanti alla nave con {A} sul dorso: il mozzo, fradicio, va a chiamare il capitano.",
          "La balena di {A} fa un salto davanti al ponte: tutti fotografano e una nonna zooma sull'isola."],
        perde: ["La balena di {A} trova gamberetti irresistibili, saluta con la coda e non torna più."],
        ferito: ["{A} sale sulla balena, scivola sul dorso e piomba sulla coda: livido a forma di mappamondo."],
        male: ["La balena porta {A} in un'isoletta col paradiso dei manghi e sparisce: che posto, chi parte più."]
      },
      fuga: {
        ok: ["{A} fa amicizia con la balena a forza di canzoni: ora risponde al fischio e aspetta in baia.",
          "La balena accetta un passaggio di prova: dieci metri, un getto d'acqua e {A} applaude."],
        perde: ["La balena migra verso nord e non torna: {A} fa ciao con la mano dallo scoglio."],
        ferito: ["{A} si aggrappa al getto della balena: doccia gelata, raffreddore da campioni."],
        male: ["{A} impara il linguaggio delle balene e diventa guida turistica della baia. Di partire non si parla."]
      },
      finale: ["Una barca di turisti a caccia di balene ne trova una con {A} sul dorso: foto, scaletta e ritorno a casa.",
        "La balena di {A} insegue un peschereccio per i gamberi: i pescatori alzano gli occhi e si va tutti a casa."] },
    "Scrivere sulla Sabbia": { tag: "",
      nave: {
        ok: ["{A} scrive «AIUTO» in lettere da campo di calcio: la nave si ferma a leggere e risponde col clacson.",
          "{A} scrive «SIAMO QUI» con freccia e cuore: il capitano risponde «ANCHE NOI» scritto su un lenzuolo."],
        perde: ["La marea arriva a cancellare tutto ogni cinque minuti: la spiaggia vince, {A} molla il bastone."],
        ferito: ["{A} scrive curvo sulla sabbia per tre ore: la schiena ora è una virgola."],
        male: ["{A} scrive «Relax» per sbaglio e, leggendolo, si convince. Si stende e non si alza più."]
      },
      fuga: {
        ok: ["{A} rifà AIUTO sulla spiaggia grande, lettere lunghe come autobus: un aereo dondola le ali.",
          "{A} fa la bella copia con le conchiglie: la scritta resiste al vento, un aereo la guarda."],
        perde: ["Un cinghiale si rotola sulle lettere di {A} come su un tappeto: di «AIUTO» resta solo il grugnito."],
        ferito: ["{A} si inginocchia sui sassolini per scrivere meglio: ginocchia a buchi come una grattugia."],
        male: ["{A} vince il concorso dei castelli di sabbia e il premio è un posto in giuria. A vita."]
      },
      finale: ["Un paracadutista sbaglia spiaggia e legge la scritta da vicino: la barca che lo recupera porta {A} a casa.",
        "La scritta finisce in una foto aerea: la famiglia riconosce la grafia di {A} e manda una barca."] },
    "Zattera di Bambù": { tag: "",
      nave: {
        ok: ["{A} rema in zattera fin sulla scia e batte due bambù come tamburi: dal ponte applaudono.",
          "Zattera in vista: {A} issa la maglietta sul bambù più alto e un passeggero va a chiamare il comandante."],
        perde: ["La zattera finisce nell'onda della nave e si riduce a un mazzo di canne: {A} torna a nuoto."],
        ferito: ["Il bambù vecchio si spezza sotto {A} e lascia una scheggia proprio dove ci si siede."],
        male: ["La zattera si incaglia tra le mangrovie, all'ombra e in silenzio: {A} ci trasloca e non torna più."]
      },
      fuga: {
        ok: ["{A} lega l'ultimo nodo di liana e mette la zattera in acqua: galleggia dritta con due cocchi sopra.",
          "Traversata di prova fino allo scoglio dei gabbiani: la zattera di {A} regge e torna pure indietro."],
        perde: ["Di notte le termiti banchettano col bambù: la mattina {A} trova un tappetino di segatura."],
        ferito: ["{A} stringe le liane coi denti e una schiocca sulla bocca: labbro gonfio da pesce palla."],
        male: ["La zattera piace ai bambini come trampolino: {A} dà i voti ai tuffi e scorda la data di partenza."]
      },
      finale: ["La zattera di bambù si incastra nella rete di un peschereccio: i pescatori ridono e portano {A} a casa.",
        "Una nave da ricerca scambia la zattera per un nido gigante, si avvicina a studiarlo e riporta {A} a casa."] },
    "Canotto con l'Ombrello": { tag: "",
      nave: {
        ok: ["{A} rema sul canotto aprendo e chiudendo l'ombrello: la nave risponde a lampi e promette di ripassare.",
          "L'ombrello a spicchi rossi spunta tra le onde: il ponte di comando punta il binocolo su {A}."],
        perde: ["Il vento prende l'ombrello e lo trascina via col canotto intero: {A} nuota verso riva."],
        ferito: ["{A} agita l'ombrello troppo vicino alla faccia e una stecca pizzica il labbro: ora sporge."],
        male: ["Ombra, dondolio, silenzio: {A} si addormenta nel canotto e approda in una caletta da cui non si muove."]
      },
      fuga: {
        ok: ["{A} gonfia il canotto, apre l'ombrello come vela e fa tre virate perfette davanti alla spiaggia.",
          "Prova col mare calmo: l'ombrello fa da vela e {A} arriva fino alla boa lontana senza sforzo."],
        perde: ["Un pesce spada punzecchia il canotto: sibilo, giravolta e a {A} rimane in mano il manico dell'ombrello."],
        ferito: ["{A} rema con le mani per ore dentro il canotto: braccia bollite come due würstel."],
        male: ["Col canotto sulla spiaggia e l'ombrello piantato accanto, {A} ha il lido perfetto. Partire? No, grazie."]
      },
      finale: ["Un traghetto vede un ombrello che naviga in alto mare e si ferma incredulo: {A} ha il passaggio.",
        "Il vento gonfia l'ombrello e spinge il canotto fino al lungomare: {A} scende davanti alla gelateria di casa."] },
    "Freccia di Ombrelloni": { tag: "",
      nave: {
        ok: ["{A} apre venti ombrelloni a forma di freccia: la nave la nota e vira per seguire dove punta.",
          "{A} fa girare gli ombrelloni colorati come una giostra: dal ponte ridono e fanno cento foto."],
        perde: ["Una raffica porta via tutti gli ombrelloni mentre passa la nave: a {A} resta un paletto."],
        ferito: ["{A} pianta l'ultimo ombrellone col piede: la punta finisce sul mignolo e si saltella."],
        male: ["La nave scambia la freccia per un lido affollato e tira dritto: {A} si stende all'ombra e ci resta."]
      },
      fuga: {
        ok: ["{A} rifà la freccia di ombrelloni puntata sul porto: un aereo da turismo la vede e la fotografa.",
          "Gli ombrelloni di {A} indicano la corrente buona: la zattera di prova arriva fino alla barriera."],
        perde: ["Il villaggio prende gli ombrelloni per la festa di famiglia e non li restituisce più a {A}."],
        ferito: ["{A} sposta gli ombrelloni sotto il sole a picco: spalle a strisce e naso scottato."],
        male: ["Sotto i venti ombrelloni c'è un fresco mai visto: {A} si sdraia e di partire non parla più."]
      },
      finale: ["Un pilota segue la freccia fino in fondo, atterra e riporta {A} a casa con un ombrellone in regalo.",
        "La freccia finisce su una mappa online: un parente la riconosce e viene a riprendersi {A} in gommone."] },
    "Zattera di Porte": { tag: "",
      nave: {
        ok: ["{A} bussa forte sulla zattera di porte: dalla nave rispondono «chi è?» col megafono e si avvicinano.",
          "Sulla zattera {A} apre e chiude una porta a specchio al sole: i lampi fanno rallentare la nave."],
        perde: ["Mentre passa la nave si sciolgono i nodi: le porte se ne vanno ognuna per conto suo e {A} resta a riva."],
        ferito: ["{A} si chiude un dito tra due porte della zattera proprio mentre passa la nave."],
        male: ["{A} legge «Spingere» su una porta e spinge: la zattera torna a riva e diventa la veranda di casa nuova."]
      },
      fuga: {
        ok: ["{A} inchioda le ante con i cardini al posto giusto: la zattera galleggia e supera le onde di prova.",
          "Giro di prova: {A} usa una maniglia come timone e fa il giro della boa senza un errore."],
        perde: ["Alla prima onda le porte si aprono e vanno a fondo una a una: {A} stringe in mano solo la chiave."],
        ferito: ["{A} inciampa nello zerbino rimasto sulla zattera e si sbuccia il ginocchio."],
        male: ["{A} monta una porta sulla capanna, poi le finestre, poi il portico: casa nuova, e addio partenza."]
      },
      finale: ["La zattera approda sul lungomare di casa: {A} suona al campanello di una porta e gli aprono.",
        "Un traghetto vede una porta in mezzo al mare, bussa per curiosità e {A} torna a casa a bordo."] },
    "Materassini Legati in Fila": { tag: "",
      nave: {
        ok: ["{A} si sdraia sull'ultimo materassino e sventola un salvagente rosa: la nave cala una scialuppa a vedere.",
          "{A} mette in fila venti metri di materassini: dalla nave li contano col binocolo e salutano col fazzoletto."],
        perde: ["Un nodo si scioglie mentre passa la nave: i materassini partono in fila indiana e {A} resta a riva."],
        ferito: ["{A} salta da un materassino all'altro per farsi vedere: ci scivola in mezzo e si storce il ginocchio."],
        male: ["Disteso sull'ultimo materassino {A} si addormenta: la corrente lo riporta a riva, e si sta così bene."]
      },
      fuga: {
        ok: ["{A} rigonfia tutti i materassini e li lega con tre giri: la fila galleggia bene fino agli scogli.",
          "Prova in fila: {A} pagaia col primo materassino e gli altri seguono come un trenino."],
        perde: ["Un riccio fora il primo materassino, poi il secondo, poi tutti: {A} resta con uno straccio di plastica."],
        ferito: ["{A} gonfia a fiato dodici materassini: gira la testa e vede il mare in verticale."],
        male: ["{A} si lascia cullare dalla fila di materassini nella laguna: è così comodo che di partire non se ne parla."]
      },
      finale: ["La fila di materassini porta {A} fino alla piscina di un albergo di città: finalmente civiltà.",
        "Un aliscafo trova il trenino in mezzo al mare, ride, e carica {A} fino al suo paese."] },
    "Bicicletta sull'Acqua": { tag: "",
      nave: {
        ok: ["{A} pedala sull'acqua accanto alla nave suonando il campanello: un passeggero filma e chiama il capitano.",
          "In bici sulle onde, {A} impenna davanti alla prua: il capitano fischia e scrive dove si trova."],
        perde: ["La bici sull'acqua perde i galleggianti davanti alla nave: affonda il manubrio e {A} nuota."],
        ferito: ["{A} pedala a perdifiato verso la nave e la catena salta: polpaccio graffiato e nero di grasso."],
        male: ["Pedalare sul mare è così rilassante che {A} fa il giro dell'isola e della nave non si accorge."]
      },
      fuga: {
        ok: ["{A} monta due taniche alle ruote: la bici resta a galla e arriva alla boa senza sbandare.",
          "Prova di pedalata controcorrente: {A} supera la barriera e torna indietro, la bici funziona."],
        perde: ["La ruggine blocca i pedali al primo tuffo: a {A} resta una scultura da spiaggia."],
        ferito: ["{A} cade dalla bici in acqua bassa e prende il sellino sullo stinco: livido da campione."],
        male: ["{A} si affeziona alle pedalate al tramonto intorno all'isola: la partenza è rimandata a mai."]
      },
      finale: ["Pedala e pedala, {A} arriva al porto di casa in pieno traffico di barche: un vigile ferma la bici.",
        "Un peschereccio traina la bicicletta per il manubrio e {A} rientra pedalando a vuoto fino al molo."] },
    "Barca di Canne": { tag: "",
      nave: {
        ok: ["{A} intreccia una vela di foglie sulla barca di canne: la nave la nota e fa un giro per guardare.",
          "Sulla barca di canne {A} suona una canna come un flauto: dal ponte rispondono con un fischio a due toni."],
        perde: ["La barca di canne si sfalda davanti alla nave: ogni canna va per la sua strada, con {A} a mollo."],
        ferito: ["{A} rema con una canna spezzata verso la nave: schegge in tutte le dita."],
        male: ["La nave scambia la barca di canne per un giocattolo e tira dritto: {A} ci mette dei fiori e resta."]
      },
      fuga: {
        ok: ["{A} lega le canne con le liane: la barca regge due giri della laguna senza imbarcare acqua.",
          "Prova nella corrente: la barca di canne, con {A} ai remi, raggiunge lo scoglio lontano."],
        perde: ["Un pellicano scambia la barca di canne per un nido e la porta via pezzo per pezzo sotto gli occhi di {A}."],
        ferito: ["{A} taglia le canne tutto il giorno: mani piene di vesciche."],
        male: ["{A} ci prende gusto a intrecciare canne: barca, poi amaca, poi capanna, e di partire non parla più."]
      },
      finale: ["La barca di canne trova la corrente buona e arriva a un fiume di città: {A} scende al ponte di casa.",
        "Un archeologo vede la barca di canne, grida al reperto e porta {A} e barca al museo della città."] },
    "Il Messaggio in Bottiglia": { tag: "",
      nave: {
        ok: ["La bottiglia di {A} urta la nave e un marinaio la ripesca: «C'è posta!». Domani cercano l'isola.",
          "Un bambino pesca col secchiello la bottiglia di {A}, legge il biglietto e corre dal capitano. ¦ Urgente."],
        perde: ["Un polpo si innamora della bottiglia e la porta nella sua grotta: addio posta, {A} saluta il tappo."],
        ferito: ["{A} lancia la bottiglia con tutta la forza e la spalla va in ferie senza preavviso."],
        male: ["{A} rilegge il messaggio prima di lanciarlo, lo trova bellissimo, lo tiene e resta a scriverne altri."]
      },
      fuga: {
        ok: ["La bottiglia supera la barriera al primo lancio: {A} fa un balletto e un granchio chiede il bis.",
          "{A} aggiunge una mappa e la scritta «portate un panino»: la corrente porta la bottiglia verso le navi."],
        perde: ["La bottiglia torna indietro tre volte, poi si rompe. {A} legge il proprio biglietto e si commuove."],
        ferito: ["{A} si taglia levando l'etichetta dalla bottiglia: cerotto di foglia grande come un sigaro sul mignolo."],
        male: ["Alla bottiglia di {A} ne risponde una piena di ricette. Ora c'è un carteggio. ¦ Di tornare non si parla."]
      },
      finale: ["Una nonna pesca la bottiglia, legge, si commuove e parte col gozzo: {A} torna a casa con la cena pronta.",
        "La bottiglia finisce nelle reti del peschereccio giusto: il capitano legge, gira il timone e porta {A} a casa."] },
    "Salutare con la Mano": { tag: "",
      nave: {
        ok: ["{A} saluta con tutto il braccio: sul ponte parte la ola e il capitano promette di ripassare.",
          "Il saluto di {A} è così simpatico che il capitano prende il megafono: «Ripassiamo al ritorno»."],
        perde: ["{A} saluta tre ore una nave che era un cartellone al largo: offesa la dignità, il saluto va in pensione."],
        ferito: ["{A} saluta con tanto entusiasmo da stirarsi la spalla: ora il saluto è a metà."],
        male: ["{A} scopre che i gabbiani rispondono al saluto e li saluta tutti: sono ottomila. ¦ Le navi in coda."]
      },
      fuga: {
        ok: ["{A} impara il saluto lento da regina: dal binocolo si riconosce e il marinaio risponde.",
          "{A} sbraccia con due foglie di palma come un vigile: una barca lontana mette la freccia."],
        perde: ["Un granchio pizzica la mano di {A} a metà gesto: addio saluto, in tasca fino a nuovo ordine."],
        ferito: ["{A} saluta in piedi su uno scoglio viscido e atterra con il sedere nel secchio."],
        male: ["Il villaggio mette {A} ai saluti del molo: turno fisso, e non si parte."]
      },
      finale: ["Un vecchio capitano scambia {A} per un parente d'America, accosta in lacrime e offre il ritorno a casa.",
        "I turisti di una barca salutano per gioco, {A} non smette più: vengono a vedere e si torna a casa."] },
    "Gridare Forte": { tag: "r",
      nave: {
        ok: ["{A} urla «EHIII!» così forte che al capitano vola il cappello: si volta, offeso, e fa ciao.",
          "La nave risponde al grido di {A} con il megafono: «Sentiti benissimo! Torniamo domani»."],
        perde: ["{A} grida fino all'ultimo filo di voce: ora escono solo squittii e di urlare non si parla più."],
        ferito: ["{A} urla contro vento e ingoia mezza spiaggia: gola raschiata e tosse da foca."],
        male: ["L'eco risponde «Resta qui!» alle grida di {A}. Sembra un invito gentile, e si accetta."]
      },
      fuga: {
        ok: ["{A} fa i vocalizzi sugli scogli: un gabbiano impara «AIUTOOO» e va a ripeterlo verso il porto.",
          "{A} scopre il punto in cui la voce rimbalza fino all'altra isola: qualcuno risponde «Chi parla?»."],
        perde: ["{A} grida per farsi sentire e spaventa il vulcano, che copre l'isola di fumo. Di urlare non se ne parla più."],
        ferito: ["{A} dà il massimo e resta con una vena sul collo a forma di punto esclamativo."],
        male: ["L'urlo di {A} piace al villaggio: ogni mattina gli annunci, con contratto a vita."]
      },
      finale: ["Due sub sentono urlare perfino sott'acqua: riemergono, avvisano la loro barca e {A} torna a casa con loro.",
        "Un traghetto sente urlare, pensa a una lite di condominio e viene a vedere: {A} sale e si torna a casa."] },
    "Cercare Campo col Telefono": { tag: "",
      nave: {
        ok: ["{A} agita il telefono scarico su una roccia: la nave crede a uno specchio e risponde con un lampo.",
          "{A} solleva il telefono al cielo e grida «Pronto?»: dal ponte rispondono in tre «Pronto?!»."],
        perde: ["Il telefono scivola in mare mentre {A} cerca il campo: ora il campo ce l'ha un pesce."],
        ferito: ["{A} tiene il telefono in alto per un'ora: il braccio ora è un attaccapanni."],
        male: ["{A} trova il campo perfetto sul tetto di una capanna, fa amicizia col padrone e affitta il tetto."]
      },
      fuga: {
        ok: ["{A} scopre che dalla collina arriva una tacca e ci fissa un bastone: ora si sa dove chiamare.",
          "{A} va a caccia di tacche col telefono teso, come col bastone da rabdomante: quella piena è vicina."],
        perde: ["La batteria fa l'ultimo lampo e il telefono diventa un ottimo fermaporta: {A} rinuncia al campo."],
        ferito: ["{A} cammina col naso all'insù in cerca di campo e dà una capocciata a un ramo."],
        male: ["{A} affitta il telefono al villaggio come specchietto per la barba: affari d'oro, e di partire non si parla."]
      },
      finale: ["Una barca vede qualcuno in cima a una palma col telefono in alto, va a vedere e {A} torna a casa.",
        "Un tecnico delle antenne trova {A} che cerca campo: «A casa prende benissimo». E si parte."] },
    "Il Coccodrillo Gonfiabile": { tag: "",
      nave: {
        ok: ["Il coccodrillo di {A} galleggia verso la nave e tre passeggeri urlano: ora tutti sanno dove guardare.",
          "{A} cavalca il coccodrillo tra le onde come a un rodeo: la nave suona e promette di ripassare."],
        perde: ["Il coccodrillo fa «pssss» a metà tragitto e si sgonfia: {A} rientra a nuoto con la pelle di plastica in mano."],
        ferito: ["{A} gonfia il coccodrillo a polmoni per un'ora: ora vede le stelle e ha le guance rotonde."],
        male: ["Il coccodrillo culla {A} fra le onde: pisolino lunghissimo, la nave passa e l'isola diventa casa."]
      },
      fuga: {
        ok: ["Il coccodrillo di {A} supera il collaudo: un giro in baia e le scimmie fanno il tifo.",
          "{A} rattoppa il coccodrillo e lo rigonfia a bocca: venti minuti di bacio, ma ora regge il mare."],
        perde: ["Il coccodrillo di {A} incontra un riccio di mare e si sgonfia con un sospirone: ora è un tappetino."],
        ferito: ["{A} apre la bocca del coccodrillo per gonfiarlo meglio e si becca un colpo di plastica sul naso."],
        male: ["{A} e il coccodrillo diventano attrazione del villaggio: foto coi turisti, orario pieno."]
      },
      finale: ["Un motoscafo corre a salvare un bagnante dal coccodrillo: è di gomma, ma {A} si fa portare a casa.",
        "Un bagnino di una nave avvista il coccodrillo: «Emergenza!». Cala la scialuppa e {A} torna a casa."] },
    "Una Barchetta di Carta": { tag: "",
      nave: {
        ok: ["La barchetta di {A} tocca la prua: un bambino la pesca e tira la manica al capitano.",
          "La barchetta di {A} galleggia vicino alla nave: il cuoco la pesca col mestolo. «Qualcuno ci scrive!»"],
        perde: ["La barchetta fa glu glu a un metro da riva. Era l'ultimo foglio di {A}: fine della flotta."],
        ferito: ["{A} piega la carta con troppa foga e si fa un taglietto sul dito: cerotto di foglia."],
        male: ["{A} vara barchette per i bambini del villaggio: la coda è di un chilometro e ogni giorno nasce un bambino."]
      },
      fuga: {
        ok: ["La barchetta di prova supera la prima onda: {A} applaude e prepara la flotta.",
          "{A} passa la cera d'ape sulla barchetta: galleggia, e un paguro è già salito in prima classe."],
        perde: ["Un'anatra si mangia la barchetta di {A} a metà viaggio: di carta sull'isola non ce n'è più."],
        ferito: ["{A} si mette in ginocchio in acqua per lanciarla e un granchio trova il mignolo del piede."],
        male: ["La barchetta di {A} finisce nel museo del villaggio come opera d'arte: inaugurazione e posto fisso."]
      },
      finale: ["La barchetta finisce nella rete di un capitano sentimentale: legge e riporta {A} fino a casa.",
        "La barchetta di {A} tocca un porticciolo: il postino la legge, avvisa casa e si torna."] },
    "L'Autostop sulla Spiaggia": { tag: "",
      nave: {
        ok: ["{A} alza il pollice: la nave suona il clacson e il mozzo grida che non c'è posto, ma domani sì.",
          "Il pollice di {A} è così deciso che il capitano rallenta, chiede «dove va?» e se lo scrive sulla mano."],
        perde: ["{A} sbaglia e alza il mignolo: la nave capisce «ciao» e tira dritto. Il piano del pollice è archiviato."],
        ferito: ["{A} tiene il pollice alzato tutto il giorno: ora è gonfio come un fico maturo."],
        male: ["{A} fa l'autostop a una tartaruga. Destinazione: il tè delle cinque al villaggio. Arrivo tra quarant'anni."]
      },
      fuga: {
        ok: ["Un pescatore si ferma al pollice di {A}: la barca è piena di pesce, ma il messaggio al porto lo porta.",
          "{A} allena il pollice coi pappagalli e si fermano tutti: il traffico c'è, manca solo la barca."],
        perde: ["Un granchio pizzica il pollice di {A} e il gesto diventa un ciao rassegnato: di autostop non se ne fa più."],
        ferito: ["{A} si butta in mezzo al bagnasciuga per fermare una canoa e si riempie le orecchie di sabbia."],
        male: ["{A} resta col pollice in su a fare ombra ai granchi: ora dirige il loro traffico e non lascia il posto."]
      },
      finale: ["Un traghetto accosta al pollice di {A}: «Dove si va?». «A casa!». E si va, coi biscotti.",
        "Una coppia in yacht vede il pollice e frena: {A} sale a bordo col costume e scende davanti a casa."] },
    "Il Telefono Fatto coi Cocchi": { tag: "",
      nave: {
        ok: ["{A} grida nel cocco e la nave, per caso, risponde «Pronto?». Nessuno sa come, ma ora sanno dove cercare.",
          "{A} parla nel cocco-telefono con tanta convinzione che il capitano fa lo stesso col binocolo. Visti!"],
        perde: ["La liana si spezza e il cocco-microfono di {A} rotola in mare. «Pronto? Pronto?» Linea caduta."],
        ferito: ["{A} batte il cocco contro l'orecchio per sentire meglio: ora fischia tutto, anche il silenzio."],
        male: ["Il cocco squilla: è il villaggio che invita {A} a cena ogni sera. Perché rispondere a un'altra chiamata?"]
      },
      fuga: {
        ok: ["{A} tira venti metri di liana tra i cocchi: risponde un pescatore, «Chi è? Sto mangiando». Va!",
          "{A} aggiunge una conchiglia come altoparlante: la voce va lontanissimo e un pescatore risponde «Ricevuto»."],
        perde: ["Un pappagallo scopre il cocco-telefono, ci litiga e se lo mangia. {A} perde la linea, il pappagallo no."],
        ferito: ["{A} appoggia il cocco all'orecchio senza pulirlo: formiche in gita nel padiglione."],
        male: ["Il cocco-telefono di {A} serve a tutto il villaggio: ora fa da centralino e non può lasciare il posto."]
      },
      finale: ["Un pescatore sente un cocco che chiacchiera, accosta, trova {A} e gira la prua verso casa.",
        "Un antropologo vede {A} telefonare con un cocco, lo vuole studiare e paga il viaggio: si torna a casa."] },
    "Chiedere a un Gabbiano": { tag: "",
      nave: {
        ok: ["{A} chiede con garbo a un gabbiano: lui vola sulla nave e fa un verso così strano che il capitano guarda.",
          "Il gabbiano di {A} ruba il panino del mozzo, che lo insegue fino alla spiaggia: visti!"],
        perde: ["Il gabbiano ascolta la richiesta, sbadiglia e trasloca su un'altra isola senza lasciare recapito. {A} sbuffa."],
        ferito: ["{A} porge un cracker al gabbiano: il becco prende anche il polpastrello. Un pizzicotto da manuale."],
        male: ["{A} e il gabbiano diventano inseparabili, lui ha il nido qui e non si può lasciarlo da solo."]
      },
      fuga: {
        ok: ["Il gabbiano fa un cenno col becco verso il porto: {A} impara dove portare il messaggio.",
          "Il capo dei gabbiani ascolta {A}, vuole un anticipo in pane e poi dice sì con un colpo d'ala."],
        perde: ["Il gabbiano di {A} litiga con i parenti e parte senza avvisare: di consegne non se ne parla più."],
        ferito: ["{A} segue il gabbiano guardando in alto e mette il piede in un secchio di conchiglie."],
        male: ["Il gabbiano fa entrare {A} nella famiglia dello stormo: cerimonia, becchime e residenza."]
      },
      finale: ["Il gabbiano molla il biglietto sulla zuppa di un capitano: parolacce, lettura e {A} torna a casa.",
        "Il gabbiano di {A} bussa da nonna: lei arriva col gommone del vicino e riporta tutti a casa."] },
    "Il Volantino «Cercasi Nave»": { tag: "",
      nave: {
        ok: ["{A} appende i volantini alle onde: uno si attacca alla prua e il capitano legge «Cercasi nave».",
          "Un gabbiano porta il volantino di {A} sul ponte: il cuoco lo appende in bacheca. Primo contatto."],
        perde: ["Il volantino diventa carta per il pesce del villaggio: {A} scopre che l'ha comprato il pescivendolo."],
        ferito: ["{A} incolla volantini con la resina e resta con le dita appiccicate l'una all'altra."],
        male: ["I volantini piacciono tanto che il villaggio chiede a {A} di fare tutte le locandine: assunzione a vita."]
      },
      fuga: {
        ok: ["{A} disegna sul volantino una nave sorridente: un velista lo pesca e lo appende in cabina.",
          "{A} fissa il volantino a una palma affacciata sul mare: un gozzo di passaggio rallenta a leggerlo."],
        perde: ["Una folata porta via tutti i volantini e la carta è finita. {A} sorride e archivia la campagna."],
        ferito: ["{A} fa il giro dell'isola per volantinare e torna con le vesciche ai piedi."],
        male: ["Un volantino arriva al comitato feste, che invita {A} a restare come testimonial. Contratto firmato."]
      },
      finale: ["Il volantino viene raccolto da una nave mercantile in cerca di passeggeri: {A} sale e torna a casa.",
        "Un taxi del mare trova il volantino di {A}: «C'è una chiamata!». Motoscafo, saluti e casa."] },
    "La Vasca da Bagno a Remi": { tag: "",
      nave: {
        ok: ["{A} rema nella vasca fino alla scia della nave: il capitano vede una vasca e chiama tutti a guardare.",
          "La vasca di {A} gorgoglia vicino alla nave: il mozzo la riconosce, «c'è dentro qualcuno!»."],
        perde: ["Il tappo salta e la vasca affonda con un bel gorgoglio. A {A} resta il tappo in mano."],
        ferito: ["{A} sbatte il gomito sul rubinetto: un «ahi» che vale la scossa di tutti i gomiti."],
        male: ["{A} riempie la vasca di acqua di pioggia e fiori: un bagno caldo al sole e nessuno si muove più."]
      },
      fuga: {
        ok: ["La vasca galleggia con un bel giro: {A} batte il remo e sulla riva il comitato feste applaude.",
          "{A} tappa il buco con una pallina di resina: collaudo asciutto e rotta verso il largo."],
        perde: ["La vasca incontra uno scoglio e diventa un bellissimo lavatoio: {A} si arrende al bucato."],
        ferito: ["{A} mette il piede sulla saponetta: giro completo, sedere sul fondo della vasca e remo in testa."],
        male: ["La vasca è così apprezzata al villaggio che {A} apre il primo centro termale dell'isola."]
      },
      finale: ["Una petroliera saluta la vasca, il comandante ride e invita {A} a bordo: rotta di casa.",
        "La corrente porta la vasca fino al porto di città: {A} sbarca gocciolando e chiama un taxi. A casa!"] },
    "Imparare a Volare dai Pellicani": { tag: "",
      nave: {
        ok: ["{A} sbatte le braccia coi pellicani: il capitano ferma la nave per chiedere che balletto è.",
          "{A} fa tre balzi con le ali di foglie davanti al ponte: applausi e promessa di un altro passaggio."],
        perde: ["I pellicani votano contro e cacciano {A} dallo stormo: fine delle lezioni, con tanto di becco chiuso."],
        ferito: ["{A} salta dallo scoglio a braccia aperte: atterraggio di pancia, rossa come un'aragosta."],
        male: ["Lo stormo di pellicani adotta {A}: tuffi, pesce fresco e nessuna voglia di tornare."]
      },
      fuga: {
        ok: ["{A} plana dalla duna per tre metri: il capo dei pellicani consegna un pesce, cioè il brevetto.",
          "{A} sbatte le ali di foglie e si stacca da terra di un palmo: il maestro pellicano si commuove."],
        perde: ["Il maestro pellicano se ne va in pensione: scuola chiusa e {A} posa le ali di foglie."],
        ferito: ["{A} imita il pellicano che pesca e si ingoia un'alga lunga: tosse da tre ore."],
        male: ["{A} apre un corso di volo per i pulcini dell'isola: classe piena, di partire non si parla più."]
      },
      finale: ["Una comitiva di birdwatcher vede {A} sbattere le ali tra i pellicani, sbarca e offre il ritorno a casa.",
        "Un regista di documentari segue i pellicani e trova {A} nel nido: riprese finite, si torna tutti a casa."] },
    "Il Desiderio alla Stella Cadente": { tag: "",
      nave: {
        ok: ["{A} esprime il desiderio e in quel momento la nave accende i fari verso l'isola: ora guardano.",
          "La stella cade proprio sopra la nave: il capitano punta il binocolo e scorge {A} che salta in pigiama."],
        perde: ["{A} sbaglia e desidera un gelato: arriva un gelato di cocco, ma la stella non torna. Desiderio finito."],
        ferito: ["{A} guarda il cielo tutta la notte a testa in su: torcicollo da manuale."],
        male: ["{A} desidera «una bella vita»: la stella risponde con amaca e manghi. Desiderio esaudito qui."]
      },
      fuga: {
        ok: ["{A} aspetta la stella con un binocolo di canne: ne passano tre, la prima risponde con un lampo.",
          "{A} aspetta la stella ripassando il desiderio a voce alta: «Nave, casa, bidet». In quest'ordine."],
        perde: ["Le nuvole coprono il cielo e la stagione delle stelle finisce: a {A} rimangono le lucciole."],
        ferito: ["{A} inciampa nel buio mentre cerca la stella e si fa un bel bernoccolo a forma di stella."],
        male: ["La stella esaudisce con precisione: {A} desiderava «stare in pace», e l'isola è la pace. Resta."]
      },
      finale: ["La stella cade, un capitano la segue per esprimere il suo desiderio e trova {A}: si torna a casa.",
        "{A} urla i desideri alle stelle: un peschereccio insonne accosta per farlo smettere e riporta tutti a casa."] },
    "Fischiare con Due Dita": { tag: "r",
      nave: {
        ok: ["{A} fischia e tutta la ciurma scatta sull'attenti, credendo sia il nostromo: la nave si ferma.",
          "Il fischio di {A} attraversa il mare: il capitano risponde con la sirena, due volte."],
        perde: ["{A} fischia così forte che il labbro va in sciopero: da lì in poi esce solo un soffio."],
        ferito: ["{A} fischia mettendo troppe dita in bocca: ora ha il mignolo che sa di mare."],
        male: ["{A} fischia e arrivano tutti gli animali dell'isola: ora c'è uno spettacolo ogni sera. Si resta."]
      },
      fuga: {
        ok: ["{A} trova il fischio giusto: un eco lo ripete fino all'altro promontorio. Qualcuno risponde.",
          "{A} si allena a fischiare fino a sera: accorrono tre cani del villaggio e un pensionato in barca."],
        perde: ["Il pappagallo impara il fischio di {A} e pretende l'esclusiva: firmato, da oggi fischia solo lui."],
        ferito: ["{A} fischia controvento e riceve in faccia sabbia, sale e un moscerino."],
        male: ["Il villaggio vuole il fischio di {A} a ogni torneo: contratto a vita, niente partenza."]
      },
      finale: ["Il fischio di {A} arriva in capitaneria: «Questo lo conosco!». Parte la lancia e si torna a casa.",
        "Un taxi d'acqua sente il fischio, accosta e chiede dove: {A} dice casa e ci arriva."] },
    "Il Cartello «Siamo Qui»": { tag: "",
      nave: {
        ok: ["{A} pianta il cartello sulla spiaggia: il capitano lo legge dal binocolo e risponde «lo vediamo».",
          "Il cartello di {A} è così enorme che la nave fa un giro per leggerlo fino in fondo. Segnati!"],
        perde: ["Un granchio gira il cartello: ora dice «Siamo Lì», e {A} lo raddrizza solo quando la nave è passata."],
        ferito: ["{A} pianta il palo e si prende una scheggia nel palmo: la mano fa la guardia."],
        male: ["Il cartello di {A} promette «bar e ombrelloni»: arrivano i turisti, parte solo il conto."]
      },
      fuga: {
        ok: ["{A} dipinge il cartello col succo di bacche: ora è rosso fuoco e si vede dal cielo.",
          "{A} aggiunge una freccia gigante e un lampione di conchiglie: perfetto per la notte."],
        perde: ["La mareggiata porta via il cartello di {A}: ora dice «Siamo Qui» a un'altra isola."],
        ferito: ["{A} batte il palo col sasso e il sasso sceglie il piede: saltelli sul posto."],
        male: ["Il cartello attira il comune dell'isola: {A} riceve la fascia del quartiere. Si resta."]
      },
      finale: ["Un notaio in gita legge il cartello, controlla che sia vero, mette il timbro e riporta {A} a casa.",
        "La guardia costiera legge il cartello, ci crede subito e riporta {A} a casa con tanto di fanfara."] },
    "Un Tunnel Scavato a Mano": { tag: "",
      nave: {
        ok: ["{A} sbuca dal tunnel su uno scoglio in mezzo al mare, proprio sotto la nave: un marinaio sbarra gli occhi.",
          "La terra scavata da {A} fa una collina nuova: dalla nave la notano e chiedono chi lavora laggiù."],
        perde: ["Al fischio della nave {A} esce di corsa e il tunnel crolla: tutti quei giorni di scavo buttati."],
        ferito: ["{A} salta su per vedere la nave e dà una zuccata al soffitto del tunnel: bernoccolo a cupola."],
        male: ["La nave suona e {A} sta sotto terra ad arredare il salotto: fresco, silenzioso, tutto suo. Si resta."]
      },
      fuga: {
        ok: ["{A} scava dieci metri e trova una caverna che porta alla spiaggia di levante, dove passano le barche.",
          "Con una paletta di cocco {A} finisce il primo tratto: una talpa di mare indica la direzione giusta."],
        perde: ["L'alta marea riempie il tunnel fino all'orlo: ora è la piscina dei bambini e {A} consegna la paletta."],
        ferito: ["{A} scava tutto il giorno con le mani: unghie piene di terra e vesciche a grappoli."],
        male: ["Il tunnel sbuca nella cantina del villaggio, piena di marmellate: {A} non ha più alcuna fretta di uscire."]
      },
      finale: ["Il tunnel sbuca sotto il pavimento di un resort: {A} spunta a colazione e prenota il volo di ritorno.",
        "Un gruppo di speleologi si cala nel tunnel, trova {A} con la paletta in mano e offre il passaggio a casa."] },
    "La Telepatia": { tag: "",
      nave: {
        ok: ["{A} si concentra sulla nave che passa: il cuoco di bordo si volta di colpo e dice di aver sentito un brivido.",
          "{A} punta due dita alle tempie e fissa la prua: il comandante sente un prurito e guarda col binocolo."],
        perde: ["Il pensiero di {A} rimbalza sullo scafo e torna indietro: da allora la telepatia fa solo ronzio."],
        ferito: ["A forza di strizzare la fronte per farsi sentire dalla nave, {A} ha un mal di testa da record."],
        male: ["La nave riceve «qui si sta d'incanto» e va oltre tranquilla: a {A} tocca restarci davvero."]
      },
      fuga: {
        ok: ["{A} si esercita a trasmettere «venite» alle palme e a sera un pescatore arriva: passava per caso, dice lui.",
          "Seduta mattutina sulla riva: {A} pensa forte a un pescatore e lui si presenta a chiedere che ore sono."],
        perde: ["Un pappagallo legge il pensiero di {A}, lo ripete ad alta voce a tutti e il piano perde ogni segreto."],
        ferito: ["{A} chiude gli occhi per trasmettere meglio e si addormenta al sole: naso color peperone."],
        male: ["{A} si sintonizza con una tartaruga lentissima: per finire il discorso bisogna restare qui una vita."]
      },
      finale: ["La mamma di {A} ha un presentimento a colazione e chiama la Capitaneria: coincidenza, arriva il gommone.",
        "Un pilota sogna la stessa spiaggia tre notti di fila, poi ci passa sopra per caso: {A} torna con lui."] },
    "Svuotare il Mare col Secchiello": { tag: "",
      nave: {
        ok: ["Mentre {A} tira su secchiellate d'acqua, dalla nave si chiedono chi sia quel pazzo e rallentano a guardare.",
          "{A} lancia in aria l'acqua del secchiello: l'arcobaleno sopra la testa fa suonare la sirena alla nave."],
        perde: ["L'onda della nave porta via il secchiello e il mare resta pieno: a {A} non rimane che la paletta."],
        ferito: ["{A} lancia il secchiello d'acqua controvento per salutare la nave: acqua salata in tutti e due gli occhi."],
        male: ["{A} si concentra sul secchiello numero tremila, la nave passa e il lavoro non ammette pause. Si resta."]
      },
      fuga: {
        ok: ["Secchiello dopo secchiello, con la bassa marea {A} scopre un sentiero di sabbia fino a un isolotto più in là.",
          "{A} svuota una pozza enorme e trova una bottiglia con una mappa delle correnti: ottima notizia."],
        perde: ["Il secchiello si buca sul fondo: l'acqua torna tutta al suo posto e {A} chiude il cantiere."],
        ferito: ["Dopo mille secchiellate la schiena di {A} fa «crac» e si cammina piegati come una sedia a sdraio."],
        male: ["Il villaggio assume {A} per innaffiare l'orto: secchiello pieno, stipendio a frutta, fine dei progetti."]
      },
      finale: ["Un documentarista vede qualcuno che svuota il mare, corre a intervistare e rimpatria {A} per la puntata.",
        "Un sottomarino si incaglia sul fondo scoperto: il capitano chiede aiuto e in cambio offre a {A} il ritorno."] },
    "La Rincorsa e un Bel Salto": { tag: "",
      nave: {
        ok: ["{A} prende la rincorsa e salta altissimo dallo scoglio: un mozzo vede la sagoma volante e la indica.",
          "Con una serie di saltelli sempre più alti, {A} batte il record dell'isola proprio mentre la nave guarda."],
        perde: ["{A} salta, atterra male e giura di non saltare mai più: la rincorsa è chiusa per ferie."],
        ferito: ["Rincorsa sulla sabbia bollente per salutare la nave: le piante dei piedi di {A} fumano."],
        male: ["{A} salta e finisce in un'amaca tra due palme: si sta così bene che l'isola diventa la residenza."]
      },
      fuga: {
        ok: ["Con un trampolino di bambù {A} supera la barriera corallina con un balzo e atterra nel canale delle barche.",
          "Allenamento di salto: {A} arriva sempre più lontano e oggi ha raggiunto lo scoglio dove attraccano le barche."],
        perde: ["Il trampolino di bambù si spacca in due sotto {A}: un bel tonfo, e addio salti."],
        ferito: ["Salto lungo, atterraggio corto: {A} finisce in una pozza di ricci e si alza col sedere a puntini."],
        male: ["{A} scopre che dal trampolino si fa il tuffo più bello del mondo: e chi se ne va più da un posto così."]
      },
      finale: ["Un idrovolante ammara proprio mentre {A} salta: atterraggio perfetto sul sedile libero, e via a casa.",
        "Dall'elicottero vedono il balzo di {A}, parlano di Olimpiadi e offrono subito un posto in volo."] },
    "La Zattera di Biscotti": { tag: "",
      nave: {
        ok: ["Dalla nave sentono il profumo dei biscotti: il pasticciere corre sul ponte e segnala la zattera di {A}.",
          "{A} mostra la zattera dorata alla nave: un bambino la scambia per un dolce gigante e fa fermare tutti."],
        perde: ["Un'onda della nave tocca la zattera e la trasforma in pappa: {A} fa colazione sulla riva."],
        ferito: ["Per non far affondare la zattera {A} mangia il timone, poi il parapetto: pancia a zuccheriera."],
        male: ["La nave se ne va e {A} si consola mangiando la zattera: finito l'ultimo biscotto, prende la residenza."]
      },
      fuga: {
        ok: ["{A} spalma la zattera di grasso di cocco: collaudo in acqua per venti minuti senza sciogliersi.",
          "Con i biscotti più secchi al centro, la zattera di {A} regge fino allo scoglio e torna quasi intera."],
        perde: ["Gli uccelli scoprono la zattera ad asciugare al sole: in dieci minuti a {A} restano le briciole."],
        ferito: ["{A} assaggia ogni biscotto per controllare la qualità: mal di pancia da pasticceria intera."],
        male: ["Il forno del villaggio chiede la ricetta e {A} si mette a sfornare: la zattera finisce nel menù."]
      },
      finale: ["Un traghetto segue in mare le briciole, trova {A} che rosicchia un remo e offre pranzo e ritorno.",
        "La marca dei biscotti vede la foto, vuole {A} per la pubblicità e spedisce un motoscafo col contratto."] },
    "Remare con Tutta l'Isola": { tag: "",
      nave: {
        ok: ["{A} mette in riga abitanti e pappagalli coi remi: l'onda di spruzzi è così alta che la nave si ferma.",
          "Al «forza!» di {A}, venti remi battono l'acqua insieme: dalla nave sembra una banda e rispondono."],
        perde: ["A forza di ordini gridati alla nave, l'equipaggio di {A} si ammutina e va a fare merenda: fine squadra."],
        ferito: ["{A} batte il tempo col remo per farsi vedere dalla nave e se lo dà sul ginocchio: zoppica a ritmo."],
        male: ["Il coro dei rematori è così allegro che {A} fonda il circolo canottieri dell'isola e ci si tessera a vita."]
      },
      fuga: {
        ok: ["{A} insegna il ritmo al villaggio: al terzo giro la piroga grande fila dritta oltre la barriera.",
          "Gara di prova: l'equipaggio di {A} batte la barca dei pescatori e loro promettono di fare da scorta."],
        perde: ["Gli abitanti votano sciopero: senza rematori la piroga di {A} resta sulla sabbia a fare da panchina."],
        ferito: ["{A} rema il doppio per dare l'esempio: braccia come due spaghetti scotti."],
        male: ["La squadra vince il palio e {A} rinnova da capovoga: il campionato ricomincia ogni anno, senza ferie."]
      },
      finale: ["Cinquanta remi spingono la piroga fino al porto: la città applaude e {A} scende sul molo di casa.",
        "Un allenatore di canottaggio di passaggio vuole {A} in nazionale e paga il volo di ritorno a tutti."] },
    "Soffiare sulla Vela": { tag: "",
      nave: {
        ok: ["{A} soffia sulla vela come un mantice: la zattera avanza di un metro e dalla nave se ne accorgono.",
          "{A} soffia finché la vela rossa schiocca forte: il marinaio la vede sbattere e chiama il capitano."],
        perde: ["{A} soffia così tanto che la vela si strappa e vola in mare: senza vela niente piano."],
        ferito: ["{A} soffia sulla vela con tutta la forza mentre passa la nave: giramento di testa e scivolata."],
        male: ["{A} soffia, poi arriva il vento vero e rimanda la zattera in riva, dove si sta tanto bene."]
      },
      fuga: {
        ok: ["{A} si allena sulle candeline di cocco: ora il fiato gonfia la vela quanto basta per uscire.",
          "Nella calma piatta {A} soffia e supera la barriera di un soffio: letteralmente."],
        perde: ["{A} soffia sulla vela troppo vicino al fuoco: una scintilla la brucia e il piano finisce."],
        ferito: ["{A} soffia un'ora di fila: guance doloranti e labbra a canotto."],
        male: ["{A} soffia bolle di sapone di cocco più grandi di una capanna: troppo divertente per partire."]
      },
      finale: ["Uno sbuffo di {A} porta la barchetta nella corrente giusta: arriva al porto di casa a fiato corto.",
        "Un capitano vede qualcuno che soffia sulla vela, si commuove e riporta {A} a casa col motore acceso."] },
    "Un Razzo di Carta Stagnola": { tag: "",
      nave: {
        ok: ["{A} lancia il razzo di stagnola con una fionda di elastici: brilla nel sole e la nave lo indica.",
          "Il razzo di stagnola di {A} fa un arco d'argento e cade sul ponte: dentro c'è il biglietto."],
        perde: ["Una scimmia vede il razzo di stagnola, lo scambia per cioccolata e lo scarta davanti a {A}."],
        ferito: ["Il razzo di {A} torna giù di punta sul naso: un segno rosso a forma di stella."],
        male: ["La nave scambia il razzo per un incarto buttato a mare: {A} fa spallucce e torna all'amaca."]
      },
      fuga: {
        ok: ["{A} rinforza la punta con una conchiglia: il razzo di stagnola vola fin oltre la barriera.",
          "Al tramonto il razzo di {A} luccica tanto che un guardacoste accende il motore e viene a vedere."],
        perde: ["{A} appallottola la stagnola sbagliando la piega: resta una palla e la stagnola è finita."],
        ferito: ["{A} si taglia il pollice sul bordo della stagnola mentre piega le alette."],
        male: ["{A} ci prende gusto e fa razzi di ogni forma: la collezione è troppo bella per lasciarla sull'isola."]
      },
      finale: ["Il razzo atterra sul cortile di un astronomo, che legge il biglietto e manda un aereo per {A}.",
        "Il razzo di stagnola finisce in tv come ufo artigianale: la troupe arriva, intervista {A} e lo porta via."] },
    "Le Ali di Foglie": { tag: "",
      nave: {
        ok: ["{A} indossa le ali di foglie sullo scoglio e sbatte le braccia: la nave vede il verde volare e rallenta.",
          "Con le ali spalancate {A} fa ombra sul ponte: un passeggero fotografa e chiama il comandante."],
        perde: ["Una folata strappa le ali di foglie: volano dietro la nave e a {A} resta un picciolo."],
        ferito: ["{A} salta con le ali di foglie e atterra di faccia nella sabbia: naso sbucciato."],
        male: ["Gli uccelli scambiano {A} per uno di loro e l'adottano: la nave passa, il nido è comodo."]
      },
      fuga: {
        ok: ["{A} cuce le ali con le liane: un salto dalla duna fa tre metri buoni. Ci siamo quasi.",
          "Prova di planata dal ramo: {A} atterra sulla secca e scopre il passaggio per il largo."],
        perde: ["Un bruco mangia le ali di foglie a una a una: {A} resta a guardare gli scheletrini."],
        ferito: ["{A} sbatte le ali un'ora di fila: spalle a pezzi."],
        male: ["Con le ali addosso {A} scopre che planare dalla duna è uno spasso: ancora un salto, e non parte più."]
      },
      finale: ["Con un vento fortunato e le ali larghe, {A} plana sul tetto di un traghetto diretto in città.",
        "Un fotografo scambia {A} per un uccello raro e se lo porta in città: da lì a casa è un attimo."] },
    "Il Tonno con la Sella": { tag: "",
      nave: {
        ok: ["{A} cavalca il tonno sellato accanto alla nave: il comandante non crede ai suoi occhi e si ferma.",
          "Il tonno salta fuori dall'acqua con {A} in sella: un bambino grida e la nave rallenta a guardare."],
        perde: ["Il tonno scrolla la sella, saluta con la coda e torna in alto mare senza {A}."],
        ferito: ["Il tonno si tuffa all'improvviso: {A} beve un litro di mare e ha la pancia che gorgoglia."],
        male: ["Il tonno porta {A} in una baia segreta con l'acqua calda: la nave passa e nessuno torna indietro."]
      },
      fuga: {
        ok: ["{A} insegna al tonno a girare a sinistra con un biscotto: primo giro della barriera riuscito.",
          "Il tonno impara il tragitto fino alla boa e torna fedele: {A} allarga il giro domani."],
        perde: ["Il tonno si innamora di una tonnetta, restituisce la sella e parte per le nozze senza {A}."],
        ferito: ["{A} monta il tonno senza tenersi: scivolone sulla schiena squamosa e botta al sedere."],
        male: ["{A} si affeziona alle cavalcate col tonno al tramonto: di lasciare il nuovo amico non se ne parla."]
      },
      finale: ["Il tonno fila fino al porto di casa, {A} smonta sul molo e gli regala la sella.",
        "Un peschereccio si spaventa a vedere un tonno sellato, carica {A} e lo riporta in città."] }
  },

  // ---------------- quando il posto è vuoto ----------------
  senza: {
    sbarco: {
      ok: ["{A} arriva a riva senza niente in mano e saluta con tutte e due. Il primo a rispondere è un pellicano.",
        "Niente bagagli per {A}: una passeggiata sulla sabbia, un cocco che rotola vicino, e la giornata è salva.",
        "{A} esce dall'acqua a mani vuote e chiede dov'è la reception. ¦ Un granchio indica a destra.",
        "{A} arriva a riva a pancia in su, senza bagagli e senza fatica: l'onda fa da taxi. ¦ E niente mancia.",
        "Niente da salvare, niente da perdere: {A} sbarca e gli abitanti offrono subito un asciugamano pulito."],
      ferito: ["{A} arriva a riva a mani vuote e saluta il sole a occhi aperti: adesso ha il naso color aragosta.",
        "{A} corre felice sulla spiaggia senza guardare: sotto la sabbia c'era un riccio. Ora zoppica con stile.",
        "Senza niente per coprirsi, {A} si addormenta su un fianco: metà bianco latte, metà pomodoro.",
        "{A} bacia la sabbia con grande slancio. Era sabbia di mezzogiorno: labbra a canotto.",
        "Per festeggiare lo sbarco {A} fa una capriola sulla spiaggia. La schiena preferiva non festeggiare."]
    },
    fame: {
      ok: ["{A} fissa una palma a mani vuote per un'ora. La palma cede e molla un cocco. ¦ Questione di sguardi.",
        "{A} non ha attrezzi per pescare: entra in acqua e chiede permesso. Un pesce si avvicina per educazione.",
        "{A} segue una scimmia che sa il fatto suo e scopre l'albero dei manghi. Paga da bere: acqua di cocco.",
        "{A} passa dal villaggio all'ora di pranzo «per caso». Al terzo «non disturbatevi» arriva il piatto.",
        "{A} scuote un albero a caso e piovono fichi. Da oggi l'albero ha un nome e riceve gli auguri."],
      ferito: ["{A} apre un cocco a testate, per scommessa con un pappagallo. Il cocco è intero, il bernoccolo pure.",
        "{A} assaggia una bacca rossa, una blu e una gialla. La gialla no. Mal di pancia fino a sera.",
        "{A} litiga con un granchio per la cena. Vince il granchio: restano un dito gonfio e tanta vergogna.",
        "{A} rosicchia una radice misteriosa: lingua addormentata, ogni parola esce con la effe.",
        "{A} salta per prendere un casco di banane. Il casco resta lì, la caviglia fa «cric»."],
      male: ["{A} trova un banano, poi due, poi una valle intera. Smette di guardare il mare: resta sull'isola per sempre.",
        "{A} pianta un seme di mango e vuole vedere come cresce. Ci vogliono dodici anni: addio navi.",
        "{A} impara a cucinare il pesce nella foglia e ha la fila fuori. Chi parte più? L'isola diventa casa.",
        "{A} impara a fare le frittelle di banana del villaggio, poi vuole perfezionarle. Servono anni: si resta.",
        "{A} entra nella cucina del villaggio a chiedere pane e ne esce col grembiule: turno fisso, per sempre."]
    },
    tempesta: {
      ok: ["Senza un tetto, {A} abbraccia una palma e la palma ricambia. Passa la tempesta, restano amici.",
        "{A} si siede in mezzo a uno stormo di pellicani. Ali aperte, uno accanto all'altro: riparano benissimo.",
        "La roccia più brutta dell'isola è anche la più asciutta: sotto c'è {A}, che saluta la tempesta.",
        "{A} scava una buca, ci si infila e si copre con una foglia enorme. La tempesta tira dritto.",
        "Senza un tetto, {A} bussa al villaggio: tisana, coperta e torneo di carte. Tempesta? Quale tempesta?"],
      ferito: ["{A} aspetta la tempesta sotto una foglia sola. Raffreddore da gara: starnuti che spostano i gabbiani.",
        "Una noce di cocco vola di traverso e saluta {A} sulla fronte. Bernoccolo tondo, molto simmetrico.",
        "{A} balla nella pioggia tutta la notte perché tanto è uguale. La mattina la schiena non balla più.",
        "Un'onda riempie le orecchie di {A} e ci lascia pure un'alga: per giorni sentirà solo metà delle cose.",
        "{A} resta in piedi controvento per principio. Il principio vince, il collo si blocca a sinistra."],
      male: ["Il vento spinge {A} nella valle dietro il vulcano. Bellissima, senza vista mare: niente navi, mai più.",
        "Dopo la tempesta {A} aiuta tutto il villaggio a rifare i tetti. Gli danno le chiavi di una casa: si resta.",
        "{A} si ripara dal parrucchiere del villaggio, entra per la pioggia e ne esce socio. L'isola è per sempre.",
        "Il vento spinge {A} nella grotta degli abitanti, con terme e biblioteca. L'isola è per sempre.",
        "{A} urla poesie contro il temporale. Il villaggio ascolta e offre una cattedra: sull'isola a vita."]
    },
    notte: {
      ok: ["{A} dorme sulla sabbia sotto le stelle. Un cinghiale curioso si sdraia accanto e scalda meglio di un plaid.",
        "Rumori nella giungla: {A} risponde con lo stesso rumore. Dall'altra parte, silenzio rispettoso.",
        "Senza riparo, {A} conta le scimmie per dormire. Arrivate a quaranta, si addormentano loro.",
        "Senza un riparo, {A} si sdraia in mezzo alle anatre: piumone vivo e sveglia puntuale.",
        "Un pipistrello gira intorno a {A} tutta la notte mangiando zanzare. Mai dormito così bene."],
      ferito: ["Le zanzare si passano parola: stanotte {A} è a buffet. Al mattino le punture formano una costellazione.",
        "{A} dorme su quello che sembrava un sasso liscio. Era una tartaruga, ed è partita: torcicollo.",
        "{A} usa una foglia morbida come cuscino. Era ortica: guancia a pois fino a data da destinarsi.",
        "{A} dorme un po' troppo vicino alla riva. Sale la marea: sveglia a mollo e raffreddore compreso.",
        "{A} passa la notte a occhi spalancati per un fruscio. Era una foglia. Torcicollo e occhiaie."],
      male: ["{A} segue una fila di lucciole per curiosità e arriva a una cascata calda. Chi torna più in spiaggia?",
        "{A} canta per farsi coraggio, la giungla batte il tempo. Nasce un gruppo, c'è un tour: si resta sull'isola.",
        "La nave cerca {A} in spiaggia, ma la notte è finita a carte dai pescatori. Va avanti così: per sempre.",
        "{A} segue un profumo nel buio e trova la festa del villaggio. La festa dura ancora: si resta.",
        "{A} non riesce a dormire e fa la ronda. Il villaggio offre il posto fisso: sull'isola per sempre."]
    },
    malanno: {
      ok: ["Mal di pancia da cocco: {A} si sdraia, guarda le nuvole e aspetta. Passa. ¦ Anche le nuvole.",
        "{A} sta male e nessuno accanto: una nonna del villaggio passa, scuote la testa e lascia una tisana miracolosa.",
        "{A} ha il singhiozzo da due giorni. Un pellicano atterra all'improvviso: spavento, e il singhiozzo passa.",
        "Colpo di sole: {A} si mette in testa mezza anguria. Fresco, guarigione e gran successo in spiaggia.",
        "{A} ha la febbre e chiacchiera per ore con una palma. La palma non risponde, ma fa ombra: passa tutto."],
      ferito: ["{A} si cura la scottatura con il fango. Era fango, e adesso è fango secco: cammina a scatti.",
        "Senza nessuno che controlli, {A} mette il dito dove non doveva: riccio. Il piede e il dito, adesso.",
        "{A} si fa un massaggio alla schiena contro una palma. La palma era più dura: ora la schiena scricchiola.",
        "{A} si gratta una puntura «solo una volta». Trecento volte dopo, la gamba sembra una fragola.",
        "{A} cura il mal di pancia con un mango. Poi con altri sei. La pancia rassegna le dimissioni."],
      male: ["Il dottore del villaggio prescrive a {A} riposo, mare e frutta «per sempre». Terapia seguita alla lettera.",
        "{A} si cura alle terme naturali dietro il vulcano. Un giorno, due, un anno: l'isola è casa.",
        "{A} ha un colpo di sole e giura fedeltà eterna a una duna. Anche dopo, le promesse si mantengono: si resta.",
        "{A} va dal guaritore del villaggio per un raffreddore: la cura dura sette stagioni, rinnovabili. Si resta.",
        "Dopo il colpo di sole {A} parla coi gabbiani, e i gabbiani rispondono. Chi parte più? Si resta."]
    },
    indigeni: {
      ok: ["Arrivano gli abitanti e {A} offre l'unica cosa che ha: un sorriso. Ricevono, timbrano e invitano a cena.",
        "Gli abitanti chiedono chi parla per il gruppo. {A} si gira: nessuno. Improvvisa un inchino, applausi.",
        "{A} sbaglia a salutare e fa il gesto del torneo di bocce. Gli abitanti ne sono felici: iscrizione aperta.",
        "Gli abitanti consegnano un regolamento di quaranta pagine. {A} lo legge davvero: commozione generale.",
        "Gli abitanti aspettano un regalo. {A} offre una ciabatta: era la misura del capo villaggio. Festa!"],
      ferito: ["Benvenuto ufficiale: danza di tre ore. {A} non salta un passo, le ginocchia presentano il conto.",
        "{A} finisce tutto il piatto per educazione. Era il peperoncino della festa: lingua in sciopero per giorni.",
        "Partita di pallone col villaggio: {A} respinge ogni tiro, anche di faccia. Naso a patata, ma che parate.",
        "{A} sfida tutto il villaggio al tiro alla fune. Le mani, poverine, ne parleranno per giorni.",
        "Il saluto ufficiale è naso contro naso. {A} prende la rincorsa e adesso ha un naso a peperone."],
      male: ["Le nonne del villaggio dicono che {A} mangia poco. Per rimediare serve una vita di pranzi: si resta.",
        "Gli abitanti cercano un portiere per il torneo dell'arcipelago. {A} firma dieci anni di contratto: addio navi.",
        "{A} firma un foglio per gentilezza: era la residenza. Isola per sempre, col turno delle pulizie.",
        "{A} vince per sbaglio il torneo di briscola del villaggio. Il titolo va difeso ogni anno: si resta.",
        "Una nonna del villaggio chiede a {A} di reggere la matassa. È lunghissima: sull'isola per sempre."]
    },
    nave: {
      ok: ["Passa una nave e {A} non ha un piano: salta e basta. Dal ponte un bambino lo dice alla mamma: «C'è qualcuno!».",
        "Senza un piano, {A} si mette in posa sullo scoglio. Dalla nave scattano una foto: qualcuno la guarderà bene.",
        "Una vela all'orizzonte: {A} fa la ruota sulla spiaggia. Il timoniere segna l'isola sulla carta, incuriosito.",
        "{A} alza una ciabatta su un bastone. Il capitano la riconosce, è di bordo, e segna il punto sulla carta.",
        "{A} scrive «EHI» sulla sabbia coi piedi. La nave risponde con due fischi: ripasserà da queste parti."],
      ferito: ["{A} saluta la nave agitando le braccia per due ore. La nave è lontana, il mal di spalle vicinissimo.",
        "{A} rincorre un traghetto lungo la riva e trova lo scoglio col mignolo. L'urlo lo sente solo l'isola.",
        "{A} urla alla nave fino a perdere la voce. Adesso parla come una porta vecchia.",
        "{A} urla alla nave così forte che parte il singhiozzo. La nave è un puntino, hic.",
        "{A} corre incontro alla nave senza guardare e saluta una palma di faccia. Bernoccolo d'onore."],
      male: ["Arriva la nave, ma {A} russa sotto una palma. Lasciano un biglietto: «Dormiva così bene». Isola per sempre.",
        "{A} saluta la nave, la nave saluta col clacson: grande educazione. Poi riparte, e l'isola è per sempre.",
        "La nave chiede chi vuole salire. {A} ha una boccia in mano: «Un attimo!». L'attimo dura per sempre.",
        "Passa la nave, ma {A} ha le mani nell'impasto: «La prossima!». La prossima non c'è: si resta.",
        "La nave cala la scialuppa. {A} ci pensa, guarda il tramonto, dice «naaa». L'isola è per sempre."]
    },
    fuga: {
      ok: ["{A} non ha un piano, ma entra in acqua fino alle ginocchia per vedere com'è. Bella: domani ci pensa.",
        "Senza un piano, {A} chiede indicazioni a un pescatore. «Di là c'è il mondo». È già qualcosa.",
        "{A} disegna una mappa a memoria sulla sabbia. Un'onda ne corregge metà, e la corregge bene.",
        "{A} non ha un piano, ma scopre un passaggio nella barriera corallina. Informazione preziosissima.",
        "{A} chiede al villaggio se parte qualcuno. «Il postino, prima o poi». {A} si mette in lista."],
      ferito: ["{A} parte a nuoto con molto entusiasmo e torna dopo dieci metri con un crampo grande come un melone.",
        "{A} prova a partire su un tronco qualunque: gira, gira, gira. Riva, e mal di mare fino a cena.",
        "{A} si tuffa dallo scoglio del coraggio. Di pancia. L'isola applaude, la pancia diventa rossa.",
        "{A} prova a partire a cavallo di una tartaruga. La tartaruga non è d'accordo: acqua nel naso.",
        "{A} parte a piedi con la bassa marea e torna con l'alta. Ore a mollo: dita a prugna e starnuti."],
      male: ["{A} cerca un piano così a lungo che apre una scuola di piani per naufraghi. Iscrizioni alte, partenze zero.",
        "{A} cammina verso l'orizzonte a bassa marea, trova un isolotto con l'ombra e ci resta per sempre.",
        "{A} aspetta l'idea giusta sull'amaca del villaggio. L'idea non arriva, la pace sì: l'isola è casa.",
        "{A} cerca un'uscita e trova una spiaggia col servizio ai tavoli. Fine delle ricerche: si resta.",
        "{A} prova la fuga così bene che il villaggio ne fa una festa, da rifare ogni anno. Si resta."]
    }
  },

  // ---------------- il finale (alba: è rimasta una persona sola, senza piano; elicottero: più d'una) ----------------
  finale: {
    alba: ["Una nave da crociera sbaglia rotta e trova {A} sulla spiaggia, già con la mano alzata. Si torna a casa! ¦ «C'è il buffet?»",
      "Un elicottero vede {A} ballare e scende a chiedere che ballo è. C'è un posto libero: si torna a casa!",
      "Il traghetto dell'arcipelago si ferma per un guasto proprio qui. {A} dà una botta al motore col sandalo, riparte tutto: si torna a casa! ¦ Mancia rifiutata.",
      "Arrivano i soccorsi, finalmente: «Scusi il ritardo, c'era traffico». {A} torna a casa con la sabbia in tasca.",
      "Un peschereccio attracca per chiedere il sale e riparte con {A} a bordo. Stasera si cena a casa!",
      "La guardia costiera sbarca col megafono. {A} lo chiede in prestito, urla «CASA!» e salta a bordo.",
      "La mamma di {A} arriva in pedalò: «Due settimane senza una chiamata!». Si torna a casa, subito.",
      "Gli abitanti, che l'orario dei traghetti ce l'hanno da sempre, portano {A} al molo. Si torna a casa!",
      "La crociera si ricorda di {A} e manda una barca con un buono sconto. Si torna a casa lo stesso!",
      "Un idrovolante si posa in laguna: il villaggio fa il trenino d'addio e {A} torna a casa. ¦ Con le ricette."],
    elicottero: ["Arriva una barca con un posto solo: sale {A}. Dalla riva {B} fa ciao con un cocco in mano.",
      "C'è posto per una persona. {A} è già a bordo con la cintura; {B} promette di annaffiare le palme. ¦ E di scrivere.",
      "L'aliscafo ha un solo strapuntino: {A} ci si infila e torna a casa. {B} dirige i saluti dal molo.",
      "Chi guida l'idrovolante pesa i passeggeri: passa {A} per tre etti. {B} resta a terra. ¦ Le frittelle."]
  },

  // ---------------- gli eventi rari: {A} e {B} sono due persone ----------------
  eventi: {
    incontro: {
      intro: ["{B} compare sulla spiaggia di {A} «per caso», con una sporta vuota molto grande.",
        "{A} trova {B} che ammira le sue cose con le mani dietro la schiena. Per ora dietro la schiena.",
        "Giorno di mercato sulla spiaggia: {B} chiede a {A} il prezzo di tutto, tranne dell'unica cosa che guarda.",
        "{B} porta a {A} un cocco di buon vicinato. Il cocco è già bevuto, il sorriso è larghissimo.",
        "A metà strada fra le due spiagge {A} incontra {B}, che stava facendo «due passi» da un'ora e mezza.",
        "{B} arriva da {A} con una collana di fiori e un improvviso interesse per l'arredamento.",
        "Bassa marea: le due spiagge diventano una. {B} passeggia fino da {A} fischiettando, a mani vuote.",
        "{B} passa «per caso» da {A} con una carriola vuota. A fine visita spera che non lo sia più.",
        "{B} si siede sulla sabbia accanto a {A}: «Allora, raccontami bene tutto quello che hai».",
        "Il capo villaggio manda {B} a portare un volantino a {A}. La consegna dura due pranzi e un pisolino."],
      ruba: {
        salvato: ["«Me lo presti un secondo?», chiede {B} a {A}. Il secondo dura fino all'altra spiaggia.",
          "{B} propone a {A} uno scambio: quella cosa per una conchiglia rarissima. Ce ne sono quattromila. ¦ Contate.",
          "«Guarda, un delfino!» dice {B}. {A} guarda: il delfino c'è davvero. La cosa salvata dalla nave, invece, no.",
          "{B} offre a {A} un massaggio ai piedi. A occhi chiusi si sta benissimo, e la cosa salvata trasloca."],
        riparo: ["{A} va a prendere l'acqua, torna, e dentro c'è {B} in pantofole: «Prego, si accomodi».",
          "{B} vende a {A} un biglietto per la cascata. Al ritorno sulla porta c'è il campanello di {B}.",
          "{B} appende una tendina al riparo di {A}. Poi un quadro. Poi {B} dice: «Senta, qui è casa mia».",
          "{B} si offre di fare le pulizie a {A}, cambia la serratura di liane e appende il proprio nome."],
        compagno: ["{B} ha la piscina naturale. Chi stava con {A} fa le valigie in tre minuti. ¦ Due per l'asciugamano.",
          "{B} ascolta fino in fondo tutti i racconti che {A} interrompe sempre. Amicizia nuova, trasloco immediato.",
          "{B} offre cena, grattini e l'amaca buona. Chi stava con {A} lascia un biglietto: «Ti voglio bene, ma l'amaca».",
          "{B} frigge banane col vento a favore. Chi stava con {A} segue il profumo e non torna."],
        piano: ["{A} spiega a {B} il piano per andarsene, coi disegni sulla sabbia. {B} prende appunti, poi prende il piano.",
          "«Lo controllo io», dice {B}. {A} si fida e consegna il piano. ¦ Lo sta ancora controllando.",
          "{B} perde a carte tre volte apposta. Alla quarta {A} si gioca il piano, e indovina chi impara a giocare.",
          "{B} si offre di correggere il piano di {A}, porta via la bella copia e lascia gli scarabocchi."]
      },
      guai: {
        salvato: ["Chi sta con {A} vuole fare bella figura e regala a {B} la cosa più utile che c'era. Col fiocco.",
          "Chi sta con {A} scambia la cosa migliore con {B} per un braccialetto di alghe. ¦ Gli sta benissimo."],
        riparo: ["Chi sta con {A} affitta il riparo a {B} per tutta la stagione. In anticipo, e ha già speso i cocchi.",
          "«Fate come a casa vostra», dice a {B} chi sta con {A}. {B} prende le frasi alla lettera."],
        compagno: ["Chi sta con {A} accompagna {B} alla sua spiaggia per cortesia. C'è il tramonto migliore: resta lì.",
          "{B} chiede un'informazione a chi sta con {A}. Tre ore di chiacchiere dopo, vivono sulla stessa spiaggia."],
        piano: ["Chi sta con {A} racconta il piano a {B} «ma non dirlo a nessuno». {B} non lo dice: lo usa.",
          "Chi sta con {A} presta il piano a {B} per farne una copia. Torna la copia. Con le istruzioni al contrario."]
      },
      difende: {
        salvato: ["{B} allunga la mano, {A} gliela stringe: «Piacere!». E non la molla fino al tramonto.",
          "{B} chiede se quella cosa si vende. {A} attacca col racconto del naufragio, dal principio. {B} scappa.",
          "«Bella, quella», dice {B}. «Sì», dice {A}, e ci si siede sopra. Fine del mercato.",
          "{B} chiede in prestito la cosa di {A}. «Certo: compili questi moduli del villaggio». {B} rinuncia.",
          "{B} allunga la mano di notte, ma {A} dorme abbracciando quella cosa come un peluche."],
        compagno: ["{B} si avvicina alle cose di {A}, ma qualcuno fa «ehm ehm». Così forte che {B} saluta e va.",
          "Chi sta con {A} offre a {B} una visita guidata della spiaggia. Finisce, guarda caso, sulla spiaggia di {B}.",
          "{B} ci prova, ma chi sta con {A} non toglie gli occhi di dosso alla sporta. La sporta torna a casa vuota.",
          "{B} offre a chi sta con {A} una torta di banane. «Ho già mangiato». E non si muove di un passo.",
          "{B} fa la sua offerta, ma chi sta con {A} conta le onde e chiede silenzio. Alla millesima {B} non c'è più."],
        fortuna: ["{B} infila le mani nel mucchio sbagliato: era la tana di un paguro. {A} non si accorge di niente.",
          "Mentre {B} sceglie cosa prendere, un'onda fa «splash» e {A} si volta. «Bella giornata, eh?»",
          "{B} porta via di corsa un sacco di {A}. Dentro c'era la spazzatura. ¦ Differenziata, almeno.",
          "{B} si avvicina di soppiatto alle cose di {A} e sveglia un pappagallo che urla «AL LADRO!».",
          "{B} porta via un fagotto dalla spiaggia di {A}: dentro ci sono calzini bagnati. Lo riporta di corsa."]
      },
      allea: ["{A} ha il sale, {B} ha il pesce. La cena finisce in un patto: per un po' ci si guarda le spalle.",
        "{A} e {B} scoprono di avere la stessa scottatura. Sono cose che uniscono: patto della crema, valido subito.",
        "{A} e {B} giocano a tris sulla sabbia finché la marea cancella tutto. Pari e patta, da oggi si danno una mano.",
        "«Tu guardi il mare, io guardo le scimmie», dice {A}. {B} stringe la mano, alleanza fatta: e nessuno guarda i granchi.",
        "{B} aiuta {A} a scacciare un pellicano prepotente. Il pellicano torna con gli amici: serve restare in squadra.",
        "{A} ha l'ombra, {B} ha il ruscello. Un pomeriggio a testa e un patto di buon vicinato.",
        "Il villaggio multa {A} e {B} per i panni stesi storti. Uniti dall'ingiustizia, da oggi fanno il palo a turno.",
        "{A} e {B} si tolgono a vicenda le spine dalla schiena. Dopo una cosa così, è alleanza per forza."]
    },
    duello: {
      intro: ["Una barchetta punta l'isola. Il barcaiolo alza un dito: un posto solo. {A} e {B} si guardano.",
        "Suona una sirena dal mare: c'è un passaggio, ma per una persona. {A} si allaccia i sandali, {B} pure.",
        "Il postino dell'arcipelago ha la canoa quasi piena. «Uno ci sta», dice. {A} e {B} hanno già le valigie in mano.",
        "All'orizzonte una vela, e viene proprio qui. Sulla spiaggia restano {A} e {B}, e la barca è piccola.",
        "Una barca fischia dal largo: c'è una cuccetta libera, una. {A} e {B} smettono di salutarsi.",
        "Accosta una chiatta di banane: fra un casco e l'altro c'è un posto. {A} e {B} si sfilano le ciabatte.",
        "Il capo villaggio annuncia che parte la canoa grande, con un posto. {A} e {B} hanno già gli occhi stretti.",
        "Arriva un gozzo col motore che tossisce: «Ne reggo uno». {A} e {B} cominciano a sorridersi troppo."],
      corsa: {
        con: ["Chi sta con {A} conosce una scorciatoia tra le dune: {B} vede solo la sabbia che vola.",
          "Dalla compagnia di {A} arriva una spinta, un «vai!» e mezzo cocco. {B} vede solo la schiena.",
          "«Corri, al resto penso io!» {A} corre, e {B} si ferma a rispondere a una domanda lunghissima.",
          "Chi sta con {A} si carica le valigie in testa e apre la strada. {B} trascina un trolley nella sabbia.",
          "Chi sta con {A} racconta al barcaiolo tutta l'infanzia, finché arriva {A}. {B} ancora non si vede.",
          "Dalla compagnia di {A} parte un «a destra!»: c'è la stradina del villaggio. {B} lotta con le liane.",
          "Chi sta con {A} fischia come un vigile e la barca accosta proprio lì. {B} corre al molo sbagliato."],
        senza: ["{A} corre senza nessuno che faccia il tifo, tranne tre pellicani. Bastano: {B} è dietro.",
          "{B} si ferma a salutare tutti. {A} non ha nessuno da salutare e arriva alla riva davanti.",
          "{A} parte appena vede la vela, coi sandali in mano. {B} sta ancora cercando il secondo.",
          "{A} scivola giù dalla duna sul sedere e arriva a riva in un lampo. {B} scende a piedi, con dignità.",
          "{A} chiede a una nonna del villaggio e ha la scorciatoia. {B} non chiede a nessuno e gira in tondo."]
      },
      scaletta: {
        prima: {
          con: ["{A} mostra al barcaiolo il suo piano per andarsene. «Tutto questo lavoro? Salga». {B} resta con la mano alzata.",
            "Il barcaiolo ha visto da lontano il piano di {A}: era venuto per quello. Per {B} c'è la prossima, forse.",
            "{B} arriva di corsa, ma {A} è a bordo che spiega il piano al barcaiolo, coi disegni. Si salpa.",
            "Il barcaiolo guarda il piano di {A} e si asciuga una lacrima: «Che lavoro!». {B} può posare la valigia.",
            "Il piano di {A} funziona al primo colpo, tra gli applausi. La barca carica {A} e a {B} lascia un volantino."],
          senza: ["{A} non ha un piano e lo ammette. Il barcaiolo apprezza la sincerità e tende la mano: {B} saluta.",
            "«Chi c'era prima?» chiede il barcaiolo. {A} alza la mano. {B} anche, ma per grattarsi la testa.",
            "{A} non ha un piano, però ha già le scarpe ai piedi. Al barcaiolo basta: {B} le sta ancora cercando.",
            "{A} e {B} alzano la mano insieme. Quella di {A} arriva un palmo più su, e il barcaiolo non guarda altro."]
        },
        dopo: {
          con: ["{B} ha già un piede a bordo, ma il barcaiolo indica il piano di {A}: «È per quello che sono venuto».",
            "{B} arriva alla barca, poi torna indietro per il cappello. {A} col suo piano era pronto da settimane: si salpa.",
            "«Dov'è la persona dei segnali?» chiede il barcaiolo. {B} si volta: era il piano di {A}. Posto assegnato.",
            "{B} sta per salire quando il barcaiolo vede il piano di {A}: «Questo è genio». Si cambia passeggero.",
            "La barca sta per partire con {B}, poi arriva il capo villaggio col piano di {A}: «Merita». E si fa cambio."],
          senza: ["{B} chiede se a bordo c'è il finestrino. Mentre il barcaiolo ci pensa, {A} si siede e basta.",
            "{B} arriva prima, si ferma per il selfie con la barca. Nella foto, a bordo, c'è {A}.",
            "{B} scende un attimo dalla barca per salutare meglio. {A} sale, si siede e ringrazia.",
            "{B} ha un piede a bordo, ma torna a salutare le amache una per una. Poi saluta {A}, che è sulla barca."]
        }
      },
      fine: ["{A} parte verso casa! {B} fa ciao dalla riva, poi si gira: ora ha un'isola intera. ¦ Quasi quasi…",
        "{A} torna a casa con la sabbia nelle scarpe. A {B} restano il tramonto e tutte le amache.",
        "La barca si allontana con {A} a bordo. {B} fa ciao, e un granchio, accanto, fa ciao anche lui.",
        "{A} salpa verso casa! {B} urla di mandare notizie, poi ci ripensa: qui si vive benissimo senza.",
        "Si parte, con {A} a bordo. Il villaggio consola {B} con la cittadinanza onoraria e il turno dei piatti.",
        "{A} torna a casa! A {B} restano l'isola, il tramonto e l'abbonamento al torneo di bocce.",
        "La barca porta via {A}. {B} fa il broncio per un minuto intero, poi arriva la merenda e passa tutto.",
        "{A} saluta dal ponte con due mani. {B} risponde con una: nell'altra c'è un gelato al mango. ¦ Priorità.",
        "{A} parte col souvenir, {B} resta col villaggio, che organizza subito una festa per chi non parte."]
    }
  }
};

window.SG_ASTA_MONDI = window.SG_ASTA_MONDI || {};
window.SG_ASTA_MONDI.naufraghi = {
  id: "naufraghi",
  posti: ["salvato", "riparo", "compagno", "piano"],   // nell'ordine dei 4 round del tema
  emergenze: {
    sbarco: { posto: "salvato", nome: "Lo sbarco", e: "🌊" },
    fame: { posto: "salvato", nome: "Dispensa vuota", e: "🍌" },
    tempesta: { posto: "riparo", nome: "La tempesta", e: "🌀" },
    notte: { posto: "riparo", nome: "La notte nella giungla", e: "🌙" },
    malanno: { posto: "compagno", nome: "Il malanno", e: "🤒" },
    indigeni: { posto: "compagno", nome: "Gli abitanti dell'isola", e: "🗿" },
    nave: { posto: "piano", nome: "Qualcosa all'orizzonte", e: "🚢" },
    fuga: { posto: "piano", nome: "Il giorno buono", e: "🌅" }
  },
  primo: ["sbarco"], notte: ["fame", "notte", "indigeni", "nave"], giorno: ["tempesta", "malanno", "fuga", "fame"], diNotte: true,
  pesante: "", cura: "malanno",
  finale: "piano",   // chi resta alla fine torna a casa grazie a quello che ha in questo posto (le frasi «finale» dell'oggetto)
  inc: { arma: "salvato", comp: "compagno" },
  duello: { tipo: "posto", nome: "Un posto solo", e: "⛵", corsa: "compagno", scaletta: "piano" },
  N: {"ok":{"A":0.9,"B":0.62,"C":0.34,"":0.3},"male":{"A":0.02,"B":0.1,"C":0.22,"":0.34},"ferito":0.1,"sale":0.035,"pesante":0.08,"rumore":2,"attSceso":0.5,"pesoBase":0.5,"pesoForza":0.08,"pesoAtt":0.45,"quanti":0.85,"grazia":2,"maledetta":1,"graziaPochi":3,"quantiDopo":0.8,"libero":0.25,"folla":8,"saleFolla":0.047,"chiude":0.65,"peso":{"pochi":{"arma":0.69,"rifugio":1.1,"trasporto":1.47,"compagno":0.804,"salvato":1.537,"riparo":1.189,"piano":0.71},"medi":{"arma":0.72,"rifugio":1.3,"trasporto":1.08,"compagno":0.914,"salvato":1.294,"riparo":1.176,"piano":0.856},"tanti":{"arma":0.88,"rifugio":1.01,"trasporto":1.25,"compagno":0.906,"salvato":1.165,"riparo":1.197,"piano":0.972}},"fasi":10,"eventi":{"incontro":0.34,"incDa":1,"incGiorni":1,"allea":0.2,"ruba":0.7,"difArma":0.06,"difComp":{"A":0.12,"B":0.06,"C":-0.12},"alleaOk":0.15,"alleaMale":0.06,"elicottero":0.4,"elDa":2,"elSpan":4,"vantaggio":1}},
  testi: {
    fasi: ["Giorno 1", "Giorno 3", "Giorno 7", "Giorno 12", "Giorno 20", "Giorno 33", "Giorno 47", "Giorno 64", "Giorno 90", "Giorno 120"], fasiDuello: "L'ultimo giorno",  faseIcona: "🏝️",
    posto: { salvato: "🧳 Salvato", riparo: "⛺ Riparo", compagno: "🦜 Compagno", piano: "🗺️ Piano" },
    spiega: { sbarco: "La nave è andata: tocca a quello che hai salvato.", fame: "Si cerca da mangiare: tocca a quello che hai salvato.",
      tempesta: "Arriva la tempesta: tocca ai ripari.", notte: "Rumori nella giungla: tocca ai ripari.",
      malanno: "Qualcuno non si sente bene: tocca ai compagni.", indigeni: "Arrivano gli abitanti dell'isola: tocca ai compagni.",
      nave: "Passa qualcosa al largo: tocca ai piani per andarsene.", fuga: "Si prova a partire: tocca ai piani per andarsene.",
      posto: "Una barca e un posto solo: decidono il compagno e il piano." },
    ok: "✅ {n} se la cava", cura: "💚 {n} torna in forma", male: "🌴 {n} resta sull'isola", ferito: "🤕 Un acciacco per {n}", scappa: "👋 Il compagno se ne va",
    perde: { salvato: "❌ {n} non ce l'ha più", riparo: "❌ {n} senza un riparo", compagno: "❌ {n} senza compagno", piano: "❌ {n} senza un piano" },
    fuori: "🌴", feritoIcona: "🤕", vivi: ["🏖️", "in attesa"], alba: "🚢 Si torna a casa", vince: "🏆 {n} torna a casa!",
    att: "👀 Si fa notare: ", coppia: "🤝 Ci si dà una mano: con ", incontro: "🐚 Vicini di spiaggia", allea: "🤝 Per un po' ci si dà una mano",
    sale: "⛵ {n} sale a bordo", senza: { compagno: "Senza compagno", piano: "Senza un piano" },
    classifica: { vince: "🚢 Torna a casa", terra: "🥈 Per un posto", fuori: "🌴 Resta · " },
    chi: "🏝️ Chi torna a casa?", aCheSiamo: "🏝️ l'isola: chi torna a casa?",
    maledetta: "attira le scimmie"
  },
  frasi: window.SG_ASTA_NAUFRAGHI
};
