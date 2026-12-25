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
    "Gabbia con Due Galline": { tag: "r",
      sbarco: {
        ok: ["Un grosso varano occupa la spiaggia: le galline di {A} starnazzano tanto che cambia isola.",
          "{A} mette la gabbia sulla sabbia e una gallina fa l'uovo dentro una conchiglia: benvenuto servito."],
        perde: ["{A} apre la gabbia per far prendere aria alle galline e loro partono in missione nella giungla."],
        ferito: ["Sul canotto le galline litigano per il posto e {A} ne esce con la faccia piena di piume e beccate."]
      },
      fame: {
        ok: ["Dispensa vuota, ma le galline no: {A} trova due uova calde e una frittata sulla pietra al sole.",
          "Le galline di {A} scovano da sole un campo di mais selvatico. Si va dietro di loro e si fa la polenta."],
        perde: ["Le galline si presentano al pollaio del villaggio, fanno amicizia e a {A} rimane la gabbia vuota."],
        ferito: ["{A} infila la mano nella gabbia per l'uovo e la gallina reagisce: quattro dita in sciopero."],
        male: ["Le galline covano e nascono diciotto pulcini: {A} non può lasciare la famiglia e non lascia l'isola."]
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
    "Orologio a Pendolo": { tag: "r",
      sbarco: {
        ok: ["{A} arriva a riva a cavalcioni del pendolo, che galleggia e suona le nove in mare aperto.",
          "Piantato sulla spiaggia il pendolo di {A} diventa il municipio dell'isola: finalmente si sa l'ora."],
        perde: ["Una marea alta si porta via il pendolo: da lontano batte mezzanotte e {A} saluta."],
        ferito: ["{A} trasporta l'orologio in testa sulla sabbia: collo storto, orario sbagliato."]
      },
      fame: {
        ok: ["Suona mezzogiorno e il villaggio corre a tavola: {A} ha già il posto accanto alla pentola.",
          "{A} affitta il pendolo al villaggio per le riunioni: ogni ora è pagata in pane."],
        perde: ["Il villaggio voleva da anni un campanile: {A} lo scambia per una botte di marmellata."],
        ferito: ["Il pendolo dondola proprio mentre {A} si china a raccogliere le bacche: bernoccolo al tocco."],
        male: ["{A} diventa custode dell'ora dell'isola: se parte, nessuno sa più quando si pranza. Quindi non parte."]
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
    "Retino per Farfalle": { tag: "",
      sbarco: {
        ok: ["Col retino {A} ripesca dal mare i documenti, un sandalo e il cappellino del capitano.",
          "{A} scende dal canotto e acchiappa al volo un aquilone scappato a un bambino: il villaggio applaude."],
        perde: ["Un pesce volante centra il retino di {A} e se lo porta via come una sciarpa nuova."],
        ferito: ["{A} insegue una farfalla bellissima col retino e finisce nel cespuglio spinoso fino alle ascelle."]
      },
      fame: {
        ok: ["{A} scopre che il retino acchiappa anche i gamberi: ora ha un brodo e un'aria da chef.",
          "Con il retino {A} coglie i fichi dei rami alti senza arrampicarsi: la dispensa trabocca."],
        perde: ["{A} dà il retino a un bambino del villaggio in cambio di una merenda. Lui ci pesca subito le scarpe."],
        ferito: ["{A} acchiappa per sbaglio un nido di vespe nel retino: corsa fino al mare e naso come una melanzana."],
        male: ["Le farfalle dell'isola sono diecimila e {A} giura di contarle tutte: la nave si stufa di aspettare."]
      } },
    "Bicicletta Pieghevole": { tag: "",
      sbarco: {
        ok: ["{A} pedala sul bagnasciuga suonando il campanello: i gabbiani si spostano e fanno strada fino a riva.",
          "Sull'isola c'è un solo sentiero; {A} apre la bici, fa il giro e sceglie la spiaggia prima di tutti."],
        perde: ["{A} appoggia la bici sul bagnasciuga: una tartaruga si incastra nel telaio e se la porta in mare."],
        ferito: ["La bici di {A} si richiude a metà discesa: atterraggio sul sedere e niente sedie fino a domani."]
      },
      fame: {
        ok: ["{A} lega una cesta al manubrio e fa il giro dell'isola: torna col cestino pieno di manghi e avocado.",
          "{A} consegna in bici le zuppe del villaggio e si fa pagare in ciotole piene."],
        perde: ["{A} scambia la bici per un pranzo coi fiocchi: il capo villaggio ci va in giro a zigzag."],
        ferito: ["A pancia vuota {A} pedala in salita sotto il sole e scende con le gambe di gelatina."],
        male: ["La bici porta {A} a un frutteto dall'altra parte dell'isola: la nave suona, ma fin lì non si sente niente."]
      } },
    "Dizionario": { tag: "",
      sbarco: {
        ok: ["{A} legge dal dizionario «buongiorno» in dialetto dell'isola: il villaggio porta asciugamani e limonata.",
          "Il dizionario si apre alla parola «riparo»: {A} legge la definizione ad alta voce e ne costruisce uno."],
        perde: ["{A} fa del dizionario una zattera per le ciabatte: la carta si gonfia e affonda dalla A alla Z."],
        ferito: ["{A} porta il dizionario sulla testa per guadare il torrente: scivola, e un volume in fronte fa male."]
      },
      fame: {
        ok: ["{A} trova nel dizionario la voce «commestibile», con disegni: cena pronta, e senza mal di pancia.",
          "{A} insegna al capo villaggio la parola «formaggio»: gli piace tanto che ne porta una forma intera."],
        perde: ["{A} cede il dizionario per tre focacce. Il capo villaggio lo legge a cena: ora parla solo in rima."],
        ferito: ["{A} cerca «fungo», legge metà pagina e mangia quello sbagliato: pancia a tamburo per ore."],
        male: ["Al villaggio serve un interprete per turisti: {A} si innamora del mestiere e resta dietro al banco."]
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
    "Fisarmonica": { tag: "r",
      sbarco: {
        ok: ["{A} suona la fisarmonica sul canotto: un delfino si incuriosisce e fa da guida fino alla spiaggia.",
          "Allo sbarco parte un valzer: il villaggio corre a ballare e poi invita {A} a cena."],
        perde: ["{A} apre la fisarmonica sotto un ramo pieno di spine: il mantice si buca e fa solo «pff»."],
        ferito: ["{A} scende a riva suonando e la fisarmonica, chiudendosi, pizzica la pancia: livido viola."]
      },
      fame: {
        ok: ["Fame da lupi: {A} suona sotto le finestre del villaggio e piovono pane e salame.",
          "Una stecca tremenda della fisarmonica fa cadere tutti i cocchi dalla palma: {A} ringrazia."],
        perde: ["{A} suona la fisarmonica sotto la pioggia: i tasti si incollano tutti e la musica è finita."],
        ferito: ["{A} suona per ore in cambio di frutta: alla fine le braccia fanno così male che non si piegano più."],
        male: ["Il villaggio nomina {A} orchestra ufficiale: tre feste a settimana e il calendario è pieno fino a giugno."]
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
    "Monopattino": { tag: "",
      sbarco: {
        ok: ["{A} usa il monopattino come carrello per portare le valigie dal canotto alla palma.",
          "A riva {A} corre in monopattino sulla sabbia dura e prenota il posto all'ombra prima di tutti."],
        perde: ["Allo sbarco {A} mette giù il monopattino sugli scogli: la ruota si stacca e rotola via."],
        ferito: ["Sbarcando {A} sale sul monopattino sulla sabbia molle: la ruota si blocca e si va di faccia."]
      },
      fame: {
        ok: ["A corto di cibo, in monopattino {A} fa il giro della spiaggia e torna con sei uova.",
          "{A} consegna le zuppe del villaggio in monopattino e tiene una ciotola per ogni giro."],
        perde: ["{A} carica il monopattino di dodici cocchi: il manubrio si spezza e finisce la carriera."],
        ferito: ["{A} porta giù dalla collina una pila di cocchi in monopattino e frena col ginocchio."],
        male: ["In monopattino {A} trova dietro la collina un frutteto enorme: ci pianta la tenda e ciao partenza."]
      } },
    "Album da Disegno": { tag: "",
      sbarco: {
        ok: ["{A} disegna sull'album la spiaggia vista dal canotto, trova il punto senza scogli e approda liscio.",
          "A riva {A} fa il ritratto a un bambino del villaggio: la famiglia offre subito la cena."],
        perde: ["{A} usa l'album per ripararsi dalla pioggia: i fogli diventano una pappa di colori."],
        ferito: ["{A} disegna mentre scende a riva senza guardare i piedi e finisce in una buca: caviglia gonfia."]
      },
      fame: {
        ok: ["Fame nera: {A} disegna sull'album un pesce e il pescatore, per non deludere, ne porta tre veri.",
          "Il villaggio non ha foto del capo: {A} gli fa il ritratto sull'album e riceve un prosciutto."],
        perde: ["{A} strappa l'ultima pagina per incartare la frittura e il vento porta via tutto l'album."],
        ferito: ["{A} disegna un frutto mai visto, poi lo assaggia per capire il colore: labbra blu e gonfie."],
        male: ["{A} apre una mostra con i disegni dell'isola, ne ordinano altri cento e il ritorno salta."]
      } },
    "Macchina per i Popcorn": { tag: "r",
      sbarco: {
        ok: ["{A} issa la macchina dei popcorn sul canotto come un faro: le altre scialuppe la seguono fino a riva.",
          "La macchina di {A} scoppietta appena a terra: il villaggio corre a vedere e offre un tetto."],
        perde: ["La macchina per i popcorn di {A} scivola giù allo sbarco e affonda facendo «pop»."],
        ferito: ["{A} porta la macchina in braccio sulla sabbia molle, sprofonda e la schiena fa crac."]
      },
      fame: {
        ok: ["Non resta una briciola: {A} trova del mais selvatico e riempie di popcorn tutta la spiaggia affamata.",
          "Alla festa del villaggio mancano gli stuzzichini: {A} scoppia popcorn e si guadagna un arrosto."],
        perde: ["{A} mette troppo mais nella macchina: un botto, il coperchio vola via e non si richiude più."],
        ferito: ["{A} apre lo sportello per assaggiare e i chicchi ancora caldi saltano tutti sul naso."],
        male: ["Il villaggio vuole popcorn a ogni spettacolo: {A} ha il turno fisso e niente traghetto."]
      } },
    "Frusta da Cucina": { tag: "",
      sbarco: {
        ok: ["{A} usa la frusta come antenna con uno straccetto rosso: le altre scialuppe la seguono senza perdersi.",
          "Il pasticciere del villaggio non aveva mai visto una frusta: {A} gli monta la panna di cocco ed è amore."],
        perde: ["{A} usa la frusta per grattarsi la schiena: i fili si aprono come un fiore e non monta più niente."],
        ferito: ["{A} sbarca facendo roteare la frusta e ci si incastra un ciuffo di capelli."]
      },
      fame: {
        ok: ["Dispensa quasi vuota: {A} sbatte due uova di gallina selvatica e nasce una frittata per quattro.",
          "La nonna del villaggio ha il braccio stanco: {A} le monta la crema di banana e ne porta via metà."],
        perde: ["{A} sbatte con la frusta un cocco duro come un sasso: resta in mano solo il manico."],
        ferito: ["{A} monta la spuma di cocco per un'ora di fila: il polso entra in sciopero."],
        male: ["{A} monta una crema così buona che il villaggio la vuole ogni mattina: di partire non si parla più."]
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
    "Lavagna coi Gessetti": { tag: "",
      sbarco: {
        ok: ["{A} scrive «AIUTO» sulla lavagna dal canotto: i pescatori del villaggio leggono e vengono a rimorchiare.",
          "A riva tutti litigano sul posto: {A} fa i turni sulla lavagna, pace fatta e posto migliore in premio."],
        perde: ["{A} lascia la lavagna al sole sul canotto: si spacca a metà come un biscotto."],
        ferito: ["{A} scende a riva con la lavagna in testa per ripararsi, urta un ramo e si fa un bernoccolo."]
      },
      fame: {
        ok: ["La frutta è finita: {A} scrive sulla lavagna «lezioni di italiano, un pesce l'una» e c'è la fila.",
          "La mensa del villaggio non ha il menù: {A} lo scrive coi gessetti e mangia gratis."],
        perde: ["{A} usa la lavagna come tagliere per i cocchi: al terzo colpo restano solo schegge."],
        ferito: ["{A} fa stridere il gesso sulla lavagna per scacciare le zanzare: restano i brividi ai denti per ore."],
        male: ["{A} apre la scuola dell'isola e la prima classe ha quaranta iscritti: fino alla pagella non si parte."]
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
    "Treccia d'Aglio": { tag: "",
      sbarco: {
        ok: ["Zanzare sulla riva: {A} agita la treccia d'aglio, si scansano e nessuno si fa pungere.",
          "Sulla spiaggia {A} appende l'aglio e il cuoco del villaggio, innamorato del profumo, offre da mangiare."],
        perde: ["Una capra affamata strappa la treccia d'aglio dalle mani di {A} e la mangia tutta."],
        ferito: ["{A} mastica uno spicchio per non avere mal di mare e arriva a riva con la bocca in fiamme."]
      },
      fame: {
        ok: ["Niente da mangiare: {A} strofina l'aglio su pane di cocco e nasce la bruschetta dell'isola.",
          "Il villaggio pesca tanto ma mangia sciapo: {A} regala due spicchi e riceve il pesce migliore."],
        perde: ["{A} appende l'aglio sopra il fuoco: si arrostisce troppo e diventa carbone."],
        ferito: ["A pancia vuota {A} divora cinque spicchi crudi e lo stomaco fa i fuochi d'artificio."],
        male: ["Il cuoco del villaggio chiede a {A} di insegnare la cucina italiana: le lezioni non finiscono più."]
      } },
    "Mazza da Golf": { tag: "",
      sbarco: {
        ok: ["Il canotto si incaglia in una secca: {A} usa la mazza per spingerlo fino alla sabbia.",
          "Appena a terra {A} fa volare un cocco con la mazza nella cesta di una signora, che invita a cena."],
        perde: ["{A} prova lo swing contro uno scoglio per scena: la mazza si piega a ferro di cavallo."],
        ferito: ["{A} prova un colpo sulla sabbia appena sceso a terra e il manico rimbalza sul mento."]
      },
      fame: {
        ok: ["La cambusa è deserta: {A} lancia un sasso con la mazza, centra il casco di banane e lo fa cadere.",
          "Il postino in canoa vuole imparare il golf: {A} gli insegna e la lezione si paga a polli."],
        perde: ["{A} usa la mazza da golf per rompere una noce di cocco: la testa vola via e resta il bastone."],
        ferito: ["{A} tira un colpo verso il cocco, lo manca e la schiena si avvita come una vite."],
        male: ["{A} costruisce il primo campo da golf dell'isola con diciotto buche: deve finirlo, niente partenza."]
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
    "Boccia col Pesce Rosso": { tag: "",
      sbarco: {
        ok: ["{A} arriva a riva con la boccia in alto: il pesce rosso arriva fresco e senza un graffio.",
          "Il pesce rosso guarda fisso a destra finché {A} non ci va: c'è una sorgente di acqua dolce."],
        perde: ["Il pesce rosso vede il mare, fa un salto e sceglie la libertà. {A} lo saluta con la boccia vuota."],
        ferito: ["{A} porta la boccia sulla testa per tenere il pesce all'ombra: collo di marmo."]
      },
      fame: {
        ok: ["Il pesce rosso fa le bolle verso il nido delle uova: {A} le trova e gli dà la prima briciola.",
          "I bambini del villaggio pagano in frutta per vedere il pesce rosso: {A} apre il museo."],
        perde: ["Al laghetto del villaggio il pesce rosso trova famiglia: {A} lo lascia lì, boccia compresa."],
        ferito: ["{A} si china a baciare il pesce e sbatte il naso sul vetro: naso a pomodoro."],
        male: ["Il villaggio venera il pesce rosso e nomina {A} custode di corte: vitto, alloggio e niente più navi."]
      } },
    "Abbonamento della Palestra": { tag: "",
      sbarco: {
        ok: ["{A} sventola l'abbonamento e fa fare ginnastica a un tacchino selvatico: la giornata parte benissimo.",
          "La tessera plastificata fa da paletta per la sabbia: {A} si scava il letto in cinque minuti."],
        perde: ["Il vento porta via la tessera: {A} la insegue per tre metri, record di sempre, poi lascia perdere."],
        ferito: ["Per non sprecare l'abbonamento, {A} fa venti squat sugli scogli: cosce di legno per giorni."]
      },
      fame: {
        ok: ["{A} mostra la tessera al villaggio come diploma di ginnastica: una lezione in cambio di lasagne.",
          "Con la tessera affilata sul sasso {A} affetta un ananas, finalmente un uso per l'abbonamento."],
        perde: ["{A} usa la tessera per grattare la corteccia e la spezza in due. Disdetta automatica."],
        ferito: ["{A} scala la palma «per fare braccia»: scende senza banane e con i muscoli in sciopero."],
        male: ["{A} apre una palestra di tronchi e il villaggio firma a vita, senza disdetta. Pure per chi insegna."]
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
    "Bomboniera del Matrimonio": { tag: "",
      sbarco: {
        ok: ["{A} arriva a riva e scarta un confetto: anche il naufragio ha il suo rinfresco.",
          "La bomboniera col tulle fa da zanzariera per il naso di {A}: elegantissima e utile."],
        perde: ["Un gabbiano strappa la bomboniera a {A} e la porta in dono a un matrimonio tra gabbiani."],
        ferito: ["{A} morde un confetto duro come un sasso: un molare si prende la giornata libera."]
      },
      fame: {
        ok: ["Con la bomboniera in mano {A} passa per un invito vero a un matrimonio: quattordici portate.",
          "Cinque confetti in tutto: {A} ne regala uno a un bimbo, che torna con la nonna e una teglia di pasta."],
        perde: ["La suocera del capo villaggio vuole la bomboniera di {A} in vetrina e la paga in pesce."],
        ferito: ["Il tulle si incastra in bocca mentre {A} mordicchia un confetto: tosse per mezz'ora."],
        male: ["Al villaggio la bomboniera vale come proposta di matrimonio: {A} si sposa e resta per sempre."]
      } },
    "Fermaporta": { tag: "",
      sbarco: {
        ok: ["{A} non ha porte ma ha un fermaporta: ne costruisce una di foglie apposta per usarlo.",
          "Il fermaporta a forma di cuneo tiene fermo il telo nel vento: {A} dorme beatamente."],
        perde: ["Il fermaporta sprofonda nella sabbia molle: {A} scava fino a sera e trova solo un tappo."],
        ferito: ["{A} inciampa nel fermaporta lasciato al buio: alluce grosso come una prugna."]
      },
      fame: {
        ok: ["{A} usa il cuneo per spaccare un cocco con un sasso: due scodelle e un sorriso.",
          "La nonna ha una porta che sbatte da trent'anni: {A} la ferma e riceve un pranzo di gala."],
        perde: ["Il villaggio ha una porta sola e adotta il fermaporta: a {A} resta un casco di banane."],
        ferito: ["{A} tira il fermaporta a un cocco: il cocco non si muove, il fermaporta torna in fronte."],
        male: ["{A} diventa l'unica salvezza per le porte sbattute del villaggio: sono quattrocento. Si resta."]
      } },
    "Grattugia per il Formaggio": { tag: "",
      sbarco: {
        ok: ["{A} usa la grattugia come lima per le unghie piene di sabbia. Primo giorno, manicure.",
          "{A} mette la grattugia davanti al falò: mille puntini di luce, la spiaggia sembra una discoteca."],
        perde: ["La grattugia di {A} scivola nella tana di un polpo, che non aveva mai avuto niente per grattarsi."],
        ferito: ["{A} si siede sulla grattugia lasciata nella sabbia: fondoschiena a puntini."]
      },
      fame: {
        ok: ["{A} grattugia il cocco a neve: il villaggio paga in pane i dolci più soffici dell'isola.",
          "{A} grattugia un pezzo di formaggio di capra del villaggio sulla pasta di taro: ovazione."],
        perde: ["La cuoca del villaggio si mette al collo la grattugia di {A} come una medaglia. Ricambia in lasagne."],
        ferito: ["{A} grattugia il cocco con slancio e si grattugia pure le nocche."],
        male: ["Con la grattugia {A} apre la prima pasticceria dell'isola: torte prenotate fino al 2090. ¦ Casa? Quale?"]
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
    "Candela Profumata": { tag: "",
      sbarco: {
        ok: ["{A} arriva a riva con la candela alla vaniglia: la spiaggia profuma di bagno di casa.",
          "La prima sera {A} accende la candela sulla sabbia: due fenicotteri si fanno gli occhi dolci."],
        perde: ["A mezzogiorno la candela di {A} diventa una pozzanghera di vaniglia, con lo stoppino che galleggia."],
        ferito: ["{A} annusa la candela accesa da troppo vicino: la punta del naso ora è una caldarrosta."]
      },
      fame: {
        ok: ["Il profumo di vaniglia attira una nonna che cerca la torta: {A} la aiuta a impastarla e ne mangia metà.",
          "{A} fa luce al vecchio pescatore che rammenda la rete: in cambio, un secchio di pesce."],
        perde: ["Il capo villaggio porta al tempio la candela di {A}: era proprio l'aroma che mancava. Paga in ananas."],
        ferito: ["Sembrava budino alla vaniglia e {A} ne morde un angolo: mal di pancia profumatissimo."],
        male: ["{A} apre la spa del villaggio con quella candela e il capo prenota tutti i giovedì della sua vita."]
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
    "Trofeo di Bocce": { tag: "",
      sbarco: {
        ok: ["{A} arriva a riva col trofeo alzato come alle premiazioni: i pellicani fanno la ola.",
          "Nella coppa del trofeo {A} raccoglie pioggia fresca: la prima bevuta si fa in oro finto."],
        perde: ["Una fregata scambia il trofeo di {A} per un pesce d'oro e se lo porta al nido."],
        ferito: ["{A} alza il trofeo come alle Olimpiadi e se lo fa cadere sul piede: alluce a melanzana."]
      },
      fame: {
        ok: ["Il villaggio vede la coppa e sfida {A} a bocce coi cocchi: vince il pranzo e il dessert.",
          "{A} cucina il pesce nella coppa delle bocce: sul fondo si legge «terzo posto». Sa di vittoria."],
        perde: ["{A} mette in palio il trofeo nel torneo del villaggio e perde per un centimetro. Cena comunque offerta."],
        ferito: ["Lancio di cocco in stile bocce: il cocco torna indietro e prende {A} sullo stinco."],
        male: ["{A} allena la nazionale bocce dell'isola: il Mondiale è tra dodici anni. Si resta."]
      } },
    "Maracas": { tag: "r",
      sbarco: {
        ok: ["{A} scuote le maracas all'arrivo: i pappagalli ballano e indicano il ruscello.",
          "{A} dà la sveglia con le maracas: l'isola si alza di buon umore e porta la colazione."],
        perde: ["{A} agita le maracas sul molo con troppa passione: una vola in mare, l'altra la segue."],
        ferito: ["{A} suona le maracas senza sosta: ora i gomiti fanno cha cha cha da soli."]
      },
      fame: {
        ok: ["Ritmo latino al villaggio: {A} suona e la nonna porta a ogni ritornello un piatto.",
          "{A} scuote la palma a tempo con le maracas: piovono datteri, uno per battuta."],
        perde: ["Il complesso del villaggio arruola le maracas: {A} riceve un pranzo di compenso."],
        ferito: ["{A} scuote le maracas vicino a un nido di vespe: punture in ritmo di samba."],
        male: ["{A} entra nella banda del villaggio con le maracas: il primo sabato libero è tra undici anni."]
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
    "Calcolatrice": { tag: "",
      sbarco: {
        ok: ["{A} calcola quanti cocchi servono per una settimana: undici e mezzo. Il panico si calma.",
          "La calcolatrice si accende al primo sole: {A} scrive 505, legge «SOS» e si sente già in salvo. ¦ Quasi."],
        perde: ["Un granchio preme tutti i tasti insieme della calcolatrice di {A}, si innamora e la trascina in tana."],
        ferito: ["{A} somma a mente e calcolatrice sotto il sole: mal di testa a doppia cifra."]
      },
      fame: {
        ok: ["{A} fa i conti al mercatino del villaggio: nessuno sapeva le divisioni. Stipendio in pesce.",
          "{A} divide le banane del villaggio al millimetro, senza liti: la mancia è il casco più grosso."],
        perde: ["Il ragioniere del villaggio adotta la calcolatrice di {A} e la paga con un cesto di uova."],
        ferito: ["{A} conta sulla calcolatrice i fichi mangiati: quarantasette. La pancia presenta il conto."],
        male: ["{A} fa le tasse dei cocchi per tutto il villaggio e il lavoro torna ogni primavera: si resta."]
      } },
    "Palla di Vetro con la Neve": { tag: "",
      sbarco: {
        ok: ["{A} scuote la palla e la neve cade: i quaranta gradi sembrano un po' meno.",
          "La palla di vetro attira i bambini del villaggio: fanno vedere a {A} la spiaggia più fresca."],
        perde: ["La palla rotola giù dalla duna e finisce nel mare. {A} vede nevicare sott'acqua."],
        ferito: ["{A} si appoggia la palla in fronte per rinfrescarsi: il vetro fa da lente, pallino rosso."]
      },
      fame: {
        ok: ["Il capo villaggio non ha mai visto la neve: paga a {A} un banchetto per tre scosse.",
          "{A} mostra la neve alla nonna, che si commuove e inforna biscotti per tutta la settimana."],
        perde: ["Un bambino del villaggio scoppia in lacrime: {A} gli cede la palla per un panino dolce."],
        ferito: ["{A} beve l'acqua della neve finta per sete: pancia in bufera."],
        male: ["{A} apre il museo della neve con un pezzo solo e fa da guida: il giro dura un minuto, il contratto no."]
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
    "Piantina Grassa": { tag: "",
      sbarco: {
        ok: ["{A} appoggia la piantina sul posto migliore della spiaggia: nessuno si siede vicino a quelle spine.",
          "Il villaggio tratta le piantine grasse come ospiti d'onore: {A} e la sua hanno subito una capanna."],
        perde: ["La piantina di {A} cade dal canotto e una corrente gentile la porta a fare la crociera da sola."],
        ferito: ["{A} abbraccia la piantina al petto per proteggerla dalle onde e arriva a riva che sembra un puntaspilli."]
      },
      fame: {
        ok: ["La piantina fiorisce e un colibrì indica i frutti dolci lì accanto: {A} fa il pieno.",
          "La fioraia del villaggio vuole un rametto: {A} lo dà per un sacco di patate e la piantina resta intera."],
        perde: ["{A} scambia la piantina grassa con una pannocchia: la piantina si è già ambientata al villaggio."],
        ferito: ["{A} tasta la piantina per vedere se è commestibile. Non lo è, e le dita lo ricordano."],
        male: ["La piantina sta benissimo sull'isola e a casa soffrirebbe il freddo: {A} decide di restare con lei."]
      } },
    "Nano da Giardino": { tag: "",
      sbarco: {
        ok: ["{A} pianta il nano sulla spiaggia: il villaggio ride, gli mette una collana di fiori e invita tutti a cena.",
          "{A} mette il nano di guardia alle valigie e ogni scimmia che si avvicina cambia idea davanti al sorriso."],
        perde: ["Un'onda ribalta il canotto di {A}: il nano da giardino parte per il largo, sempre sorridente."],
        ferito: ["{A} porta il nano in braccio sugli scogli, il nano scivola e atterra sul piede: un dito blu."]
      },
      fame: {
        ok: ["Il nano ha il cappellino a cono: {A} lo capovolge sotto il cocco bucato e raccoglie il latte.",
          "Un bambino del villaggio s'innamora del nano: {A} glielo presta un giorno e riceve un cesto di frutta."],
        perde: ["{A} scambia il nano con un sacchetto di noccioline. La signora del villaggio lo battezza Fiorenzo."],
        ferito: ["{A} interroga il nano sul cibo per un'ora sotto il sole, finché il nano risponde. Era un colpo di sole."],
        male: ["Il nano finisce nell'orto del villaggio e {A} accetta il posto di giardiniere per stargli vicino."]
      } },
    "Bolle di Sapone": { tag: "",
      sbarco: {
        ok: ["{A} soffia bolle enormi sulla spiaggia: i bambini del villaggio accorrono e la mamma porta il pranzo.",
          "Il pappagallo scontroso dell'isola si mette a inseguire le bolle di {A} e lascia il ramo migliore."],
        perde: ["{A} apre il tubetto sul canotto, un'onda ci salta sopra e il mare fa schiuma per mezz'ora."],
        ferito: ["{A} soffia tante bolle per farsi notare: gira la testa e il sedere finisce sulla sabbia che scotta."]
      },
      fame: {
        ok: ["{A} vende bolle al villaggio, una banana a bolla grossa: a sera ha un casco intero.",
          "Una farfalla segue le bolle di {A} fino a un albero di prugne: colazione servita."],
        perde: ["{A} baratta le bolle per una ciotola di riso: ora il capo villaggio soffia durante le riunioni."],
        ferito: ["{A} soffia troppo a stomaco vuoto, le bolle tornano indietro e c'è sapone negli occhi."],
        male: ["{A} ha le bolle prenotate per ogni compleanno del villaggio: agenda piena per tre anni."]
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
    "Sturalavandini": { tag: "",
      sbarco: {
        ok: ["Sullo scoglio viscido {A} si tiene con lo sturalavandini: è l'unico sbarco senza scivoloni.",
          "Il canotto imbarca acqua: {A} la pompa fuori con lo sturalavandini, a tempo di musica, e tocca riva."],
        perde: ["Lo sturalavandini di {A} si incolla a una tartaruga di passaggio, che parte con la nuova antenna."],
        ferito: ["{A} prova lo sturalavandini sulla propria guancia per scherzo: gira con la faccia a timbro rosso."]
      },
      fame: {
        ok: ["{A} dà un colpo di sturalavandini alla tana nel fango e schizza fuori un bel pesce-gatto.",
          "Il lavabo del villaggio è intasato da giorni: {A} lo libera e il capo paga con un banchetto."],
        perde: ["{A} baratta lo sturalavandini per un paniere di fichi: ora il villaggio lo venera come un tesoro."],
        ferito: ["{A} lancia lo sturalavandini contro un casco di banane, ma torna indietro: centro sulla pancia."],
        male: ["{A} stura un tubo e la voce gira: ogni capanna vuole un intervento, agenda piena fino a Pasqua 2040."]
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
    "Gettoni dell'Autoscontro": { tag: "",
      sbarco: {
        ok: ["Il villaggio non ha mai visto gettoni luccicanti: {A} ne regala uno e riceve un passaggio in canoa.",
          "{A} lancia un gettone per decidere la spiaggia: esce testa, e lì c'è la sorgente."],
        perde: ["{A} scava una buca per nascondere i gettoni e poi dimentica dove: spiaggia intera, zero tesoro."],
        ferito: ["Appena a terra {A} pesta a piedi nudi i gettoni caduti: cerchietti stampati sotto i piedi."]
      },
      fame: {
        ok: ["Non resta una briciola: {A} vende i gettoni al villaggio come monete portafortuna, una banana l'uno.",
          "{A} inventa il gioco del gettone con i bambini: chi perde porta un frutto, e ne arrivano venti."],
        perde: ["Una gazza adocchia i gettoni lucidi e {A} li vede sparire sul ramo più alto."],
        ferito: ["{A} morde un gettone per vedere se è cioccolato: un dente protesta per tutta la sera."],
        male: ["Il villaggio adotta i gettoni come moneta e {A} deve tenere la cassa del villaggio: niente ferie."]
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
    "Cornice Vuota": { tag: "",
      sbarco: {
        ok: ["Appena a terra {A} inquadra il tramonto con la cornice: il villaggio si mette in posa e invita a cena.",
          "La cornice galleggia: {A} ci infila dentro le braccia e arriva a riva come con un salvagente."],
        perde: ["Un'onda entra nella cornice di {A}, la prende per il mezzo e se la porta via."],
        ferito: ["{A} infila la testa nella cornice per la foto dello sbarco e non la sfila: orecchie viola."]
      },
      fame: {
        ok: ["Fame da lupi: {A} incornicia la nonna del villaggio come un'opera e lei, lusingata, fa la torta.",
          "{A} appende la cornice a un banano e vende «foto ricordo» del villaggio a un pesce l'una."],
        perde: ["{A} usa la cornice per tenere aperta la capanna: un colpo di porta e si spacca in quattro."],
        ferito: ["{A} cerca di pescare con la cornice come rete, ci infila il piede e va giù di schiena."],
        male: ["{A} apre la prima galleria d'arte dell'isola, con una cornice sola: folla ogni giorno, si resta."]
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
    "Unghie Finte": { tag: "",
      sbarco: {
        ok: ["Il nodo del canotto non si scioglie: {A} lo apre con le unghie finte e tutti scendono.",
          "Le signore del villaggio vedono le unghie di {A}, chiedono il bis e offrono un tetto."],
        perde: ["{A} applaude troppo forte allo sbarco: le unghie finte volano via come coriandoli."],
        ferito: ["{A} si aggrappa a uno scoglio con le unghie finte: una si piega e l'altra porta via la pelle."]
      },
      fame: {
        ok: ["Dispensa vuota: {A} sbuccia frutti spinosi con le unghie come con dieci piccoli coltelli.",
          "Il villaggio apre il salone di bellezza: {A} incolla unghie alle spose e il compenso è una torta."],
        perde: ["Rimestando la zuppa del villaggio {A} perde tutte le unghie finte, e nessuno le vuole cercare."],
        ferito: ["{A} scava vongole nella sabbia con le unghie finte: tre si spezzano e le dita bruciano."],
        male: ["{A} apre il primo salone per unghie dell'isola: appuntamenti fino a primavera e si resta."]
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
    "Quadrifoglio di Plastica": { tag: "",
      sbarco: {
        ok: ["{A} stringe il quadrifoglio di plastica durante lo sbarco: il mare si calma proprio in quel momento.",
          "A riva {A} mostra il quadrifoglio davanti a una capanna vuota: il padrone, superstizioso, la regala."],
        perde: ["{A} si siede sul quadrifoglio di plastica in tasca: un «crac» e le foglie restano tre."],
        ferito: ["{A} bacia il quadrifoglio per fortuna, inciampa scendendo e finisce col mento nella sabbia."]
      },
      fame: {
        ok: ["Niente da mangiare: {A} sfrega il quadrifoglio e un cocco cade lì davanti, già spaccato a metà.",
          "Il barbiere del villaggio gioca a tombola con poca fortuna: {A} presta il quadrifoglio e vince un prosciutto."],
        perde: ["{A} posa il quadrifoglio di plastica vicino al fuoco: si scioglie in una macchia verde."],
        ferito: ["{A} si fida del quadrifoglio e assaggia una bacca strana: pancia in rivolta."],
        male: ["Col quadrifoglio di {A} le reti sono sempre piene: il villaggio nomina un portafortuna fisso e non si parte."]
      } },
    "Triangolo dell'Orchestra": { tag: "r",
      sbarco: {
        ok: ["Nella nebbia {A} suona il triangolo: i pescatori sentono «tin» e guidano il canotto a riva.",
          "Sulla spiaggia {A} chiama a raccolta col triangolo e nessun naufrago resta indietro."],
        perde: ["{A} suona il triangolo con troppa passione: il cordino si spezza e sparisce in una fessura fra le rocce."],
        ferito: ["{A} sbarca suonando il triangolo con la testa fra le nuvole e urta un ramo basso."]
      },
      fame: {
        ok: ["La cambusa è deserta: {A} fa «tin tin» al villaggio, che crede sia l'ora di cena e apparecchia.",
          "La banda del villaggio ha perso il triangolo: {A} suona la festa e riceve una scorpacciata."],
        perde: ["{A} usa il triangolo come spiedo sul fuoco: si annerisce, si storce e non suona più."],
        ferito: ["{A} lancia il triangolo per far cadere i frutti: rimbalza e torna sul ginocchio."],
        male: ["La banda del villaggio affida a {A} l'assolo di triangolo: prove ogni giorno e la nave parte senza."]
      } },
    "Tazza con Scritto «Capo»": { tag: "",
      sbarco: {
        ok: ["Il capo villaggio legge «Capo» sulla tazza di {A}, crede a un collega in visita e offre il tè.",
          "{A} svuota il canotto che imbarca acqua con la tazza «Capo» e tutti toccano terra."],
        perde: ["{A} batte la tazza «Capo» su un sasso per chiedere silenzio: resta in mano solo il manico."],
        ferito: ["Scendendo a riva {A} si dà delle arie con la tazza in mano, inciampa e si sbuccia un gomito."]
      },
      fame: {
        ok: ["Non resta una briciola: {A} alza la tazza «Capo» al villaggio e tre persone corrono a riempirla di zuppa.",
          "Il capo villaggio vuole un brindisi fra colleghi: {A} porta la tazza e il pranzo è offerto."],
        perde: ["{A} usa la tazza per scavare una buca nella sabbia dura: si apre in due e addio comando."],
        ferito: ["{A} beve dalla tazza un infuso bollente con troppa sicurezza: lingua ustionata."],
        male: ["Il villaggio, vista la tazza, affida a {A} il comando: ci sono troppe riunioni per partire."]
      } },
    "Stampante": { tag: "",
      sbarco: {
        ok: ["La stampante galleggia: {A} ci si appoggia e arriva a riva a bracciate comode.",
          "Il bambino del villaggio scambia la stampante di {A} per un forno magico: la famiglia offre cena e letto."],
        perde: ["{A} prova ad accendere la stampante bagnata: una fumata nera e non stamperà mai più."],
        ferito: ["{A} porta la stampante in braccio fino a riva e il vassoio dei fogli si chiude sulle dita."]
      },
      fame: {
        ok: ["Ora di pranzo, piatti vuoti: {A} apre lo sportello dei fogli, ci trova un pacco di cracker e fa festa.",
          "La nonna del villaggio usa la stampante come sgabello per impastare: {A} mangia la prima pizza."],
        perde: ["{A} sale sulla stampante per arrivare ai manghi: il coperchio cede e va tutto in mille pezzi."],
        ferito: ["{A} solleva la stampante per cercare sotto qualche briciola e la schiena si blocca."],
        male: ["La stampante diventa la scrivania del giornale dell'isola: {A} scrive ogni pagina, niente ferie."]
      } },
    "Mouse del Computer": { tag: "",
      sbarco: {
        ok: ["{A} lancia il mouse per il filo fino al molo: un pescatore lo afferra e tira il canotto.",
          "Un bambino adotta il mouse di {A} credendolo un topolino, e la famiglia offre un letto."],
        perde: ["{A} mette il mouse ad asciugare sul sasso rovente: la plastica si affloscia come un gelato."],
        ferito: ["{A} rotea il mouse come un lazo per salutare il villaggio e se lo tira sull'orecchio."]
      },
      fame: {
        ok: ["Fame da lupi: {A} trascina il mouse sul filo nell'acqua e un polpo ci si attacca, curioso.",
          "Il gatto del villaggio vuole il «topo»: {A} glielo presta e la padrona cucina per tutti."],
        perde: ["{A} fa roteare il mouse per tirare giù un mango: il filo si spezza e il mouse sparisce nella giungla."],
        ferito: ["{A} usa il filo del mouse per far cadere un cocco: il filo si spezza, il cocco sul piede."],
        male: ["Il villaggio crede che il mouse comandi il meteo e {A} deve cliccare a ogni alba: si resta."]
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
    "Papera di Gomma": { tag: "",
      sbarco: {
        ok: ["La papera di gomma galleggia davanti al canotto: {A} la segue e trova il passaggio fra gli scogli.",
          "A riva un bambino piange: {A} fa starnazzare la papera, lui ride e la famiglia invita a tavola."],
        perde: ["{A} strizza la papera troppo forte per chiamare aiuto: si spacca e non starnazza più."],
        ferito: ["{A} stringe la papera fra i denti per nuotare a riva, beve mezzo mare e tossisce a sera."]
      },
      fame: {
        ok: ["Dispensa vuota: le anatre selvatiche seguono la papera e {A} trova il nido con le uova.",
          "La maestra del villaggio vuole la papera per il bagnetto: {A} la presta e torna col pranzo."],
        perde: ["Un polpo abbraccia la papera di {A} e se la porta nella tana."],
        ferito: ["{A} scivola inseguendo la papera sugli scogli bagnati e atterra sul fondoschiena."],
        male: ["{A} scopre il lago delle anatre, apre un parco per papere e non ne esce più."]
      } },
    "Palline di Natale": { tag: "",
      sbarco: {
        ok: ["Il sole fa brillare le palline di {A} sul canotto: il villaggio le vede e manda una canoa.",
          "A riva {A} appende le palline a una palma: è Natale, e gli abitanti offrono il panettone."],
        perde: ["La scatola delle palline di {A} finisce sotto una valigia: un «crac» e restano solo briciole lucide."],
        ferito: ["{A} pesta una pallina caduta sulla sabbia e si ritrova un coccio sotto il piede."]
      },
      fame: {
        ok: ["Tavola vuota: {A} scambia le palline col villaggio, che le vuole tutte, per una grigliata.",
          "{A} usa una pallina rossa come esca: un tonno curioso si avvicina e finisce nella cesta."],
        perde: ["Una scimmia scambia le palline per frutta, le ruba tutte e {A} resta con i ganci."],
        ferito: ["{A} morde una pallina scambiandola per una mela: il dente si lamenta."],
        male: ["Il villaggio scopre il Natale e lo vuole ogni mese: a portare i regali tocca a {A}, e non si parte."]
      } },
    "Tappo di Spumante": { tag: "",
      sbarco: {
        ok: ["Il canotto ha un buco: {A} ci infila il tappo di spumante e tutti toccano terra asciutti.",
          "{A} lancia al molo il tappo con un biglietto infilzato: un pescatore legge e viene a rimorchiare."],
        perde: ["{A} spinge il tappo nel buco con troppa forza: passa dall'altra parte e sparisce fra le onde."],
        ferito: ["{A} scende a riva a piedi nudi, pesta il tappo e fa la spaccata più lunga della sua vita."]
      },
      fame: {
        ok: ["Niente da mangiare: {A} fa del tappo un galleggiante e tira su un pesce grosso quanto una ciabatta.",
          "La botte di succo del villaggio perde: {A} la chiude col tappo e riceve un banchetto."],
        perde: ["{A} usa il tappo come palla per giocare col cane del villaggio: il cane lo sbriciola in un minuto."],
        ferito: ["{A} morde il tappo per calmare la fame e un dente resta piantato nel sughero."],
        male: ["{A} colleziona tappi di ogni festa dell'isola: ne manca sempre uno e la nave parte senza collezionista."]
      } },
    "Buono Sconto Scaduto": { tag: "",
      sbarco: {
        ok: ["Il capo villaggio non ha mai avuto un buono: {A} glielo regala e riceve subito un passaggio a riva.",
          "{A} fa del buono sconto una barchetta: i pescatori ridono e vengono a rimorchiare il canotto."],
        perde: ["Il buono scaduto di {A} vola via dal canotto e si incolla a un pellicano."],
        ferito: ["{A} sbarca rileggendo le scritte piccole, scivola sulle alghe e batte il sedere."]
      },
      fame: {
        ok: ["La cambusa è deserta: {A} mostra il buono al fornaio del villaggio, che non legge le date, e prende due pani.",
          "Il buono scaduto di {A} diventa il tesoro di un bambino: la mamma ringrazia con una zuppa."],
        perde: ["{A} usa il buono per accendere il fuoco sotto il pesce: cena calda, sconto in fumo."],
        ferito: ["{A} mastica il buono per ingannare la fame: la carta resta incollata al palato."],
        male: ["Il negozietto del villaggio accetta i buoni scaduti: {A} fa spesa gratis e di tornare non parla."]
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
    "Mulino sulla Collina": { tag: "",
      tempesta: {
        ok: ["Le pale girano come matte e il mulino resta fermo sulla collina: {A} ha il ventilatore e il tetto insieme.",
          "In cima alla collina l'acqua scorre tutta di sotto: {A} guarda la spiaggia allagata mangiando banane."],
        perde: ["La tempesta svita le pale del mulino, poi il tetto, poi tutto il resto. {A} scende abbracciando il cuscino."],
        ferito: ["{A} si affaccia proprio mentre passa una pala: gran pacca sul sedere e due giorni a dormire di pancia."],
        male: ["Il vento gira la macina: {A} apre un forno al cocco e il villaggio nasconde tutte le barche. Per affetto."]
      },
      notte: {
        ok: ["Le pale cigolano come un gigante affamato: il tasso molla la porta di {A} e scappa nel bosco.",
          "Le pale fanno vento tutta la notte: nel mulino niente zanzare e {A} dorme con la copertina."],
        perde: ["I pipistrelli occupano il mulino, fanno le riunioni e non accettano coinquilini. {A} trasloca."],
        ferito: ["La macina parte da sola e prende un lembo del pigiama: {A} fa tre giri e scende con la nausea."],
        male: ["Dalla collina il tramonto è così bello che {A} mette una panchina e da lì non si alza più."]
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
    "Cappella dei Marinai": { tag: "",
      tempesta: {
        ok: ["{A} accende un cero nella cappellina e la tempesta, per educazione, abbassa la voce.",
          "{A} suona la campanella dei marinai e la tempesta, per tradizione, fa un giro largo sull'isola."],
        perde: ["Il vento porta via il tetto e le campane, che affondano in mare con un ultimo din. {A} resta."],
        ferito: ["La campanella si stacca e atterra sulla testa di {A}: un din e un bernoccolo."],
        male: ["In cappella {A} trova la panca, il silenzio e un posto da custode: chiavi in mano, a vita."]
      },
      notte: {
        ok: ["{A} accende la candela dei marinai, gli occhi dei pesci di legno luccicano e il tasso indietreggia.",
          "Sulla panca tra le barchette votive {A} dorme come un angioletto: nessuno osa disturbare."],
        perde: ["I gabbiani fanno il nido nella cappella e si presentano al completo. {A} porta fuori la coperta."],
        ferito: ["La panca di legno è stretta e {A} rotola giù due volte: ora le ginocchia sono blu."],
        male: ["Gli abitanti chiedono un custode per le feste dei marinai: {A} dice sì e le feste sono tutti i giorni."]
      } },
    "Villa sulla Scogliera": { tag: "",
      tempesta: {
        ok: ["Le onde esplodono sugli scogli e dalla vetrata della villa {A} le guarda in accappatoio, con la tisana.",
          "Il vento urla attorno alla villa: {A} tira le persiane una a una e il salotto diventa muto. ¦ Che pace."],
        perde: ["La mareggiata si mangia un pezzo di scogliera e la villa scivola giù. {A} esce in tempo col cuscino."],
        ferito: ["Una raffica spalanca la porta finestra della villa e {A} la para col ginocchio: ora zoppica a destra."],
        male: ["Passato il temporale, dal terrazzo della villa spunta un doppio arcobaleno: {A} disdice il ritorno."]
      },
      notte: {
        ok: ["Un cinghiale sale al cancello della villa: {A} accende il citofono a manovella e gli dice che non c'è nessuno.",
          "La marea ruggisce sotto, ma nella villa sulla roccia {A} dorme nel letto grande a stella marina."],
        perde: ["Nella notte arrivano i veri padroni della villa, in canoa e con le valigie. {A} restituisce le pantofole."],
        ferito: ["Un pipistrello entra dal camino e {A}, scappando per la villa al buio, centra lo stipite col naso."],
        male: ["In fondo al corridoio della villa {A} scopre una biblioteca di gialli. Si parte dopo l'ultimo: sono mille."]
      } },
    "Osservatorio delle Stelle": { tag: "",
      tempesta: {
        ok: ["{A} chiude la cupola con la manovella proprio mentre arriva il diluvio: sopra tamburella, sotto si sta bene.",
          "Col telescopio {A} vede la nuvola nera arrivare da lontano e fa in tempo pure a ritirare le mutande stese."],
        perde: ["Il vento scoperchia la cupola dell'osservatorio come una pentola. {A} si salva il cuscino e saluta."],
        ferito: ["La manovella della cupola scappa di mano in piena burrasca e gira: {A} ha il polso che fa cric."],
        male: ["Dopo il temporale il cielo è pulitissimo: {A} trova una stella nuova e non se la sente di lasciarla sola."]
      },
      notte: {
        ok: ["Una civetta si posa sulla cupola: {A} le fa vedere la Luna col telescopio e lei fa la guardia fino all'alba.",
          "I rumori della giungla non salgono fin lassù: {A} conta le stelle cadenti e si addormenta alla quarta."],
        perde: ["I pipistrelli scoprono la fessura della cupola e la trasformano in condominio. {A} lascia le chiavi."],
        ferito: ["{A} si addormenta con l'occhio al telescopio: al mattino ha un cerchio perfetto, da panda a metà."],
        male: ["Il villaggio sale in fila a farsi leggere le stelle: {A} ha l'agenda piena fino alla prossima cometa."]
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
    "Vagone Letto nella Giungla": { tag: "",
      tempesta: {
        ok: ["La pioggia batte sui finestrini e {A}, nella cuccetta col plaid, finge di viaggiare verso casa. ¦ Che bello.",
          "Il vento scuote il vagone letto e {A} si lascia cullare: tempesta intera dormita tra due stazioni inventate."],
        perde: ["Il fango della tempesta fa scivolare il vagone giù per la valle. {A} salta dal predellino col cuscino."],
        ferito: ["Un colpo di vento, il vagone sobbalza e {A} vola giù dalla cuccetta di sopra: chiappa viola."],
        male: ["La burrasca spinge il vagone fino a una cascata: dal finestrino è così bello che {A} annulla il biglietto."]
      },
      notte: {
        ok: ["Una scimmia sale sul vagone: {A} soffia il fischietto del capotreno e lei corre a prendere la coincidenza.",
          "{A} chiude lo scompartimento, le zanzare restano in corridoio e si dorme fino al capolinea."],
        perde: ["I pappagalli smontano tendine, lenzuola e imbottiture per farsi il nido. A {A} restano le molle."],
        ferito: ["{A} scende al buio dalla cuccetta e dimentica il gradino rotto: caviglia tonda come un'arancia."],
        male: ["Gli abitanti affittano le cuccette del vagone e a {A} tocca bucare i biglietti, turno di notte, senza ferie."]
      } },
    "Scuola del Villaggio": { tag: "r",
      tempesta: {
        ok: ["La scuola è il posto più solido dell'isola: {A} ripara i bambini dal temporale leggendo storie coi versi.",
          "Fuori tuona: {A} suona la campanella e le nuvole, per abitudine, fanno ricreazione da un'altra parte."],
        perde: ["Il vento porta via il tetto di paglia della scuola con tutta la lavagna. {A} cerca un altro banco."],
        ferito: ["Sotto la burrasca il mappamondo cade dall'armadio dritto sulla zucca di {A}: gonfiore grande come Cipro."],
        male: ["La pioggia dura tanto che {A} finisce per fare lezione. La classe applaude: supplenza senza scadenza."]
      },
      notte: {
        ok: ["Un pipistrello entra in aula: {A} fa l'appello, lui non sa rispondere e se ne va per la vergogna.",
          "Sui banchi uniti, con la cartina dell'isola per coperta, {A} dorme finché non suona la campanella."],
        perde: ["La sera c'è il corso serale delle capre: occupano tutti i banchi e a {A} resta la porta."],
        ferito: ["{A} dorme su un banco largo un palmo, rotola giù e atterra sul cestino: fianco a strisce."],
        male: ["{A} corregge per gioco i compiti rimasti in cattedra: il villaggio vede i voti e offre un posto a vita."]
      } },
    "Magazzino del Porto": { tag: "",
      tempesta: {
        ok: ["Il magazzino ha muri da fortezza: la burrasca bussa e intanto {A} prova venti cappelli presi da una cassa.",
          "Quando il tetto gocciola, {A} apre la cassa degli ombrelli e ne monta un soffitto intero a colori."],
        perde: ["L'onda sfonda il portone del magazzino e risucchia tutto, pareti comprese. {A} si aggrappa a un palo."],
        ferito: ["Il vento fa crollare una pila di casse: {A} le schiva tutte tranne l'ultima, che prende il piede."],
        male: ["Tappando una fessura, {A} trova la cassa dei materassi a molle: il resto del mondo può aspettare."]
      },
      notte: {
        ok: ["Il cinghiale entra nel magazzino: {A} gli rovescia davanti una cassa di campanelli e lui fugge scampanellando.",
          "Tra le casse {A} trova un'amaca ancora imballata e una zanzariera: notte da catalogo."],
        perde: ["All'alba arriva il proprietario della merce con venti canoe e sgombera tutto. {A} resta sul molo."],
        ferito: ["Cercando il bagno al buio, {A} finisce in una cassa di ricci di mare secchi: chiappe puntinate."],
        male: ["{A} passa la notte a mettere in ordine il magazzino: il villaggio è entusiasta e offre il posto fisso."]
      } },
    "Terme Abbandonate": { tag: "",
      tempesta: {
        ok: ["Vien giù a secchiate, ma {A} è già a mollo nella vasca calda delle terme: che piova pure.",
          "Il vento ulula fuori e {A}, sotto la volta delle terme, fa i gargarismi con l'eco. ¦ Trattamento completo."],
        perde: ["La frana chiude la sorgente e seppellisce le vasche di fango. {A} esce dalle terme con un asciugamano."],
        ferito: ["Un tuono, un salto, e sulle piastrelle viscide delle terme {A} fa la spaccata che non sapeva fare."],
        male: ["La tempesta stappa un getto caldo proprio sotto la schiena di {A}: da lì non si muove neanche per la nave."]
      },
      notte: {
        ok: ["Una scimmia infreddolita si affaccia alle terme: {A} le fa posto in vasca e lei ricambia grattando la schiena.",
          "Il vapore è così fitto che le zanzare si perdono per strada: {A} dorme sulla panca di marmo tiepido."],
        perde: ["Di notte un ippopotamo di passaggio si cala nella vasca grande e la tiene. {A} raccoglie le ciabatte."],
        ferito: ["{A} si appisola a mollo tutta la notte: al mattino ha le dita come prugne secche e il raffreddore."],
        male: ["Gli abitanti vengono per i fanghi di mezzanotte e {A} ha la mano d'oro: agenda piena per trent'anni."]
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
    "Ufficio Postale dell'Isola": { tag: "",
      tempesta: {
        ok: ["Fuori diluvia: {A} si barrica con i sacchi della posta, morbidi e alti, e non passa uno spiffero.",
          "Aspettando che spiova, {A} trova allo sportello una cartolina di vent'anni fa e la consegna a una nonna."],
        perde: ["Il vento spalanca le finestre e l'ufficio postale vola via tra mille buste, muri compresi. {A} resta fuori."],
        ferito: ["Col temporale la cassetta delle lettere si stacca dal muro e cade sul piede di {A}. ¦ Posta pesante."],
        male: ["Finita la burrasca c'è posta da smistare per tutta l'isola: {A} mette il berretto e non lo toglie più."]
      },
      notte: {
        ok: ["Un tacchino entra di notte: {A} gli mette un timbro «respinto al mittente» sulla coda e lui obbedisce.",
          "Su un materasso di sacchi postali {A} dorme come un pacco fragile, con la zanzariera dello sportello."],
        perde: ["I topi tornano nell'ufficio postale, che è casa loro da anni: sono in troppi e {A} deve sloggiare."],
        ferito: ["{A} si addormenta con la guancia sul cuscinetto dei timbri: al mattino ha la faccia blu e non va via."],
        male: ["{A} risponde per scherzo a una lettera: ne arrivano duecento. Adesso cura la posta del cuore."]
      } },
    "Fattoria delle Ananas": { tag: "",
      tempesta: {
        ok: ["La fattoria ha il tetto basso e robusto: la tempesta passa sopra e {A} si fa una scorpacciata di ananas.",
          "Il vento stacca i frutti e li fa rotolare fin dentro casa: {A} fa la spesa dalla poltrona. ¦ A domicilio."],
        perde: ["Il torrente in piena attraversa la fattoria e si porta via tutto, stalla e filari. {A} salva il cappello."],
        ferito: ["{A} corre tra i filari per salvare il raccolto: gli stinchi diventano una mappa di graffi."],
        male: ["La burrasca lascia a terra mille ananas: {A} apre la marmellateria e non vede perché andarsene."]
      },
      notte: {
        ok: ["Il cinghiale viene per la frutta: {A} gliene lascia una in fondo al campo e lui fa il guardiano gratis.",
          "Nel fienile profumato di ananas le zanzare si confondono e vanno sui frutti: {A} dorme beatamente."],
        perde: ["I pipistrelli della frutta arrivano a migliaia e si mangiano tutto, poi occupano il tetto. {A} emigra."],
        ferito: ["{A} mangia ananas fino a notte fonda: la lingua pizzica e al mattino parla come con la sciarpa."],
        male: ["Di notte {A} impara a scegliere gli ananas maturi bussando: il villaggio vuole quel talento per sempre."]
      } },
    "Castello sul Promontorio": { tag: "r",
      tempesta: {
        ok: ["Arriva il diluvio: {A} alza il ponte levatoio del castello e fuori dal portone resta tutta l'acqua.",
          "Il vento ulula contro le mura del castello, e {A} vicino al camino arrostisce banane sullo spiedo. ¦ Da re."],
        perde: ["La burrasca spacca il promontorio a metà e il castello finisce in mare. {A} era già sul sentiero."],
        ferito: ["Il portone del castello sbatte per il vento e prende {A} sul sedere: per sedersi servono due cuscini."],
        male: ["Spiovuto, {A} guarda l'isola dalla torre del castello: qui si sta da re e di partire non parla più."]
      },
      notte: {
        ok: ["Un cinghiale carica il castello: il ponte è alzato, lui guarda il fossato e torna a casa. {A} russa.",
          "Nel letto a baldacchino del castello le tende fanno da zanzariera: {A} si sveglia senza una puntura."],
        perde: ["Gli abitanti bussano a mezzanotte: il castello è loro e lo rivogliono subito. {A} esce in pigiama."],
        ferito: ["{A} si alza per un bicchiere d'acqua, sbaglia scala nel castello buio e si stampa sull'armatura: naso gonfio."],
        male: ["Nel castello c'è un vecchio cuoco simpatico che fa lasagne ogni sera: {A} non se la sente di andare via."]
      } },
    "Miniera Abbandonata": { tag: "",
      tempesta: {
        ok: ["Fuori volano le palme, ma in fondo alla miniera non arriva un soffio: {A} fa un solitario alla lanterna.",
          "Grandina forte: {A} salta sul carrello della miniera, scende in galleria e lì non arriva un chicco."],
        perde: ["La pioggia allaga la miniera fino all'ingresso, e addio rifugio. {A} esce con i pantaloni arrotolati."],
        ferito: ["Un tuono fa sobbalzare {A}, che batte la testa su una trave della miniera: bernoccolo enorme."],
        male: ["Il temporale smuove una parete della miniera e spunta l'oro: {A} si mette a scavare e non smette più."]
      },
      notte: {
        ok: ["Il cinghiale entra in galleria e {A} fa «buuu»: l'eco della miniera lo ripete venti volte e lui scappa.",
          "Nel fondo della miniera zanzare e marea non arrivano: {A} dorme fino a mezzogiorno nel buio perfetto."],
        perde: ["I pipistrelli tornano in massa e si riprendono la miniera. {A} restituisce il casco e se ne va."],
        ferito: ["{A} dorme sulle rotaie della miniera e al mattino ha due righe precise sulla schiena."],
        male: ["In galleria {A} scopre un lago caldo pieno di lucciole: dopo un bagno così, di partire non se ne parla."]
      } },
    "Monastero sul Colle": { tag: "r",
      tempesta: {
        ok: ["{A} suona la campana del monastero: gli abitanti capiscono il temporale e portano su zuppa calda.",
          "La bufera scuote il colle, ma sotto il portico del monastero i calzini di {A} si asciugano tranquilli."],
        perde: ["Il vento stacca il campanile, che rotola giù e si porta dietro tutto il monastero. {A} era nell'orto."],
        ferito: ["La corda della campana impazzisce nel vento e solleva {A} due metri: braccia lunghe e doloranti."],
        male: ["Finito il temporale, nel monastero c'è un silenzio così bello che {A} rinuncia al rientro."]
      },
      notte: {
        ok: ["Passi in corridoio: è una capra. {A} le mostra il cartello «silenzio» del monastero e lei esce piano.",
          "Nella celletta del monastero non entra un rumore: {A} dorme dieci ore e si sveglia con la faccia liscia."],
        perde: ["Tornano dalle ferie venti monaci e si riprendono il monastero. {A} ringrazia e va via."],
        ferito: ["Il cuscino del monastero è un mattone: al mattino il collo di {A} guarda solo a sinistra."],
        male: ["{A} assaggia il miele del monastero e resta con i monaci a fare l'apicoltore."]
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
    "Caserma dei Pompieri": { tag: "r",
      tempesta: {
        ok: ["Sale l'acqua: {A} aziona la pompa a mano della caserma e in un attimo il pavimento si asciuga.",
          "Con casco, cerata e stivali trovati in caserma, {A} attraversa la bufera senza una goccia addosso."],
        perde: ["Un'onda entra dal portone della caserma, la sfascia e la trascina via. {A} si salva sul tetto del forno."],
        ferito: ["La pompa della caserma scappa di mano e frusta {A} dietro le ginocchia: si cammina a gambe larghe."],
        male: ["{A} salva un pappagallo dal tetto allagato e il villaggio offre un posto fisso da pompiere: si resta."]
      },
      notte: {
        ok: ["In cucina parte un fuocherello: {A} scende dal palo in mutande, lo spegne e torna in branda.",
          "Nelle brandine della caserma, con la rete antinsetti sulle finestre, {A} dorme fino al caffè."],
        perde: ["Il vento della notte sbatte il portone della caserma, che si blocca per sempre: {A} resta fuori in ciabatte."],
        ferito: ["Mezzo nel sonno {A} scende dal palo senza stringere: sedere piatto come un vassoio."],
        male: ["{A} lucida l'autopompa rossa fino all'alba, se ne innamora e non la lascia per nessuna nave."]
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
    "Torre dell'Orologio": { tag: "r",
      tempesta: {
        ok: ["In cima alla torre l'acqua non arriva: {A} guarda la piena dal quadrante, con i piedi asciutti.",
          "{A} sente arrivare il vento e lega le lancette della torre: non vola via nemmeno un ingranaggio."],
        perde: ["Un fulmine colpisce l'orologio: la torre si piega e crolla in piazza. {A} era a comprare il pane."],
        ferito: ["Nel vento la lancetta grande gira impazzita: sculacciata da record per {A}."],
        male: ["La pioggia ferma l'orologio e {A} lo aggiusta: ora il villaggio vuole la carica ogni mattina."]
      },
      notte: {
        ok: ["{A} si sveglia, guarda l'ora sul quadrante gigante, vede che sono le tre e si riaddormenta beatamente.",
          "Le zanzare non volano fin lassù: in cima alla torre {A} dorme con la brezza e senza un ronzio."],
        perde: ["Di notte la vecchia torre comincia a sbriciolarsi: {A} scende le scale di corsa col materasso in testa."],
        ferito: ["Dodici rintocchi a due passi dall'orecchio: {A} si sveglia con un fischio che non va via."],
        male: ["Negli ingranaggi {A} scopre un carillon con trecento melodie e vuole sentirle tutte prima di partire."]
      } },
    "Centrale Elettrica Spenta": { tag: "",
      tempesta: {
        ok: ["La centrale ha muri di cemento spessi un metro: fuori tutto vola, dentro {A} fa la pennichella.",
          "Con la tempesta {A} usa la manovella della centrale e accende una sola lampadina: la serata è salva."],
        perde: ["L'alluvione riempie la centrale di fango fino al soffitto. {A} esce dal finestrone con lo zaino."],
        ferito: ["Un tuono, un salto, e {A} sbatte il ginocchio su un interruttore gigante della centrale."],
        male: ["La tempesta fa girare la turbina e torna la luce: il villaggio vuole {A} alla centrale a vita."]
      },
      notte: {
        ok: ["Il varano gratta la grata: {A} fa cadere la leva della centrale con un botto e lui se la squaglia.",
          "Nella sala comandi della centrale {A} si stende sulle poltrone girevoli e dorme fino all'alba."],
        perde: ["La centrale si riempie di rane che gracidano a turno: impossibile restare. {A} trasloca."],
        ferito: ["{A} inciampa al buio nei cavi della centrale e si sveglia con il gomito come un mandarino."],
        male: ["{A} firma per scherzo il registro della centrale: era un contratto a vita e il villaggio non lo straccia."]
      } },
    "Ospedale da Campo": { tag: "",
      tempesta: {
        ok: ["Le tende dell'ospedale sono cerate e legate bene: diluvia e sulla branda di {A} non cade una goccia.",
          "Un ramo vola e graffia il braccio di {A}: in ospedale ci sono cerotto, pomata e pure il leccalecca."],
        perde: ["La bufera gonfia la tenda dell'ospedale e la porta via intera, brandine e tutto. {A} resta a guardare."],
        ferito: ["Un palo della tenda cade nel vento e centra il piede di {A}: per fortuna la pomata è vicina."],
        male: ["Dopo la tempesta il villaggio arriva con mille sbucciature: {A} fa da dottore e la fila non finisce."]
      },
      notte: {
        ok: ["Zanzare a sciami: {A} si chiude nella zanzariera dell'ospedale e loro restano fuori a bocca asciutta.",
          "A mezzanotte arriva il mal di pancia: nell'ospedale {A} trova lo sciroppo giusto e torna a dormire."],
        perde: ["La capra di passaggio mangia la tenda dell'ospedale fino all'ultimo lembo. {A} si sveglia sotto le stelle."],
        ferito: ["La brandina dell'ospedale si richiude di notte a panino, con {A} in mezzo: schiena a fisarmonica."],
        male: ["{A} prova il letto ortopedico dell'ospedale, la schiena rinasce e di lasciare quel materasso non se ne parla."]
      } },
    "Biblioteca nella Giungla": { tag: "",
      tempesta: {
        ok: ["La burrasca blocca tutti in biblioteca: {A} legge «Nuvole per principianti» e sa quando finirà.",
          "{A} mette gli scaffali pieni di libri contro porte e finestre: il vento non passa."],
        perde: ["Il diluvio trasforma la biblioteca in una zuppa di pagine e il tetto cede. {A} salva il segnalibro."],
        ferito: ["Il vento rovescia uno scaffale della biblioteca: l'enciclopedia atterra sul piede di {A}."],
        male: ["Mentre piove {A} apre un romanzo di quaranta volumi e vuole sapere come finisce: la nave può andare."]
      },
      notte: {
        ok: ["Una scimmia entra in biblioteca: {A} fa «sssh» col dito e lei si siede a sfogliare in silenzio.",
          "Il sonno non arriva: {A} prende dalla biblioteca il libro più noioso che c'è e crolla a pagina due."],
        perde: ["Di notte le termiti si mangiano la biblioteca, scaffali e muri. {A} si sveglia su un prato."],
        ferito: ["{A} si addormenta con un atlante aperto in faccia: al mattino ha la mappa stampata sulla guancia."],
        male: ["In biblioteca c'è la mappa dell'isola con cento cascate segrete: {A} parte a vederle tutte."]
      } },
    "Casa sul Baobab": { tag: "",
      tempesta: {
        ok: ["Il baobab è grosso come un condominio: il vento gli gira intorno e in casa {A} non si sposta una tazza.",
          "L'acqua allaga la giungla, ma {A} è sul ramo più alto del baobab a mangiare noci coi piedi a penzoloni."],
        perde: ["Il fulmine spacca il baobab e la casa piomba a terra in mille assi. {A} scende con la liana."],
        ferito: ["Nel vento {A} rientra di corsa e urta col mignolo un nodo del baobab: urlo fortissimo."],
        male: ["Dopo la pioggia il baobab fiorisce e la casa profuma di buono: {A} dichiara che non scende più."]
      },
      notte: {
        ok: ["Di notte per terra è tutto fradicio, ma sul baobab {A} ha l'amaca asciutta e dorme fino al mattino.",
          "Lassù la brezza porta via le zanzare: {A} dorme nel nido di foglie mentre il ramo fa da culla."],
        perde: ["Le scimmie ladre smontano la casa asse dopo asse nel buio. {A} resta col cuscino su un ramo."],
        ferito: ["{A} si gira nel sonno, cade dal baobab su un cespuglio e si sveglia con il sedere pieno di spine."],
        male: ["Dal baobab ogni sera si vede una stella cadente: {A} decide che uno spettacolo così non si lascia più."]
      } },
    "Stazione del Trenino": { tag: "",
      tempesta: {
        ok: ["La pensilina della stazione regge: {A} aspetta la fine del temporale sulla panchina, col biglietto in mano.",
          "Piove forte e {A} si chiude nella biglietteria della stazione, accende la stufetta e timbra cartoline."],
        perde: ["La piena porta via binari e biglietteria. {A} corre dietro al cartello col nome della stazione."],
        ferito: ["Il vento stacca il cartello «vietato sostare», che colpisce proprio la spalla di {A}."],
        male: ["Passa il trenino del villaggio e manca il capotreno: {A} sale, fischia e ci resta a lavorare."]
      },
      notte: {
        ok: ["Qualcosa fruga sui binari: {A} dà un colpo di fischietto da capostazione e la bestia fugge.",
          "{A} dorme nella sala d'attesa con le porte chiuse: la giungla resta sul marciapiede."],
        perde: ["All'alba la stazione è affondata nel fango, tetto compreso: {A} si sveglia sulla sola panchina."],
        ferito: ["La panchina della stazione ha cinque stecche: {A} si alza rigato come una bistecca."],
        male: ["{A} trova un posto fisso sul trenino delle fragole: assaggiare tutto il giorno. E chi parte più?"]
      } },
    "Fabbrica di Cioccolato Chiusa": { tag: "",
      tempesta: {
        ok: ["Fuori diluvia: {A} si chiude nel magazzino del cacao, muri spessi e pancia piena.",
          "Il vento fa tremare la fabbrica, ma {A} si ripara dentro la vasca del cioccolato col coperchio."],
        perde: ["L'alluvione scioglie tutto e la fabbrica scivola via in un fiume marrone. {A} si lecca le dita."],
        ferito: ["Un tuono fa crollare una pila di tavolette sulla zucca di {A}: bernoccolo al latte."],
        male: ["La pioggia scioglie il cacao in una fontana: {A} ci mette sotto il bicchiere e non se ne va più."]
      },
      notte: {
        ok: ["In piena notte viene fame: in fabbrica {A} trova una cassa di biscotti, sgranocchia e si riaddormenta.",
          "{A} dorme su un materasso di sacchi di cacao: le zanzare odiano il profumo amaro e girano al largo."],
        perde: ["Di notte milioni di formiche si portano via la fabbrica un quadratino alla volta. {A} resta sul prato."],
        ferito: ["{A} mangia cioccolato al buio tutta la notte: al mattino la pancia suona come un tamburo."],
        male: ["La macchina delle praline funziona ancora: {A} deve farla andare finché finiscono le nocciole, cioè mai."]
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
    "Camper con la Veranda": { tag: "",
      tempesta: {
        ok: ["Piove: {A} arrotola la veranda, chiude il camper e prepara la pasta col fornelletto.",
          "Arriva la piena: {A} toglie i sassi alle ruote del camper e lo spinge in collina prima dell'acqua."],
        perde: ["Il vento prende la veranda come una vela e trascina il camper giù dalla spiaggia. {A} saluta."],
        ferito: ["La veranda del camper si chiude nel vento e pizzica la mano di {A}: cinque dita gonfie."],
        male: ["Finita la pioggia, {A} parcheggia il camper in riva al fiume, stende le sdraio e va in pensione."]
      },
      notte: {
        ok: ["A notte fonda viene freddo: {A} accende il fornelletto del camper, si fa una tisana e torna a letto.",
          "Il letto del camper è morbido e asciutto: {A} dorme come in campeggio ad agosto."],
        perde: ["Di notte il camper, senza freno, scende piano fino in mare. {A} fa in tempo a saltare giù in mutande."],
        ferito: ["Nella cuccetta del camper {A} si alza di colpo e dà una craniata al soffitto."],
        male: ["La mattina la veranda di {A} è piena di vicini col caffè e le bocce: chi se ne va più?"]
      } },
    "Acquario Abbandonato": { tag: "",
      tempesta: {
        ok: ["Fuori mare grosso: {A} si chiude nel tunnel di vetro dell'acquario e guarda i pesci, senza bagnarsi.",
          "La pioggia riempie le vasche dell'acquario e {A} ha da bere per un mese intero."],
        perde: ["Un'onda enorme spacca il vetro e l'acquario si svuota di colpo. {A} scappa con un pesciolino."],
        ferito: ["La tempesta fa volare un'ancora finta dell'acquario sul piede di {A}: si va saltellando."],
        male: ["La marea porta un delfino nella vasca grande che fa le feste a {A}: ormai sono amici e si resta."]
      },
      notte: {
        ok: ["Nel buio pesto {A} si fa luce con le meduse dell'acquario, trova la coperta e dorme al caldo.",
          "Nella sala delle meduse tutto è fresco e silenzioso: {A} dorme guardandole dondolare."],
        perde: ["Di notte si rompe la vasca e l'acquario diventa una piscina senza fondo asciutto. {A} trasloca."],
        ferito: ["{A} al buio infila il piede nella vasca dei ricci: diciotto puntini sul tallone."],
        male: ["{A} si affeziona ai pesci dell'acquario e non ha il cuore di lasciarli senza pappa: resta."]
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
    "Voliera Abbandonata": { tag: "",
      tempesta: {
        ok: ["Il vento passa tra le sbarre senza spostare niente: col tetto di foglie, {A} sta come un canarino felice.",
          "La voliera è ancorata a terra: tutto vola fuori, {A} resta dentro e guarda il mondo girare."],
        perde: ["Il vento rotola la voliera nel mare come un cestino di ferro. {A} stava raccogliendo foglie lontano."],
        ferito: ["La porta della voliera sbatte e becca il sedere di {A}: ora cammina come un pinguino."],
        male: ["{A} chiude la voliera da dentro e la chiave cade fuori. Il villaggio passa coi semini due volte al dì."]
      },
      notte: {
        ok: ["Un tucano vede {A} dietro le sbarre, crede di essere allo zoo e lascia un mango di mancia.",
          "Un pappagallo fa la guardia alla voliera di {A} e urla «Chi è?» pure alle foglie che cadono."],
        perde: ["I pappagalli si riprendono la voliera tutti insieme e reclamano il trespolo. {A} esce a mani alzate."],
        ferito: ["Di notte il pappagallo ripete «Sveglia!» senza pausa: le occhiaie di {A} arrivano al mento."],
        male: ["{A} impara il verso dei pappagalli così bene che entra nello stormo. Chi parte più? Bisogna fare la muta."]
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
    "Serra delle Orchidee": { tag: "",
      tempesta: {
        ok: ["La serra ha i vetri spessi: {A} guarda la tempesta tra le orchidee, che non fanno una piega.",
          "Nella serra piove solo per finta: {A} apre il rubinettino e le orchidee ringraziano."],
        perde: ["La grandine rompe i vetri uno a uno e la serra diventa uno scheletro. {A} salva un vasetto."],
        ferito: ["Un vaso di terracotta trova il piede di {A}: passo da pinguino."],
        male: ["Le orchidee sbocciano solo con la voce di {A}: ormai parla con loro ogni sera e non ha voglia di lasciarle."]
      },
      notte: {
        ok: ["Un riccio annusa un'orchidea, starnutisce dieci volte e rinuncia alla serra. {A} dorme.",
          "{A} si sdraia tra le orchidee e si copre di petali: le zanzare passano senza vedere la cena."],
        perde: ["Un giardiniere del villaggio riconosce le sue piante e chiude a chiave la serra. {A} resta fuori."],
        ferito: ["Il polline fa starnutire {A} tutta la notte: al mattino il naso è un faro rosso."],
        male: ["{A} apre un vivaio di orchidee per le nonne del villaggio: ordini a vita, nave mai più."]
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
    "Cesta della Mongolfiera": { tag: "",
      tempesta: {
        ok: ["La cesta di vimini è bassa e larga: {A} ci si rintana dentro con la coperta sopra e il vento passa oltre.",
          "La cesta legata a un albero dondola un poco e resta lì: {A} fa la traversata senza volare."],
        perde: ["Il vento strappa la corda e la cesta vola via rotolando. {A} salta fuori un istante prima."],
        ferito: ["La cesta si capovolge e {A} fa la capriola: bottoni di vimini sulla schiena."],
        male: ["La cesta rotola fino alla radura con le feste serali. {A} ci entra, balla e non ne esce più."]
      },
      notte: {
        ok: ["Un tacchino selvatico salta nella cesta, {A} grida «Si parte!» e lui, che soffre il volo, salta fuori.",
          "Nel vimini intrecciato le zanzare non passano: {A} dorme con la luna tra le fessure."],
        perde: ["I pappagalli prendono la cesta come nido comune. {A} porta via solo il sacco a pelo."],
        ferito: ["Il vimini pizzica la guancia di {A} tutta la notte: al mattino è quadrettata come una torta."],
        male: ["Nella cesta c'è il diario del volo: {A} lo continua scrivendo ogni sera, senza mai partire."]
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
    "Ponte di Corda": { tag: "",
      tempesta: {
        ok: ["{A} si mette sotto il ponte, dietro il pilone di roccia: sopra balla tutto, sotto si sta asciutti.",
          "Il ponte ondeggia e {A} ci fa surf urlando di gioia: la tempesta si sente presa poco sul serio."],
        perde: ["La piena taglia le corde e il ponte se ne va a valle in un colpo solo. {A} era già dalla parte giusta."],
        ferito: ["Un'asse salta e il piede di {A} passa sotto: caviglia a forma di pallina da tennis."],
        male: ["Il ponte si rompe e {A} resta sulla sponda con cascate e frutta. Dall'altra parte, chi ci torna più?"]
      },
      notte: {
        ok: ["Il cinghiale mette una zampa sul ponte, il ponte dondola e lui torna indietro, pallido. {A} dorme di là.",
          "{A} appende la coperta alle corde e si fa un letto sospeso: marea e tassi restano in basso."],
        perde: ["Le scimmie usano il ponte di {A} come altalena e lo smontano un'asse alla volta, con entusiasmo."],
        ferito: ["{A} si sveglia con la corda del ponte stampata sulla guancia e il collo che gira solo a sinistra."],
        male: ["{A} mette il casello a metà del ponte, pedaggio in banane. C'è coda: un casellante non può mica partire."]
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
    "Palco del Karaoke": { tag: "r",
      tempesta: {
        ok: ["Il palco ha il tendone e le luci spente: {A} canta al microfono muto e la tempesta, imbarazzata, se ne va.",
          "{A} si rifugia sotto il palco tra le casse vuote: sopra tamburella la pioggia, sotto si fa il coro."],
        perde: ["Il vento porta via il palco col tendone e con l'ultima base: {A} resta a cantare a cappella."],
        ferito: ["{A} canta contro il tuono e ingoia tanta di quella pioggia che ora parla come una papera."],
        male: ["Sotto la pioggia {A} canta così bene che gli abitanti vogliono il bis ogni sera. Il tour si ferma qui."]
      },
      notte: {
        ok: ["Un vicino di giungla russa da far tremare il palco: {A} gli canta un acuto nell'orecchio e torna il silenzio.",
          "Le lucciole fanno da riflettori tutta la notte e {A} dorme sul palco come una stella in tournée."],
        perde: ["Le rane occupano il palco per le prove del coro e non mollano il microfono. {A} si ritira."],
        ferito: ["{A} inciampa nel cavo del microfono al buio: un bernoccolo sulla fronte a forma di uovo."],
        male: ["Il comitato feste affida a {A} il sabato sera. E il sabato arriva tutte le settimane, per sempre."]
      } },
    "Cella Frigorifera Spenta": { tag: "",
      tempesta: {
        ok: ["La cella è isolata come un bunker: dentro non entrano né pioggia né tuoni e {A} canta di gusto.",
          "Con la porta tenuta da un bastone, {A} guarda il temporale dalla fessura sgranocchiando banane."],
        perde: ["Il fango ricopre la cella e non si trova più la porta. Per fortuna {A} era a prendere aria."],
        ferito: ["La porta della cella sbatte sulle dita di {A}: mani da boxe per un giorno."],
        male: ["{A} trasforma la cella in cantina delle banane, fa il commercio del villaggio e partire non conviene."]
      },
      notte: {
        ok: ["Un'iguana spinge la porta pesante, si stanca, si sdraia davanti e fa la guardia a {A}.",
          "Dentro la cella nessuna zanzara: {A} si sveglia come dopo una vacanza, col bastone alla porta per l'aria."],
        perde: ["Gli abitanti riprendono la cella per conservare i gelati di cocco. {A} lascia il posto con la coperta."],
        ferito: ["Il pavimento di acciaio è freddo e {A} si sveglia con lo stomaco in rivolta."],
        male: ["La cella è un silenzio perfetto: {A} dorme così bene che il calendario perde i mesi. Restare è d'obbligo."]
      } },
    "Roulotte": { tag: "",
      tempesta: {
        ok: ["{A} chiude l'oblò, tira giù il tavolino e fa una briscola mentre il temporale bussa sul tettuccio.",
          "La roulotte ondeggia e {A}, con le tendine a fiori tirate, giura di essere in campeggio a Ferragosto."],
        perde: ["Una raffica prende la roulotte sotto braccio e la porta giù dalla collina. {A} corre dietro invano."],
        ferito: ["Il vento sbatte lo sportello della roulotte proprio sulle dita di {A}: mano a guanto da forno."],
        male: ["La tempesta parcheggia la roulotte davanti al tramonto più bello dell'isola: {A} tira fuori la veranda."]
      },
      notte: {
        ok: ["Un procione bussa alla roulotte: {A} mette fuori il cartello «al completo» e quello rispetta le regole.",
          "Nel letto che esce dal tavolo {A} dorme a ciambella come in gita, mentre fuori la giungla si sgola."],
        perde: ["Le capre si mangiano le gomme, poi la tenda, poi la porta della roulotte. {A} trova il gancio di traino."],
        ferito: ["{A} si alza di scatto nel letto a castello della roulotte e stampa la fronte sul pensile."],
        male: ["Gli abitanti parcheggiano le loro accanto e fondano un campeggio: {A} gestisce le docce. Alta stagione."]
      } },
    "Teatro all'Aperto": { tag: "r",
      tempesta: {
        ok: ["{A} si ripara nella buca del suggeritore: sopra il palco il diluvio recita e lì sotto si sta d'incanto.",
          "Il temporale arriva sul palco: {A} fa un inchino ai fulmini e quelli, soddisfatti, se ne vanno."],
        perde: ["Il vento si porta via sipario, fondali e palcoscenico asse per asse. {A} fa l'ultimo inchino e sloggia."],
        ferito: ["Sotto la pioggia il sipario zuppo crolla addosso a {A}: ne esce con un raffreddore da baritono."],
        male: ["La burrasca fa da colonna sonora al monologo di {A}: il villaggio applaude in piedi e prenota un anno intero."]
      },
      notte: {
        ok: ["Il cinghiale sale sul palco: {A} recita il lupo cattivo con l'acustica del teatro e quello scappa in lacrime.",
          "Con il sipario di velluto per coperta {A} dorme in proscenio mentre i grilli fanno l'orchestra."],
        perde: ["Le rane prenotano il teatro per il loro festival notturno: diecimila cantanti. {A} non regge e trasloca."],
        ferito: ["{A} prova una scena al buio e sparisce nella botola: caviglia a forma di melanzana."],
        male: ["{A} russa a tempo sul palco e il villaggio lo chiama concerto: ogni sera tutto esaurito, non si parte più."]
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
    "Gazebo delle Nozze": { tag: "",
      tempesta: {
        ok: ["{A} avvolge il gazebo col velo della sposa, giro dopo giro: la pioggia rimbalza e dentro è asciutto.",
          "Quando grandina, {A} si ripara sotto il tavolo dei confetti e ci trova pure la scorta. ¦ Viva gli sposi."],
        perde: ["Il gazebo prende il volo coi fiori finti e i nastri, come un bouquet. {A} non fa in tempo ad afferrarlo."],
        ferito: ["Una raffica stacca l'arco dei fiori e lo infila al collo di {A}: graffi a collana."],
        male: ["Dopo il temporale due abitanti chiedono di sposarsi lì: {A} celebra benissimo e ha l'agenda piena."]
      },
      notte: {
        ok: ["Le zanzare assaltano il gazebo, ma {A} dorme dentro il velo da sposa lungo sei metri. Nessuna passa.",
          "Una capretta bruca i fiori del gazebo e {A} le lancia il riso: capisce che la festa è finita e va."],
        perde: ["Gli abitanti vengono a riprendersi il gazebo per un matrimonio all'alba. {A} resta col cuscino in mano."],
        ferito: ["{A} dorme sulle sedioline dorate del ricevimento: schiena a fisarmonica."],
        male: ["Nella notte {A} trova lo stereo a pile e la torta finta: diventa wedding planner dell'isola, a tempo pieno."]
      } },
    "Autobus Arrugginito": { tag: "",
      tempesta: {
        ok: ["{A} chiude le portiere a soffietto e si mette all'ultimo posto: il temporale scorre sui finestrini.",
          "Il vento scuote l'autobus: {A} si regge alle maniglie urlando «Prossima stazione, sole!». E ci arriva."],
        perde: ["La piena spinge l'autobus giù nel fiume, per la sua ultima corsa. {A} scende dalla porta di dietro."],
        ferito: ["Una frenata a sorpresa del fango: l'autobus scivola di un metro e {A} bacia il palo di sostegno."],
        male: ["Il fango porta l'autobus fino a una spiaggia da cartolina: {A} dichiara capolinea e stacca i sedili."]
      },
      notte: {
        ok: ["Un varano sale i gradini: {A} gli chiede il biglietto con tono severo e lui scende alla svelta.",
          "Sui cinque posti in fondo, col finestrino chiuso alle zanzare, {A} dorme come al ritorno dalla gita."],
        perde: ["Termiti e ruggine finiscono il lavoro in una notte: l'autobus si siede a pezzi e {A} scende dal tettuccio."],
        ferito: ["La molla di un sedile dell'autobus si libera nel sonno e punge {A} sulla chiappa sinistra."],
        male: ["{A} suona il clacson per gioco e sale mezzo villaggio: ora c'è il giro dell'isola a spinta, ogni giorno."]
      } },
    "Pollaio": { tag: "r",
      tempesta: {
        ok: ["Tra venti galline appallottolate, {A} passa la tempesta al calduccio come un uovo in cova.",
          "Il gallo annuncia il temporale e {A} fa in tempo a sprangare il pollaio: dentro, paglia e niente pioggia."],
        perde: ["La tempesta solleva il pollaio e lo butta a pezzi nella laguna: le galline si salvano, {A} resta senza casa."],
        ferito: ["Al primo tuono le galline volano in faccia a {A}: graffietti e piume nel naso, starnuti a raffica."],
        male: ["Durante il diluvio una chioccia affida i pulcini a {A}: la guardano con certi occhioni che non si parte più."]
      },
      notte: {
        ok: ["La volpe prova la porta: {A} fa coccodè così male che scappa per non sentirlo più.",
          "Le galline si stringono addosso a {A} come un piumino vivo: notte calda e un uovo fresco a colazione."],
        perde: ["Il gallo rivuole il letto, poi tutto il pollaio. {A} esce a razzo verso il sentiero, col becco alle calcagna."],
        ferito: ["{A} dorme sul posatoio per stare in alto: al mattino ha il sedere con la riga e cammina a papera."],
        male: ["Il gallo resta senza voce e all'alba canta {A}: il villaggio non vuole più un'altra sveglia. Si resta."]
      } },
    "Stalla delle Capre": { tag: "",
      tempesta: {
        ok: ["{A} si infila nel fieno tra due capre: il temporale fa la voce grossa e loro ruminano tranquille.",
          "La capra più vecchia si mette davanti allo spiffero e copre {A} come una tenda di pelo. ¦ Nonna capra."],
        perde: ["Il vento sfascia la stalla e le capre traslocano sugli scogli senza lasciare recapito. {A} cerca casa."],
        ferito: ["Al tuono una capra spaventata salta in braccio a {A}: zoccolo stampato sulla coscia."],
        male: ["Nella stalla nasce un capretto in piena burrasca e scambia {A} per la mamma. Chi parte più?"]
      },
      notte: {
        ok: ["Un cane randagio mette il muso in stalla: il caprone abbassa le corna davanti a {A} e quello si scusa.",
          "Con una capra per cuscino e una per scaldapiedi, {A} fa il sonno più profondo dell'isola."],
        perde: ["Le capre votano in belati e la decisione è netta: la stalla è piena. {A} finisce fuori col fieno addosso."],
        ferito: ["Nel sonno una capra assaggia i capelli di {A}: al mattino c'è una frangetta storta e il collo duro."],
        male: ["{A} prova a mungere al buio e azzecca il primo colpo: il formaggio è un trionfo, la stalla un caseificio."]
      } },
    "Spogliatoi della Piscina": { tag: "",
      tempesta: {
        ok: ["{A} si chiude nella cabina numero sette, sulla panchetta: fuori viene giù il cielo, lì odora di cloro.",
          "Contro il temporale {A} indossa tutti gli accappatoi dimenticati, uno sopra l'altro. ¦ Omino di spugna."],
        perde: ["La burrasca stacca le porte e poi le pareti, cabina dopo cabina. {A} resta in mutande e ciabatte."],
        ferito: ["Sul pavimento allagato degli spogliatoi {A} scivola come una saponetta: gomito viola."],
        male: ["Mentre piove, {A} apre gli armadietti, trova pinne e un ukulele e apre l'ufficio oggetti smarriti."]
      },
      notte: {
        ok: ["Un ranocchio salta in cabina: {A} gli dà l'armadietto numero tre con la chiave e il disturbo finisce.",
          "Stesi tre teli sulle panche e chiusa la porta a molla, {A} dorme senza una zanzara in vista."],
        perde: ["I pinguini che nessuno si aspettava occupano le docce e non se ne vanno. {A} cede lo spogliatoio."],
        ferito: ["Nel sonno {A} preme il tasto dell'asciugacapelli a muro, salta per lo spavento e ci sbatte la testa."],
        male: ["La squadra di nuoto del villaggio mette un fischietto in mano a {A}: allenamenti ogni mattina."]
      } },
    "Scivolo dell'Acquapark": { tag: "",
      tempesta: {
        ok: ["{A} si infila nel tubo chiuso dello scivolo, a metà curva: la tempesta scorre fuori e dentro è secco.",
          "La pioggia riempie lo scivolo e {A}, già che c'è, si fa tre discese urlando di gioia. ¦ Riaperto."],
        perde: ["Il vento svita i tubi dello scivolo e li fa rotolare in mare come maccheroni. {A} saluta la curva."],
        ferito: ["Con la piena {A} parte nel tubo senza volerlo, a testa in giù: fondoschiena cotto dall'attrito."],
        male: ["La tempesta riempie d'acqua lo scivolo: {A} scende, risale, scende, e di partire non parla più."]
      },
      notte: {
        ok: ["Il varano si arrampica sulla scaletta: {A} lo invita in cima, una spintarella e quello finisce in laguna.",
          "In cima alla torre dello scivolo non salgono zanzare né marea: {A} dorme nel ciambellone gonfiabile."],
        perde: ["Le otarie scoprono lo scivolo, fanno la fila fino all'alba e non liberano più la torre. {A} scende."],
        ferito: ["{A} si gira nel sonno dentro il tubo e parte per la discesa in pigiama: botta d'arrivo al sedere."],
        male: ["Gli abitanti vogliono il giro al chiaro di luna: {A} strappa i biglietti di conchiglia, notte dopo notte."]
      } },
    "Cabina della Funivia": { tag: "",
      tempesta: {
        ok: ["La cabina dondola appesa sopra l'acqua alta: {A} si tiene alla sbarra e guarda la burrasca in prima fila.",
          "Le portiere sono chiuse e il vento fischia a vuoto: {A} dondola piano e si appisola come in culla."],
        perde: ["Il cavo si allenta e la cabina scende giù fino in mare, dove galleggia via. {A} salta prima del tuffo."],
        ferito: ["Una folata fa girare la cabina come una giostra: {A} scende verde, con lo stomaco al posto del collo."],
        male: ["La tempesta spinge la cabina fino in cima alla montagna: aria fresca, fragole. {A} non riprende la corsa."]
      },
      notte: {
        ok: ["Il cinghiale gira lì sotto e non ci arriva: {A} dalla cabina fa ciao con la manina e si tira su il plaid.",
          "Sospesa sopra la giungla, la cabina è un balcone sulle lucciole: {A} si addormenta contandole."],
        perde: ["I condor hanno scelto la cabina per covare. Con due uova sul sedile, {A} scende dalla corda."],
        ferito: ["{A} dorme a chiocciola sulla panchina della cabina: al mattino le ginocchia restano piegate un'ora."],
        male: ["Gli abitanti mandano su merende con la carrucola ogni sera: con il servizio in camera, {A} non scende più."]
      } },
    "Forno del Pane": { tag: "",
      tempesta: {
        ok: ["{A} entra nel forno a legna ancora tiepido e chiude lo sportello: il temporale è roba degli altri.",
          "Con la burrasca fuori, {A} inforna una focaccia e il profumo attira il sole dietro le nuvole. ¦ Sfornato."],
        perde: ["La pioggia scioglie il forno di terra come un biscotto nel latte. {A} resta con la pala in mano."],
        ferito: ["Per scappare dal fulmine {A} si tuffa nel forno e sbatte la testa sull'arco di mattoni."],
        male: ["Durante il diluvio {A} sforna pagnotte per tutto il villaggio: prima che spiova c'è già il contratto."]
      },
      notte: {
        ok: ["Una scimmia si avvicina di notte: {A} le dà un panino caldo e lei monta la guardia davanti al forno.",
          "Il forno tiene il caldo fino all'alba: {A} dorme lì davanti, con l'odore di pane che mette in fuga gli incubi."],
        perde: ["Le formiche trovano le briciole, poi il forno, e lo portano via granello per granello. {A} assiste."],
        ferito: ["{A} si addormenta troppo vicino alla bocca del forno: un lato rosa e uno bianco, come il prosciutto."],
        male: ["Il pane va impastato di notte: {A} prende il ritmo, dorme di giorno e le navi passano mentre russa."]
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
    "Campo da Tennis Coperto": { tag: "",
      tempesta: {
        ok: ["Il tetto del campo da tennis regge: {A} fa palleggi contro il muro mentre fuori volano le palme.",
          "{A} tira su la rete da tennis come una tenda e ci stende sopra i teloni: riparo asciutto."],
        perde: ["Il vento gonfia il tetto del campo come una mongolfiera e lo porta in mare. {A} resta con la racchetta."],
        ferito: ["La macchina lanciapalle parte nel temporale e centra {A} sul naso, per ben tre volte."],
        male: ["Sotto il tetto il capo villaggio perde a tennis contro {A} e vuole la rivincita ogni giorno, per anni."]
      },
      notte: {
        ok: ["Alle tre di notte parte da sola la macchina lanciapalle: {A} stacca la leva e torna a dormire.",
          "Nel campo coperto {A} si fa un letto di palline: morbido, e le zanzare non lo trovano."],
        perde: ["All'alba il villaggio ha già smontato il tetto per farne un mercato. {A} si sveglia al sole."],
        ferito: ["{A} si addormenta sulla sedia alta dell'arbitro e cade sul fianco: livido viola."],
        male: ["{A} trova una racchetta d'oro, apre la scuola di tennis dell'isola e di tornare a casa non parla più."]
      } },
    "Tendone del Circo": { tag: "r",
      tempesta: {
        ok: ["Il tendone si gonfia ma i picchetti tengono: {A} prova il monociclo senza una goccia addosso.",
          "Piove: {A} usa la rete del trapezio come amaca, sotto il telone, a dieci centimetri dal diluvio."],
        perde: ["Il vento si infila sotto il telone e il circo vola via intero. {A} resta col naso rosso in mano."],
        ferito: ["Il cannone del circo parte per il vento con {A} davanti: bernoccolo a cupola contro un palo."],
        male: ["Il villaggio si rifugia sotto il tendone: {A} fa il giocoliere e ora ha spettacoli prenotati per un anno."]
      },
      notte: {
        ok: ["Scimmie in pista: {A} schiocca la frusta da domatore per aria e loro fanno un inchino ed escono.",
          "Gli animali finti del circo sembrano veri: nessuna bestia osa entrare e {A} russa tranquillamente."],
        perde: ["Una capra mastica la corda maestra e il tendone crolla a terra. {A} striscia fuori."],
        ferito: ["{A} dorme sul materasso elastico: si gira, rimbalza fino al palo e si ritrova con il naso storto."],
        male: ["La mattina il villaggio vuole il circo in piazza: {A} parte col carrozzone e il rientro salta."]
      } },
    "Camion dei Traslochi": { tag: "",
      tempesta: {
        ok: ["{A} chiude il portellone del camion dei traslochi, si siede sul divano nel cassone e aspetta il sereno.",
          "Il diluvio non entra: nel camion {A} si fodera con le coperte da trasloco e sta al caldo."],
        perde: ["L'acqua sale sotto le ruote e il camion scende a valle con mobili e tutto. {A} salta sulla riva."],
        ferito: ["Il camion dondola nel vento e l'armadio nel cassone scivola sul piede di {A}."],
        male: ["Finito di piovere, {A} mette divano e letto del camion in un prato: di tornare non parla più."]
      },
      notte: {
        ok: ["Alle due viene fame: {A} trova in uno scatolone del camion un barattolo di biscotti e fa festa.",
          "Nel cassone ci sono materasso, comodino e lampada: {A} dorme come in camera sua."],
        perde: ["Di notte una frana di sabbia seppellisce il camion fino al tetto. {A} esce dal finestrino col cuscino."],
        ferito: ["{A} scende dal cassone al buio, dimentica l'altezza e atterra sulle caviglie."],
        male: ["{A} arreda il camion coi mobili del trasloco: viene così bello che di un'altra casa non parla più."]
      } },
    "Barbiere sulla Spiaggia": { tag: "",
      tempesta: {
        ok: ["{A} cala le tapparelle del barbiere, si siede sulla poltrona girevole e aspetta il sereno col tè.",
          "Col telo da barbiere addosso {A} attraversa la pioggia: capelli a posto e vestiti senza macchie."],
        perde: ["L'onda si porta via la bottega del barbiere con specchio e pettini. {A} salva solo il phon rotto."],
        ferito: ["Il vento fa girare la poltrona del barbiere a mille: {A} scende con un giramento di testa."],
        male: ["Dopo il temporale il villaggio arriva coi capelli bagnati: {A} ha clienti in fila per sempre."]
      },
      notte: {
        ok: ["La scimmia entra in bottega: {A} le mostra le forbici e lo specchio, e lei corre via per non farsi la frangia.",
          "La poltrona del barbiere si abbassa tutta: {A} dorme con l'asciugamano caldo sul viso."],
        perde: ["Di notte un colpo di vento strappa tetto e tende del barbiere. {A} si sveglia in mezzo alla spiaggia."],
        ferito: ["{A} al buio si siede sul secchio del sapone, scivola e si ritrova col gomito sbucciato."],
        male: ["{A} fa la barba alla scimmia più vecchia: tutta la tribù si mette in fila e di partire non si parla."]
      } },
    "Bocciodromo": { tag: "",
      tempesta: {
        ok: ["Il tetto del bocciodromo è di lamiera buona: piove a dirotto e {A} fa una partita tranquilla.",
          "{A} chiude il bocciodromo e mette il sacco delle bocce contro la porta: il vento spinge e non entra."],
        perde: ["La piena trasforma il bocciodromo in un lago e il tetto cede. {A} pesca il pallino e va via."],
        ferito: ["Il pavimento bagnato manda una boccia sul piede di {A}: dito grosso come una prugna."],
        male: ["Per la pioggia arrivano sei anziani con le bocce: {A} entra nel torneo, che non finisce mai."]
      },
      notte: {
        ok: ["Un varano entra: {A} fa rotolare una boccia lungo la corsia e lui la insegue fino in giungla.",
          "Sulla sabbia fine delle piste, al riparo del tetto, {A} si stende e dorme come in spiaggia."],
        perde: ["Di notte sotto le piste si apre una voragine e il bocciodromo sprofonda. {A} scappa in pigiama."],
        ferito: ["Al buio {A} inciampa nel cestino delle bocce e cade col sedere sulla più dura."],
        male: ["{A} fa un tiro perfetto e gli anziani vogliono quel braccio in squadra: di partire non si parla."]
      } },
    "Edicola": { tag: "",
      tempesta: {
        ok: ["{A} si chiude nell'edicola con le serrande giù e fa le parole crociate finché smette di piovere.",
          "Il vento arriva: {A} fodera l'edicola di giornali vecchi e neanche uno spiffero passa."],
        perde: ["Una raffica solleva l'edicola come un ombrello e la porta in mare. {A} resta con una rivista."],
        ferito: ["Nel vento la serranda dell'edicola crolla sul collo di {A}: si guarda solo a sinistra."],
        male: ["Piove e {A} riapre l'edicola: il villaggio vuole il giornale ogni mattina e non si parte più."]
      },
      notte: {
        ok: ["{A} non ha sonno: legge l'oroscopo, scopre che domani andrà benissimo e si addormenta di colpo.",
          "Sui pacchi di riviste, con l'edicola chiusa a chiave, {A} dorme senza sentire nessuna bestia."],
        perde: ["Di notte arriva la marea e scioglie l'edicola, giornale dopo giornale: {A} si sveglia su un cartone."],
        ferito: ["{A} dorme nell'edicola larga un metro, con le gambe piegate: ginocchia scricchiolanti."],
        male: ["{A} legge riviste di giardinaggio, pianta un orto e non ha il cuore di abbandonarlo: si resta."]
      } },
    "Lavanderia del Resort": { tag: "",
      tempesta: {
        ok: ["Fuori diluvia e nella lavanderia del resort {A} si stende sulle pile di asciugamani morbidi.",
          "{A} mette le ceste della lavanderia contro la porta e il vento non riesce a entrare."],
        perde: ["L'acqua allaga la lavanderia del resort e la trascina giù per il pendio. {A} esce in accappatoio."],
        ferito: ["Il ferro da stiro scivola dal tavolo sbattuto dal vento e atterra sul piede di {A}."],
        male: ["La pioggia bagna il villaggio intero: {A} lava e piega per tutti, e il contratto è a vita."]
      },
      notte: {
        ok: ["Di notte sale l'umidità: {A} si avvolge in tre lenzuola asciutte del resort e dorme al calduccio.",
          "Tra lenzuola profumate di limone {A} dorme beatamente, e le zanzare odiano il limone."],
        perde: ["Di notte si rompe un tubo e la lavanderia sparisce in una montagna di schiuma: {A} esce in ciabatte."],
        ferito: ["{A} dorme dentro un cesto di panni: al mattino ha le trame del vimini sulla schiena."],
        male: ["La lavatrice a pedali fa un massaggio perfetto ai piedi: {A} non smette più di pedalare e resta."]
      } },
    "Garage delle Moto d'Acqua": { tag: "",
      tempesta: {
        ok: ["{A} chiude la saracinesca del garage: le moto stanno buone e il temporale bussa invano.",
          "L'acqua entra nel garage: {A} si siede sulla moto d'acqua, che galleggia, e aspetta il sereno."],
        perde: ["La marea apre il portone e si porta via moto, garage e tettuccio. {A} resta sul molo."],
        ferito: ["Nel vento la saracinesca del garage scende sulla spalla di {A}: braccio al collo."],
        male: ["Il temporale finisce e {A} fa fare giri in moto d'acqua a tutto il villaggio: prenotazioni fino a Pasqua."]
      },
      notte: {
        ok: ["Di notte fa freddo: {A} si infila un giubbotto salvagente come piumino e dorme al caldo.",
          "Sui sedili gonfiabili delle moto d'acqua {A} dorme morbido, con la porta ben chiusa."],
        perde: ["Di notte il garage, fatto di assi, si scolla e va alla deriva. {A} resta sulla spiaggia."],
        ferito: ["{A} al buio si siede su un'elica appoggiata a terra: sedere a strisce."],
        male: ["{A} inventa un pedalò a motore coi pezzi avanzati: il villaggio ne ordina mille e si resta."]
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
    "Tribuna dello Stadio": { tag: "r",
      tempesta: {
        ok: ["{A} si ripara sotto la tettoia della tribuna e in ciabatte fa il tifo alle nuvole, senza bagnarsi.",
          "Con l'acqua che sale, {A} va all'ultimo gradone della tribuna e guarda la piena passare sotto."],
        perde: ["La burrasca scoperchia la tribuna e la piega come una sedia. {A} salta giù dal gradino."],
        ferito: ["Un sedile della tribuna scatta per il vento e pizzica il sedere di {A}: per un po' si sta in piedi."],
        male: ["Il temporale rompe il tabellone: {A} segna i punti a mano e il villaggio pretende il servizio a vita."]
      },
      notte: {
        ok: ["Di notte non si vede niente: {A} accende un faro dello stadio rimasto carico e ritrova la coperta.",
          "Sull'ultimo gradone {A} dorme con la brezza e nessun animale sale tutte quelle scale."],
        perde: ["Di notte gli abitanti smontano i sedili per il loro teatro. {A} si sveglia sul cemento, senza tetto."],
        ferito: ["{A} dorme su tre sedili in fila, coi braccioli in mezzo: al mattino ha i fianchi pieni di lividi."],
        male: ["Al mattino c'è la partita del villaggio e manca l'arbitro: {A} fischia e resta per tutto il campionato."]
      } },
    "Casetta sull'Albero dei Bambini": { tag: "",
      tempesta: {
        ok: ["La casetta sull'albero dondola nel vento, ma sotto la coperta a orsetti {A} non sente una goccia.",
          "Dalla casetta {A} tira su la corda e la piena passa sotto, senza bagnare neanche un calzino."],
        perde: ["Il ramo si spezza nel vento e la casetta cade a pezzi. {A} si aggrappa allo scivolo."],
        ferito: ["La casetta è per bambini: un tuono, un salto, e {A} dà una testata al tettuccio."],
        male: ["Dopo la pioggia arrivano i bambini del villaggio: {A} inventa giochi e loro non lo lasciano più partire."]
      },
      notte: {
        ok: ["La casetta scricchiola e fa paura: {A} abbraccia l'orsacchiotto dei bambini e si addormenta.",
          "Con la botola chiusa e la torcia a molla, {A} dorme lassù come a un pigiama party."],
        perde: ["Di notte tornano i bambini proprietari con la mamma: la casetta è loro. {A} scende la scaletta."],
        ferito: ["La casetta è lunga un metro e {A} dorme a libretto: al mattino il collo non gira."],
        male: ["Nella casetta {A} torna a sentirsi a otto anni e ai grandi giura di non tornare mai più."]
      } },
    "Siepe a Labirinto": { tag: "",
      tempesta: {
        ok: ["{A} si infila nel centro del labirinto: le siepi fitte fermano il vento, lì non si muove una foglia.",
          "La piena entra nel labirinto e si perde nei vicoli ciechi: al centro i piedi di {A} restano asciutti."],
        perde: ["Il vento estirpa la siepe e la fa rotolare come una matassa. {A} resta in mezzo al prato."],
        ferito: ["Fuggendo dal temporale {A} sbaglia strada e si tuffa nel rovo: braccia tutte graffiate."],
        male: ["Il temporale confonde i sentieri, {A} non trova l'uscita, ma al centro ci sono i mango e ci resta."]
      },
      notte: {
        ok: ["{A} si alza per bere e si perde nel labirinto, ma trova una fontana, beve e dorme lì benissimo.",
          "Nel cuore del labirinto {A} dorme sull'erba e nessuna bestia trova la strada."],
        perde: ["Di notte i giardinieri del villaggio radono la siepe a zero. {A} si sveglia in campo aperto."],
        ferito: ["{A} cerca il bagno di notte e gira il labirinto tre ore: piedi gonfi come panini."],
        male: ["Al centro c'è una panchina così tranquilla che {A} decide di non cercare più l'uscita."]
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
    "Cabina della Ruota Panoramica": { tag: "",
      tempesta: {
        ok: ["{A} chiude la cabina della ruota: dondola come una culla e l'acqua scivola sui vetri.",
          "La piena allaga il parco, ma dalla cabina {A} si gode la scena dall'alto mangiando un panino."],
        perde: ["Il vento stacca la cabina dalla ruota e la fa rotolare in mare. {A} era a terra."],
        ferito: ["Il vento fa girare la ruota a tutta: {A} scende dalla cabina con un mal di mare verde."],
        male: ["La tempesta mette in moto la ruota: gli abitanti fanno la fila e {A} stacca i biglietti a vita."]
      },
      notte: {
        ok: ["Di sotto le rane fanno un concerto: {A} fa salire la cabina in cima e lassù non si sente niente.",
          "Sul sedile della cabina {A} dorme con vista sul mare, senza zanzare e senza rumori."],
        perde: ["Di notte la ruota si arrugginisce e si blocca: la cabina non si raggiunge più. {A} dorme in spiaggia."],
        ferito: ["La cabina ha il sedile di plastica dura: la mattina il sedere di {A} è quadrato."],
        male: ["Da lassù la luna sulla baia è così bella che {A} decide di restare a guardarla per sempre."]
      } },
    "Sala Giochi Spenta": { tag: "",
      tempesta: {
        ok: ["Fuori diluvia: {A} gioca a calcetto nella sala giochi contro un avversario immaginario.",
          "{A} spinge il flipper contro la porta della sala giochi: il vento resta fuori a bussare."],
        perde: ["L'acqua entra nella sala giochi, il flipper galleggia e il tetto crolla a pezzi. {A} esce a nuoto."],
        ferito: ["Il vento fa scivolare il biliardo, che pizzica il dito di {A}."],
        male: ["Il villaggio si rifugia in sala giochi: {A} organizza il torneo di calcetto, che non finisce più."]
      },
      notte: {
        ok: ["Il buio fa un po' paura: {A} usa le lucine del flipper come abat-jour e dorme tranquillamente.",
          "Sul tappeto morbido della sala giochi {A} dorme fino a tardi, con la porta ben chiusa."],
        perde: ["Di notte i ragazzi del villaggio si portano via i giochi e il tetto. {A} resta con un gettone."],
        ferito: ["{A} gioca a calcetto tutta la notte con una sola mano: polso gonfio."],
        male: ["{A} ripara la macchinetta delle pinze, ora vince sempre un peluche: di partire non se ne parla."]
      } },
    "Rimorchio del Trattore": { tag: "",
      tempesta: {
        ok: ["{A} si infila sotto il telone del rimorchio, sul fieno: fuori piove, dentro è un fienile caldo.",
          "La piena passa tra le ruote, ma {A} sta in cima al rimorchio e il fieno non si bagna."],
        perde: ["Il fango fa scivolare il rimorchio nel fiume in piena. {A} salta giù con una balla di fieno."],
        ferito: ["Il telone schiocca nel vento e frusta la guancia di {A}: segno rosso da schiaffo."],
        male: ["Dopo la pioggia {A} porta il raccolto al villaggio e firma per il prossimo: si resta."]
      },
      notte: {
        ok: ["Di notte fa freddo: {A} si copre con due balle di fieno e dorme al caldo come un ghiro.",
          "Sdraiato nel fieno del rimorchio {A} conta le lucciole e dorme fino all'alba."],
        perde: ["Di notte una scintilla della lanterna manda in fumo fieno e telone. {A} salta giù in pigiama."],
        ferito: ["Il fieno nasconde un forcone smontato: {A} si punge il fianco girandosi."],
        male: ["Il padrone del trattore offre pane fresco e un posto nei campi: {A} accetta e di partire non parla più."]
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
    "Vasca da Bagno": { tag: "",
      tempesta: {
        ok: ["{A} si accuccia nella vasca e si tira sopra un'asse: la pioggia suona il tamburo e dentro non entra.",
          "La vasca si riempie di pioggia e {A} fa il bagno con le foglie come schiuma, cantando contro i tuoni."],
        perde: ["La tempesta porta la vasca in mare, con i piedini che pagaiano. {A} resta con lo spazzolone."],
        ferito: ["{A} scivola nella vasca e atterra di schiena sul rubinetto: resta stampata una stella."],
        male: ["La vasca parte sulle onde come un motoscafo e approda nel villaggio. {A} ci trova letto, cena e residenza."]
      },
      notte: {
        ok: ["Un riccio sbircia nella vasca, vede la schiuma di foglie di {A}, arrossisce e rotola via.",
          "La vasca è di ghisa: la marea ci sbatte contro e non la sposta di un millimetro. {A} dorme."],
        perde: ["Un polpo di marea si trasferisce nella vasca di {A} e la rivendica con tutti gli otto bracci."],
        ferito: ["{A} dorme nella vasca troppo corta con le ginocchia sul mento: si alza a forma di sedia."],
        male: ["La vasca diventa le terme del villaggio e {A} passa gli asciugamani. Prenotati fino al 2090."]
      } },
    "Armadio a Due Ante": { tag: "",
      tempesta: {
        ok: ["{A} chiude le due ante da dentro: l'armadio galleggia come una valigia e dentro non entra una goccia.",
          "Nell'armadio la tempesta suona a pioggia sulle ante e {A} fa i cruciverba sulle grucce."],
        perde: ["La tempesta porta via l'armadio come una barca, con le ante che applaudono. {A} stava facendo due passi."],
        ferito: ["Un'anta si richiude sul naso di {A}: naso a punta e occhi lucidi."],
        male: ["L'armadio galleggia fino al villaggio delle feste: lì lo montano come cabina per i balli e {A} resta."]
      },
      notte: {
        ok: ["La scimmia apre l'armadio, trova {A} con la gruccia in mano, lancia un grido e sparisce.",
          "Chiuso l'armadio, le zanzare sono fuori a bussare: {A} dorme in piedi come un cappotto."],
        perde: ["I granchi, traslocatori esperti, portano via l'armadio con le due ante aperte. {A} resta in mutande."],
        ferito: ["{A} dorme in piedi nell'armadio: al mattino la schiena ha la forma della gruccia."],
        male: ["Gli abitanti usano l'armadio come cabina per votare: {A} fa lo scrutinio, e qui si vota ogni giorno, a vita."]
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
    "Scatolone del Televisore": { tag: "",
      tempesta: {
        ok: ["{A} entra nello scatolone, chiude le linguette e la pioggia fa «tic tic» senza passare: cartone con orgoglio.",
          "Con una foglia di banano sul tetto lo scatolone diventa impermeabile: {A} guarda la tempesta dal buco."],
        perde: ["La pioggia scioglie lo scatolone come un biscotto nel latte. {A} esce con le istruzioni in mano."],
        ferito: ["Il cartone fradicio cede e {A} si siede su un sasso: sedere a punta."],
        male: ["Il vento porta lo scatolone, con {A} dentro, in una grotta da sogno. Cambio indirizzo definitivo."]
      },
      notte: {
        ok: ["Il cinghiale mette il muso nel buco, {A} fa la voce del telegiornale e lui scappa dalle notizie.",
          "Nello scatolone {A} dorme come in un piccolo cinema, con il buco come schermo sulle stelle."],
        perde: ["I paguri scambiano lo scatolone per un condominio e ci entrano tutti. {A} dorme fuori."],
        ferito: ["{A} dorme nello scatolone piegato in quattro come una maglietta: all'alba scricchiola tutto."],
        male: ["I bambini del villaggio usano lo scatolone come tv: {A} conduce il telegiornale e la puntata non finisce."]
      } },
    "Carretto dei Gelati": { tag: "",
      tempesta: {
        ok: ["{A} chiude il coperchio del carretto e ci si siede dentro: la tempesta bussa e nessuno risponde.",
          "Il carretto ha l'ombrellino e la campanella: {A} la suona e gli abitanti arrivano con coperte per tutti."],
        perde: ["Il vento spinge il carretto in discesa, che corre fino al mare. {A} insegue e rimane a metà collina."],
        ferito: ["Il coperchio del carretto si chiude sulle dita di {A}: ora ha le unghie viola."],
        male: ["Il carretto rotola fino al villaggio e tutti vogliono il gusto cocco. {A} apre bottega: chiuso per ferie mai."]
      },
      notte: {
        ok: ["La scimmia sente la campanella, pensa al camion dei gelati e si mette in fila buona fuori. {A} dorme.",
          "Nel carretto, fresco come un frigo, {A} dorme al riparo dalle zanzare come un ghiacciolo felice."],
        perde: ["I granchi sentono la vaniglia e portano via il carretto di {A} a spalla, scampanellando."],
        ferito: ["Il carretto è corto: {A} dorme con le gambe fuori e le zanzare firmano i polpacci."],
        male: ["{A} inventa il gusto «sabbia e cocco», il villaggio fa la fila e il carretto non chiude mai più."]
      } },
    "Tavolo da Ping Pong": { tag: "",
      tempesta: {
        ok: ["{A} mette il tavolo in obliquo contro un sasso: tettoia verde da cui la pioggia rimbalza come palline.",
          "Sotto il tavolo {A} palleggia contro una gamba: la tempesta finisce prima della partita."],
        perde: ["Il vento prende il tavolo come un aquilone e lo porta oltre la barriera. {A} resta con la racchetta."],
        ferito: ["Il tavolo si richiude a metà sulle mani di {A}: dita a racchetta."],
        male: ["Il tavolo galleggia fino al torneo del villaggio: {A} vince ogni sfida e per la rivincita non si parte più."]
      },
      notte: {
        ok: ["Una scimmia si affaccia, {A} le serve una pallina in fronte, lei perde il punto e la partita.",
          "Il tavolo tutto intero fa da letto rialzato: {A} dorme sopra la marea, con la rete come ringhiera."],
        perde: ["Gli abitanti requisiscono il tavolo per il torneo di ping pong. {A} rimane a fare il tifo."],
        ferito: ["{A} dorme sul tavolo con la rete in mezzo alla schiena: al mattino ha il solco come un campo."],
        male: ["{A} organizza il campionato dell'isola, con premi in banane: gironi, ritorni e l'ultima partita mai."]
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
    "Sedia da Regista": { tag: "",
      tempesta: {
        ok: ["Dalla sedia {A} urla «Stop!» alla tempesta, che per pura sorpresa si ferma a metà goccia.",
          "{A} si ripara sotto il telo della sedia, dà un voto alla tempesta, «due», e lei se ne va offesa."],
        perde: ["Il vento chiude la sedia, la apre, la chiude e la manda in mare. {A} resta senza regia."],
        ferito: ["La sedia si richiude di scatto sul sedere di {A}: da ora si dirige in piedi."],
        male: ["{A} dirige la tempesta dalla sedia, gli abitanti applaudono e offrono un festival fisso. Contratto a vita."]
      },
      notte: {
        ok: ["La capra entra nell'inquadratura, {A} grida «Fuori campo!» e lei, offesa, esce di scena.",
          "Un pappagallo occupa la sedia da regista, {A} gli dà un megafono di foglie e lui dirige la notte."],
        perde: ["Un granchio assistente ripiega la sedia di {A} e la trascina via: girato finito."],
        ferito: ["Sulla sedia {A} dorme a schiena dritta col mento sul petto: torcicollo da Oscar."],
        male: ["Gli abitanti leggono il nome di {A} sulla sedia e girano un film a puntate: le riprese non finiscono mai."]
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
    "Cabina per Fototessere": { tag: "",
      tempesta: {
        ok: ["{A} si siede sullo sgabellino, tira la tendina e la cabina di ferro resiste: tre gocce in tutto.",
          "La cabina ha lo sgabello girevole: {A} gira insieme al temporale senza una goccia addosso."],
        perde: ["Il vento rovescia la cabina e la porta via a capriole. {A} salva solo le quattro fototessere."],
        ferito: ["Lo sgabello della cabina salta e colpisce il mento di {A}: foto col mento gonfio."],
        male: ["Nella cabina {A} trova lo specchio buono, prova mille pose e perde la nave, quella dopo e tutte le altre."]
      },
      notte: {
        ok: ["La scimmia entra, fa le smorfie allo specchio e resta a farsi la posa. {A} dorme di fianco.",
          "La tendina chiusa è anti-zanzare: {A} dorme sullo sgabello con un sorriso da documento."],
        perde: ["I granchi fanno la fila per le fototessere del passaporto e occupano la cabina. {A} resta fuori."],
        ferito: ["{A} dorme sullo sgabello col naso contro il vetro: al mattino il naso è piatto."],
        male: ["Gli abitanti vogliono la foto per il documento: {A} scatta dalla mattina alla sera, coda infinita."]
      } },
    "Tappeto del Salone": { tag: "",
      tempesta: {
        ok: ["{A} si avvolge nel tappeto come un arrosto: fuori la tempesta lo inzuppa, dentro c'è un bel calduccio.",
          "Il tappeto srotolato sulla buca fa da tetto: {A} ci dorme sotto contando i tuoni."],
        perde: ["Il tappeto si riempie d'acqua, pesa come un bue e scivola giù in mare. {A} rimane a mani vuote."],
        ferito: ["Sollevando il tappeto zuppo {A} si blocca la schiena: ora cammina a ponte."],
        male: ["Il tappeto fa da vela fino al villaggio: lo stendono in piazza, ci invitano {A} e la festa non finisce più."]
      },
      notte: {
        ok: ["Un tacchino selvatico passeggia sul tappeto, {A} tira il bordo e lui parte come su uno slittino.",
          "Il tappeto pesante è un muro per le zanzare: {A} dorme in un rotolo, con solo il naso fuori."],
        perde: ["Le termiti trovano squisito il tappeto di {A}: al mattino restano le frange."],
        ferito: ["Le frange fanno il solletico tutta la notte: {A} si sveglia starnutendo senza sosta."],
        male: ["{A} stende il tappeto, mette le ciabatte all'angolo e la sala è pronta: casa fatta, partenza mai."]
      } },
    "Pianoforte a Coda": { tag: "r",
      tempesta: {
        ok: ["{A} si accoccola sotto il pianoforte: tre gambe e un tetto lucido, la tempesta suona sopra.",
          "{A} chiude il coperchio e suona due accordi da sotto: la tempesta, commossa, si mette in pausa."],
        perde: ["La marea porta il pianoforte al largo, suonando da solo un valzer. {A} saluta con il fazzoletto."],
        ferito: ["Il coperchio del pianoforte si chiude sulle dita di {A}: niente Chopin per un po'."],
        male: ["{A} suona ogni sera e gli abitanti vengono a sentire: un concerto a vita, tutto esaurito."]
      },
      notte: {
        ok: ["Il cinghiale sfiora un tasto, il pianoforte fa BLAM e lui scappa. Nel buio {A} grida: «Bis!»",
          "Sotto la coda lucida {A} russa al riparo, col pianoforte che fa da cassa di risonanza."],
        perde: ["Il villaggio porta il pianoforte alla festa con le canoe. {A} dorme dove prima c'era il pedale."],
        ferito: ["{A} dorme sulla tastiera e ogni respiro suona: al mattino l'occhiaia è in do maggiore."],
        male: ["Il comitato feste assume {A} come pianista: sa una canzone sola, ma il contratto dura ottant'anni."]
      } },
    "Cabina Telefonica": { tag: "",
      tempesta: {
        ok: ["Chiusa la porta a soffietto, {A} si gode il diluvio dai vetri e lo racconta in diretta alla cornetta muta.",
          "La cabina è stretta ma sigillata: {A} disegna faccine sui vetri appannati finché torna il sereno. ¦ A gettoni."],
        perde: ["Il vento sradica la cabina e la butta nel torrente, cornetta penzoloni. {A} riattacca per l'ultima volta."],
        ferito: ["Tre ore in piedi nella cabina sotto il diluvio: {A} esce con le gambe dure come due grissini."],
        male: ["Nella burrasca il vecchio telefono squilla: è la nonna del villaggio. Due chiacchiere, e {A} si trasferisce."]
      },
      notte: {
        ok: ["Un pipistrello batte sul vetro: {A} gli fa segno che c'è già gente e lui, educato, aspetta fino all'alba.",
          "Le zanzare girano attorno alla cabina senza trovare la porta: {A} sonnecchia in piedi, al sicuro."],
        perde: ["Una famiglia di api mette l'alveare dentro la cornetta. {A} esce in punta di piedi e lascia la cabina."],
        ferito: ["{A} si addormenta con la guancia sull'apparecchio: al mattino ci sono stampati tutti i tasti."],
        male: ["{A} apre il centralino notturno: il villaggio fa la coda per confidarsi e la linea non si libera mai."]
      } },
    "Porta da Calcio": { tag: "",
      tempesta: {
        ok: ["{A} butta un telo sulla traversa e lo lega a due pali: viene fuori una tenda da stadio che regge.",
          "La tempesta spara grandine: {A} si ripara dietro la rete a tre strati e non passa un chicco. ¦ Che parata."],
        perde: ["Il vento prende la rete come una vela e trascina la porta fino al mare. {A} la insegue e desiste."],
        ferito: ["Sotto il temporale un cocco parte in rovesciata e finisce nel sette, dove c'è la testa di {A}."],
        male: ["Il vento porta palloni da tutta l'isola nella rete di {A}: nasce il campo del villaggio, lì si resta."]
      },
      notte: {
        ok: ["Il cinghiale carica, finisce nella rete e ci resta impigliato finché chiede scusa a {A} con gli occhi.",
          "Legata la rete tra i pali come un'amaca, {A} dorme sopra la marea che passa sotto."],
        perde: ["Le capre cenano con la rete, un boccone alla volta. A {A} restano tre pali e tanto cielo."],
        ferito: ["{A} si alza di notte, dimentica la traversa e la prende in piena fronte: suono di palo pieno."],
        male: ["Gli abitanti tirano i rigori al chiaro di luna: {A} ne para dieci e arriva subito un contratto a vita."]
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
    "Carrello della Spesa": { tag: "",
      tempesta: {
        ok: ["{A} rovescia il carrello sopra di sé, ci stende un telo e sta nella gabbia asciutta finché passa.",
          "Il temporale incalza: {A} salta nel carrello e scappa giù per la discesa fino a una grotta. ¦ Saldi!"],
        perde: ["La raffica spinge il carrello giù dalla scogliera, con la rotella storta che fischia. {A} lo saluta."],
        ferito: ["{A} corre col carrello sotto la pioggia, la rotella si impunta e c'è il ribaltamento: gomiti a pois."],
        male: ["La tempesta spinge il carrello con {A} a bordo fino a un frutteto infinito: spesa risolta, non si torna."]
      },
      notte: {
        ok: ["Il varano si avvicina: {A} fa cigolare la rotella rotta, un lamento tale che la bestia cambia zona.",
          "Nel carrello, sollevato dai granelli e dalle formiche, {A} dorme con le gambe a penzoloni sul bordo."],
        perde: ["La scimmia capo sale sul manico, si dà la spinta e sparisce col carrello nella notte. {A} a terra."],
        ferito: ["{A} dorme nel carrello tutta la notte: al mattino ha sul sedere la griglia in rilievo."],
        male: ["{A} porta a spasso nel carrello una nonna insonne: ora tutte le nonne vogliono il giro, ogni notte."]
      } },
    "Passeggino": { tag: "",
      tempesta: {
        ok: ["{A} ficca testa e spalle sotto la capottina: il resto si lava gratis, ma i capelli restano perfetti.",
          "La mantellina antipioggia del passeggino, indossata come un poncho, salva {A} dal peggio. ¦ Taglia zero."],
        perde: ["Il vento gonfia la capottina e il passeggino parte come una vela senza pilota. {A} non lo riprende."],
        ferito: ["Sotto la burrasca {A} prova a sedersi nel passeggino: si chiude di scatto e pizzica le cosce."],
        male: ["Col temporale un bimbo del villaggio si calma solo se a spingere è {A}: la mamma non accetta disdette."]
      },
      notte: {
        ok: ["Con la retina antizanzare del passeggino tirata sulla faccia, {A} è l'unica persona non punta dell'isola.",
          "Un cucciolo di scimmia piange nel buio: {A} lo dondola nel passeggino e la mamma ringrazia con le banane."],
        perde: ["Una mamma scimmia ci infila i suoi tre piccoli e se li porta via a spinta. {A} non ha cuore di fermarla."],
        ferito: ["{A} passa la notte in tre pieghe dentro il passeggino: si rialza con la gobba di chi ha cent'anni."],
        male: ["Il villaggio scopre che {A} addormenta chiunque col passeggino: giri ogni notte, e niente ferie."]
      } },
    "Panchina del Lungomare": { tag: "",
      tempesta: {
        ok: ["{A} si infila sotto la panchina con lo schienale contro vento: un tettuccio di doghe e l'onda va oltre.",
          "Sotto il diluvio {A} resta in panchina con una foglia-ombrello: un abitante si siede accanto e offre il tè."],
        perde: ["La mareggiata sradica la panchina e la porta a guardare il tramonto al largo. {A} resta in piedi."],
        ferito: ["{A} si aggrappa alla panchina contro il vento per un'ora: braccia lunghe e spalle di legno."],
        male: ["La burrasca lucida il panorama: {A} si siede sulla panchina a guardarlo finché ha i capelli bianchi."]
      },
      notte: {
        ok: ["La marea arriva fino alle gambe della panchina e si ferma: {A}, là sopra, non se ne accorge.",
          "Un vecchio pellicano si accomoda sull'altra metà: {A} gli racconta le sue ferie e dormono spalla a spalla."],
        perde: ["Di notte i pensionati del villaggio vengono a riprendersi la panchina. Priorità di età: {A} si alza."],
        ferito: ["Dormire sulle doghe lascia {A} con la schiena a righe, come una bistecca sulla griglia."],
        male: ["Di notte {A} legge la targa sulla panchina, «Riservata al guardiano dei tramonti», e accetta l'incarico."]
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
    "Cartellone Pubblicitario": { tag: "r",
      tempesta: {
        ok: ["{A} si ripara dietro il cartellone gigante: vento e pioggia sbattono sul sorriso del dentifricio.",
          "Il telo del cartellone, staccato a metà, fa da tettoia enorme: {A} ci sta sotto e ci invita pure le capre."],
        perde: ["Il cartellone fa da vela, spezza i pali e prende il largo con la sua réclame. {A} legge l'ultima riga."],
        ferito: ["Col temporale si stacca la lettera O del cartellone e rotola addosso a {A}: ginocchio a palla."],
        male: ["La burrasca scopre il vecchio manifesto sotto: «Resta qui, sei in paradiso». {A} obbedisce."]
      },
      notte: {
        ok: ["Un varano alza il muso, vede al chiaro di luna gli occhi giganti della réclame e arretra. {A} russa dietro.",
          "Sulla passerella in alto del cartellone, {A} dorme lontano da granchi, marea e cose che strisciano."],
        perde: ["I gufi fanno dei fari del cartellone il loro condominio e sfrattano {A} a colpi di «uuuh»."],
        ferito: ["{A} si gira sulla passerella stretta e penzola per le mutande fino all'alba: segno rosso da record."],
        male: ["Il villaggio dipinge la faccia di {A} sul cartellone: è la mascotte dell'isola e non può più sparire."]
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
    "Cassonetto": { tag: "",
      tempesta: {
        ok: ["{A} si tuffa nel cassonetto e chiude il coperchio: la grandine bussa, ma nessuno risponde.",
          "La strada diventa un fiume e il cassonetto galleggia: {A} usa il coperchio come vela e resta all'asciutto."],
        perde: ["Le rotelle cedono al vento e il cassonetto rotola giù fino al mare. {A} fa appena in tempo a scappare."],
        ferito: ["Il coperchio si richiude col vento sulle dita di {A}: ora indica tutto con la mano sbagliata."],
        male: ["La piena riempie il cassonetto di ogni ben di Dio: {A} apre il mercatino dell'usato e fa affari d'oro."]
      },
      notte: {
        ok: ["Il procione viene a frugare come sempre: {A} salta fuori dal cassonetto col coperchio in testa e lui sviene.",
          "Chiuso dentro, con la puzza a fare da repellente, {A} è l'unica cosa sull'isola che le zanzare evitano."],
        perde: ["Il camion dei rifiuti del villaggio passa all'alba e porta via il cassonetto. {A} scende al volo."],
        ferito: ["{A} dorme sul fondo sopra una lisca secca: puntura sulla chiappa e seduta a metà."],
        male: ["{A} fa la differenziata per noia al chiaro di luna: gli abitanti, commossi, offrono un posto fisso."]
      } },
    "Piscina Gonfiabile": { tag: "",
      tempesta: {
        ok: ["{A} capovolge la piscina gonfiabile e ci si mette sotto: un igloo di plastica dove la pioggia rimbalza.",
          "Arriva la piena: {A} salta nella piscina e galleggia sopra il temporale come in un canotto a pois."],
        perde: ["Un ramo buca la piscina, che fugge sfiatando per il cielo come un palloncino. {A} resta a guardare."],
        ferito: ["Il vento sbatte la piscina gonfia contro {A}: faccia rossa da schiaffo di plastica."],
        male: ["La pioggia riempie la piscina fino al bordo e {A} ci invita il villaggio: nasce il lido, con abbonamenti."]
      },
      notte: {
        ok: ["Un bufalo mette una zampa nella piscina piena, sente il freddo e fa dietrofront: {A} dorme accanto.",
          "Gonfiata a mezzo, la piscina è un letto rotondo coi bordi alti: {A} ci dorme senza rotolare."],
        perde: ["Le anatre arrivano a stormo, occupano la piscina e non escono più. {A} si arrende al qua qua."],
        ferito: ["{A} gonfia la piscina a fiato in piena notte: capogiro, caduta e naso nella sabbia."],
        male: ["Al mattino ci nuotano tartarughine smarrite: {A} mette su l'asilo e le mamme pagano in frutta."]
      } },
    "Bagno Chimico": { tag: "",
      tempesta: {
        ok: ["{A} si chiude nel bagno chimico, gira il cartellino rosso e persino il temporale aspetta fuori.",
          "Il diluvio allaga tutto ma la cabina di plastica galleggia dritta: {A} naviga sul trono senza una goccia."],
        perde: ["Una raffica rovescia il bagno chimico e lo manda a rotoli per la spiaggia. {A} esce in tempo, per fortuna."],
        ferito: ["Il vento fa rotolare la cabina con {A} dentro: nausea e bernoccolo, meglio non dire altro."],
        male: ["La tempesta posa il bagno in cima alla collina, con la porta sul tramonto: {A} non se lo lascia scappare."]
      },
      notte: {
        ok: ["Il cinghiale bussa: {A} urla «C'è gente!» con voce da orco e la coda si scioglie subito.",
          "Chiusa la porta verde a chiave, {A} fa la nanna sul trono e nessun animale ha il coraggio di entrare."],
        perde: ["Gli abitanti si caricano il bagno in spalla per la festa del villaggio, dove serve urgente. {A} resta senza."],
        ferito: ["Dormire seduto col mento sul rotolo regala a {A} un torcicollo che dura tutto il giorno."],
        male: ["Il villaggio scopre il bagno con la serratura: {A} tiene la chiave e incassa una conchiglia a visita."]
      } },
    "Giostra dei Cavalli": { tag: "r",
      tempesta: {
        ok: ["{A} si mette al centro, sotto il tendone a punta della giostra: la pioggia cola tutta attorno.",
          "Il vento fa partire la giostra e il carillon suona: {A} cavalca il temporale salutando. ¦ Un altro giro."],
        perde: ["La tempesta si porta via i cavalli uno a uno e poi il tendone: a {A} non resta più nessuna giostra."],
        ferito: ["La giostra gira col ciclone senza freni: {A} scende di sbieco e prende il palo col naso."],
        male: ["La burrasca rimette in moto la musica: gli abitanti arrivano coi bambini e {A} vende i biglietti."]
      },
      notte: {
        ok: ["Un facocero sale sulla pedana: {A} tira la leva, lui fa tre giri col carillon e scende barcollando.",
          "Nella carrozza dorata della giostra, con le lucine di lucciole, {A} dorme come in una fiaba."],
        perde: ["Le capre scoprono la giostra, salgono tutte sullo stesso lato e la ribaltano. {A} raccoglie il cuscino."],
        ferito: ["{A} dorme con le braccia attorno al palo di un cavallo: al risveglio la guancia ha le strisce a spirale."],
        male: ["{A} lucida i cavalli e battezza tutti e ventiquattro: ormai non si possono mica abbandonare."]
      } },
    "Nido di Gabbiano": { tag: "",
      tempesta: {
        ok: ["Mamma gabbiano apre le ali sopra il nido e sotto restano asciutti i pulcini e pure {A}.",
          "Il nido è incastrato tra due rocce: il vento fischia sopra e {A} si scalda tra le piume."],
        perde: ["Una raffica prende il nido come un cappello e lo porta via. {A} si aggrappa alla roccia."],
        ferito: ["Nel temporale il gabbiano, nervoso, becca la punta del naso di {A}: naso rosso a lampadina."],
        male: ["Passata la pioggia, i pulcini scambiano {A} per la mamma: ora non si può andare via."]
      },
      notte: {
        ok: ["La volpe marina si avvicina: tutti i gabbiani del nido strillano insieme e lei scappa. {A} applaude.",
          "Sul letto di piume del nido {A} dorme che è una meraviglia, col mare che fa la ninna nanna."],
        perde: ["Di notte mamma gabbiano sfratta l'ospite: il nido torna suo. {A} passa la notte su uno scoglio."],
        ferito: ["{A} si addormenta sull'uovo, si sveglia di colpo e fa un salto: schiena contro la roccia."],
        male: ["{A} vede schiudersi le uova, si commuove e promette di restare finché i pulcini non volano."]
      } },
    "Zucca Gigante": { tag: "",
      tempesta: {
        ok: ["{A} si infila nella zucca scavata, chiude il coperchio e aspetta il sereno nel profumo di minestra.",
          "La piena solleva la zucca, che galleggia come una barchetta: dentro {A} non sente una goccia."],
        perde: ["La pioggia fa marcire la zucca, che si affloscia in una poltiglia. {A} ne esce arancione."],
        ferito: ["Una raffica fa rotolare la zucca giù dal pendio: {A} ne esce con la testa che gira."],
        male: ["La pioggia fa germogliare i semi: {A} si ritrova un campo di zucche da curare e non parte."]
      },
      notte: {
        ok: ["Con due buchi per gli occhi e la lanterna dentro, la zucca fa scappare il cinghiale. {A} ride.",
          "Nella zucca il caldo resta e le zanzare no: {A} dorme nel morbido fino al mattino."],
        perde: ["Di notte la capra si mangia la zucca a morsi e {A} si sveglia con un solo picciolo in mano."],
        ferito: ["{A} dorme nella zucca troppo stretta: al mattino ha le ginocchia in bocca e il torcicollo."],
        male: ["La nonna del villaggio assaggia la zucca e offre a {A} un orto intero da coltivare: si resta."]
      } },
    "Cesto della Biancheria": { tag: "",
      tempesta: {
        ok: ["{A} si rannicchia nel cesto, si mette il coperchio in testa e la pioggia rimbalza fuori.",
          "La piena porta a galla il cesto, che fa da barchetta: {A} arriva su uno scoglio senza bagnarsi."],
        perde: ["Il vento porta via il cesto con tutti i panni. {A} resta con un solo calzino."],
        ferito: ["Il cesto rotola nel vento con {A} dentro e finisce contro un sasso: bernoccolo."],
        male: ["Con la pioggia i panni del villaggio puzzano: {A} li stende nel cesto e ottiene un lavoro fisso."]
      },
      notte: {
        ok: ["Un'iguana si affaccia al cesto: {A} chiude il coperchio e lei va a cercarsi un altro letto.",
          "Tra i panni puliti del cesto {A} dorme al caldo, col coperchio chiuso contro le zanzare."],
        perde: ["Di notte la scimmia si porta via il cesto pensando sia una culla. {A} resta sui panni."],
        ferito: ["{A} dorme nel cesto con le gambe fuori: le zanzare le punteggiano fino al ginocchio."],
        male: ["{A} trova nel cesto un pigiama di seta, si sente in vacanza e i vestiti da viaggio non li rimette."]
      } },
    "Letto a Castello Senza Materassi": { tag: "",
      tempesta: {
        ok: ["{A} lega un telo al letto a castello: ne esce una tenda a due piani, con sopra la pioggia e sotto il secco.",
          "La piena arriva, {A} si arrampica sul letto di sopra e sta lassù ad aspettare coi piedi asciutti."],
        perde: ["La corrente smonta il letto a castello e le assi partono una a una: a {A} resta in mano un piolo."],
        ferito: ["La scala del letto trema nel vento e {A} scende di schiena: coccige da dimenticare."],
        male: ["La tempesta porta il letto in una radura: {A} ci attacca le tende, è casa e ci resta."]
      },
      notte: {
        ok: ["Una fila di formiche marcia sotto il letto: {A}, al piano di sopra, le guarda passare e si addormenta.",
          "{A} riempie le reti di foglie secche, si stende di sopra e dorme lontano da tutto quello che striscia."],
        perde: ["Di notte una bella coppia di capre occupa tutti e due i piani. {A} dorme per terra."],
        ferito: ["Senza materasso, sulla schiena di {A} si stampa una griglia così precisa che ci si gioca a tris."],
        male: ["{A} intreccia un materasso di foglie così comodo che il villaggio ne ordina cento: si resta."]
      } },
    "Custodia del Contrabbasso": { tag: "",
      tempesta: {
        ok: ["{A} si chiude nella custodia del contrabbasso: la pioggia scivola sopra e dentro c'è il velluto.",
          "La piena porta la custodia a spasso come una canoa e {A} ci rema dentro fino a un posto alto."],
        perde: ["L'onda apre la custodia e la trascina al largo, a fare concerti coi pesci. {A} resta a riva."],
        ferito: ["Il coperchio della custodia si chiude nel vento sul naso di {A}: naso a fiocco."],
        male: ["La pioggia suona sulla custodia come un tamburo: il villaggio vuole {A} in banda ogni sabato."]
      },
      notte: {
        ok: ["Il cinghiale si avvicina: {A} batte sul fondo della custodia, BUM, e lui scappa come dai botti.",
          "Foderata di velluto, la custodia chiusa a fessura fa da letto e le zanzare restano fuori: {A} dorme."],
        perde: ["Di notte il suonatore del villaggio si riprende la custodia e {A} resta per terra."],
        ferito: ["La custodia è a forma di otto: {A} si sveglia con la schiena a forma di otto pure lei."],
        male: ["Nella tasca della custodia c'è uno spartito lungo un anno di lezioni: {A} comincia a studiare."]
      } },
    "Fontana Asciutta": { tag: "",
      tempesta: {
        ok: ["{A} si ripara sotto la coppa di marmo della fontana, che fa da ombrello gigante.",
          "La pioggia riempie la fontana: {A} fa scorta di acqua da bere per giorni."],
        perde: ["Il vento rovescia la fontana, che si rompe in tre pezzi. {A} si salva per un pelo."],
        ferito: ["Nel vento la statua della fontana perde il braccio, che cade sul piede di {A}: si zoppica."],
        male: ["La fontana torna a zampillare: il villaggio vuole un custode e {A} non ci pensa a partire."]
      },
      notte: {
        ok: ["Di notte si alza un vento gelido: {A} si accuccia nella vasca vuota della fontana e l'aria passa sopra.",
          "La vasca della fontana fa da culla di pietra: {A} dorme lontano dagli insetti, sotto le stelle."],
        perde: ["Di notte gli abitanti riaprono l'acqua: la fontana spruzza da ogni parte e {A} scappa."],
        ferito: ["Il marmo è gelido: {A} si sveglia con il sedere freddo come un ghiacciolo e starnutisce."],
        male: ["{A} butta una moneta nella fontana e desidera un posto così per vivere: desiderio esaudito."]
      } },
    "Igloo di Cubetti di Ghiaccio": { tag: "",
      tempesta: {
        ok: ["Il vento gira intorno alla cupola dell'igloo e {A} dentro sta al fresco, senza un alito d'aria.",
          "Fuori piovono secchiate e l'igloo di cubetti si ricongela: {A} dentro non si bagna."],
        perde: ["La pioggia calda scioglie l'igloo in una pozzanghera. {A} resta con un solo cubetto in mano."],
        ferito: ["Un tuono fa crollare due cubetti dal tetto dritti in testa a {A}: bernoccolo freddo."],
        male: ["Il villaggio scopre i ghiaccioli fatti con l'igloo: {A} serve la fila tutto il giorno e non si libera più."]
      },
      notte: {
        ok: ["Le zanzare non sopportano il freddo: nell'igloo non ne entra una e {A} dorme senza una puntura.",
          "Mentre fuori si suda, {A} schiaccia un pisolino dentro l'igloo, al fresco."],
        perde: ["Di notte gli abitanti portano via i cubetti per le bibite della festa. {A} resta in mezzo al prato."],
        ferito: ["{A} dorme sul ghiaccio senza stuoia e si sveglia con la schiena blu e uno starnuto."],
        male: ["L'igloo è l'unico posto fresco dell'isola: {A} dorme così bene che al caldo di casa non ci torna."]
      } },
    "Casa delle Bambole": { tag: "",
      tempesta: {
        ok: ["{A} infila la testa nella casa delle bambole: fuori diluvia, ma la faccia è al riparo.",
          "La casetta galleggia sulla piena e {A} la tira per il tetto come un salvagente fino a riva."],
        perde: ["Il vento solleva la casa delle bambole e la fa volare tra le nuvole. {A} saluta le bambole."],
        ferito: ["La casa delle bambole crolla nel vento sul piede di {A}: una sedia minuscola nel tallone."],
        male: ["Le bambine del villaggio vedono la casetta e vogliono {A} ogni giorno per il tè delle bambole: si resta."]
      },
      notte: {
        ok: ["Nel buio pesto {A} accende le lucine della casa delle bambole: fanno da abat-jour e la paura passa.",
          "Il carillon della casetta suona piano e {A} si addormenta lì accanto sotto la tettoia."],
        perde: ["Di notte le scimmie ladre portano la casetta in cima agli alberi. {A} la guarda dal basso."],
        ferito: ["{A} si addormenta con la testa sul divano mignolo: al mattino il collo è a zeta."],
        male: ["{A} ricostruisce di notte la casa delle bambole in grande, con veranda, e ci va ad abitare."]
      } },
    "Cartone della Pizza": { tag: "",
      tempesta: {
        ok: ["{A} si mette il cartone della pizza in testa come un cappello largo: la faccia non si bagna.",
          "Il vento porta l'acqua di traverso: {A} usa il cartone della pizza come scudo e passa indenne."],
        perde: ["Il cartone si inzuppa di pioggia e si sbriciola in mille pezzetti molli. {A} resta senza tetto."],
        ferito: ["Una raffica fa partire il cartone della pizza come un disco: centra la fronte di {A}."],
        male: ["Il villaggio trova il cartone e vuole sapere cos'è una pizza: {A} la cucina una volta e non smette più."]
      },
      notte: {
        ok: ["Con il cartone della pizza {A} sventola via le zanzare e si addormenta tra una sventolata e l'altra.",
          "Di notte viene fame: {A} trova una crosta rimasta nel cartone della pizza, la mangia e si riaddormenta."],
        perde: ["Di notte la capra divora il cartone, crosta compresa. {A} si sveglia senza tetto e senza pizza."],
        ferito: ["{A} dorme sul cartone, troppo piccolo: metà sta sulla sabbia e si riempie di punture."],
        male: ["{A} trova sul cartone l'indirizzo di una pizzeria del villaggio, ci va a lavorare e non torna."]
      } },
    "Gabbia del Pappagallo": { tag: "",
      tempesta: {
        ok: ["Diluvia e il pappagallo grida «ombrello!», indicando col becco: {A} guarda lì sotto e ne trova uno vero.",
          "{A} si mette la gabbia in testa a mo' di elmo col telo sopra e passa il temporale all'asciutto."],
        perde: ["La burrasca porta via la gabbia con lo sportello che sbatte come un saluto. {A} resta con una piuma."],
        ferito: ["Il vento fa girare la gabbia che pizzica il dito di {A} tra le sbarre."],
        male: ["Il pappagallo ripete il nome di {A} a tutto il villaggio: ormai sono tutti amici e non si parte più."]
      },
      notte: {
        ok: ["Il cinghiale si avvicina: dalla gabbia il pappagallo urla «al fuoco!» e lui scappa. {A} continua a dormire.",
          "{A} copre la gabbia col telo, il pappagallo tace e si dorme tutti e due fino all'alba."],
        perde: ["La scimmia apre la gabbia, ci mette le sue banane e se la porta via. {A} resta a guardare."],
        ferito: ["{A} si addormenta appoggiato alle sbarre: guancia a strisce da tigre."],
        male: ["Il pappagallo insegna a {A} la lingua dell'isola: il villaggio offre un posto da interprete e si resta."]
      } },
    "Macchina dell'Autoscontro": { tag: "r",
      tempesta: {
        ok: ["{A} si mette sotto il tettuccio della macchina dell'autoscontro e gira il volante aspettando il sereno.",
          "La piena arriva e la macchinina col paraurti di gomma galleggia: {A} arriva a riva senza bagnarsi."],
        perde: ["Un fulmine colpisce l'asta della macchinina e la fonde. {A} era fuori a lavarsi i piedi."],
        ferito: ["Il vento spinge la macchinina contro una palma e {A} batte il petto sul volante."],
        male: ["La pioggia allaga la spiaggia: {A} scopre che la macchinina scivola benissimo e apre una pista."]
      },
      notte: {
        ok: ["Buio pesto: {A} accende i fari della macchinina, ritrova la coperta e si rimette a dormire.",
          "Sul sedile imbottito della macchinina, col paraurti a proteggere, {A} dorme come in un divano."],
        perde: ["Di notte la marea si porta la macchinina al largo col volante che gira. {A} dorme altrove."],
        ferito: ["{A} dorme nel sedile dell'autoscontro, col volante sulla pancia: livido a ciambella."],
        male: ["{A} insegna gli autoscontri al villaggio: ci sono prenotazioni fino a Natale e non si parte."]
      } },
    "Semaforo Spento": { tag: "",
      tempesta: {
        ok: ["{A} si lega al palo del semaforo con la cintura e il vento non riesce a portare via nessuno.",
          "Il semaforo ha la testa grande e la visiera: {A} ci si accuccia sotto e la pioggia cade altrove."],
        perde: ["Un fulmine taglia il semaforo, che finisce in mare come un pesce di ferro. {A} perde il riparo."],
        ferito: ["Il vento fa cadere la lente rossa del semaforo dritta sulla testa di {A}."],
        male: ["La bufera rompe il semaforo: {A} si mette a dirigere il traffico delle capre e il lavoro non finisce più."]
      },
      notte: {
        ok: ["Un cinghiale carica: {A} mette una lucciola nel vetro rosso e lui si blocca di colpo.",
          "{A} appende al semaforo la zanzariera e sotto ci dorme come in una tenda a palo."],
        perde: ["Il villaggio si porta il semaforo in piazza mentre {A} russa. Al risveglio c'è solo la base."],
        ferito: ["{A} dorme appoggiato al palo del semaforo: la schiena ha una riga dritta come un righello."],
        male: ["Nella scatola delle luci mancano mille lampadine: {A} promette di restare finché il semaforo si riaccende."]
      } },
    "Altalena": { tag: "",
      tempesta: {
        ok: ["Con due teli sul telaio dell'altalena {A} fa una tenda e ci si dondola dentro senza bagnarsi.",
          "La piena arriva sotto: {A} si siede sull'altalena alta, alza i piedi e la lascia passare."],
        perde: ["La burrasca strappa le catene dell'altalena e la porta nella giungla. {A} resta in piedi."],
        ferito: ["Il vento fa volare il seggiolino, che torna indietro e prende {A} dietro le ginocchia."],
        male: ["Il vento spinge l'altalena altissima: {A} scopre che si vede il tramonto e non scende più."]
      },
      notte: {
        ok: ["La marea sale fin sotto l'altalena: {A} dorme sul seggiolino alto e non si bagna nemmeno un piede.",
          "Sull'altalena larga, con la coperta, {A} si culla e dorme lontano da formiche e bestie."],
        perde: ["Di notte i bambini del villaggio si riprendono l'altalena: serve per la festa. {A} resta a terra."],
        ferito: ["{A} si addormenta dondolando e cade in avanti: nasata nella sabbia."],
        male: ["{A} spinge sull'altalena tutti i bambini del villaggio: la fila è infinita e non si può scendere."]
      } },
    "Statua del Capitano": { tag: "",
      tempesta: {
        ok: ["{A} si ripara dietro la statua del Capitano: il mantello di bronzo ferma vento e acqua.",
          "Il Capitano ha il cappello largo: {A} si siede sulle sue spalle e la pioggia scivola dietro."],
        perde: ["La mareggiata stacca la statua, che parte al largo a capitanare i pesci. {A} saluta."],
        ferito: ["Il vento fa crollare il dito puntato del Capitano sul piede di {A}: ora zoppica."],
        male: ["La tempesta scopre una mappa del tesoro sotto la statua: {A} comincia a scavare e di partire non parla più."]
      },
      notte: {
        ok: ["Una scimmia ladra arriva piano, vede il Capitano col braccio alzato e scappa. {A} non si sveglia nemmeno.",
          "{A} si stende ai piedi della statua, sotto il mantello di bronzo: fa da tenda e ripara dal freddo."],
        perde: ["Di notte il villaggio si riprende la statua per la piazza. {A} si sveglia su un basamento vuoto."],
        ferito: ["{A} dorme sul basamento di pietra: fianco dolorante e segno delle lettere incise."],
        male: ["{A} lucida la statua così bene che il villaggio vuole che la lucidi ogni settimana: si resta."]
      } },
    "Lavatrice": { tag: "",
      tempesta: {
        ok: ["{A} si infila nella lavatrice, chiude l'oblò e guarda la tempesta come un programma delicato.",
          "{A} si ripara dietro la lavatrice: pesa così tanto che il vento non la sposta di un millimetro."],
        perde: ["La piena trascina la lavatrice giù per il sentiero e la fa sparire in mare. {A} trasloca."],
        ferito: ["Il vento sbatte l'oblò della lavatrice sul gomito di {A}: scossa fino alla spalla."],
        male: ["La pioggia riempie il cestello: il villaggio vuole {A} a fare il bucato con la manovella."]
      },
      notte: {
        ok: ["Le rane fanno un gran baccano: {A} accosta l'oblò della lavatrice, il rumore sparisce e si dorme.",
          "Nel cestello, con un cuscino e l'oblò socchiuso, {A} dorme al calduccio e le zanzare restano fuori."],
        perde: ["La marea notturna porta via la lavatrice con l'oblò aperto. {A} si ritrova sull'erba."],
        ferito: ["{A} dorme nel cestello rotondo: la schiena stamattina fa la curva del tamburo."],
        male: ["In fondo al cestello {A} trova le chiavi del villaggio: gli abitanti offrono un posto da custode e si resta."]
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
    "Rete da Pallavolo": { tag: "",
      tempesta: {
        ok: ["{A} stende la rete da pallavolo tra due palme e ci annoda foglie grosse: un tetto che tiene.",
          "Con l'acqua alta, {A} si aggrappa alla rete ben legata e non si sposta di un passo."],
        perde: ["Il vento gonfia la rete come una vela e la porta oltre la barriera. {A} resta coi pali."],
        ferito: ["La rete si stacca nel vento e avvolge {A} come un salame: segni a quadretti sulle braccia."],
        male: ["Dopo il temporale la squadra del villaggio ha un posto libero a rete: {A} gioca e non smette più."]
      },
      notte: {
        ok: ["Il cinghiale arriva di corsa, finisce nella rete tesa e rimbalza indietro. {A} si gira e dorme.",
          "{A} annoda la rete tra due alberi e fa un'amaca a buchi: fresca e lontana da terra."],
        perde: ["Di notte la capra mastica la rete, nodo dopo nodo. {A} si sveglia per terra con due pali."],
        ferito: ["{A} dorme sull'amaca di rete e al mattino ha la faccia a rombi."],
        male: ["{A} schiaccia il punto decisivo: la squadra del villaggio non vuole più giocare con altri."]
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
    "Interprete di Nove Lingue": { tag: "",
      malanno: {
        ok: ["L'interprete chiede aiuto in nove lingue, risponde un granchio e indica l'aloe. {A} guarisce.",
          "Febbre alta, {A} parla a vanvera: l'interprete traduce «voglio un ghiacciolo» e trova un cocco freddo."],
        scappa: ["L'interprete incontra un pappagallo che parla una decima lingua e vuole un corso. Lascia {A} a gesti."],
        ferito: ["L'interprete traduce a {A} il consiglio del granchio: «Siediti lì». Lì c'era il riccio. ¦ Tradotto bene."],
        male: ["L'interprete traduce il regolamento: «Chi ha mal di pancia resta per sempre». {A} ha mal di pancia."]
      },
      indigeni: {
        ok: ["L'interprete ascolta il capo, poi spiega: vuole solo sapere se {A} fa la differenziata. «Certo.» Festa.",
          "Un nonno brontola: l'interprete lo calma parlando in dialetto. A {A} arriva il piatto della domenica."],
        scappa: ["Il villaggio assume l'interprete per l'ufficio turistico. {A} ora prende l'appuntamento per parlarle."],
        ferito: ["L'interprete insegna il saluto locale a {A}: due colpi di testa. Il capo ha la testa di marmo."],
        male: ["L'interprete traduce male «ci salutiamo» con «restiamo per sempre». Il capo abbraccia {A}. Ormai è detto."]
      } },
    "Antropologa": { tag: "",
      malanno: {
        ok: ["L'antropologa ricorda un rimedio dell'isola, foglia sotto il cappello: il mal di testa di {A} evapora.",
          "L'antropologa intervista il mal di testa di {A} così a lungo che si annoia e se ne va."],
        scappa: ["L'antropologa trova una leggenda mai registrata e segue la nonna che la racconta. Ciao {A}."],
        ferito: ["L'antropologa prova su {A} un rito di guarigione letto in un libro. Era la pagina della ceretta."],
        male: ["L'antropologa fa di {A} il suo caso di studio, a vita. E il caso si studia solo sull'isola."]
      },
      indigeni: {
        ok: ["L'antropologa conosce il saluto giusto: il capo sorride, dice «finalmente», e offre a {A} la torta.",
          "Il capo racconta le regole del condominio e l'antropologa lo ascolta rapita. {A} è ospite di riguardo."],
        scappa: ["L'antropologa decide di vivere tre anni al villaggio. Prende il taccuino, e {A} non compare più."],
        ferito: ["L'antropologa spinge {A} a partecipare al rito della noce in testa: bernoccolo di cultura."],
        male: ["L'antropologa dichiara che {A} fa parte della tribù per tradizione. La tradizione è restare."]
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
    "Figlia del Capo Villaggio": { tag: "",
      malanno: {
        ok: ["La figlia del capo porta la ricetta della nonna: un succo che sa di calzino. {A} si rialza subito.",
          "La figlia del capo fischia e arriva la zia, campionessa di ricci: il piede di {A} è come nuovo."],
        scappa: ["La figlia del capo sente il corno del torneo di canoa: «Vado!» E la canoa non la riporta più da {A}."],
        ferito: ["La figlia del capo spalma su {A} l'unguento di famiglia. Guarisce tutto, ma il naso diventa verde."],
        male: ["La figlia del capo dice a papà che {A} è convalescente. Papà offre la capanna accanto. Contratto a vita."]
      },
      indigeni: {
        ok: ["Alla visita, la figlia del capo sussurra le risposte e {A} passa l'esame di condominio a pieni voti.",
          "La figlia del capo presenta {A} a papà: «Ha portato il cocco.» Si apre la festa, col bis."],
        scappa: ["La nonna richiama la figlia del capo per la cena di famiglia. {A} aspetta fuori: la cena è lunga."],
        ferito: ["La figlia del capo insegna a {A} il saluto di famiglia, testa contro testa: bernoccolo di benvenuto."],
        male: ["La figlia del capo fa dare a {A} la cittadinanza a vita. Papà firma. ¦ Inutile discutere."]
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
    "Ambasciatrice": { tag: "",
      malanno: {
        ok: ["L'ambasciatrice apre trattative col mal di pancia di {A}, offre una banana e strappa la resa in un'ora.",
          "Colpo di sole: l'ambasciatrice ottiene in prestito l'ombrello del capo e sotto quello {A} torna in forma."],
        scappa: ["L'ambasciatrice riceve un invito dall'isola di fronte, fa la valigia di foglie e lascia a {A} un inchino."],
        ferito: ["L'ambasciatrice firma una tregua con le zanzare: fuori dall'accordo resta la faccia di {A}, ora a pois."],
        male: ["L'ambasciatrice negozia la guarigione di {A} con un guaritore: il prezzo è restare sull'isola. Firmato."]
      },
      indigeni: {
        ok: ["Il capo vuole che gli ospiti facciano il bucato: l'ambasciatrice tratta e a {A} non tocca neanche un calzino.",
          "A cena arriva un piatto di larve: l'ambasciatrice elogia la cuoca e scambia il piatto di {A} con frutta."],
        scappa: ["L'ambasciatrice diventa mediatrice per le liti di condominio del villaggio: {A} perde la sua diplomatica."],
        ferito: ["L'ambasciatrice insegna a {A} l'inchino del protocollo davanti al capo, fino a terra: colpo della strega."],
        male: ["Per fare pace col capo l'ambasciatrice gli promette {A} come ospite fisso. La pace dura, l'ospite pure."]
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
    "Elefante": { tag: "r",
      malanno: {
        ok: ["L'elefante riempie la proboscide al torrente e fa la doccia a {A}: colpo di sole lavato via.",
          "Con la febbre {A} trema: l'elefante fa da stufa e da ventaglio con le orecchie, a turno, fino all'alba."],
        scappa: ["L'elefante sente barrire dall'altra parte dell'isola, arrossisce e va. A {A} resta una bella impronta."],
        ferito: ["L'elefante cura la puntura di {A} con un tocco delicatissimo di proboscide. Delicatissimo: livido a timbro."],
        male: ["L'elefante si sdraia davanti alla capanna con la proboscide sui piedi di {A}. Alzarlo non si può: si resta."]
      },
      indigeni: {
        ok: ["Un tronco blocca la strada del villaggio: l'elefante lo sposta con la proboscide. Cena offerta a {A}.",
          "Torneo del villaggio: l'elefante fa canestro con un melone nella cesta della frutta. A {A} va il premio."],
        scappa: ["Posto di annaffiatore nell'orto del villaggio, banane illimitate: l'elefante accetta e dimentica {A}."],
        ferito: ["L'elefante saluta il capo con uno starnuto allegro: {A} vola nella siepe e ne esce con la schiena a righe."],
        male: ["L'elefante mangia il tetto del capo: {A} deve rifarlo di foglie, lui lo rimangia, e non si parte più."]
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
    "Apicoltore": { tag: "",
      malanno: {
        ok: ["Mal di gola: l'apicoltore porta un favo di miele selvatico e {A} torna a parlare, e anche troppo.",
          "Scottatura: l'apicoltore spalma cera d'api e miele. La pelle di {A} guarisce e profuma di merenda."],
        scappa: ["Passa uno sciame con la regina: l'apicoltore molla il termometro di {A} e gli corre dietro nella giungla."],
        ferito: ["Per il raffreddore l'apicoltore va a prendere il miele: le api lo seguono e pungono il naso di {A}."],
        male: ["L'apicoltore dice che il mal di testa passa con un anno di miele, preso sul posto. {A} disdice il rientro."]
      },
      indigeni: {
        ok: ["Uno sciame occupa la capanna del capo: l'apicoltore lo trasloca con calma e {A} riceve la cena del grazie.",
          "Gli abitanti fanno assaggiare i loro dolci: l'apicoltore aggiunge il miele e {A} si gode la festa."],
        scappa: ["Il villaggio ha cento alveari senza padrone: l'apicoltore si mette il velo e molla {A} sul sentiero."],
        ferito: ["L'apicoltore presenta le sue api al capo facendole posare su {A}: una sbaglia e punge il labbro."],
        male: ["L'apicoltore vende al capo un alveare a rate, con {A} come garanzia. La prima rata scade tra vent'anni."]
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
    "Astronauta in Vacanza": { tag: "",
      malanno: {
        ok: ["Mal di testa: l'astronauta fa respirare {A} come in navicella, piano e a tempo. Il dolore va in orbita.",
          "Riccio nel piede: l'astronauta fa galleggiare {A} in mare «a gravità zero» e le spine si sfilano da sole."],
        scappa: ["Mentre {A} ha la febbre, l'astronauta vede cadere una stella, dice «è lavoro» e parte a cercarla."],
        ferito: ["Per il mal di schiena l'astronauta fa fare a {A} il razzo, a testa in giù: ora gira anche la testa."],
        male: ["L'astronauta mette {A} in quarantena spaziale per il raffreddore: dura come un viaggio su Marte, due anni."]
      },
      indigeni: {
        ok: ["L'astronauta racconta al villaggio com'è la Terra vista da su: tutti a bocca aperta e a {A} il posto buono.",
          "Il capo chiede se piove domani: l'astronauta legge le nuvole, ci azzecca e {A} riceve un cesto di mango."],
        scappa: ["Il villaggio fa un razzo di bambù per la festa: l'astronauta lo fa partire davvero e molla {A} a terra."],
        ferito: ["L'astronauta mostra al capo la centrifuga facendo girare {A} sull'amaca: nausea fino a sera."],
        male: ["L'astronauta dice al capo che {A} è un alieno. Il capo vuole studiare la creatura per almeno dieci anni."]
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
    "Commercialista": { tag: "",
      malanno: {
        ok: ["Il commercialista fa il bilancio: troppo cocco e zero acqua. Due conchiglie d'acqua e {A} torna in attivo.",
          "Il commercialista conta le spine del riccio nel piede di {A}, le toglie una a una e chiude il conto."],
        scappa: ["Il commercialista scopre che qui nessuno ha mai pagato le tasse e corre via. {A} resta col bilancio a metà."],
        ferito: ["Il commercialista mette in fronte a {A} la ricevuta del 2019 come pezza fredda: resta stampata."],
        male: ["Il commercialista calcola che il viaggio di ritorno costa troppo: {A} resta, è deducibile."]
      },
      indigeni: {
        ok: ["Il capo ha un registro di cocchi in disordine: il commercialista lo sistema e {A} mangia a gratis.",
          "Il commercialista trova al comitato feste tre galline non dichiarate. Ringraziano: {A} ha il bonus uova."],
        scappa: ["Il villaggio apre l'ufficio tributi. Il commercialista non resiste al timbro e saluta {A}."],
        ferito: ["Il commercialista fa pagare a {A} la tassa d'ingresso al villaggio in saltelli: polpacci di legno."],
        male: ["Il commercialista fa firmare a {A} quella che crede una ricevuta. Era la residenza a vita."]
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
    "Professoressa di Latino": { tag: "",
      malanno: {
        ok: ["La professoressa prescrive in latino riposo e acqua. {A} non capisce nulla, obbedisce e guarisce.",
          "La professoressa legge a {A} la quinta declinazione: in tre minuti dorme e si sveglia in salute."],
        scappa: ["La professoressa trova un'iscrizione su una pietra e ci passa la vita. A {A} lascia i compiti."],
        ferito: ["La professoressa interroga {A} durante il mal di testa: ablativo assoluto. Il male raddoppia."],
        male: ["La professoressa mette a {A} un debito di latino da recuperare. Sull'isola non si parte se non si passa."]
      },
      indigeni: {
        ok: ["Il capo cita un proverbio, la professoressa lo corregge con garbo. Il capo ride: {A} è a cena.",
          "La professoressa fa lezione al comitato feste: tutti prendono appunti e a {A} danno la torta."],
        scappa: ["Il villaggio apre la scuola serale e la vuole preside. Lei parte col registro e {A} salta l'esame."],
        ferito: ["La professoressa fa recitare a {A} il saluto in latino inginocchiandosi sui sassi: ginocchia a mappa."],
        male: ["La professoressa boccia {A} davanti al capo: ripetere l'anno. L'anno si ripete sull'isola. Sempre."]
      } },
    "Fioraio": { tag: "",
      malanno: {
        ok: ["Il fioraio fa un impacco di petali di ibisco: {A} profuma di bouquet e la puntura sparisce.",
          "Il fioraio infila un mazzo enorme sotto il naso di {A}: il raffreddore si arrende, stavolta davvero."],
        scappa: ["Il fioraio trova una valle di orchidee e non esce più. A {A} arriva un petalo con scritto «non chiamare»."],
        ferito: ["Il fioraio decora la fronte di {A} con fiori che pungono: faccia a puntini rossi."],
        male: ["Il fioraio affida a {A} l'annaffiatoio della valle: si parte quando fiorisce tutta. ¦ Mai."]
      },
      indigeni: {
        ok: ["Il fioraio porge alla nonna del capo un bouquet di foglie: la nonna si commuove e {A} mangia.",
          "Il villaggio ha un matrimonio senza fiori: il fioraio salva la festa e {A} mangia la torta."],
        scappa: ["Il capo lo nomina giardiniere delle cerimonie. Il fioraio prende le cesoie e saluta {A} da lontano."],
        ferito: ["Il fioraio fa annusare a {A} il fiore del capo: polline e starnuto che scuote tutto il villaggio."],
        male: ["Il fioraio intreccia a {A} una corona di fiori: nel villaggio vuol dire «resto per sempre»."]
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
    "Architetto di Interni": { tag: "",
      malanno: {
        ok: ["L'architetto dice che il mal di testa è colpa dell'arredo: sposta un sasso, una palma, e {A} sta bene.",
          "L'architetto crea per {A} un angolo relax con conchiglie beige. Tanta calma che la febbre se ne va."],
        scappa: ["L'architetto trova il palazzo del capo: «Tutto da rifare.» Entra e non esce. {A} resta nel beige."],
        ferito: ["L'architetto appende sopra {A} un lampadario di conchiglie. Si stacca. Bernoccolo di design."],
        male: ["L'architetto arreda la capanna di {A} così bene che casa, al confronto, è una sala d'attesa. ¦ Disdetta."]
      },
      indigeni: {
        ok: ["L'architetto suggerisce al capo una tenda color sabbia. Il capo piange di gioia e invita {A}.",
          "La casa della nonna era un caos: l'architetto fa spazio al divano e {A} riceve le polpette."],
        scappa: ["Il villaggio le chiede di rifare la sala riunioni. L'architetto prende un anno sabbatico. {A} saluta."],
        ferito: ["L'architetto dà a {A} da reggere una mensola di pietra per la cena. Regge due ore: braccia bloccate."],
        male: ["L'architetto regala {A} al salotto del capo: «Ci sta benissimo». Da lì non si sposta più nessuno."]
      } },
    "Fotografa di Matrimoni": { tag: "",
      malanno: {
        ok: ["La fotografa dice «Sorridi!» così tante volte che {A} si distrae e non sente più il riccio.",
          "La fotografa usa il riflettore per fare ombra su {A}: luce perfetta e colpo di sole sparito."],
        scappa: ["La fotografa vede un tramonto da copertina e ci cammina dentro. {A} non la trova nello scatto."],
        ferito: ["La fotografa fa posare {A} sugli scogli «da copertina» per un'ora: schiena piena di bolli."],
        male: ["La fotografa fa un album intero di {A} felice sull'isola. Guardandolo nessuno vuole partire."]
      },
      indigeni: {
        ok: ["La fotografa fa al capo il ritratto di famiglia: il capo lo appende e invita {A} a pranzo.",
          "La nonna si vede bella in foto come mai: piange di gioia e regala a {A} il suo sformato."],
        scappa: ["Al villaggio ci sono quattro matrimoni alla settimana. La fotografa firma e non chiama più {A}."],
        ferito: ["La fotografa fa arrampicare {A} su una palma per l'inquadratura dall'alto: atterraggio brusco."],
        male: ["La fotografa promette al villaggio tutti i matrimoni, con {A} che regge il telo. ¦ E non lo può posare."]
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
    "Mimo": { tag: "",
      malanno: {
        ok: ["Il mimo fa il pediatra senza parlare: mima un impacco, {A} lo fa davvero e il male passa.",
          "Il mimo mima una pioggia fresca così bene che {A} si raffredda e la febbre scende. Arte pura."],
        scappa: ["Il mimo resta chiuso in una scatola invisibile e si allontana senza voltarsi. {A} non la trova."],
        ferito: ["Il mimo cura il mal di schiena mimando una fune: {A} la tira davvero. Ora la schiena è a punto interrogativo."],
        male: ["Alla domanda «restiamo qui per sempre?» il mimo alza le spalle. {A} lo prende per un sì e disfa le valigie."]
      },
      indigeni: {
        ok: ["Gli abitanti non capiscono la lingua, ma il mimo sì: recita «mal di cocco» e il capo offre il pranzo a {A}.",
          "La nonna del villaggio ride così tanto del mimo che regala a {A} il suo ricettario."],
        scappa: ["Il teatro muto del villaggio cerca un protagonista: il mimo annuisce e {A} applaude in silenzio."],
        ferito: ["Il mimo mima un tiro alla fune e {A} ci mette l'anima: vola nel cespuglio delle ortiche."],
        male: ["Il mimo dice di no a gesti, il capo capisce sì: a {A} consegnano la tessera di abitante a vita."]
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
    "Guida del Museo": { tag: "",
      malanno: {
        ok: ["La guida del museo racconta il riccio dai tempi di Roma: la spina di {A} esce per la noia.",
          "La guida indica: «Qui abbiamo un aloe del primo periodo.» La spalma su {A} e il bruciore passa."],
        scappa: ["La guida trova una statua di granchio del 1700 e ci resta davanti in contemplazione. Ciao {A}."],
        ferito: ["La guida trascina {A} col mal di schiena: «E questo è un sasso». Quaranta sassi, schiena a virgola."],
        male: ["La guida del museo inizia il giro dell'isola con {A}. Dopo un anno sono alla sala due, di quattrocento."]
      },
      indigeni: {
        ok: ["La guida fa la visita al villaggio come fosse il Louvre: gli abitanti si gonfiano e {A} pranza.",
          "Il capo mostra la sua collezione di conchiglie, la guida dà a ognuna un secolo. {A} cena gratis."],
        scappa: ["Il villaggio apre un museo di ciabatte smarrite dei turisti. La guida diventa direttrice. Ciao {A}."],
        ferito: ["La guida indica al capo «un antico utensile» in volo: era il mestolo della nonna. Bernoccolo per {A}."],
        male: ["La guida dichiara {A} un reperto che non si può spostare. Il villaggio mette il cordone e stacca i biglietti."]
      } },
    "Vigile Urbano": { tag: "r",
      malanno: {
        ok: ["Il vigile multa il sole per eccesso di velocità e copre {A} con la paletta. Colpo di sole sconfitto.",
          "Il vigile fischia al granchio col pizzico, fa sgomberare il piede di {A} e il male sparisce."],
        scappa: ["Il vigile scopre un ingorgo di canoe: deve dirigerlo. Lascia {A} col fischietto in mano."],
        ferito: ["Il vigile dirige il traffico accanto a {A} che sta male: la paletta finisce sul naso. Stop al naso."],
        male: ["Il vigile trova il permesso di soggiorno scaduto di {A} e lo rinnova a vita. Firmato e timbrato."]
      },
      indigeni: {
        ok: ["Gli abitanti hanno il traffico di tartarughe nel caos: il vigile lo sblocca e {A} è ospite d'onore.",
          "Il vigile fischia un capo che parcheggia la canoa in divieto. Il capo ride, paga in manghi a {A}."],
        scappa: ["Il capo nomina il vigile comandante della polizia del villaggio. {A} resta a piedi."],
        ferito: ["Il vigile multa la nonna del capo. La nonna ha il mestolo veloce e {A} è nel mezzo: bernoccolo."],
        male: ["Il vigile multa {A} per «sosta vietata sulla spiaggia»: la pena è restare finché paga. Mai."]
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
    "Detective Privato": { tag: "",
      malanno: {
        ok: ["Il detective studia il prurito di {A}, trova il colpevole, un cespuglio, e lo fa mettere in quarantena.",
          "Interrogata a lungo, la pancia di {A} confessa: è stato un mango acerbo. Il mango finisce agli arresti."],
        scappa: ["Il detective vede un'impronta sospetta, molla a metà la cura di {A} e la segue nella giungla. Sparito."],
        ferito: ["Il detective ricostruisce l'incidente del riccio con {A} come controfigura: ora i piedi bucati sono due."],
        male: ["Il detective dimostra che il raffreddore di {A} nasce dai viaggi: vietato viaggiare. Caso chiuso, si resta."]
      },
      indigeni: {
        ok: ["Sparita la torta del capo: il detective trova le briciole sulla barba del colpevole. Premio a {A}.",
          "Il capo ha perso gli occhiali: il detective gli indica la testa. Stupore generale, e pranzo offerto a {A}."],
        scappa: ["Il villaggio ha un mistero da anni, chi mangia le uova. Il detective apre il caso e molla {A}."],
        ferito: ["Il detective rifà il furto davanti al capo: {A} recita la parte del ladro, cade dal ramo e batte il gomito."],
        male: ["Il detective accusa a torto la nonna del capo: per scusarsi {A} dovrà farle la spesa per sempre."]
      } },
    "Portinaia": { tag: "",
      malanno: {
        ok: ["La portinaia sa già della scottatura di {A} dai pettegolezzi e arriva con l'aloe prima di essere chiamata.",
          "Febbre: la portinaia racconta chi litiga con chi al villaggio finché {A} suda, si distrae e guarisce."],
        scappa: ["Al villaggio ci sono quaranta capanne senza portinaia: lei prende le chiavi e {A} resta senza pettegolezzi."],
        ferito: ["La portinaia cura il mal di schiena di {A} battendo forte come sul tappeto. La schiena ora fa nuvolette."],
        male: ["La portinaia segna {A} nel registro dei residenti: senza la sua firma nessuno esce. E lei non firma."]
      },
      indigeni: {
        ok: ["Gli abitanti vengono in visita: la portinaia suggerisce tutti i nomi e {A} fa un figurone.",
          "La portinaia scopre che il capo ha i panni stesi fuori orario e tace in cambio di un cesto di frutta per {A}."],
        scappa: ["Il villaggio le affida il portone della festa: lei non si muove più di lì e a {A} chiede pure i documenti."],
        ferito: ["La portinaia spazza fuori i visitatori con la scopa, centrando il sedere di {A}: seduta impossibile."],
        male: ["La portinaia consegna al capo il modulo di residenza di {A}, già firmato da lei: ora si resta."]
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
    "Tassista": { tag: "r",
      malanno: {
        ok: ["Puntura di medusa: il tassista si mette {A} sulle spalle e corre al ruscello. «Tariffa notturna.»",
          "Mal di testa: il tassista racconta il traffico di casa finché {A} rivaluta l'isola e il dolore sparisce."],
        scappa: ["Il tassista vede una piroga senza autista, mette la mano sul remo e parte per la corsa della vita. Ciao, {A}."],
        ferito: ["Il tassista prende una buca con la carriola-ambulanza e {A} atterra male: schiena a fisarmonica."],
        male: ["Il tassista porta {A} dal guaritore per la scorciatoia: si perdono in un posto bellissimo, e lì restano."]
      },
      indigeni: {
        ok: ["Il tassista porta il capo al torneo con la carriola in due minuti netti: a {A} spetta la prima fila.",
          "A cena il tassista parla di calcio col capo e sono d'accordo su tutto. Al tavolo {A} mangia il triplo."],
        scappa: ["Gli abitanti regalano al tassista una portantina: «Libero!», grida, e parte senza caricare {A}."],
        ferito: ["Il tassista guida la carriola tra le capanne per impressionare il capo, con {A} dentro: livido sul ginocchio."],
        male: ["Nessuno paga la corsa al tassista: gira il conto a {A}, che per saldarlo dovrà zappare qui per anni."]
      } },
    "Arbitro di Calcio": { tag: "r",
      malanno: {
        ok: ["{A} ha il mal di pancia: l'arbitro fischia, mostra il rosso al cocco di troppo e il dolore esce dal campo.",
          "{A} barcolla per il sole: l'arbitro fischia il time-out, ombra obbligatoria, e si riparte in forma."],
        scappa: ["C'è una partita senza arbitro sulla spiaggia lontana: fischietto in bocca, corre via e {A} resta in panchina."],
        ferito: ["L'arbitro misura la distanza della barriera contando su {A}: nove passi e un pestone sul piede."],
        male: ["L'arbitro espelle {A} dalle partenze per simulazione di raffreddore. Ricorso respinto, si resta sull'isola."]
      },
      indigeni: {
        ok: ["Al torneo di noci il capo bara: l'arbitro non ci casca e il villaggio, ammirato, offre a {A} la cena.",
          "Lite di condominio tra due capanne: l'arbitro fischia, assegna la punizione e a {A} regalano una sedia."],
        scappa: ["Al capo serve un arbitro fisso: lui accetta al volo e saluta {A} sventolando il cartellino."],
        ferito: ["L'arbitro fischia il fuorigioco del capo proprio nell'orecchio di {A}: per giorni fa «fiii»."],
        male: ["L'arbitro fa perdere il capo, che per vendetta mette {A} a raccattare palloni in un campionato infinito."]
      } },
    "Bibliotecaria": { tag: "",
      malanno: {
        ok: ["La bibliotecaria sfoglia il manuale scampato al naufragio, trova il rimedio per le punture e {A} guarisce.",
          "Febbre: la bibliotecaria sussurra un romanzo, zittisce la giungla intera e {A} dorme fino a guarire."],
        scappa: ["La bibliotecaria trova una grotta di vecchi registri di marinai e ci entra «per un capitolo». Addio, {A}."],
        ferito: ["La bibliotecaria zittisce i lamenti di {A} con un dito sulle labbra così deciso che resta il livido."],
        male: ["La bibliotecaria presta a {A} un libro da finire prima di partire. Il libro non finisce mai. ¦ Multe salate."]
      },
      indigeni: {
        ok: ["Il capo ha perso la ricetta della festa: la bibliotecaria la ricorda per filo e per segno. Bis per {A}.",
          "La bibliotecaria legge una fiaba ai bambini del villaggio, tutti zitti. Le mamme portano a {A} la torta."],
        scappa: ["Il villaggio le offre la prima biblioteca di foglie: lei si mette gli occhiali e di {A} si scorda."],
        ferito: ["La bibliotecaria fa catalogare a {A} le conchiglie del capo per materia: schiena curva a punto interrogativo."],
        male: ["La bibliotecaria iscrive {A} come unico aiuto per l'archivio del villaggio, che ha tre secoli di arretrato."]
      } },
    "Attore di Telenovele": { tag: "",
      malanno: {
        ok: ["L'attore recita «non lasciarmi, amore mio» davanti al mal di pancia di {A}, che dal ridere guarisce subito.",
          "Puntura sul naso: l'attore stende l'aloe con sospiri da ultima puntata, e il naso di {A} torna perfetto."],
        scappa: ["Gli abitanti piangono per una sua scena: l'attore va a recitarne un'altra e pianta {A} a metà febbre."],
        ferito: ["L'attore prova su {A} uno schiaffo finto per scacciare la febbre. Gli scappa vero: guancia rossa."],
        male: ["L'attore dice a {A}: «Se parti, mi spezzi il cuore.» Sa piangere a comando: si resta, e si resta ancora."]
      },
      indigeni: {
        ok: ["Gli abitanti portano il conto di un cocco: l'attore sviene con tale arte che lo cancellano. {A} applaude.",
          "La figlia del capo conosce tutte le sue puntate: per un autografo a {A} regalano una cena di tre portate."],
        scappa: ["Una telenovela da 600 puntate girata al villaggio: l'attore firma e a {A} tocca fare il pubblico."],
        ferito: ["L'attore mostra al capo un duello di bastoncini contro {A}: un colpo vero finisce dritto nell'ombelico."],
        male: ["L'attore annuncia che {A} sposa l'isola, come nell'ultima puntata. Il capo ci crede: si resta."]
      } },
    "Avvocata": { tag: "",
      malanno: {
        ok: ["L'avvocata scrive su foglie una diffida alla scottatura di {A}. In 24 ore il rosso si arrende.",
          "L'avvocata fa causa al cocco che ha colpito {A}: l'udienza è così lunga che il dolore passa da solo."],
        scappa: ["Al villaggio litigano per i confini: l'avvocata corre ad aprire un fascicolo e congeda {A} con un biglietto."],
        ferito: ["L'avvocata sigilla la caviglia di {A} come una prova in tribunale: benda strettissima, piede gonfio."],
        male: ["L'avvocata trova nel contratto della crociera che i malati restano a terra. {A} ha starnutito: si resta."]
      },
      indigeni: {
        ok: ["Il capo presenta il regolamento della spiaggia: l'avvocata trova un cavillo e {A} ha l'ombrellone gratis.",
          "Il capo pretende una tassa: l'avvocata discute fino a sfinirlo e lui, per farla smettere, sfama {A}."],
        scappa: ["Il villaggio le affida il tribunale sotto il fico: l'avvocata si fa la toga con una tenda e molla {A}."],
        ferito: ["L'avvocata mostra al capo cos'è un danno, pizzicando il braccio di {A}. Il livido è la prova A."],
        male: ["L'avvocata firma col capo un contratto: {A} resta qui a vita. Neanche lei trova il cavillo per annullarlo."]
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
    "Postino": { tag: "",
      malanno: {
        ok: ["Febbre: il postino legge a {A} le cartoline mai consegnate, con le voci, finché il sonno fa il resto.",
          "Spine di riccio nel piede: il postino ha pazienza da raccomandata e toglie le spine a {A} in ordine di numero."],
        scappa: ["Il postino vede una cassetta delle lettere in cima alla collina, saluta il mal di testa di {A} e parte."],
        ferito: ["Per la scottatura il postino incolla su {A} francobolli umidi: a toglierli viene via il pelo."],
        male: ["Il postino sigilla {A} in quarantena per la tosse con la ceralacca: «Destinatario: restare qui»."]
      },
      indigeni: {
        ok: ["Il postino consegna al capo una cartolina rimasta in borsa per caso: commozione, e {A} siede a tavola.",
          "Il postino organizza il primo giro di lettere tra le capanne: le risposte arrivano con dolci per {A}."],
        scappa: ["Gli abitanti non hanno mai avuto un postino. Lui indossa il berretto e parte per il giro, senza {A}."],
        ferito: ["Il postino insegna al capo a timbrare i pacchi usando la mano di {A}: l'inchiostro di seppia brucia."],
        male: ["Il postino affida la richiesta di rientro di {A} al piccione del capo, che si addormenta e non parte mai."]
      } },
    "Giornalista di Cronaca": { tag: "",
      malanno: {
        ok: ["Mal di pancia: il giornalista interroga {A} su ogni boccone, scopre il cocco colpevole e il dolore passa.",
          "Testa che bolle: il giornalista sventola {A} col taccuino, raccontando tutti i pettegolezzi, finché passa."],
        scappa: ["Il giornalista sente di un vulcano che fa anelli di fumo e lascia {A} con la febbre per lo scoop."],
        ferito: ["Il giornalista fotografa la scottatura di {A} da vicino col flash: un occhio resta abbagliato."],
        male: ["Il giornalista scrive che il raffreddore di {A} è contagiosissimo. La voce gira e le barche girano al largo."]
      },
      indigeni: {
        ok: ["Il giornalista fonda la Gazzetta del villaggio con il capo in prima pagina: a {A} va la prima copia e la cena.",
          "Il giornalista intervista la nonna sulla sua ricetta segreta: per ringraziare, lei cucina anche per {A}."],
        scappa: ["Il capo gli offre la direzione del notiziario sulle foglie di palma. Il giornalista accetta e molla {A}."],
        ferito: ["Il giornalista chiede al capo di rifare la danza per la foto: nel rifarla pesta il piede di {A}."],
        male: ["Il giornalista pubblica che il capo russa. Il capo chiude il porto, con {A} e il giornalista dentro."]
      } },
    "Giocatrice di Scacchi": { tag: "",
      malanno: {
        ok: ["La scacchista disegna una scacchiera nella sabbia: {A} ci pensa tanto che il mal di testa sparisce.",
          "Febbre alta: la scacchista calcola otto mosse avanti, ordina acqua e ombra al momento giusto e {A} guarisce."],
        scappa: ["Nel bel mezzo del mal di pancia di {A} la scacchista sente di un campione al villaggio e va a sfidarlo."],
        ferito: ["La scacchista fa stare {A} immobile a fare la pedina contro la scottatura: torcicollo da pedone."],
        male: ["Per il raffreddore la scacchista vieta a {A} di muoversi prima della sua prossima mossa. Ci pensa da anni."]
      },
      indigeni: {
        ok: ["Il capo gioca con i sassi: la scacchista perde apposta d'un soffio e lui, felice, offre il pranzo a {A}.",
          "La scacchista batte il campione del villaggio: il premio è un'amaca nuova, che regala a {A}."],
        scappa: ["Il capo ha una partita aperta da dodici anni: la scacchista si siede a finirla e si scorda di {A}."],
        ferito: ["La scacchista usa {A} come cavallo nella partita gigante del capo: un salto e la caviglia fa crac."],
        male: ["La scacchista si gioca a scacchi col capo il biglietto di ritorno di {A}. E perde in quattro mosse."]
      } },
    "Violinista": { tag: "r",
      malanno: {
        ok: ["Per la febbre: il violinista suona una ninna nanna piano piano, {A} dorme dieci ore e si sveglia senza febbre.",
          "Mal di pancia: il violinista suona un valzer lento che calma la pancia di {A} meglio di una borsa calda."],
        scappa: ["Il violinista sente tamburi in lontananza, cerca il resto dell'orchestra e lascia {A} col mal di testa."],
        ferito: ["Il violinista suona per il mal di testa di {A} un pezzo acutissimo: ora fischiano anche le orecchie."],
        male: ["Il violinista vuole che {A} ascolti tutto il concerto per guarire dalla scottatura. Dura da anni: si resta."]
      },
      indigeni: {
        ok: ["Il violinista accompagna il ballo del villaggio fino all'alba: a {A} offrono il posto e il pesce migliore.",
          "La nonna si commuove al suono del violino, abbraccia {A} e porta una teglia intera di dolci."],
        scappa: ["Il capo gli offre il posto di musicista di corte con tanto di cuscino. Il violinista lascia {A} in piedi."],
        ferito: ["Il violinista fa volare l'archetto in mezzo alla festa del capo: finisce dritto sulla fronte di {A}."],
        male: ["Il violinista dà un la così acuto che la zattera di {A} si scolla e va a fondo. Altro legno non ce n'è."]
      } },
    "Gelataio": { tag: "",
      malanno: {
        ok: ["Febbre: il gelataio raffredda latte di cocco nel ruscello, prepara una coppetta e {A} guarisce.",
          "Mal di gola: il gelataio fa un ghiacciolo di mango col suo bastoncino e la gola di {A} ringrazia."],
        scappa: ["Mentre {A} ha il colpo di sole, il gelataio spinge il carretto verso i turisti della spiaggia opposta."],
        ferito: ["Il gelataio cura la scottatura di {A} con sorbetto su tutta la schiena: ora arrivano le formiche."],
        male: ["Il gelataio cura il mal di testa di {A} con un gelato al giorno. Così buono che di partire non parla più."]
      },
      indigeni: {
        ok: ["Il capo non ha mai provato il gelato: una coppa di cocco e nomina {A} assaggiatore ufficiale.",
          "Gli abitanti organizzano una sagra: il gelataio fa file di coni e {A} mangia gratis tutta la sera."],
        scappa: ["Il villaggio gli presta una grotta ghiacciata per la bottega. Il gelataio ci resta e scorda {A}."],
        ferito: ["Il gelataio fa assaggiare a {A} il gusto peperoncino prima del capo: lingua in fiamme."],
        male: ["Il gelataio, per fare il sorbetto al capo, usa la vela di {A} come colino. Senza vela si resta."]
      } },
    "Maestro di Yoga": { tag: "",
      malanno: {
        ok: ["Mal di schiena: il maestro di yoga fa fare il gatto a {A} sulla sabbia e la schiena si sblocca con un clac.",
          "Mal di testa: il maestro di yoga fa respirare {A} col ritmo delle onde, e dopo venti minuti è sparito."],
        scappa: ["Il maestro di yoga va in cima al monte a cercare l'equilibrio e lascia {A} a tremare con la febbre."],
        ferito: ["Per il mal di pancia il maestro mette {A} a testa in giù: la pancia passa, il collo no."],
        male: ["Per la scottatura il maestro insegna a {A} a vivere qui e ora. Lezione riuscita: di casa non parla più."]
      },
      indigeni: {
        ok: ["Il capo è teso per il bilancio delle noci di cocco: una lezione di respiro e invita {A} a cena.",
          "Il maestro di yoga fa fare il saluto al sole a tutto il villaggio: a {A} regalano una stuoia e la frutta."],
        scappa: ["Gli abitanti stanno su un piede da sempre. Il maestro vuole imparare, resta lì e saluta {A}."],
        ferito: ["Il maestro annoda {A} per mostrare al capo la posa del polpo: un'ora per sciogliere le gambe."],
        male: ["Il maestro convince il capo e {A} che la fretta fa male: si siedono ad aspettare la calma. Sono ancora lì."]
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
    "Guardarobiera": { tag: "",
      malanno: {
        ok: ["Febbre coi brividi: la guardarobiera copre {A} con un cappottone rimasto in deposito, e la febbre suda via.",
          "Scottatura: la guardarobiera bagna la sua sciarpa di seta, la posa sulle spalle di {A} e il bruciore passa."],
        scappa: ["La guardarobiera trova al villaggio un armadio vuoto, lascia il ghiaccio di {A} e va a riempirlo."],
        ferito: ["La guardarobiera fascia la pancia dolorante di {A} stretta come un corsetto: ora non si respira."],
        male: ["Per il raffreddore di {A} la guardarobiera ritira i vestiti e perde il numerino. In mutande non ci si imbarca."]
      },
      indigeni: {
        ok: ["Il capo ha mille mantelli e nessun ordine: la guardarobiera li appende per colore e {A} cena con lui.",
          "Gli abitanti fanno una sfilata: la guardarobiera veste tutti di foglie, e {A} applaude in prima fila."],
        scappa: ["Il villaggio le dà una capanna piena di costumi. La guardarobiera entra, chiude, e {A} resta fuori."],
        ferito: ["La guardarobiera infila a {A} il costume da festa del capo, stretto e di paglia: prurito dappertutto."],
        male: ["La guardarobiera perde il copricapo del capo. Finché non salta fuori, {A} resta a fare da pegno."]
      } },
    "Pittrice di Paesaggi": { tag: "",
      malanno: {
        ok: ["Febbre: la pittrice dipinge per {A} una nevicata sulla roccia. Sembra così fresca che la febbre scende.",
          "Testa che martella: la pittrice mette {A} in posa a occhi chiusi all'ombra. Un'ora ferma e passa."],
        scappa: ["La pittrice vede un tramonto perfetto oltre il promontorio e lo insegue, mollando {A} col mal di pancia."],
        ferito: ["La pittrice colora la scottatura di {A} con bacche viola: bello, ma ora prude tutto."],
        male: ["La pittrice vuole finire il ritratto del naso raffreddato di {A}: cambia colore ogni ora. Non si parte mai."]
      },
      indigeni: {
        ok: ["La pittrice fa il ritratto al capo più bello di com'è: lui, commosso, invita {A} al banchetto.",
          "La pittrice decora le capanne con bacche e argilla: il villaggio ringrazia {A} con ceste di frutta."],
        scappa: ["Gli abitanti le offrono una parete lunga un chilometro. La pittrice si arrampica e dimentica {A}."],
        ferito: ["La pittrice usa {A} come tavolozza per il ritratto del capo: tintura che pizzica fino al gomito."],
        male: ["La pittrice ha finito il rosso: per il ritratto del capo spreme i razzi di soccorso di {A}. Addio aiuti."]
      } },
    "Clown": { tag: "r",
      malanno: {
        ok: ["Mal di pancia: il clown scivola sulla buccia di banana così bene che {A}, ridendo, scorda il dolore.",
          "Raffreddore: il clown porta un fazzoletto lungo venti metri e tra una risata e l'altra {A} guarisce."],
        scappa: ["Il clown sente ridere i bambini del villaggio e corre da loro. {A} resta col termometro in bocca."],
        ferito: ["Il clown spruzza acqua dal fiore per la febbre di {A}: acqua di mare dritta negli occhi."],
        male: ["Per la tosse il clown dà a {A} il naso rosso finto. Si incastra: con quello in faccia nessuno prende a bordo."]
      },
      indigeni: {
        ok: ["Il capo non ride da anni: il clown cade nel secchio, il capo scoppia a ridere e {A} mangia alla sua tavola.",
          "Il clown fa animali con le foglie di palma per i bambini: le mamme portano a {A} frittelle e succo."],
        scappa: ["Il villaggio ha un circo senza pagliaccio. Il clown si trucca e saluta {A} con la trombetta."],
        ferito: ["Il clown fa lo scherzo della sedia a {A} davanti al capo: tutti ridono, il fondoschiena no."],
        male: ["Il clown fa la torta in faccia al capo. Il capo resta serio e mette {A} a pelare noci di cocco fino a Natale."]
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
    "Bigliettaia del Cinema": { tag: "",
      malanno: {
        ok: ["Febbre: la bigliettaia racconta a {A} un film scena per scena finché arriva il sonno, e la febbre va via.",
          "Pancia sottosopra: la bigliettaia offre i suoi ultimi popcorn, leggeri come aria, e {A} si rimette."],
        scappa: ["La bigliettaia sente che al villaggio fanno le ombre cinesi e va a vendere i biglietti, senza {A}."],
        ferito: ["La bigliettaia timbra la scottatura di {A} come un biglietto: un male da urlo e resta il segno."],
        male: ["La bigliettaia cura il raffreddore di {A} e intanto vende il suo posto sul traghetto al capo. Esaurito."]
      },
      indigeni: {
        ok: ["La bigliettaia mette in fila il villaggio per lo spettacolo del fuoco: nessuno spinge, e {A} ha il palco.",
          "La bigliettaia regala al capo il suo ultimo biglietto: lui lo incornicia e {A} mangia al posto d'onore."],
        scappa: ["Il capo le affida la cassa della festa, con conchiglie vere. La bigliettaia si chiude dentro e addio {A}."],
        ferito: ["La bigliettaia fa fare a {A} la maschera in sala nel buio: inciampa nella nonna e cade sul naso."],
        male: ["La bigliettaia chiede al capo il biglietto. Lui, offeso, mette {A} in lista d'attesa a oltranza."]
      } },
    "Addestratrice di Cani": { tag: "",
      malanno: {
        ok: ["Per il mal di testa: l'addestratrice dice «A cuccia!» con voce ferma, {A} obbedisce, dorme e si sveglia bene.",
          "Spine nel piede: l'addestratrice sventola un biscotto, {A} si incanta e le spine escono una dopo l'altra."],
        scappa: ["L'addestratrice sente abbaiare oltre la collina, lascia {A} col mal di pancia e va ad addestrare quel cane."],
        ferito: ["L'addestratrice fa fare a {A} il «rotola!» per la scottatura: sulla sabbia rovente, peggio di prima."],
        male: ["L'addestratrice ordina a {A} «Resta!» per la febbre e poi si dimentica di dire «vai»."]
      },
      indigeni: {
        ok: ["Il cagnolino del capo ruba i sandali a tutti: l'addestratrice lo fa sedere e {A} è ospite a cena.",
          "L'addestratrice fa dare la zampa a una capretta per il capo: applausi, e a {A} tocca il dolce."],
        scappa: ["Il villaggio ha quaranta cani e nessuno che obbedisca. L'addestratrice resta lì e saluta {A}."],
        ferito: ["L'addestratrice fa vedere al capo il salto nel cerchio usando {A}: atterraggio di pancia."],
        male: ["L'addestratrice insegna al pappagallo del capo a dire «{A} resta!». Il capo lo prende per un ordine."]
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
    "Organizzatrice di Matrimoni": { tag: "",
      malanno: {
        ok: ["Pancia in subbuglio: l'organizzatrice impone a {A} menù leggero e riposo, con gli orari. Funziona.",
          "Febbre: l'organizzatrice monta un baldacchino di veli bianchi e fa portare acqua fresca: {A} guarisce."],
        scappa: ["L'organizzatrice sente che due indigeni si sposano, lascia la borsa del ghiaccio di {A} e corre lì."],
        ferito: ["L'organizzatrice posa il bouquet sulla testa di {A} contro il mal di testa: un'ape esce e punge."],
        male: ["L'organizzatrice fissa la festa per la guarigione di {A} fra tre anni. Prima non si può partire."]
      },
      indigeni: {
        ok: ["La festa del capo è un caos: l'organizzatrice distribuisce i posti e a {A} spetta quello accanto al dolce.",
          "L'organizzatrice allestisce un banchetto sulla spiaggia: il villaggio ringrazia {A} con la prima fetta."],
        scappa: ["Il villaggio ha quindici coppie da sposare. L'organizzatrice apre l'agenda e non ha più tempo per {A}."],
        ferito: ["L'organizzatrice lancia il riso di prova su {A} davanti al capo: un chicco nell'occhio."],
        male: ["L'organizzatrice promette al capo le nozze di {A} con sua nipote. Fiori, inviti: di partire non si parla."]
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
    "Il Critico Gastronomico": { tag: "",
      malanno: {
        ok: ["Il critico annusa il rimedio di {A} e dice «scarso». Ne fa uno migliore, col limone: funziona.",
          "Il critico descrive con tale precisione un'insalata fresca che {A} si sente rinfrescare e guarisce."],
        scappa: ["Il critico assaggia il piatto della nonna del villaggio, piange e le dà tre cappelli. Resta lì, ciao {A}."],
        ferito: ["Il critico serve a {A} «la medicina» flambé: ora la febbre è passata, le sopracciglia pure."],
        male: ["Il critico scrive: «Isola: cinque stelle, vietato partire». {A} si fida e disfa la valigia."]
      },
      indigeni: {
        ok: ["Il critico loda la zuppa del capo con parole difficili: il capo arrossisce e offre a {A} l'amaca.",
          "Il critico dà nove alla torta della nonna: per la gioia la nonna ne inforna un'altra, per {A}."],
        scappa: ["Il villaggio lo vuole giudice del festival dei fritti. Il critico accetta. Addio {A}."],
        ferito: ["Il critico dà alla nonna del capo un sei meno. Il mestolo vola e {A} è sulla traiettoria."],
        male: ["Il critico giudica il capo «migliorabile». Per punizione {A} cucina per il villaggio a vita."]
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
    "Il Poeta in Cerca d'Ispirazione": { tag: "",
      malanno: {
        ok: ["Il poeta compone un'ode al piede di {A}. Il riccio, commosso, se ne va da solo.",
          "Il poeta legge a {A} versi così lunghi che la febbre si addormenta al terzo canto e non si sveglia."],
        scappa: ["Il poeta trova finalmente l'ispirazione in una grotta e non esce. A {A} manda un sonetto."],
        ferito: ["Il poeta mette una corona di alloro sulla testa di {A} per tirarlo su: era ortica."],
        male: ["Il poeta scrive «{A} e l'isola sono una cosa sola». È così bella che nessuno osa smentirla."]
      },
      indigeni: {
        ok: ["Il poeta dedica una poesia alla nonna del capo: lei arrossisce e {A} riceve la torta.",
          "Gara di rime col nonno del villaggio: il poeta vince con «cocco/sciocco». A {A} va il premio."],
        scappa: ["Il villaggio lo proclama poeta di corte, con stuoia e frutta. Il poeta dimentica {A}."],
        ferito: ["Il poeta declama al capo con grandi gesti e al verso «O mare!» molla una manata sulla fronte di {A}."],
        male: ["Il poeta annuncia in rima che {A} resta per amore dell'isola. In rima non si discute."]
      } },
    "Il Rappresentante di Aspirapolvere": { tag: "r",
      malanno: {
        ok: ["Il rappresentante aspira col tubo a manovella la sabbia da orecchie e ascelle di {A}: rinascita.",
          "Il rappresentante parla dei filtri per un'ora: {A} si addormenta e il mal di testa non lo sveglia più."],
        scappa: ["Il rappresentante vede il villaggio pieno di tappeti. Clienti! Saluta {A} con il catalogo."],
        ferito: ["Il rappresentante prova il beccuccio sul naso chiuso di {A}. Naso stappato, ma viola."],
        male: ["Il rappresentante fa firmare a {A} rate da pagare sull'isola: trent'anni di rate, trent'anni di isola."]
      },
      indigeni: {
        ok: ["Il rappresentante pulisce la capanna del capo col tubo a manovella: il capo invita {A} a cena.",
          "La nonna del villaggio trattiene il rappresentante a caffè: compra zero e regala a {A} due torte."],
        scappa: ["Il capo ordina cento aspirapolvere senza corrente e il rappresentante parte a prenderli. Addio a {A}."],
        ferito: ["Il rappresentante lascia il tubo a terra e {A} ci inciampa davanti a tutti: ginocchio a mappa."],
        male: ["Il rappresentante lascia {A} in pegno al capo finché non arriva il modello nuovo. Non arriva."]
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
    "Il Manichino della Boutique": { tag: "",
      malanno: {
        ok: ["{A} ha il colpo di sole: il manichino, con il cappello largo, fa da ombrellone finché tutto passa.",
          "Febbre: la sciarpa del manichino, passata nel torrente, va sulla fronte di {A}. Temperatura giù."],
        scappa: ["La marea arriva mentre {A} dorme: il manichino va al largo a braccia tese, come per salutare."],
        ferito: ["{A} cerca conforto appoggiandosi al manichino con il mal di schiena: cadono insieme, e uno è di plastica."],
        male: ["{A} ha la febbre e chiede al manichino se restare: chi tace acconsente. La nave riparte a vuoto."]
      },
      indigeni: {
        ok: ["{A} presenta il manichino al capo come ministro della moda: il capo si inchina e offre il pranzo.",
          "Sfilata al villaggio: il manichino in prendisole conquista il comitato feste e a {A} arriva una coperta."],
        scappa: ["La sarta del villaggio vuole il manichino per i vestiti da sposa: {A} lo cede, e lui non protesta."],
        ferito: ["{A} fa ballare il manichino per il capo: una giravolta di troppo e la mano di plastica centra il naso."],
        male: ["Il manichino piace tanto che il capo apre una sartoria: {A} fa gli orli a tutta l'isola, per sempre."]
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
    "Il Robot Aspirapolvere": { tag: "",
      malanno: {
        ok: ["{A} ha il raffreddore: il robot, con le ultime tacche di batteria, aspira i pollini intorno e tutto passa.",
          "Febbre: {A} si fa vento con il robot acceso a testa in giù. La ventolina gira quanto basta."],
        scappa: ["Il robot si ricarica al sole, parte dritto nella giungla e a {A} non resta che la spazzolina."],
        ferito: ["{A} barcolla per il sole e il robot riparte proprio tra i piedi: scivolata e ginocchio sbucciato."],
        male: ["Il robot gira in cerchio attorno al letto di foglie di {A} e non smette più: tanta tenerezza che si resta."]
      },
      indigeni: {
        ok: ["Gli abitanti vedono il robot spazzare la piazza da solo: standing ovation e banchetto per {A}.",
          "Il tappeto del capo è pieno di sabbia: il robot gira dieci minuti, lo pulisce e {A} fa un figurone."],
        scappa: ["Il capo lo adotta come animale domestico, con cuccia di foglie. Il robot si ferma lì e saluta {A} con un bip."],
        ferito: ["{A} fa salire un bambino del capo sul robot per la sfilata e, correndo dietro, sbatte sulla palma."],
        male: ["Il robot risucchia la collana di perline del capo e non la molla. Finché non esce, {A} non parte."]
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
    "Lo Sposo in Fuga": { tag: "",
      malanno: {
        ok: ["Febbre alta: lo sposo racconta le nozze mancate, piange nel secchio e usa l'acqua per gli impacchi a {A}.",
          "Riccio nel piede: lo sposo fa della cravatta una fascia e prende {A} in braccio, come una sposa."],
        scappa: ["Lo sposo vede sbarcare in canoa la sposa furiosa, molla {A} e si butta nella giungla col frac."],
        ferito: ["Lo sposo, agitato, stringe la mano di {A} con la puntura di vespa: ora è gonfia il doppio."],
        male: ["Lo sposo convince {A} che partire è un impegno, e dagli impegni si scappa. La nave riparte vuota."]
      },
      indigeni: {
        ok: ["Matrimonio al villaggio: lo sposo scappa al primo confetto e a {A} toccano tre fette di torta.",
          "Lo sposo regala al capo la fede rimasta in tasca. Il capo, commosso, regala a {A} la capanna col letto."],
        scappa: ["La figlia del capo gli sorride: lo sposo, stavolta, non scappa. Saluta {A} dall'altare di palme."],
        ferito: ["Lo sposo, in fuga dalla zia del villaggio, travolge {A} col vassoio: ginocchio gonfio."],
        male: ["Lo sposo scappa dalle nozze con la nipote del capo: a sposarsi sarà {A}, e la luna di miele è qui."]
      } },
    "Il Pinguino di Peluche": { tag: "",
      malanno: {
        ok: ["Febbre: il pinguino, passato nel torrente, diventa un grosso impacco per la fronte di {A}. Guarigione.",
          "Mal di pancia: {A} abbraccia il pinguino sullo stomaco, si addormenta e al risveglio è tutto passato."],
        scappa: ["Il mare porta via il pinguino mentre {A} dorme: galleggia felice verso il suo polo immaginario."],
        ferito: ["{A} usa il pinguino per schiacciare la zanzara sulla fronte e si tira un ceffone pieno di sabbia."],
        male: ["{A} con il colpo di sole giura al pinguino di non lasciarlo mai. Al pinguino l'isola piace: si resta."]
      },
      indigeni: {
        ok: ["Gli abitanti non hanno mai visto un pinguino: per una carezza offrono a {A} la cena più ricca.",
          "La bimba del capo si innamora del peluche: {A} lo presta un'ora e torna a casa con un cesto di dolci."],
        scappa: ["Il villaggio mette il pinguino sull'altalena della piazza, a portafortuna. {A} non ha cuore di riprenderlo."],
        ferito: ["{A} difende il pinguino da un cane del villaggio che vuole portarselo via: tiro alla fune e spalla a pezzi."],
        male: ["La figlia del capo invita il pinguino al tè ogni giovedì, e {A} l'accompagna: impegni fissi, niente nave."]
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
    "Il Riccio": { tag: "",
      malanno: {
        ok: ["Mal di schiena: il riccio si arrotola sulla schiena di {A} e fa l'agopuntura più gentile del mondo.",
          "Vescica al piede: il riccio la punzecchia piano con un aculeo, esce l'acqua e {A} torna a camminare."],
        scappa: ["Mentre {A} ha la febbre, il riccio si arrotola a palla, rotola giù dalla collina e non torna."],
        ferito: ["Per consolare {A} dal mal di testa, il riccio si accoccola sulla sua pancia: punture ovunque."],
        male: ["Per il raffreddore {A} fa un pisolino e il riccio va in letargo sul piede. Nessuno osa muoversi per mesi."]
      },
      indigeni: {
        ok: ["Il riccio raccoglie sulle spine le bacche cadute del capo e gliele riporta: a {A} offrono la cena.",
          "La nonna ha perso il puntaspilli: il riccio fa il sostituto, lei cuce felice e {A} riceve un dolce."],
        scappa: ["La nonna gli prepara una cuccia di foglie con il latte. Il riccio sceglie lei e ignora {A}."],
        ferito: ["Il capo vuole vedere il riccio da vicino: {A} glielo porge a mani aperte e si punge tutte le dita."],
        male: ["Il riccio si piazza sul cuscino del capo, che ci si siede. Paga {A}: un anno a sbucciare noci di cocco."]
      } },
    "Il Collezionista di Francobolli": { tag: "",
      malanno: {
        ok: ["Mal di testa: il collezionista mostra a {A} i francobolli uno per uno. In dieci minuti dorme, e passa.",
          "Scheggia nel dito: il collezionista la sfila con la sua pinzetta da francobolli, a {A} non fa male."],
        scappa: ["Il collezionista vede una busta portata dal mare e lascia il mal di pancia di {A} per inseguirla."],
        ferito: ["Il collezionista copre la scottatura di {A} di francobolli, poi li strappa uno a uno: che bruciore."],
        male: ["Il collezionista incolla sulla fronte di {A} un francobollo «da spedire tra cent'anni» per il raffreddore."]
      },
      indigeni: {
        ok: ["Il capo mostra un francobollo antico: il collezionista quasi sviene, il capo ride e offre a {A} lo stufato.",
          "Il collezionista fa il timbro su foglia per il villaggio: nasce la posta, e {A} incassa un cesto."],
        scappa: ["Il capo apre un baule di vecchie lettere: il collezionista ci si tuffa e non esce più. {A} rinuncia."],
        ferito: ["Il collezionista fa leccare a {A} la colla di resina per il francobollo del capo: lingua incollata."],
        male: ["Il collezionista stacca il francobollo dal permesso di partenza di {A}. Senza bollo, il capo non lo accetta."]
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
    "Il Polpo": { tag: "",
      malanno: {
        ok: ["Mal di schiena: il polpo massaggia {A} con otto braccia insieme e la schiena torna morbida.",
          "Colpo di sole: il polpo si stende bagnato sulla fronte di {A} come un impacco fresco. Guarigione completa."],
        scappa: ["Durante il mal di pancia di {A} il polpo vede un'onda amica, si sfila dal secchio e torna in mare."],
        ferito: ["Il polpo cura la scottatura di {A} con le ventose: ora la schiena è piena di cerchietti."],
        male: ["Il polpo si attacca alle caviglie di {A} con la febbre e non molla. Con il polpo addosso nessuno imbarca."]
      },
      indigeni: {
        ok: ["Il polpo suona otto tamburi alla festa del villaggio: il capo, entusiasta, invita {A} al banchetto.",
          "Il polpo sbuccia frutta per tutta la famiglia del capo in un attimo: a {A} va la prima coppa."],
        scappa: ["Il capo ha una piscina di scoglio tutta per il polpo. Il polpo ci scivola dentro e ignora {A}."],
        ferito: ["Il polpo saluta il capo spruzzando inchiostro, ma centra la faccia di {A}: gli occhi bruciano."],
        male: ["Il polpo si attacca alla barba del capo e non molla. Finché non si stacca, {A} non ha il permesso di partire."]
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
    "L'Ex Vicino di Casa": { tag: "",
      malanno: {
        ok: ["Mal di pancia: l'ex vicino di casa porta il brodo «avanzato» e, per la prima volta, {A} ringrazia.",
          "Febbre: l'ex vicino bussa sul tronco per tre ore finché {A} suda dalla rabbia. La febbre se ne va."],
        scappa: ["L'ex vicino trova al villaggio nuovi vicini da spiare e lascia {A} col colpo di sole."],
        ferito: ["L'ex vicino scuote la sua tovaglia sulla scottatura di {A}: briciole di sabbia ovunque."],
        male: ["L'ex vicino convoca l'assemblea sul raffreddore di {A}: nessuno parte prima del voto, rinviato ogni volta."]
      },
      indigeni: {
        ok: ["L'ex vicino sa lamentarsi di tutto: il capo lo trova istruttivo e invita a cena anche {A}.",
          "L'ex vicino insegna al villaggio a dividere i rifiuti: ne sono già maestri, ridono e sfamano pure {A}."],
        scappa: ["Gli abitanti cercano un amministratore di condominio. L'ex vicino accetta e saluta {A} dal balcone."],
        ferito: ["L'ex vicino si lamenta col capo del rumore mentre tiene {A} per un braccio: lo stringe troppo."],
        male: ["L'ex vicino denuncia al capo {A} per i panni stesi. Il capo apre un processo che non finisce mai."]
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
    "Il Pavone": { tag: "r",
      malanno: {
        ok: ["Colpo di sole: il pavone apre la coda sopra {A}, ombra e ventaglio insieme. La testa si schiarisce.",
          "Testa che martella: il pavone si mette in posa, muto e immobile. A forza di guardarlo, {A} sta meglio."],
        scappa: ["Mentre {A} ha la febbre, il pavone si specchia in una pozza, poi in un'altra, e non torna più."],
        ferito: ["Il pavone consola {A} per il mal di pancia con un urlo da pavone nell'orecchio: timpano suonato."],
        male: ["Il pavone si piazza sul petto di {A}, che ha il raffreddore, e pretende un pubblico. La nave intanto va."]
      },
      indigeni: {
        ok: ["Il pavone apre la coda davanti al capo, che resta senza fiato e offre a {A} il pranzo del giorno di festa.",
          "Il pavone perde tre piume: il villaggio ci fa un copricapo per il capo e {A} riceve un cesto."],
        scappa: ["Il capo gli dà un palco con specchio. Il pavone fa la ruota e non si ricorda più di {A}."],
        ferito: ["Il pavone becca la collana del capo, che {A} indossa in quel momento: beccata sul collo."],
        male: ["Il pavone strappa il mantello del capo per vanità. {A} deve ricucirlo a punti minuscoli: ci vogliono anni."]
      } },
    "L'Assicuratore": { tag: "",
      malanno: {
        ok: ["Febbre: l'assicuratore legge a {A} tutta la polizza, riga per riga. Sonno profondo e febbre sparita.",
          "Spine di riccio: l'assicuratore apre la pratica «piede di {A}» e le sfila una per una con la penna."],
        scappa: ["L'assicuratore scopre capanne senza polizza e lascia il mal di pancia di {A} per andare a venderle."],
        ferito: ["L'assicuratore fa firmare a {A}, per la scottatura, venti fogli su foglie taglienti: dita affettate."],
        male: ["L'assicuratore avvisa che il raffreddore è coperto solo sull'isola. {A} legge la polizza e non parte più."]
      },
      indigeni: {
        ok: ["L'assicuratore assicura la canoa del capo contro i pellicani: per ringraziare, il capo porta a {A} il pesce.",
          "Il capo compra una polizza contro la noia: l'assicuratore la paga in barzellette e {A} si gode la festa."],
        scappa: ["Il villaggio ha cento capanne di paglia. L'assicuratore vede cento polizze e saluta {A} di corsa."],
        ferito: ["L'assicuratore fa provare al capo la «caduta assicurata» usando {A}: gomito sbucciato, non coperto."],
        male: ["L'assicuratore promette al capo un aiutante in caso di pioggia. Piove: l'aiutante è {A}, a tempo pieno."]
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
    "Il Ventriloquo": { tag: "",
      malanno: {
        ok: ["Mal di pancia: il ventriloquo fa parlare la pancia di {A} in falsetto. Ridendo si scorda del dolore.",
          "Febbre: il ventriloquo fa dire al cocco «guarisci!» con voce di dottore, {A} ride, dorme e sta bene."],
        scappa: ["Il ventriloquo sente che i pappagalli parlano davvero e lascia il mal di testa di {A} per studiarli."],
        ferito: ["Il ventriloquo fa dire «dammi una pacca» alla scottatura di {A}, poi obbedisce: che bruciore."],
        male: ["Il ventriloquo imita la voce roca di {A} e dice al capitano: «Resto qui!». La barca parte."]
      },
      indigeni: {
        ok: ["Il ventriloquo fa parlare una noce di cocco: il capo ride a crepapelle e invita {A} a cena.",
          "Il ventriloquo dà la voce al totem del villaggio, che si complimenta con la cuoca: lei sfama {A}."],
        scappa: ["Il capo lo assume per far parlare il vulcano alle riunioni. Il ventriloquo va sul cratere, senza {A}."],
        ferito: ["Il ventriloquo fa dire a {A} una battuta sul naso del capo: arriva una manata sulla nuca."],
        male: ["Il ventriloquo fa dire al totem che {A} è il suo servo. Gli abitanti, devoti, lo mettono per iscritto."]
      } },
    "La Diva della Lirica": { tag: "r",
      malanno: {
        ok: ["Mal di testa: la diva promette di non fare gli acuti e sussurra un'aria a {A}. Il dolore passa.",
          "Raffreddore: la diva insegna a {A} i suoi vapori di eucalipto da camerino. Naso libero in un'ora."],
        scappa: ["La diva sente l'eco perfetto di una baia, lascia il mal di pancia di {A} e va a fare il suo concerto."],
        ferito: ["La diva prova un acuto accanto a {A} febbricitante: la noce di cocco si spacca e cade sulla testa."],
        male: ["La diva cura la scottatura di {A}, poi pretende un reggispecchio per le prove. Il contratto è senza scadenza."]
      },
      indigeni: {
        ok: ["La diva canta per il compleanno del capo: lui piange, applaude e fa sedere {A} al posto d'onore.",
          "La diva fa un acuto e i cocchi piovono giù dalle palme: il villaggio ringrazia e sfama {A}."],
        scappa: ["Il capo le costruisce un teatro di bambù. La diva sale sul palco e di {A} non vuole più sapere."],
        ferito: ["La diva si getta tra le braccia di {A} per il gran finale davanti al capo: schiena a terra."],
        male: ["La diva fa un acuto e rompe tutte le ciotole del capo. Per ripagare, {A} impasta argilla fino a vecchiaia."]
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
    "Lo Spaventapasseri": { tag: "",
      malanno: {
        ok: ["Colpo di sole: {A} ruba il cappello di paglia allo spaventapasseri, si ripara all'ombra e guarisce.",
          "Febbre: {A} si appoggia allo spaventapasseri, la paglia fa da materasso e al mattino è tutto passato."],
        scappa: ["Una folata porta via lo spaventapasseri mentre {A} ha il mal di pancia: vola oltre la collina."],
        ferito: ["{A} abbraccia lo spaventapasseri per consolarsi dal mal di testa: la paglia punge tutta la faccia."],
        male: ["La nave imbarca lo spaventapasseri, con la camicia più bella, scambiandolo per {A} col raffreddore."]
      },
      indigeni: {
        ok: ["Il capo ha l'orto pieno di uccelli: {A} gli presta lo spaventapasseri e la sera si mangia insieme.",
          "I bambini vestono lo spaventapasseri da capo villaggio: il capo vero ride e offre a {A} la cena."],
        scappa: ["Il capo vuole lo spaventapasseri nel suo orto: se lo porta via. {A} lo saluta con la mano dal sentiero."],
        ferito: ["Alle presentazioni col capo il palo dello spaventapasseri cede e casca dritto sul piede di {A}."],
        male: ["Il capo vede {A} immobile in mezzo all'orto e l'assume come spaventapasseri. Contratto senza scadenza."]
      } },
    "La Tifosa Sfegatata": { tag: "r",
      malanno: {
        ok: ["Con la pancia in subbuglio: la tifosa intona «Forza pancia!» con tanto di tamburo, {A} ride e il dolore molla.",
          "Febbre alta: la tifosa avvolge {A} nella sua sciarpa da stadio, cantando piano: al mattino niente febbre."],
        scappa: ["La tifosa sente che al villaggio c'è la finale di palla di cocco e corre allo stadio, addio {A}."],
        ferito: ["Scottatura guarita: la tifosa festeggia con una gran pacca sulla schiena di {A}. Di nuovo dolore."],
        male: ["La tifosa giura che nessuno parte prima della fine del campionato del villaggio. Per {A} sono otto stagioni."]
      },
      indigeni: {
        ok: ["La tifosa urla per la squadra del villaggio, che vince per la prima volta: {A} ha la cena dei campioni.",
          "La tifosa insegna la ola agli abitanti: il capo si diverte un mondo e offre a {A} il pranzo."],
        scappa: ["La squadra del villaggio le offre il posto di capotifosa a vita. Lei accetta e saluta {A} con la sciarpa."],
        ferito: ["La tifosa lancia in aria {A} dalla gioia per il gol del capo: atterraggio sull'osso sacro."],
        male: ["La tifosa fa un falò di gioia per la vittoria del villaggio e ci butta anche la zattera di {A}."]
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
    "Pedali e un'Elica": { tag: "",
      nave: {
        ok: ["{A} pedala forte e l'elica fa la schiuma: la nave vede la scia e vira per capire.",
          "L'elica gira così veloce che la nave scambia {A} per un motoscafo e suona il clacson. Segnati."],
        perde: ["L'elica si stacca, gira da sola e se ne va al largo. A {A} resta un bel paio di pedali."],
        ferito: ["{A} pedala due ore e scende con le gambe a forma di parentesi."],
        male: ["{A} monta i pedali sulla veranda per fare aria fresca: con questo ventilatore chi se ne va più?"]
      },
      fuga: {
        ok: ["Il primo giro di prova fila liscio: {A} raggiunge la boa e la saluta per la prima volta.",
          "{A} olia la catena con olio di cocco: l'elica canta e la barchetta va come un treno."],
        perde: ["La catena salta e finisce tra le alghe: i pedali ora girano a vuoto e {A} li appende alla palma."],
        ferito: ["{A} pizzica il dito nella catena: polpastrello a melanzana per una settimana."],
        male: ["Il villaggio adotta l'elica per macinare la farina: {A} pedala lì ogni mattina, con stipendio in banane."]
      },
      finale: ["La giuria di una regata vede pedalare in mare aperto, ferma la gara e riporta {A} a casa.",
        "Un regista in vacanza vede pedalare in mezzo al mare, vuole la storia e paga a {A} il volo di ritorno."] },
    "Il Postino dell'Arcipelago": { tag: "",
      nave: {
        ok: ["{A} consegna un biglietto al postino, che rema incontro alla nave e lo infila in mano al capitano.",
          "Il postino fischia per {A}: la nave si ferma, firma la raccomandata e promette di ripassare."],
        perde: ["Il postino va in pensione e regala la canoa al nipote. Niente più posta: {A} resta con la busta."],
        ferito: ["Il postino passa di corsa e lancia il pacco a {A}: era di sassi. Alluce gonfio e una ricevuta firmata."],
        male: ["Il postino offre a {A} un posto in canoa: di giro in giro impara tutte le isole e non vuole più scendere."]
      },
      fuga: {
        ok: ["Il postino timbra due volte la lettera di {A}: arriva entro la settimana. Garantito.",
          "{A} paga il francobollo con un cocco e il postino fa la fattura: la busta è partita, con ricevuta."],
        perde: ["La lettera di {A} finisce nel fondo della canoa: ora è una polpetta di carta e non si spedisce."],
        ferito: ["{A} corre dietro al postino per aggiungere un P.S. e inciampa nella radice: ginocchio a melanzana."],
        male: ["{A} legge per sbaglio le cartoline degli altri: storie così belle che resta per sapere come finiscono."]
      },
      finale: ["Il postino porta il messaggio a mamma di {A}: lei arriva in barca e grida «A tavola!». Si torna.",
        "Il postino torna con la risposta degli amici di {A}: hanno fatto la colletta e c'è la barca al molo. A casa!"] },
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
    "Traghetto del Giovedì": { tag: "",
      nave: {
        ok: ["Passa il traghetto del giovedì e {A} sventola il costume: il bigliettaio grida che la settimana dopo accosta.",
          "{A} chiede l'orario a squarciagola: dal traghetto rispondono col megafono e lanciano un volantino."],
        perde: ["Sciopero dei marinai: il traghetto del giovedì viene soppresso e {A} resta col biglietto di conchiglia."],
        ferito: ["Di corsa sul molo di sassi per prendere il traghetto, {A} inciampa e ora ha le ginocchia a pois."],
        male: ["Il traghetto passa il giovedì, ma {A} si presenta di venerdì, per abitudine, fino alla pensione."]
      },
      fuga: {
        ok: ["{A} costruisce un pontile di tronchi al punto giusto: ora il traghetto ha dove fermarsi.",
          "È giovedì: {A} conta i giorni sul tronco e si piazza sul molo all'ora esatta. Il fischio si sente già."],
        perde: ["La compagnia cambia rotta per risparmiare gasolio: del traghetto del giovedì {A} vede solo il fumo."],
        ferito: ["{A} aspetta il traghetto dall'alba sotto il sole: la fronte sfrigola come una piadina."],
        male: ["Il traghetto attracca, ma c'è la festa al villaggio: {A} dice «prendo il prossimo» ogni settimana."]
      },
      finale: ["Il giovedì giusto il traghetto accosta, il bigliettaio riconosce il costume e {A} torna a casa in cabina.",
        "Con lo sconto residenti {A} sale sul traghetto, ordina un panino gommoso e sbarca nel porto di casa."] },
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
    "Foto dal Satellite": { tag: "",
      nave: {
        ok: ["Mentre la nave passa, il satellite scatta: {A} è al centro con le braccia a V e la foto arriva ai soccorsi.",
          "{A} scrive con gli asciugamani un messaggio enorme per il satellite: lo legge anche l'ufficiale di bordo."],
        perde: ["Il satellite cambia orbita per inquadrare un matrimonio: della foto di {A} non si parla più."],
        ferito: ["{A} fissa il cielo per farsi riconoscere nella foto: torcicollo con il mento puntato alle nuvole."],
        male: ["La foto arriva sgranata: gli esperti scambiano {A} per un tronco e archiviano l'isola come deserta."]
      },
      fuga: {
        ok: ["{A} traccia una freccia di conchiglie lunga mezza spiaggia: a mezzogiorno il satellite la fotografa.",
          "Un foglio di alluminio trovato a riva diventa specchio: {A} lo punta al cielo e il satellite vede il lampo."],
        perde: ["Il satellite va in pensione quella mattina e fa l'ultima foto a una mucca. Niente più scatti per {A}."],
        ferito: ["{A} passa ore al sole con due liane incrociate sulla pancia per la foto: ora ha una X bianca stampata."],
        male: ["La foto mostra {A} sull'amaca col cocktail di cocco: la famiglia decide che sta benone e non manda nessuno."]
      },
      finale: ["Uno zio sfoglia le mappe online, riconosce le ciabatte di {A} dal satellite e manda un motoscafo.",
        "Il satellite manda la foto al telegiornale: parte la gara di salvataggio e {A} torna a casa in diretta."] },
    "Drone con la Lettera": { tag: "",
      nave: {
        ok: ["{A} manda il drone sul ponte della nave con un biglietto: il cameriere lo prende e risponde «Ricevuto».",
          "Il drone ronza davanti all'oblò del comandante, con la lettera che sbatte: la nave segna l'isola di {A}."],
        perde: ["Un gabbiano scambia il drone per un rivale, lo abbatte e porta la lettera al suo nido. {A} guarda."],
        ferito: ["Il drone torna troppo in fretta e atterra sul naso di {A}: adesso sembra una prugna."],
        male: ["Il drone torna col biglietto del comandante: «Posto esaurito». {A} ci ride su e mette radici sull'isola."]
      },
      fuga: {
        ok: ["{A} lascia il drone al sole sul tetto di foglie: decolla e rientra con la mappa del mare attorno.",
          "Prova di volo con la lettera: il drone arriva fino a un faro e torna con un timbro del guardiano per {A}."],
        perde: ["Il drone parte verso casa di {A} e sbaglia continente: ciao lettera, ciao macchinetta volante."],
        ferito: ["{A} lega la lettera con lo spago al drone mentre le eliche girano: ora ha un taglietto per dito."],
        male: ["Il drone porta la spesa al villaggio in cinque minuti: {A} apre le consegne e di partire non parla più."]
      },
      finale: ["Il drone infila la lettera nella buca di casa: la mamma di {A} noleggia un aereo e viene di persona.",
        "Il postino sulla terraferma legge la lettera del drone ad alta voce al bar: parte un peschereccio per {A}."] },
    "Sirena del Porto": { tag: "r",
      nave: {
        ok: ["{A} gira la manovella della sirena: l'urlo fa saltare i pesci e la nave risponde con tre fischi.",
          "La sirena ulula proprio mentre passa la nave: dal ponte si tappano le orecchie e segnano dov'è {A}."],
        perde: ["{A} gira la manovella con troppa foga: la sirena sputa un bullone, fa «mee» e tace per sempre."],
        ferito: ["{A} mette l'orecchio nel cono per sentire se funziona e funziona: fischio in testa per tre giorni."],
        male: ["La nave sente la sirena, pensa al cambio turno in fabbrica e se ne va: {A} resta a terra a vita."]
      },
      fuga: {
        ok: ["{A} olia la sirena col grasso di cocco: il suono ora arriva all'isola di fronte, che risponde col corno.",
          "{A} suona la sirena al tramonto: un pescatore arriva a protestare e promette di tornare con la guardia."],
        perde: ["La sirena arrugginita si stacca dal palo, rotola in mare e fa glu glu sotto gli occhi di {A}."],
        ferito: ["{A} monta la sirena sulla palma più alta e scende scivolando: interno cosce in fiamme."],
        male: ["Il villaggio adora la sirena come sveglia: {A} suona ogni alba, stipendio a cocchi, e non parte più."]
      },
      finale: ["Una motovedetta arriva per multare il baccano: la multa si paga in città, e {A} ci va con la scorta.",
        "I pompieri dell'isola accanto sentono l'urlo, pensano a un incendio e finiscono per portare a casa {A}."] },
    "Cavo del Telefono Sottomarino": { tag: "",
      nave: {
        ok: ["{A} collega la cornetta al cavo: risponde il centralino, che avvisa la nave di passaggio di guardare.",
          "{A} chiede al centralino il numero della nave al largo: il capitano risponde e promette un giro di ritorno."],
        perde: ["Tirando il cavo verso la nave, {A} lo strappa: la linea cade a metà di «pronto» e non torna."],
        ferito: ["{A} tiene la cornetta in equilibrio sulla spalla mentre sbraccia: collo bloccato a sinistra."],
        male: ["Il centralino offre a {A} un lavoro da remoto sull'isola: cuffie, amaca e nessuna fretta di partire."]
      },
      fuga: {
        ok: ["{A} ripulisce i contatti del cavo con la sabbia fine: in linea arriva la voce di un tecnico che prende nota.",
          "Ore di «pronto?» nel cavo, poi finalmente risponde un pizzaiolo: promette di avvertire qualcuno per {A}."],
        perde: ["Un polpo si innamora del cavo, lo abbraccia tutto e se lo porta nella tana: {A} resta senza linea."],
        ferito: ["{A} scende a tirare il cavo tra gli scogli e calpesta un riccio: telefonata saltellando."],
        male: ["In linea risponde l'ex compagno di banco: {A} chiacchiera tanto che dimentica di chiedere aiuto."]
      },
      finale: ["Dopo venti minuti di musichetta risponde una persona vera: manda un aliscafo e {A} torna a casa.",
        "{A} chiama un taxi col cavo sottomarino: il tassista arriva in barca, tassametro acceso, e si rientra."] },
    "Paracadute Trainato dalla Barca": { tag: "",
      nave: {
        ok: ["{A} si fa tirare in alto dalla barchetta e saluta il ponte della nave da venti metri: foto e promesse.",
          "Il paracadute colorato sale proprio davanti alla nave: il comandante vede {A} e lancia un saluto col cappello."],
        perde: ["Una raffica ruba il paracadute, che parte da solo verso la nave: la barca rimorchia solo una corda e {A}."],
        ferito: ["L'imbracatura del paracadute stringe nel punto sbagliato: {A} cammina a gambe larghe per due giorni."],
        male: ["Da lassù {A} vede l'altro lato dell'isola, una laguna da favola, e si fa calare proprio lì. Per restare."]
      },
      fuga: {
        ok: ["Volo di prova col paracadute: {A} avvista una città a nord e ora sa dove puntare la barca.",
          "{A} ripara il telo col filo da pesca: si gonfia al primo colpo e solleva anche un bidone di prova."],
        perde: ["Il paracadute si impiglia in cima alla palma più alta e lì rimane, bandiera che {A} non riprenderà."],
        ferito: ["Atterraggio di prova in mezzo al cactus: {A} ora è un puntaspilli con le ciabatte."],
        male: ["Fare i voli per i bambini del villaggio rende benone: {A} inaugura il parco giochi e non parte."]
      },
      finale: ["Dal paracadute {A} avvista una crociera, plana sulla piscina di poppa e si fa offrire il ritorno.",
        "Il paracadute trainato arriva fin sopra lo stabilimento di casa: {A} si sgancia e atterra sugli ombrelloni."] },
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
    "Pallone Meteo col Biglietto": { tag: "",
      nave: {
        ok: ["{A} manda il pallone meteo sopra la nave con un biglietto: il mozzo lo prende con il retino e risponde.",
          "Il pallone meteo di {A} si alza rosso in mezzo al cielo: dal ponte lo indicano tutti e avvisano il porto."],
        perde: ["{A} si distrae a guardare la nave e molla il filo: il pallone meteo vola via e non si vede più."],
        ferito: ["{A} gonfia il pallone meteo soffiando: alla fine ha le guance dolenti e vede le stelline."],
        male: ["Il pallone meteo ricade vicino a {A} con dentro un nido di uccellini: per non disturbarli, si resta."]
      },
      fuga: {
        ok: ["{A} lega al pallone meteo una mappa dell'isola: il vento lo porta dritto verso le navi di linea.",
          "Prova di lancio: il pallone meteo sale altissimo e {A} lo tiene al filo, visibile fino al continente."],
        perde: ["Una palma spinosa buca il pallone meteo in partenza: fa «pfff» e {A} raccoglie solo gomma."],
        ferito: ["Il pallone meteo solleva {A} di mezzo metro e poi lo lascia cadere sul sedere in mezzo ai sassi."],
        male: ["I bambini del villaggio vogliono il pallone ogni giorno: {A} fa l'animatore e rimanda sempre la partenza."]
      },
      finale: ["Uno scienziato ritrova il pallone meteo nel suo orto, legge il biglietto e manda un aereo a prendere {A}.",
        "Il pallone finisce in tv, al meteo: leggono il biglietto di {A} e una motonave parte per il recupero."] },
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
    "Riflettore dello Stadio": { tag: "r",
      nave: {
        ok: ["Calata la sera, {A} accende il riflettore sulla nave: il comandante si copre gli occhi e saluta.",
          "{A} punta il riflettore dello stadio sulle nuvole e fa tre lampi: la nave risponde con tre fischi."],
        perde: ["{A} sposta il riflettore di corsa verso la nave: cade dal palo, si frantuma e resta una lampadina."],
        ferito: ["{A} guarda dentro il riflettore per controllare se è acceso: lo è, e vede tutto viola."],
        male: ["La nave scambia il riflettore per una festa privata e gira al largo: {A} resta sull'isola a ballare."]
      },
      fuga: {
        ok: ["Le batterie del riflettore stanno al sole tutto il giorno: la sera {A} illumina fino al faro sul continente.",
          "Prova generale: {A} accende il riflettore e l'isola di fronte risponde con una torcia. Si sono visti!"],
        perde: ["Una scimmia sfila la spina del riflettore e la sotterra chissà dove: {A} resta al buio."],
        ferito: ["{A} tocca il vetro rovente del riflettore per pulirlo: polpastrelli lessati."],
        male: ["Sotto il riflettore {A} inventa il teatro delle ombre: lo spettacolo è così bello che non si parte più."]
      },
      finale: ["La luce di {A} disturba un aereo di linea: il pilota avvisa la torre e un elicottero offre il ritorno a casa.",
        "Un allenatore vede le luci, pensa a uno stadio nuovo, arriva in barca e porta {A} a casa."] },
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
    "Giro del Medico dell'Arcipelago": { tag: "",
      nave: {
        ok: ["Il medico in visita presta a {A} il megafono dell'ambulatorio: la nave risponde che avvisa il porto.",
          "{A} sventola le bende bianche del medico come una bandiera: la nave nota il segnale e rallenta."],
        perde: ["Il medico finisce il giro, risale in barca e cambia arcipelago: {A} resta a guardare la scia."],
        ferito: ["Mentre passa la nave il medico fa a {A} il vaccino di rito: braccio gonfio e saluto a metà."],
        male: ["Il dottore visita {A} e consiglia riposo assoluto sull'isola: ricetta firmata, nave rimandata a vita."]
      },
      fuga: {
        ok: ["{A} porta la borsa al medico per tutto il giro: in cambio prende un posto sulla barca del rientro.",
          "Il medico scrive il certificato «deve tornare a casa»: {A} lo mostra ai pescatori e ottiene un passaggio."],
        perde: ["{A} finge un mal di mare troppo bene: il medico vieta la partenza e il giro salta per un anno."],
        ferito: ["Il medico esegue a {A} un controllo dei riflessi col martelletto: ginocchio dolorante e calcio al secchio."],
        male: ["Il medico ordina a {A} un mese di sabbiature: sotto la sabbia si sta così bene che non si riparte."]
      },
      finale: ["Il medico chiude il giro e porta {A} in città per i controlli: da lì al divano sono due passi.",
        "A bordo del battello del medico c'è un lettino libero: {A} ci dorme sopra e si sveglia al porto di casa."] },
    "Parabola della Tv": { tag: "",
      nave: {
        ok: ["{A} gira la parabola verso il sole e manda un lampo alla nave: il marinaio si volta e suona la campana.",
          "La parabola della tv diventa uno specchio gigante: {A} acceca il ponte, che risponde «va bene, vi vediamo!»."],
        perde: ["{A} usa la parabola per salutare la nave: un colpo di vento la fa volare come un piatto in mare."],
        ferito: ["{A} tiene la parabola alta per un'ora aspettando la nave: spalle indolenzite e braccia a stecca."],
        male: ["La parabola capta la finale di calcio: {A} si siede a guardarla e la nave scivola via inosservata."]
      },
      fuga: {
        ok: ["{A} collega la parabola alla radiolina: per la prima volta si sente il bollettino e si sa che c'è mare calmo.",
          "Con la parabola {A} capta il segnale di un faro: adesso sa da che parte sta la costa."],
        perde: ["{A} fa il bagno alla parabola in mare per pulirla: si arrugginisce e non capta più nulla."],
        ferito: ["{A} si arrampica sulla palma per sistemare la parabola: scivola e si sbuccia le ginocchia."],
        male: ["La parabola prende la telenovela di {A}: mancano trecento puntate e prima della fine non si parte."]
      },
      finale: ["La parabola intercetta una diretta: {A} ci risponde in video e il conduttore manda un elicottero.",
        "Un tecnico viene a riprendersi l'antenna, trova {A} sotto la parabola e offre un passaggio a casa."] },
    "Funivia tra le Isole": { tag: "",
      nave: {
        ok: ["{A} sale in funivia fino al punto più alto e sventola l'asciugamano: la nave risponde con la sirena.",
          "La cabina della funivia passa sopra la nave: {A} lascia cadere un messaggio proprio sul ponte."],
        perde: ["La funivia si blocca a metà per sciopero: {A} guarda la nave sparire e gli operai smontano la cabina."],
        ferito: ["{A} si sporge dal finestrino della funivia per farsi vedere: il vento sbatte lo sportello sul naso."],
        male: ["Il giro in funivia è così bello che {A} lo rifà tutto il giorno: la nave passa sotto e nessuno guarda."]
      },
      fuga: {
        ok: ["{A} olia le carrucole della funivia col grasso di cocco: la cabina arriva sulla seconda isola.",
          "Corsa di prova in funivia: {A} avvista un porto con le barche e ora sa dove andare."],
        perde: ["Il cavo della funivia scivola in mare con la cabina di riserva: {A} saluta e il piano finisce lì."],
        ferito: ["La funivia parte mentre {A} ha ancora un piede a terra: caviglia tirata come un elastico."],
        male: ["La funivia porta {A} a una terrazza col tramonto più bello del mondo: di scendere e partire non si parla."]
      },
      finale: ["L'ultima stazione della funivia è proprio davanti a un porto: {A} scende e compra il biglietto per casa.",
        "La funivia porta {A} sull'isola grande, dove c'è l'aeroporto: ciabatte al banco e volo per casa."] },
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
    "Consegna del Corriere Espresso": { tag: "",
      nave: {
        ok: ["{A} fa suonare il clacson del motoscafo del corriere: la nave accosta per vedere chi ha tanta fretta.",
          "Il corriere lascia a {A} un razzo nel pacco sbagliato: lo si accende e la nave si gira a guardare."],
        perde: ["Il corriere suona, ma {A} sta facendo il bagno e non sente: il pacco torna indietro per sempre."],
        ferito: ["{A} firma la ricevuta di corsa con la nave all'orizzonte: la penna esplode e macchia un occhio."],
        male: ["Il corriere consegna a {A} un divano gigante: la nave passa e alzarsi da lì è fuori discussione."]
      },
      fuga: {
        ok: ["{A} compila il modulo di ritiro: il corriere promette di passare a prendere il «pacco» a fine settimana.",
          "{A} si fa timbrare «spedire» sulla fronte: il corriere ride e copia l'indirizzo di casa."],
        perde: ["Il corriere espresso ferma le consegne sulle isole: lascia a {A} un avviso di mancato ritiro."],
        ferito: ["{A} si impacchetta per farsi spedire: il nastro adesivo strappa via mezzo sopracciglio."],
        male: ["Il corriere consegna a {A} un'amaca con baldacchino: provata una volta, di partire non parla più."]
      },
      finale: ["{A} si spedisce a casa con lo scatolone e la scritta «fragile»: arriva in due giorni e suona il campanello.",
        "Il corriere infila {A} tra i resi: scende al molo di casa, con la consegna da pagare alla porta."] },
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
    "Concerto di Tamburi": { tag: "r",
      nave: {
        ok: ["{A} batte i tamburi così forte che la nave spegne la radio e ascolta: poi risponde col clacson.",
          "{A} attacca il ritmo del meteo e il ponte balla: il comandante segna «isola con orchestra»."],
        perde: ["Il tamburo di {A} si sfonda al terzo colpo e ci si trasferisce subito un granchio. Fine concerto."],
        ferito: ["{A} suona con le mani fino al tramonto: le dita ora sono salsicciotti rosa e molto offesi."],
        male: ["Il concerto è così bello che gli abitanti ingaggiano {A} per le nozze di tutto il villaggio. A vita."]
      },
      fuga: {
        ok: ["{A} trova il ritmo «SOS» sul tamburo: tre colpi brevi, tre lunghi. Dal mare arriva un tamburo di risposta.",
          "Le prove di {A} coinvolgono il coro dei pappagalli: si sente fino all'altra isola, e rispondono."],
        perde: ["I granchi prendono il tamburo come condominio e non escono più. {A} rinuncia alla musica."],
        ferito: ["{A} dà un colpo troppo ispirato e si colpisce il ginocchio: esce una nota altissima."],
        male: ["Il villaggio adora il ritmo di {A} e il comitato feste firma la residenza. A nome di tutti e due i tamburi."]
      },
      finale: ["Un batterista in crociera sente il ritmo, applaude e porta {A} fino a casa nella sua tournée.",
        "Il battito di {A} arriva a un radiotecnico: «Quello è un SOS a tempo!». Elicottero e ritorno a casa."] },
    "Seguire le Tartarughe": { tag: "",
      nave: {
        ok: ["{A} segue una tartaruga fino alla rotta: la nave si ferma per far passare lei, e intanto vede tutto il resto.",
          "La tartaruga porta {A} dritto davanti alla prua: il capitano rallenta per farle passare. Visti!"],
        perde: ["La tartaruga si tuffa a fondo e non riemerge più: finita la guida, {A} resta a guardare le bolle."],
        ferito: ["{A} si mette a pancia in giù dietro la tartaruga sulla sabbia: ginocchia grattugiate."],
        male: ["La tartaruga porta {A} al suo nido segreto, con la spiaggia più bella. Ci si ferma «un secolo», dice lei."]
      },
      fuga: {
        ok: ["{A} impara il passo lento e la tartaruga indica la buona corrente. Ha l'aria di chi se ne intende.",
          "La tartaruga accetta un ciuffo d'insalata e domattina aspetta {A} al bagnasciuga. Patto fatto."],
        perde: ["La tartaruga di {A} cambia idea e va in letargo sotto la sabbia: il piano dorme con lei."],
        ferito: ["{A} segue la tartaruga in acqua e beve mezzo mare: pancia piena di sale."],
        male: ["{A} fa amicizia con duecento tartarughe che nascono tutte insieme: qualcuno deve pur badare a loro. Si resta."]
      },
      finale: ["Gli studiosi di tartarughe arrivano in barca a contarle, contano anche {A} e riportano tutti a casa.",
        "La tartaruga ha una targhetta: chi la segue col radar sbarca, trova {A} che le fa da balia e si va a casa."] },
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
    "Pallone con l'Indirizzo": { tag: "",
      nave: {
        ok: ["Il pallone di {A} vola sul ponte della nave: un bambino ci gioca, legge l'indirizzo e chiama il capitano.",
          "Il pallone di {A} centra il cappello del comandante: lui legge l'indirizzo e promette di passare."],
        perde: ["Il pallone colpisce un riccio di mare e finisce con un sospiro: {A} resta con la penna in mano."],
        ferito: ["{A} dà un calcione al pallone e il piede va su di tre taglie."],
        male: ["Gli abitanti adottano il pallone di {A} per il campionato: fischietto in regalo e arbitraggio a vita."]
      },
      fuga: {
        ok: ["{A} ripassa l'indirizzo a caratteri cubitali: col pallone nuovo di scritte si legge da lontano.",
          "Il pallone supera la barriera al primo lancio: {A} esulta come a un gol."],
        perde: ["Il pallone di {A} scoppia sugli scogli: resta leggibile solo il CAP, che qui non interessa a nessuno."],
        ferito: ["{A} gonfia il pallone fino a fischiare dalle orecchie: fino a sera sente solo il mare dentro."],
        male: ["{A} fa due palleggi e il villaggio resta incantato: lezioni ogni pomeriggio, con paga in cocco."]
      },
      finale: ["Il pallone arriva alla spiaggia di un lido: il bagnino legge e fa partire il motoscafo per {A}.",
        "Una nave raccoglie il pallone e viene a restituirlo: {A} ringrazia, sale a bordo e torna a casa."] },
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
    "Fingersi un Resort a Cinque Stelle": { tag: "",
      nave: {
        ok: ["{A} stende asciugamani a forma di cigno: la crociera punta il binocolo e chiede se c'è posto.",
          "{A} accoglie la nave con un cartello «Benvenuti» e un cocktail di cocco: il capitano prenota per domani."],
        perde: ["Un passeggero legge il cartello del resort di {A}, chiede il wi-fi e la nave cambia rotta offesa."],
        ferito: ["{A} si mette in posa da receptionist sotto il sole e le guance fanno da tramonto."],
        male: ["I primi clienti arrivano in canoa e pagano in conchiglie: {A} ormai ha un hotel pieno. Non si parte."]
      },
      fuga: {
        ok: ["{A} arreda la suite di foglie e conchiglie: chiunque passi capirà che qui c'è gente di classe.",
          "{A} inaugura la spa con fanghi e musica: una barca di turisti curiosa e promette una visita."],
        perde: ["Una mareggiata porta via reception e sdraio: il resort fallisce. {A} si toglie il papillon."],
        ferito: ["{A} serve i cocktail camminando sui sassi roventi e balla il resto della sera per i piedi."],
        male: ["Il resort va così bene che arrivano prenotazioni per l'estate intera: {A} non può certo lasciare."]
      },
      finale: ["Un ispettore di guide turistiche scende, vede {A} e offre un viaggio di ritorno come premio.",
        "La crociera attracca per la suite presidenziale, poi offre a {A} la cabina fino a casa. Affare fatto."] },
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
    "Lettera al Consolato": { tag: "",
      nave: {
        ok: ["La nave raccoglie la lettera di {A}: un commissario la timbra e promette di portarla al console.",
          "{A} legge la lettera a voce alta col megafono di conchiglie: la nave risponde «Ricevuto, protocollo 12»."],
        perde: ["Una capra scambia la lettera di {A} per il pranzo e se la mangia: il console non la leggerà mai."],
        ferito: ["{A} firma con un tratto così forte che si taglia il dito con la carta. Cerotto di foglia."],
        male: ["Il consolato risponde: residenza assegnata sull'isola, con documento plastificato. {A} si arrende."]
      },
      fuga: {
        ok: ["Un pescatore porta in porto la lettera di {A}: torna la ricevuta col timbro del console.",
          "{A} riscrive la lettera in bella copia, con ceralacca di resina: l'impiegato non potrà ignorarla."],
        perde: ["La pioggia fa della lettera di {A} un quadro astratto: il consolato non accetta opere d'arte."],
        ferito: ["{A} scrive al console con uno scoglio per scrivania: ora il collo è un punto interrogativo."],
        male: ["La risposta dice «Serve il modulo B, in triplice copia». {A} si mette a compilare e non finisce più."]
      },
      finale: ["Il console arriva in persona, in giacca e infradito, e riporta {A} a casa: «Scusi l'attesa».",
        "L'ufficio finalmente legge la lettera: biglietto, passaporto nuovo e volo diretto per {A}."] },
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
    "Organizzare un Festival": { tag: "r",
      nave: {
        ok: ["{A} accende le casse di cocco del festival: la nave crede a un concerto e manda a chiedere il programma.",
          "Il coro di {A} urla «venite a prenderci» verso la nave: il capitano batte il tempo e segna l'isola."],
        perde: ["Dal ponte chiedono il biglietto, la band di {A} si offende e si scioglie: resta solo il palco."],
        ferito: ["{A} canta a squarciagola per farsi sentire dalla nave: ora parla come una porta che cigola."],
        male: ["Il festival è un successone: ogni sera nuovo concerto, {A} dirige il palco e la nave resta un ricordo."]
      },
      fuga: {
        ok: ["{A} manda i volantini su foglie di banano a tutte le barche: due pescatori confermano la presenza.",
          "Prova generale coi tamburi di bidone: un traghetto si ferma ad ascoltare e a {A} chiede il bis."],
        perde: ["La pioggia allaga il palco e la band si scioglie in polemica: {A} smonta anche l'ultimo tronco."],
        ferito: ["{A} monta il palco senza aiuto e si tira un muscolo: adesso balla a scatti, anche quando dorme."],
        male: ["Il capo villaggio offre a {A} la direzione artistica del festival: firma, trent'anni rinnovabili."]
      },
      finale: ["Un impresario sbarca al festival, vuole {A} in tournée e paga il viaggio fino a casa.",
        "Il pubblico arrivato in barca chiede il bis e poi, a fine serata, offre a {A} un passaggio fino a casa."] },
    "Fingere un Matrimonio da Vip": { tag: "",
      nave: {
        ok: ["Sul finto altare {A} sventola un velo di foglie: dalla nave spuntano i binocoli dei paparazzi.",
          "Sfilata in abito di tovaglia mentre passa la nave: i passeggeri gridano «Auguri!» e segnano l'isola di {A}."],
        perde: ["La nave si avvicina, lo sposo di legno cade in mare a faccia in giù: la farsa di {A} è smascherata."],
        ferito: ["{A} si incolla le ciglia finte di alghe per le foto: due occhi gonfi da pugile romantico."],
        male: ["La finta cerimonia viene così bene che il villaggio la fa vera: {A} firma e non si muove più."]
      },
      fuga: {
        ok: ["{A} intreccia cento ghirlande per il finto matrimonio: un drone dei rotocalchi già ronza in cielo.",
          "Con la torta di sabbia e la lista degli invitati inventata, {A} manda la voce: i giornalisti abboccano."],
        perde: ["Si scopre la bufala: i paparazzi mandano una lettera di protesta e del matrimonio di {A} non resta nulla."],
        ferito: ["{A} prova i tacchi di conchiglia sugli scogli: caviglia gonfia a bomboniera."],
        male: ["Il buffet del finto matrimonio è così buono che {A} si mette a fare ricevimenti, tutti i sabati."]
      },
      finale: ["Un fotografo dei vip arriva in elicottero, scopre la farsa e riporta {A} a casa a spiegarla in TV.",
        "La rivista paga il volo di ritorno per avere l'intervista esclusiva: {A} rientra a casa in prima pagina."] },
    "Aspettare la Barca del Dentista": { tag: "",
      nave: {
        ok: ["Passa la barca del dentista e {A} sorride a trentadue denti: il dottore accosta per il controllo.",
          "{A} si tiene la guancia e geme forte verso la barca: il dentista vira subito, specchietto in mano."],
        perde: ["Il dentista va in pensione a metà rotta e la barca fa dietrofront: a {A} resta lo spazzolino di bambù."],
        ferito: ["Per attirare il dentista {A} finge il mal di denti con un cocco in bocca: ora la mascella è bloccata."],
        male: ["La barca si ferma, {A} scorge il trapano e corre a nascondersi nella giungla: ci sta ancora."]
      },
      fuga: {
        ok: ["{A} scopre dal calendario del villaggio che il dentista passa mercoledì: si farà trovare sul molo.",
          "Il dentista lascia a riva un biglietto: «Torno per il controllo». E {A} lo appende alla palma come un trofeo."],
        perde: ["Il dentista manda una fattura per gli appuntamenti mancati e cambia isola: {A} lo perde di vista."],
        ferito: ["{A} si esercita a tenere la bocca aperta per il controllo: ora non riesce più a chiuderla."],
        male: ["Il dentista apre lo studio sotto la palma e assume {A} per reggere la lampada: contratto a vita."]
      },
      finale: ["La barca del dentista arriva, controlla un molare e offre il passaggio: {A} torna a casa con la bocca a posto.",
        "Il dentista trova un'otturazione da rifare urgente in città: carica {A} sulla barca e fa rotta verso casa."] },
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
    "Girare un Documentario": { tag: "",
      nave: {
        ok: ["{A} mima il ciak davanti alla nave: il passeggero con la cinepresa filma e manda tutto a un amico.",
          "La voce narrante di {A} rimbomba sulla spiaggia: la nave si accosta per sapere in che canale va in onda."],
        perde: ["La nave chiede il permesso per le riprese, {A} non ce l'ha e un marinaio sequestra la cinepresa."],
        ferito: ["Camminando all'indietro per inquadrare la nave, {A} finisce in un formicaio: schiena a brufoletti."],
        male: ["Il documentario sulle tartarughe è troppo appassionante: la nave passa e {A} resta a contare le uova."]
      },
      fuga: {
        ok: ["{A} filma la puntata «Come si fugge»: il video finisce in una bottiglia e la corrente è quella giusta.",
          "Un pescatore si ferma a fare la comparsa: in cambio promette di mostrare il filmato a terra per {A}."],
        perde: ["L'ultima cassetta del documentario finisce nel fuoco della cena: {A} rimane senza film."],
        ferito: ["{A} sta in posa sotto il sole per la scena madre: ustione a forma di cappello sulla fronte."],
        male: ["La serie piace tanto agli abitanti che ordinano la seconda stagione: {A} firma il contratto sul posto."]
      },
      finale: ["Il documentario vince un premio e la televisione viene a prendere {A} con la troupe: si torna a casa.",
        "Un regista trova la bottiglia col filmato e noleggia un aliscafo: {A} va in città a montare la puntata."] },
    "Murale sulla Scogliera": { tag: "",
      nave: {
        ok: ["{A} dipinge in rosso un'enorme freccia sulla scogliera: la nave rallenta per guardare l'opera.",
          "Sulla scogliera {A} ha dipinto il proprio faccione gigante che grida aiuto: il capitano lo riconosce."],
        perde: ["La pioggia lava il murale proprio al passaggio della nave: resta una macchia rosa e il sospiro di {A}."],
        ferito: ["{A} dipinge dondolando da una liana e sbatte di lato sulla roccia: fianco viola fino a domenica."],
        male: ["La nave scambia il murale per la pubblicità di un villaggio turistico e passa oltre: {A} ci resta."]
      },
      fuga: {
        ok: ["{A} aggiunge al murale la data e l'ora della fuga: un aereo pubblicitario passa e fa la foto.",
          "Con la terra gialla {A} disegna un gigantesco SOS a puntini: di sera brilla e si vede al largo."],
        perde: ["Il comitato del villaggio trova il murale abusivo e fa imbiancare la scogliera: {A} depone i pennelli."],
        ferito: ["{A} mescola colori con le mani tutto il giorno: ora ha i palmi viola e un prurito pazzesco."],
        male: ["Il murale fa il giro dell'arcipelago e piovono commissioni: {A} ha pareti da dipingere fino a novant'anni."]
      },
      finale: ["Un critico d'arte scopre il murale, vuole la firma in galleria e spedisce un motoscafo per {A}.",
        "Il murale finisce su una guida turistica: arriva un battello di turisti e {A} ci sale per tornare."] },
    "Invitare Tutti alla Grigliata": { tag: "r",
      nave: {
        ok: ["{A} sventola il fumo della griglia verso la nave: il cuoco di bordo fiuta il pesce e chiede il posto.",
          "Con la brace accesa {A} urla «È pronto!»: dalla nave rispondono che passano al ritorno, affamati."],
        perde: ["La nave manda un gommone, mangia tutto, ringrazia e riparte: {A} resta con la griglia senza più carbone."],
        ferito: ["{A} saluta la nave con la mano sbagliata, quella col pesce bollente: palmo tostato."],
        male: ["La grigliata riesce troppo bene: ogni giorno ci sono ospiti nuovi e {A} non riesce più a partire."]
      },
      fuga: {
        ok: ["{A} manda inviti su conchiglie in tutte le direzioni: un peschereccio conferma con il contorno.",
          "La grigliata attira tre barche: uno dei capitani si segna il nome di {A} e promette di tornare."],
        perde: ["La griglia prende fuoco e brucia tutto, inviti compresi: niente festa, e a {A} resta solo il fumo."],
        ferito: ["{A} assaggia i pesci di tutti gli invitati per cortesia: pancia a pallone e passo da pinguino."],
        male: ["Il comitato feste affida a {A} la grigliata di ogni venerdì, per sempre: di partire non si parla più."]
      },
      finale: ["Un ammiraglio in congedo si presenta alla grigliata, chiede il bis e riporta {A} a casa per ricambiare.",
        "Tra gli invitati c'è il comandante del traghetto: sazio e grato, carica {A} e fa rotta verso casa."] },
    "Sci Dietro ai Delfini": { tag: "",
      nave: {
        ok: ["{A} scivola sugli assi dietro i delfini davanti alla nave: dal ponte fioccano gli «olè» e le foto.",
          "I delfini trainano {A} in un giro a otto sotto la prua: il comandante ride e segna l'isola."],
        perde: ["I delfini vedono la nave, preferiscono le sue onde e se ne vanno a giocare: {A} galleggia sugli assi."],
        ferito: ["{A} stringe la liana mentre i delfini scartano di colpo: spalla lunga come un elastico."],
        male: ["I delfini sbagliano direzione e portano {A} in una baia paradisiaca: nessuno ha voglia di tornare."]
      },
      fuga: {
        ok: ["{A} fischia due note e arrivano quattro delfini: giro di prova fino alla barriera, riuscito benissimo.",
          "Dopo una mattina di pesci in regalo, i delfini accettano le redini di alga: {A} si allena al largo."],
        perde: ["Il capo dei delfini cambia banco e se li porta tutti dietro: gli sci di {A} restano a riva."],
        ferito: ["Un delfino saluta con la coda proprio sul sedere di {A}: per sedersi serve il cuscino."],
        male: ["I bambini del villaggio pagano in cocchi per sciare: {A} fa scuola di delfini e non parte più."]
      },
      finale: ["I delfini trascinano {A} fino a un porto turistico: applausi, foto e treno per casa.",
        "Dei biologi notano un umano trainato dai delfini, accorrono con la nave e sbarcano {A} in città."] },
    "Mappa del Tesoro in Vendita": { tag: "",
      nave: {
        ok: ["{A} sventola la mappa dal molo: dalla nave un collezionista grida che vuole comprarla e segna il posto.",
          "Con la X in bella vista, {A} apre l'asta alla nave di passaggio: tre offerte col megafono."],
        perde: ["Il vento soffia la mappa in faccia al capitano della nave, che ringrazia e se la tiene. {A} no."],
        ferito: ["{A} mostra la mappa per ore sotto il sole di mezzogiorno: insolazione con le stelline."],
        male: ["La mappa passa di mano in mano e {A} trova davvero il tesoro: ora ha il suo forziere e non si sposta."]
      },
      fuga: {
        ok: ["{A} copia la mappa su tre foglie di banano e le manda al largo: un cercatore di tesori risponde.",
          "Un pescatore compra la mappa per due pesci e promette, se torna con l'oro, di portare {A} in città."],
        perde: ["Un pappagallo mangia l'angolo con la X e poi il resto: per {A} il tesoro ora è un mistero."],
        ferito: ["{A} scava dove dice la mappa per convincere i clienti: vesciche grosse su tutti i palmi."],
        male: ["La mappa porta a una sorgente di acqua dolce: {A} ci costruisce le terme e si dimentica di casa."]
      },
      finale: ["Un miliardario compra la mappa e vuole farsela spiegare a voce: {A} rientra in yacht fino in città.",
        "Il club dei cercatori di tesori arriva in massa e offre a {A} il volo di ritorno come bonus."] },
    "Aprire un Ristorante": { tag: "",
      nave: {
        ok: ["{A} apparecchia il ristorante sulla spiaggia con le candele: il profumo arriva alla nave, che si avvicina.",
          "{A} sventola la tovaglia del ristorante: dalla nave un turista chiede di prenotare per la prossima volta."],
        perde: ["Un'onda entra in sala mentre passa la nave: il ristorante di {A} finisce in mare con tavoli e menù."],
        ferito: ["{A} corre a salutare la nave con la padella in mano: l'olio schizza e il polso è tutto a bollicine."],
        male: ["La nave passa ma il ristorante è al completo: {A} non può lasciare la cucina e rimane a cucinare."]
      },
      fuga: {
        ok: ["{A} serve il pranzo ai pescatori di passaggio: tornano domani e offrono un passaggio come mancia.",
          "Il ristorante di {A} riceve una recensione favolosa: un capitano promette di venire con la barca grande."],
        perde: ["Le scimmie invadono la cucina e si mangiano tutto: il ristorante di {A} chiude e non attira più barche."],
        ferito: ["{A} assaggia il sugo bollente davanti ai clienti: lingua gonfia e ordini ripetuti a gesti."],
        male: ["{A} inventa una crema al cocco così buona che non lascia più l'isola dove crescono quei cocchi."]
      },
      finale: ["Un critico famoso arriva in yacht, adora il ristorante e porta {A} in città per aprirne un altro.",
        "Il fornitore arriva con la spesa, trova il ristorante pieno e accetta di portare {A} fino a casa."] },
    "Invitare una Squadra in Trasferta": { tag: "r",
      nave: {
        ok: ["{A} fa intonare il coro alla squadra in trasferta: il capitano della nave lo riconosce e viene a cantare.",
          "La squadra fa la ola agli ordini di {A}: la nave si ferma ad applaudire."],
        perde: ["La squadra si stufa, parte a nuoto e annulla la trasferta: {A} palleggia con un pallone sgonfio."],
        ferito: ["{A} fa da portiere al rigore mentre passa la nave: pallonata in faccia e naso a patata."],
        male: ["{A} si appassiona al torneo di rigori con la squadra: la nave passa e nessuno vuole lasciare il dischetto."]
      },
      fuga: {
        ok: ["{A} invita per lettera la squadra vicina: risponde che verrà in barca e porterà un posto libero.",
          "Amichevole contro il villaggio: la squadra vince e il mister promette a {A} un posto sul traghetto."],
        perde: ["La squadra in trasferta sbaglia isola e gioca altrove: {A} resta col campo disegnato e niente piano."],
        ferito: ["{A} si unisce al riscaldamento della squadra: strappo dietro la coscia al primo scatto."],
        male: ["La squadra insegna a {A} il calcio da spiaggia: piace così tanto che di lasciare l'isola non si parla più."]
      },
      finale: ["La squadra riparte dopo la vittoria e porta {A} in pullman fino a casa, con il coro a bordo.",
        "Il presidente vede {A} segnare di testa e paga il volo: si torna in città con la maglietta della squadra."] },
    "Gara di Castelli di Sabbia": { tag: "",
      nave: {
        ok: ["{A} costruisce un castello di sabbia alto tre metri con bandiera: la nave si avvicina a fare foto.",
          "{A} scrive AIUTO con le torri di sabbia: il capitano legge dal ponte e saluta col berretto."],
        perde: ["La scia della nave diventa un'onda gigante e spiana il castello di {A}: gara annullata."],
        ferito: ["{A} scava il fossato mentre passa la nave: granello di sabbia nell'occhio e lacrime a fiumi."],
        male: ["{A} si mette a rifinire il castello, torre dopo torre: la nave passa e non si alza nemmeno la testa."]
      },
      fuga: {
        ok: ["Il castello di {A} vince la prima manche: il giudice venuto in barca promette il passaggio al vincitore.",
          "{A} costruisce una torre-faro di sabbia con dentro uno specchietto: un pescatore la segue fino a riva."],
        perde: ["Un cane del villaggio si tuffa nel castello e la gara viene cancellata: {A} raccoglie paletta e secchio."],
        ferito: ["{A} passa la giornata chino a fare merli al castello: la schiena si blocca a forma di L."],
        male: ["{A} finisce un castello così comodo che ci va ad abitare, con tanto di ponte levatoio."]
      },
      finale: ["La gara attira le telecamere: il primo premio per {A} è il volo di ritorno in prima classe.",
        "Lo sponsor dei secchielli adora il castello e offre a {A} un volo di rientro per la pubblicità."] },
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
    "Palla da Discoteca al Sole": { tag: "r",
      nave: {
        ok: ["{A} appende la palla da discoteca alla palma: i mille puntini di luce fanno girare la nave a guardare.",
          "{A} fa ballare il riflesso della palla sul ponte: dalla nave vedono la festa e si avvicinano."],
        perde: ["{A} fa girare la palla troppo forte verso la nave: si stacca, rotola in mare e affonda."],
        ferito: ["{A} fissa la palla che brilla per controllare i raggi, non vede più niente e sbatte contro la palma."],
        male: ["La palla scatena una festa al villaggio: {A} balla fino a notte e la nave è già lontana."]
      },
      fuga: {
        ok: ["{A} lucida ogni specchietto: il riflesso raggiunge un faro lontano che risponde col lampo.",
          "La palla in cima al palo fa un faro diurno: un piccolo aereo la nota e fa due giri sopra {A}."],
        perde: ["Una scimmia scambia la palla per un cocco gigante e se la porta in cima alla palma: {A} resta a guardare."],
        ferito: ["{A} si arrampica con la palla in braccio e scivola: sbucciatura su tutto l'avambraccio."],
        male: ["La luce della palla attira le lucciole: lo spettacolo è così bello che {A} annulla la partenza."]
      },
      finale: ["Un produttore di feste segue il luccichio, trova {A} e offre un passaggio in città con la palla.",
        "Il riflesso arriva nell'occhio di un capitano: cambia rotta, carica {A} e la palla torna in città."] },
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
    "Camminare sul Fondo da Palombari": { tag: "",
      nave: {
        ok: ["{A} cammina sul fondo col secchio in testa e risale sotto la nave: un marinaio vede le bolle e ride.",
          "{A} scrive AIUTO con le stelle marine in acqua bassa: la nave legge dall'alto e rallenta."],
        perde: ["Il secchio da palombaro si riempie e va a fondo: {A} risale senza casco, e la passeggiata finisce."],
        ferito: ["{A} cammina sul fondo verso la nave e mette il piede su un riccio: si torna a riva zoppicando."],
        male: ["Là sotto c'è un giardino di anemoni così bello che {A} ci resta tutta la mattina: la nave è passata."]
      },
      fuga: {
        ok: ["{A} respira nel tubo di bambù e fa trenta passi sul fondo: la strada verso il largo è libera.",
          "Con due sassi in tasca {A} trova un passaggio sott'acqua tra gli scogli e lo segna con una boa."],
        perde: ["Un polpo si prende il casco di latta di {A} come casa: senza casco niente passeggiate sul fondo."],
        ferito: ["{A} scende troppo in fretta sul fondo: orecchie che fischiano fino a sera."],
        male: ["Passeggiando sul fondo {A} trova una perla: per cercare le altre si resta sull'isola."]
      },
      finale: ["{A} cammina sul fondo per tre giorni e sbuca in una spiaggia affollata, casco in testa: casa!",
        "Un sottomarino turistico incontra {A} a passeggio sul fondale e offre un passaggio fino a casa."] },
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
    "Finto Avvistamento di Ufo": { tag: "",
      nave: {
        ok: ["{A} grida «UFO!» agitando un coperchio lucido in aria: sulla nave corrono tutti al parapetto a guardare.",
          "Con una pentola e due torce {A} fa le luci da alieno: dalla nave fanno video e avvisano i giornali."],
        perde: ["Il finto disco di {A} vola troppo bene e sparisce nel mare: fine degli ufo, fine del piano."],
        ferito: ["{A} si spalma di stagnola per fare l'alieno davanti alla nave: scottatura a forma di tuta."],
        male: ["{A} fa l'alieno così bene da crederci: resta sull'isola ad aspettare l'astronave e la nave va."]
      },
      fuga: {
        ok: ["{A} disegna un cerchio nell'erba lunga: un giornalista in elicottero lo fotografa e promette di tornare.",
          "Il disco volante di {A} fa tre giri: un pescatore ci crede, avvisa mezza costa e l'isola diventa famosa."],
        perde: ["Il villaggio scopre il trucco del coperchio e lo usa per cuocere la frittata: addio ufo per {A}."],
        ferito: ["Il disco finto torna indietro come un boomerang e prende {A} sulla fronte."],
        male: ["Gli abitanti credono che {A} venga da un altro pianeta e offrono il trono del visitatore: si accetta."]
      },
      finale: ["Gli ufologi arrivano in massa, intervistano l'alieno {A} e offrono un posto in aereo per casa.",
        "La televisione manda un aereo a cercare l'alieno: trova {A} in ciabatte e lo porta in studio."] },
    "Finto Vulcano in Eruzione": { tag: "r",
      nave: {
        ok: ["{A} accende foglie umide dentro un mucchio di terra: il fumo nero sale e la nave gira a controllare.",
          "Il finto vulcano di {A} sbuffa polvere rossa: il comandante avvisa la costa."],
        perde: ["{A} esagera con le foglie: il finto vulcano va a fuoco tutto insieme e resta un mucchietto di cenere."],
        ferito: ["{A} soffia nel cratere per fare più fumo: la faccia è nera come il carbone e tossisce."],
        male: ["La nave crede all'eruzione vera e scappa: {A} rimane a godersi la spiaggia deserta."]
      },
      fuga: {
        ok: ["{A} fa la prova generale del vulcano: la guardia costiera vede il fumo da lontano e viene a controllare.",
          "{A} scava il cratere più alto sulla collina: ora il fumo si vede fino al faro dell'isola vicina."],
        perde: ["Gli abitanti si spaventano e spengono il finto vulcano con dieci secchi: {A} resta senza fumo."],
        ferito: ["{A} pesta un tizzone rimasto acceso ai piedi del vulcano: ciabatta fumante e pianta bruciacchiata."],
        male: ["{A} scopre che il finto vulcano scalda la sabbia come un letto termale: ci si stende e non parte più."]
      },
      finale: ["Un aereo di studiosi viene a vedere l'eruzione, trova {A} con le foglie in mano e riporta tutti a casa.",
        "Il telegiornale parla del vulcano: la nave soccorso arriva e carica {A} fino a casa."] },
    "Ordinare una Pizza": { tag: "",
      nave: {
        ok: ["{A} grida alla nave l'ordine di una margherita: il cuoco risponde e si appunta l'indirizzo dell'isola.",
          "{A} mostra alla nave un cartone di pizza vuoto: un mozzo capisce la fame e avvisa il capitano."],
        perde: ["La pizzeria risponde che l'isola è fuori zona: {A} strappa il cartone e il piano finisce lì."],
        ferito: ["{A} sventola il cartone verso la nave con troppa foga: taglio di carta sul dito."],
        male: ["La nave manda davvero una pizza col gommone: è così buona che {A} si siede ad aspettare la prossima."]
      },
      fuga: {
        ok: ["{A} manda l'ordine in una bottiglia: il pizzaiolo risponde che consegna domani, con la barca.",
          "Con un piccione addestrato {A} ordina una pizza: il piccione torna con la ricevuta. Funziona!"],
        perde: ["Il piccione mangia il biglietto e se ne va per i fatti suoi: {A} non ha altri piccioni."],
        ferito: ["{A} fa la pizza di prova su un sasso rovente e la assaggia subito: palato bruciato."],
        male: ["{A} costruisce un forno a legna perfetto: con la pizza ogni sera, a casa non ci pensa più."]
      },
      finale: ["Il fattorino arriva in motoscafo con la pizza: {A} sale al posto della borsa termica e va a casa.",
        "La consegna in trenta minuti fallisce e il corriere, per scusarsi, riporta {A} a casa gratis."] },
    "Concerto di Pentole": { tag: "r",
      nave: {
        ok: ["{A} suona pentole e coperchi a ritmo di marcia: sul ponte si mettono a sfilare e il capitano rallenta.",
          "{A} fa un tale fracasso con due mestoli che il capitano si affaccia col cannocchiale e viene a vedere."],
        perde: ["{A} picchietta così forte che il manico vola via: pentola in mare e concerto finito per sempre."],
        ferito: ["{A} sbatte il coperchio sul dito indice nel finale del concerto: dito come un peperone."],
        male: ["La nave sente il fracasso, crede a un matrimonio e prosegue: {A} finisce a ballare col villaggio."]
      },
      fuga: {
        ok: ["{A} prova il concerto dal promontorio: l'eco arriva fino al porto vicino e un pescatore risponde.",
          "Il villaggio si unisce con padelle: il concerto di {A} si sente da tre isole e arriva una barca curiosa."],
        perde: ["Gli abitanti, stufi del baccano, sequestrano tutte le pentole di {A} fino al prossimo anno."],
        ferito: ["{A} mette la testa dentro il pentolino per provare l'acustica: ora ha le orecchie che suonano."],
        male: ["{A} compone con le pentole un tormentone: lo canta tutta l'isola e prima del disco finito non si parte."]
      },
      finale: ["Un direttore d'orchestra sente il concerto da una crociera e porta {A} in tournée, prima tappa: casa.",
        "Il baccano arriva a un capitano in ferie: viene a protestare e riporta {A} a casa pur di farlo smettere."] },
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
    "Cartolina ai Parenti": { tag: "",
      nave: {
        ok: ["{A} allunga la cartolina alla nave legata a un bastone: il cameriere la prende e promette di imbucarla.",
          "{A} fa volare la cartolina sul ponte: c'è scritto «venitemi a prendere», e il comandante la legge."],
        perde: ["Un gabbiano ruba la cartolina al volo e se la porta chissà dove: {A} non ha più francobolli."],
        ferito: ["{A} lecca il francobollo di foglia mentre passa la nave: lingua pizzicata e gonfia."],
        male: ["La cartolina di {A} dice solo «sto benissimo»: i parenti rispondono «ottimo» e nessuno si muove."]
      },
      fuga: {
        ok: ["{A} scrive l'indirizzo giusto sulla corteccia: un pescatore promette di spedirla dal porto.",
          "La cartolina disegnata da {A} ha anche la mappa: la prende il postino in canoa e giura di consegnarla."],
        perde: ["Il postino in canoa si ferma in vacanza e la cartolina di {A} gli finisce sotto la sdraio."],
        ferito: ["{A} scrive la cartolina con l'inchiostro di mora e si punge con lo spino usato come penna."],
        male: ["{A} scrive ai parenti di raggiungere l'isola: arrivano in trenta, piantano le tende e si resta tutti."]
      },
      finale: ["La zia legge la cartolina al pranzo di famiglia, piange sul tiramisù e manda subito un aereo per {A}.",
        "La cartolina arriva dopo un mese: il cugino la vede, noleggia una barca e viene a riportare a casa {A}."] },
    "Mettere l'Isola in Vendita": { tag: "",
      nave: {
        ok: ["{A} issa un cartello «VENDESI» gigante: dalla nave un riccone chiede il prezzo e vuole le carte.",
          "La nave passa e {A} urla il prezzo dell'isola: un passeggero fa un'offerta al volo col megafono."],
        perde: ["Il cartello «VENDESI» cade in testa al capo villaggio: furioso, lo brucia e {A} resta senza piano."],
        ferito: ["{A} pianta il cartello a martellate con un sasso mentre passa la nave: il pollice è viola."],
        male: ["Un'agenzia di viaggi compra l'isola con tutto quello che c'è sopra: nel contratto c'è anche {A}."]
      },
      fuga: {
        ok: ["{A} porta il compratore a fare il giro: piace la vista, e promette un passaggio per firmare in città.",
          "{A} disegna la planimetria dell'isola: un'agente immobiliare in canoa la prende e torna col cliente."],
        perde: ["Il capo villaggio mostra il catasto: l'isola è sua da secoli e il cartello di {A} finisce nel falò."],
        ferito: ["{A} mostra l'isola al cliente, su e giù tutto il giorno: caviglie gonfie e fiatone."],
        male: ["Nessuno compra: {A} si affeziona al cartello, lo cambia in «CASA MIA» e resta."]
      },
      finale: ["Il compratore vuole firmare dal notaio in città: paga il volo e {A} torna a casa con la penna.",
        "La vendita finisce in tribunale: {A} va a testimoniare, scende dal traghetto e resta a casa."] },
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
    "Aspettare l'Autobus": { tag: "",
      nave: {
        ok: ["La nave rallenta davanti alla fermata di sabbia: {A} chiede se è la 5. Promettono che la 5 arriva.",
          "{A} guarda l'ora con aria seccata: un marinaio si scusa per il ritardo e promette il prossimo giro."],
        perde: ["Una mareggiata porta via la fermata di {A}: palo, panchina e orario. Capolinea per sempre."],
        ferito: ["{A} aspetta in piedi per ore: le caviglie ora fanno le scarpette."],
        male: ["{A} fa amicizia con gli altri in fila, una capra e una nonna: si gioca a carte e nessuno parte."]
      },
      fuga: {
        ok: ["{A} dipinge gli orari su una tavola: la fermata è ufficiale e le barche di passaggio la leggono.",
          "{A} si fa un biglietto di foglia, si mette in coda dietro una tartaruga e protesta perché non avanza."],
        perde: ["Il villaggio chiude la linea per mancanza di passeggeri: la fermata diventa fioriera, {A} fa spallucce."],
        ferito: ["{A} si appisola sotto il sole sulla panchina: segni di doghe su tutta la guancia."],
        male: ["La fermata diventa il salotto dell'isola: {A} ci fa il tè ogni giorno e perde interesse per l'autobus."]
      },
      finale: ["Un traghetto accosta proprio alla fermata: «Capolinea?». «Casa mia!». {A} sale e si parte.",
        "Un pullman anfibio si è perso: {A} indica la strada e l'autista, per grazie, fa il giro fino a casa."] },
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
    "Il Reclamo all'Agenzia di Viaggi": { tag: "",
      nave: {
        ok: ["{A} sbandiera il reclamo scritto su una foglia: il direttore è in crociera proprio lì e lo legge col binocolo.",
          "{A} strilla il reclamo punto per punto: al sesto la nave chiede scusa col megafono e prende nota."],
        perde: ["La foglia col reclamo di {A} secca al sole e si sbriciola: di protestare non se ne parla più."],
        ferito: ["{A} si arrabbia tanto a scrivere il reclamo che alza la pressione: faccia rosso lampone tutto il giorno."],
        male: ["L'agenzia risponde: «Il soggiorno è prolungato gratuitamente a vita». {A} firma, è gratis."]
      },
      fuga: {
        ok: ["La nave porta in ufficio il reclamo di {A}: arriva la conferma di lettura. Primo passo!",
          "{A} rilegge il reclamo, lo rende più cattivo e aggiunge una mappa: l'agenzia capirà dove cercare."],
        perde: ["La pioggia lava il reclamo di {A}: si legge solo «cordiali saluti». Inutile spedirlo."],
        ferito: ["{A} firma il reclamo con una penna presa a un gabbiano, che non è d'accordo: beccata sul polso."],
        male: ["L'agenzia offre un buono per un'altra vacanza sull'isola: {A} accetta e si ferma."]
      },
      finale: ["L'agenzia manda un idrovolante a riprendere {A}, con tante scuse e un buono per le prossime ferie.",
        "Il direttore dell'agenzia arriva in persona col biglietto di prima classe: {A} torna a casa col sorriso."] },
    "Una Canzone Cantata in Coro": { tag: "r",
      nave: {
        ok: ["{A} dirige il coro dei pappagalli: la nave accende i riflettori per scoprire chi canta così.",
          "La canzone di {A} arriva sul ponte: tutti fanno il ritornello e il capitano mette un puntino sulla mappa."],
        perde: ["Il coro di {A} si scioglie per una lite sui semi: i pappagalli se ne vanno e non tornano più."],
        ferito: ["{A} prende l'acuto finale e la voce si rompe: ora parla con il tono di una cerniera."],
        male: ["La canzone di {A} diventa la sigla del villaggio: si canta dal vivo ogni sera. Le navi ascoltano e vanno."]
      },
      fuga: {
        ok: ["{A} insegna il ritornello a tre scimmie e un pappagallo: ora le voci arrivano più lontano.",
          "{A} canta in una grotta: l'eco fa le altre voci e verso il mare parte un coro di venti persone."],
        perde: ["Il pappagallo solista parte per la carriera in solitaria: il coro è finito e {A} ripone gli spartiti."],
        ferito: ["{A} batte il tempo su una coscia per ore: un livido a forma di nota musicale."],
        male: ["Il coro vince il festival del villaggio: {A} firma il contratto discografico dell'isola e resta."]
      },
      finale: ["Un direttore d'orchestra in crociera sente il coro, scende e scrittura {A}: tour fino a casa.",
        "Una nave di nozze sente il coro e ingaggia {A} per il ballo: si canta fino al porto di casa."] },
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
    "Il Piano Scritto sul Tovagliolo": { tag: "",
      nave: {
        ok: ["{A} legge il tovagliolo e accende il fumo al punto tre: la nave passa giusto lì e saluta.",
          "{A} segue alla lettera il punto uno, «fare ciao», e il capitano risponde. Il tovagliolo non prevedeva tanto."],
        perde: ["Il vento porta il tovagliolo in mare: {A} lo insegue, ma lo piglia un pesce. Ora il piano lo sa lui."],
        ferito: ["{A} si soffia il naso col tovagliolo per sbaglio e raschia il naso sull'inchiostro."],
        male: ["Il punto sette dice «rilassarsi»: {A} obbedisce fino in fondo e dall'amaca non si muove più."]
      },
      fuga: {
        ok: ["{A} ricopia il piano in bella calligrafia: ora ha una riga in più, «costruire la zattera». Geniale.",
          "In fondo {A} scopre un punto quattro, «presentarsi bene»: il piano riparte dai capelli."],
        perde: ["Il piccione mangia il tovagliolo col sugo: il piano è digerito, e {A} saluta il punto uno."],
        ferito: ["{A} disegna il piano con un coltellino di conchiglia e si graffia il dito col punto due."],
        male: ["Il tovagliolo di {A} finisce nel menù del villaggio: cucina aperta a vita, niente partenze."]
      },
      finale: ["{A} fa i punti del tovagliolo uno a uno: al nove accosta un cameriere in barca, che dà un passaggio a casa.",
        "Il capitano legge il tovagliolo, ci trova un bel piano e lo esegue: {A} torna a casa a punto dieci."] },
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
    "Il Biglietto di Ritorno": { tag: "",
      nave: {
        ok: ["{A} agita il biglietto verso la nave: il controllore si sporge col binocolo, per abitudine, e fischia.",
          "Il commissario vede il biglietto di {A}: «C'è una prenotazione aperta!». Ripasseranno."],
        perde: ["Il biglietto di {A} vola col vento e finisce in pancia a un pesce: niente più posto."],
        ferito: ["{A} controlla il biglietto al sole per ore: scottatura a forma di rettangolo sul petto."],
        male: ["{A} legge le clausole: «valido anche per restare». Firma sotto e si sistema."]
      },
      fuga: {
        ok: ["{A} stira il biglietto con un sasso caldo e lo ripassa: posto 12, finestrino. Il bagaglio è fatto.",
          "{A} scrive enorme sulla spiaggia il numero della compagnia: manca solo un gabbiano col telefono."],
        perde: ["L'acqua cancella il codice sul biglietto di {A}: la compagnia non accetta fogli bianchi."],
        ferito: ["{A} si mette il biglietto nel costume e la carta graffia tutto il giorno: irritazione a righe."],
        male: ["{A} scopre che il biglietto vale pure come soggiorno sull'isola e lo usa per un bungalow. Solo andata."]
      },
      finale: ["La controllora, in crociera lì davanti, vede sventolare un biglietto non timbrato: sbarca e {A} va a casa.",
        "Il capitano legge il biglietto, si scusa e riserva a {A} la cabina col balcone fino al porto di casa."] },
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
    "Le Candeline sulla Spiaggia": { tag: "",
      nave: {
        ok: ["{A} accende cento candeline a forma di freccia: la nave si avvicina per cantare tanti auguri.",
          "Passa la nave e {A} soffia sulle candeline una alla volta: il lampeggio viene preso per un segnale."],
        perde: ["Un soffio di vento spegne tutte le candeline mentre passa la nave: cera sparsa e {A} senza scorte."],
        ferito: ["{A} si china sulle candeline per farle vedere meglio: ciuffo abbrustolito e odore di arrosto."],
        male: ["La nave crede a una cena romantica, abbassa le luci e sparisce: per {A} l'isola ora è casa."]
      },
      fuga: {
        ok: ["{A} mette le candeline nei gusci di cocco e le affida al mare: la corrente le porta verso le barche.",
          "Alle candeline {A} aggiunge un biglietto: un pescatore di notte segue la scia di luci fino a riva."],
        perde: ["La pioggia ammolla gli stoppini: {A} si ritrova in mano una palla di cera grande come un pompelmo."],
        ferito: ["{A} accende le candeline con un legnetto e si scotta le dita: sembrano würstel fumanti."],
        male: ["Le candeline piacciono al villaggio: {A} cura tutte le torte, e qui i compleanni sono ogni giorno."]
      },
      finale: ["La crociera in festa vede le candeline di {A}, manda una barchetta con la torta: si rientra brindando.",
        "Un pilota legge la scritta di candeline «HO FAME DI CASA» e avverte i soccorsi: {A} è sul volo serale."] },
    "La Valigia Pronta sulla Riva": { tag: "",
      nave: {
        ok: ["{A} si siede sulla valigia e saluta col biglietto finto: il capitano pensa a un passeggero in ritardo.",
          "La nave vede {A} con la valigia sulla riva, come in stazione, e suona due volte per dire «arriviamo»."],
        perde: ["{A} lancia in aria la valigia per farsi vedere: si apre in volo e le mutande prendono il largo."],
        ferito: ["{A} solleva la valigia sopra la testa per la nave: strappo alla spalla e braccio a penzoloni."],
        male: ["La nave pensa che {A} stia per partire da un'altra parte e passa oltre: la valigia si disfa, si resta."]
      },
      fuga: {
        ok: ["{A} ripiega le magliette, mette l'etichetta col nome e porta la valigia nel punto dove attraccano le barche.",
          "Un pescatore nota la valigia di {A}, capisce l'urgenza e promette un passaggio al prossimo giro."],
        perde: ["L'alta marea porta via la valigia col pigiama: a {A} non resta più niente da preparare."],
        ferito: ["{A} si siede sulla valigia per chiuderla: la cerniera gli pizzica la coscia e brucia un sacco."],
        male: ["{A} disfa la valigia per cercare il costume e riempie l'armadio di bambù: ormai è un trasloco."]
      },
      finale: ["Un facchino di crociera scende a terra, vede una valigia pronta, la carica insieme a {A} e via a casa.",
        "La valigia sulla riva fa tanta pena a un equipaggio di passaggio: {A} sale a bordo col bagaglio già fatto."] },
    "Il Cuore di Conchiglie": { tag: "",
      nave: {
        ok: ["{A} finisce un cuore gigante di conchiglie: il passeggero in luna di miele chiede di tornare a fotografarlo.",
          "Al passaggio della nave {A} si piazza al centro del cuore e saluta: il capitano annota il posto, commosso."],
        perde: ["Un'onda ridisegna il cuore a forma di patata e le conchiglie tornano in mare: {A} depone il rastrello."],
        ferito: ["{A} corre a piedi nudi sulle conchiglie per salutare la nave: piante dei piedi a puntini."],
        male: ["La nave crede che il cuore sia di una coppia in vacanza e, per pudore, se ne va: {A} resta."]
      },
      fuga: {
        ok: ["{A} aggiunge una freccia al cuore, puntata verso il mare aperto: un aereo di linea la segnala.",
          "Con le conchiglie bianche {A} fa brillare il cuore al tramonto: un peschereccio si ferma a guardare."],
        perde: ["I paguri traslocano nelle conchiglie del cuore e se ne vanno in giro: a {A} restano due buche."],
        ferito: ["{A} raccoglie conchiglie per ore con la testa in giù: la schiena resta a uncino."],
        male: ["Il villaggio vuole un cuore davanti a ogni capanna: {A} ha lavoro fino alla pensione."]
      },
      finale: ["Un'agenzia di viaggi scopre il cuore dall'alto, lo vende come meta di nozze e rimpatria {A} per ringraziare.",
        "L'ex di {A}, in crociera, vede il cuore, si illude e fa accostare la nave: passaggio per casa trovato."] },
    "La Lettera a Babbo Natale": { tag: "",
      nave: {
        ok: ["{A} legge la lettera a voce altissima verso la nave: un bambino a bordo grida al papà di fermare tutto.",
          "Con la lettera su un ramo, {A} sbraccia: il mozzo, vestito da Babbo Natale per la serata, la nota."],
        perde: ["Il vento strappa la lettera al passaggio della nave e la porta dritta in mare: {A} non ha altra carta."],
        ferito: ["{A} rincorre la lettera tra le ortiche davanti alla nave: gambe piene di bolle pruriginose."],
        male: ["{A} aveva chiesto a Babbo Natale un posto tranquillo: consegnato. La nave passa, e qui si resta."]
      },
      fuga: {
        ok: ["{A} chiude la lettera dentro un cocco con scritto «urgente»: la corrente lo porta verso le barche.",
          "{A} consegna la lettera al postino in canoa del villaggio, che ha l'agenda piena ma promette il giro."],
        perde: ["Un gabbiano scambia la lettera per un tovagliolo e se la porta al nido: addio desideri di {A}."],
        ferito: ["{A} scrive la lettera con una spina d'agave: puntura sul dito e macchie verdi fino al polso."],
        male: ["Il postino in canoa risponde che il Natale qui dura tutto l'anno: {A} resta a cantare nel coro."]
      },
      finale: ["La lettera finisce a un ufficio postale che si commuove: telefonata alla Capitaneria e motoscafo per {A}.",
        "Sotto Natale una nave di volontari legge la lettera e fa il giro delle isole: {A} scende a casa col pacco."] },
    "Il Puzzle della Mappa": { tag: "",
      nave: {
        ok: ["{A} incastra gli ultimi pezzi e alza il puzzle: l'ufficiale di rotta riconosce la mappa e rallenta.",
          "Passa la nave e {A} sventola la cornice del puzzle finito: la luce ci si riflette sopra, come un faro."],
        perde: ["Il vento soffia sul puzzle mentre {A} saluta la nave: mille pezzi in mare, nessuno che torni."],
        ferito: ["{A} passa ore sui pezzettini e al fischio della nave si alza di scatto: collo bloccato."],
        male: ["Fischia la nave ma {A} cerca l'ultimo pezzo di cielo: lo cerca da tre anni, sempre su quest'isola."]
      },
      fuga: {
        ok: ["{A} mette al posto il pezzo con la corrente marina: ora sa da che parte si va verso la città.",
          "Manca un solo angolo: un pappagallo lo restituisce in cambio di un bottone e il puzzle di {A} indica il porto."],
        perde: ["Un pesce ingoia un pezzo e il resto non ha più senso: {A} rimette il puzzle nella scatola."],
        ferito: ["A forza di strizzare gli occhi sui pezzettini azzurri, {A} vede doppio fino a sera."],
        male: ["Il puzzle finito dice «Siete qui», e il posto è così bello che {A} lo incornicia e ci va ad abitare."]
      },
      finale: ["Il puzzle svela un porto vicinissimo: con la bassa marea {A} ci arriva in ciabatte e prende il treno.",
        "Un cartografo compra il puzzle, ci trova un errore, va a controllare e poi riporta {A} a casa."] },
    "Il Tappeto da Far Volare": { tag: "",
      nave: {
        ok: ["{A} sbatte il tappeto in aria davanti alla nave: la nuvola di sabbia fa fermare il comandante a guardare.",
          "Col tappeto rosso steso sugli scogli, {A} fa il gesto di decollare: i passeggeri ridono e segnano il posto."],
        perde: ["Una folata fa volare il tappeto, finalmente, ma senza passeggeri: {A} lo vede sparire all'orizzonte."],
        ferito: ["{A} scrolla il tappeto in faccia alla nave e la sabbia torna tutta indietro: occhi rossi."],
        male: ["Il tappeto è così morbido che {A} ci dorme sopra mentre la nave sparisce: residenza confermata."]
      },
      fuga: {
        ok: ["{A} lega il tappeto a un ramo come vela e la piroga fa un tratto di mare tra gli applausi.",
          "Il tappeto non vola, però galleggia: {A} ne fa una zattera e supera la barriera con un bel soffio."],
        perde: ["Il tappeto si inzuppa, pesa un quintale e va a fondo come un gelato caduto: {A} lo saluta."],
        ferito: ["{A} salta dalla roccia col tappeto sperando che voli: atterraggio sui glutei, decollo mai."],
        male: ["Il tappeto piace al capo villaggio, che offre a {A} una capanna per tenerlo steso: affare fatto, si resta."]
      },
      finale: ["Un mercante di tappeti in barca riconosce il pezzo pregiato, lo compra e nel prezzo c'è il viaggio di {A}.",
        "Un mongolfierista atterra sul tappeto steso come su un bersaglio e, per scusarsi, riporta {A} a casa in volo."] },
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
    "Il Calendario coi Giorni Cancellati": { tag: "",
      nave: {
        ok: ["{A} alza il calendario pieno di crocette: il capitano legge la data, si intenerisce e annota l'isola.",
          "Passa la nave e {A} indica il giorno cerchiato di rosso: dal ponte capiscono «oggi vi aspettavo»."],
        perde: ["{A} agita il calendario così forte che il foglio di corteccia vola in mare: che giorno è? Boh."],
        ferito: ["{A} sbatte il calendario di legno per farsi vedere dalla nave: si spacca e resta una scheggia nel palmo."],
        male: ["La nave passa di lunedì, giorno di riposo sul calendario di {A}: niente saluti, niente partenza, mai più."]
      },
      fuga: {
        ok: ["Dalle crocette {A} calcola che domani c'è la marea più alta: la piroga potrà scavalcare il corallo.",
          "{A} scopre nel calendario che ogni nove giorni passa un peschereccio: stavolta ci si fa trovare pronti."],
        perde: ["Il pappagallo cancella le crocette con la zampa e ne aggiunge altre: la conta di {A} è da buttare."],
        ferito: ["{A} incide le crocette con una conchiglia affilata: taglietto sul pollice e cerotto di foglia."],
        male: ["{A} mette l'ultima crocetta, scopre che è domenica tutti i giorni e si adatta: si resta al mare."]
      },
      finale: ["La crocetta numero cento coincide col giro della posta: il postino in barca legge e porta {A} a casa.",
        "Il calendario di {A} finisce al telegiornale con tutte le crocette: parte un aereo dei soccorsi."] },
    "Schioccare le Dita": { tag: "",
      nave: {
        ok: ["{A} schiocca le dita a ritmo dal molo: un pappagallo le ripete a tutta voce e la nave rallenta.",
          "La nave passa e {A} schiocca così forte che i gabbiani si alzano tutti: il capitano vede il volo."],
        perde: ["{A} schiocca mille volte sperando che la nave si fermi: il dito fa cilecca e non schiocca più."],
        ferito: ["{A} schiocca fino a sera verso la nave: pollice gonfio come una salsiccia."],
        male: ["A forza di schioccare {A} trova un ritmo così bello che balla fino a sera: la nave passa e si resta."]
      },
      fuga: {
        ok: ["{A} allena lo schiocco finché arriva a fare eco sulla collina: dall'altra parte rispondono con un fischio.",
          "Schiocco dopo schiocco, {A} insegna il segnale a un pappagallo: lui parte verso il porto e lo ripete."],
        perde: ["{A} vuole dare il segnale alla barca con uno schiocco: il dito scivola, niente suono, e la barca va."],
        ferito: ["{A} schiocca con le dita sporche di resina: restano incollate e la pelle tira."],
        male: ["L'eco risponde agli schiocchi di {A}: il duetto è così divertente che della nave si scorda."]
      },
      finale: ["Il pappagallo ripete lo schiocco al porto: un marinaio lo segue fino all'isola e porta {A} a casa.",
        "Un taxi-barca passa e {A} schiocca come al bar: il conducente si ferma e si torna in città."] },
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
    "Contare fino a Dieci a Occhi Chiusi": { tag: "",
      nave: {
        ok: ["{A} conta fino a dieci e riapre gli occhi: la nave si è fermata a vedere chi gioca a nascondino.",
          "{A} conta ad alta voce e un mozzo, curioso, grida «undici!» e poi avvisa il capitano."],
        perde: ["{A} riapre gli occhi a dieci, la nave è sparita e la voglia di contare pure."],
        ferito: ["Occhi chiusi contando verso la nave, {A} inciampa in un tronco e sbuccia il ginocchio."],
        male: ["{A} conta fino a dieci, poi cento, poi mille: quando riapre gli occhi la nave è già in porto."]
      },
      fuga: {
        ok: ["{A} conta a occhi chiusi le onde e scopre che ogni dieci c'è quella buona: domani si parte su quella.",
          "Al dieci {A} apre gli occhi su un pescatore curioso: promette di ripassare per giocare a nascondino."],
        perde: ["{A} conta così piano che si addormenta: al risveglio la barca è partita e il piano è saltato."],
        ferito: ["{A} conta camminando a occhi chiusi: finisce nel cespuglio di ortiche e si gratta tutto il giorno."],
        male: ["{A} conta per giocare a nascondino coi bambini: la rivincita non finisce mai e la nave va."]
      },
      finale: ["Al dieci {A} apre gli occhi: un autobus anfibio suona il clacson, direzione casa.",
        "Il padre di un bambino sente contare, riconosce l'accento di casa e offre un passaggio a {A}."] },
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
    "Il Sogno di Svegliarsi a Casa": { tag: "",
      nave: {
        ok: ["{A} russa così forte sognando il divano di casa che il marinaio di vedetta si sveglia e nota l'isola.",
          "Nel sonno {A} sventola il cuscino per salutare la mamma: la nave vede quel bianco e risponde."],
        perde: ["{A} si sveglia in piena notte con la nave già andata e il sogno dimenticato: il piano non torna."],
        ferito: ["{A} sogna di aprire la porta di casa e la apre a testate sul tronco: bernoccolo."],
        male: ["{A} sogna il divano così bene che la nave passa e nessuno si sveglia."]
      },
      fuga: {
        ok: ["Nel sogno {A} vede la strada per il porto: al mattino la riconosce tra gli scogli.",
          "{A} si sveglia gridando «scendo qui!» e un battello di passaggio accosta a controllare."],
        perde: ["{A} fa un incubo col mutuo da pagare: del sogno di tornare a casa non vuole più sentire."],
        ferito: ["{A} dorme sul sasso caldo per sognare meglio: al risveglio la schiena scrocchia a ogni passo."],
        male: ["Sogna e sogna, {A} si convince che l'isola è casa sua: appende una foto e non se ne va."]
      },
      finale: ["{A} apre gli occhi: un soccorritore scuote l'amaca e dice che è ora di tornare a casa.",
        "Un russare leggendario arriva a un peschereccio, che viene a controllare e riporta {A} al suo letto."] },
    "Un Cannocchiale di Cartone": { tag: "",
      nave: {
        ok: ["{A} punta il cannocchiale di cartone e vede il capitano che guarda col suo: si salutano.",
          "{A} legge nel cannocchiale il nome della nave e lo grida: il marinaio, stupito, sbraccia."],
        perde: ["Uno spruzzo della nave spappola il cannocchiale: a {A} resta un tubo molle e il piano è finito."],
        ferito: ["{A} guarda la nave col cannocchiale puntato sul sole: ora vede due macchie arancioni."],
        male: ["{A} scopre nel cannocchiale un nido di pappagalli stupendo e della nave non si ricorda più."]
      },
      fuga: {
        ok: ["{A} aggiunge un fondo di bottiglia al cartone: ora si vede il porto, e la rotta è chiara.",
          "Col cannocchiale {A} trova la secca tra le onde: il passaggio di uscita è segnato."],
        perde: ["Una capretta mangia il cartone del cannocchiale a morsi: {A} non vede più oltre il naso."],
        ferito: ["{A} si appoggia il tubo all'occhio con troppa forza: cerchio viola tipo panda."],
        male: ["Col cannocchiale {A} scopre che i vicini di capanna litigano: vuole vedere come finisce e non parte più."]
      },
      finale: ["Col cannocchiale {A} avvista un traghetto in anticipo, corre al molo e sale a bordo per casa.",
        "Un capitano incuriosito dal cannocchiale di cartone si avvicina, ride e porta {A} fino a casa."] },
    "Una Recensione da Una Stella": { tag: "",
      nave: {
        ok: ["{A} grida alla nave «una stella! isola pessima!»: il direttore della crociera si ferma a prendere nota.",
          "{A} scrive sulla sabbia una sola stella enorme: la nave la vede e rallenta per chiedere scusa."],
        perde: ["Il capo villaggio trova la recensione, la strappa e sequestra a {A} matite e carta: piano finito."],
        ferito: ["{A} disegna la stella con i sassi appuntiti: unghia scheggiata."],
        male: ["{A} rilegge la recensione, si sente in colpa verso l'isola e resta per darle una seconda possibilità."]
      },
      fuga: {
        ok: ["{A} incide la recensione su un cocco e lo lascia alla corrente: l'ufficio reclami risponde «arriviamo».",
          "La recensione di {A}, letta da un pescatore, fa il giro dei porti: l'agenzia promette un rimborso col ritorno."],
        perde: ["L'ufficio reclami risponde a {A} «grazie del suo parere» e chiude la pratica senza mandare nessuno."],
        ferito: ["{A} detta la recensione a squarciagola per un'ora: voce da rana e gola in fiamme."],
        male: ["Il villaggio offre una capanna migliore per farsi cambiare il voto: {A} mette cinque stelle e resta."]
      },
      finale: ["La recensione finisce al telegiornale: la compagnia, per scusarsi, manda una nave di lusso a prendere {A}.",
        "Il capo della crociera legge il voto, si vergogna e viene di persona a riprendere {A} in elicottero."] },
    "La Danza della Nave": { tag: "",
      nave: {
        ok: ["{A} balla la danza della nave sulla spiaggia: sul ponte la imitano e il capitano rallenta.",
          "Fianchi e braccia a onde, {A} danza davanti alla prua: il capitano applaude e ferma i motori."],
        perde: ["{A} balla così a lungo che dimentica il passo finale: la nave tira dritto e addio segnale."],
        ferito: ["{A} fa il giro finale della danza e la caviglia si gira."],
        male: ["La nave scambia il ballo per una festa e tira dritto: {A} ci prende gusto e balla fino a restare lì."]
      },
      fuga: {
        ok: ["{A} prova la danza con una gonna di foglie: un aereo fa due giri per guardare.",
          "La danza di {A} attira in riva un guardiano del faro: promette di chiamare subito il porto."],
        perde: ["La nonna del villaggio dice che la danza porta pioggia e la vieta: {A} non può più provarci."],
        ferito: ["{A} balla scalzo sulla sabbia rovente: piante dei piedi cotte a puntino."],
        male: ["{A} inventa un passo nuovo ogni giorno: finché la danza non è perfetta, di partire non parla."]
      },
      finale: ["Un impresario vede la danza dal ponte e offre un contratto in città: {A} parte col primo volo.",
        "La nave fa retromarcia per un bis: {A} balla a bordo per tutto il viaggio di ritorno."] },
    "Il Cavallo a Dondolo": { tag: "",
      nave: {
        ok: ["{A} dondola sul cavallo di legno sventolando il cappello: la nave ride e il comandante alza il berretto.",
          "{A} sale sul cavallo a dondolo in cima allo scoglio: il marinaio lo vede andare su e giù e saluta."],
        perde: ["{A} dondola troppo forte verso la nave: il cavallo salta in mare e se ne va galoppando tra le onde."],
        ferito: ["{A} dondola a razzo e si ribalta all'indietro: coccige dolorante."],
        male: ["Il dondolio culla {A} fino al sonno: la nave passa e il cavallo resta a tenere compagnia."]
      },
      fuga: {
        ok: ["{A} mette il cavallo a dondolo su due taniche: galleggia e va avanti a ogni spinta.",
          "Il cavallo di legno, legato a una vela, fa il primo giro di prova con {A} in sella."],
        perde: ["La marea si porta il cavallo a dondolo al largo, dove trotta da solo: {A} saluta."],
        ferito: ["{A} si schiaccia il piede sotto il dondolo: unghia nera."],
        male: ["Il dondolio del cavallo è così dolce che {A} rimanda la partenza a dopo il prossimo giretto."]
      },
      finale: ["Il cavallo a dondolo galleggia fino a un porto in festa: {A} sbarca tra gli applausi, casa è a due passi.",
        "Un antiquario riconosce il cavallo raro, paga il viaggio e porta {A} e il cavallo in città."] },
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
    "Un Aeroplanino di Carta": { tag: "",
      nave: {
        ok: ["{A} lancia un aeroplanino di carta col messaggio: atterra proprio nel cappello del comandante.",
          "L'aeroplanino di {A} fa tre giri sopra la nave: i passeggeri applaudono e un mozzo risponde «visto!»."],
        perde: ["L'aeroplanino di {A} plana fino all'acqua e si scioglie: era l'unico foglio."],
        ferito: ["{A} lancia l'aeroplanino con troppa rincorsa: strappo alla spalla."],
        male: ["L'aeroplanino torna indietro da sé: {A} lo prende come un segno e decide di restare."]
      },
      fuga: {
        ok: ["{A} piega le ali in un modo nuovo: l'aeroplanino arriva alla boa. Si può mandare lontano!",
          "Lancio dalla collina: l'aeroplanino di {A} prende il vento e sparisce verso il continente."],
        perde: ["Una scimmia prende l'aeroplanino al volo, lo mastica e {A} resta senza carta."],
        ferito: ["{A} si taglia un dito col bordo affilato della carta nuova."],
        male: ["{A} si fissa di battere il record di lancio con l'aeroplanino: finché non ci riesce, niente partenza."]
      },
      finale: ["L'aeroplanino arriva sul davanzale di casa: la mamma lo apre, legge e manda un motoscafo a {A}.",
        "Un pilota di linea trova la carta sul parabrezza, legge il punto e fa arrivare i soccorsi a {A}."] },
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
        "Un peschereccio si spaventa a vedere un tonno sellato, carica {A} e lo riporta in città."] },
    "Il Fantasma del Galeone": { tag: "",
      nave: {
        ok: ["{A} convince il fantasma a fare «buuu» dal galeone: la nave si spaventa e avvisa subito il porto.",
          "Il fantasma accende la lanterna di bordo per {A}: la nave la vede lampeggiare e viene a guardare."],
        perde: ["Il fantasma si offende perché {A} lo chiama «lenzuolo» e sparisce nella nebbia con tutta la barca."],
        ferito: ["Il fantasma salta fuori mentre passa la nave: {A} fa un balzo e batte il ginocchio contro l'albero."],
        male: ["{A} e il fantasma giocano a carte sul galeone: la nave passa e la partita è troppo bella per lasciarla."]
      },
      fuga: {
        ok: ["Il fantasma, gentile, mostra a {A} la vecchia mappa col canale sicuro per uscire.",
          "{A} chiede al fantasma di spingere la barchetta: con la sua spinta supera la secca al primo colpo."],
        perde: ["Il fantasma va in pensione dopo trecento anni: chiude il galeone a chiave e lascia {A} fuori."],
        ferito: ["Il fantasma attraversa {A} per scherzo: brividi e raffreddore per tre giorni."],
        male: ["Il fantasma offre a {A} la cabina del capitano: letto morbido, vista mare, addio partenza."]
      },
      finale: ["Il fantasma guida il galeone fino al porto di casa, saluta {A} con un inchino e svanisce.",
        "Il fantasma appare in diretta a un telegiornale: la tv accorre sull'isola e offre il volo a {A}."] },
    "Cercare l'Uscita di Sicurezza": { tag: "",
      nave: {
        ok: ["{A} trova un cartello verde «USCITA» sulla spiaggia e lo agita: la nave lo legge e si avvicina incuriosita.",
          "Cercando l'uscita {A} sbuca sul promontorio più alto proprio davanti alla nave, che saluta."],
        perde: ["{A} apre la porta trovata nella giungla: dietro c'è solo un armadio, e il piano finisce lì."],
        ferito: ["Correndo dietro la freccia verde verso la nave, {A} batte lo stinco su una panchina."],
        male: ["{A} segue le frecce per ore e arriva a un giardino bellissimo con panchine: la nave è già passata."]
      },
      fuga: {
        ok: ["{A} segue le frecce verdi e trova il sentiero segreto fino a una caletta con le barche.",
          "Dietro un cespuglio {A} scopre una scala di ferro che scende al molo del villaggio. Si parte presto."],
        perde: ["{A} smonta il cartello «USCITA» per portarselo dietro: senza cartello il percorso si perde."],
        ferito: ["{A} si infila in un buco scambiato per l'uscita: resta a gambe fuori e si graffia i fianchi."],
        male: ["{A} segue la freccia «uscita» che gira in tondo e torna sempre in spiaggia: alla fine ci si sdraia e resta."]
      },
      finale: ["L'ultima freccia porta a un ascensore del personale: {A} preme il pulsante e sbuca a casa.",
        "Il capo della sicurezza della nave trova {A} che cerca l'uscita e la indica: di là, verso casa!"] },
    "Il Genio della Teiera": { tag: "",
      nave: {
        ok: ["{A} strofina la teiera e il genio fischia più forte di una sirena: la nave risponde.",
          "Il genio di {A} sbuca dal beccuccio in una nuvola rosa: il marinaio la vede e grida «Fumo rosa!»."],
        perde: ["{A} lascia cadere la teiera sugli scogli mentre passa la nave: il genio resta senza casa e sparisce."],
        ferito: ["{A} strofina la teiera bollente per chiamare il genio: dita scottate."],
        male: ["Il genio realizza il desiderio sbagliato, «un'isola tutta mia»: {A} ci ride su e resta."]
      },
      fuga: {
        ok: ["Il genio, di buon umore, disegna col vapore la rotta nel cielo: {A} la copia su una foglia.",
          "{A} chiede al genio un po' di vento: arriva una brezzolina che spinge la barca alla boa."],
        perde: ["Il genio va in sciopero perché {A} non dice mai «per favore»: chiude il tappo per sempre."],
        ferito: ["{A} mette l'occhio nel beccuccio per cercare il genio: spruzzo di tè bollente sul naso."],
        male: ["{A} spreca l'ultimo desiderio per un materasso nuovo: comodissimo, e di partire non parla più."]
      },
      finale: ["Il genio, stanco di stare nella teiera, soffia un vento che porta tutti e due fino a casa di {A}.",
        "Il genio fischia per un taxi volante, {A} sale a bordo con la teiera in braccio e torna a casa."] },
    "Il Broncio sulla Riva": { tag: "",
      nave: {
        ok: ["{A} fa un broncio così lungo sulla riva che il capitano si preoccupa e manda un saluto.",
          "{A} tiene il muso a braccia conserte: un passeggero si commuove e va a chiamare il comandante."],
        perde: ["Un pappagallo imita il broncio: {A} scoppia a ridere e il piano del muso lungo è finito."],
        ferito: ["{A} tiene il broncio al sole cocente senza muoversi: fronte scottata a riquadri."],
        male: ["Dal broncio {A} passa alla siesta, poi all'amore per l'isola: la nave è passata da un pezzo."]
      },
      fuga: {
        ok: ["Il broncio di {A} è così famoso che un pescatore promette un passaggio a fine mese, pur di vedere un sorriso.",
          "{A} mette il broncio sul molo: il comandante, per farlo passare, offre un posto sulla sua barca."],
        perde: ["La nonna del villaggio porta un gelato di cocco: il broncio di {A} si scioglie e addio piano."],
        ferito: ["{A} sporge il labbro così in fuori che una vespa ci si posa: labbro doppio."],
        male: ["{A} mette un broncio così ostinato che, arrivata la barca, non vuole più salirci per ripicca."]
      },
      finale: ["Il broncio arriva fino a casa via foto: la mamma corre a prendere il muso lungo di {A} in barca.",
        "Un capitano dal cuore tenero non resiste al broncio di {A}, fa salire a bordo e porta a casa."] },
    "Fare la Fila al Molo": { tag: "",
      nave: {
        ok: ["{A} fa la fila al molo col numerino 1: il capitano lo legge col binocolo e saluta col megafono.",
          "{A} espone il cartello «Aspetto il mio turno»: dalla nave promettono di tornare a prendere chi aspetta."],
        perde: ["Il molo crolla sotto i piedi di {A}, che resta a galleggiare col numerino: fine della fila."],
        ferito: ["{A} aspetta in fila sotto il sole senza spostarsi: collo color aragosta."],
        male: ["La nave passa mentre {A} è in coda al banco del cocco: perde il turno e si affeziona alla coda."]
      },
      fuga: {
        ok: ["{A} organizza la fila con i sassi numerati: un battello capisce che c'è gente e promette di tornare.",
          "In fila al molo dall'alba, {A} è al primo posto quando passa il pescatore: affare fatto."],
        perde: ["Il villaggio prende il molo per il mercato del pesce: {A} non ha più dove fare la fila."],
        ferito: ["{A} resta in piedi in fila per sei ore: piedi gonfi come panini."],
        male: ["La fila dietro a {A} diventa un salotto di chiacchiere: è così piacevole che al traghetto si cede il posto."]
      },
      finale: ["Arriva il traghetto e chiama il numero di {A}: biglietto timbrato e si torna a casa in ciabatte.",
        "Un capitano vede qualcuno in fila da settimane, si commuove e porta {A} fino al suo paese."] }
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
